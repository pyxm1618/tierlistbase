import {
  parseForeverLogsStatisticsPayload,
  type ForeverLogsMetric,
} from "../domain/forever-logs-data-ranking";
import { requireActivePhase } from "../domain/forever-logs-publication";
import {
  DEFAULT_WOW_LIVE_FILTERS,
  parseWowLiveFilters,
  type WowLiveFilters,
} from "../wow/live-performance";

const BASE = "https://foreverlogs.gg/api/public/v1";
const ALL_METRICS: readonly ForeverLogsMetric[] = ["avg_dps", "avg_hps", "avg_dtps"];

// Read-only discovery. Never infer a live level cap, role eligibility or patch window
// from provider phase numbers, nor feed discovery output to the Beta publisher.
export async function probeForeverLogs(input: {
  readonly apiKey: string;
  readonly location?: string;
  readonly filters?: WowLiveFilters;
  readonly metrics?: readonly ForeverLogsMetric[];
  readonly weekNumber?: number | null;
  readonly fetcher?: typeof fetch;
  readonly now?: Date;
  readonly maxRateLimitRetries?: number;
  readonly sleep?: (ms: number) => Promise<void>;
}) {
  if (!input.apiKey.trim()) throw new Error("FOREVER_LOGS_API_KEY is required");
  const fetcher = input.fetcher ?? fetch;
  const retrievedAt = input.now ?? new Date();
  const filters = parseWowLiveFilters(input.filters ?? DEFAULT_WOW_LIVE_FILTERS);
  const requestedMetrics = input.metrics?.length ? [...new Set(input.metrics)] : [...ALL_METRICS];
  const weekNumber = input.weekNumber ?? null;
  const maxRetries = input.maxRateLimitRetries ?? 2;
  const sleepFn =
    input.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));

  async function get(path: string) {
    let attempt = 0;
    while (true) {
      const response = await fetcher(BASE + path, {
        headers: {
          Authorization: "Bearer " + input.apiKey,
          Accept: "application/json",
          "User-Agent": "TierListBase WoWForeverReadOnlyDiscovery",
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(20_000),
      });
      if (response.status === 429 && attempt < maxRetries) {
        const retryAfter = Number(response.headers.get("retry-after") ?? "15");
        const waitMs =
          Math.min(Math.max(Number.isFinite(retryAfter) ? retryAfter : 15, 2), 65) * 1000;
        attempt += 1;
        await sleepFn(waitMs);
        continue;
      }
      if (!response.ok) throw new Error(`Forever Logs request failed (HTTP ${response.status})`);
      try {
        return (await response.json()) as unknown;
      } catch {
        throw new Error("Forever Logs response was not valid JSON");
      }
    }
  }

  const phase = requireActivePhase(await get("/phases"));
  const locations = [...new Set((phase.locations ?? []).map(({ location }) => location))];
  if (locations.length === 0) throw new Error("Active phase has no documented locations");
  if (input.location !== undefined && !locations.includes(input.location)) {
    throw new Error("Requested location is absent from the active phase");
  }

  const samples = [];
  if (input.location !== undefined) {
    for (const metric of requestedMetrics) {
      const params = new URLSearchParams({
        phase: String(phase.id),
        location: input.location,
        metric,
        difficulty: filters.difficulty,
        bracket: filters.bracket,
        damageMode: filters.damageMode,
      });
      if (metric === "avg_dps") params.set("role", "dps");
      if (metric === "avg_dtps") params.set("role", "tank");
      if (weekNumber !== null) params.set("weekNumber", String(weekNumber));
      const path = "/statistics?" + params.toString();
      const raw = await get(path);
      const parsed = parseForeverLogsStatisticsPayload(raw, {
        retrievedAt,
        sourceUrl: "https://foreverlogs.gg/",
        apiPath: "/api/public/v1" + path,
        expectedContext: {
          phase: phase.id,
          location: input.location,
          metric,
          difficulty: filters.difficulty,
          bracket: filters.bracket,
          damageMode: filters.damageMode,
        },
      });
      if (parsed.issues.length) {
        throw new Error("Live statistics payload failed context validation");
      }
      samples.push({
        metric,
        observationCount: parsed.observations.length,
        observedSpecs: parsed.observations.map((row) => `${row.className}::${row.specName}`),
        statistics: parsed.observations.map((row) => ({
          spec: `${row.className}::${row.specName}`,
          median: row.median,
          totalParses: row.totalParses,
          phaseName: row.phaseName,
          apiPath: row.apiPath,
        })),
      });
    }
  }
  return {
    retrievedAt: retrievedAt.toISOString(),
    phase: { number: phase.id, name: phase.name },
    filters,
    weekNumber,
    locations,
    selectedLocation: input.location ?? null,
    samples,
    publicationEligible: false as const,
    limitation: "Discovery only: no verified level cap, role map, patch separation or ranks.",
  };
}

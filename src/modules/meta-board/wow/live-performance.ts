import { z } from "zod";

const modes = z.enum(["dungeon", "raid"]);
const roles = z.enum(["dps", "tank", "healer"]);
const metrics = z.enum(["avg_dps", "avg_dtps", "avg_hps"]);
const specKey = z.string().regex(/^[^:]+::[^:]+$/);
const date = z.iso.datetime();
const phase = z.object({ number: z.number().int().positive(), name: z.string().min(1) });
const url = z.url();
const selector = z.string().regex(/^\S(?:.*\S)?$/);
const filtersSchema = z.strictObject({
  difficulty: selector,
  bracket: selector,
  damageMode: selector,
});

export type WowLiveFilters = z.infer<typeof filtersSchema>;
export const DEFAULT_WOW_LIVE_FILTERS: WowLiveFilters = {
  difficulty: "all",
  bracket: "all",
  damageMode: "standard",
};

export function parseWowLiveFilters(value: unknown): WowLiveFilters {
  return filtersSchema.parse(value);
}

function filterKey(filters: WowLiveFilters) {
  return JSON.stringify([filters.difficulty, filters.bracket, filters.damageMode]);
}

function requireComparableScope(mode: string, filters: WowLiveFilters) {
  const selectors = [filters.bracket, filters.difficulty];
  const aggregate = selectors.some((value) => value.toLowerCase() === "all");
  if (mode === "raid" && aggregate) {
    throw new Error("Raid requires a specific reviewed bracket and difficulty");
  }
}
const officialUrl = url.refine((value) => {
  const parsed = new URL(value);
  return (
    parsed.protocol === "https:" &&
    ["news.blizzard.com", "worldofwarcraft.blizzard.com", "us.forums.blizzard.com"].includes(
      parsed.hostname,
    )
  );
});

const reviewSchema = z.object({
  mode: modes,
  role: roles,
  phase,
  filters: filtersSchema,
  levelCap: z.literal(60),
  checkedAt: date,
  officialSourceUrl: officialUrl,
  scopeReason: z.string().min(20),
  locationKind: z.enum(["dungeon", "raid-encounter"]),
  locations: z.array(z.string().min(1)).min(2),
  eligibleSpecs: z.array(specKey).min(2),
  excludedSpecs: z.array(specKey),
  sourceTermsReviewed: z.literal(true),
  scopeVerified: z.literal(true),
});

export function parseWowLiveReview(value: unknown) {
  const review = reviewSchema.parse(value);
  requireComparableScope(review.mode, review.filters);
  assertUnique(review.locations, "reviewed location");
  return review;
}

const statisticSchema = z.object({
  spec: specKey,
  median: z.number().nonnegative(),
  totalParses: z.number().int().nonnegative(),
  phaseName: z.string().nullable(),
  apiPath: z.string(),
});

const sampleSchema = z.object({
  metric: metrics,
  observationCount: z.number().int().nonnegative(),
  statistics: z.array(statisticSchema),
});

const probeSchema = z.object({
  retrievedAt: date,
  phase,
  filters: filtersSchema,
  locations: z.array(z.string().min(1)),
  selectedLocation: z.string().min(1),
  samples: z.array(sampleSchema),
  publicationEligible: z.literal(false),
});

const inputSchema = z.object({
  review: reviewSchema,
  probes: z.array(probeSchema).min(2),
});

const rowSchema = z.strictObject({
  spec: specKey,
  coverage: z.number().int().nonnegative(),
  sampleCount: z.number().int().nonnegative(),
  index: z.number().positive().nullable(),
  tier: z.enum(["S", "A", "B", "C", "Pending", "Unrated"]),
});

const boardSchema = z.strictObject({
  schemaVersion: z.literal(1),
  source: z.literal("Forever Logs"),
  sourceUrl: z.literal("https://foreverlogs.gg/"),
  levelCap: z.literal(60),
  mode: modes,
  role: roles,
  metric: metrics,
  phase,
  filters: filtersSchema,
  checkedAt: date,
  capturedAt: date,
  officialSourceUrl: officialUrl,
  scopeReason: z.string().min(20),
  locations: z.array(z.string().min(1)).min(2),
  timeWindow: z.literal("phase-aggregate"),
  rows: z.array(rowSchema).min(2),
});

export type WowLiveBoard = z.infer<typeof boardSchema>;
type WowLiveRow = z.infer<typeof rowSchema>;
type Statistic = z.infer<typeof statisticSchema>;

const metricByRole = {
  dps: "avg_dps",
  tank: "avg_dtps",
  healer: "avg_hps",
} as const;

const MIN_LOCATION_PARSES = 5;
const MIN_TOTAL_PARSES = 20;
const MAX_REVIEW_AGE = 24 * 60 * 60 * 1000;

function assertUnique(values: readonly string[], label: string) {
  if (new Set(values).size !== values.length) throw new Error("Duplicate " + label);
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[middle]!;
  return (sorted[middle - 1]! + sorted[middle]!) / 2;
}

function dpsTier(index: number): WowLiveRow["tier"] {
  if (index >= 120) return "S";
  if (index >= 105) return "A";
  if (index >= 90) return "B";
  return "C";
}

function expectedPath(
  number: number,
  location: string,
  role: WowLiveBoard["role"],
  filters: WowLiveFilters,
) {
  const params = new URLSearchParams({
    phase: String(number),
    location,
    metric: metricByRole[role],
    difficulty: filters.difficulty,
    bracket: filters.bracket,
    damageMode: filters.damageMode,
  });
  if (role !== "healer") params.set("role", role);
  return "/api/public/v1/statistics?" + params.toString();
}

/**
 * Derive a public comparison from privately retained, manually reviewed diagnostic receipts.
 * No API access, production writes, or implicit promotion of phase-wide data to post-hotfix data.
 * Equal location weights and the same fully covered comparison cohort avoid mixing encounters.
 */
export function buildWowLiveBoard(value: unknown, now = new Date()): WowLiveBoard {
  const { probes, review: rawReview } = inputSchema.parse(value);
  const review = parseWowLiveReview(rawReview);
  assertUnique(review.eligibleSpecs, "eligible spec");
  assertUnique(review.excludedSpecs, "excluded spec");
  assertUnique(
    probes.map((probe) => probe.selectedLocation),
    "probe location",
  );
  const eligible = new Set(review.eligibleSpecs);
  const excluded = new Set(review.excludedSpecs);
  for (const spec of eligible) {
    if (excluded.has(spec)) throw new Error("Overlapping role taxonomy");
  }
  if ((review.mode === "dungeon") !== (review.locationKind === "dungeon")) {
    throw new Error("Location kind does not match mode");
  }
  const reviewTime = Date.parse(review.checkedAt);
  if (reviewTime > now.getTime() || now.getTime() - reviewTime > MAX_REVIEW_AGE) {
    throw new Error("Review is not recent");
  }
  if (probes.length !== review.locations.length) throw new Error("Missing location receipt");

  const metric = metricByRole[review.role];
  const data = new Map<string, Map<string, Statistic>>();
  let latest = 0;
  for (const probe of probes) {
    const location = probe.selectedLocation;
    if (!review.locations.includes(location) || !probe.locations.includes(location)) {
      throw new Error("Unreviewed location");
    }
    if (probe.phase.number !== review.phase.number || probe.phase.name !== review.phase.name) {
      throw new Error("Phase mismatch");
    }
    if (filterKey(probe.filters) !== filterKey(review.filters)) {
      throw new Error("Receipt filters mismatch");
    }
    const captured = Date.parse(probe.retrievedAt);
    const age = now.getTime() - captured;
    if (age < 0 || age > MAX_REVIEW_AGE || Math.abs(captured - reviewTime) > MAX_REVIEW_AGE) {
      throw new Error("Receipt time does not match review");
    }
    latest = Math.max(latest, captured);
    const samples = probe.samples.filter((sample) => sample.metric === metric);
    const sample = samples[0];
    if (samples.length !== 1 || !sample || sample.observationCount !== sample.statistics.length) {
      throw new Error("Invalid metric receipt");
    }
    const rows = new Map<string, Statistic>();
    const seen = new Set<string>();
    const path = expectedPath(review.phase.number, location, review.role, review.filters);
    for (const stat of sample.statistics) {
      if (seen.has(stat.spec)) throw new Error("Duplicate spec observation");
      seen.add(stat.spec);
      if (stat.apiPath !== path) throw new Error("Statistics query mismatch");
      if (stat.phaseName !== null && stat.phaseName !== review.phase.name) {
        throw new Error("Statistics phase mismatch");
      }
      if (!eligible.has(stat.spec) && !excluded.has(stat.spec)) {
        throw new Error("Unreviewed spec taxonomy");
      }
      if (eligible.has(stat.spec) && stat.median > 0 && stat.totalParses >= MIN_LOCATION_PARSES) {
        rows.set(stat.spec, stat);
      }
    }
    data.set(location, rows);
  }

  const rows: WowLiveRow[] = review.eligibleSpecs.map((spec) => {
    const observations = [...data.values()].map((location) => location.get(spec));
    const valid = observations.filter((stat): stat is Statistic => stat !== undefined);
    const sampleCount = valid.reduce((sum, stat) => sum + stat.totalParses, 0);
    return { spec, coverage: valid.length, sampleCount, index: null, tier: "Pending" };
  });

  const complete = rows.filter(
    (row) => row.coverage === review.locations.length && row.sampleCount >= MIN_TOTAL_PARSES,
  );
  if (complete.length >= 2) {
    const benchmarks = review.locations.map((location) => {
      const records = data.get(location)!;
      return median(complete.map((row) => records.get(row.spec)!.median));
    });
    for (const row of complete) {
      const ratios = review.locations.map((location, i) => {
        const stat = data.get(location)!.get(row.spec)!;
        return stat.median / benchmarks[i]!;
      });
      const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
      const index = Math.round((total * 1000) / ratios.length);
      row.index = index / 10;
      if (!Number.isFinite(row.index) || row.index <= 0) {
        row.index = null;
        continue;
      }
      // HPS/DTPS are descriptive statistics, not overall role strength or a rank.
      row.tier = review.role === "dps" ? dpsTier(row.index) : "Unrated";
    }
  }

  rows.sort((a, b) => {
    if (review.role === "dps" && a.index !== b.index) {
      return (b.index ?? -1) - (a.index ?? -1);
    }
    return a.spec.localeCompare(b.spec);
  });

  return {
    schemaVersion: 1,
    source: "Forever Logs",
    sourceUrl: "https://foreverlogs.gg/",
    levelCap: 60,
    mode: review.mode,
    role: review.role,
    metric,
    phase: review.phase,
    filters: review.filters,
    checkedAt: review.checkedAt,
    capturedAt: new Date(latest).toISOString(),
    officialSourceUrl: review.officialSourceUrl,
    scopeReason: review.scopeReason,
    locations: review.locations,
    timeWindow: "phase-aggregate",
    rows,
  };
}

/** Validate the reviewed public registry again before rendering, without accepting raw receipts. */
export function wowLiveBoardKey(board: WowLiveBoard) {
  return JSON.stringify([board.mode, board.role, filterKey(board.filters)]);
}

export function parseWowLiveBoards(value: unknown): WowLiveBoard[] {
  const boards = z.array(boardSchema).parse(value);
  assertUnique(boards.map(wowLiveBoardKey), "public mode/role/scope");
  for (const board of boards) {
    requireComparableScope(board.mode, board.filters);
    assertUnique(board.locations, "public location");
    assertUnique(
      board.rows.map((row) => row.spec),
      "public spec",
    );
    if (board.metric !== metricByRole[board.role]) throw new Error("Public metric mismatch");
    const age = Math.abs(Date.parse(board.capturedAt) - Date.parse(board.checkedAt));
    if (age > MAX_REVIEW_AGE) throw new Error("Public review time mismatch");
    for (const row of board.rows) {
      if (row.coverage > board.locations.length) throw new Error("Invalid public coverage");
      if (row.sampleCount < row.coverage * MIN_LOCATION_PARSES) {
        throw new Error("Invalid public sample count");
      }
      if (row.index === null) {
        if (row.tier !== "Pending") throw new Error("Grade without evidence");
        continue;
      }
      if (row.coverage !== board.locations.length || row.sampleCount < MIN_TOTAL_PARSES) {
        throw new Error("Index without sufficient coverage");
      }
      const expectedTier = board.role === "dps" ? dpsTier(row.index) : "Unrated";
      if (row.tier !== expectedTier) throw new Error("Invalid public grade");
    }
    if (board.rows.filter((row) => row.index !== null).length === 1) {
      throw new Error("Missing comparison cohort");
    }
  }
  return boards;
}

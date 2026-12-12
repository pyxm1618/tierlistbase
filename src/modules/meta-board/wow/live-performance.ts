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

const VALID_DIFFICULTIES = new Set(["all", "normal", "heroic", "mythic", "ascended"]);
const VALID_DAMAGE_MODES = new Set(["standard", "boss-only", "trash"]);

function requireValidProviderFilters(filters: WowLiveFilters) {
  if (!VALID_DIFFICULTIES.has(filters.difficulty)) {
    throw new Error(`Unsupported provider difficulty filter: ${filters.difficulty}`);
  }
  if (!VALID_DAMAGE_MODES.has(filters.damageMode)) {
    throw new Error(`Unsupported provider damageMode filter: ${filters.damageMode}`);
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
  scopeLabel: z.string().min(4).max(120).optional(),
  mode: modes,
  role: roles,
  phase,
  filters: filtersSchema,
  weekNumber: z.number().int().positive().nullable().optional(),
  levelCap: z.literal(60),
  checkedAt: date,
  officialSourceUrl: officialUrl,
  scopeReason: z.string().min(20),
  locationKind: z.enum(["dungeon", "raid-instance", "raid-encounter"]),
  locations: z.array(z.string().min(1)).min(2),
  eligibleSpecs: z.array(specKey).min(2),
  excludedSpecs: z.array(specKey),
  sourceTermsReviewed: z.literal(true),
  scopeVerified: z.literal(true),
});

export type WowLiveReview = z.infer<typeof reviewSchema>;

export function parseWowLiveReview(value: unknown): WowLiveReview {
  const review = reviewSchema.parse(value);
  requireValidProviderFilters(review.filters);
  if (review.mode === "dungeon" && review.locationKind !== "dungeon") {
    throw new Error("Location kind does not match mode");
  }
  if (review.mode === "raid" && review.locationKind === "dungeon") {
    throw new Error("Location kind does not match mode");
  }
  assertUnique(review.locations, "reviewed location");
  return review;
}

const statisticSchema = z.object({
  spec: specKey,
  median: z.number().nonnegative(),
  totalParses: z.number().int().nonnegative(),
  phaseName: z.string().nullable(),
  weekNumber: z.number().int().positive().nullable(),
  apiPath: z.string(),
});

const sampleSchema = z.object({
  metric: metrics,
  verifiedWeekNumber: z.number().int().positive().nullable(),
  observationCount: z.number().int().nonnegative(),
  statistics: z.array(statisticSchema),
});

const probeSchema = z.object({
  retrievedAt: date,
  phase,
  filters: filtersSchema,
  weekNumber: z.number().int().positive().nullable(),
  locations: z.array(z.string().min(1)),
  selectedLocation: z.string().min(1),
  samples: z.array(sampleSchema),
  publicationEligible: z.literal(false),
});

const inputSchema = z.object({
  review: reviewSchema,
  probes: z.array(probeSchema).min(2),
});

const coverageStatusSchema = z.enum(["full", "partial", "insufficient"]);
const confidenceSchema = z.enum(["high", "medium", "low", "insufficient"]);
const evaluationTypeSchema = z.enum([
  "preliminary-log",
  "descriptive-metric",
  "partial-observation",
  "pending",
]);

const rowSchema = z.strictObject({
  spec: specKey,
  coverage: z.number().int().nonnegative(),
  coveredLocations: z.array(z.string().min(1)),
  missingLocations: z.array(z.string().min(1)),
  sampleCount: z.number().int().nonnegative(),
  index: z.number().positive().nullable(),
  tier: z.enum(["S", "A", "B", "C", "Pending", "Unrated"]),
  coverageStatus: coverageStatusSchema,
  confidence: confidenceSchema,
  evaluationType: evaluationTypeSchema,
});

const boardSchema = z.strictObject({
  schemaVersion: z.literal(3),
  scopeLabel: z.string().min(4).max(120),
  source: z.literal("Forever Logs"),
  sourceUrl: z.literal("https://foreverlogs.gg/"),
  levelCap: z.literal(60),
  mode: modes,
  role: roles,
  metric: metrics,
  phase,
  filters: filtersSchema,
  weekNumber: z.number().int().positive().nullable(),
  checkedAt: date,
  capturedAt: date,
  officialSourceUrl: officialUrl,
  scopeReason: z.string().min(20),
  locationKind: z.enum(["dungeon", "raid-instance", "raid-encounter"]),
  locations: z.array(z.string().min(1)).min(2),
  minCoverageRequired: z.number().int().min(2),
  excludedSpecs: z.array(specKey),
  timeWindow: z.enum(["phase-aggregate", "phase-week"]),
  rows: z.array(rowSchema).min(2),
});

export type WowLiveBoard = z.infer<typeof boardSchema>;
export type WowLiveRow = z.infer<typeof rowSchema>;
type Statistic = z.infer<typeof statisticSchema>;

const metricByRole = {
  dps: "avg_dps",
  tank: "avg_dtps",
  healer: "avg_hps",
} as const;

export const MIN_LOCATION_PARSES = 5;
export const MIN_TOTAL_PARSES = 20;
const MEDIUM_CONFIDENCE_PARSES = 50;
const HIGH_CONFIDENCE_PARSES = 100;
const HIGH_CONFIDENCE_LOCATIONS = 3;
const MAX_REVIEW_AGE = 24 * 60 * 60 * 1000;
export const MAX_LIVE_DISPLAY_AGE_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Main comparable rankings strictly require full coverage of the exact same location set.
 * Partial-coverage specs remain visible as separate observations and are never ranked or
 * sorted against full-coverage specs.
 */
export function minCoverageForLocations(locationCount: number) {
  return locationCount;
}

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

export function classifyWowLiveConfidence(
  coverage: number,
  sampleCount: number,
  requiredLocations: number,
): WowLiveRow["confidence"] {
  if (coverage < requiredLocations || sampleCount < MIN_TOTAL_PARSES) return "insufficient";
  if (sampleCount >= HIGH_CONFIDENCE_PARSES && coverage >= HIGH_CONFIDENCE_LOCATIONS) {
    return "high";
  }
  if (sampleCount >= MEDIUM_CONFIDENCE_PARSES) return "medium";
  return "low";
}

function defaultScopeLabel(review: WowLiveReview) {
  const modeLabel = review.mode === "dungeon" ? "Level 60 Dungeons" : "Level 60 Raids";
  const damageLabel =
    review.filters.damageMode === "boss-only" ? "Boss-Only" : "Standard (All Damage)";
  return `${modeLabel} · ${damageLabel}`;
}

function expectedPath(
  number: number,
  location: string,
  role: WowLiveBoard["role"],
  filters: WowLiveFilters,
  weekNumber: number | null,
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
  if (weekNumber !== null) params.set("weekNumber", String(weekNumber));
  return "/api/public/v1/statistics?" + params.toString();
}

/**
 * Derive a public comparison from privately retained, manually reviewed diagnostic receipts.
 * No API access, production writes, or implicit promotion of phase-wide data to post-hotfix data.
 * Only specs with full coverage of the exact same location set enter the main comparable cohort;
 * partial-coverage specs retain their true sample counts and covered/missing locations separately.
 */
export function buildWowLiveBoard(value: unknown, now = new Date()): WowLiveBoard {
  const { probes, review: rawReview } = inputSchema.parse(value);
  const review = parseWowLiveReview(rawReview);
  const weekNumber = review.weekNumber ?? null;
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
    if (probe.weekNumber !== weekNumber) {
      throw new Error("Receipt weekNumber mismatch");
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
    if (sample.verifiedWeekNumber !== weekNumber) {
      throw new Error("Sample verifiedWeekNumber mismatch");
    }
    const rows = new Map<string, Statistic>();
    const seen = new Set<string>();
    const path = expectedPath(
      review.phase.number,
      location,
      review.role,
      review.filters,
      weekNumber,
    );
    for (const stat of sample.statistics) {
      if (seen.has(stat.spec)) throw new Error("Duplicate spec observation");
      seen.add(stat.spec);
      if (stat.apiPath !== path) throw new Error("Statistics query mismatch");
      if (stat.phaseName !== null && stat.phaseName !== review.phase.name) {
        throw new Error("Statistics phase mismatch");
      }
      if (stat.weekNumber !== weekNumber) {
        throw new Error("Statistics weekNumber mismatch");
      }
      if (!eligible.has(stat.spec) && !excluded.has(stat.spec)) {
        throw new Error(`Unreviewed spec taxonomy: ${stat.spec}`);
      }
      if (eligible.has(stat.spec) && stat.median > 0 && stat.totalParses >= MIN_LOCATION_PARSES) {
        rows.set(stat.spec, stat);
      }
    }
    data.set(location, rows);
  }

  const requiredLocations = minCoverageForLocations(review.locations.length);
  const rows: WowLiveRow[] = review.eligibleSpecs.map((spec) => {
    const coveredLocations: string[] = [];
    const missingLocations: string[] = [];
    let sampleCount = 0;
    for (const location of review.locations) {
      const stat = data.get(location)?.get(spec);
      if (stat) {
        coveredLocations.push(location);
        sampleCount += stat.totalParses;
      } else {
        missingLocations.push(location);
      }
    }
    const isFull = coveredLocations.length === requiredLocations && sampleCount >= MIN_TOTAL_PARSES;
    const isPartial = !isFull && coveredLocations.length > 0;
    return {
      spec,
      coverage: coveredLocations.length,
      coveredLocations,
      missingLocations,
      sampleCount,
      index: null,
      tier: "Pending",
      coverageStatus: isFull ? "full" : isPartial ? "partial" : "insufficient",
      confidence: classifyWowLiveConfidence(
        coveredLocations.length,
        sampleCount,
        requiredLocations,
      ),
      evaluationType: isPartial ? "partial-observation" : "pending",
    };
  });

  // Strict comparability: only specs covering the exact same full location set are scored & ranked.
  const fullCohort = rows.filter((row) => row.coverageStatus === "full");

  if (fullCohort.length >= 2) {
    const benchmarks = new Map<string, number>();
    for (const location of review.locations) {
      const records = data.get(location)!;
      const anchorValues = fullCohort.map((row) => records.get(row.spec)!.median);
      benchmarks.set(location, median(anchorValues));
    }

    for (const row of fullCohort) {
      const ratios = review.locations.map((location) => {
        const stat = data.get(location)!.get(row.spec)!;
        const benchmark = benchmarks.get(location)!;
        return stat.median / benchmark;
      });
      const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
      const index = Math.round((total * 1000) / ratios.length);
      row.index = index / 10;
      if (!Number.isFinite(row.index) || row.index <= 0) {
        row.index = null;
        row.coverageStatus = "insufficient";
        row.confidence = "insufficient";
        row.evaluationType = "pending";
        continue;
      }
      // HPS/DTPS are descriptive statistics, not overall role strength or a rank.
      if (review.role === "dps") {
        row.tier = dpsTier(row.index);
        row.evaluationType = "preliminary-log";
      } else {
        row.tier = "Unrated";
        row.evaluationType = "descriptive-metric";
      }
    }
  } else {
    // Fewer than 2 full-coverage specs -> no comparable cohort can be formed.
    for (const row of fullCohort) {
      row.coverageStatus = "partial";
      row.confidence = "insufficient";
      row.evaluationType = "partial-observation";
    }
  }

  rows.sort((a, b) => {
    const aFull = a.index !== null;
    const bFull = b.index !== null;
    if (aFull !== bFull) return aFull ? -1 : 1;
    if (aFull && bFull && review.role === "dps" && a.index !== b.index) {
      return (b.index ?? -1) - (a.index ?? -1);
    }
    return a.spec.localeCompare(b.spec);
  });

  return {
    schemaVersion: 3,
    scopeLabel: review.scopeLabel ?? defaultScopeLabel(review),
    source: "Forever Logs",
    sourceUrl: "https://foreverlogs.gg/",
    levelCap: 60,
    mode: review.mode,
    role: review.role,
    metric,
    phase: review.phase,
    filters: review.filters,
    weekNumber,
    checkedAt: review.checkedAt,
    capturedAt: new Date(latest).toISOString(),
    officialSourceUrl: review.officialSourceUrl,
    scopeReason: review.scopeReason,
    locationKind: review.locationKind,
    locations: review.locations,
    minCoverageRequired: requiredLocations,
    excludedSpecs: [...review.excludedSpecs],
    timeWindow: weekNumber === null ? "phase-aggregate" : "phase-week",
    rows,
  };
}

/** Unique identity key for one published board scope. */
export function wowLiveBoardKey(board: WowLiveBoard) {
  return JSON.stringify([board.mode, board.role, filterKey(board.filters), board.weekNumber]);
}

export function isWowLiveBoardStale(board: WowLiveBoard, now = new Date()) {
  const age = now.getTime() - Date.parse(board.capturedAt);
  return age < 0 || age > MAX_LIVE_DISPLAY_AGE_MS;
}

/** Validate the reviewed public registry again before rendering, without accepting raw receipts. */
export function parseWowLiveBoards(value: unknown): WowLiveBoard[] {
  const boards = z.array(boardSchema).parse(value);
  assertUnique(boards.map(wowLiveBoardKey), "public mode/role/scope");
  for (const board of boards) {
    requireValidProviderFilters(board.filters);
    if (board.mode === "dungeon" && board.locationKind !== "dungeon") {
      throw new Error("Public location kind mismatch");
    }
    if (board.mode === "raid" && board.locationKind === "dungeon") {
      throw new Error("Public location kind mismatch");
    }
    // S1: Enforce weekNumber <-> timeWindow consistency.
    const expectedWindow = board.weekNumber === null ? "phase-aggregate" : "phase-week";
    if (board.timeWindow !== expectedWindow) {
      throw new Error("Public timeWindow does not match weekNumber");
    }
    assertUnique(board.locations, "public location");
    assertUnique(
      board.rows.map((row) => row.spec),
      "public spec",
    );
    assertUnique(board.excludedSpecs, "public excluded spec");
    if (board.metric !== metricByRole[board.role]) throw new Error("Public metric mismatch");
    const expectedMinCoverage = minCoverageForLocations(board.locations.length);
    if (board.minCoverageRequired !== expectedMinCoverage) {
      throw new Error("Public minCoverageRequired mismatch");
    }
    const age = Math.abs(Date.parse(board.capturedAt) - Date.parse(board.checkedAt));
    if (age > MAX_REVIEW_AGE) throw new Error("Public review time mismatch");
    const locationSet = new Set(board.locations);

    for (const row of board.rows) {
      if (row.coverage > board.locations.length) throw new Error("Invalid public coverage");
      if (row.sampleCount < row.coverage * MIN_LOCATION_PARSES) {
        throw new Error("Invalid public sample count");
      }
      assertUnique(row.coveredLocations, "public covered location");
      assertUnique(row.missingLocations, "public missing location");
      if (row.coveredLocations.length !== row.coverage) {
        throw new Error("Public coveredLocations length does not match coverage");
      }
      if (row.coveredLocations.length + row.missingLocations.length !== board.locations.length) {
        throw new Error("Public covered/missing locations do not partition board locations");
      }
      const coveredSet = new Set(row.coveredLocations);
      for (const loc of row.coveredLocations) {
        if (!locationSet.has(loc)) throw new Error("Unknown public covered location");
      }
      for (const loc of row.missingLocations) {
        if (!locationSet.has(loc) || coveredSet.has(loc)) {
          throw new Error("Invalid public missing location");
        }
      }

      if (row.index === null) {
        if (row.tier !== "Pending") throw new Error("Grade without evidence");
        if (row.confidence !== "insufficient") {
          throw new Error("Invalid confidence for unindexed row");
        }
        if (row.coverage === 0) {
          if (row.coverageStatus !== "insufficient" || row.evaluationType !== "pending") {
            throw new Error("Invalid insufficient-coverage row state");
          }
        } else if (
          row.coverageStatus !== "partial" ||
          row.evaluationType !== "partial-observation"
        ) {
          throw new Error("Invalid partial-coverage row state");
        }
        continue;
      }

      // R1: Indexed rows MUST have full location coverage and meet sample + confidence rules.
      if (row.coverage !== board.locations.length || row.sampleCount < MIN_TOTAL_PARSES) {
        throw new Error("Index without full location coverage");
      }
      if (row.coverageStatus !== "full") {
        throw new Error("Invalid public coverage status");
      }
      const expectedConfidence = classifyWowLiveConfidence(
        row.coverage,
        row.sampleCount,
        board.locations.length,
      );
      if (row.confidence !== expectedConfidence) {
        throw new Error("Public confidence does not match sample/coverage thresholds");
      }
      const expectedTier = board.role === "dps" ? dpsTier(row.index) : "Unrated";
      const expectedType = board.role === "dps" ? "preliminary-log" : "descriptive-metric";
      if (row.tier !== expectedTier || row.evaluationType !== expectedType) {
        throw new Error("Invalid public grade");
      }
    }
    if (board.rows.filter((row) => row.index !== null).length === 1) {
      throw new Error("Missing comparison cohort");
    }
  }
  return boards;
}

export type WowLiveBoardRowDiff = {
  readonly spec: string;
  readonly changeType: "added" | "removed" | "updated";
  readonly previousTier: WowLiveRow["tier"] | null;
  readonly nextTier: WowLiveRow["tier"] | null;
  readonly previousIndex: number | null;
  readonly nextIndex: number | null;
  readonly indexDelta: number | null;
  readonly previousCoverage: number | null;
  readonly nextCoverage: number | null;
  readonly coverageDelta: number;
  readonly previousSampleCount: number | null;
  readonly nextSampleCount: number | null;
  readonly sampleDelta: number;
  readonly previousCoverageStatus: WowLiveRow["coverageStatus"] | null;
  readonly nextCoverageStatus: WowLiveRow["coverageStatus"] | null;
};

export type WowLiveMetadataChange = {
  readonly field:
    | "phase"
    | "locations"
    | "locationKind"
    | "eligibleSpecs"
    | "excludedSpecs"
    | "filters"
    | "weekNumber"
    | "timeWindow"
    | "minCoverageRequired"
    | "scopeLabel"
    | "officialSourceUrl";
  readonly previous: unknown;
  readonly next: unknown;
};

export type WowLiveBoardDiff = {
  readonly key: string;
  readonly scopeLabel: string;
  readonly status: "added" | "updated" | "unchanged" | "removed";
  readonly capturedAtChanged: boolean;
  readonly metadataChanges: readonly WowLiveMetadataChange[];
  readonly rowChanges: readonly WowLiveBoardRowDiff[];
};

function arraysEqual(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function collectMetadataChanges(
  oldBoard: WowLiveBoard,
  nextBoard: WowLiveBoard,
): readonly WowLiveMetadataChange[] {
  const changes: WowLiveMetadataChange[] = [];
  if (
    oldBoard.phase.number !== nextBoard.phase.number ||
    oldBoard.phase.name !== nextBoard.phase.name
  ) {
    changes.push({ field: "phase", previous: oldBoard.phase, next: nextBoard.phase });
  }
  if (!arraysEqual(oldBoard.locations, nextBoard.locations)) {
    changes.push({ field: "locations", previous: oldBoard.locations, next: nextBoard.locations });
  }
  if (oldBoard.locationKind !== nextBoard.locationKind) {
    changes.push({
      field: "locationKind",
      previous: oldBoard.locationKind,
      next: nextBoard.locationKind,
    });
  }
  const oldEligible = oldBoard.rows.map((row) => row.spec).sort();
  const nextEligible = nextBoard.rows.map((row) => row.spec).sort();
  if (!arraysEqual(oldEligible, nextEligible)) {
    changes.push({ field: "eligibleSpecs", previous: oldEligible, next: nextEligible });
  }
  const oldExcluded = [...oldBoard.excludedSpecs].sort();
  const nextExcluded = [...nextBoard.excludedSpecs].sort();
  if (!arraysEqual(oldExcluded, nextExcluded)) {
    changes.push({ field: "excludedSpecs", previous: oldExcluded, next: nextExcluded });
  }
  if (filterKey(oldBoard.filters) !== filterKey(nextBoard.filters)) {
    changes.push({ field: "filters", previous: oldBoard.filters, next: nextBoard.filters });
  }
  if (oldBoard.weekNumber !== nextBoard.weekNumber) {
    changes.push({
      field: "weekNumber",
      previous: oldBoard.weekNumber,
      next: nextBoard.weekNumber,
    });
  }
  if (oldBoard.timeWindow !== nextBoard.timeWindow) {
    changes.push({
      field: "timeWindow",
      previous: oldBoard.timeWindow,
      next: nextBoard.timeWindow,
    });
  }
  if (oldBoard.minCoverageRequired !== nextBoard.minCoverageRequired) {
    changes.push({
      field: "minCoverageRequired",
      previous: oldBoard.minCoverageRequired,
      next: nextBoard.minCoverageRequired,
    });
  }
  if (oldBoard.scopeLabel !== nextBoard.scopeLabel) {
    changes.push({
      field: "scopeLabel",
      previous: oldBoard.scopeLabel,
      next: nextBoard.scopeLabel,
    });
  }
  if (oldBoard.officialSourceUrl !== nextBoard.officialSourceUrl) {
    changes.push({
      field: "officialSourceUrl",
      previous: oldBoard.officialSourceUrl,
      next: nextBoard.officialSourceUrl,
    });
  }
  return changes;
}

/**
 * Compute complete structured diffs between a previous and candidate snapshot registry for review.
 * Reports spec additions, spec removals, metric/tier/coverage/sample updates, and board-level
 * metadata/context changes independently of capturedAt timestamps.
 */
export function diffWowLiveBoards(
  previous: readonly WowLiveBoard[],
  next: readonly WowLiveBoard[],
): readonly WowLiveBoardDiff[] {
  const prevByKey = new Map(previous.map((board) => [wowLiveBoardKey(board), board] as const));
  const nextByKey = new Map(next.map((board) => [wowLiveBoardKey(board), board] as const));
  const diffs: WowLiveBoardDiff[] = [];

  for (const [key, board] of nextByKey) {
    const old = prevByKey.get(key);
    if (!old) {
      diffs.push({
        key,
        scopeLabel: board.scopeLabel,
        status: "added",
        capturedAtChanged: true,
        metadataChanges: [],
        rowChanges: board.rows.map((row) => ({
          spec: row.spec,
          changeType: "added",
          previousTier: null,
          nextTier: row.tier,
          previousIndex: null,
          nextIndex: row.index,
          indexDelta: null,
          previousCoverage: null,
          nextCoverage: row.coverage,
          coverageDelta: row.coverage,
          previousSampleCount: null,
          nextSampleCount: row.sampleCount,
          sampleDelta: row.sampleCount,
          previousCoverageStatus: null,
          nextCoverageStatus: row.coverageStatus,
        })),
      });
      continue;
    }

    const metadataChanges = collectMetadataChanges(old, board);
    const oldRows = new Map(old.rows.map((row) => [row.spec, row] as const));
    const nextRows = new Map(board.rows.map((row) => [row.spec, row] as const));
    const rowChanges: WowLiveBoardRowDiff[] = [];

    for (const row of board.rows) {
      const prior = oldRows.get(row.spec);
      if (!prior) {
        rowChanges.push({
          spec: row.spec,
          changeType: "added",
          previousTier: null,
          nextTier: row.tier,
          previousIndex: null,
          nextIndex: row.index,
          indexDelta: null,
          previousCoverage: null,
          nextCoverage: row.coverage,
          coverageDelta: row.coverage,
          previousSampleCount: null,
          nextSampleCount: row.sampleCount,
          sampleDelta: row.sampleCount,
          previousCoverageStatus: null,
          nextCoverageStatus: row.coverageStatus,
        });
        continue;
      }
      const indexDelta =
        row.index !== null && prior.index !== null
          ? Math.round((row.index - prior.index) * 10) / 10
          : null;
      const sampleDelta = row.sampleCount - prior.sampleCount;
      const coverageDelta = row.coverage - prior.coverage;
      const locationsChanged = !arraysEqual(prior.coveredLocations, row.coveredLocations);
      if (
        prior.tier !== row.tier ||
        prior.index !== row.index ||
        prior.coverage !== row.coverage ||
        prior.coverageStatus !== row.coverageStatus ||
        prior.confidence !== row.confidence ||
        prior.evaluationType !== row.evaluationType ||
        locationsChanged ||
        sampleDelta !== 0
      ) {
        rowChanges.push({
          spec: row.spec,
          changeType: "updated",
          previousTier: prior.tier,
          nextTier: row.tier,
          previousIndex: prior.index,
          nextIndex: row.index,
          indexDelta,
          previousCoverage: prior.coverage,
          nextCoverage: row.coverage,
          coverageDelta,
          previousSampleCount: prior.sampleCount,
          nextSampleCount: row.sampleCount,
          sampleDelta,
          previousCoverageStatus: prior.coverageStatus,
          nextCoverageStatus: row.coverageStatus,
        });
      }
    }

    for (const prior of old.rows) {
      if (!nextRows.has(prior.spec)) {
        rowChanges.push({
          spec: prior.spec,
          changeType: "removed",
          previousTier: prior.tier,
          nextTier: null,
          previousIndex: prior.index,
          nextIndex: null,
          indexDelta: null,
          previousCoverage: prior.coverage,
          nextCoverage: null,
          coverageDelta: -prior.coverage,
          previousSampleCount: prior.sampleCount,
          nextSampleCount: null,
          sampleDelta: -prior.sampleCount,
          previousCoverageStatus: prior.coverageStatus,
          nextCoverageStatus: null,
        });
      }
    }

    const capturedAtChanged = old.capturedAt !== board.capturedAt;
    const hasSubstantiveChange = rowChanges.length > 0 || metadataChanges.length > 0;
    diffs.push({
      key,
      scopeLabel: board.scopeLabel,
      status: hasSubstantiveChange ? "updated" : "unchanged",
      capturedAtChanged,
      metadataChanges,
      rowChanges,
    });
  }

  for (const [key, old] of prevByKey) {
    if (!nextByKey.has(key)) {
      diffs.push({
        key,
        scopeLabel: old.scopeLabel,
        status: "removed",
        capturedAtChanged: true,
        metadataChanges: [],
        rowChanges: old.rows.map((prior) => ({
          spec: prior.spec,
          changeType: "removed",
          previousTier: prior.tier,
          nextTier: null,
          previousIndex: prior.index,
          nextIndex: null,
          indexDelta: null,
          previousCoverage: prior.coverage,
          nextCoverage: null,
          coverageDelta: -prior.coverage,
          previousSampleCount: prior.sampleCount,
          nextSampleCount: null,
          sampleDelta: -prior.sampleCount,
          previousCoverageStatus: prior.coverageStatus,
          nextCoverageStatus: null,
        })),
      });
    }
  }

  return diffs;
}

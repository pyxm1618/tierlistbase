import { describe, expect, it } from "vitest";
import {
  buildWowLiveBoard,
  diffWowLiveBoards,
  isWowLiveBoardStale,
  parseWowLiveBoards,
  type WowLiveBoard,
} from "../../../src/modules/meta-board/wow/live-performance";
import { getWowLiveBoards } from "../../../src/modules/meta-board/wow/live-performance-registry";

const checkedAt = "2026-12-12T10:00:00.000Z";
const now = new Date(checkedAt);
const phase = { number: 2, name: "Synthetic phase" };
const locations = ["Synthetic A", "Synthetic B"];
const eligibleSpecs = ["Mage::Fire", "Hunter::Beast Mastery", "Warrior::Arms"];

type Role = "dps" | "tank" | "healer";
type Mode = "dungeon" | "raid";

function fixture(
  role: Role = "dps",
  mode: Mode = "dungeon",
  damageMode = "standard",
  weekNumber: number | null = null,
) {
  const filters = {
    difficulty: "all",
    bracket: "all",
    damageMode,
  };
  const metric = { dps: "avg_dps", tank: "avg_dtps", healer: "avg_hps" }[role];
  return {
    review: {
      scopeLabel: `Synthetic ${mode} ${role} (${damageMode})`,
      mode,
      role,
      phase,
      filters: { ...filters },
      weekNumber,
      levelCap: 60,
      checkedAt,
      officialSourceUrl: "https://news.blizzard.com/en-us/article/24315281/",
      scopeReason: "Synthetic data for unit verification only.",
      locationKind: mode === "raid" ? "raid-instance" : "dungeon",
      locations: [...locations],
      eligibleSpecs: [...eligibleSpecs],
      excludedSpecs: [] as string[],
      sourceTermsReviewed: true,
      scopeVerified: true,
    },
    probes: locations.map((location, i) => {
      const params = new URLSearchParams({
        phase: "2",
        location,
        metric,
        difficulty: filters.difficulty,
        bracket: filters.bracket,
        damageMode: filters.damageMode,
      });
      if (role !== "healer") params.set("role", role);
      if (weekNumber !== null) params.set("weekNumber", String(weekNumber));
      const apiPath = "/api/public/v1/statistics?" + params.toString();
      const statistics = [
        { spec: eligibleSpecs[0]!, median: 100 * (i + 1), totalParses: 15 },
        { spec: eligibleSpecs[1]!, median: 150 * (i + 1), totalParses: 15 },
        { spec: eligibleSpecs[2]!, median: 80 * (i + 1), totalParses: 1 },
      ].map((row) => ({ ...row, phaseName: phase.name, weekNumber, apiPath }));
      return {
        phase: { ...phase },
        filters: { ...filters },
        weekNumber,
        retrievedAt: checkedAt,
        locations: [...locations],
        selectedLocation: location,
        publicationEligible: false as const,
        samples: [
          {
            metric,
            verifiedWeekNumber: weekNumber,
            observationCount: statistics.length,
            statistics,
          },
        ],
      };
    }),
  };
}

describe("WoW reviewed live performance", () => {
  it("normalizes identical full-coverage cohorts and keeps thin samples pending", () => {
    const board = buildWowLiveBoard(fixture(), now);
    expect(board.schemaVersion).toBe(3);
    expect(board.timeWindow).toBe("phase-aggregate");
    expect(board.minCoverageRequired).toBe(2);
    expect(board.rows.map((row) => [row.spec, row.index, row.tier, row.evaluationType])).toEqual([
      ["Hunter::Beast Mastery", 120, "S", "preliminary-log"],
      ["Mage::Fire", 80, "C", "preliminary-log"],
      ["Warrior::Arms", null, "Pending", "pending"],
    ]);
    expect(board.rows[0]?.sampleCount).toBe(30);
    expect(board.rows[0]?.coverageStatus).toBe("full");
    expect(board.rows[0]?.coveredLocations).toEqual(locations);
    expect(board.rows[0]?.missingLocations).toEqual([]);
    expect(board.rows[2]?.coverageStatus).toBe("insufficient");
    expect(board.rows[2]?.missingLocations).toEqual(locations);
    expect(parseWowLiveBoards([board])).toEqual([board]);
  });

  it("does not turn HPS or DTPS into overall strength grades", () => {
    for (const role of ["tank", "healer"] as const) {
      const board = buildWowLiveBoard(fixture(role), now);
      const rated = board.rows.filter((row) => row.index !== null);
      expect(rated).toHaveLength(2);
      expect(rated.every((row) => row.tier === "Unrated")).toBe(true);
      expect(rated.every((row) => row.evaluationType === "descriptive-metric")).toBe(true);
      expect(parseWowLiveBoards([board])).toEqual([board]);
    }
  });

  it("R1 regression: excludes partial-coverage specs from main ranking to prevent rank reversal", () => {
    // Audit 2 counterexample: 3 locations, anchors set each location median to 100.
    // Full spec scores [100, 100, 130] -> 110.0 (A).
    // Partial spec scores [104, 104, missing] -> higher on shared A+B, must NOT enter main rank/tier.
    const threeLocs = ["Loc A", "Loc B", "Loc C"];
    const base = fixture("dps", "raid");
    base.review.locations = threeLocs;
    base.review.eligibleSpecs = [
      "Mage::Arcane",
      "Priest::Shadow",
      "Hunter::Marksmanship",
      "Hunter::Survival",
    ];
    const mediansByLoc: Record<string, Record<string, { median: number; parses: number }>> = {
      "Loc A": {
        "Mage::Arcane": { median: 100, parses: 20 },
        "Priest::Shadow": { median: 100, parses: 20 },
        "Hunter::Marksmanship": { median: 100, parses: 20 },
        "Hunter::Survival": { median: 104, parses: 20 },
      },
      "Loc B": {
        "Mage::Arcane": { median: 100, parses: 20 },
        "Priest::Shadow": { median: 100, parses: 20 },
        "Hunter::Marksmanship": { median: 100, parses: 20 },
        "Hunter::Survival": { median: 104, parses: 20 },
      },
      "Loc C": {
        "Mage::Arcane": { median: 100, parses: 20 },
        "Priest::Shadow": { median: 100, parses: 20 },
        "Hunter::Marksmanship": { median: 130, parses: 20 },
        "Hunter::Survival": { median: 90, parses: 2 },
      },
    };
    base.probes = threeLocs.map((location) => {
      const params = new URLSearchParams({
        phase: "2",
        location,
        metric: "avg_dps",
        difficulty: "all",
        bracket: "all",
        damageMode: "standard",
        role: "dps",
      });
      const apiPath = "/api/public/v1/statistics?" + params.toString();
      const statistics = Object.entries(mediansByLoc[location]!).map(([spec, value]) => ({
        spec,
        median: value.median,
        totalParses: value.parses,
        phaseName: phase.name,
        weekNumber: null,
        apiPath,
      }));
      return {
        phase: { ...phase },
        filters: { ...base.review.filters },
        weekNumber: null,
        retrievedAt: checkedAt,
        locations: threeLocs,
        selectedLocation: location,
        publicationEligible: false as const,
        samples: [
          {
            metric: "avg_dps" as const,
            verifiedWeekNumber: null,
            observationCount: statistics.length,
            statistics,
          },
        ],
      };
    });

    const board = buildWowLiveBoard(base, now);
    expect(board.minCoverageRequired).toBe(3);

    const mm = board.rows.find((row) => row.spec === "Hunter::Marksmanship");
    const sv = board.rows.find((row) => row.spec === "Hunter::Survival");
    expect(mm).toMatchObject({
      coverage: 3,
      coverageStatus: "full",
      index: 110,
      tier: "A",
      evaluationType: "preliminary-log",
      coveredLocations: threeLocs,
      missingLocations: [],
    });
    expect(sv).toMatchObject({
      coverage: 2,
      sampleCount: 40,
      coverageStatus: "partial",
      index: null,
      tier: "Pending",
      confidence: "insufficient",
      evaluationType: "partial-observation",
      coveredLocations: ["Loc A", "Loc B"],
      missingLocations: ["Loc C"],
    });
    expect(parseWowLiveBoards([board])).toEqual([board]);
  });

  it("R4: binds phase-week snapshots to verified response week_number and rejects mismatches", () => {
    const validWeek = buildWowLiveBoard(fixture("dps", "raid", "standard", 7), now);
    expect(validWeek.weekNumber).toBe(7);
    expect(validWeek.timeWindow).toBe("phase-week");
    expect(parseWowLiveBoards([validWeek])).toEqual([validWeek]);

    const ignoredWeek = fixture("dps", "raid", "standard", 3);
    ignoredWeek.probes[0]!.samples[0]!.verifiedWeekNumber = null;
    expect(() => buildWowLiveBoard(ignoredWeek, now)).toThrow("Sample verifiedWeekNumber mismatch");

    const wrongRowWeek = fixture("dps", "raid", "standard", 3);
    wrongRowWeek.probes[0]!.samples[0]!.statistics[0]!.weekNumber = 7;
    expect(() => buildWowLiveBoard(wrongRowWeek, now)).toThrow("Statistics weekNumber mismatch");
  });

  it("rejects duplicate, missing, mixed-phase, unknown roles and stale reviews", () => {
    const input = fixture();
    input.probes[1]!.selectedLocation = input.probes[0]!.selectedLocation;
    expect(() => buildWowLiveBoard(input, now)).toThrow("Duplicate probe location");
    const missing = fixture();
    missing.probes.pop();
    expect(() => buildWowLiveBoard(missing, now)).toThrow();
    const mixed = fixture();
    mixed.probes[1]!.phase.number = 1;
    expect(() => buildWowLiveBoard(mixed, now)).toThrow("Phase mismatch");
    const badFilter = fixture();
    badFilter.review.filters.difficulty = "invalid-tier";
    expect(() => buildWowLiveBoard(badFilter, now)).toThrow("Unsupported provider difficulty");
    const unknown = fixture();
    unknown.probes[0]!.samples[0]!.statistics[0]!.spec = "Unknown::Spec";
    expect(() => buildWowLiveBoard(unknown, now)).toThrow("Unreviewed spec taxonomy");
    const wrongQuery = fixture();
    wrongQuery.probes[0]!.samples[0]!.statistics[0]!.apiPath += "&unexpected=1";
    expect(() => buildWowLiveBoard(wrongQuery, now)).toThrow("Statistics query mismatch");
    const later = new Date("2026-12-14T10:00:00.000Z");
    expect(() => buildWowLiveBoard(fixture(), later)).toThrow("Review is not recent");
  });

  it("R5: detects removed specs and board metadata/context changes even when capturedAt is identical", () => {
    const baseBoard = buildWowLiveBoard(fixture("dps", "dungeon", "standard"), now);

    // 1. Removed spec with identical capturedAt
    const removedSpecBoard: WowLiveBoard = {
      ...baseBoard,
      rows: baseBoard.rows.filter((row) => row.spec !== "Warrior::Arms"),
    };
    const removedDiff = diffWowLiveBoards([baseBoard], [removedSpecBoard])[0]!;
    expect(removedDiff.status).toBe("updated");
    expect(removedDiff.capturedAtChanged).toBe(false);
    expect(removedDiff.rowChanges).toContainEqual(
      expect.objectContaining({
        spec: "Warrior::Arms",
        changeType: "removed",
        previousTier: "Pending",
        nextTier: null,
      }),
    );
    expect(removedDiff.metadataChanges.map((change) => change.field)).toContain("eligibleSpecs");

    // 2. Replaced location + phase + excludedSpecs + officialSourceUrl with identical capturedAt
    const contextChangedBoard: WowLiveBoard = {
      ...baseBoard,
      phase: { number: 3, name: "Phase 3" },
      locations: ["Synthetic A", "Sunken Temple"],
      excludedSpecs: ["Warrior::Gladiator"],
      officialSourceUrl: "https://news.blizzard.com/en-us/article/24320506/",
      rows: baseBoard.rows.map((row) => ({
        ...row,
        coveredLocations: row.coveredLocations.map((loc) =>
          loc === "Synthetic B" ? "Sunken Temple" : loc,
        ),
        missingLocations: row.missingLocations.map((loc) =>
          loc === "Synthetic B" ? "Sunken Temple" : loc,
        ),
      })),
    };
    const contextDiff = diffWowLiveBoards([baseBoard], [contextChangedBoard])[0]!;
    expect(contextDiff.status).toBe("updated");
    expect(contextDiff.capturedAtChanged).toBe(false);
    expect(contextDiff.metadataChanges.map((change) => change.field)).toEqual(
      expect.arrayContaining(["phase", "locations", "excludedSpecs", "officialSourceUrl"]),
    );

    // 3. Only capturedAt changed -> status remains unchanged while capturedAtChanged=true
    const refreshedOnly: WowLiveBoard = {
      ...baseBoard,
      capturedAt: "2026-12-12T11:00:00.000Z",
    };
    const timestampDiff = diffWowLiveBoards([baseBoard], [refreshedOnly])[0]!;
    expect(timestampDiff.status).toBe("unchanged");
    expect(timestampDiff.capturedAtChanged).toBe(true);
    expect(timestampDiff.rowChanges).toEqual([]);
    expect(timestampDiff.metadataChanges).toEqual([]);

    // 4. Board scope removed vs added (e.g. weekNumber/timeWindow change creates new scope key)
    const weekBoard = buildWowLiveBoard(fixture("dps", "dungeon", "standard", 7), now);
    const scopeDiffs = diffWowLiveBoards([baseBoard], [weekBoard]);
    expect(scopeDiffs.map((entry) => entry.status).sort()).toEqual(["added", "removed"]);

    expect(isWowLiveBoardStale(baseBoard, now)).toBe(false);
    expect(isWowLiveBoardStale(baseBoard, new Date("2026-12-25T00:00:00.000Z"))).toBe(true);
  });

  it("S1: rejects tampered confidence, mismatched weekNumber/timeWindow, and partial-row grades", () => {
    const valid = buildWowLiveBoard(fixture(), now);

    const badConfidence = structuredClone(valid);
    badConfidence.rows[0]!.confidence = "high"; // only 30 parses / 2 locs -> must be low
    expect(() => parseWowLiveBoards([badConfidence])).toThrow("Public confidence");

    const badWindow = structuredClone(valid);
    badWindow.timeWindow = "phase-week"; // weekNumber is null
    expect(() => parseWowLiveBoards([badWindow])).toThrow("Public timeWindow");

    const badPartition = structuredClone(valid);
    badPartition.rows[0]!.missingLocations = ["Synthetic A"];
    expect(() => parseWowLiveBoards([badPartition])).toThrow("partition");

    const badPartialIndex = structuredClone(valid);
    badPartialIndex.rows[2]!.coverage = 1;
    badPartialIndex.rows[2]!.coveredLocations = ["Synthetic A"];
    badPartialIndex.rows[2]!.missingLocations = ["Synthetic B"];
    badPartialIndex.rows[2]!.sampleCount = 25;
    badPartialIndex.rows[2]!.index = 105;
    badPartialIndex.rows[2]!.tier = "A";
    badPartialIndex.rows[2]!.coverageStatus = "partial";
    badPartialIndex.rows[2]!.evaluationType = "preliminary-log";
    expect(() => parseWowLiveBoards([badPartialIndex])).toThrow(
      "Index without full location coverage",
    );

    const raw = { ...valid, probes: fixture().probes };
    expect(() => parseWowLiveBoards([raw])).toThrow();
  });

  it("validates the real committed Phase 2 registry with strict full-coverage comparability", () => {
    const boards = getWowLiveBoards();
    expect(boards).toHaveLength(7);
    const keys = boards.map((board) => `${board.mode}:${board.role}:${board.filters.damageMode}`);
    expect(keys).toEqual([
      "dungeon:dps:standard",
      "dungeon:tank:standard",
      "dungeon:healer:standard",
      "raid:dps:standard",
      "raid:dps:boss-only",
      "raid:tank:standard",
      "raid:healer:standard",
    ]);

    for (const board of boards) {
      expect(board.schemaVersion).toBe(3);
      expect(board.phase).toEqual({ number: 2, name: "WoW Forever" });
      expect(board.levelCap).toBe(60);
      expect(board.minCoverageRequired).toBe(board.locations.length);
      for (const row of board.rows) {
        if (row.index !== null) {
          expect(row.coverage).toBe(board.locations.length);
          expect(row.coverageStatus).toBe("full");
          expect(row.missingLocations).toEqual([]);
          if (board.role !== "dps") expect(row.tier).toBe("Unrated");
        } else {
          expect(row.tier).toBe("Pending");
          expect(row.coverageStatus).not.toBe("full");
          expect(row.missingLocations.length).toBeGreaterThan(0);
        }
      }
    }

    // Confirm Audit 2 real-data partial-coverage specs are kept out of main rankings
    const raidBossOnly = boards.find(
      (board) =>
        board.mode === "raid" && board.role === "dps" && board.filters.damageMode === "boss-only",
    )!;
    expect(raidBossOnly.rows.find((row) => row.spec === "Hunter::Survival")).toMatchObject({
      index: null,
      tier: "Pending",
      coverageStatus: "partial",
      evaluationType: "partial-observation",
    });
    expect(raidBossOnly.rows.find((row) => row.spec === "Mage::Fire")).toMatchObject({
      index: null,
      tier: "Pending",
      coverageStatus: "partial",
      evaluationType: "partial-observation",
    });
    const dungeonDps = boards.find((board) => board.mode === "dungeon" && board.role === "dps")!;
    expect(dungeonDps.rows.find((row) => row.spec === "Warrior::Fury")).toMatchObject({
      index: null,
      tier: "Pending",
      coverageStatus: "partial",
      evaluationType: "partial-observation",
    });
    expect(dungeonDps.rows.find((row) => row.spec === "Druid::Balance")).toMatchObject({
      index: null,
      tier: "Pending",
      coverageStatus: "partial",
      evaluationType: "partial-observation",
    });
  });
});

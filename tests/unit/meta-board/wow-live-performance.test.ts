import { describe, expect, it } from "vitest";
import {
  buildWowLiveBoard,
  diffWowLiveBoards,
  isWowLiveBoardStale,
  parseWowLiveBoards,
} from "../../../src/modules/meta-board/wow/live-performance";
import { getWowLiveBoards } from "../../../src/modules/meta-board/wow/live-performance-registry";

const checkedAt = "2026-12-12T06:00:00.000Z";
const now = new Date(checkedAt);
const phase = { number: 2, name: "Synthetic phase" };
const locations = ["Synthetic A", "Synthetic B"];
const eligibleSpecs = ["Mage::Fire", "Hunter::Beast Mastery", "Warrior::Arms"];

type Role = "dps" | "tank" | "healer";
type Mode = "dungeon" | "raid";

function fixture(role: Role = "dps", mode: Mode = "dungeon", damageMode = "standard") {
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
      weekNumber: null,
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
      const apiPath = "/api/public/v1/statistics?" + params.toString();
      const statistics = [
        { spec: eligibleSpecs[0]!, median: 100 * (i + 1), totalParses: 15 },
        { spec: eligibleSpecs[1]!, median: 150 * (i + 1), totalParses: 15 },
        { spec: eligibleSpecs[2]!, median: 80 * (i + 1), totalParses: 1 },
      ].map((row) => ({ ...row, phaseName: phase.name, apiPath }));
      return {
        phase: { ...phase },
        filters: { ...filters },
        weekNumber: null,
        retrievedAt: checkedAt,
        locations: [...locations],
        selectedLocation: location,
        publicationEligible: false,
        samples: [{ metric, observationCount: statistics.length, statistics }],
      };
    }),
  };
}

describe("WoW reviewed live performance", () => {
  it("normalizes core cohorts across locations and keeps thin samples pending", () => {
    const board = buildWowLiveBoard(fixture(), now);
    expect(board.schemaVersion).toBe(2);
    expect(board.timeWindow).toBe("phase-aggregate");
    expect(board.rows.map((row) => [row.spec, row.index, row.tier, row.evaluationType])).toEqual([
      ["Hunter::Beast Mastery", 120, "S", "preliminary-log"],
      ["Mage::Fire", 80, "C", "preliminary-log"],
      ["Warrior::Arms", null, "Pending", "pending"],
    ]);
    expect(board.rows[0]?.sampleCount).toBe(30);
    expect(board.rows[0]?.coverageStatus).toBe("full");
    expect(board.rows[2]?.coverageStatus).toBe("insufficient");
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

  it("anchors benchmarks on full coverage while allowing partial coverage on 3+ location sets", () => {
    const threeLocs = ["Loc A", "Loc B", "Loc C"];
    const base = fixture("dps", "raid");
    base.review.locations = threeLocs;
    base.probes = threeLocs.map((location, i) => {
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
      const statistics = [
        { spec: "Mage::Fire", median: 100, totalParses: 20 },
        { spec: "Hunter::Beast Mastery", median: 150, totalParses: 20 },
        { spec: "Warrior::Arms", median: 125, totalParses: i < 2 ? 15 : 2 },
      ].map((row) => ({ ...row, phaseName: phase.name, apiPath }));
      return {
        phase: { ...phase },
        filters: { ...base.review.filters },
        weekNumber: null,
        retrievedAt: checkedAt,
        locations: threeLocs,
        selectedLocation: location,
        publicationEligible: false as const,
        samples: [{ metric: "avg_dps" as const, observationCount: statistics.length, statistics }],
      };
    });
    const board = buildWowLiveBoard(base, now);
    expect(board.minCoverageRequired).toBe(2);
    const arms = board.rows.find((row) => row.spec === "Warrior::Arms");
    expect(arms).toMatchObject({
      coverage: 2,
      sampleCount: 30,
      index: 100,
      tier: "B",
      coverageStatus: "partial",
    });
    expect(parseWowLiveBoards([board])).toEqual([board]);
  });

  it("rejects duplicate, missing, mixed-phase and invalid provider filters", () => {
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
  });

  it("rejects unknown roles, query substitutions and stale reviews", () => {
    const unknown = fixture();
    unknown.probes[0]!.samples[0]!.statistics[0]!.spec = "Unknown::Spec";
    expect(() => buildWowLiveBoard(unknown, now)).toThrow("Unreviewed spec taxonomy");
    const wrongQuery = fixture();
    wrongQuery.probes[0]!.samples[0]!.statistics[0]!.apiPath += "&unexpected=1";
    expect(() => buildWowLiveBoard(wrongQuery, now)).toThrow("Statistics query mismatch");
    const later = new Date("2026-12-14T06:00:00.000Z");
    expect(() => buildWowLiveBoard(fixture(), later)).toThrow("Review is not recent");
  });

  it("binds capture and comparisons to exact reviewed scopes and computes update diffs", () => {
    const raidStandard = buildWowLiveBoard(fixture("dps", "raid", "standard"), now);
    const raidBossOnly = buildWowLiveBoard(fixture("dps", "raid", "boss-only"), now);
    const dungeon = buildWowLiveBoard(fixture("dps", "dungeon", "standard"), now);
    expect(parseWowLiveBoards([dungeon, raidStandard, raidBossOnly])).toHaveLength(3);

    const mixed = fixture("dps", "raid");
    mixed.probes[0]!.filters.damageMode = "boss-only";
    expect(() => buildWowLiveBoard(mixed, now)).toThrow("Receipt filters mismatch");

    const diffs = diffWowLiveBoards([dungeon], [dungeon, raidStandard]);
    expect(diffs.find((entry) => entry.scopeLabel === dungeon.scopeLabel)?.status).toBe(
      "unchanged",
    );
    expect(diffs.find((entry) => entry.scopeLabel === raidStandard.scopeLabel)?.status).toBe(
      "added",
    );
    expect(isWowLiveBoardStale(dungeon, now)).toBe(false);
    expect(isWowLiveBoardStale(dungeon, new Date("2026-12-25T00:00:00.000Z"))).toBe(true);
  });

  it("validates the real committed Phase 2 registry across all seven reviewed scopes", () => {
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
      expect(board.phase).toEqual({ number: 2, name: "WoW Forever" });
      expect(board.levelCap).toBe(60);
      expect(board.rows.some((row) => row.index !== null)).toBe(true);
      if (board.role !== "dps") {
        const indexed = board.rows.filter((row) => row.index !== null);
        expect(indexed.every((row) => row.tier === "Unrated")).toBe(true);
      }
    }
  });

  it("rejects fabricated public grades and raw probe redistribution", () => {
    const thin = fixture();
    thin.probes[1]!.samples[0]!.statistics[0]!.totalParses = 1;
    const board = buildWowLiveBoard(thin, now);
    expect(board.rows.every((row) => row.tier === "Pending")).toBe(true);
    board.rows[0]!.tier = "S";
    expect(() => parseWowLiveBoards([board])).toThrow("Grade without evidence");
    expect(() => parseWowLiveBoards([board, board])).toThrow("Duplicate public mode/role");
    const raw = { ...buildWowLiveBoard(fixture(), now), probes: fixture().probes };
    expect(() => parseWowLiveBoards([raw])).toThrow();
  });
});

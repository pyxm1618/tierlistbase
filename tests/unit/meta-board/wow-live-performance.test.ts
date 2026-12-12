import { describe, expect, it } from "vitest";
import {
  buildWowLiveBoard,
  parseWowLiveBoards,
} from "../../../src/modules/meta-board/wow/live-performance";
import { getWowLiveBoards } from "../../../src/modules/meta-board/wow/live-performance-registry";

const checkedAt = "2026-12-12T01:00:00.000Z";
const now = new Date(checkedAt);
const phase = { number: 2, name: "Synthetic phase" };
const locations = ["Synthetic A", "Synthetic B"];
const eligibleSpecs = ["Mage::Fire", "Hunter::Beast Mastery", "Warrior::Arms"];

type Role = "dps" | "tank" | "healer";
type Mode = "dungeon" | "raid";

function fixture(role: Role = "dps", mode: Mode = "dungeon") {
  const filters = {
    difficulty: mode === "raid" ? "synthetic-normal" : "all",
    bracket: mode === "raid" ? "synthetic-ten" : "all",
    damageMode: "standard",
  };
  const metric = { dps: "avg_dps", tank: "avg_dtps", healer: "avg_hps" }[role];
  return {
    review: {
      mode,
      role,
      phase,
      filters: { ...filters },
      levelCap: 60,
      checkedAt,
      officialSourceUrl: "https://news.blizzard.com/en-us/article/24315281/",
      scopeReason: "Synthetic data for testing only.",
      locationKind: mode === "raid" ? "raid-encounter" : "dungeon",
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
  it("normalizes identical cohorts across locations and keeps thin samples pending", () => {
    const board = buildWowLiveBoard(fixture(), now);
    expect(board.timeWindow).toBe("phase-aggregate");
    expect(board.rows.map((row) => [row.spec, row.index, row.tier])).toEqual([
      ["Hunter::Beast Mastery", 120, "S"],
      ["Mage::Fire", 80, "C"],
      ["Warrior::Arms", null, "Pending"],
    ]);
    expect(board.rows[0]?.sampleCount).toBe(30);
    expect(parseWowLiveBoards([board])).toEqual([board]);
  });

  it("does not turn HPS or DTPS into overall strength grades", () => {
    for (const role of ["tank", "healer"] as const) {
      const board = buildWowLiveBoard(fixture(role), now);
      expect(board.rows.filter((row) => row.index !== null)).toHaveLength(2);
      const rated = board.rows.filter((row) => row.index !== null);
      expect(rated.every((row) => row.tier === "Unrated")).toBe(true);
      expect(parseWowLiveBoards([board])).toEqual([board]);
    }
  });

  it("rejects duplicate, missing and mixed-phase receipts", () => {
    const input = fixture();
    input.probes[1]!.selectedLocation = input.probes[0]!.selectedLocation;
    expect(() => buildWowLiveBoard(input, now)).toThrow("Duplicate probe location");
    const missing = fixture();
    missing.probes.pop();
    expect(() => buildWowLiveBoard(missing, now)).toThrow();
    const mixed = fixture();
    mixed.probes[1]!.phase.number = 1;
    expect(() => buildWowLiveBoard(mixed, now)).toThrow("Phase mismatch");
  });

  it("rejects unknown roles, query substitutions and stale reviews", () => {
    const unknown = fixture();
    unknown.probes[0]!.samples[0]!.statistics[0]!.spec = "Unknown::Spec";
    expect(() => buildWowLiveBoard(unknown, now)).toThrow("Unreviewed spec taxonomy");
    const wrongQuery = fixture();
    wrongQuery.probes[0]!.samples[0]!.statistics[0]!.apiPath += "&unexpected=1";
    expect(() => buildWowLiveBoard(wrongQuery, now)).toThrow("Statistics query mismatch");
    const later = new Date("2026-12-14T01:00:00.000Z");
    expect(() => buildWowLiveBoard(fixture(), later)).toThrow("Review is not recent");
  });

  it("binds capture and comparisons to an exact reviewed scope", () => {
    const raid = fixture("dps", "raid");
    const board = buildWowLiveBoard(raid, now);
    expect(board.filters).toEqual(raid.review.filters);
    const mixed = fixture("dps", "raid");
    mixed.probes[0]!.filters.bracket = "other";
    expect(() => buildWowLiveBoard(mixed, now)).toThrow("Receipt filters mismatch");
    raid.review.filters.bracket = "all";
    expect(() => buildWowLiveBoard(raid, now)).toThrow("specific reviewed bracket");
    const dungeon = buildWowLiveBoard(fixture(), now);
    expect(parseWowLiveBoards([dungeon, board])).toEqual([dungeon, board]);
  });

  it("checks the real committed registry in addition to synthetic fixtures", () => {
    expect(() => getWowLiveBoards()).not.toThrow();
  });

  it("requires matching coverage and rejects fabricated public grades", () => {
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

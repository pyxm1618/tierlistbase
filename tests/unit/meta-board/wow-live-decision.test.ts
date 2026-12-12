import { describe, expect, it } from "vitest";

import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  WOW_CLASS_DECISIONS,
  WOW_ENDGAME_ROLE_DECISIONS,
  WOW_LEVELING_EVALUATIONS,
  WOW_LEVELING_TIERS,
  WOW_LIVE_PERFORMANCE_STATUS,
  WOW_PVP_DECISIONS,
  WOW_LIVE_RAIDS,
  WOW_LIVE_SOURCES,
  WOW_RACE_OPTIONS,
  wowEligibleRaces,
} from "@/modules/meta-board";

describe("WoW Forever live decision data", () => {
  it("covers the nine classes with conditional advice and referenced evidence", () => {
    expect(Object.keys(WOW_CLASS_DECISIONS).sort()).toEqual([...WOW_CLASSES].sort());
    for (const decision of Object.values(WOW_CLASS_DECISIONS)) {
      expect(decision.leveling.length).toBeGreaterThan(10);
      expect(decision.caveat.length).toBeGreaterThan(10);
      expect(decision.sources.length).toBeGreaterThanOrEqual(2);
      for (const source of decision.sources) {
        expect(new URL(WOW_LIVE_SOURCES[source]).protocol).toBe("https:");
      }
      expect(decision).not.toHaveProperty("rank");
      expect(decision).not.toHaveProperty("tier");
    }
  });

  it("assigns one conditional editorial leveling grade to each class", () => {
    expect(Object.keys(WOW_LEVELING_EVALUATIONS).sort()).toEqual([...WOW_CLASSES].sort());
    for (const evaluation of Object.values(WOW_LEVELING_EVALUATIONS)) {
      expect(WOW_LEVELING_TIERS).toContain(evaluation.tier);
      expect(evaluation.reason.length).toBeGreaterThan(20);
      expect(evaluation.condition.length).toBeGreaterThan(20);
      expect(evaluation.sources.length).toBeGreaterThanOrEqual(2);
      expect(evaluation).not.toHaveProperty("score");
    }
    expect(WOW_LEVELING_EVALUATIONS.Hunter.tier).toBe("S");
    expect(WOW_LEVELING_EVALUATIONS.Warrior.tier).toBe("B");
  });

  it("keeps endgame mechanic guidance separate from measured ranks", () => {
    const tanks = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "Tank");
    const healers = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "Healer");
    const damage = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "DPS");
    expect(damage).toHaveLength(20);
    expect(tanks).toHaveLength(3);
    expect(healers).toHaveLength(5);
    const specs = WOW_ENDGAME_ROLE_DECISIONS.map((entry) => entry.spec);
    expect(new Set(specs).size).toBe(specs.length);
    for (const entry of WOW_ENDGAME_ROLE_DECISIONS) {
      expect(entry.dungeon).not.toBe(entry.raid);
      expect(entry.limit.length).toBeGreaterThan(20);
      expect(entry.sources.length).toBeGreaterThanOrEqual(2);
      expect(entry).not.toHaveProperty("tier");
      expect(entry).not.toHaveProperty("rank");
    }
  });

  it("preserves Forever-only faction combinations", () => {
    expect(WOW_RACE_OPTIONS).toHaveLength(10);
    expect(wowEligibleRaces("Shaman", "Alliance")).toEqual(["Dwarf"]);
    expect(wowEligibleRaces("Paladin", "Horde")).toEqual(["Undead"]);
    expect(wowEligibleRaces("Mage", "Alliance")).toContain("Skyborne");
    expect(wowEligibleRaces("Mage", "Horde")).not.toContain("Skyborne");
    expect(wowEligibleRaces("Shaman", "Horde")).toContain("Skyborne");
    expect(wowEligibleRaces("Hunter", "Alliance")).toContain("Human");
    expect(wowEligibleRaces("Priest", "Alliance")).toContain("Gnome");
    expect(wowEligibleRaces("Warlock", "Horde")).toContain("Troll");
  });

  it("does not publish unverified performance grades or confuse raid sizes", () => {
    expect(WOW_LIVE_RAIDS.map((raid) => raid.players)).toEqual([10, 20, 40]);
    expect(WOW_PVP_DECISIONS).toHaveLength(4);
    expect(WOW_PVP_DECISIONS.every((entry) => !Object.hasOwn(entry, "tier"))).toBe(true);
    expect(WOW_LIVE_PERFORMANCE_STATUS.map((entry) => entry.status)).toEqual([
      "Pending",
      "Pending",
      "Unrated",
    ]);
  });
});

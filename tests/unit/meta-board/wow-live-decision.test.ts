import { describe, expect, it } from "vitest";

import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  WOW_CLASS_DECISIONS,
  WOW_LIVE_PERFORMANCE_STATUS,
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
    expect(WOW_LIVE_PERFORMANCE_STATUS.map((entry) => entry.status)).toEqual([
      "Pending",
      "Pending",
      "Unrated",
    ]);
  });
});

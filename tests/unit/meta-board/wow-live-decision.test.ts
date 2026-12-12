import { describe, expect, it } from "vitest";

import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  findEndgameDecisionByProviderKey,
  WOW_CLASS_DECISIONS,
  WOW_ENDGAME_ROLE_DECISIONS,
  WOW_EXCLUDED_DPS_TAGS,
  WOW_HEALER_ROLE_EVALUATIONS,
  WOW_LEVELING_EVALUATIONS,
  WOW_LEVELING_TIERS,
  WOW_LIVE_PERFORMANCE_STATUS,
  WOW_LIVE_RAIDS,
  WOW_LIVE_SOURCES,
  WOW_PVP_DECISIONS,
  WOW_RACE_OPTIONS,
  WOW_TANK_ROLE_EVALUATIONS,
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

  it("keeps endgame mechanic guidance and group utility separate from measured ranks", () => {
    const tanks = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "Tank");
    const healers = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "Healer");
    const damage = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === "DPS");
    expect(damage).toHaveLength(20);
    expect(tanks).toHaveLength(3);
    expect(healers).toHaveLength(5);
    const specs = WOW_ENDGAME_ROLE_DECISIONS.map((entry) => entry.spec);
    const providerKeys = WOW_ENDGAME_ROLE_DECISIONS.map((entry) => entry.providerKey);
    expect(new Set(specs).size).toBe(specs.length);
    expect(new Set(providerKeys).size).toBe(providerKeys.length);
    for (const entry of WOW_ENDGAME_ROLE_DECISIONS) {
      expect(entry.dungeon).not.toBe(entry.raid);
      expect(entry.groupValue.length).toBeGreaterThan(15);
      expect(entry.limit.length).toBeGreaterThan(20);
      expect(entry.sources.length).toBeGreaterThanOrEqual(2);
      expect(entry).not.toHaveProperty("tier");
      expect(entry).not.toHaveProperty("rank");
    }
    expect(findEndgameDecisionByProviderKey("Druid::Guardian")?.spec).toBe("Feral Druid (Bear)");
    expect(findEndgameDecisionByProviderKey("Druid::Feral Combat")?.spec).toBe("Feral Druid (Cat)");
    expect(WOW_EXCLUDED_DPS_TAGS.map((item) => item.spec)).toEqual([
      "Paladin::Justicar",
      "Warrior::Gladiator",
    ]);
  });

  it("provides separate dungeon and raid mechanic evaluations for all tanks and healers", () => {
    expect(WOW_TANK_ROLE_EVALUATIONS).toHaveLength(6);
    expect(WOW_HEALER_ROLE_EVALUATIONS).toHaveLength(10);
    for (const mode of ["dungeon", "raid"] as const) {
      expect(WOW_TANK_ROLE_EVALUATIONS.filter((e) => e.mode === mode)).toHaveLength(3);
      expect(WOW_HEALER_ROLE_EVALUATIONS.filter((e) => e.mode === mode)).toHaveLength(5);
    }
    for (const tank of WOW_TANK_ROLE_EVALUATIONS) {
      expect(tank.dtpsNote.length).toBeGreaterThan(20);
      expect(tank.survival.length).toBeGreaterThan(20);
      expect(tank.threat.length).toBeGreaterThan(20);
    }
    for (const healer of WOW_HEALER_ROLE_EVALUATIONS) {
      expect(healer.hpsNote.length).toBeGreaterThan(20);
      expect(healer.absorbsAndMitigation.length).toBeGreaterThan(20);
      expect(healer.manaAndDispels.length).toBeGreaterThan(20);
    }

    // R2 & S2 regressions: no removed Salvation/Misdirection recommendations, no unconditional
    // mandatory raid claim for Holy Paladin, and explicit raid-wide vs group Mana Tide distinction.
    const serialized = JSON.stringify({
      endgame: WOW_ENDGAME_ROLE_DECISIONS,
      tanks: WOW_TANK_ROLE_EVALUATIONS,
      healers: WOW_HEALER_ROLE_EVALUATIONS,
    });
    expect(serialized).not.toMatch(/Blessing of Kings\/Wisdom\/Salvation/i);
    expect(serialized).not.toMatch(/essential in every raid/i);
    expect(serialized).not.toMatch(/\bMisdirection\b/i);
    const raidHolyPaladin = WOW_HEALER_ROLE_EVALUATIONS.find(
      (entry) => entry.mode === "raid" && entry.providerKey === "Paladin::Holy",
    );
    expect(raidHolyPaladin?.groupUtility).toMatch(/removed before launch/i);
    const raidRestoShaman = WOW_HEALER_ROLE_EVALUATIONS.find(
      (entry) => entry.mode === "raid" && entry.providerKey === "Shaman::Restoration",
    );
    expect(raidRestoShaman?.groupUtility).toMatch(/Raid-wide totems/i);
    expect(raidRestoShaman?.manaAndDispels).toMatch(/Group-scoped Mana Tide/i);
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

  it("keeps live status aligned with populated snapshots and PvP unrated", () => {
    expect(WOW_LIVE_RAIDS.map((raid) => raid.players)).toEqual([10, 20, 40]);
    expect(WOW_PVP_DECISIONS).toHaveLength(4);
    expect(WOW_PVP_DECISIONS.every((entry) => !Object.hasOwn(entry, "tier"))).toBe(true);
    expect(WOW_LIVE_PERFORMANCE_STATUS.map((entry) => entry.status)).toEqual([
      "Log-Backed (Preliminary)",
      "Log-Backed (Preliminary)",
      "Unrated",
    ]);
  });
});

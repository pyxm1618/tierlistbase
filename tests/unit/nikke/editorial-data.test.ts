import { describe, expect, it } from "vitest";
import rawData from "../../../nikke-real-data.json";
import { characters } from "@/modules/nikke-tier-list/data";
import {
  editorialDate,
  editorialProfiles,
  editorialRatings,
  getEditorialProfile,
} from "@/modules/nikke-tier-list/editorial-data";
import {
  campaignTeams,
  raidTeams,
  arenaTeams,
  recruitmentPlans,
  rerollCandidates,
  recruitEligibility,
} from "@/modules/nikke-tier-list/decision-data";

import {
  effectiveBurstNote,
  favoriteItemRequirements,
} from "@/modules/nikke-tier-list/stage4b-data";

describe("NIKKE winter editorial evidence", () => {
  it("validates unique character/state records, mode grades, sources and build targets", () => {
    expect(editorialDate).toBe("2026-12-12");
    expect(new Set(editorialProfiles.map((row) => row.name + ":" + row.phase)).size).toBe(
      editorialProfiles.length,
    );
    const allowed = ["SSS", "SS", "S", "A", "B", "C", "D", "E", "F"];
    for (const row of editorialProfiles) {
      const character = characters.find((item) => item.name === row.name);
      expect(character).toBeTruthy();
      if (row.phase !== "Base") expect(character?.favoriteItem).toBe(true);
      expect(row.source).toMatch(/^https:\/\//);
      expect(row.grades).toHaveLength(3);
      expect(row.build.condition.length).toBeGreaterThan(20);
      expect(new Set(row.grades.map((item) => item.mode)).size).toBe(row.grades.length);
      for (const grade of row.grades) {
        expect(allowed).toContain(grade.grade);
        expect(grade.reason.length).toBeGreaterThan(20);
        if (grade.kind === "Battle-supported") expect(grade.battle).toMatch(/^https:\/\//);
      }
    }
  });

  it("does not inherit archive or Favorite Item grades into unreviewed states", () => {
    expect(getEditorialProfile("Viper", "Phase 1", true)?.build.condition).toContain(
      "still advances B2",
    );
    expect(getEditorialProfile("Viper", "Phase 2", true)?.build.condition).toContain(
      "advancing B2",
    );
    expect(getEditorialProfile("Viper", "Phase 3", true)?.build.condition).toContain(
      "re-enters B2",
    );
    expect(editorialRatings("Crown", "Phase 3", false)).toEqual(
      editorialRatings("Crown", "Base", false),
    );
    expect(editorialRatings("Unknown character", "Base", false)).toEqual({
      campaign: "NR",
      boss: "NR",
      pvp: "NR",
    });
  });

  it("records direct cooldown corrections without changing historical inputs", () => {
    for (const [name, slug] of [
      ["Rem", "rem"],
      ["iDoll Ocean", "idoll-ocean"],
      ["Product 23", "product-23"],
      ["Soldier FA", "soldier-fa"],
    ] as const) {
      expect(characters.find((row) => row.name === name)?.cooldown).toBe("20s");
      expect(characters.find((row) => row.name === name)?.sources).toContain(
        `https://enikk.app/characters/${slug}`,
      );
    }
  });

  it("covers every catalog character and recorded Favorite Item state", () => {
    expect(characters).toHaveLength(209);
    expect(editorialProfiles).toHaveLength(272);
    expect(characters.filter((row) => row.favoriteItem)).toHaveLength(21);
    for (const character of characters) {
      const phases = character.favoriteItem
        ? (["Base", "Phase 1", "Phase 2", "Phase 3"] as const)
        : (["Base"] as const);
      for (const phase of phases) {
        expect(getEditorialProfile(character.name, phase, character.favoriteItem)?.phase).toBe(
          phase,
        );
        expect(
          Object.values(editorialRatings(character.name, phase, character.favoriteItem)),
        ).not.toContain("NR");
      }
    }
    expect(
      editorialProfiles
        .flatMap((profile) => profile.grades)
        .filter((grade) => grade.kind === "Provisional"),
    ).toHaveLength(6);
  });

  it("keeps team members distinct and avoids reusing characters across a multi-team allocation", () => {
    for (const group of [campaignTeams, raidTeams, arenaTeams]) {
      for (const team of group) {
        expect(new Set(team.members).size).toBe(5);
        expect(team.members.every((name) => characters.some((row) => row.name === name))).toBe(
          true,
        );
        expect(team.chain).toBeTruthy();
        expect(team.substitute).toBeTruthy();
      }
    }
    expect(raidTeams).toHaveLength(5);
    expect(new Set(raidTeams.flatMap((team) => team.members)).size).toBe(25);
    expect(arenaTeams).toHaveLength(3);
    expect(new Set(arenaTeams.flatMap((team) => team.members)).size).toBe(15);
  });

  it("preserves complete 20-slot role-based recruitment plans and tutorial candidate boundaries", () => {
    for (const plan of Object.values(recruitmentPlans)) {
      expect(Object.keys(plan)).toHaveLength(4);
      const names = Object.values(plan).flat();
      expect(new Set(names).size).toBe(20);
      for (const [manufacturer, slots] of Object.entries(plan)) {
        expect(slots).toHaveLength(5);
        for (const name of slots) {
          const character = characters.find((row) => row.name === name);
          expect(character).toBeTruthy();
          if (!character) throw new Error(name);
          expect(character.rarity).toBe("SSR");
          expect(character.availability).toBe("Standard");
          const archived = rawData.characters.find((row) => row.name === name);
          if (archived) {
            expect(archived.isLimited).toBe(false);
            expect(archived.isCollaboration).toBe(false);
          } else {
            expect(character.newCatalogEntry).toBe(true);
          }
          expect(recruitEligibility(character).ordinary).toBe(true);
          expect(recruitEligibility(character).pool).toBe(manufacturer);
        }
      }
    }
    for (const item of rerollCandidates) {
      const character = characters.find((row) => row.name === item.name);
      if (!character) throw new Error(item.name);
      expect(recruitEligibility(character).tutorial).toBe(true);
    }
  });
});

describe("NIKKE Audit 2 targeted regressions", () => {
  it("separates Tove's real skill deltas from expensive marginal upgrades", () => {
    expect(getEditorialProfile("Tove", "Base", true)?.build.condition).toContain("42.24%");
    const first = getEditorialProfile("Tove", "Phase 1", true)?.build;
    expect(first?.condition).toContain("10 normal attacks at S1 level 9 or 10");
    expect(first?.budget).toBe("3/7/7");
    expect(first?.target).toBe("9/10/10");
    expect(getEditorialProfile("Tove", "Phase 2", true)?.build.condition).toContain("10s to 15s");
    const final = getEditorialProfile("Tove", "Phase 3", true)?.build.condition;
    expect(final).toContain("3.32% to 10.08%");
    expect(final).toContain("speed stays 42.24%");
    expect(final).toContain("110 materials");
  });

  it("distinguishes opening gauge from fixed charge and conditional Anis states", () => {
    const snow = getEditorialProfile("Snow White: Heavy Arms", "Base", false);
    expect(snow?.build.condition).toContain("1.2s");
    expect(snow?.build.condition).toContain("3.2s");
    expect(snow?.build.gear).toContain("no charge-speed");
    expect(editorialRatings("Snow White: Heavy Arms", "Base", false).pvp).toBe("SS");
    const anis = getEditorialProfile("Anis: Star", "Base", false);
    expect(anis?.build.condition).toContain("My Own Star");
    expect(anis?.build.condition).toContain("Everyone's Star");
    expect(anis?.build.condition).toContain("mutually exclusive");
    expect(anis?.grades.find((g) => g.mode === "boss")?.reason).toContain(
      "not her conditional heal",
    );
  });

  it("preserves acquired phase strength while recommending cheaper stopping points", () => {
    for (const mode of ["campaign", "boss"] as const) {
      expect(editorialRatings("Centi", "Phase 3", true)[mode]).toBe("SS");
    }
    expect(editorialRatings("Helm", "Phase 3", true).pvp).toBe("SS");
    expect(getEditorialProfile("Helm", "Phase 3", true)?.build.condition).toContain(
      "Stop at Phase 1",
    );
    const noah = getEditorialProfile("Noah", "Base", false)?.build;
    expect(noah?.budget).toBe("1/1/1");
    expect(noah?.condition).toContain("fixed 3 seconds");
    expect(favoriteItemRequirements).toContain("Two limit breaks");
    expect(favoriteItemRequirements).toContain("Phase 2 costs 50");
    expect(favoriteItemRequirements).toContain("another 110");
    expect(getEditorialProfile("Centi", "Phase 3", true)?.build.condition).toContain(
      "Stop at Phase 2",
    );
    expect(getEditorialProfile("Privaty", "Phase 3", true)?.build.condition).toContain(
      "ammo penalty",
    );
    expect(getEditorialProfile("Bay", "Phase 3", true)?.build.condition).toContain(
      "once-per-battle",
    );
  });

  it("exposes effective cycles without rewriting nominal cooldowns", () => {
    expect(characters.find((c) => c.name === "Milk")?.cooldown).toBe("40s");
    expect(effectiveBurstNote("Milk", "Base")).toContain("second B1");
    expect(effectiveBurstNote("Milk", "Phase 1")).toContain("effective 20s");
    expect(effectiveBurstNote("Viper", "Phase 2")).toContain("Advancing B2");
    expect(effectiveBurstNote("Viper", "Phase 3")).toContain("another advancing B2");
    expect(effectiveBurstNote("Viper", undefined)).toBeNull();
  });

  it("binds observed clear formation and the Mint/Prika conditional chain", () => {
    expect(campaignTeams[0]?.members).toEqual([
      "Crown",
      "Anis: Star",
      "Marian: Queen",
      "Snow White: Heavy Arms",
      "Rapi: Red Hood",
    ]);
    expect(raidTeams[2]?.chain).toContain("Prika B2 on the first rotation");
    expect(raidTeams[2]?.chain).toContain("Mint B2 every rotation");
    expect(raidTeams[2]?.condition).toContain("adds 21s");
  });

  it("keeps intended Arena auto Burst users before their competing stages", () => {
    expect(arenaTeams[0]?.members).toEqual(["Jackal", "Centi", "Scarlet", "Privaty", "Red Hood"]);
    expect(arenaTeams[1]?.members).toEqual(["Noise", "Noah", "Biscuit", "Cinderella", "Emilia"]);
    expect(arenaTeams[1]?.substitute).toContain("P4/P5");
    expect(arenaTeams[2]?.members).toEqual([
      "Anis: Star",
      "Blanc",
      "Noir",
      "Neon: Vision Eye",
      "Bay",
    ]);
    expect(arenaTeams[2]?.substitute).toContain("P3/P4");
    expect(arenaTeams[2]?.condition).toContain("does not activate her Favorite Item sharing");
    expect(arenaTeams[2]?.substitute).toContain("place Bay before Blanc");
  });

  it("rejects invalid or unreviewed ordinary and tutorial recruitment entries", () => {
    const liter = characters.find((c) => c.name === "Liter")!;
    expect(recruitEligibility(liter).tutorial).toBe(true);
    expect(recruitEligibility({ ...liter, rarity: "SR" }).ordinary).toBe(false);
    expect(recruitEligibility({ ...liter, availability: "Limited" }).ordinary).toBe(false);
    expect(recruitEligibility({ ...liter, availability: "Collaboration" }).ordinary).toBe(false);
    expect(recruitEligibility({ ...liter, availability: "Event / Welfare" }).ordinary).toBe(false);
    expect(recruitEligibility({ ...liter, manufacturer: "Tetra" }).ordinary).toBe(false);
    expect(recruitEligibility({ ...liter, name: "Unreviewed" }).ordinary).toBe(false);
    for (const name of ["Rapi: Red Hood", "Anis: Star", "Neon: Vision Eye"]) {
      const result = recruitEligibility(characters.find((c) => c.name === name)!);
      expect(result.pool).toBe("Pilgrim/Overspec");
      expect(result.overspec).toBe(true);
      expect(result.tutorial).toBe(false);
    }
    for (const name of ["Marian: Queen", "Scarlet: Goddeath", "Sky", "Mint", "Prika"]) {
      const result = recruitEligibility(characters.find((c) => c.name === name)!);
      expect(result.ordinary).toBe(true);
      expect(result.tutorial).toBe(false);
      expect(result.source).toMatch(/^https:\/\//);
    }
  });
});

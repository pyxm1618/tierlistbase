import { describe, expect, it } from "vitest";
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
} from "@/modules/nikke-tier-list/decision-data";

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
          if (manufacturer !== "Pilgrim/Overspec")
            expect(character?.manufacturer).toBe(manufacturer);
        }
      }
    }
    for (const item of rerollCandidates) {
      const character = characters.find((row) => row.name === item.name);
      expect(character?.rarity).toBe("SSR");
      expect(["Tetra", "Missilis", "Elysion"]).toContain(character?.manufacturer);
    }
  });
});

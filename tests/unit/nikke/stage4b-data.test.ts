import { describe, expect, it } from "vitest";

import archived from "../../../nikke-real-data.json";
import { characters, quickPicks, type ModeKey } from "@/modules/nikke-tier-list/data";
import {
  bannerStatus,
  catalogAdditions,
  decisionEvidence,
  lineupGuidance,
  observedSquads,
  verifiedInvestmentNotes,
  winterBanners,
} from "@/modules/nikke-tier-list/stage4b-data";

const modes: ModeKey[] = ["campaign", "boss", "pvp"];

describe("NIKKE catalog and evidence boundary", () => {
  it("preserves all 203 archive identities and adds six distinct released entities", () => {
    expect(archived.characters).toHaveLength(203);
    expect(catalogAdditions).toHaveLength(6);
    expect(characters).toHaveLength(209);
    expect(new Set(characters.map((character) => character.slug)).size).toBe(209);
    expect(new Set(characters.map((character) => character.name)).size).toBe(209);
    for (const row of archived.characters) {
      expect(characters.some((character) => character.slug === row.slug)).toBe(true);
    }
    for (const row of catalogAdditions) {
      expect(row.sources.length).toBeGreaterThan(1);
      const character = characters.find((entry) => entry.slug === row.slug)!;
      expect(character.rankingStatus).toBe("Unrated");
      expect(Object.values(character.ratings)).toEqual(["NR", "NR", "NR"]);
      expect(character.newPlayer).toBe("Unreviewed");
      expect(character.skillInvestment).toBeNull();
    }
  });

  it("restores every original E/F label without certifying historical grades", () => {
    let restored = 0;
    for (const row of archived.characters) {
      const character = characters.find((entry) => entry.slug === row.slug)!;
      expect(character.rankingStatus).toBe("Historical");
      expect(character.ratings).toEqual({
        campaign: row.rawPrimaryTiers.story,
        boss: row.rawPrimaryTiers.boss,
        pvp: row.rawPrimaryTiers.pvp,
      });
      for (const rating of Object.values(character.ratings)) {
        if (rating === "E" || rating === "F") restored++;
      }
    }
    expect(restored).toBe(159);
  });

  it("keeps each SSS example consistent with its archived mode and avoids grade inference", () => {
    modes.forEach((mode, index) => {
      for (const name of quickPicks[index]!.names) {
        const character = characters.find((entry) => entry.name === name)!;
        expect(character.ratings[mode]).toBe("SSS");
        expect(character.rankingStatus).toBe("Historical");
      }
    });
    for (const name of Object.keys(decisionEvidence)) {
      expect(characters.some((character) => character.name === name)).toBe(true);
    }
  });

  it("keeps lineup guidance tied to all seven archived teams and known roster entries", () => {
    for (const team of Object.values(archived.recommendedTeams).flat()) {
      expect(lineupGuidance[team.teamName]).toBeTruthy();
      expect(new Set(team.members).size).toBe(5);
      for (const name of team.members) {
        expect(characters.some((character) => character.name === name)).toBe(true);
      }
    }
  });

  it("keeps limited battle examples and investment guidance tied to roster names", () => {
    for (const squad of Object.values(observedSquads)) {
      expect(new Set(squad.members).size).toBe(5);
      expect(squad.members.every((name) => characters.some((row) => row.name === name))).toBe(true);
    }
    for (const name of Object.keys(verifiedInvestmentNotes)) {
      expect(characters.some((row) => row.name === name)).toBe(true);
    }
  });

  it("uses exclusive UTC+9 boundaries and automatically expires dated recruitment", () => {
    expect(winterBanners).toHaveLength(4);
    for (const banner of winterBanners) {
      expect(characters.some((character) => character.name === banner.character)).toBe(true);
      const start = Date.parse(banner.opens);
      const end = Date.parse(banner.closes);
      expect(bannerStatus(banner, start - 1)).toBe("Scheduled");
      expect(bannerStatus(banner, start)).toBe("Within announced window");
      expect(bannerStatus(banner, end - 1)).toBe("Within announced window");
      expect(bannerStatus(banner, end)).toBe("Ended");
      expect(bannerStatus(banner, end + 1000)).toBe("Ended");
    }
    expect(bannerStatus({ ...winterBanners[0]!, closes: "invalid" }, 0)).toBe("Unverified");
  });
});

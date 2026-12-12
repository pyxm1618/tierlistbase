import { describe, expect, it } from "vitest";

import data from "../../../src/modules/genshin-tier-list/decision-guide-data.json";
import snapshot from "../../../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import evidence from "../../../data/editorial/genshin-impact/7.1/evidence.json";
import master from "../../../data/editorial/genshin-impact/7.1/character-master.json";
import { presentArchivedCharacters } from "../../../src/modules/genshin-tier-list/archive-presentation";
import { decisionReviewStatus } from "../../../src/modules/genshin-tier-list/decision-review-status";
import type { Character } from "../../../src/modules/genshin-tier-list/characters";

describe("Genshin dated player decisions and archived evidence", () => {
  const characters = snapshot.data.characters as Character[];

  it("preserves all archived tiers and roles and restores every exact source URL", () => {
    const presented = presentArchivedCharacters("7.1", characters);
    expect(presented).toHaveLength(121);
    for (const [index, character] of presented.entries()) {
      expect(character.tier).toBe(characters[index]!.tier);
      expect(character.primaryRole).toBe(characters[index]!.primaryRole);
      expect(character.rankingAssumption).toBe(characters[index]!.rankingAssumption);
      expect(character.whyThisTier).not.toMatch(/[\u3400-\u9fff]/u);
      expect(character.bestUseContext).not.toMatch(/[\u3400-\u9fff]/u);
      expect(character.strengths.join(" ")).not.toMatch(/[\u3400-\u9fff]/u);
      expect(character.limitations.join(" ")).not.toMatch(/[\u3400-\u9fff]/u);
      const slug = master.find((entry) => entry.name === character.name)?.slug;
      expect(slug).toBeTruthy();
      expect(character.evidenceSources.map((source) => source.url).sort()).toEqual(
        evidence
          .filter((entry) => entry.entitySlug === slug)
          .map((entry) => entry.sourceUrl)
          .sort(),
      );
    }
    expect(presented.flatMap((character) => character.evidenceSources)).toHaveLength(130);
    expect(presentArchivedCharacters("7.2", characters)).toEqual(characters);
  });

  it("keeps new character facts separate from the archived tier list", () => {
    expect(data.newCharacters.map((character) => character.name)).toEqual(["Mitya", "Valeriy"]);
    expect(data.newCharacters.find((character) => character.name === "Valeriy")?.weapon).toBe(
      "Sword",
    );
    expect(characters.some((character) => character.name === "Mitya")).toBe(false);
    expect(characters.some((character) => character.name === "Valeriy")).toBe(false);
  });

  it("uses distinct existing or newly released characters for all three boss teams", () => {
    const names = new Set([
      ...characters.map((character) => character.name),
      ...data.newCharacters.map((character) => character.name),
    ]);
    expect(data.bosses.teams).toHaveLength(3);
    for (const team of data.bosses.teams) expect(team.members).toHaveLength(4);
    const members = data.bosses.teams.flatMap((team) => team.members);
    expect(new Set(members).size).toBe(12);
    expect(members.every((name) => names.has(name))).toBe(true);
  });

  it("keeps reported Abyss teams distinct and records non-default builds", () => {
    expect(data.abyss.reportedTeams).toHaveLength(2);
    const members = data.abyss.reportedTeams.flatMap((team) => team.members);
    expect(members).toHaveLength(8);
    expect(new Set(members).size).toBe(8);
    expect(data.abyss.reportedTeams[0]?.note).toContain("C1");
    expect(data.bosses.teams.every((team) => team.reportedExample.includes("player") || team.reportedExample.includes("Player"))).toBe(true);
  });

  it("attaches precise evidence links and explicit review dates to dated decisions", () => {
    const records = [
      ...data.newCharacters,
      data.abyss,
      ...data.abyss.reportedTeams,
      data.theater,
      ...data.bosses.teams,
      ...data.comparisons.records,
      ...data.pulls.options,
      data.pulls,
    ];
    for (const record of records) {
      expect(record.sources.length).toBeGreaterThan(0);
      for (const key of record.sources) expect(Object.hasOwn(data.sourceLinks, key)).toBe(true);
    }
    for (const source of Object.values(data.sourceLinks))
      expect(new URL(source.url).protocol).toBe("https:");
    for (const record of [data.abyss, data.theater, data.bosses, data.comparisons, data.pulls])
      expect(record.reviewBy > data.reviewedOn).toBe(true);
  });

  it("keeps role comparisons conditional and marks review checkpoints without a live API", () => {
    const records = data.comparisons.records;
    const provisional = records.filter((record) => record.status === "Provisional");
    const conditional = records.every((record) => record.priority.startsWith("Conditional"));
    expect(records).toHaveLength(7);
    expect(new Set(records.map((record) => record.name)).size).toBe(7);
    expect(provisional).toHaveLength(2);
    expect(conditional).toBe(true);
    expect(decisionReviewStatus("2026-12-16", "2026-12-15")).toBe("dated");
    expect(decisionReviewStatus("2026-12-16", "2026-12-16")).toBe("review-due");
    expect(decisionReviewStatus("2026-12-16", "2026-12-17")).toBe("review-due");
  });
});

import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import data from "../../../src/modules/genshin-tier-list/decision-guide-data.json";
import review from "../../../src/modules/genshin-tier-list/version-review-data.json";
import snapshot from "../../../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import evidence from "../../../data/editorial/genshin-impact/7.1/evidence.json";
import master from "../../../data/editorial/genshin-impact/7.1/character-master.json";
import { presentArchivedCharacters } from "../../../src/modules/genshin-tier-list/archive-presentation";
import { GenshinDecisionGuide } from "../../../src/modules/genshin-tier-list/decision-guide";
import {
  decisionReviewStatus,
  decisionTransitionStatus,
  evaluateDecisionSchedule,
} from "../../../src/modules/genshin-tier-list/decision-review-status";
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
    const reported = data.bosses.teams.every((team) => /player/i.test(team.reportedExample));
    expect(reported).toBe(true);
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

  it("qualifies Wavebinder on-field Mitya, enforces separate equipment, and structures Theater eligibility", () => {
    const wavebinder = data.bosses.teams.find((team) => team.boss.includes("Wavebinder"));
    expect(wavebinder?.reason).toMatch(/C6 Valeriy|Yae Miko/);
    expect(wavebinder?.conditionalAlternative).toMatch(/off-field/i);
    expect(wavebinder?.conditionalAlternative).toMatch(/Sandrone|Wriothesley|Traveler \(Cryo\)/);
    expect(data.bosses.constraints.join(" ")).toMatch(
      /weapons and artifact sets cannot be shared/i,
    );
    expect(data.bosses.attributionNote).toMatch(/Mobalytics/);
    for (const team of data.bosses.teams) {
      expect(team.conditionalAlternative.length).toBeGreaterThan(20);
      expect(team.equipmentNote.length).toBeGreaterThan(20);
    }
    expect(data.theater.elements).toEqual(["Pyro", "Hydro", "Geo"]);
    expect(data.theater.openingCharacters).toHaveLength(6);
    expect(data.theater.specialGuests).toHaveLength(4);
    expect(data.theater.difficultyRequirements.map((req) => req.minimumEligible)).toEqual([
      16, 22, 28,
    ]);
    expect(data.theater.noUniversalTierNote).toMatch(
      /rather than a universal character tier list/i,
    );
    expect(data.theater.eligibilityRules.join(" ")).toMatch(/free Trial/i);
    expect(data.theater.eligibilityRules.join(" ")).toMatch(/cannot borrow an Opening Character/i);
    expect(data.theater.eligibilityRules.join(" ")).toMatch(/do NOT include free Trials/i);
    expect(data.pulls.decisionFactors.length).toBeGreaterThanOrEqual(4);
  });

  it("handles exact regional UTC rollover windows without retiring active Theater on patch rollover", () => {
    const windows = {
      reviewBoard: { earliestEndUtc: review.reviewByUtc, latestEndUtc: review.reviewByUtc },
      abyss: {
        earliestEndUtc: data.abyss.earliestEndUtc,
        latestEndUtc: data.abyss.latestEndUtc,
      },
      theater: {
        earliestEndUtc: data.theater.earliestEndUtc,
        latestEndUtc: data.theater.latestEndUtc,
      },
      bosses: {
        earliestEndUtc: data.bosses.earliestEndUtc,
        latestEndUtc: data.bosses.latestEndUtc,
      },
      pulls: {
        earliestEndUtc: data.pulls.earliestEndUtc,
        latestEndUtc: data.pulls.latestEndUtc,
      },
      comparisons: {
        earliestEndUtc: data.comparisons.earliestEndUtc,
        latestEndUtc: data.comparisons.latestEndUtc,
      },
    };
    // Before earliest Asia Stygian close (2026-12-14T19:59:00Z)
    expect(evaluateDecisionSchedule(windows, "2026-12-14T19:58:59Z")).toEqual({
      reviewBoard: "dated",
      abyss: "dated",
      theater: "dated",
      bosses: "dated",
      pulls: "dated",
      comparisons: "dated",
    });
    // At Asia Stygian close (2026-12-14T20:00:00Z): Stygian enters region-transition
    expect(evaluateDecisionSchedule(windows, "2026-12-14T20:00:00Z")).toEqual({
      reviewBoard: "dated",
      abyss: "dated",
      theater: "dated",
      bosses: "region-transition",
      pulls: "dated",
      comparisons: "dated",
    });
    // After America Stygian close & Asia Phase II close (2026-12-15T08:59:00Z)
    expect(evaluateDecisionSchedule(windows, "2026-12-15T08:59:00Z")).toEqual({
      reviewBoard: "dated",
      abyss: "dated",
      theater: "dated",
      bosses: "review-due",
      pulls: "region-transition",
      comparisons: "dated",
    });
    // At Asia Abyss reset (2026-12-15T20:00:00Z)
    expect(evaluateDecisionSchedule(windows, "2026-12-15T20:00:00Z")).toEqual({
      reviewBoard: "dated",
      abyss: "region-transition",
      theater: "dated",
      bosses: "review-due",
      pulls: "review-due",
      comparisons: "dated",
    });
    // At global 7.3 maintenance start (2026-12-15T22:00:00Z): board expires, Theater stays dated
    expect(evaluateDecisionSchedule(windows, "2026-12-15T22:00:00Z")).toEqual({
      reviewBoard: "review-due",
      abyss: "region-transition",
      theater: "dated",
      bosses: "review-due",
      pulls: "review-due",
      comparisons: "review-due",
    });
    // After America Abyss reset (2026-12-16T09:00:00Z): Abyss expired, Theater still dated
    expect(evaluateDecisionSchedule(windows, "2026-12-16T09:00:00Z").abyss).toBe("review-due");
    expect(evaluateDecisionSchedule(windows, "2026-12-16T09:00:00Z").theater).toBe("dated");
    // Asia Theater reset (2026-12-31T20:00:00Z) vs America Theater reset (2027-01-01T09:00:00Z)
    expect(decisionTransitionStatus(windows.theater, "2026-12-31T20:00:00Z")).toBe(
      "region-transition",
    );
    expect(decisionTransitionStatus(windows.theater, "2027-01-01T09:00:00Z")).toBe("review-due");

    const renderedAtRollover = renderToStaticMarkup(
      GenshinDecisionGuide({ nowIso: "2026-12-15T22:00:00Z" }),
    );
    expect(renderedAtRollover).toContain("Regional rollover in progress");
    expect(renderedAtRollover).toContain("Expired / historical reference — review required since ");
    expect(renderedAtRollover).toContain("Dated reference — review checkpoint ");
    expect(renderedAtRollover).toContain("2027-01-01");
  });
});

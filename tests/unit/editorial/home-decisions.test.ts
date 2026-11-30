import { describe, expect, it } from "vitest";

import { homepageDecisionNotes } from "@/config/home-decisions.config";
import {
  evolutions,
  snapshot as animeSnapshot,
  units,
} from "@/modules/anime-expeditions-tier-list/data";
import { snapshot as wildRiftSnapshot } from "@/modules/wild-rift-tier-list/data";
import { rankingSeeds } from "@/modules/wild-rift-tier-list/rankings";

/**
 * The homepage is the one page AdSense reads first. These assertions keep the
 * two decision notes bound to the reviewed module snapshots, so an editorial
 * claim can never drift from the data it cites, and a screenshot of the
 * homepage can never show a version, date or win rate that no module holds.
 */

const animeNote = homepageDecisionNotes.find(
  (note) => note.id === "anime-expeditions-evolution-order",
);
const wildRiftNote = homepageDecisionNotes.find(
  (note) => note.id === "wild-rift-jungle-contest-rate",
);

function percent(value: number): string {
  return `${value.toFixed(1)}%`;
}

function seed(championId: string, role: string) {
  const match = rankingSeeds.find((row) => row.championId === championId && row.role === role);
  if (!match) throw new Error(`missing ranking seed: ${championId}:${role}`);
  return match;
}

describe("homepage decision notes", () => {
  it("covers exactly the two games with reviewed decision evidence", () => {
    expect(homepageDecisionNotes.map((note) => note.game)).toEqual([
      "Anime Expeditions",
      "Wild Rift",
    ]);
  });

  it("links every note to a canonical tier list route", () => {
    for (const note of homepageDecisionNotes) {
      expect(note.tierListHref).toMatch(/^\/[a-z0-9-]+\/tier-list$/);
      expect(note.tierListLabel.trim()).not.toBe("");
    }
  });

  it("dates the Anime Expeditions note to the snapshot it describes", () => {
    expect(animeNote).toBeDefined();
    expect(animeNote!.gameVersion).toBe(animeSnapshot.version.label);
    expect(animeNote!.versionStatus).toBe(animeSnapshot.version.status);
    expect(animeNote!.evidenceCapturedOn).toBe(animeSnapshot.date);
    expect(animeNote!.reviewedOn).toBe(animeSnapshot.reviewedAt);
    expect(animeNote!.tierListHref).toBe("/anime-expeditions/tier-list");
  });

  it("reports the real evolution grouping counts", () => {
    const grouped = (priority: string) =>
      evolutions.filter((evolution) => evolution.priority === priority).length;

    expect(evolutions).toHaveLength(49);
    expect(grouped("High Priority")).toBe(12);
    expect(grouped("Worth Evolving")).toBe(24);
    expect(grouped("Situational")).toBe(13);
    expect(animeNote!.reasoning.join(" ")).toContain(
      "49 evolutions recorded for this snapshot, 12 are grouped as High Priority, 24 as Worth Evolving and 13 as Situational",
    );
  });

  it("only names units the snapshot actually places at S", () => {
    for (const name of ["Subject 8", "Metallic Alchemist"]) {
      const unit = units.find((candidate) => candidate.baseName === name);
      expect(unit, name).toBeDefined();
      expect(unit!.viewTiers.Overall).toBe("S");
    }

    const subjectEight = evolutions.find((evolution) => evolution.from === "Subject 8");
    const alchemist = evolutions.find((evolution) => evolution.from === "Metallic Alchemist");
    expect(subjectEight?.to).toBe("Subject 8 (Monster)");
    expect(subjectEight?.priority).toBe("Worth Evolving");
    expect(subjectEight?.reason).toContain("Dismember and 10% Physical damage");
    expect(alchemist?.to).toBe("Alchemy Brothers (Truth)");
    expect(alchemist?.reason).toContain("70% Slow");

    expect(animeNote!.recommendation).toContain("Subject 8 (Monster)");
    expect(animeNote!.recommendation).toContain("Alchemy Brothers (Truth)");
  });

  it("dates the Wild Rift note to the patch it describes", () => {
    expect(wildRiftNote).toBeDefined();
    expect(wildRiftNote!.gameVersion).toBe(`Patch ${wildRiftSnapshot.gameVersion}`);
    expect(wildRiftNote!.versionStatus).toContain(wildRiftSnapshot.latestRankedBalance);
    expect(wildRiftNote!.evidenceCapturedOn).toBe(wildRiftSnapshot.snapshotDate);
    expect(wildRiftNote!.reviewedOn).toBe(wildRiftSnapshot.reviewedAt);
    expect(wildRiftNote!.appliesTo).toContain(wildRiftSnapshot.region);
    expect(wildRiftNote!.appliesTo).toContain(wildRiftSnapshot.rankContext);
    expect(wildRiftNote!.tierListHref).toBe("/wild-rift/tier-list");
  });

  it("quotes the jungle win, pick and ban rates straight from the ranking seeds", () => {
    const rammus = seed("rammus", "jungle");
    const amumu = seed("amumu", "jungle");
    const nocturne = seed("nocturne", "jungle");

    for (const row of [rammus, amumu, nocturne]) {
      expect(row.tier).toBe("S+");
      expect(row.winRate).not.toBeNull();
      expect(row.pickRate).not.toBeNull();
      expect(row.banRate).not.toBeNull();
    }

    const text = wildRiftNote!.recommendation;
    expect(text).toContain(percent(rammus.winRate!));
    expect(text).toContain(percent(rammus.pickRate!));
    expect(text).toContain(percent(amumu.winRate!));
    expect(text).toContain(percent(amumu.pickRate!));
    expect(text).toContain(percent(amumu.banRate!));
    expect(text).toContain(percent(nocturne.banRate!));

    // The claim only holds while the uncontested picks actually out-rank the ban magnet.
    expect(rammus.winRate!).toBeGreaterThan(nocturne.winRate!);
    expect(nocturne.banRate!).toBeGreaterThan(rammus.banRate!);
    expect(nocturne.banRate!).toBeGreaterThan(amumu.banRate!);
  });

  it("never presents the snapshot as live data", () => {
    const forbidden = [
      /\bcurrent(ly)?\b/i,
      /\blive\b/i,
      /\btoday\b/i,
      /\bas of now\b/i,
      /\bup[- ]to[- ]date\b/i,
    ];
    for (const note of homepageDecisionNotes) {
      const prose = [
        note.headline,
        note.recommendation,
        note.appliesTo,
        ...note.reasoning,
        ...note.limits,
      ].join(" ");
      for (const pattern of forbidden) {
        expect(prose, `${note.id} matched ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});

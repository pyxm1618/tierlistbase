import { describe, expect, it } from "vitest";

import review from "../../../src/modules/genshin-tier-list/version-review-data.json";
import checks from "../../../src/modules/genshin-tier-list/mechanics-source-checks.json";
import snapshot from "../../../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import {
  buildVersionReview,
  versionReview,
} from "../../../src/modules/genshin-tier-list/version-review";
import { tiers, type Character } from "../../../src/modules/genshin-tier-list/characters";

describe("Genshin versioned editorial review", () => {
  const archive = snapshot.data.characters as Character[];
  const entries = buildVersionReview(archive);

  it("reconciles the released roster and separates all seven Traveler forms", () => {
    expect(entries).toHaveLength(129);
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(129);
    expect(entries.filter((entry) => entry.name.startsWith("Traveler ("))).toHaveLength(7);
    expect(entries.some((entry) => entry.name === "Traveler")).toBe(false);
    expect(archive).toHaveLength(121);
    expect(archive.find((entry) => entry.name === "Traveler")?.tier).toBe("A");
  });

  it("never carries an archival grade into an unreviewed entry", () => {
    const incomplete = {
      ...review,
      assessments: review.assessments.filter((entry) => entry.name !== "Nahida"),
    };
    const pendingEntries = buildVersionReview(archive, incomplete);
    const pending = pendingEntries.find((entry) => entry.name === "Nahida");
    expect(pending?.tier).toBe("Pending Evaluation");
    expect(pending?.evaluationStatus).toBe("Unrated");
    expect(pending?.evidenceSources).toEqual([]);
    expect(pending?.investment).toBeUndefined();
    expect(versionReview.assessed).toBe(versionReview.count);
    const mitya = entries.find((entry) => entry.name === "Mitya");
    const valeriy = entries.find((entry) => entry.name === "Valeriy");
    expect(mitya?.evaluationStatus).toBe("Provisional");
    expect(valeriy?.evaluationStatus).toBe("Provisional");
  });

  it("binds mechanics source checks to a dated, actually referenced guide", () => {
    expect(checks.targetVersion).toBe(review.version);
    expect(checks.checkedOn).toBe(review.checkedAt);
    expect(checks.checks).toHaveLength(review.assessments.length);
    expect(new Set(checks.checks.map((check) => check.name)).size).toBe(checks.checks.length);
    for (const check of checks.checks) {
      const entry = entries.find((character) => character.name === check.name);
      expect(
        entry?.evidenceSources.find((source) => source.url === check.url)?.observationNote,
      ).toContain(check.sourceVersion);
      expect(check.scope.length).toBeGreaterThan(20);
    }
  });

  it("has a unique explicit source, reason, role and investment for each graded entry", () => {
    const names = new Set(review.assessments.map((item) => item.name));
    expect(names.size).toBe(review.assessments.length);
    for (const item of review.assessments) {
      expect(review.roster).toContain(item.name);
      expect(tiers.map((tier) => tier.name)).toContain(item.tier);
      expect(item.reason.length).toBeGreaterThan(40);
      expect(item.investment.length).toBeGreaterThan(10);
      const urls = [item.url, ...item.additionalUrls];
      expect(new Set(urls).size).toBe(urls.length);
      for (const url of urls) expect(new URL(url).protocol).toBe("https:");
    }
  });

  it("enforces verified high-risk mechanics corrections and explicit provisional caveats", () => {
    const byName = new Map(entries.map((entry) => [entry.name, entry]));
    const editorialCount = entries.filter(
      (entry) => entry.evaluationStatus === "Mechanics-based editorial",
    ).length;
    const provisionalEntries = entries.filter((entry) => entry.evaluationStatus === "Provisional");
    expect(editorialCount).toBe(84);
    expect(provisionalEntries).toHaveLength(45);
    for (const entry of provisionalEntries) {
      expect(entry.limitations.some((item) => /provisional|limited|older|guide/i.test(item))).toBe(
        true,
      );
    }

    // Skirk: Skill scales on-field attacks, not Normal Attack talent
    expect(byName.get("Skirk")?.investment).toMatch(/Skill first/i);
    expect(byName.get("Skirk")?.investment).toMatch(/Normal Attack talent does not scale/i);

    // Beidou: 6.7 Witch's Revelation buff included
    const beidou = byName.get("Beidou");
    expect(beidou?.evaluationStatus).toBe("Mechanics-based editorial");
    expect(beidou?.whyThisTier).toMatch(/Witch's Revelation/i);
    expect(beidou?.bestUseContext).toContain("Stellar-Conduct");
    expect(beidou?.evidenceSources.some((source) => source.url.includes("76325"))).toBe(true);

    // Candace: Support talents do not scale infusion or A4 buff
    const candace = byName.get("Candace");
    expect(candace?.evaluationStatus).toBe("Mechanics-based editorial");
    expect(candace?.investment).toMatch(/Level 90/i);
    expect(candace?.investment).toMatch(/left unleveled/i);

    // Qiqi: Wriothesley healing interaction caveat
    expect(byName.get("Qiqi")?.limitations.join(" ")).toMatch(/Wriothesley/i);

    // Mitya: official Trounce Domain known issue without crediting 7.3 fix
    const mitya = byName.get("Mitya");
    expect(mitya?.evaluationStatus).toBe("Provisional");
    expect(mitya?.limitations.join(" ")).toMatch(/Trounce Domains/i);
    expect(mitya?.limitations.join(" ")).toMatch(/7\.3 fix not credited/i);

    // Lisa (A2-01): Quickburn requires Dendro; separate from Prune/Sucrose Hexerei options
    const lisa = byName.get("Lisa");
    expect(lisa?.whyThisTier).toMatch(/Quickburn.*Dendro/i);
    expect(lisa?.whyThisTier).not.toMatch(/Quickburn with Durin, Fischl and Prune/i);

    // Sayu (A2-02): 4pc VV Swirl shred, not Anemo RES shred
    const sayu = byName.get("Sayu");
    expect(sayu?.whyThisTier).toMatch(/Viridescent Venerer/i);
    expect(sayu?.whyThisTier).toMatch(/not Anemo RES shred/i);

    // Traveler forms (A2-03): distinct official release versions per element form
    expect(byName.get("Traveler (Anemo)")?.officialReleaseVersion).toBe("1.0");
    expect(byName.get("Traveler (Geo)")?.officialReleaseVersion).toBe("1.0");
    expect(byName.get("Traveler (Electro)")?.officialReleaseVersion).toBe("2.0");
    expect(byName.get("Traveler (Dendro)")?.officialReleaseVersion).toBe("3.0");
    expect(byName.get("Traveler (Hydro)")?.officialReleaseVersion).toBe("4.0");
    expect(byName.get("Traveler (Pyro)")?.officialReleaseVersion).toBe("5.3");
    expect(byName.get("Traveler (Cryo)")?.officialReleaseVersion).toBe("7.0");

    // Wriothesley (A2-06): distinguishes Stellar-Conduct <60% HP healer anti-synergy from non-Stellar C0 healing
    const wrio = byName.get("Wriothesley");
    expect(wrio?.whyThisTier).toMatch(/below 60% HP/i);
    expect(wrio?.whyThisTier).toMatch(/pure healers are generally avoided/i);
    expect(wrio?.whyThisTier).toMatch(/non-Stellar/i);
  });
});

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
});

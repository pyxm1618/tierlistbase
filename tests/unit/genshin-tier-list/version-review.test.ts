import { describe, expect, it } from "vitest";

import review from "../../../src/modules/genshin-tier-list/version-review-data.json";
import snapshot from "../../../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import { buildVersionReview, versionReview } from "../../../src/modules/genshin-tier-list/version-review";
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
    const pending = entries.filter((entry) => entry.evaluationStatus === "Unrated");
    expect(pending).toHaveLength(versionReview.count - versionReview.assessed);
    for (const entry of pending) {
      expect(entry.tier).toBe("Pending Evaluation");
      expect(entry.evidenceSources).toEqual([]);
    }
    expect(entries.find((entry) => entry.name === "Mitya")?.evaluationStatus).toBe("Provisional");
    expect(entries.find((entry) => entry.name === "Valeriy")?.evaluationStatus).toBe("Provisional");
  });

  it("has a unique explicit source, reason, role and investment for each graded entry", () => {
    expect(new Set(review.assessments.map((item) => item.name)).size).toBe(
      review.assessments.length,
    );
    for (const item of review.assessments) {
      expect(review.roster).toContain(item.name);
      expect(tiers.map((tier) => tier.name)).toContain(item.tier);
      expect(item.reason.length).toBeGreaterThan(40);
      expect(item.investment.length).toBeGreaterThan(10);
      expect(new URL(item.url).protocol).toBe("https:");
    }
  });
});

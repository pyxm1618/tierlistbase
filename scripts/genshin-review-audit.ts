import review from "../src/modules/genshin-tier-list/version-review-data.json";
import snapshot from "../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import { buildVersionReview } from "../src/modules/genshin-tier-list/version-review";
import { tiers, type Character } from "../src/modules/genshin-tier-list/characters";

const entries = buildVersionReview(snapshot.data.characters as Character[]);
const names = new Set(entries.map((entry) => entry.name));
const errors: string[] = [];
const counts: Record<string, number> = {};
for (const entry of entries) {
  const state = entry.evaluationStatus ?? "missing";
  counts[state] = (counts[state] ?? 0) + 1;
  if (!tiers.some((tier) => tier.name === entry.tier)) errors.push("Invalid tier: " + entry.name);
  if (state === "Unrated" && entry.tier !== "Pending Evaluation")
    errors.push("Unreviewed tier: " + entry.name);
  if (state !== "Unrated" && (!entry.investment || !entry.evidenceSources.length))
    errors.push("Missing evidence or investment: " + entry.name);
}
if (names.size !== entries.length || new Set(entries.map((entry) => entry.id)).size !== entries.length)
  errors.push("Duplicate combat entry");
if (new Set(review.assessments.map((entry) => entry.name)).size !== review.assessments.length)
  errors.push("Duplicate review");
for (const entry of review.assessments) {
  if (!names.has(entry.name)) errors.push("Unknown assessment: " + entry.name);
}
const reviewDue = new Date().toISOString().slice(0, 10) >= review.reviewBy;
const full = !counts.Unrated && !counts.Provisional;
console.log(
  JSON.stringify(
    { version: review.version, total: entries.length, counts, reviewDue, full, errors },
    null,
    2,
  ),
);
if (errors.length || (process.argv.includes("--require-full") && (!full || reviewDue)))
  process.exitCode = 1;

import review from "../src/modules/genshin-tier-list/version-review-data.json";
import checks from "../src/modules/genshin-tier-list/mechanics-source-checks.json";
import snapshot from "../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import { buildVersionReview } from "../src/modules/genshin-tier-list/version-review";
import { roles, tiers, type Character } from "../src/modules/genshin-tier-list/characters";

const entries = buildVersionReview(snapshot.data.characters as Character[]);
const names = new Set(entries.map((entry) => entry.name));
const errors: string[] = [];
const counts: Record<string, number> = {};
for (const entry of entries) {
  const state = entry.evaluationStatus ?? "missing";
  counts[state] = (counts[state] ?? 0) + 1;
  if (!tiers.some((tier) => tier.name === entry.tier)) errors.push("Invalid tier: " + entry.name);
  if (!roles.some((role) => role !== "All" && role === entry.primaryRole)) {
    errors.push("Invalid role: " + entry.name);
  }
  if (state === "Unrated" && entry.tier !== "Pending Evaluation") {
    errors.push("Unreviewed tier: " + entry.name);
  }
  if (state !== "Unrated" && (!entry.investment || !entry.evidenceSources.length)) {
    errors.push("Missing evidence or investment: " + entry.name);
  }
}
const ids = new Set(entries.map((entry) => entry.id));
if (names.size !== entries.length || ids.size !== entries.length) {
  errors.push("Duplicate combat entry");
}
if (new Set(review.assessments.map((entry) => entry.name)).size !== review.assessments.length) {
  errors.push("Duplicate review");
}
for (const entry of review.assessments) {
  if (!names.has(entry.name)) errors.push("Unknown assessment: " + entry.name);
  if (entry.status !== "Mechanics-based editorial" && entry.status !== "Provisional") {
    errors.push("Unknown evaluation status: " + entry.name);
  }
  const sourceUrls = [entry.url, ...entry.additionalUrls];
  const invalidUrl = sourceUrls.some((url) => new URL(url).protocol !== "https:");
  if (entry.tier === "Pending Evaluation" || invalidUrl) {
    errors.push("Invalid graded evidence: " + entry.name);
  }
}
const checkedNames = new Set(checks.checks.map((check) => check.name));
if (checkedNames.size !== checks.checks.length || checks.targetVersion !== review.version) {
  errors.push("Invalid mechanics-check identity");
}
for (const check of checks.checks) {
  const entry = entries.find((entry) => entry.name === check.name);
  if (!entry?.evidenceSources.some((source) => source.url === check.url)) {
    errors.push("Unbound mechanics check: " + check.name);
  }
}
if (review.checkedAt >= review.reviewBy) errors.push("Invalid review checkpoint");
const reviewDue = new Date().toISOString().slice(0, 10) >= review.reviewBy;
const coverageComplete = !counts.Unrated;
const full = coverageComplete && !counts.Provisional;
const report = {
  version: review.version,
  total: entries.length,
  counts,
  mechanicsSourcesChecked: checkedNames.size,
  mechanicsSourcesRemaining: review.assessments.length - checkedNames.size,
  reviewDue,
  coverageComplete,
  full,
  errors,
};
console.log(JSON.stringify(report, null, 2));
const requireCoverage = process.argv.includes("--require-coverage");
const requireFull = process.argv.includes("--require-full");
const requireMechanicsChecks = process.argv.includes("--require-mechanics-checks");
const failsCoverage = requireCoverage && !coverageComplete;
const failsFull = requireFull && (!full || reviewDue);
const mechanicsCoverageComplete = checkedNames.size === review.assessments.length;
const failsMechanicsChecks = requireMechanicsChecks && !mechanicsCoverageComplete;
if (errors.length || failsCoverage || failsFull || failsMechanicsChecks) {
  process.exitCode = 1;
}

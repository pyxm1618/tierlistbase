import review from "../src/modules/genshin-tier-list/version-review-data.json";
import checks from "../src/modules/genshin-tier-list/mechanics-source-checks.json";
import decisionGuide from "../src/modules/genshin-tier-list/decision-guide-data.json";
import snapshot from "../src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json";
import { buildVersionReview } from "../src/modules/genshin-tier-list/version-review";
import { evaluateDecisionSchedule } from "../src/modules/genshin-tier-list/decision-review-status";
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
  if (state === "Provisional" && entry.limitations.length === 0) {
    errors.push("Missing provisional limitations: " + entry.name);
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

// Decision guide structural and cross-roster checks
if (decisionGuide.version !== review.version) {
  errors.push("Decision guide version mismatch");
}
for (const [key, source] of Object.entries(decisionGuide.sourceLinks)) {
  if (new URL(source.url).protocol !== "https:") {
    errors.push("Non-HTTPS decision source: " + key);
  }
}
const bossMembers = decisionGuide.bosses.teams.flatMap((team) => team.members);
if (decisionGuide.bosses.teams.length !== 3 || new Set(bossMembers).size !== 12) {
  errors.push("Stygian boss teams must allocate 12 distinct characters");
}
for (const member of bossMembers) {
  if (!names.has(member)) errors.push("Unknown Stygian member: " + member);
}
for (const team of decisionGuide.bosses.teams) {
  if (!team.conditionalAlternative || !team.equipmentNote) {
    errors.push("Missing conditional alternative or equipment note: " + team.boss);
  }
}
const abyssMembers = decisionGuide.abyss.reportedTeams.flatMap((team) => team.members);
if (decisionGuide.abyss.reportedTeams.length !== 2 || new Set(abyssMembers).size !== 8) {
  errors.push("Abyss teams must allocate 8 distinct characters");
}
for (const member of abyssMembers) {
  if (!names.has(member)) errors.push("Unknown Abyss member: " + member);
}
for (const member of [
  ...decisionGuide.theater.openingCharacters,
  ...decisionGuide.theater.specialGuests,
]) {
  if (!names.has(member)) errors.push("Unknown Theater member: " + member);
}
for (const [section, window] of Object.entries({
  abyss: decisionGuide.abyss,
  theater: decisionGuide.theater,
  bosses: decisionGuide.bosses,
  pulls: decisionGuide.pulls,
  comparisons: decisionGuide.comparisons,
})) {
  if (
    decisionGuide.reviewedOn >= window.reviewBy ||
    Date.parse(window.earliestEndUtc) > Date.parse(window.latestEndUtc) ||
    Date.parse(decisionGuide.reviewedOn + "T00:00:00Z") >= Date.parse(window.earliestEndUtc)
  ) {
    errors.push("Invalid decision checkpoint: " + section);
  }
}

const nowIso = new Date().toISOString();
const decisionSchedule = evaluateDecisionSchedule(
  {
    reviewBoard: { earliestEndUtc: review.reviewByUtc, latestEndUtc: review.reviewByUtc },
    abyss: {
      earliestEndUtc: decisionGuide.abyss.earliestEndUtc,
      latestEndUtc: decisionGuide.abyss.latestEndUtc,
    },
    theater: {
      earliestEndUtc: decisionGuide.theater.earliestEndUtc,
      latestEndUtc: decisionGuide.theater.latestEndUtc,
    },
    bosses: {
      earliestEndUtc: decisionGuide.bosses.earliestEndUtc,
      latestEndUtc: decisionGuide.bosses.latestEndUtc,
    },
    pulls: {
      earliestEndUtc: decisionGuide.pulls.earliestEndUtc,
      latestEndUtc: decisionGuide.pulls.latestEndUtc,
    },
    comparisons: {
      earliestEndUtc: decisionGuide.comparisons.earliestEndUtc,
      latestEndUtc: decisionGuide.comparisons.latestEndUtc,
    },
  },
  nowIso,
);
const reviewDue = decisionSchedule.reviewBoard !== "dated";
const coverageComplete = !counts.Unrated;
const full = coverageComplete && !counts.Provisional;
const report = {
  version: review.version,
  total: entries.length,
  counts,
  mechanicsSourcesChecked: checkedNames.size,
  mechanicsSourcesRemaining: review.assessments.length - checkedNames.size,
  reviewDue,
  decisionSchedule,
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

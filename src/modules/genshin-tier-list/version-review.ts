import type { Character, Role, Tier } from "./characters";
import review from "./version-review-data.json";
import mechanicsChecks from "./mechanics-source-checks.json";

type ReviewStatus = NonNullable<Character["evaluationStatus"]>;
type ReviewPackage = typeof review;

const travelerFormReleaseVersions: Record<string, string> = {
  Anemo: "1.0",
  Geo: "1.0",
  Electro: "2.0",
  Dendro: "3.0",
  Hydro: "4.0",
  Pyro: "5.3",
  Cryo: "7.0",
};

export const versionReview = {
  version: review.version,
  checkedAt: review.checkedAt,
  reviewBy: review.reviewBy,
  reviewByUtc: review.reviewByUtc,
  count: review.roster.length,
  assessed: review.assessments.length,
  provisional: review.assessments.filter((item) => item.status === "Provisional").length,
  catalogSources: review.catalogSources,
};

export function buildVersionReview(
  archive: readonly Character[],
  reviewPackage: ReviewPackage = review,
): Character[] {
  const old = new Map(archive.map((character) => [character.name, character]));
  const assessments = new Map(reviewPackage.assessments.map((item) => [item.name, item]));
  const checks = new Map(mechanicsChecks.checks.map((entry) => [entry.name, entry]));
  return reviewPackage.roster.map((name) => {
    const form = /^Traveler \((.+)\)$/.exec(name);
    const existing = old.get(form ? "Traveler" : name);
    const added = reviewPackage.addedCharacters.find((character) => character.name === name);
    if (!existing && !added) throw new Error("Unknown review entity: " + name);
    const item = assessments.get(name);
    const check =
      reviewPackage.version === mechanicsChecks.targetVersion ? checks.get(name) : undefined;
    const element = form?.[1] ?? existing?.element ?? added!.element;
    const rarity = (existing?.rarity ?? added!.rarity) as Character["rarity"];
    const fallbackRole = form ? "Support" : (existing?.primaryRole ?? "Support");
    const primaryRole = (item?.role ?? fallbackRole) as Exclude<Role, "All">;
    const id = form
      ? "review-traveler-" + element.toLowerCase()
      : (existing?.id ?? "review-" + name.toLowerCase());
    const reason =
      item?.reason ??
      "No comparative assessment for this version has been completed. The historical grade is not a current grade.";
    return {
      id,
      name,
      element,
      rarity,
      weapon: existing?.weapon ?? added!.weapon,
      officialReleaseVersion:
        (form ? travelerFormReleaseVersions[element] : undefined) ??
        existing?.officialReleaseVersion ??
        added!.releaseVersion,
      officialUrl: existing?.officialUrl ?? added!.officialUrl,
      avatar: existing?.avatar ?? null,
      primaryRole,
      tier: (item?.tier ?? "Pending Evaluation") as Tier,
      whyThisTier: reason,
      strengths: item?.strengths ?? [],
      limitations: item?.limitations ?? ["Current comparative evidence not yet reviewed"],
      bestUseContext: item?.context ?? "Not evaluated for this version",
      rankingAssumption: rarity === 5 ? "C0 / No Signature Weapon" : "C6 / Accessible 4★ Weapon",
      evidenceSummary: item
        ? "Original comparative editorial judgment; linked mechanics source may predate this patch. No measured individual damage rank is asserted."
        : "Catalog membership only; not an evaluation.",
      updatedAt: reviewPackage.checkedAt,
      evidenceSources: item
        ? [item.url, ...item.additionalUrls].map((url, index) => ({
            id: name + "-reference-" + index,
            name: index === 0 ? "Mechanics or team reference" : "Additional reference",
            url,
            observationCount: 1,
            observationNote:
              check?.url === url
                ? `Guide ${check.sourceVersion}; read ${mechanicsChecks.checkedOn}. ${check.scope}`
                : "Reference for mechanics, not an independent test or copied tier.",
          }))
        : [],
      evaluationStatus: (item?.status ?? "Unrated") as ReviewStatus,
      ...(item ? { investment: item.investment } : {}),
    };
  });
}

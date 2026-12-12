import type { Character, Role, Tier } from "./characters";
import review from "./version-review-data.json";

type ReviewStatus = "Mechanics-based editorial" | "Provisional" | "Unrated";
const assessments = new Map(review.assessments.map((item) => [item.name, item]));
const newRoster = [
  { name: "Mitya", element: "Electro", weapon: "Catalyst", rarity: 5 },
  { name: "Valeriy", element: "Electro", weapon: "Sword", rarity: 4 },
] as const;

export const versionReview = {
  version: review.version,
  checkedAt: review.checkedAt,
  reviewBy: review.reviewBy,
  count: review.roster.length,
  assessed: review.assessments.length,
  provisional: review.assessments.filter((item) => item.status === "Provisional").length,
  catalogSources: review.catalogSources,
};

export function buildVersionReview(archive: readonly Character[]): Character[] {
  const old = new Map(archive.map((character) => [character.name, character]));
  return review.roster.map((name) => {
    const form = /^Traveler \((.+)\)$/.exec(name);
    const existing = old.get(form ? "Traveler" : name);
    const added = newRoster.find((character) => character.name === name);
    if (!existing && !added) throw new Error("Unknown review entity: " + name);
    const item = assessments.get(name);
    const element = form?.[1] ?? existing?.element ?? added!.element;
    const rarity = existing?.rarity ?? added!.rarity;
    const primaryRole = (item?.role ?? (form ? "Support" : existing?.primaryRole ?? "Support")) as
      Exclude<Role, "All">;
    return {
      id: form ? "review-traveler-" + element.toLowerCase() : existing?.id ?? "review-" + name.toLowerCase(),
      name,
      element,
      rarity,
      weapon: existing?.weapon ?? added!.weapon,
      officialReleaseVersion: existing?.officialReleaseVersion ?? review.version,
      officialUrl: existing?.officialUrl ?? review.catalogSources[0]!,
      avatar: existing?.avatar ?? null,
      primaryRole,
      tier: (item?.tier ?? "Pending Evaluation") as Tier,
      whyThisTier: item?.reason ?? "No comparative assessment for this version has been completed. The historical grade is not a current grade.",
      strengths: item?.strengths ?? [],
      limitations: item?.limitations ?? ["Current comparative evidence not yet reviewed"],
      bestUseContext: item?.context ?? "Not evaluated for this version",
      rankingAssumption: rarity === 5 ? "C0 / No Signature Weapon" : "C6 / Accessible 4★ Weapon",
      evidenceSummary: item
        ? "Original comparative editorial judgment; linked mechanics source may predate this patch. No measured individual damage rank is asserted."
        : "Catalog membership only; not an evaluation.",
      updatedAt: review.checkedAt,
      evidenceSources: item
        ? [
            {
              id: name + "-mechanics",
              name: "Character mechanics reference",
              url: item.url,
              observationCount: 1,
              observationNote: "Reference for mechanics, not an independent test or copied tier.",
            },
          ]
        : [],
      evaluationStatus: (item?.status ?? "Unrated") as ReviewStatus,
      investment: item?.investment,
    };
  });
}

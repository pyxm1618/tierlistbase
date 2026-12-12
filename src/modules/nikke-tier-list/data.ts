import rawData from "../../../nikke-real-data.json";

import { snapshot, snapshotDate, snapshotPhase, snapshotVersion } from "./snapshot-metadata";
import { burstMechanics, catalogAdditions, catalogFieldCorrections } from "./stage4b-data";

export type ModeKey = "campaign" | "boss" | "pvp";
export type Rating = "SSS" | "SS" | "S" | "A" | "B" | "C" | "D" | "E" | "F" | "NR";

export type Character = {
  slug: string;
  name: string;
  rarity: "SSR" | "SR" | "R";
  burst: string;
  cooldown: "20s" | "40s" | "60s";
  element: "Fire" | "Water" | "Wind" | "Iron" | "Electric";
  weapon: "AR" | "SMG" | "SG" | "SR" | "RL" | "MG";
  classType: "Attacker" | "Defender" | "Supporter";
  manufacturer: "Elysion" | "Missilis" | "Tetra" | "Pilgrim" | "Abnormal";
  availability: string;
  favoriteItem: boolean;
  ratings: Record<ModeKey, Rating>;
  rankingStatus: "Historical" | "Unrated";
  newCatalogEntry: boolean;
  acquisition: string | null;
  burstNote: string | null;
  sources: readonly string[];
  roles: readonly string[];
  newPlayer: string;
  investment: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  whyThisTier: string | null;
  dependencies: string[];
  bestUse: string | null;
  corePartners: string[];
  alternatives: string[];
  skillInvestment: {
    recommended: string;
    budget: string;
    priorityOrder: string;
    notes: string | null;
  } | null;
  overloadGearPriority: string[];
  cubeRecommendation: string[];
};

const historicalCharacters: Character[] = rawData.characters.map(
  (character): Character => ({
    slug: character.slug,
    name: character.name,
    rarity: character.rarity as Character["rarity"],
    burst: character.name === "Rapi: Red Hood" ? "Burst I/III" : character.burstType,
    cooldown:
      catalogFieldCorrections[character.name]?.cooldown ??
      (character.burstCooldown as Character["cooldown"]),
    element: character.element as Character["element"],
    weapon: character.weapon as Character["weapon"],
    classType: character.class as Character["classType"],
    manufacturer: character.manufacturer as Character["manufacturer"],
    availability: character.availability,
    favoriteItem: character.hasFavoriteItem,
    ratings: {
      campaign: character.rawPrimaryTiers.story as Rating,
      boss: character.rawPrimaryTiers.boss as Rating,
      pvp: character.rawPrimaryTiers.pvp as Rating,
    },
    rankingStatus: "Historical",
    newCatalogEntry: false,
    acquisition: null,
    burstNote: burstMechanics[character.name]?.note ?? null,
    sources: [
      ...(burstMechanics[character.name] ? [burstMechanics[character.name]!.source] : []),
      ...(catalogFieldCorrections[character.name]
        ? [catalogFieldCorrections[character.name]!.source]
        : []),
    ],
    roles: [],
    newPlayer: character.newPlayerValue,
    investment: character.investment,
    summary: character.summary,
    strengths: character.strengths.filter((value) => !value.includes("Favorite Item activation")),
    weaknesses: character.weaknesses.filter((value) => !value.includes("Favorite Item phase")),
    whyThisTier: null,
    dependencies: character.dependencies.filter(
      (dependency) => dependency !== "Favorite Item Phase 3",
    ),
    bestUse: character.bestUse,
    corePartners: character.corePartners,
    alternatives: character.alternatives,
    skillInvestment: character.skillInvestment,
    overloadGearPriority: character.overloadGearPriority,
    cubeRecommendation: character.cubeRecommendation,
  }),
);

export const characters: Character[] = [
  ...historicalCharacters,
  ...catalogAdditions.map(
    (entry): Character => ({
      slug: entry.slug,
      name: entry.name,
      rarity: "SSR",
      burst: entry.burst,
      cooldown: entry.cooldown,
      element: entry.element,
      weapon: entry.weapon,
      classType: entry.classType,
      manufacturer: entry.manufacturer,
      availability: entry.availability,
      favoriteItem: false,
      ratings: { campaign: "NR", boss: "NR", pvp: "NR" },
      rankingStatus: "Unrated",
      newCatalogEntry: true,
      acquisition: entry.acquisition,
      burstNote: entry.burstNote,
      sources: entry.sources,
      roles: entry.roles,
      newPlayer: "Unreviewed",
      investment: "Unreviewed",
      summary: entry.summary,
      strengths: [],
      weaknesses: [],
      whyThisTier: null,
      dependencies: [],
      bestUse: null,
      corePartners: [],
      alternatives: [],
      skillInvestment: null,
      overloadGearPriority: [],
      cubeRecommendation: [],
    }),
  ),
];

function highestHistoricalExamples(mode: ModeKey) {
  return historicalCharacters
    .filter((character) => character.ratings[mode] === "SSS")
    .map((character) => character.name)
    .sort((a, b) => a.localeCompare(b))
    .slice(0, 5);
}

export const quickPicks = [
  {
    title: "Campaign: historical SSS examples",
    names: highestHistoricalExamples("campaign"),
    tone: "red",
  },
  {
    title: "Boss: historical SSS examples",
    names: highestHistoricalExamples("boss"),
    tone: "purple",
  },
  {
    title: "PvP: historical SSS examples",
    names: highestHistoricalExamples("pvp"),
    tone: "blue",
  },
  {
    title: "Historical new-player examples",
    names: rawData.quickPicks.bestNewPlayerPicks,
    tone: "green",
  },
  {
    title: "Historical reroll examples (not tutorial eligibility)",
    names: rawData.quickPicks.bestRerollTargets,
    tone: "orange",
  },
] as const;

export const recommendedTeams = rawData.recommendedTeams;
export const rerollTargets = rawData.reroll.rerollTargets;
export const wishlistData = rawData.wishlist;
export const historicalBanner = rawData.currentBanners[0]!;
export { snapshot, snapshotDate, snapshotPhase, snapshotVersion };
export const sourceSummary = rawData.initialBaseline.sources;

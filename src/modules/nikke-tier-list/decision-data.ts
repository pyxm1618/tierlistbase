import type { Character } from "./data";

type RecruitPool = "Elysion" | "Missilis" | "Tetra" | "Pilgrim/Overspec";
type RecruitFacts = Pick<Character, "name" | "rarity" | "availability" | "manufacturer">;

// Dated, conservative subset of Ordinary Recruit eligibility, not the live probability list.
// Independent of the recommended wishlist arrays; unreviewed names fail closed.
const ordinaryPoolEvidence: Record<RecruitPool, readonly string[]> = {
  Elysion: [
    "D: Killer Wife",
    "Mast: Romantic Maid",
    "Anchor: Innocent Maid",
    "Privaty",
    "Marciana",
    "Helm",
    "Sky",
  ],
  Missilis: ["Liter", "Naga", "Tia", "Maxwell", "Centi", "Tove", "Jackal"],
  Tetra: ["Alice", "Blanc", "Noir", "Noise", "Biscuit", "Mint", "Prika", "Bay"],
  "Pilgrim/Overspec": [
    "Crown",
    "Marian: Queen",
    "Scarlet: Goddeath",
    "Little Mermaid",
    "Rapi: Red Hood",
    "Noah",
    "Scarlet",
    "Cinderella",
    "Anis: Star",
    "Neon: Vision Eye",
  ],
};
const overspecNames = new Set(["Rapi: Red Hood", "Anis: Star", "Neon: Vision Eye"]);
const tutorialCandidates = new Set(["Liter", "Centi", "Alice"]);
const wishlistSource = "https://nikke.gg/december-26-patch-notes/";
const winterSource = "https://nikkers.cc/updates/2026-12-03";
const datedRecruitSources: Record<string, string> = {
  "Rapi: Red Hood": wishlistSource,
  "Mast: Romantic Maid": "https://nikke.gg/january-23-update-patch-notes/",
  "Anchor: Innocent Maid": "https://nikke.gg/january-23-update-patch-notes/",
  "Little Mermaid": "https://nikke.gg/april-24-update-patch-notes/",
  Cinderella: "https://nikke.gg/december-5-update-patch-notes/",
  "Marian: Queen": winterSource,
  "Scarlet: Goddeath": winterSource,
  Sky: winterSource,
  Mint: "https://nikkers.cc/updates/2026-06-11",
  Prika: "https://nikkers.cc/updates/2026-06-11",
  "Anis: Star": "https://nikkers.cc/updates/2026-05-14",
  "Neon: Vision Eye": "https://nikkers.cc/updates/2026-06-11",
};

export function recruitEligibility(character: RecruitFacts) {
  const pool = (Object.keys(ordinaryPoolEvidence) as RecruitPool[]).find((key) =>
    ordinaryPoolEvidence[key].includes(character.name),
  );
  const overspec = overspecNames.has(character.name);
  const ordinary =
    character.rarity === "SSR" &&
    character.availability === "Standard" &&
    pool !== undefined &&
    (pool === "Pilgrim/Overspec"
      ? overspec || character.manufacturer === "Pilgrim"
      : character.manufacturer === pool && !overspec);
  return {
    pool: ordinary ? pool : undefined,
    ordinary,
    overspec,
    tutorial: ordinary && pool !== "Pilgrim/Overspec" && tutorialCandidates.has(character.name),
    source: datedRecruitSources[character.name] ?? "https://nikke.gg/recruitment-wishlist/",
    reviewedOn: "2026-12-12",
  };
}

export type EditorialTeam = {
  title: string;
  kind: "Observed clear" | "Editorial allocation";
  members: readonly string[];
  chain: string;
  condition: string;
  substitute: string;
  source: string;
};

const stage26 = "https://enikk.app/campaign/26-27";
const range = "https://note.com/humeijin617/n/n7d1eaca3c688";
const raid = "https://note.com/shiro_gov/n/nea61a6aec590";
const arena = "https://www.prydwen.gg/nikke/guides/pvp-burst";

export const campaignTeams: readonly EditorialTeam[] = [
  {
    title: "Hard 26-27 clear",
    kind: "Observed clear",
    members: ["Crown", "Anis: Star", "Marian: Queen", "Snow White: Heavy Arms", "Rapi: Red Hood"],
    chain:
      "Anis alone supplies standard B1 (My Own Star: CDR/ATK); Crown advances B2; Rapi remains B3.",
    condition:
      "Observed November 24 clear at 475,067 CP (50.8% of recommended); listed in recorded formation order. No isolated character contribution.",
    substitute:
      "Liter or Little Mermaid can fill B1; this is a different team and not the recorded clear. Re-evaluate charge and sustain.",
    source: stage26,
  },
  {
    title: "Accessible story core",
    kind: "Editorial allocation",
    members: ["Liter", "Centi", "Alice", "Privaty", "Naga"],
    chain: "Liter advances B1; Centi or Naga B2; Alice and Privaty alternate B3.",
    condition:
      "Use Naga as flex with Centi shield; Alice needs charge and HP support. Replace an unbuilt carry rather than forcing the example.",
    substitute:
      "N102 for Liter while unowned loses CDR; Rupee for Centi loses shield. Keep a functional B2.",
    source: "https://enikk.app/characters/liter",
  },
  {
    title: "Shield and cover",
    kind: "Editorial allocation",
    members: ["Tia", "D: Killer Wife", "Naga", "Red Hood", "Alice"],
    chain: "Tia re-enters B1; D advances; Naga B2; alternate Red Hood and Alice at B3.",
    condition:
      "Cover repair and shield conditions must hold; mixed manufacturers, not company tower.",
    substitute:
      "Liter can advance instead of D; if Tia is unavailable, a different shield core needs its own valid B1 chain.",
    source: "https://enikk.app/characters/tia",
  },
];

export const raidTeams: readonly EditorialTeam[] = [
  {
    title: "Fire amplification",
    kind: "Editorial allocation",
    members: ["Anis: Star", "Crown", "Scarlet: Goddeath", "Marian: Queen", "Privaty"],
    chain:
      "Anis sole standard B1 (My Own Star: CDR/ATK), Crown B2, Goddeath then Marian B3. Privaty Phase 3 off-Burst.",
    condition:
      "November 5 training used Anis as sole standard B1, not her conditional heal; not a raid record. Fire weakness, core access and ammo penalties matter.",
    substitute:
      "Helm Phase 2 or Rapunzel: Sanctuary can replace Privaty for sustain; the cited test used Helm Phase 3. Reallocate any substitute from other teams.",
    source: range,
  },
  {
    title: "Distributed / pierce",
    kind: "Editorial allocation",
    members: [
      "Little Mermaid",
      "Mast: Romantic Maid",
      "Anchor: Innocent Maid",
      "Scarlet: Black Shadow",
      "Alice",
    ],
    chain: "Little Mermaid B1; alternate Mast and Anchor B2; alternate Scarlet and Alice B3.",
    condition: "Stack clearing and target geometry matter; choose the carry Burst for the boss.",
    substitute:
      "Without either maid, replace the B2 pair with a reliable 20s B2 plus flex; no longer the same synergy.",
    source: "https://enikk.app/characters/mast-romantic-maid",
  },
  {
    title: "Projectile and parts",
    kind: "Editorial allocation",
    members: ["Liter", "Mint", "Prika", "Snow White: Heavy Arms", "Red Hood"],
    chain:
      "Liter B1; Prika B2 on the first rotation, then Mint B2 every rotation to maintain Encore; alternate Snow White and Red Hood B3.",
    condition:
      "Prika supplies healing after her first Burst; Encore locks Mint in Singing and adds 21s to Prika cooldown. Without Prika, Mint alternates Singing and Dancing.",
    substitute:
      "If Mint is unavailable, replace both B2 slots as needed to preserve 20s advance and the intended buff.",
    source: "https://enikk.app/characters/prika",
  },
  {
    title: "Shielded charge carry",
    kind: "Editorial allocation",
    members: ["Tia", "D: Killer Wife", "Naga", "Vesti: Tactical Upgrade", "Maxwell"],
    chain: "Tia re-enters B1, D advances, Naga B2, alternate Vesti and Maxwell B3.",
    condition:
      "Full-charge firing and shield/core conditions matter; Vesti variant-specific synergy is not assumed.",
    substitute:
      "Use a different advancing B1 only if its replacement is not allocated to another team; do not remove the advancing B1.",
    source: "https://enikk.app/characters/naga",
  },
  {
    title: "Electric HP carry",
    kind: "Editorial allocation",
    members: ["Rouge", "Blanc", "Cinderella", "Noir", "Modernia"],
    chain:
      "Rouge B1; Blanc B2 with 777 allies; Cinderella and Noir B3 alternate; Modernia off-Burst.",
    condition:
      "Electric-weak and HP-scaling target fit; position Rouge correctly, retain a living 777 ally. This is not an optimal same-boss five-team proof.",
    substitute:
      "If no 777 partner, replace Blanc with a valid 20s B2; review element and sustain again.",
    source: "https://enikk.app/characters/rouge",
  },
];

export const arenaTeams: readonly EditorialTeam[] = [
  {
    title: "Fast screen damage",
    kind: "Editorial allocation",
    members: ["Jackal", "Centi", "Scarlet", "Privaty", "Red Hood"],
    chain:
      "Auto: Jackal B1, Centi B2, Scarlet B3; keep competing Burst users Privaty and Red Hood to the right.",
    condition:
      "Gauge and target damage share depend on position, gear and enemy. Not a guaranteed first Burst.",
    substitute:
      "A replacement must preserve opening timing and leftmost eligible Burst order; do not reuse another squad member.",
    source: "https://enikk.app/characters/jackal",
  },
  {
    title: "Defensive counter",
    kind: "Editorial allocation",
    members: ["Noise", "Noah", "Biscuit", "Cinderella", "Emilia"],
    chain:
      "Auto: Noise B1, Noah B2 before Biscuit, Cinderella B3 before Emilia. Biscuit protects a defender.",
    condition:
      "One-cycle plan, not repeated 20s rotation. Noah must Burst before the enemy nuke for her fixed 3-second immunity to help.",
    substitute:
      "For Emilia B3, swap Cinderella and Emilia (P4/P5). Keep Noah left of Biscuit; test gauge timing and targeting.",
    source: arena,
  },
  {
    title: "Protected alternative",
    kind: "Editorial allocation",
    members: ["Anis: Star", "Blanc", "Noir", "Neon: Vision Eye", "Bay"],
    chain: "Auto: Anis B1 (My Own Star), Blanc B2, Noir B3 before Neon; Bay off-Burst.",
    condition:
      "777 ally enables Blanc cooldown. Bay off-Burst does not activate her Favorite Item sharing. No simulated win rate.",
    substitute:
      "For Neon B3, swap Noir/Neon (P3/P4). To use Bay sharing, place Bay before Blanc; retest timing and protection instead of assuming both B2s activate.",
    source: "https://enikk.app/characters/blanc",
  },
];

const pilgrim = ["Crown", "Marian: Queen", "Scarlet: Goddeath", "Little Mermaid", "Rapi: Red Hood"];
const elysion = [
  "D: Killer Wife",
  "Mast: Romantic Maid",
  "Anchor: Innocent Maid",
  "Privaty",
  "Marciana",
];
const missilis = ["Liter", "Naga", "Tia", "Maxwell", "Centi"];
const tetra = ["Alice", "Blanc", "Noir", "Noise", "Biscuit"];
export const recruitmentPlans: Record<string, Record<string, readonly string[]>> = {
  "New Player": { Elysion: elysion, Missilis: missilis, Tetra: tetra, "Pilgrim/Overspec": pilgrim },
  "General PvE": {
    Elysion: elysion,
    Missilis: missilis,
    Tetra: tetra,
    "Pilgrim/Overspec": pilgrim,
  },
  Raid: {
    Elysion: elysion,
    Missilis: ["Liter", "Naga", "Tia", "Maxwell", "Tove"],
    Tetra: ["Alice", "Blanc", "Noir", "Mint", "Prika"],
    "Pilgrim/Overspec": pilgrim,
  },
  PvP: {
    Elysion: ["D: Killer Wife", "Privaty", "Marciana", "Helm", "Mast: Romantic Maid"],
    Missilis: ["Jackal", "Centi", "Liter", "Naga", "Maxwell"],
    Tetra: ["Blanc", "Noir", "Noise", "Biscuit", "Bay"],
    "Pilgrim/Overspec": ["Noah", "Scarlet", "Cinderella", "Scarlet: Goddeath", "Little Mermaid"],
  },
};

export const rerollCandidates = [
  { name: "Liter", reason: "20s cooldown core; long-term utility" },
  { name: "Centi", reason: "20s B2 shield and gauge; starter utility" },
  { name: "Alice", reason: "Long-term carry; needs charge investment" },
];

export const replacementRules: Record<string, string> = {
  Crown:
    "Naga (healing and core buffs), Centi (shield and gauge), or Rupee (budget attack) can advance B2, but none reproduces every Crown effect.",
  "Anis: Star":
    "Little Mermaid or Liter as advancing B1; adding either switches Anis to Everyone's Star (re-entry/heal instead of My Own Star CDR/ATK).",
  "Marian: Queen":
    "Scarlet: Goddeath or Rapi: Red Hood (B3) for fire damage; different hit geometry and timing. Protect the chosen carry with a valid B2.",
  Liter:
    "D: Killer Wife for CDR with full-charge shots, or N102 for temporary attack support without CDR.",
  Alice:
    "Red Hood or Scarlet: Black Shadow for another piercing/charged carry; target geometry, element and investment differ.",
  Viper:
    "Base/Phase 2 can advance B2; Phase 3 needs another advancing B2. Do not replace the other B2 with Viper alone.",
  Blanc:
    "Noir or Rouge can satisfy 777 condition; without a living 777 partner use another reliable B2 such as Centi or Naga.",
  Tia: "Naga and a separate advancing B1 are essential to the intended cover/rotation plan. A generic B1 is not a direct Tia substitute.",
  "Mast: Romantic Maid":
    "Anchor: Innocent Maid handles stack/rotation synergy; use another B2 core if the pair is unavailable.",
  "Anchor: Innocent Maid":
    "Mast: Romantic Maid is the intended partner. Without the pair, use a different advancing B2 and flex.",
  Prika:
    "Mint can advance B2 every 20s, but without Prika alternates Singing and Dancing. With both, Burst Prika first then Mint to maintain Encore.",
  Jackal:
    "Centi can improve gauge at B2; Noise provides protection at B1, but neither reproduces Jackal's damage share.",
  Noah: "Blanc or Biscuit protects via different triggers; re-evaluate opponent and first Burst timing.",
  "Bready: Santa Stollen":
    "Use another advancing B2 when full-cookie re-entry is active. Trial before spending; no guaranteed Raid result.",
};

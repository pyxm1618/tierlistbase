import type { Character, ModeKey, Rating } from "./data";

const ratingScore: Record<Rating, number> = {
  SSS: 7,
  SS: 6,
  S: 5,
  A: 4,
  B: 3,
  C: 2,
  D: 1,
  E: 0,
  F: -1,
  NR: -2,
};

export function sortCharacters<T extends Character>(
  roster: readonly T[],
  mode: ModeKey,
  sort = "Default",
): T[] {
  return [...roster].sort((a, b) => {
    if (sort === "Name") return a.name.localeCompare(b.name);
    return (
      ratingScore[b.ratings[mode]] - ratingScore[a.ratings[mode]] || a.name.localeCompare(b.name)
    );
  });
}

export function matchesBurstType(recordedBurst: string, filter: string): boolean {
  if (filter === "All" || recordedBurst === filter) return true;
  if (!["Burst I", "Burst II", "Burst III"].includes(filter)) return false;

  // Match only stages explicitly recorded in the dataset, not inferred special mechanics.
  const prefix = "Burst ";
  return (
    recordedBurst.startsWith(prefix) &&
    recordedBurst.slice(prefix.length).split("/").includes(filter.slice(prefix.length))
  );
}

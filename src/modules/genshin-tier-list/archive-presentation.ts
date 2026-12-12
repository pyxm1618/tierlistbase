import type { Character } from "./characters";
import archivedEvidence from "./archive-evidence.json";

const evidenceById = new Map(archivedEvidence.map((entry) => [entry.id, entry]));

/** Presentation only: keep frozen ratings and source observations intact. */
export function presentArchivedCharacters(
  version: string,
  characters: readonly Character[],
): Character[] {
  if (version !== "7.1") return [...characters];
  return characters.map((character) => {
    const entry = evidenceById.get(character.id);
    return entry?.name === character.name
      ? { ...character, evidenceSources: entry.evidenceSources }
      : character;
  });
}

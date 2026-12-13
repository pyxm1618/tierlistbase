import type { Character } from "./characters";
import archivedEvidence from "./archive-evidence.json";
import englishPresentation from "./archive-presentation.en.json";

const evidenceById = new Map(archivedEvidence.map((entry) => [entry.id, entry]));
const englishById = new Map(englishPresentation.map((entry) => [entry.id, entry]));

/**
 * English presentation of the frozen 7.1 package, not a current rating or source verification.
 * The canonical reviewed package and materialized snapshot remain unchanged.
 */
export function presentArchivedCharacters(
  version: string,
  characters: readonly Character[],
): Character[] {
  if (version !== "7.1") return [...characters];
  return characters.map((character) => {
    const evidence = evidenceById.get(character.id);
    const english = englishById.get(character.id);
    if (
      !english ||
      english.name !== character.name ||
      english.tier !== character.tier ||
      english.primaryRole !== character.primaryRole ||
      evidence?.name !== character.name
    ) {
      return character;
    }
    return {
      ...character,
      whyThisTier: english.whyThisTier,
      strengths: english.strengths,
      limitations: english.limitations,
      bestUseContext: english.bestUseContext,
      evidenceSources: evidence.evidenceSources,
    };
  });
}

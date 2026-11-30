import type { StaticImageData } from "next/image";

/**
 * Identity / E.G.O / team artwork tables.
 *
 * These used to map every canonical name to a bundled WebP copy of a Project
 * Moon asset (306 identity, E.G.O and Sinner images plus 8 status icons), taken
 * from the community wiki.
 *
 * Project Moon's Fanwork Guidelines do not permit that use: "You can not use the
 * official image resources that are the work of ProjectMoon", with the only
 * allowances being personal collection and decorative use on personal social
 * accounts. A page that renders those images as its primary content and carries
 * advertising is outside both. The wiki's own fair-use note rests on the same
 * condition — "not used for commercial purposes".
 *
 * The tables therefore stay as the module's public shape but hold no entries, so
 * every slot falls through to its own letter tile (`AssetSlot`, `SinnerPortrait`)
 * instead of a blank placeholder. Keeping the shape means ranking, filtering and
 * detail behaviour is untouched; only the pixels changed.
 *
 * If Project Moon grants written permission later, restoring an entry here and
 * re-adding the file under `assets/` is the whole change — no call site moves.
 */

export const identityArtwork: Readonly<Record<string, StaticImageData>> = {};

export const teamArtwork: Readonly<Record<string, StaticImageData>> = {};

export const egoArtwork: Readonly<Record<string, StaticImageData>> = {};

export type ArtworkKind = "identity" | "ego";

/** Exact-name lookup; a miss returns undefined so the caller keeps its tile. */
export function artworkFor(kind: ArtworkKind, name: string): StaticImageData | undefined {
  const table = kind === "identity" ? identityArtwork : egoArtwork;
  return table[name];
}

/** Plain URL tables, kept for call sites that hand art to client components. */
export const identityArtworkSrc: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(identityArtwork).map(([name, art]) => [name, art.src]),
);

export const egoArtworkSrc: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(egoArtwork).map(([name, art]) => [name, art.src]),
);

export const teamArtworkSrc: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(teamArtwork).map(([id, art]) => [id, art.src]),
);

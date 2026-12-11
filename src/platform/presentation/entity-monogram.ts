/**
 * Deterministic letter tiles used where a third-party image cannot be used.
 *
 * Why this exists: several game pages used to render publisher artwork that the
 * publisher does not license for an advertising-funded site. Replacing those
 * images with an empty box or a "missing asset" cross would leave the page
 * looking broken, so every removed image becomes a small typographic tile
 * instead — an initial pair plus a stable colour derived from the entity name.
 *
 * Everything here is a pure function of the name, so the server and the client
 * always agree and nothing depends on `Math.random` or render order.
 */

const ARTICLE = new Set(["the", "a", "an", "of", "and"]);
const MAX_HUE = 360;

/** Letters + digits only, so `E.G.O`, `N-Corp` and `Yi-Sang` behave predictably. */
function tokens(value: string): readonly string[] {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter((token) => token.length > 0);
}

/**
 * One to `maxLength` upper-case glyphs for an entity name.
 *
 * Multi-word names take the first letter of each significant word
 * (`The Ring Pointillist Student` -> `RP`), single words take their leading
 * characters (`Abrasive` -> `AB`). Always returns at least one character.
 */
export function entityInitials(value: string, maxLength = 2): string {
  const limit = Math.max(1, Math.min(3, Math.trunc(maxLength)));
  const all = tokens(value);
  if (all.length === 0) return "?";

  const significant = all.filter((token) => !ARTICLE.has(token.toLowerCase()));
  const words = significant.length > 0 ? significant : all;

  if (words.length === 1) {
    return (words[0] ?? "?").slice(0, limit).toUpperCase();
  }

  return words
    .slice(0, limit)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

/** Stable 0–359 hue for an entity name. */
export function entityHue(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 100_003;
  }
  return hash % MAX_HUE;
}

/**
 * Inline style for a tile. Kept as a plain object so it can be spread into
 * `style` on either a server or a client component without a CSS dependency.
 */
export function entityMonogramStyle(value: string): {
  readonly background: string;
  readonly borderColor: string;
  readonly color: string;
} {
  const hue = entityHue(value);
  // Plain hsl keeps this working on every browser the site supports; every page
  // that uses these tiles has a dark surface, so the tile is dark by design.
  return {
    background: `hsl(${hue} 22% 16%)`,
    borderColor: `hsl(${hue} 26% 34%)`,
    color: `hsl(${hue} 45% 88%)`,
  };
}

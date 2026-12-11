import type { StaticImageData } from "next/image";

/**
 * Character avatar table.
 *
 * This file used to import 203 WebP crops of official NIKKE character
 * illustrations, rendered as the primary content of the Campaign, Boss and PvP
 * rankings.
 *
 * Shift Up's Secondary Creative Activities Guideline does not cover that use.
 * Section 2(1): "Commercial use of Secondary Creative Works is prohibited.
 * However, advertising or sponsorship revenue from the Secondary Creative Works
 * posted on content platforms such as YouTube and Twitch are allowed" — the
 * allowance is scoped to content platforms, not to a standalone site that
 * carries advertising. Section 1(4) adds that a straight copy of an official
 * illustration with no meaningful adaptation is not secondary creative work at
 * all, which is exactly what a cropped portrait is.
 *
 * The table therefore stays as the module's public shape but holds no entries.
 * `getCharacterAvatar` returns `undefined` and the render path falls back to the
 * name's own letter tile, so no ranking row becomes an empty box.
 *
 * Restoring an entry here (plus re-adding the file) is the whole rollback if
 * Shift Up grants permission.
 */

export const RENDERED_CHARACTER_AVATARS: Readonly<Record<string, StaticImageData>> = {};

export function getCharacterAvatar(name: string): StaticImageData | undefined {
  return RENDERED_CHARACTER_AVATARS[name];
}

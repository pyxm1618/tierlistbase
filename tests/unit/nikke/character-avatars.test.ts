import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import nikkeData from "../../../nikke-real-data.json";
import {
  RENDERED_CHARACTER_AVATARS,
  getCharacterAvatar,
} from "@/modules/nikke-tier-list/character-avatars";

const avatarsDir = fileURLToPath(
  new URL("../../../src/modules/nikke-tier-list/assets/avatars", import.meta.url),
);

/**
 * This suite used to require 203 bundled Shift Up portraits. The art was removed
 * because the Secondary Creative Activities Guideline permits advertising
 * revenue only on content platforms such as YouTube and Twitch, not on a
 * standalone advertising-funded site.
 *
 * The invariant is now: no publisher portrait ships, and every dataset character
 * still resolves to a deterministic tile label so no ranking row is blank.
 */
describe("NIKKE character portraits", () => {
  it("ships no bundled character artwork", () => {
    expect(existsSync(avatarsDir)).toBe(false);
    expect(Object.keys(RENDERED_CHARACTER_AVATARS)).toHaveLength(0);
  });

  it("returns undefined instead of throwing so the render path can fall back", () => {
    expect(getCharacterAvatar("Anis")).toBeUndefined();
    expect(getCharacterAvatar("NonExistentCharacter")).toBeUndefined();
  });

  it("keeps all 203 dataset characters renderable without art", () => {
    expect(nikkeData.characters).toHaveLength(203);
    for (const character of nikkeData.characters) {
      expect(character.name.trim(), `character: ${character.name}`).not.toBe("");
      expect(getCharacterAvatar(character.name)).toBeUndefined();
    }
  });
});

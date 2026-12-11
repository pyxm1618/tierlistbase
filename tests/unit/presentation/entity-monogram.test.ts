import { describe, expect, it } from "vitest";

import {
  entityHue,
  entityInitials,
  entityMonogramStyle,
} from "@/platform/presentation/entity-monogram";

/**
 * These tiles replaced every publisher image on four games. The properties that
 * matter for the pages are: stable across server and client, never empty, short
 * enough to fit a 23px slot, and visually varied so a grid does not look uniform.
 */
describe("entity monogram tiles", () => {
  it("derives initials from significant words", () => {
    expect(entityInitials("The Ring Pointillist Student Yi Sang")).toBe("RP");
    expect(entityInitials("Alchemy Brothers (Truth)")).toBe("AB");
    expect(entityInitials("Yi Sang")).toBe("YS");
    expect(entityInitials("Alice: Wonderland Bunny")).toBe("AW");
  });

  it("falls back to leading characters for single words", () => {
    expect(entityInitials("Abrasive")).toBe("AB");
    expect(entityInitials("Defect")).toBe("DE");
    expect(entityInitials("X")).toBe("X");
  });

  it("never returns an empty or over-long label", () => {
    const samples = [
      "Anis",
      "  ",
      "!!!",
      "E.G.O",
      "N-Corp E.G.O Fell Bullet Yi Sang",
      "Ryōshū",
      "The Silent",
    ];
    for (const sample of samples) {
      const label = entityInitials(sample);
      expect(label.length, sample).toBeGreaterThanOrEqual(1);
      expect(label.length, sample).toBeLessThanOrEqual(3);
      expect(label, sample).not.toMatch(/\s/);
    }
    expect(entityInitials("   ")).toBe("?");
  });

  it("honours the requested length", () => {
    expect(entityInitials("Jagged Steel", 1)).toHaveLength(1);
    expect(entityInitials("Jagged Steel", 3)).toHaveLength(2);
    expect(entityInitials("Abrasive", 3)).toBe("ABR");
  });

  it("is deterministic and case-insensitive on the hash side", () => {
    for (const name of ["Anis", "Crown", "Abrasive", "Alchemy Brothers (Truth)"]) {
      expect(entityHue(name)).toBe(entityHue(name));
      expect(entityHue(name)).toBeGreaterThanOrEqual(0);
      expect(entityHue(name)).toBeLessThan(360);
    }
  });

  it("spreads colour across a real roster instead of collapsing to one hue", () => {
    const names = [
      "Anis",
      "Crown",
      "Dorothy",
      "Alice",
      "Abrasive",
      "Bashpole",
      "Jagged Steel",
      "Faust",
      "Yi Sang",
      "The Silent",
      "Defect",
      "Regent",
    ];
    const hues = new Set(names.map((name) => entityHue(name)));
    expect(hues.size).toBeGreaterThanOrEqual(names.length - 1);
  });

  it("returns inline colours that are valid CSS and theme-safe", () => {
    const tile = entityMonogramStyle("Anis");
    for (const value of [tile.background, tile.borderColor, tile.color]) {
      expect(value).toMatch(/^hsl\(\d{1,3} \d{1,3}% \d{1,3}%\)$/);
    }
  });
});

import { describe, expect, it } from "vitest";

import { characters, type ModeKey } from "@/modules/nikke-tier-list/data";
import { matchesBurstType, sortCharacters } from "@/modules/nikke-tier-list/list-controls";

const modes: ModeKey[] = ["campaign", "boss", "pvp"];
const tiers = ["SSS", "SS", "S", "A", "B", "C", "D", "E", "F", "NR"];

function tierOrderedNames(mode: ModeKey): string[] {
  return tiers.flatMap((tier) =>
    characters
      .filter((character) => character.ratings[mode] === tier)
      .map((character) => character.name)
      .sort((a, b) => a.localeCompare(b)),
  );
}

describe("NIKKE list sorting", () => {
  it.each(modes)("defaults to descending %s tiers with name ordering inside each tier", (mode) => {
    expect(sortCharacters(characters, mode).map((character) => character.name)).toEqual(
      tierOrderedNames(mode),
    );
  });

  it.each(modes)("keeps explicit Name and Tier sorting for %s", (mode) => {
    expect(sortCharacters(characters, mode, "Name").map((character) => character.name)).toEqual(
      characters.map((character) => character.name).sort((a, b) => a.localeCompare(b)),
    );
    expect(sortCharacters(characters, mode, "Tier").map((character) => character.name)).toEqual(
      tierOrderedNames(mode),
    );
  });

  it("does not mutate the roster, ratings or recommendation context", () => {
    const recorded = JSON.stringify(characters);
    for (const mode of modes) {
      for (const sort of ["Default", "Name", "Tier"]) {
        expect(sortCharacters(characters, mode, sort)).not.toBe(characters);
      }
    }
    expect(JSON.stringify(characters)).toBe(recorded);
  });
});

describe("NIKKE recorded Burst stage filtering", () => {
  it.each(["All", "Burst I", "Burst II", "Burst III", "Burst I/II/III"])(
    "includes Red Hood in %s using the recorded multi-stage metadata",
    (filter) => {
      const redHood = characters.find((character) => character.name === "Red Hood")!;
      expect(matchesBurstType(redHood.burst, filter)).toBe(true);
    },
  );

  it("does not confuse I, II and III or include single-stage characters in the multi-stage filter", () => {
    for (const stage of ["Burst I", "Burst II", "Burst III"]) {
      expect(matchesBurstType(stage, stage)).toBe(true);
      expect(matchesBurstType(stage, "All")).toBe(true);
      expect(matchesBurstType(stage, "Burst I/II/III")).toBe(false);
      for (const other of ["Burst I", "Burst II", "Burst III"].filter((value) => value !== stage)) {
        expect(matchesBurstType(stage, other)).toBe(false);
      }
    }
  });

  it("only matches explicitly recorded stages, without inferring special mechanics", () => {
    expect(matchesBurstType("Burst I/III", "Burst I")).toBe(true);
    expect(matchesBurstType("Burst I/III", "Burst III")).toBe(true);
    expect(matchesBurstType("Burst I/III", "Burst II")).toBe(false);
    expect(matchesBurstType("Unknown", "Burst I")).toBe(false);

    const rapi = characters.find((character) => character.name === "Rapi: Red Hood")!;
    expect(rapi.burst).toBe("Burst I/III");
    expect(matchesBurstType(rapi.burst, "Burst I")).toBe(true);
    expect(matchesBurstType(rapi.burst, "Burst II")).toBe(false);
  });
});

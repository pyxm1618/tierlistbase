import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import manifest from "@/modules/limbus-tier-list/assets/asset-manifest.json";
import { egoArtwork, identityArtwork, teamArtwork } from "@/modules/limbus-tier-list/artwork";
import {
  bestEgoBySinner,
  bestIdentityBySinner,
  egoRows,
  identityRows,
  teamDetails,
  teamRows,
} from "@/modules/limbus-tier-list/data";

const moduleDir = fileURLToPath(new URL("../../../src/modules/limbus-tier-list/", import.meta.url));

/**
 * This suite used to prove that all 306 Project Moon images were bundled and
 * resolvable. That is no longer the invariant: the art was removed because
 * Project Moon's Fanwork Guidelines do not license it for an advertising-funded
 * site.
 *
 * The suite now proves the opposite, which is what protects the release:
 * - no artwork entry resolves to a bundled publisher image,
 * - no image files remain under `assets/`,
 * - every entity still resolves to a readable tile label, so no row renders an
 *   empty slot,
 * - the ranking data itself is untouched.
 */
describe("Limbus artwork maps", () => {
  it("ships no bundled publisher artwork", () => {
    expect(Object.keys(identityArtwork)).toHaveLength(0);
    expect(Object.keys(egoArtwork)).toHaveLength(0);
    expect(Object.keys(teamArtwork)).toHaveLength(0);
  });

  it("keeps no identity, E.G.O, Sinner or team image files in the module", () => {
    for (const folder of ["identities", "ego", "sinners", "teams"]) {
      expect(existsSync(`${moduleDir}assets/${folder}`), folder).toBe(false);
    }
    for (const file of ["hero.webp", "team-banner.webp"]) {
      expect(existsSync(`${moduleDir}assets/${file}`), file).toBe(false);
    }
  });

  it("still resolves every ranked entity to a non-empty tile label", () => {
    expect(identityRows).toHaveLength(190);
    expect(egoRows).toHaveLength(116);

    for (const row of identityRows) {
      expect(row.identity.trim(), `identity: ${row.identity}`).not.toBe("");
      expect(identityArtwork[row.identity]).toBeUndefined();
    }
    for (const row of egoRows) {
      expect(row.ego.trim(), `ego: ${row.ego}`).not.toBe("");
      expect(egoArtwork[row.ego]).toBeUndefined();
    }
  });

  it("keeps the 36 + 36 best-pick labels intact even without artwork", () => {
    for (const pick of bestIdentityBySinner) {
      for (const name of [pick.bestOverall, pick.bestGeneralist, pick.bestForTeam]) {
        expect(name.trim(), `best identity: ${name}`).not.toBe("");
      }
    }
    for (const pick of bestEgoBySinner) {
      for (const name of [pick.bestOverall, pick.bestGeneralist, pick.bestForTeam]) {
        expect(name.trim(), `best ego: ${name}`).not.toBe("");
      }
    }
  });

  it("keeps all 12 teams and their detail rosters resolvable by id", () => {
    expect(teamRows).toHaveLength(12);
    expect(teamDetails).toHaveLength(12);

    for (const row of teamRows) {
      expect(row.id.trim(), `team id: ${row.id}`).not.toBe("");
      expect(row.team.trim(), `team name: ${row.team}`).not.toBe("");
      expect(teamArtwork[row.id]).toBeUndefined();
    }
    for (const team of teamDetails) {
      for (const name of [...team.coreMembers, ...team.recommendedTeam, ...team.substitutes]) {
        expect(name.trim(), `team identity in ${team.team}: ${name}`).not.toBe("");
      }
      for (const name of team.keyEgo) {
        expect(name.trim(), `team key ego in ${team.team}: ${name}`).not.toBe("");
      }
    }
  });

  it("keeps the reviewed identity and E.G.O counts from the source manifest", () => {
    expect(manifest.counts.identities).toBe(190);
    expect(manifest.counts.ego).toBe(116);
    expect(manifest.source.rightsNote).toMatch(/property of Project Moon/i);
  });

  it("keeps the artwork mapping out of client bundles", () => {
    const clientModules = readdirSync(moduleDir)
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => ({ file, source: readFileSync(moduleDir + file, "utf8") }))
      .filter(({ source }) => source.startsWith('"use client"'));

    // Confirm the scan really reached the client boundary instead of matching nothing.
    expect(clientModules.map(({ file }) => file)).toContain("identity-ranking.tsx");
    for (const { file, source } of clientModules) {
      expect(source, file).not.toMatch(/from "\.\/artwork"/);
    }
  });
});

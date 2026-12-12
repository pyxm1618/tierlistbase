import { describe, expect, it } from "vitest";

import { compareSdkCatalog, parseSdkCatalog } from "@/modules/nikke-tier-list/catalog-audit";
import { characters } from "@/modules/nikke-tier-list/data";

const sample = [
  "const characters = [",
  '    { id: 1, character_id: "test_01", name: "Rapi", rarity: "SR", burst: "II", element: "Fire", manufacturer: "Elysion", class: "Attacker", weapon: "Assault Rifle", treasure: "no", canChangeBurstStageThreeToOne: "no", cooldown: { "II": 40 }, dateAdded: "2022-04-11" },',
  "];",
].join("\n");

describe("NIKKE read-only source reconciliation", () => {
  it("reports source-only and local-only entities instead of changing the catalog", () => {
    const rows = parseSdkCatalog(sample);
    const existing = compareSdkCatalog(rows, characters);
    expect(existing.records[0]?.status).not.toBe("source-only");
    expect(existing.catalogOnly).toHaveLength(characters.length - 1);
    const missing = compareSdkCatalog(rows, []);
    expect(missing.records[0]?.status).toBe("source-only");
  });

  it("reports field conflicts and rejects malformed source rows", () => {
    const changed = parseSdkCatalog(sample.replace('element: "Fire"', 'element: "Wind"'));
    const result = compareSdkCatalog(changed, characters);
    expect(result.records[0]?.status).toBe("review");
    expect(() => parseSdkCatalog("unexpected")).toThrow();
    expect(() => parseSdkCatalog(sample.replace('rarity: "SR"', ""))).toThrow();
    expect(() => parseSdkCatalog(sample.replace('name: "Rapi"', 'name: ""'))).toThrow();
  });
});

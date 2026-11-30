import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();

describe("P1 image performance contracts", () => {
  it("ships no Limbus Identity or E.G.O derivative images at all", () => {
    // The 306 reviewed derivatives were removed with the rest of the Project Moon
    // artwork; the manifest stays as the evidence record of what used to ship.
    const assetRoot = path.join(root, "src/modules/limbus-tier-list/assets");
    const manifest = JSON.parse(
      readFileSync(path.join(assetRoot, "asset-manifest.json"), "utf8"),
    ) as {
      counts: { identities: number; ego: number; total: number };
      source: { rightsNote: string };
    };

    expect(manifest.counts).toEqual({ identities: 190, ego: 116, total: 306 });
    expect(manifest.source.rightsNote).toMatch(/property of Project Moon/i);

    for (const category of ["identities", "ego"] as const) {
      expect(existsSync(path.join(assetRoot, category)), category).toBe(false);
    }
  });

  it("optimizes Dragon portraits and detail while preserving direct Hero and tiny icons", () => {
    const source = readFileSync(
      path.join(root, "src/modules/dragon-traveler-tier-list/dragon-traveler-tier-list.tsx"),
      "utf8",
    );

    const portraitBlock = source.slice(
      source.indexOf("function Portrait"),
      source.indexOf("function CharacterDetail"),
    );
    expect(portraitBlock).toContain("width={size}");
    expect(portraitBlock).toContain("height={size}");
    expect(portraitBlock).not.toContain("unoptimized");

    const detailImage = source.match(
      /<Image[\s\S]*?className=\{styles\.detailPortrait\}[\s\S]*?\/>/,
    )?.[0];
    expect(detailImage).toBeDefined();
    expect(detailImage).toContain(
      'sizes="(max-width: 600px) 100vw, (max-width: 850px) 240px, 422px"',
    );
    expect(detailImage).not.toContain("unoptimized");

    const heroImage = source.match(/<Image[\s\S]*?className=\{styles\.heroArt\}[\s\S]*?\/>/)?.[0];
    expect(heroImage).toBeDefined();
    expect(heroImage).toContain("priority");
    expect(heroImage).toContain("unoptimized");

    const tinyDirect = source.match(/width=\{14\}[\s\S]{0,180}?unoptimized/g) ?? [];
    expect(tinyDirect).toHaveLength(2);
  });

  it("loads Slay the Spire 2 without any remote game art", () => {
    const source = readFileSync(
      path.join(root, "src/modules/slay-the-spire-2-tier-list/slay-the-spire-2-tier-list.tsx"),
      "utf8",
    );
    const data = readFileSync(
      path.join(root, "src/modules/slay-the-spire-2-tier-list/data.generated.json"),
      "utf8",
    );
    const nextConfig = readFileSync(path.join(root, "next.config.ts"), "utf8");
    const csp = readFileSync(
      path.join(root, "src/platform/security/content-security-policy.ts"),
      "utf8",
    );

    // No mirror host may appear in page code, data, the image allowlist or the CSP.
    expect(source).not.toContain("spire-codex.com");
    expect(nextConfig).not.toContain("spire-codex.com");
    expect(csp).not.toContain("spire-codex.com");
    expect(data).not.toContain("spire-codex.com/static/images");

    // The only shipped Slay artwork is the site's own vector hero.
    expect(source).toContain(
      '<img className={styles.heroArt} src="/images/slay-the-spire-2/hero-spire.svg" alt="" />',
    );
    expect(source).toContain("function EntityTile(");
  });
});

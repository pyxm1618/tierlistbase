import { expect, test } from "@playwright/test";

/**
 * Regression cover for the AdSense remediation:
 * - the homepage decision notes must exist in the first server response,
 * - the reciprocal directory badges must keep their provider-specified link attributes,
 * - the archived ZZZ banner copy must never read as live again,
 * - non-content pages must keep the consent script but opt out of Auto Ads.
 */

const HOMEPAGE_NOTES = [
  {
    headline: "Fund the evolution your team can actually trigger",
    href: "/anime-expeditions/tier-list",
    version: "Update 5 · Hallows Eve",
  },
  {
    headline: "Take the uncontested tank, not the ban magnet",
    href: "/wild-rift/tier-list",
    version: "Patch 7.3e",
  },
];

test("homepage decision notes are present without JavaScript", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const html = await response.text();

  expect(html).toContain('id="decision-notes"');
  expect(html).toContain("What to actually do this week");

  for (const note of HOMEPAGE_NOTES) {
    expect(html, note.headline).toContain(note.headline);
    expect(html, note.version).toContain(note.version);
    expect(html, note.href).toContain(`href="${note.href}"`);
  }

  // The copy must carry its own capture date rather than implying live data.
  expect(html).toContain("data captured");
  expect(html).toContain("reviewed");
  expect(html).toContain("Limits");
});

for (const width of [390, 1440]) {
  test(`homepage decision notes stay readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const section = page.locator("#decision-notes");
    await expect(section).toBeVisible();
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "What to actually do this week",
    );

    const cards = section.locator("article.tlb-decision");
    await expect(cards).toHaveCount(2);

    for (const note of HOMEPAGE_NOTES) {
      const card = section.locator("article", { hasText: note.headline });
      await expect(card).toBeVisible();
      const link = card.getByRole("link");
      await expect(link).toHaveAttribute("href", note.href);
      const box = await card.boundingBox();
      expect(box?.width ?? 0).toBeGreaterThan(0);
      expect(box?.width ?? 0).toBeLessThanOrEqual(width);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test("reciprocal directory badges keep provider-specified link attributes", async ({ page }) => {
  await page.goto("/");
  const rail = page.locator(".tlb-badge-marquee-viewport");
  await expect(rail).toHaveCount(1);

  const anchors = rail.locator('a[href^="http"]');
  const count = await anchors.count();
  expect(count).toBeGreaterThanOrEqual(9);

  const providerAttributes = new Map([
    ["https://sumodir.com", { rel: "dofollow", target: "_blank" }],
    ["https://tooldirs.com", { rel: null, target: "_blank" }],
    ["https://hicyou.com", { rel: null, target: null }],
    ["https://smollaunch.com", { rel: "noopener", target: "_blank" }],
  ]);

  const seen = new Set<string>();
  for (const anchor of await anchors.all()) {
    const href = await anchor.getAttribute("href");
    if (!href || seen.has(href)) continue;
    seen.add(href);

    const provider = providerAttributes.get(href);
    if (provider) {
      expect(await anchor.getAttribute("rel"), href).toBe(provider.rel);
      expect(await anchor.getAttribute("target"), href).toBe(provider.target);
      continue;
    }

    const rel = (await anchor.getAttribute("rel")) ?? "";
    expect(rel, href).not.toContain("nofollow");
    expect(rel.split(/\s+/), href).toContain("noopener");
    expect(rel.split(/\s+/), href).toContain("noreferrer");
    expect(await anchor.getAttribute("target"), href).toBe("_blank");
  }

  const smolLaunch = rail.locator(
    '.tlb-badge-marquee-group:not([aria-hidden]) a[href="https://smollaunch.com"]',
  );
  await expect(smolLaunch).toHaveCount(1);
  await expect(
    smolLaunch.getByRole("img", { name: "Tier List Base — Featured on Smol Launch" }),
  ).toHaveAttribute("src", "https://smollaunch.com/badges/featured-dark.svg");
  expect(seen.size).toBeGreaterThanOrEqual(17);
  for (const href of providerAttributes.keys()) expect(seen.has(href), href).toBe(true);
});

test("archived ZZZ banner copy never reads as live", async ({ page, request }) => {
  const response = await request.get("/zenless-zone-zero/tier-list");
  expect(response.status()).toBe(200);
  const html = await response.text();

  for (const stale of ["Current Banner", "Current Pull Advice", "View All Patches"]) {
    expect(html, stale).not.toContain(stale);
  }
  expect(html).toContain("ended 2026-11-11 11:59");
  expect(html).toContain("Announced for Phase II");

  await page.goto("/zenless-zone-zero/tier-list");
  await expect(page.getByRole("region", { name: "Version 3.3 Banner Snapshot" })).toBeVisible();
  // No rendered banner chip may still advertise an open or upcoming banner.
  await expect(page.getByText("Current Banner", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Upcoming", { exact: true })).toHaveCount(0);
});

test("NIKKE still discloses its pre-anniversary snapshot", async ({ request }) => {
  const html = await (await request.get("/nikke/tier-list")).text();
  expect(html).toContain("v122.8");
  expect(html).toContain("anniversary");
});

test("legal pages keep the consent script and never load analytics", async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (url.includes("googletagmanager.com") || url.includes("clarity.ms")) {
      analyticsRequests.push(url);
    }
  });

  await page.route("**/pagead2.googlesyndication.com/pagead/js/adsbygoogle.js*", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "// stub" }),
  );

  await page.goto("/privacy");
  await expect(
    page.locator('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'),
  ).toHaveCount(1);

  await page.waitForTimeout(500);
  expect(analyticsRequests).toEqual([]);
});

test("unknown paths still return a real 404", async ({ request }) => {
  const response = await request.get("/this-route-does-not-exist-adsense-probe");
  expect(response.status()).toBe(404);
});

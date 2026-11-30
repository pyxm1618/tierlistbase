import { expect, test, type Page } from "@playwright/test";

/**
 * P1 asset audit.
 *
 * This suite used to measure image transfer budgets, `_next/image` optimisation of
 * 306 Limbus portraits, and remote-art loading for Slay the Spire 2. Those
 * subjects no longer exist: the publisher artwork was removed because none of the
 * four publishers licenses it for an advertising-funded site, and every removed
 * image became a local letter tile.
 *
 * What still matters — and what this suite now guards — is that the replacement
 * did not regress the page: no third-party image requests, no broken images, no
 * horizontal overflow, no layout shift above budget, and a readable label in
 * every tile slot.
 */

const viewports = [390, 768, 1440, 1920] as const;
const clsBudget = 0.1;

const routes = [
  { label: "Limbus", path: "/limbus-company/tier-list", minimumTiles: 300 },
  { label: "Nikke", path: "/nikke/tier-list", minimumTiles: 20 },
  { label: "Dragon", path: "/dragon-traveler/tier-list", minimumTiles: 0 },
  { label: "Slay", path: "/slay-the-spire-2/tier-list", minimumTiles: 20 },
  { label: "PBZ", path: "/phantom-blade-zero/tier-list", minimumTiles: 20 },
] as const;

test.use({ deviceScaleFactor: 2 });

/**
 * Hosts that may legitimately receive an image-typed request from this page and
 * are not artwork: the ad/consent stack fires 1x1 telemetry pixels as `image`
 * resources, and the footer badge rail loads small SVGs from directory sites.
 * Everything else has to be same-origin — which is the actual assertion: no
 * publisher, wiki or asset-mirror image may load on these pages.
 */
const NON_ART_IMAGE_HOSTS = [
  /(^|\.)googlesyndication\.com$/,
  /(^|\.)adtrafficquality\.google$/,
  /(^|\.)doubleclick\.net$/,
  /(^|\.)google\.com$/,
  /(^|\.)google-analytics\.com$/,
  /(^|\.)clarity\.ms$/,
  /(^|\.)startupfa\.me$/,
  /(^|\.)betterlaunch\.co$/,
  /(^|\.)shipstry\.com$/,
  /(^|\.)startupbase\.io$/,
  /(^|\.)findly\.tools$/,
  /(^|\.)firstlook\.tools$/,
  /(^|\.)twelve\.tools$/,
  /(^|\.)codehype\.ai$/,
  /(^|\.)bestsky\.tools$/,
];

function isSameOriginImage(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost") return true;
    return /(^|\.)tierlistbase\.com$/.test(parsed.hostname);
  } catch {
    return true;
  }
}

function isThirdPartyArtwork(url: string): boolean {
  if (isSameOriginImage(url)) return false;
  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return false;
  }
  return !NON_ART_IMAGE_HOSTS.some((pattern) => pattern.test(hostname));
}

async function autoScroll(page: Page) {
  await page.evaluate(async () => {
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.max(innerHeight - 140, 360);
    let y = 0;
    while (y < document.body.scrollHeight) {
      scrollTo(0, y);
      await sleep(35);
      y += step;
    }
    scrollTo(0, document.body.scrollHeight);
    await sleep(160);
    scrollTo(0, 0);
    await sleep(160);
  });
  await page.waitForTimeout(400);
}

for (const route of routes) {
  test(`${route.label} renders without third-party art and without layout regression`, async ({
    page,
  }) => {
    test.setTimeout(300_000);

    await page.addInitScript(() => {
      const state = window as Window & { __p1Cls?: number };
      state.__p1Cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { hadRecentInput?: boolean; value?: number };
          if (!shift.hadRecentInput) state.__p1Cls = (state.__p1Cls ?? 0) + (shift.value ?? 0);
        }
      }).observe({ type: "layout-shift", buffered: true });
    });

    for (const width of viewports) {
      await page.setViewportSize({ width, height: 900 });

      const imageRequests: string[] = [];
      const failedImages: string[] = [];
      const onRequest = (request: import("@playwright/test").Request) => {
        if (request.resourceType() === "image") imageRequests.push(request.url());
      };
      const onResponse = (response: import("@playwright/test").Response) => {
        if (response.request().resourceType() !== "image") return;
        if (response.status() >= 400) failedImages.push(`${response.status()} ${response.url()}`);
      };
      page.on("request", onRequest);
      page.on("response", onResponse);

      const response = await page.goto(route.path, { waitUntil: "load" });
      expect(response?.status()).toBe(200);
      await page.waitForLoadState("networkidle");
      await autoScroll(page);

      // 1. No image may come from a publisher, a wiki or a mirror.
      const remoteImages = imageRequests.filter(isThirdPartyArtwork);
      expect(remoteImages, route.path).toEqual([]);

      // 2. Every tile that exists must carry a short, readable label.
      const tiles = page.locator("[data-entity-tile]");
      const tileCount = await tiles.count();
      expect(tileCount, `${route.path} tiles`).toBeGreaterThanOrEqual(route.minimumTiles);

      const labels = await tiles.evaluateAll((nodes) =>
        nodes.map((node) => (node.textContent ?? "").trim()),
      );
      for (const label of labels) {
        expect(label.length, `${route.path} tile label`).toBeGreaterThanOrEqual(1);
        expect(label.length, `${route.path} tile label`).toBeLessThanOrEqual(3);
      }

      // 3. Nothing may be a broken image.
      const broken = await page.evaluate(
        () =>
          [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
      );
      expect(broken, `${route.path} broken images`).toBe(0);
      expect(failedImages, route.path).toEqual([]);

      // 4. No horizontal overflow and no layout shift above budget.
      const horizontalOverflow = await page.evaluate(() =>
        Math.max(0, document.documentElement.scrollWidth - innerWidth),
      );
      expect(horizontalOverflow, `${route.path} @${width}px`).toBe(0);

      const cls = await page.evaluate(() => (window as Window & { __p1Cls?: number }).__p1Cls ?? 0);
      expect(cls, `${route.path} CLS @${width}px`).toBeLessThanOrEqual(clsBudget);

      console.log(
        `P1_ASSET_AUDIT ${JSON.stringify({
          route: route.path,
          width,
          tiles: tileCount,
          imageRequests: imageRequests.length,
          remoteImages: remoteImages.length,
          cls,
          horizontalOverflow,
        })}`,
      );

      page.off("request", onRequest);
      page.off("response", onResponse);
    }
  });
}

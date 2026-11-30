import { expect, test } from "@playwright/test";

/**
 * P0 asset audit for ZZZ and NIKKE.
 *
 * The NIKKE half of this suite used to require 203 decoded character portraits,
 * `_next/image` responses for every avatar, and a 132px "feature" avatar with a
 * `.webp` source. Those portraits were removed because Shift Up does not license
 * official art for an advertising-funded site, so the page now renders letter
 * tiles and makes almost no image requests.
 *
 * The audit keeps what still has meaning — no broken images, no oversized direct
 * assets, no console errors, no overflow, readable tiles at every viewport — and
 * drops the assertions that only described the removed artwork.
 */

const routes = [
  { label: "ZZZ", path: "/zenless-zone-zero/tier-list", minimumTiles: 0 },
  { label: "NIKKE", path: "/nikke/tier-list", minimumTiles: 200 },
] as const;
const viewports = [390, 768, 1440, 1920] as const;

for (const route of routes) {
  for (const width of viewports) {
    test(`${route.label} P0 asset audit at ${width}px`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize({ width, height: 900 });

      const imageResponses: Array<{ url: string; status: number; bytes: number }> = [];
      const imageConsoleErrors: string[] = [];

      page.on("response", (response) => {
        if (response.request().resourceType() !== "image") return;
        imageResponses.push({
          url: response.url(),
          status: response.status(),
          bytes: Number(response.headers()["content-length"] ?? 0),
        });
      });
      page.on("console", (message) => {
        if (message.type() !== "error") return;
        if (/(image|img|_next\/image|\.png|\.webp)/i.test(message.text())) {
          imageConsoleErrors.push(message.text());
        }
      });

      const response = await page.goto(route.path, { waitUntil: "load" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("main")).toBeVisible();
      expect(await page.evaluate(() => document.readyState)).toBe("complete");

      await page.evaluate(async () => {
        const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
        for (let y = 0; y < document.body.scrollHeight; y += Math.max(innerHeight - 120, 300)) {
          scrollTo(0, y);
          await sleep(40);
        }
        scrollTo(0, 0);
        await sleep(200);
      });

      // 1. No image anywhere on the page may be broken.
      const imageHealth = await page.locator("img").evaluateAll((images) => ({
        total: images.length,
        broken: images.filter((image) => {
          const img = image as HTMLImageElement;
          return img.complete && img.naturalWidth === 0;
        }).length,
      }));
      expect(imageHealth.broken).toBe(0);
      expect(imageConsoleErrors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );

      // 2. Whatever images do load must be healthy.
      expect(imageResponses.filter((item) => item.status >= 400)).toEqual([]);
      const hugeDirectAssets = imageResponses.filter(
        (item) => !item.url.includes("/_next/image") && item.bytes > 600 * 1024,
      );
      expect(hugeDirectAssets).toEqual([]);

      // 3. The tile surface replaced the removed portraits and stays readable.
      const tiles = page.locator("[data-entity-tile]");
      const tileCount = await tiles.count();
      expect(tileCount).toBeGreaterThanOrEqual(route.minimumTiles);
      const labels = await tiles.evaluateAll((nodes) =>
        nodes.map((node) => (node.textContent ?? "").trim()),
      );
      for (const label of labels) {
        expect(label.length).toBeGreaterThanOrEqual(1);
        expect(label.length).toBeLessThanOrEqual(3);
      }
    });
  }
}

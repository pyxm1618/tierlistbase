import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator } from "@playwright/test";

const route = "/slay-the-spire-2/tier-list";

/**
 * The page used to load extracted game art from a third-party mirror. Every card,
 * relic, character and potion now renders an initials tile, so the checks assert
 * tiles instead of decoded images.
 */
async function expectTile(tile: Locator) {
  await tile.scrollIntoViewIfNeeded();
  await expect(tile).toHaveCount(1);
  await expect
    .poll(() =>
      tile.evaluate((element) => {
        const text = (element.textContent ?? "").trim();
        return text.length >= 1 && text.length <= 3;
      }),
    )
    .toBe(true);
}

async function expectTileSample(tiles: Locator, count: number) {
  await expect(tiles).toHaveCount(count);
  for (let index = 0; index < count; index += 1) await expectTile(tiles.nth(index));
}

test("Slay the Spire 2 uses the shared shell, real snapshot and complete ranking systems", async ({
  page,
}) => {
  const response = await page.goto(route);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Slay the Spire 2 Tier List");
  await expect(page.locator('header nav[aria-label="Primary navigation"]')).toHaveCount(1);
  await expect(page.locator('footer nav[aria-label="Footer navigation"]')).toHaveCount(1);
  await expect(page.locator('main nav[aria-label="Primary navigation"]')).toHaveCount(0);
  await expect(page.locator("main footer")).toHaveCount(0);
  await expect(page.locator("main")).toContainText("v0.107.1");
  await expect(page.locator("main")).toContainText("v0.111.0");
  await expect(page.locator("main")).toContainText("Tier does not mean automatic pick");
  await expect(page.locator('div[aria-label="Ranking snapshot"]')).toContainText("Nov 6, 2026");

  const csp = response?.headers()["content-security-policy"] ?? "";
  const imageDirective = csp.match(/(?:^|; )img-src ([^;]+)/)?.[1] ?? "";
  expect(imageDirective.split(/\s+/)).not.toContain("https://spire-codex.com");
  expect(imageDirective.split(/\s+/)).not.toContain("https://cdn.spire-codex.com");

  const tabs = page.getByRole("tablist", { name: "Slay the Spire 2 ranking systems" });
  for (const name of ["Cards", "Relics", "Characters", "Potions"])
    await expect(tabs.getByRole("tab", { name: new RegExp(`^${name}`) })).toBeVisible();

  const cardsTab = tabs.getByRole("tab", { name: /^Cards/ });
  const relicsTab = tabs.getByRole("tab", { name: /^Relics/ });
  await cardsTab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(relicsTab).toBeFocused();
  await expect(relicsTab).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(cardsTab).toBeFocused();
  await expect(cardsTab).toHaveAttribute("aria-selected", "true");

  const structuredData = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(structuredData.length).toBeGreaterThanOrEqual(2);
  for (const value of structuredData) expect(() => JSON.parse(value)).not.toThrow();
  await expect(page.locator('[data-ia-section="faq"] details')).toHaveCount(6);
});

test("card pool tabs, search, filters, sort and selection stay synchronized", async ({ page }) => {
  await page.goto(route);

  const poolTabs = page.getByRole("tablist", { name: "Slay the Spire 2 card pools" });
  await expect(poolTabs.getByRole("tab", { name: /^Ironclad/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("searchbox", { name: "Search cards" }).fill("Offering");
  const offering = page.locator('[data-card-id="offering"]');
  await expect(offering).toHaveCount(1);
  await offering.focus();
  await page.keyboard.press("Enter");
  const detail = page.getByRole("complementary", { name: "Card Detail" });
  await expect(detail).toContainText("Offering");
  await expect(detail).toContainText("Lose 6 HP");
  await expect(detail).toContainText("Gain 2 Energy");
  await expect(detail).not.toContainText("[energy:");
  await expect(detail).not.toContainText("[/gold]");
  await expect(detail).not.toContainText("28.4%");

  await page.getByRole("searchbox", { name: "Search cards" }).fill("");

  const typeFilter = page.getByRole("combobox", { name: "Type" });
  await typeFilter.selectOption("Power");
  await expect(page.locator('[data-card-id="corruption"]')).toBeVisible();
  await expect(page.locator('[data-card-id="offering"]')).toHaveCount(0);
  await typeFilter.selectOption("All");

  const rarityFilter = page.getByRole("combobox", { name: "Rarity" });
  await rarityFilter.selectOption("Rare");
  await expect(page.locator('[data-card-id="offering"]')).toBeVisible();
  await expect(page.locator('[data-card-id="pommel_strike"]')).toHaveCount(0);
  await rarityFilter.selectOption("All");

  await page.getByRole("combobox", { name: "Sort" }).selectOption("name");

  const nameGrid = page.locator("[data-name-sort-grid]");
  await expect(nameGrid).toBeVisible();
  await expect(page.locator("[data-tier-row]")).toHaveCount(0);
  const names = await nameGrid.locator("[data-card-id] [data-card-name]").allTextContents();
  expect(names.length).toBeGreaterThan(10);
  for (let index = 1; index < names.length; index += 1)
    expect(names[index - 1]!.localeCompare(names[index]!, "en-US")).toBeLessThanOrEqual(0);
  await expect(nameGrid.locator("[data-card-tier]").first()).toContainText("tier");

  await page.getByRole("combobox", { name: "Sort" }).selectOption("tier");
  await expect(nameGrid).toHaveCount(0);
  await expect(page.locator('[data-tier-row="S"]')).toBeVisible();

  await poolTabs.getByRole("tab", { name: /^Colorless/ }).click();
  await expect(page.locator('[data-tier-row="Needs Review"]')).toBeVisible();
  await expect(page.locator('[data-card-id="alchemize"]')).toHaveAttribute(
    "data-tier",
    "Needs Review",
  );

  await poolTabs.getByRole("tab", { name: /^Ironclad/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(poolTabs.getByRole("tab", { name: /^Silent/ })).toBeFocused();
  await expect(poolTabs.getByRole("tab", { name: /^Silent/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("renders local entity tiles and no remote game art", async ({ page }) => {
  // Only artwork counts here. The ad/consent stack fires 1x1 telemetry pixels as
  // image requests, which are not page art.
  const NON_ART_HOSTS =
    /(^|\.)(googlesyndication\.com|adtrafficquality\.google|doubleclick\.net|google\.com|google-analytics\.com|clarity\.ms)$/;
  const remoteImages: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() !== "image") return;
    const url = request.url();
    if (!/^https?:\/\//.test(url)) return;
    let hostname: string;
    try {
      hostname = new URL(url).hostname;
    } catch {
      return;
    }
    if (hostname === "127.0.0.1" || hostname === "localhost") return;
    if (/(^|\.)tierlistbase\.com$/.test(hostname)) return;
    if (NON_ART_HOSTS.test(hostname)) return;
    remoteImages.push(url);
  });

  await page.goto(route);

  for (let index = 0; index < 5; index += 1)
    await expectTile(page.locator("[data-card-id] [data-entity-tile]").nth(index));
  await expectTile(page.locator("[data-card-detail] [data-entity-tile]"));

  const tabs = page.getByRole("tablist", { name: "Slay the Spire 2 ranking systems" });
  await tabs.getByRole("tab", { name: /^Relics/ }).click();
  for (let index = 0; index < 5; index += 1)
    await expectTile(page.locator("[data-relic-tier] [data-entity-tile]").nth(index));

  await tabs.getByRole("tab", { name: /^Characters/ }).click();
  await expectTileSample(page.locator("[data-character-id] [data-entity-tile]"), 5);

  await tabs.getByRole("tab", { name: /^Potions/ }).click();
  for (let index = 0; index < 5; index += 1)
    await expectTile(page.locator("[data-potion-tier] [data-entity-tile]").nth(index));

  expect(remoteImages).toEqual([]);
});

test("secondary ranking systems use source-native labels and readable game text", async ({
  page,
}) => {
  await page.goto(route);
  const tabs = page.getByRole("tablist", { name: "Slay the Spire 2 ranking systems" });

  await tabs.getByRole("tab", { name: /^Relics/ }).click();
  await expect(page.locator('[data-relic-tier="S"]')).toContainText("Lantern");
  await expect(page.locator('[data-relic-tier="G"]')).toContainText("Burning Blood");
  await expect(page.locator('[data-relic-tier="Needs Review"]')).toContainText("Big Mushroom");
  const lantern = page.locator('[data-relic-tier="S"] article').filter({ hasText: "Lantern" });
  await expect(lantern).toContainText("1 Energy");
  await expect(page.locator("main")).not.toContainText("[gold]");
  await expect(page.locator("main")).not.toContainText("[energy:");

  await tabs.getByRole("tab", { name: /^Characters/ }).click();
  await expect(page.locator('[data-character-id="silent"]')).toContainText("The Silent");
  await expect(page.locator('[data-character-id="defect"]')).toContainText("Last");

  await tabs.getByRole("tab", { name: /^Potions/ }).click();
  await expect(page.locator('[data-potion-tier="S"]')).toContainText("Vulnerable Potion");
  await expect(page.locator('[data-potion-tier="F"]')).toContainText("Glowwater Potion");
  const energyPotion = page
    .locator('[data-potion-tier="A"] article')
    .filter({ hasText: "Energy Potion" });
  await expect(energyPotion).toContainText("Gain 2 Energy");
  await expect(page.locator("main")).not.toContainText("[/gold]");
  await expect(page.locator("main")).not.toContainText("[star:");
});

for (const width of [390, 768, 1024, 1440, 1920]) {
  test(`Slay the Spire 2 remains within the viewport at ${width}px and has no serious accessibility violations`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const axe = await new AxeBuilder({ page }).analyze();
    expect(
      axe.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      ),
    ).toEqual([]);
  });
}

test("visible copy covers the single Slay the Spire 2 tier-list keyword family without fake statistics", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(route);
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const phrase of [
    "slay the spire 2 tier list",
    "slay the spire 2 card tier list",
    "slay the spire 2 relic tier list",
    "slay the spire 2 character tier list",
  ])
    expect(text).toContain(phrase);

  // Round 3C: the plural card variant is a rejected duplicate of the approved card secondary and
  // must never reach browser-visible copy.
  expect(text).not.toContain("slay the spire 2 cards tier list");
  expect(text).not.toContain("cards tier list");
  expect(text).not.toContain("contextual analysis");
  expect(text).not.toContain("28.4% pick rate");
  expect(text).not.toContain("24,831 runs");
});

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { seedWowPresentationFixtures } from "./wow-fixtures";

// Keep the Beta Dungeon/30 board isolated from the new live leveling guide.
// Preserve SSR, context isolation, unknown states, responsive and full drawer accessibility coverage.
test.beforeAll(seedWowPresentationFixtures);
test("SSR contains default dungeon ranking and modules in order without foreign data", async ({
  request,
  page,
}) => {
  const response = await request.get("/wow-forever/tier-list");
  expect(response.status()).toBe(200);
  const html = await response.text();
  for (const text of [
    "WoW Tier List",
    "Arms Warrior",
    "Quick Insights",
    "What Changed",
    "Sources &amp; Evidence",
    "Methodology &amp; FAQ",
  ])
    expect(html).toContain(text);
  for (const text of [
    "FOREIGN SOURCE",
    "FOREIGN CHANGE",
    "FOREIGN EVIDENCE",
    "Community Data",
    "sources agree",
  ])
    expect(html).not.toContain(text);
  const order = [
    "wow-board-heading",
    "wow-insights-heading",
    "wow-changes-heading",
    "wow-sources-heading",
    "wow-methodology-heading",
  ].map((id) => html.indexOf(`id="${id}"`));
  expect(order.every((value, index) => index === 0 || value > order[index - 1]!)).toBe(true);
  await page.goto("/wow-forever/tier-list");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Arms Warrior, DPS, S tier/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Frost Mage, DPS, Pending tier/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Agree|Disagree|Vote/ })).toHaveCount(0);
});
test("live Level 60 boards, leveling tiers, race availability and PvP work cleanly separate from archive", async ({
  page,
}) => {
  await page.goto("/wow-forever/tier-list");
  const guide = page.locator("[data-wow-live-guide]");
  await expect(guide).toBeVisible();
  await expect(guide).toContainText("Level 55-60 Core Dungeons · Standard");
  await expect(guide).toContainText("Elemental Shaman");

  // Switch live board to Raid DPS and verify Standard vs Boss-Only scope toggle
  await guide.getByRole("button", { name: "Level 60 Raids", exact: true }).click();
  await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Standard");
  await expect(guide).toContainText("Assassination Rogue");
  await guide.getByRole("button", { name: "Boss-Target Damage (Excl. Adds)", exact: true }).click();
  await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Boss-Only");

  // Switch live board to Tank and verify descriptive DTPS + Mechanic Editorial separation
  await guide.getByRole("button", { name: "Tank", exact: true }).click();
  await expect(guide).toContainText("Raid Tank Mechanic Editorial Evaluation");
  await expect(guide).toContainText("Lower DTPS does not equal a stronger tank");

  // Switch live board to Healer and verify descriptive HPS + separate partial Discipline Priest
  await guide.getByRole("button", { name: "Healer", exact: true }).click();
  await expect(guide).toContainText("Raid Healer Mechanic Editorial Evaluation");
  await expect(guide).toContainText("Partial Coverage · Excluded from Main Rank");

  // Switch to Class, Leveling & Races view
  await guide.getByRole("button", { name: "Class, Leveling & Races", exact: true }).click();
  await expect(guide).toContainText("not measured speed");
  await expect(guide.getByText("Hunter · Beast Mastery", { exact: true })).toBeVisible();
  await guide.getByText("Hunter · Beast Mastery", { exact: true }).click();
  await expect(guide).toContainText("After obtaining a pet");
  await expect(guide).toContainText("Skyborne requires a Heroic Pack");

  // Switch to PvP Objectives view
  await guide.getByRole("button", { name: "PvP Objectives (Unrated)", exact: true }).click();
  await expect(guide).toContainText("PvP Objectives · Unrated");
  await expect(guide).toContainText("Flag carrying and escape");

  // Archived Beta section remains strictly Level 30 Beta
  await expect(page.locator("#wow-context-heading").locator("..")).toContainText("30 Beta");
});
test("role links navigate real contexts and isolate spec performance, evidence and history", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/wow-forever/tier-list");
  await page.getByRole("link", { name: "TANK", exact: true }).click();
  await expect(page).toHaveURL(/role=tank/);
  await expect(page.getByRole("button", { name: /Earthen Guardian Shaman, TANK/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Arms Warrior/ })).toHaveCount(0);
  await expect(page.locator("#wow-changes-heading").locator("..")).toContainText(
    "No recorded tier changes yet",
  );
  await page.getByRole("link", { name: "HEALER", exact: true }).click();
  await expect(page.getByRole("button", { name: /Holy Priest, HEALER/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Earthen Guardian/ })).toHaveCount(0);
  await page.getByRole("link", { name: "DPS", exact: true }).click();
  await expect(page.getByRole("button", { name: /Arms Warrior/ })).toBeVisible();
  await expect(page.locator("#wow-changes-heading").locator("..")).toContainText("Fury Warrior");
  await expect(page.locator("main")).not.toContainText(/FOREIGN/);
});
test("Class filtering is local and preserves global rank and selected Detail", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/wow-forever/tier-list");
  await page.waitForLoadState("networkidle");
  let navigations = 0;
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/wow-forever/tier-list") navigations++;
  });
  await page
    .getByRole("navigation", { name: "Class Navigator" })
    .getByRole("button", { name: "Mage", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /Fire Mage, DPS/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Arms Warrior, DPS/ })).toHaveCount(0);
  await expect(page.locator("#desktop-spec-title")).toHaveText("Fire");
  const card = page.getByRole("button", { name: /Fire Mage, DPS/ });
  await expect(card).toContainText("#2");
  await card.click();
  await expect(page.locator("#desktop-spec-title")).toHaveText("Fire");
  await page.getByRole("tab", { name: "Performance", exact: true }).click();
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("126.0");
  await expect(panel).toContainText("120");
  await expect(panel).toContainText("207");
  await expect(panel).toContainText("N/A");
  expect(navigations).toBe(0);
  await page
    .getByRole("navigation", { name: "Class Navigator" })
    .getByRole("button", { name: "All Classes", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /Arms Warrior, DPS/ })).toBeVisible();
});
test("pending remains unranked with real low sample and N/A score", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/wow-forever/tier-list");
  await page.getByRole("button", { name: /Frost Mage, DPS, Pending/ }).click();
  await page.getByRole("tab", { name: "Performance", exact: true }).click();
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("Pending");
  await expect(panel).toContainText("N/A");
  await expect(panel).toContainText("Insufficient sample / excluded");
  await expect(panel).not.toContainText("126.0");
});
test("unsupported query dimensions cannot introduce another scope and invalid role stays unavailable", async ({
  page,
}) => {
  await page.goto("/wow-forever/tier-list?mode=pvp&level=60&build=historical");
  await expect(page.getByRole("button", { name: /Arms Warrior, DPS/ })).toBeVisible();
  await expect(page.locator("#wow-context-heading").locator("..")).not.toContainText(/PvP|FOREIGN/);
  await expect(page.locator("#wow-context-heading").locator("..")).toContainText("30 Beta");
  await expect(page.locator("main")).not.toContainText("FOREIGN");
  await page.goto("/wow-forever/tier-list?role=unknown");
  await expect(
    page.getByText("No recorded data for this Ranking Context.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("link", { name: "DPS", exact: true }).click();
  await expect(page.getByRole("button", { name: /Arms Warrior/ })).toBeVisible();
});
test("drawer traps focus, closes with Escape/backdrop, restores focus and body scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/wow-forever/tier-list");
  const card = page.getByRole("button", { name: /Arms Warrior, DPS/ });
  await card.click();
  const dialog = page.getByRole("dialog", { name: "Arms", exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close Spec Detail" })).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  for (const key of ["Shift+Tab", "Tab", "Tab", "Tab"]) {
    await page.keyboard.press(key);
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  await card.click();
  await page.mouse.click(10, 400);
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
  await card.click();
  await dialog.getByRole("button", { name: "Close Spec Detail" }).click();
  await expect(card).toBeFocused();
});
test("detail tab keyboard navigation and source attribution remain accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/wow-forever/tier-list");
  await page.getByRole("tab", { name: "Overview", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Performance", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tabpanel")).toContainText("1 performance data source");
  await expect(
    page.getByRole("tabpanel").getByRole("link", { name: "Synthetic Forever Logs fixture" }),
  ).toHaveAttribute("href", "https://foreverlogs.gg/");
  await expect(page.locator("main")).not.toContainText("sources agree");
  const audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual(
    [],
  );
  await page.setViewportSize({ width: 390, height: 900 });
  await page.getByRole("button", { name: /Arms Warrior, DPS/ }).click();
  const modalAudit = await new AxeBuilder({ page }).analyze();
  expect(
    modalAudit.violations.filter((v) => v.impact === "critical" || v.impact === "serious"),
  ).toEqual([]);
});
for (const width of [390, 768, 1024, 1280, 1440, 1920, 2560])
  test(`approved layout and image strategy at ${width}px`, async ({ page, request }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/wow-forever/tier-list", { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(page.getByRole("navigation", { name: "Class Navigator" })).toBeVisible();
    await expect(page.getByRole("complementary", { name: "Selected Spec Detail" }))[
      width >= 1280 ? "toBeVisible" : "toBeHidden"
    ]();
    const preloads = page.locator('link[rel="preload"][as="image"]');
    await expect(preloads).toHaveCount(1);
    await expect(preloads).toHaveAttribute("imagesrcset", /hero-3b7bb10711/);
    const hero = page.locator("[data-wow-hero] img");
    await expect(hero).toHaveJSProperty("complete", true);
    const image = await hero.evaluate((img: HTMLImageElement) => {
      const r = (performance.getEntriesByType("resource") as PerformanceResourceTiming[]).find(
        (r) => r.name === img.currentSrc,
      );
      return {
        currentSrc: img.currentSrc,
        naturalWidth: img.naturalWidth,
        renderedWidth: img.getBoundingClientRect().width,
        encodedBodySize: r?.encodedBodySize,
        dpr: devicePixelRatio,
      };
    });
    expect(image.naturalWidth).toBeGreaterThan(0);
    expect(Number(new URL(image.currentSrc).searchParams.get("w"))).toBeGreaterThanOrEqual(
      Math.min(2172, image.renderedWidth * image.dpr),
    );
    const resource = await request.get(image.currentSrc);
    expect((await resource.body()).length).toBeLessThan(500000);
    await testInfo.attach("hero-image-evidence", {
      body: JSON.stringify(image),
      contentType: "application/json",
    });
    const icons = page.locator('img[alt$=" icon"]');
    for (const icon of await icons.all()) await expect(icon).toHaveAttribute("loading", "lazy");
    if (width < 1280) {
      await page.getByRole("button", { name: /Arms Warrior, DPS/ }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
    }
    if ([390, 1440, 1920].includes(width)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath(`wow-${width}.png`), fullPage: true });
    }
    expect(errors).toEqual([]);
  });

test("detail icon renderedWidth does not exceed naturalWidth", async ({ page }, testInfo) => {
  await page.goto("/wow-forever/tier-list", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Arms Warrior, DPS/ }).click();
  const icon = page
    .locator('dialog[open] header img[alt="Arms icon"], aside header img[alt="Arms icon"]')
    .locator("visible=true")
    .first();
  await expect(icon).toBeVisible();
  await expect(icon).toHaveJSProperty("complete", true);
  const info = await icon.evaluate((img: HTMLImageElement) => ({
    currentSrc: img.currentSrc,
    renderedWidth: img.getBoundingClientRect().width,
    naturalWidth: img.naturalWidth,
  }));
  console.log(`[${testInfo.project.name}] Detail icon:`, JSON.stringify(info));
  expect(info.renderedWidth).toBeLessThanOrEqual(info.naturalWidth);
});

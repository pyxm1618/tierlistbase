import { expect, test } from "@playwright/test";

import { navigationGames } from "../../src/config/games.config";
import { routeRegistry } from "../../src/config/routes.config";
import { masterSourceMetadata } from "../../src/modules/limbus-tier-list/data/index";

const route = "/limbus-company/tier-list";
const limbusRouteDefinition = routeRegistry.get(route);
const navigationLabels = navigationGames.map((game) => game.name);
const navigationRoutes = navigationGames.map((game) => game.tierListHref);

for (const width of [390, 1440]) {
  test.describe(`Limbus closeout at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    test("uses the shared site header without overflowing or duplicating site chrome", async ({
      page,
    }) => {
      await page.goto(route);
      const header = page.locator("body > div > header");
      await expect(header).toHaveCount(1);
      await expect(header.getByRole("link", { name: "TierListBase home" })).toBeVisible();

      const primaryNav = header.locator('nav[aria-label="Primary navigation"]');
      const mobileNav = header.locator('nav[aria-label="Mobile navigation"]');
      await expect(primaryNav).toHaveCount(1);
      await expect(mobileNav).toHaveCount(1);
      await expect(primaryNav.locator("a")).toHaveText(navigationLabels);

      for (const gameRoute of navigationRoutes) {
        await expect(mobileNav.locator(`a[href="${gameRoute}"]`)).toHaveCount(1);
      }

      await expect(primaryNav.locator('a[href="/limbus-company/tier-list"]')).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(mobileNav.locator('a[href="/limbus-company/tier-list"]')).toHaveAttribute(
        "aria-current",
        "page",
      );

      await expect(primaryNav.locator("summary").filter({ hasText: "Games" })).toHaveCount(1);
      await expect(mobileNav.locator("summary").filter({ hasText: "Games" })).toHaveCount(1);
      for (const label of ["Tier Lists", "Guides", "Tools"]) {
        await expect(header.getByText(label, { exact: true })).toHaveCount(0);
      }
      await expect(header.getByRole("button", { name: "Search", exact: true })).toHaveCount(0);
      await expect(header.getByText("EN", { exact: true })).toHaveCount(0);
      await expect(header.getByRole("button", { name: "Theme", exact: true })).toHaveCount(0);

      if (width >= 1024) {
        await expect(primaryNav).toBeVisible();
        const headerBox = await header.boundingBox();
        const navBox = await primaryNav.boundingBox();
        expect(navBox!.y + navBox!.height).toBeLessThanOrEqual(headerBox!.y + headerBox!.height);
      } else {
        await expect(primaryNav).toBeHidden();
        await expect(
          header.locator('details:has(nav[aria-label="Mobile navigation"]) > summary'),
        ).toBeVisible();
      }

      expect(await header.evaluate((element) => element.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    });

    test("renders full master dataset and filters every dimension using live values", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(route);
      const rows = page.locator("#identity-tier-list tbody tr");
      const filters = page.getByLabel("Identity filters", { exact: true });
      const search = page.getByRole("searchbox", { name: "Search Identity" });
      await expect(rows).toHaveCount(190);

      // Verify other dataset sections
      const teamRows = page.locator("#team-tier-list tbody tr");
      await expect(teamRows).toHaveCount(12);

      const egoRows = page.locator("#ego-tier-list tbody tr");
      await expect(egoRows).toHaveCount(116);

      const sinnerIdentityCards = page.locator("#best-identity-by-sinner article");
      await expect(sinnerIdentityCards).toHaveCount(12);

      const egoColumns = page.locator("#best-ego-by-sinner article");
      await expect(egoColumns).toHaveCount(12);

      // Verify featured team details has no placeholder text
      const teamDetail = page.locator("#team-details");
      await expect(teamDetail.getByRole("heading", { level: 3 })).toHaveText("Bleed Team");
      await expect(teamDetail).toContainText("TEAM DETAILS");
      await expect(teamDetail).not.toContainText("TEAM DETAILS (EXAMPLE)");
      await expect(teamDetail).not.toContainText("Core A");
      await expect(teamDetail).not.toContainText("Member A");

      // Verify all 12 teams have selectable buttons
      const teamSelectButtons = page.locator("#team-tier-list tbody tr button");
      await expect(teamSelectButtons).toHaveCount(12);

      const cases = [
        ["Sinner", "Yi Sang", 16, "Effloresced E.G.O::Spicebush Yi Sang"],
        ["Rarity", "000", 127, "Effloresced E.G.O::Spicebush Yi Sang"],
        ["Role", "Support", 16, "The One Who Grips Faust"],
        ["Team / Archetype", "Tremor", 9, "T Corp. Class 3 Collection Staff Don Quixote"],
        ["Damage Type", "Pierce", 47, "The Ring Pointillist Student Yi Sang"],
        ["Sin Affinity", "Envy", 80, "Heishou Pack - Wu Branch Adept Yi Sang"],
        ["Generalist Value", "B", 87, "The Pequod First Mate Yi Sang"],
        ["Beginner Friendly", "A", 18, "The One Who Grips Faust"],
        ["Team Dependency", "Low", 38, "The Ring Pointillist Student Yi Sang"],
        ["Availability", "Shardable", 25, "Heishou Pack - Wu Branch Adept Yi Sang"],
      ] as const;

      for (const [dimension, value, count, identity] of cases) {
        await filters.getByRole("button", { name: dimension, exact: true }).click();
        const values = filters.getByRole("combobox", { name: `${dimension} value`, exact: true });
        await values.selectOption(value);
        await expect(rows).toHaveCount(count);
        await expect(rows.first()).toContainText(identity);
      }

      await search.fill("Wu Branch");
      await expect(rows).toHaveCount(1);
      await expect(rows.first()).toContainText("Heishou Pack - Wu Branch Adept Yi Sang");

      await search.fill("Manager of La Manchaland");
      await expect(
        page.getByText("No Identity rows match this search.", { exact: true }),
      ).toBeVisible();

      await filters.getByRole("button", { name: "All Identities", exact: true }).click();
      await expect(rows).toHaveCount(1);
      await expect(rows.first()).toContainText("The Manager of La Manchaland Don Quixote");

      await search.fill("");
      await expect(rows).toHaveCount(190);

      await filters.getByRole("button", { name: "Sinner", exact: true }).click();
      const sinners = filters.getByRole("combobox", { name: "Sinner value", exact: true });
      await expect(sinners.locator("option")).toHaveText([
        "All values",
        "Yi Sang",
        "Faust",
        "Don Quixote",
        "Ryōshū",
        "Meursault",
        "Hong Lu",
        "Heathcliff",
        "Ishmael",
        "Rodion",
        "Sinclair",
        "Outis",
        "Gregor",
      ]);
      await sinners.selectOption("Hong Lu");
      await expect(rows).toHaveCount(16);
      await sinners.selectOption("");
      await expect(rows).toHaveCount(190);
      expect(errors).toEqual([]);
    });

    test("supports selecting all 12 teams and dynamically switches details and 4 tab panels", async ({
      page,
    }) => {
      await page.goto(route);
      const teamDetail = page.locator("#team-details");
      const teamTable = page.locator("#team-tier-list tbody tr");

      await expect(teamTable).toHaveCount(12);
      const selectButtons = teamTable.locator("button");
      await expect(selectButtons).toHaveCount(12);

      // 默认选中 Bleed Team
      await expect(teamDetail.getByRole("heading", { level: 3 })).toHaveText("Bleed Team");
      await expect(teamDetail).toContainText("TEAM DETAILS");
      await expect(teamDetail).not.toContainText("TEAM DETAILS (EXAMPLE)");

      // 4 个 Tabs 控件
      const overviewTab = page.getByRole("tab", { name: "Overview" });
      const coreTeamTab = page.getByRole("tab", { name: "Core & Team" });
      const egoTab = page.getByRole("tab", { name: "Key E.G.O" });
      const nextTab = page.getByRole("tab", { name: "What to Get Next" });

      const overviewPanel = page.locator("#team-detail-panel-0");
      const coreTeamPanel = page.locator("#team-detail-panel-1");
      const egoPanel = page.locator("#team-detail-panel-2");
      const nextPanel = page.locator("#team-detail-panel-3");

      // 1. Overview 默认显示
      await expect(overviewPanel).toBeVisible();
      await expect(coreTeamPanel).toBeHidden();
      await expect(egoPanel).toBeHidden();
      await expect(nextPanel).toBeHidden();
      await expect(overviewPanel).toContainText("Power Tier");
      await expect(overviewPanel).toContainText("Build Cost");

      // 2. Core & Team 切换
      await coreTeamTab.click();
      await expect(overviewPanel).toBeHidden();
      await expect(coreTeamPanel).toBeVisible();
      await expect(egoPanel).toBeHidden();
      await expect(nextPanel).toBeHidden();
      await expect(coreTeamPanel).toContainText("Core Members");
      await expect(coreTeamPanel).toContainText("Recommended Team");
      await expect(coreTeamPanel).toContainText("Substitutes / Alternatives");
      await expect(coreTeamPanel.locator("[data-entity-tile]")).toHaveCount(12);

      // 3. Key E.G.O 切换
      await egoTab.click();
      await expect(overviewPanel).toBeHidden();
      await expect(coreTeamPanel).toBeHidden();
      await expect(egoPanel).toBeVisible();
      await expect(nextPanel).toBeHidden();
      await expect(egoPanel).toContainText("Key E.G.O");
      await expect(egoPanel.locator("[data-entity-tile]")).toHaveCount(4);

      // 4. What to Get Next 切换
      await nextTab.click();
      await expect(overviewPanel).toBeHidden();
      await expect(coreTeamPanel).toBeHidden();
      await expect(egoPanel).toBeHidden();
      await expect(nextPanel).toBeVisible();
      await expect(nextPanel).toContainText("Missing One / What to Get Next");
      const bleedNextText = await nextPanel.innerText();

      // 切换另外 3 个队伍：Sinking Team, Burn Team, Tremor Team
      const targetTeams = [
        { name: "Sinking Team", expectedIdentities: 12, expectedEgo: 4 },
        { name: "Burn Team", expectedIdentities: 11, expectedEgo: 4 },
        { name: "Tremor Team", expectedIdentities: 11, expectedEgo: 3 },
      ];

      for (const target of targetTeams) {
        const teamBtn = teamTable.locator("button").filter({ hasText: target.name });
        await teamBtn.click();
        await expect(teamBtn).toHaveAttribute("aria-pressed", "true");
        await expect(teamDetail.getByRole("heading", { level: 3 })).toHaveText(target.name);

        // 验证 What to Get Next 内容随队伍切换而改变
        await nextTab.click();
        await expect(nextPanel).toBeVisible();
        const nextContent = await nextPanel.innerText();
        expect(nextContent).not.toEqual(bleedNextText);

        // 验证 Core & Team 角色图片渲染
        await coreTeamTab.click();
        await expect(coreTeamPanel).toBeVisible();
        await expect(coreTeamPanel.locator("[data-entity-tile]")).toHaveCount(
          target.expectedIdentities,
        );

        // 验证 Key E.G.O 存在
        await egoTab.click();
        await expect(egoPanel).toBeVisible();
        await expect(egoPanel.locator("[data-entity-tile]")).toHaveCount(target.expectedEgo);

        // 验证 Overview 指标切换
        await overviewTab.click();
        await expect(overviewPanel).toBeVisible();
      }
    });

    test("renders local Identity, E.G.O and Team tiles with no publisher artwork", async ({
      page,
    }) => {
      // Art only: the ad/consent stack fires 1x1 telemetry pixels as image
      // requests and those are not page artwork.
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

      // Name column (3rd cell) now carries a letter tile instead of a portrait.
      const identityTiles = page.locator(
        "#identity-tier-list tbody tr td:nth-child(3) [data-entity-tile]",
      );
      const egoTiles = page.locator("#ego-tier-list tbody tr td:nth-child(3) [data-entity-tile]");
      const teamTiles = page.locator("#team-tier-list tbody tr td:nth-child(3) [data-entity-tile]");
      await expect(identityTiles).toHaveCount(190);
      await expect(egoTiles).toHaveCount(116);
      await expect(teamTiles).toHaveCount(12);

      // Every tile carries a short label, so no row is a blank box.
      const labels = await identityTiles.evaluateAll((nodes) =>
        nodes.map((node) => (node.textContent ?? "").trim()),
      );
      expect(labels).toHaveLength(190);
      for (const label of labels) {
        expect(label.length).toBeGreaterThanOrEqual(1);
        expect(label.length).toBeLessThanOrEqual(3);
      }

      // Team detail surfaces: banner is a hatched panel, rosters are tiles.
      await expect(page.locator("#team-details img")).toHaveCount(0);
      await expect(page.locator("#team-details [data-team-banner]")).toHaveCount(1);
      await page.getByRole("tab", { name: "Core & Team" }).click();
      await expect(page.locator("#team-details [data-entity-tile]")).toHaveCount(12);
      await page.getByRole("tab", { name: "Key E.G.O" }).click();
      await expect(page.locator("#team-details [data-entity-tile]")).toHaveCount(4);

      // No publisher, wiki or mirror image may load on this page.
      expect(remoteImages).toEqual([]);
    });
  });
}

test("shows the reviewed ranking snapshot and blocks unsupported current-ranking claims", async ({
  page,
}) => {
  await page.goto(route);

  const context = page.getByRole("note", { name: "Ranking snapshot context" });
  const sourceTime = context.locator(`time[datetime="${masterSourceMetadata.sourceUpdatedAt}"]`);
  const reviewTime = context.locator(`time[datetime="${masterSourceMetadata.reviewedAt}"]`);
  const snapshotDisclaimer = "do not automatically represent the current live game state";

  await expect(context).toBeVisible();
  await expect(context).toContainText(`Version ${masterSourceMetadata.gameVersion}`);
  await expect(sourceTime).toHaveCount(1);
  await expect(reviewTime).toHaveCount(1);
  await expect(context).toContainText(snapshotDisclaimer);

  const visibleText = await page.locator("[data-limbus-page]").innerText();
  expect(visibleText).not.toMatch(
    /\bcurrent meta\b|\bcurrent rankings?\b|\blatest rankings?\b|\blive rankings?\b|\breal-time rankings?\b/i,
  );
});

test("serves final Limbus SEO copy while respecting the test-environment noindex policy", async ({
  page,
  request,
}) => {
  const response = await page.goto(route);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(limbusRouteDefinition.title!);
  await expect(
    page.getByRole("heading", { level: 1, name: "LIMBUS COMPANY TIER LIST" }),
  ).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    limbusRouteDefinition.description!,
  );

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex, nofollow/i,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);

  const canonical = `${routeRegistry.site.canonicalOrigin}${route}`;
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain(canonical);
});

test("keeps one shared registry-driven header across game pages and client transitions", async ({
  page,
}) => {
  const regressionRoutes = [
    "/wow-forever/tier-list",
    "/genshin-impact/tier-list",
    "/zenless-zone-zero/tier-list",
    "/nikke/tier-list",
    route,
  ].filter((path) => routeRegistry.routes.some((entry) => entry.route === path));

  for (const path of regressionRoutes) {
    await page.goto(path);
    const header = page.locator("body > div > header");
    await expect(header).toHaveCount(1);

    const primaryNav = header.locator('nav[aria-label="Primary navigation"]');
    const mobileNav = header.locator('nav[aria-label="Mobile navigation"]');
    await expect(primaryNav.locator("a")).toHaveText(navigationLabels);

    for (const gameRoute of navigationRoutes) {
      await expect(mobileNav.locator(`a[href="${gameRoute}"]`)).toHaveCount(1);
    }

    await expect(primaryNav.locator(`a[href="${path}"]`)).toHaveAttribute("aria-current", "page");
  }

  await page.goto("/wow-forever/tier-list");
  const header = page.locator("body > div > header");
  const primaryNav = header.locator('nav[aria-label="Primary navigation"]');

  await primaryNav.locator("summary").filter({ hasText: "Games" }).click();
  await primaryNav.locator('a[href="/limbus-company/tier-list"]').click();
  await expect(page).toHaveURL(new RegExp(`${route}$`));
  await expect(page.locator("body > div > header")).toHaveCount(1);
  await expect(page.locator('header nav[aria-label="Primary navigation"] a')).toHaveText(
    navigationLabels,
  );

  const transitionedPrimaryNav = page.locator('header nav[aria-label="Primary navigation"]');
  const transitionedGames = transitionedPrimaryNav.locator("details");
  await expect(transitionedGames).not.toHaveAttribute("open", "");
  await expect(
    transitionedPrimaryNav.locator('a[href="/limbus-company/tier-list"]'),
  ).toHaveAttribute("aria-current", "page");

  await transitionedGames.locator(":scope > summary").click();
  await expect(transitionedGames).toHaveAttribute("open", "");
  await transitionedPrimaryNav.locator('a[href="/wild-rift/tier-list"]').click();
  await expect(page).toHaveURL(/\/wild-rift\/tier-list$/);
  await expect(transitionedGames).not.toHaveAttribute("open", "");
  await expect(transitionedPrimaryNav.locator('a[href="/wild-rift/tier-list"]')).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.locator("body > div > header")).toHaveCount(1);
  await expect(page.locator('header nav[aria-label="Primary navigation"] a')).toHaveText(
    navigationLabels,
  );
});

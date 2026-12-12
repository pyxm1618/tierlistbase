import { expect, test } from "@playwright/test";

import nikkeData from "../../nikke-real-data.json" with { type: "json" };
import { routeRegistry } from "@/config/routes.config";
import type { ModeKey } from "@/modules/nikke-tier-list/data";
import { matchesBurstType } from "@/modules/nikke-tier-list/list-controls";
import { editorialRatings } from "@/modules/nikke-tier-list/editorial-data";
import {
  snapshotDate,
  snapshotPhase,
  snapshotVersion,
} from "@/modules/nikke-tier-list/snapshot-metadata";
import { catalogAdditions } from "@/modules/nikke-tier-list/stage4b-data";

const route = "/nikke/tier-list";
const hasProjectRouteInventory = routeRegistry.routes.some((entry) => entry.route === route);

const CURRENT_RANKING_CLAIM =
  /\bcurrent (?:character |meta )?\w*rankings?\b|\blatest (?:character )?rankings?\b/i;

const rankingModes = [
  { label: "CAMPAIGN / TOWER TIER LIST", tier: "campaign" },
  { label: "BOSS / RAID TIER LIST", tier: "boss" },
  { label: "PVP / ARENA TIER LIST", tier: "pvp" },
] as const;
const teamModes = [
  { label: "Campaign Team", key: "campaign" },
  { label: "Boss / Raid Team", key: "boss" },
  { label: "PvP Team", key: "pvp" },
] as const;
const tiers = ["SSS", "SS", "S", "A", "B", "C", "D", "E", "F", "NR"];

const characters = [
  ...nikkeData.characters.map((row) => ({
    name: row.name,
    burst: row.name === "Rapi: Red Hood" ? "Burst I/III" : row.burstType,
    weapon: row.weapon,
    ratings: editorialRatings(row.name, "Reviewed build", row.hasFavoriteItem),
  })),
  ...catalogAdditions.map((row) => ({
    name: row.name,
    burst: row.burst,
    weapon: row.weapon,
    ratings: editorialRatings(row.name, "Reviewed build", false),
  })),
];

function tierOrderedRoster(tier: ModeKey) {
  return tiers.flatMap((rating) =>
    characters
      .filter((character) => character.ratings[tier] === rating)
      .sort((a, b) => a.name.localeCompare(b.name)),
  );
}

test("NIKKE keeps test-environment noindex with snapshot-framed metadata", async ({ page }) => {
  test.skip(
    !hasProjectRouteInventory,
    "project-specific SEO assertions are not part of the neutral clean setup",
  );

  await page.goto(route);

  await expect(page).toHaveTitle("NIKKE Tier List – Best Characters in Goddess of Victory");
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", new RegExp(snapshotVersion, "i"));
  await expect(description).toHaveAttribute("content", new RegExp(snapshotPhase, "i"));
  await expect(description).not.toHaveAttribute("content", /current|latest/i);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText("NIKKE Tier List");
});

test("NIKKE labels the recorded ranking snapshot next to the rankings", async ({ page }) => {
  await page.goto(route);

  const rankingContext = page.getByRole("note", { name: "Ranking snapshot context" });
  await expect(rankingContext).toBeVisible();
  await expect(rankingContext).toContainText(`Version ${snapshotVersion}`);
  await expect(rankingContext.locator("time")).toHaveAttribute("datetime", snapshotDate);
  await expect(rankingContext).toContainText(`${snapshotPhase} snapshot`);
  await expect(rankingContext).toContainText("not live rankings");

  const pageNav = page.locator('nav[aria-label="NIKKE page navigation"]');
  await expect(pageNav).toContainText(snapshotVersion);
  await expect(pageNav).toContainText(snapshotDate);

  const tierList = page.locator("#tier-list");
  await expect(tierList.getByRole("heading", { level: 2 })).toContainText("Tier List");

  await expect(page.getByRole("heading", { name: /Banner Advice/ })).toBeVisible();
});

test("NIKKE page framing never claims current rankings for the recorded snapshot", async ({
  page,
}) => {
  await page.goto(route);

  const framingSections = [
    'section[aria-label="NIKKE hero"]',
    'nav[aria-label="NIKKE page navigation"]',
    "#tier-list > div:first-child",
    "#methodology",
    "#changelog",
    "#banner-advice",
  ];

  for (const selector of framingSections) {
    const text = await page.locator(selector).innerText();
    expect(text, `${selector} must stay snapshot-framed`).not.toMatch(
      /\b(current|latest|real-time|up-to-date)\b/i,
    );
  }

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toMatch(CURRENT_RANKING_CLAIM);
  expect(bodyText).toContain(`${snapshotPhase} snapshot`);
});

test("NIKKE defaults to the active mode's tiers and names within each tier", async ({ page }) => {
  await page.goto(route);
  const list = page.getByRole("region", { name: "Character List", exact: true });
  await expect(page.getByRole("combobox", { name: "Sort by", exact: true })).toHaveValue("Default");

  for (const mode of rankingModes) {
    await page.getByRole("button", { name: new RegExp(mode.label) }).click();
    const expected = tierOrderedRoster(mode.tier);
    await expect(list.locator("button > strong")).toHaveText(
      expected.map((character) => character.name),
    );
    await expect(list.locator("button > span")).toHaveText(
      expected.map((character) => character.ratings[mode.tier]),
    );
  }
});

test("NIKKE preserves user-selected sorting when changing modes", async ({ page }) => {
  await page.goto(route);
  const sort = page.getByRole("combobox", { name: "Sort by", exact: true });
  const names = page
    .getByRole("region", { name: "Character List", exact: true })
    .locator("button > strong");
  const alphabetical = characters
    .map((character) => character.name)
    .sort((a, b) => a.localeCompare(b));
  await sort.selectOption("Name");
  for (const mode of rankingModes) {
    await page.getByRole("button", { name: new RegExp(mode.label) }).click();
    await expect(sort).toHaveValue("Name");
    await expect(names).toHaveText(alphabetical);
  }
  for (const option of ["Tier", "Default"]) {
    await sort.selectOption(option);
    await expect(names).toHaveText(tierOrderedRoster("pvp").map((character) => character.name));
  }
});

test("NIKKE Burst filters include recorded stages without inferring special roles", async ({
  page,
}) => {
  await page.goto(route);
  const burst = page.getByRole("group", { name: "Burst Type (nominal)", exact: true });
  const names = page
    .getByRole("region", { name: "Character List", exact: true })
    .locator("button > strong");

  for (const label of ["Burst I", "Burst II", "Burst III", "Burst I/II/III"]) {
    const button = burst.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const expected = tierOrderedRoster("campaign")
      .filter((character) => matchesBurstType(character.burst, label))
      .map((character) => character.name);
    await expect(names).toHaveText(expected);
    expect(expected).toContain("Red Hood");
    if (label === "Burst I" || label === "Burst III") expect(expected).toContain("Rapi: Red Hood");
    else expect(expected).not.toContain("Rapi: Red Hood");
  }
});

test("NIKKE supports MG with combined filters, search and Reset All", async ({ page }) => {
  await page.goto(route);
  const names = page
    .getByRole("region", { name: "Character List", exact: true })
    .locator("button > strong");
  const weapon = page.getByRole("group", { name: "Weapon", exact: true });
  const mg = weapon.getByRole("button", { name: "MG", exact: true });
  await mg.click();
  await expect(mg).toHaveAttribute("aria-pressed", "true");
  const mgRoster = tierOrderedRoster("campaign").filter((character) => character.weapon === "MG");
  await expect(names).toHaveText(mgRoster.map((character) => character.name));

  await page
    .getByRole("group", { name: "Burst Type (nominal)", exact: true })
    .getByRole("button", { name: "Burst III", exact: true })
    .click();
  await expect(names).toHaveText(
    mgRoster
      .filter((character) => matchesBurstType(character.burst, "Burst III"))
      .map((character) => character.name),
  );
  await page
    .getByRole("group", { name: "Element", exact: true })
    .getByRole("button", { name: "Fire", exact: true })
    .click();
  await page.getByRole("searchbox", { name: "Search characters", exact: true }).fill("modernia");
  await expect(names).toHaveText(["Modernia"]);
  await expect(page.getByRole("searchbox", { name: "Filter characters", exact: true })).toHaveValue(
    "modernia",
  );

  await page.getByRole("button", { name: "Reset All", exact: true }).click();
  await expect(names).toHaveText(tierOrderedRoster("campaign").map((character) => character.name));
  await expect(mg).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("searchbox", { name: "Search characters", exact: true })).toHaveValue(
    "",
  );
  for (const label of ["Burst Type (nominal)", "Weapon", "Element"]) {
    await expect(
      page
        .getByRole("group", { name: label, exact: true })
        .getByRole("button", { name: "All", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  }
});

for (const viewport of [
  { label: "desktop", width: 1440, height: 1000 },
  { label: "mobile", width: 390, height: 844 },
]) {
  test(`NIKKE switches all seven snapshot teams on ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(route);
    const teams = page.locator("#teams");
    const choices = teams.getByRole("group", { name: "Snapshot team lineups", exact: true });
    const members = teams.getByRole("group", { name: "Selected team members", exact: true });
    const context = teams.getByRole("note", { name: "Team snapshot context", exact: true });

    for (const mode of teamModes) {
      const modeButton = teams.getByRole("button", { name: mode.label, exact: true });
      await modeButton.click();
      await expect(modeButton).toHaveAttribute("aria-pressed", "true");
      for (const [index, team] of nikkeData.recommendedTeams[mode.key].entries()) {
        const button = choices.getByRole("button", { name: team.teamName, exact: true });
        if (index === 1) {
          await button.focus();
          await button.press("Enter");
        } else {
          await button.click();
        }
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(button).toHaveAttribute("data-active", "true");
        await expect(choices.getByRole("button", { pressed: true })).toHaveCount(1);
        await expect(members.locator("strong")).toHaveText(team.members);
        await expect(members.getByRole("img")).toHaveCount(team.members.length);
        await expect(
          teams.getByText(`Selected snapshot lineup: ${team.teamName}.`, { exact: true }),
        ).toBeVisible();
        await expect(context.locator("time")).toHaveAttribute("datetime", snapshotDate);
        await expect(context).toContainText(snapshotVersion);
        await expect(context).toContainText(/awaiting re-review/i);
        await expect(context).toContainText("not current optimal teams");
      }
    }
  });
}

test("NIKKE mode changes reset the lineup selection without a stale team index", async ({
  page,
}) => {
  await page.goto(route);
  const teams = page.locator("#teams");
  const choices = teams.getByRole("group", { name: "Snapshot team lineups", exact: true });
  await choices
    .getByRole("button", { name: nikkeData.recommendedTeams.campaign[2]!.teamName, exact: true })
    .click();

  for (const mode of [teamModes[1], teamModes[2], teamModes[0]]) {
    await teams.getByRole("button", { name: mode.label, exact: true }).click();
    const first = nikkeData.recommendedTeams[mode.key][0]!;
    await expect(choices.getByRole("button", { pressed: true })).toHaveText(first.teamName);
    await expect(
      teams.getByRole("group", { name: "Selected team members", exact: true }).locator("strong"),
    ).toHaveText(first.members);
  }
});

test("NIKKE exposes catalog additions and nominal cooldown without inventing grades", async ({
  page,
}) => {
  await page.goto(route);
  const search = page.getByRole("searchbox", { name: "Search characters", exact: true });
  await search.fill("Quiry: Blind Rudolph");
  const list = page.getByRole("region", { name: "Character List", exact: true });
  await expect(list.locator("button > strong")).toHaveText(["Quiry: Blind Rudolph"]);
  await expect(list.locator("button > span")).toHaveText(["A"]);
  await page
    .getByRole("group", { name: "Burst Cooldown (nominal)" })
    .getByRole("button", { name: "20s", exact: true })
    .click();
  await expect(list.locator("button > strong")).toHaveCount(0);
  await page
    .getByRole("group", { name: "Burst Cooldown (nominal)" })
    .getByRole("button", { name: "40s", exact: true })
    .click();
  await list.getByRole("button", { name: /Quiry: Blind Rudolph/ }).click();
  await expect(page.getByRole("complementary", { name: "Character Detail" })).toContainText(
    "Provisional",
  );
  await expect(page.locator("#banner-advice")).toContainText("Bready: Santa Stollen");
  await expect(page.locator("#banner-advice")).toContainText("Quiry: Blind Rudolph");
});

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
]) {
  test(`NIKKE editorial build and phase evidence at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(route);
    const list = page.getByRole("region", { name: "Character List", exact: true });
    const detail = page.getByRole("complementary", { name: "Character Detail" });
    const build = page.getByRole("combobox", { name: "Build / ranking view" });
    await page.getByRole("searchbox", { name: "Search characters", exact: true }).fill("Viper");
    await list.getByRole("button", { name: /Viper/ }).click();
    await build.selectOption("Base");
    await expect(detail).toContainText("Base · Editorial");
    await build.selectOption("Phase 3");
    await expect(detail).toContainText("Phase 3 · Editorial");
    await expect(detail).toContainText("re-enters B2");
    await build.selectOption("Phase 1");
    await expect(list.locator("button > span")).toHaveText(["A"]);
    await expect(detail).toContainText("Phase 1 · Editorial");
    await expect(detail).toContainText("still advances B2");
    await build.selectOption("Archive");
    await expect(detail).toContainText("October archive only");
    await build.selectOption("Reviewed build");
    await page.getByRole("searchbox", { name: "Search characters", exact: true }).fill("Crown");
    await list.getByRole("button", { name: /Crown/ }).click();
    await expect(detail).toContainText("Battle-supported");
    await expect(
      detail.getByRole("link", { name: "Observed battle or controlled test" }),
    ).toHaveCount(1);
    await page.getByRole("button", { name: "Boss / Raid Team", exact: true }).click();
    await expect(
      page.getByRole("region", { name: "Reviewed team plans" }).locator("article"),
    ).toHaveCount(5);
  });
}

test("NIKKE Quick Picks opens its own mode and clears conflicting filters", async ({ page }) => {
  await page.goto(route);
  const build = page.getByRole("combobox", { name: "Build / ranking view" });
  await build.selectOption("Archive");
  for (const title of ["Campaign picks", "Boss picks", "Arena picks", "Starter value"]) {
    await expect(
      page.locator("#quick-picks article").filter({ hasText: title }).getByRole("button"),
    ).not.toHaveCount(0);
  }
  await page.getByRole("searchbox", { name: "Search characters", exact: true }).fill("unmatched");
  const pick = page
    .locator("#quick-picks article")
    .filter({ hasText: "Boss picks" })
    .getByRole("button")
    .first();
  const name = (await pick.locator("span").last().innerText()).trim();
  await pick.click();
  await expect(build).toHaveValue("Reviewed build");
  await expect(page.getByRole("button", { name: /BOSS \/ RAID TIER LIST/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("searchbox", { name: "Search characters", exact: true })).toHaveValue(
    "",
  );
  await expect(
    page
      .getByRole("complementary", { name: "Character Detail" })
      .getByRole("heading", { name, exact: true }),
  ).toBeVisible();
});

test("NIKKE shows effective cycle warnings with nominal filters", async ({ page }) => {
  await page.goto(route);
  const build = page.getByRole("combobox", { name: "Build / ranking view" });
  const search = page.getByRole("searchbox", { name: "Search characters", exact: true });
  const list = page.getByRole("region", { name: "Character List", exact: true });
  await search.fill("Milk");
  await build.selectOption("Phase 1");
  const milk = list.getByRole("button").filter({ has: page.getByText("Milk", { exact: true }) });
  await expect(milk).toHaveCount(1);
  await expect(milk).toContainText("effective 20s");
  await search.fill("Viper");
  await build.selectOption("Phase 3");
  await expect(list.getByRole("button", { name: /Viper/ })).toContainText("another advancing B2");
});

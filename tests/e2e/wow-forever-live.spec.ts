import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("WoW Forever Live Decision & Level 60 Boards", () => {
  test("renders live Phase 2 Level 60 boards, isolates partial observations, switches modes/roles/scopes and isolates Beta archive", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/wow-forever/tier-list", { waitUntil: "networkidle" });

    await expect(page.locator("h1")).toHaveText("WoW Tier List");
    const hero = page.locator("[data-wow-hero]");
    await expect(hero).toContainText("Phase 2");
    await expect(hero).toContainText("Level 60");
    await expect(hero).toContainText("7 Reviewed Scopes");

    const guide = page.locator("[data-wow-live-guide]");
    await expect(guide).toBeVisible();
    await expect(guide).toContainText("Level 55-60 Core Dungeons · Standard");

    // R1: Full-coverage main cohort and partial-coverage observations are strictly separated
    const mainCohort = guide.locator("[data-wow-main-cohort]");
    const partialSection = guide.locator("[data-wow-partial-observations]");
    await expect(mainCohort).toContainText("Elemental Shaman");
    await expect(mainCohort).not.toContainText("Fury Warrior");
    await expect(partialSection).toContainText("Fury Warrior");
    await expect(partialSection).toContainText("Balance Druid");
    await expect(partialSection).toContainText("Excluded from Main Ranking");

    // Expand group utility and patch caveats detail on a DPS spec
    await mainCohort.locator("li", { hasText: "Elemental Shaman" }).locator("summary").click();
    await expect(mainCohort).toContainText("Group value:");

    // Filter by class and sort
    await guide.getByLabel("Filter live board by class").selectOption("Hunter");
    await expect(mainCohort).toContainText("Marksmanship Hunter");
    await expect(mainCohort).not.toContainText("Elemental Shaman");
    await guide.getByLabel("Filter live board by class").selectOption("All");
    await guide.getByLabel("Sort live board rows").selectOption("samples");

    // Switch to Level 60 Raids and toggle Standard vs Boss-Only (S4 wording + R1 separation)
    await guide.getByRole("button", { name: "Level 60 Raids", exact: true }).click();
    await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Standard");
    await expect(mainCohort).toContainText("Assassination Rogue");
    await expect(partialSection).toContainText("Survival Hunter");
    await expect(mainCohort).not.toContainText("Survival Hunter");
    await guide
      .getByRole("button", { name: "Boss-Target Damage (Excl. Adds)", exact: true })
      .click();
    await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Boss-Only");
    await expect(guide).toContainText("not a controlled single-target build or rotation benchmark");

    // Tank role: descriptive DTPS + mechanic editorial evaluation
    await guide.getByRole("button", { name: "Tank", exact: true }).click();
    await expect(guide).toContainText("Raid Tank Mechanic Editorial Evaluation");
    await expect(guide).toContainText("Lower DTPS does not equal a stronger tank");
    await expect(guide).toContainText("Descriptive Metric · Unrated");

    // Healer role: descriptive HPS + mechanic editorial + separate partial Discipline Priest
    await guide.getByRole("button", { name: "Healer", exact: true }).click();
    await expect(guide).toContainText("Raid Healer Mechanic Editorial Evaluation");
    await expect(guide).toContainText("Higher raw HPS does not equal a stronger healer");
    await expect(partialSection).toContainText("Discipline Priest");
    await expect(partialSection).toContainText("Partial Coverage · Excluded from Main Rank");

    // Class, Leveling & Races view
    await guide.getByRole("button", { name: "Class, Leveling & Races", exact: true }).click();
    await expect(guide).toContainText("not measured speed");
    await guide.getByText("Hunter · Beast Mastery", { exact: true }).click();
    await expect(guide).toContainText("After obtaining a pet");
    await expect(guide).toContainText("Skyborne requires a Heroic Pack");
    await guide.getByRole("button", { name: "Horde", exact: true }).click();
    await expect(guide).toContainText("Undead · Horde");

    // 28-Spec Mechanics view
    await guide.getByRole("button", { name: "28-Spec Mechanics", exact: true }).click();
    await expect(guide).toContainText("Choosing an Endgame Specialization (28 Standard Specs)");
    await guide.getByRole("button", { name: "Tank", exact: true }).click();
    await expect(guide).toContainText("Protection Paladin · Tank");

    // PvP Objectives view (S3: Dec 1 survivability date)
    await guide.getByRole("button", { name: "PvP Objectives (Unrated)", exact: true }).click();
    await expect(guide).toContainText("PvP Objectives · Unrated");
    await expect(guide).toContainText("December 1 survivability changes");
    await expect(guide).toContainText("Flag carrying and escape");

    // Archived Level 30 Beta section remains strictly isolated
    const betaContext = page.locator('section[aria-labelledby="wow-context-heading"]');
    await expect(betaContext).toContainText("30 Beta");
    await expect(page.locator("[data-wow-workspace]")).toBeVisible();
  });

  test("passes Axe accessibility checks and avoids horizontal overflow on desktop and mobile", async ({
    page,
  }) => {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/wow-forever/tier-list", { waitUntil: "networkidle" });
      const noOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      );
      expect(noOverflow, `no horizontal overflow at ${width}px`).toBe(true);

      const audit = await new AxeBuilder({ page }).analyze();
      expect(
        audit.violations.filter((v) => v.impact === "critical" || v.impact === "serious"),
        `axe serious/critical violations at ${width}px`,
      ).toEqual([]);
    }
  });
});

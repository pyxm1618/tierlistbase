import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("WoW Forever Live Decision & Level 60 Boards", () => {
  test("renders live Phase 2 Level 60 boards, switches modes/roles/scopes, filters and isolates Beta archive", async ({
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
    await expect(guide).toContainText("Elemental Shaman");

    // Expand group utility and patch caveats detail on a DPS spec
    await guide.locator("li", { hasText: "Elemental Shaman" }).locator("summary").click();
    await expect(guide).toContainText("Group value:");

    // Filter by class and sort
    await guide.getByLabel("Filter live board by class").selectOption("Hunter");
    await expect(guide).toContainText("Marksmanship Hunter");
    await expect(guide).not.toContainText("Elemental Shaman");
    await guide.getByLabel("Filter live board by class").selectOption("All");
    await guide.getByLabel("Sort live board rows").selectOption("samples");

    // Switch to Level 60 Raids and toggle Standard vs Boss-Only
    await guide.getByRole("button", { name: "Level 60 Raids", exact: true }).click();
    await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Standard");
    await expect(guide).toContainText("Assassination Rogue");
    await guide.getByRole("button", { name: "Boss-Only Damage", exact: true }).click();
    await expect(guide).toContainText("Level 60 Raids (10/20/40-Player) · Boss-Only");

    // Tank role: descriptive DTPS + mechanic editorial evaluation
    await guide.getByRole("button", { name: "Tank", exact: true }).click();
    await expect(guide).toContainText("Raid Tank Mechanic Editorial Evaluation");
    await expect(guide).toContainText("Lower DTPS does not equal a stronger tank");
    await expect(guide).toContainText("Descriptive Metric · Unrated");

    // Healer role: descriptive HPS + mechanic editorial + Pending Discipline Priest
    await guide.getByRole("button", { name: "Healer", exact: true }).click();
    await expect(guide).toContainText("Raid Healer Mechanic Editorial Evaluation");
    await expect(guide).toContainText("Higher raw HPS does not equal a stronger healer");
    await expect(guide).toContainText("Pending · Insufficient Sample");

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

    // PvP Objectives view
    await guide.getByRole("button", { name: "PvP Objectives (Unrated)", exact: true }).click();
    await expect(guide).toContainText("PvP Objectives · Unrated");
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

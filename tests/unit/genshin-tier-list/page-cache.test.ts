import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryCacheHandler, setDataCacheHandler } from "vinext/shims/cache";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => import("vinext/shims/cache"));

const reads = vi.hoisted(() => ({ load: vi.fn() }));
vi.mock("@/modules/genshin-tier-list", () => ({
  loadGenshinData: reads.load,
  buildVersionReview: vi.fn(),
  versionReview: {
    version: "7.2",
    checkedAt: "2026-12-12",
    reviewBy: "2026-12-16",
    reviewByUtc: "2026-12-15T22:00:00Z",
    count: 129,
    assessed: 129,
    provisional: 45,
  },
  presentArchivedCharacters: (_version: string, characters: unknown[]) => characters,
  GenshinDecisionGuide: () => null,
  GenshinChanges: () => null,
  GenshinEditorial: () => null,
  GenshinTierBoard: () => null,
  genshinHero: "/hero.webp",
  genshinStyles: {},
}));

import GenshinImpactTierListPage from "../../../src/app/(marketing)/genshin-impact/tier-list/page";

const available = {
  status: "available",
  data: { version: "test-version", updatedAt: "2026-10-16T00:00:00Z", characters: [] },
};

beforeEach(() => {
  reads.load.mockReset();
  setDataCacheHandler(new MemoryCacheHandler());
  vi.stubEnv("APP_ENV", "production");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

it("retries after an unavailable read instead of caching the failure", async () => {
  const errors = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    reads.load.mockResolvedValueOnce({ status: "unavailable" }).mockResolvedValue(available);
    const unavailablePage = await GenshinImpactTierListPage();
    expect(JSON.stringify(unavailablePage)).toContain("currently unavailable");
    const recoveredPage = await GenshinImpactTierListPage();
    expect(recoveredPage.type).toBe("main");
    await GenshinImpactTierListPage();
    expect(reads.load).toHaveBeenCalledTimes(2);
    expect(errors).toHaveBeenCalledWith("Genshin ranking read unavailable", expect.any(Error));
  } finally {
    errors.mockRestore();
  }
});

it("renders the runtime ranking version as an archived snapshot", async () => {
  reads.load.mockResolvedValue(available);

  const rendered = renderToStaticMarkup(await GenshinImpactTierListPage());

  expect(rendered).toContain("Version test-version Snapshot");
  expect(rendered).toContain("Snapshot Version");
  expect(rendered).toContain("Ranking Data Captured");
  expect(rendered).toContain("Archived Genshin Tier List Snapshot");
  expect(rendered).toContain("not a live-version ranking");
  expect(rendered).not.toContain("Current Version");
  expect(rendered).not.toContain("Current Genshin Tier List");
});

it("bypasses the shared reviewed-data cache in the test environment", async () => {
  vi.stubEnv("APP_ENV", "test");
  reads.load.mockResolvedValue(available);

  await GenshinImpactTierListPage();
  await GenshinImpactTierListPage();

  expect(reads.load).toHaveBeenCalledTimes(2);
});

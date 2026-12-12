import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

import { captureWowLiveManifest } from "../../../scripts/probe-wow-forever-live-data";
import { probeForeverLogs } from "../../../src/modules/meta-board/data/forever-logs-live-probe";

const fixtureCredential = "test-key";

const active = {
  id: 17,
  phase_number: 2,
  name: "Test phase",
  is_active: true,
  locations: [{ location: "Test dungeon" }],
};

function statsPayload(metric: string, overrides: Record<string, unknown> = {}) {
  return {
    success: true,
    phase: 2,
    phase_name: "Test phase",
    location: "Test dungeon",
    difficulty: "all",
    bracket: "all",
    damage_mode: "standard",
    week_number: null,
    metric,
    statistics: {
      Hunter: {
        specs: {
          "Beast Mastery": {
            avg: 12,
            median: 11,
            min: 5,
            max: 20,
            total_parses: 25,
            percentiles: {},
          },
        },
      },
    },
    ...overrides,
  };
}

describe("WoW live source discovery", () => {
  it("discovers active taxonomy without publishing", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    const result = await probeForeverLogs({ apiKey: fixtureCredential, fetcher });
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(result.phase).toEqual({ number: 2, name: "Test phase" });
    expect(result.locations).toEqual(["Test dungeon"]);
    expect(result.selectedLocation).toBeNull();
    expect(result.filters).toEqual({ difficulty: "all", bracket: "all", damageMode: "standard" });
    expect(result.weekNumber).toBeNull();
    expect(result.samples).toEqual([]);
    expect(result.publicationEligible).toBe(false);
    expect(JSON.stringify(result)).not.toContain(fixtureCredential);
  });

  it("rejects ambiguous phases and locations not returned by the provider", async () => {
    const second = { ...active, id: 18, phase_number: 3 };
    const payload = Response.json({ phases: [active, second] });
    const ambiguous = vi.fn<typeof fetch>().mockResolvedValue(payload);
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher: ambiguous });
    await expect(request).rejects.toThrow("exactly one active phase");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ phases: [active] }));
    const location = "Other dungeon";
    const unknown = probeForeverLogs({ apiKey: fixtureCredential, fetcher, location });
    await expect(unknown).rejects.toThrow("absent from the active phase");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("does not expose a provider error body or proceed without credentials", async () => {
    const denied = new Response("sensitive provider response", { status: 401 });
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(denied);
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher });
    await expect(request).rejects.toThrow("HTTP 401");
    await expect(probeForeverLogs({ apiKey: "", fetcher })).rejects.toThrow("API_KEY");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("returns source-attributed aggregate evidence without grades", async () => {
    const fetcher = vi.fn<typeof fetch>();
    fetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    for (const metric of ["avg_dps", "avg_hps", "avg_dtps"]) {
      fetcher.mockResolvedValueOnce(Response.json(statsPayload(metric)));
    }
    const location = "Test dungeon";
    const result = await probeForeverLogs({ apiKey: fixtureCredential, location, fetcher });
    expect(fetcher).toHaveBeenCalledTimes(4);
    expect(result.selectedLocation).toBe("Test dungeon");
    expect(result.weekNumber).toBeNull();
    expect(result.samples).toHaveLength(3);
    expect(result.samples[0]?.verifiedWeekNumber).toBeNull();
    expect(result.samples[0]?.statistics[0]).toMatchObject({
      spec: "Hunter::Beast Mastery",
      median: 11,
      totalParses: 25,
      phaseName: "Test phase",
      weekNumber: null,
    });
    expect(result.publicationEligible).toBe(false);
  });

  it("R4: verifies response week_number and rejects ignored, missing or mismatched week filters", async () => {
    const location = "Test dungeon";

    // 1. Valid matching week_number
    const validFetcher = vi.fn<typeof fetch>();
    validFetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    validFetcher.mockResolvedValueOnce(Response.json(statsPayload("avg_dps", { week_number: 7 })));
    const valid = await probeForeverLogs({
      apiKey: fixtureCredential,
      location,
      metrics: ["avg_dps"],
      weekNumber: 7,
      fetcher: validFetcher,
    });
    expect(valid.weekNumber).toBe(7);
    expect(valid.samples[0]?.verifiedWeekNumber).toBe(7);
    expect(valid.samples[0]?.statistics[0]?.weekNumber).toBe(7);

    // 2. Requested week 3, provider ignores filter and returns week_number: null -> REJECT
    const ignoredFetcher = vi.fn<typeof fetch>();
    ignoredFetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    ignoredFetcher.mockResolvedValueOnce(
      Response.json(statsPayload("avg_dps", { week_number: null })),
    );
    await expect(
      probeForeverLogs({
        apiKey: fixtureCredential,
        location,
        metrics: ["avg_dps"],
        weekNumber: 3,
        fetcher: ignoredFetcher,
      }),
    ).rejects.toThrow("context validation");

    // 3. Requested week 3, response omits week_number field -> REJECT
    const missingFieldPayload = statsPayload("avg_dps");
    delete (missingFieldPayload as Record<string, unknown>).week_number;
    const missingFetcher = vi.fn<typeof fetch>();
    missingFetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    missingFetcher.mockResolvedValueOnce(Response.json(missingFieldPayload));
    await expect(
      probeForeverLogs({
        apiKey: fixtureCredential,
        location,
        metrics: ["avg_dps"],
        weekNumber: 3,
        fetcher: missingFetcher,
      }),
    ).rejects.toThrow("context validation");

    // 4. Requested week 3, response returns wrong week 7 -> REJECT
    const wrongWeekFetcher = vi.fn<typeof fetch>();
    wrongWeekFetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    wrongWeekFetcher.mockResolvedValueOnce(
      Response.json(statsPayload("avg_dps", { week_number: 7 })),
    );
    await expect(
      probeForeverLogs({
        apiKey: fixtureCredential,
        location,
        metrics: ["avg_dps"],
        weekNumber: 3,
        fetcher: wrongWeekFetcher,
      }),
    ).rejects.toThrow("context validation");

    // 5. Requested phase-wide (weekNumber: null), response returns week_number: 7 -> REJECT
    const unexpectedWeekFetcher = vi.fn<typeof fetch>();
    unexpectedWeekFetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    unexpectedWeekFetcher.mockResolvedValueOnce(
      Response.json(statsPayload("avg_dps", { week_number: 7 })),
    );
    await expect(
      probeForeverLogs({
        apiKey: fixtureCredential,
        location,
        metrics: ["avg_dps"],
        weekNumber: null,
        fetcher: unexpectedWeekFetcher,
      }),
    ).rejects.toThrow("context validation");
  });

  it("rejects mismatched statistics rather than producing a candidate rank", async () => {
    const fetcher = vi.fn<typeof fetch>();
    fetcher.mockResolvedValueOnce(Response.json({ phases: [active] }));
    fetcher.mockResolvedValueOnce(Response.json({ success: true, metric: "avg_dps", phase: 99 }));
    const location = "Test dungeon";
    const request = probeForeverLogs({ apiKey: fixtureCredential, fetcher, location });
    await expect(request).rejects.toThrow("context validation");
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});

function sha256File(content: Buffer | string) {
  return createHash("sha256").update(content).digest("hex");
}

function createManifestFetcher(delayMs = 0) {
  const twoLocPhase = {
    id: 2,
    phase_number: 2,
    name: "Synthetic phase",
    is_active: true,
    locations: [{ location: "Loc A" }, { location: "Loc B" }],
  };
  return vi.fn<typeof fetch>(async (url) => {
    if (delayMs > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
    const parsed = new URL(String(url));
    if (parsed.pathname.endsWith("/phases")) {
      return Response.json({ phases: [twoLocPhase] });
    }
    const location = parsed.searchParams.get("location") ?? "Loc A";
    const metric = parsed.searchParams.get("metric") ?? "avg_dps";
    return Response.json({
      success: true,
      phase: 2,
      phase_name: "Synthetic phase",
      location,
      difficulty: "all",
      bracket: "all",
      damage_mode: "standard",
      week_number: null,
      metric,
      statistics: {
        Hunter: {
          specs: {
            "Beast Mastery": {
              avg: 120,
              median: 110,
              min: 90,
              max: 150,
              total_parses: 25,
              percentiles: {},
            },
          },
        },
        Mage: {
          specs: {
            Arcane: {
              avg: 100,
              median: 100,
              min: 80,
              max: 130,
              total_parses: 25,
              percentiles: {},
            },
          },
        },
      },
    });
  });
}

describe("G1 private receipt overwrite protection (--out-dir)", () => {
  const manifestData = [
    {
      scopeLabel: "Synthetic Dungeon DPS",
      mode: "dungeon",
      role: "dps",
      phase: { number: 2, name: "Synthetic phase" },
      filters: { difficulty: "all", bracket: "all", damageMode: "standard" },
      weekNumber: null,
      levelCap: 60,
      checkedAt: "2026-12-12T10:00:00.000Z",
      officialSourceUrl: "https://worldofwarcraft.blizzard.com/en-us/news/24301455",
      scopeReason: "Synthetic manifest for testing exclusive private receipt retention.",
      locationKind: "dungeon",
      locations: ["Loc A", "Loc B"],
      eligibleSpecs: ["Hunter::Beast Mastery", "Mage::Arcane"],
      excludedSpecs: [],
      sourceTermsReviewed: true,
      scopeVerified: true,
    },
  ];

  async function withTempWorkspace(run: (root: string, manifestPath: string) => Promise<void>) {
    const root = await mkdtemp(join(tmpdir(), "wow-g1-retention-"));
    const manifestPath = join(root, "manifest.json");
    await writeFile(manifestPath, JSON.stringify(manifestData, null, 2), "utf8");
    try {
      await run(root, manifestPath);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }

  it("writes a new unique batch directory with restricted permissions and matching SHA-256", async () => {
    await withTempWorkspace(async (root, manifestPath) => {
      const outDir = join(root, "batch-2026-12-12T110000Z");
      const fetcher = createManifestFetcher();
      const result = await captureWowLiveManifest({
        apiKey: fixtureCredential,
        manifestPath,
        outDir,
        fetcher,
      });

      expect(result.summary).not.toBeNull();
      expect(fetcher).toHaveBeenCalledTimes(4);
      const dirStat = await stat(outDir);
      const bundleStat = await stat(join(outDir, "bundle.json"));
      const provStat = await stat(join(outDir, "provenance.json"));
      expect(dirStat.mode & 0o777).toBe(0o700);
      expect(bundleStat.mode & 0o777).toBe(0o600);
      expect(provStat.mode & 0o777).toBe(0o600);
      await expect(stat(join(outDir, ".capture-in-progress.lock"))).rejects.toThrow();

      const bundleContent = await readFile(join(outDir, "bundle.json"), "utf8");
      const prov = JSON.parse(await readFile(join(outDir, "provenance.json"), "utf8")) as {
        bundleSha256: string;
      };
      expect(sha256File(bundleContent)).toBe(prov.bundleSha256);
      expect(bundleContent).not.toContain(fixtureCredential);
    });
  });

  it("rejects an existing complete batch before fetching and preserves original SHA-256", async () => {
    await withTempWorkspace(async (root, manifestPath) => {
      const outDir = join(root, "existing-complete");
      await mkdir(outDir, { mode: 0o700 });
      const origBundle = '{"reviewed":"bundle"}\n';
      const origProv = '{"reviewed":"provenance"}\n';
      await writeFile(join(outDir, "bundle.json"), origBundle, { mode: 0o600 });
      await writeFile(join(outDir, "provenance.json"), origProv, { mode: 0o600 });
      const origBundleHash = sha256File(origBundle);
      const origProvHash = sha256File(origProv);

      const fetcher = createManifestFetcher();
      await expect(
        captureWowLiveManifest({ apiKey: fixtureCredential, manifestPath, outDir, fetcher }),
      ).rejects.toThrow("Refusing to reuse existing capture directory");
      expect(fetcher).not.toHaveBeenCalled();

      expect(sha256File(await readFile(join(outDir, "bundle.json")))).toBe(origBundleHash);
      expect(sha256File(await readFile(join(outDir, "provenance.json")))).toBe(origProvHash);
    });
  });

  it("rejects existing partial batches (bundle-only, lock-only, empty dir) before fetching and preserves hashes", async () => {
    await withTempWorkspace(async (root, manifestPath) => {
      const cases = [
        { name: "partial-bundle", file: "bundle.json", content: '{"partial":true}\n' },
        { name: "partial-lock", file: ".capture-in-progress.lock", content: '{"pid":1}\n' },
        { name: "empty-existing", file: null, content: null },
      ] as const;

      for (const testCase of cases) {
        const outDir = join(root, testCase.name);
        await mkdir(outDir, { mode: 0o700 });
        let origHash: string | null = null;
        if (testCase.file && testCase.content) {
          await writeFile(join(outDir, testCase.file), testCase.content, { mode: 0o600 });
          origHash = sha256File(testCase.content);
        }

        const fetcher = createManifestFetcher();
        await expect(
          captureWowLiveManifest({ apiKey: fixtureCredential, manifestPath, outDir, fetcher }),
        ).rejects.toThrow("Refusing to reuse existing capture directory");
        expect(fetcher).not.toHaveBeenCalled();

        if (testCase.file && origHash) {
          expect(sha256File(await readFile(join(outDir, testCase.file)))).toBe(origHash);
        }
      }
    });
  });

  it("rejects concurrent capture attempts targeting the same directory without corrupting the winner", async () => {
    await withTempWorkspace(async (root, manifestPath) => {
      const outDir = join(root, "concurrent-batch");
      const fetcherA = createManifestFetcher(15);
      const fetcherB = createManifestFetcher(15);

      const results = await Promise.allSettled([
        captureWowLiveManifest({
          apiKey: fixtureCredential,
          manifestPath,
          outDir,
          fetcher: fetcherA,
        }),
        captureWowLiveManifest({
          apiKey: fixtureCredential,
          manifestPath,
          outDir,
          fetcher: fetcherB,
        }),
      ]);

      const fulfilled = results.filter((entry) => entry.status === "fulfilled");
      const rejected = results.filter(
        (entry): entry is PromiseRejectedResult => entry.status === "rejected",
      );
      expect(fulfilled).toHaveLength(1);
      expect(rejected).toHaveLength(1);
      expect(String(rejected[0]?.reason)).toContain("Refusing to reuse existing capture directory");

      // Loser never invoked fetch; winner produced a verified bundle + provenance pair
      const callCounts = [fetcherA.mock.calls.length, fetcherB.mock.calls.length].sort(
        (a, b) => a - b,
      );
      expect(callCounts).toEqual([0, 4]);

      const bundleContent = await readFile(join(outDir, "bundle.json"), "utf8");
      const prov = JSON.parse(await readFile(join(outDir, "provenance.json"), "utf8")) as {
        bundleSha256: string;
      };
      expect(sha256File(bundleContent)).toBe(prov.bundleSha256);
    });
  });

  it("leaves a failed partial directory locked against same-dir retry while allowing a new unique directory", async () => {
    await withTempWorkspace(async (root, manifestPath) => {
      const failedDir = join(root, "batch-attempt-1");
      const failingFetcher = vi
        .fn<typeof fetch>()
        .mockResolvedValue(new Response("boom", { status: 500 }));
      await expect(
        captureWowLiveManifest({
          apiKey: fixtureCredential,
          manifestPath,
          outDir: failedDir,
          fetcher: failingFetcher,
        }),
      ).rejects.toThrow("HTTP 500");

      const lockHash = sha256File(await readFile(join(failedDir, ".capture-in-progress.lock")));

      // Retrying into the same failed directory must be refused before any network request
      const retryFetcherSameDir = createManifestFetcher();
      await expect(
        captureWowLiveManifest({
          apiKey: fixtureCredential,
          manifestPath,
          outDir: failedDir,
          fetcher: retryFetcherSameDir,
        }),
      ).rejects.toThrow("Refusing to reuse existing capture directory");
      expect(retryFetcherSameDir).not.toHaveBeenCalled();
      expect(sha256File(await readFile(join(failedDir, ".capture-in-progress.lock")))).toBe(
        lockHash,
      );

      // Retrying into a brand-new unique batch directory succeeds cleanly
      const retryDir = join(root, "batch-attempt-2");
      const retryFetcherNewDir = createManifestFetcher();
      const result = await captureWowLiveManifest({
        apiKey: fixtureCredential,
        manifestPath,
        outDir: retryDir,
        fetcher: retryFetcherNewDir,
      });
      expect(result.summary?.bundlePath).toBe(join(retryDir, "bundle.json"));
    });
  });
});

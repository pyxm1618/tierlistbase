import { createHash } from "node:crypto";
import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { ForeverLogsMetric } from "../src/modules/meta-board/domain/forever-logs-data-ranking";
import { probeForeverLogs } from "../src/modules/meta-board/data/forever-logs-live-probe";
import {
  parseWowLiveReview,
  type WowLiveReview,
} from "../src/modules/meta-board/wow/live-performance";

const metricByRole: Record<WowLiveReview["role"], ForeverLogsMetric> = {
  dps: "avg_dps",
  tank: "avg_dtps",
  healer: "avg_hps",
};

type ProbeReceipt = Awaited<ReturnType<typeof probeForeverLogs>>;

function sha256(content: string) {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

async function captureReview(
  review: WowLiveReview,
  cache: Map<string, ProbeReceipt>,
  options: {
    readonly apiKey: string;
    readonly fetcher?: typeof fetch;
    readonly now?: () => Date;
  },
) {
  const metric = metricByRole[review.role];
  const weekNumber = review.weekNumber ?? null;
  const probes = [];
  for (const location of review.locations) {
    const cacheKey = JSON.stringify([location, review.filters, weekNumber, metric]);
    let receipt = cache.get(cacheKey);
    if (!receipt) {
      receipt = await probeForeverLogs({
        apiKey: options.apiKey,
        location,
        filters: review.filters,
        metrics: [metric],
        weekNumber,
        ...(options.fetcher ? { fetcher: options.fetcher } : {}),
        ...(options.now ? { now: options.now() } : {}),
      });
      if (
        receipt.phase.number !== review.phase.number ||
        receipt.phase.name !== review.phase.name
      ) {
        throw new Error("Phase changed or differs from review; no capture output");
      }
      if (receipt.weekNumber !== weekNumber) {
        throw new Error("Response week_number differs from reviewed weekNumber; no capture output");
      }
      cache.set(cacheKey, receipt);
    }
    probes.push(receipt);
  }
  return { review, probes };
}

/**
 * Atomically claim a brand-new private batch directory before any network request is made.
 * Uses non-recursive mkdir + O_EXCL ("wx") lock creation so existing full batches, partial
 * failed batches, and concurrent runs targeting the same directory are rejected without
 * modifying any pre-existing files.
 */
async function claimExclusiveBatchDir(outDir: string, manifestPath: string, startedAt: string) {
  const resolvedOutDir = resolve(outDir);
  await mkdir(dirname(resolvedOutDir), { recursive: true, mode: 0o700 });
  try {
    await mkdir(resolvedOutDir, { recursive: false, mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code === "EEXIST") {
      throw new Error(
        `Refusing to reuse existing capture directory (${resolvedOutDir}). Choose a new unique batch directory to avoid overwriting reviewed or partial receipts.`,
      );
    }
    throw error;
  }
  await chmod(resolvedOutDir, 0o700);
  const lockPath = join(resolvedOutDir, ".capture-in-progress.lock");
  await writeFile(lockPath, JSON.stringify({ pid: process.pid, startedAt, manifestPath }) + "\n", {
    encoding: "utf8",
    mode: 0o600,
    flag: "wx",
  });
  await chmod(lockPath, 0o600);
  return { resolvedOutDir, lockPath };
}

export async function captureWowLiveManifest(input: {
  readonly apiKey: string;
  readonly manifestPath: string;
  readonly outDir?: string;
  readonly fetcher?: typeof fetch;
  readonly now?: () => Date;
}) {
  const raw: unknown = JSON.parse(await readFile(input.manifestPath, "utf8"));
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("Manifest must be a non-empty JSON array of reviewed scope objects");
  }
  const clock = input.now ?? (() => new Date());
  const startedAt = clock().toISOString();
  const reviews = raw.map((entry) =>
    parseWowLiveReview({
      ...(entry as Record<string, unknown>),
      checkedAt: startedAt,
    }),
  );

  // Claim the exclusive output directory BEFORE issuing any API request.
  const claimed = input.outDir
    ? await claimExclusiveBatchDir(input.outDir, input.manifestPath, startedAt)
    : null;

  const cache = new Map<string, ProbeReceipt>();
  const captures = [];
  for (const review of reviews) {
    captures.push(
      await captureReview(review, cache, {
        apiKey: input.apiKey,
        ...(input.fetcher ? { fetcher: input.fetcher } : {}),
        ...(input.now ? { now: input.now } : {}),
      }),
    );
  }
  const finishedAt = clock().toISOString();
  const bundle = {
    source: "Forever Logs",
    sourceUrl: "https://foreverlogs.gg/",
    apiBase: "https://foreverlogs.gg/api/public/v1",
    startedAt,
    capturedAt: finishedAt,
    uniqueRequestCount: cache.size,
    captures,
  };
  const bundleJson = JSON.stringify(bundle, null, 2) + "\n";

  if (!claimed) {
    return { bundleJson, summary: null };
  }

  const bundlePath = join(claimed.resolvedOutDir, "bundle.json");
  await writeFile(bundlePath, bundleJson, { encoding: "utf8", mode: 0o600, flag: "wx" });
  await chmod(bundlePath, 0o600);

  const requestReceipts = [...cache.values()].map((receipt) => ({
    retrievedAt: receipt.retrievedAt,
    phase: receipt.phase,
    location: receipt.selectedLocation,
    filters: receipt.filters,
    verifiedWeekNumber: receipt.weekNumber,
    metrics: receipt.samples.map((sample) => ({
      metric: sample.metric,
      verifiedWeekNumber: sample.verifiedWeekNumber,
      observationCount: sample.observationCount,
    })),
  }));
  const bundleSha256 = sha256(bundleJson);
  const provenance = {
    source: "Forever Logs",
    sourceUrl: "https://foreverlogs.gg/",
    apiBase: "https://foreverlogs.gg/api/public/v1",
    startedAt,
    capturedAt: finishedAt,
    manifestPath: input.manifestPath,
    scopeCount: captures.length,
    uniqueStatisticsRequests: requestReceipts.length,
    bundlePath,
    bundleSha256,
    requests: requestReceipts,
    recomputeCommand: `bun scripts/build-wow-live-board.ts --batch ${bundlePath}`,
  };
  const provenancePath = join(claimed.resolvedOutDir, "provenance.json");
  await writeFile(provenancePath, JSON.stringify(provenance, null, 2) + "\n", {
    encoding: "utf8",
    mode: 0o600,
    flag: "wx",
  });
  await chmod(provenancePath, 0o600);
  await rm(claimed.lockPath);

  return {
    bundleJson,
    summary: {
      event: "wow_live_private_capture_complete" as const,
      startedAt,
      capturedAt: finishedAt,
      scopeCount: captures.length,
      uniqueStatisticsRequests: requestReceipts.length,
      bundlePath,
      provenancePath,
      bundleSha256,
    },
  };
}

function flagValue(args: readonly string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

async function main() {
  const args = process.argv.slice(2);
  const rawApiKey = process.env.FOREVER_LOGS_API_KEY;
  if (!rawApiKey) throw new Error("FOREVER_LOGS_API_KEY is required");
  const apiKey: string = rawApiKey;

  if (args.length === 0) {
    const result = await probeForeverLogs({ apiKey });
    console.log(JSON.stringify(result, null, 2));
  } else if (args.length === 2 && args[0] === "--location" && args[1]) {
    const result = await probeForeverLogs({ apiKey, location: args[1] });
    console.log(JSON.stringify(result, null, 2));
  } else if (args.length === 2 && args[0] === "--review" && args[1]) {
    const input: unknown = JSON.parse(await readFile(args[1], "utf8"));
    const review = parseWowLiveReview(input);
    const captured = await captureReview(review, new Map(), { apiKey });
    // Private capture only. Redirect to a private file, not a commit or public CI log.
    console.log(JSON.stringify(captured, null, 2));
  } else if (args.includes("--manifest")) {
    const manifestPath = flagValue(args, "--manifest");
    if (!manifestPath) throw new Error("--manifest requires a JSON file path");
    const outDir = flagValue(args, "--out-dir");
    const result = await captureWowLiveManifest({
      apiKey,
      manifestPath,
      ...(outDir !== undefined ? { outDir } : {}),
    });
    if (result.summary) {
      // Print only non-sensitive provenance summary (no raw stats, no API key).
      console.log(JSON.stringify(result.summary, null, 2));
    } else {
      // Private capture bundle only. Redirect to a private file, never commit or print in CI.
      console.log(result.bundleJson);
    }
  } else {
    throw new Error(
      "Usage: probe-wow-forever-live-data.ts [--location <name> | --review <file> | --manifest <file> [--out-dir <private-dir>]]",
    );
  }
}

const isEntrypoint =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isEntrypoint) {
  await main();
}

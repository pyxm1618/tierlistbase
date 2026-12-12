import { createHash } from "node:crypto";
import { chmod, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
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

const args = process.argv.slice(2);
const rawApiKey = process.env.FOREVER_LOGS_API_KEY;
if (!rawApiKey) throw new Error("FOREVER_LOGS_API_KEY is required");
const apiKey: string = rawApiKey;

function flagValue(flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

type ProbeReceipt = Awaited<ReturnType<typeof probeForeverLogs>>;

async function captureReview(review: WowLiveReview, cache: Map<string, ProbeReceipt>) {
  const metric = metricByRole[review.role];
  const weekNumber = review.weekNumber ?? null;
  const probes = [];
  for (const location of review.locations) {
    const cacheKey = JSON.stringify([location, review.filters, weekNumber, metric]);
    let receipt = cache.get(cacheKey);
    if (!receipt) {
      receipt = await probeForeverLogs({
        apiKey,
        location,
        filters: review.filters,
        metrics: [metric],
        weekNumber,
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

function sha256(content: string) {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

if (args.length === 0) {
  const result = await probeForeverLogs({ apiKey });
  console.log(JSON.stringify(result, null, 2));
} else if (args.length === 2 && args[0] === "--location" && args[1]) {
  const result = await probeForeverLogs({ apiKey, location: args[1] });
  console.log(JSON.stringify(result, null, 2));
} else if (args.length === 2 && args[0] === "--review" && args[1]) {
  const input: unknown = JSON.parse(await readFile(args[1], "utf8"));
  const review = parseWowLiveReview(input);
  const captured = await captureReview(review, new Map());
  // Private capture only. Redirect to a private file, not a commit or public CI log.
  console.log(JSON.stringify(captured, null, 2));
} else if (args.includes("--manifest")) {
  const manifestPath = flagValue("--manifest");
  if (!manifestPath) throw new Error("--manifest requires a JSON file path");
  const outDir = flagValue("--out-dir");

  const raw: unknown = JSON.parse(await readFile(manifestPath, "utf8"));
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("Manifest must be a non-empty JSON array of reviewed scope objects");
  }
  const cache = new Map<string, ProbeReceipt>();
  const startedAt = new Date().toISOString();
  const captures = [];
  for (const entry of raw) {
    const review = parseWowLiveReview({
      ...(entry as Record<string, unknown>),
      checkedAt: startedAt,
    });
    captures.push(await captureReview(review, cache));
  }
  const finishedAt = new Date().toISOString();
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

  if (outDir) {
    await mkdir(outDir, { recursive: true, mode: 0o700 });
    await chmod(outDir, 0o700);
    const bundlePath = join(outDir, "bundle.json");
    await writeFile(bundlePath, bundleJson, { encoding: "utf8", mode: 0o600 });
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
    const provenance = {
      source: "Forever Logs",
      sourceUrl: "https://foreverlogs.gg/",
      apiBase: "https://foreverlogs.gg/api/public/v1",
      startedAt,
      capturedAt: finishedAt,
      manifestPath,
      scopeCount: captures.length,
      uniqueStatisticsRequests: requestReceipts.length,
      bundlePath,
      bundleSha256: sha256(bundleJson),
      requests: requestReceipts,
      recomputeCommand: `bun scripts/build-wow-live-board.ts --batch ${bundlePath}`,
    };
    const provenancePath = join(outDir, "provenance.json");
    await writeFile(provenancePath, JSON.stringify(provenance, null, 2) + "\n", {
      encoding: "utf8",
      mode: 0o600,
    });
    await chmod(provenancePath, 0o600);
    // Print only non-sensitive provenance summary (no raw stats, no API key).
    console.log(
      JSON.stringify(
        {
          event: "wow_live_private_capture_complete",
          startedAt,
          capturedAt: finishedAt,
          scopeCount: captures.length,
          uniqueStatisticsRequests: requestReceipts.length,
          bundlePath,
          provenancePath,
          bundleSha256: provenance.bundleSha256,
        },
        null,
        2,
      ),
    );
  } else {
    // Private capture bundle only. Redirect to a private file, never commit or print in CI.
    console.log(bundleJson);
  }
} else {
  throw new Error(
    "Usage: probe-wow-forever-live-data.ts [--location <name> | --review <file> | --manifest <file> [--out-dir <private-dir>]]",
  );
}

import { readFile } from "node:fs/promises";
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

async function captureReview(
  review: WowLiveReview,
  cache: Map<string, Awaited<ReturnType<typeof probeForeverLogs>>>,
) {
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
      cache.set(cacheKey, receipt);
    }
    probes.push(receipt);
  }
  return { review, probes };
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
} else if (args.length === 2 && args[0] === "--manifest" && args[1]) {
  const raw: unknown = JSON.parse(await readFile(args[1], "utf8"));
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("Manifest must be a non-empty JSON array of reviewed scope objects");
  }
  const cache = new Map<string, Awaited<ReturnType<typeof probeForeverLogs>>>();
  const checkedAt = new Date().toISOString();
  const captures = [];
  for (const entry of raw) {
    const review = parseWowLiveReview({ ...(entry as Record<string, unknown>), checkedAt });
    captures.push(await captureReview(review, cache));
  }
  const finishedAt = new Date().toISOString();
  // Private capture bundle only. Redirect to a private file, never commit or print in CI.
  console.log(JSON.stringify({ capturedAt: finishedAt, captures }, null, 2));
} else {
  throw new Error(
    "Usage: probe-wow-forever-live-data.ts [--location <name> | --review <file> | --manifest <file>]",
  );
}

import { readFile } from "node:fs/promises";
import { probeForeverLogs } from "../src/modules/meta-board/data/forever-logs-live-probe";
import { parseWowLiveReview } from "../src/modules/meta-board/wow/live-performance";

const args = process.argv.slice(2);
const apiKey = process.env.FOREVER_LOGS_API_KEY;
if (!apiKey) throw new Error("FOREVER_LOGS_API_KEY is required");

if (args.length === 0) {
  const result = await probeForeverLogs({ apiKey });
  console.log(JSON.stringify(result, null, 2));
} else if (args.length === 2 && args[0] === "--location" && args[1]) {
  const result = await probeForeverLogs({ apiKey, location: args[1] });
  console.log(JSON.stringify(result, null, 2));
} else if (args.length === 2 && args[0] === "--review" && args[1]) {
  const input: unknown = JSON.parse(await readFile(args[1], "utf8"));
  const review = parseWowLiveReview(input);
  const probes = [];
  for (const location of review.locations) {
    const receipt = await probeForeverLogs({ apiKey, location, filters: review.filters });
    if (receipt.phase.number !== review.phase.number || receipt.phase.name !== review.phase.name) {
      throw new Error("Phase changed or differs from review; no capture output");
    }
    probes.push(receipt);
  }
  // Private capture only. Redirect to a private file, not a commit or public CI log.
  console.log(JSON.stringify({ review, probes }, null, 2));
} else {
  throw new Error("Usage: probe-wow-forever-live-data.ts [--location <name> | --review <file>]");
}

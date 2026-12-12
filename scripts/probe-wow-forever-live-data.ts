import { probeForeverLogs } from "../src/modules/meta-board/data/forever-logs-live-probe";

const args = process.argv.slice(2);
if (args.length !== 0 && (args.length !== 2 || args[0] !== "--location" || !args[1])) {
  throw new Error("Usage: bun scripts/probe-wow-forever-live-data.ts [--location <exact name>]");
}

const apiKey = process.env.FOREVER_LOGS_API_KEY;
if (!apiKey) throw new Error("FOREVER_LOGS_API_KEY is required");
const location = args[1];
const result = await probeForeverLogs(location === undefined ? { apiKey } : { apiKey, location });
console.log(JSON.stringify(result, null, 2));

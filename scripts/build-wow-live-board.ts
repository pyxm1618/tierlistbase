import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import {
  buildWowLiveBoard,
  diffWowLiveBoards,
  isWowLiveBoardStale,
  parseWowLiveBoards,
  type WowLiveBoard,
} from "../src/modules/meta-board/wow/live-performance";

const args = process.argv.slice(2);

function flagValue(flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

function sha256(content: string) {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

if (args.length === 1 && !args[0]!.startsWith("--")) {
  const input: unknown = JSON.parse(await readFile(args[0]!, "utf8"));
  const board = buildWowLiveBoard(input);
  const validated = parseWowLiveBoards([board]);
  console.log(JSON.stringify(validated[0], null, 2));
} else if (args.includes("--batch")) {
  const batchPath = flagValue("--batch");
  if (!batchPath) throw new Error("--batch requires a path to a private capture bundle");
  const comparePath = flagValue("--compare");
  const writePath = flagValue("--write");

  const bundleText = await readFile(batchPath, "utf8");
  const bundle = JSON.parse(bundleText) as {
    capturedAt?: string;
    captures?: unknown[];
  };
  if (!Array.isArray(bundle.captures) || bundle.captures.length === 0) {
    throw new Error("Capture bundle must contain a non-empty captures array");
  }
  const referenceNow = bundle.capturedAt ? new Date(bundle.capturedAt) : new Date();
  const built: WowLiveBoard[] = bundle.captures.map((entry) =>
    buildWowLiveBoard(entry, referenceNow),
  );
  const validated = parseWowLiveBoards(built);

  let previous: WowLiveBoard[] = [];
  if (comparePath) {
    const existingRaw: unknown = JSON.parse(await readFile(comparePath, "utf8"));
    previous = parseWowLiveBoards(existingRaw);
  }
  const diffs = diffWowLiveBoards(previous, validated);
  const outputJson = JSON.stringify(validated, null, 2) + "\n";

  if (writePath) {
    await writeFile(writePath, outputJson, "utf8");
  }

  const summary = {
    bundleSha256: sha256(bundleText),
    outputSha256: sha256(outputJson),
    boardCount: validated.length,
    staleBoards: validated.filter((board) => isWowLiveBoardStale(board, referenceNow)).length,
    boards: validated.map((board) => ({
      scopeLabel: board.scopeLabel,
      mode: board.mode,
      role: board.role,
      damageMode: board.filters.damageMode,
      weekNumber: board.weekNumber,
      timeWindow: board.timeWindow,
      locations: board.locations.length,
      minCoverageRequired: board.minCoverageRequired,
      fullCoverageSpecs: board.rows.filter((row) => row.coverageStatus === "full").length,
      partialSpecs: board.rows.filter((row) => row.coverageStatus === "partial").length,
      insufficientSpecs: board.rows.filter((row) => row.coverageStatus === "insufficient").length,
      totalParses: board.rows.reduce((sum, row) => sum + row.sampleCount, 0),
    })),
    diffs,
    writtenTo: writePath ?? null,
  };

  console.log(JSON.stringify(summary, null, 2));
} else {
  throw new Error(
    "Usage: bun scripts/build-wow-live-board.ts <review-and-probes.json> | --batch <bundle.json> [--compare <existing.json>] [--write <output.json>]",
  );
}

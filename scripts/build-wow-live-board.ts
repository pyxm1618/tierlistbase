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

  const bundle = JSON.parse(await readFile(batchPath, "utf8")) as {
    capturedAt?: string;
    captures?: unknown[];
  };
  if (!Array.isArray(bundle.captures) || bundle.captures.length === 0) {
    throw new Error("Capture bundle must contain a non-empty captures array");
  }
  const now = new Date();
  const built: WowLiveBoard[] = bundle.captures.map((entry) => buildWowLiveBoard(entry, now));
  const validated = parseWowLiveBoards(built);

  let previous: WowLiveBoard[] = [];
  if (comparePath) {
    const existingRaw: unknown = JSON.parse(await readFile(comparePath, "utf8"));
    previous = parseWowLiveBoards(existingRaw);
  }
  const diffs = diffWowLiveBoards(previous, validated);
  const summary = {
    boardCount: validated.length,
    staleBoards: validated.filter((board) => isWowLiveBoardStale(board, now)).length,
    boards: validated.map((board) => ({
      scopeLabel: board.scopeLabel,
      mode: board.mode,
      role: board.role,
      damageMode: board.filters.damageMode,
      locations: board.locations.length,
      ratedSpecs: board.rows.filter((row) => row.index !== null).length,
      pendingSpecs: board.rows.filter((row) => row.index === null).length,
      totalParses: board.rows.reduce((sum, row) => sum + row.sampleCount, 0),
    })),
    diffs,
    writtenTo: writePath ?? null,
  };

  if (writePath) {
    await writeFile(writePath, JSON.stringify(validated, null, 2) + "\n", "utf8");
  }
  console.log(JSON.stringify(summary, null, 2));
} else {
  throw new Error(
    "Usage: bun scripts/build-wow-live-board.ts <review-and-probes.json> | --batch <bundle.json> [--compare <existing.json>] [--write <output.json>]",
  );
}

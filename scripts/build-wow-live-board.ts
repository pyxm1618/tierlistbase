import { readFile } from "node:fs/promises";
import {
  buildWowLiveBoard,
  parseWowLiveBoards,
} from "../src/modules/meta-board/wow/live-performance";

const path = process.argv[2];
if (!path || process.argv.length !== 3) {
  throw new Error("Usage: bun scripts/build-wow-live-board.ts <review-and-probes.json>");
}
const input: unknown = JSON.parse(await readFile(path, "utf8"));
const board = buildWowLiveBoard(input);
const validated = parseWowLiveBoards([board]);
console.log(JSON.stringify(validated[0], null, 2));

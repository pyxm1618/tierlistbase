import snapshots from "./live-performance-snapshots.json";
import { parseWowLiveBoards } from "./live-performance";

export function getWowLiveBoards() {
  return parseWowLiveBoards(snapshots);
}

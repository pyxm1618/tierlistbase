import { getWowLiveBoards } from "./live-performance-registry";
import type { WowLiveBoard } from "./live-performance";
import { WowLiveDecisionClient } from "./live-decision-client";

export function WowLiveDecisionGuide() {
  let boards: WowLiveBoard[] = [];
  try {
    boards = getWowLiveBoards();
  } catch {
    boards = [];
  }
  return <WowLiveDecisionClient boards={boards} />;
}

/** Date-only fallback check (YYYY-MM-DD). Prefer decisionTransitionStatus for regional server boundaries. */
export function decisionReviewStatus(reviewBy: string, today: string): "dated" | "review-due" {
  return today >= reviewBy ? "review-due" : "dated";
}

export type RegionalWindow = {
  readonly earliestEndUtc: string;
  readonly latestEndUtc: string;
};

export type RegionalReviewState = "dated" | "region-transition" | "review-due";

/**
 * Evaluates a regional reset window against an exact UTC ISO-8601 timestamp.
 * - "dated": before the earliest server region (Asia, UTC+8) ends.
 * - "region-transition": Asia has ended, while later regions (EU UTC+1 / America UTC-5) may still be live.
 * - "review-due": all server regions have passed the scheduled end/maintenance timestamp.
 */
export function decisionTransitionStatus(
  window: RegionalWindow,
  nowIso: string,
): RegionalReviewState {
  const nowMs = Date.parse(nowIso);
  const earliestMs = Date.parse(window.earliestEndUtc);
  const latestMs = Date.parse(window.latestEndUtc);
  if (Number.isNaN(nowMs) || Number.isNaN(earliestMs) || Number.isNaN(latestMs)) {
    throw new Error("Invalid ISO timestamp in regional review window");
  }
  if (nowMs >= latestMs) return "review-due";
  if (nowMs >= earliestMs) return "region-transition";
  return "dated";
}

export type DecisionScheduleInput = {
  readonly reviewBoard: RegionalWindow;
  readonly abyss: RegionalWindow;
  readonly theater: RegionalWindow;
  readonly bosses: RegionalWindow;
  readonly pulls: RegionalWindow;
  readonly comparisons: RegionalWindow;
};

export type DecisionScheduleStatus = {
  readonly [K in keyof DecisionScheduleInput]: RegionalReviewState;
};

/**
 * Evaluates independent regional UTC boundaries across Genshin endgame surfaces.
 * A global version rollover (e.g. 2026-12-15T22:00:00Z) does not expire an independent monthly Theater season.
 */
export function evaluateDecisionSchedule(
  windows: DecisionScheduleInput,
  nowIso: string,
): DecisionScheduleStatus {
  return {
    reviewBoard: decisionTransitionStatus(windows.reviewBoard, nowIso),
    abyss: decisionTransitionStatus(windows.abyss, nowIso),
    theater: decisionTransitionStatus(windows.theater, nowIso),
    bosses: decisionTransitionStatus(windows.bosses, nowIso),
    pulls: decisionTransitionStatus(windows.pulls, nowIso),
    comparisons: decisionTransitionStatus(windows.comparisons, nowIso),
  };
}

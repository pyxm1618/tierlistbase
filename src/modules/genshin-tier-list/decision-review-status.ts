/** The review date is a conservative UTC checkpoint, not a universal regional server end time. */
export function decisionReviewStatus(reviewBy: string, today: string): "dated" | "review-due" {
  return today >= reviewBy ? "review-due" : "dated";
}

export type DecisionScheduleInput = {
  readonly reviewBoard: string;
  readonly abyss: string;
  readonly theater: string;
  readonly bosses: string;
  readonly pulls: string;
  readonly comparisons: string;
};

export type DecisionScheduleStatus = {
  readonly [K in keyof DecisionScheduleInput]: "dated" | "review-due";
};

/**
 * Evaluates independent review checkpoints across Genshin endgame surfaces.
 * A version rollover (e.g. Dec 16) does not automatically expire an independent monthly Theater season.
 */
export function evaluateDecisionSchedule(
  checkpoints: DecisionScheduleInput,
  today: string,
): DecisionScheduleStatus {
  return {
    reviewBoard: decisionReviewStatus(checkpoints.reviewBoard, today),
    abyss: decisionReviewStatus(checkpoints.abyss, today),
    theater: decisionReviewStatus(checkpoints.theater, today),
    bosses: decisionReviewStatus(checkpoints.bosses, today),
    pulls: decisionReviewStatus(checkpoints.pulls, today),
    comparisons: decisionReviewStatus(checkpoints.comparisons, today),
  };
}

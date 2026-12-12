/** The review date is a conservative UTC checkpoint, not an event end time. */
export function decisionReviewStatus(reviewBy: string, today: string): "dated" | "review-due" {
  return today >= reviewBy ? "review-due" : "dated";
}

/**
 * Where Google may put ads.
 *
 * `adsbygoogle.js` is attached from the marketing layout, which also wraps the
 * legal pages and the signed-out shell. That is deliberate: the same script
 * boots the Google consent message, so removing it would remove the consent
 * control. What must not happen is Google injecting ad units onto pages that
 * hold no publisher content.
 *
 * A browser probe of production on 2026-11-30 found an Auto Ads slot holder on
 * `/privacy`, `/terms` and the tier list pages alike. The legal pages are the
 * problem: Google Publisher Policies do not allow ads on screens without
 * publisher content, and legal text is exactly that.
 *
 * So the rule is an explicit allowlist of pages that carry reviewed ranking or
 * editorial content. Anything else — legal, sign-in, account, error and
 * not-found screens — pushes the documented `enable_page_level_ads: false`
 * opt-out before the script runs.
 *
 * The list is exact-match on purpose. A prefix rule would quietly re-admit any
 * future `/privacy/...` or `/account/...` page.
 */
export const adEligiblePaths: readonly string[] = [
  "/",
  "/wow-forever/tier-list",
  "/genshin-impact/tier-list",
  "/zenless-zone-zero/tier-list",
  "/nikke/tier-list",
  "/limbus-company/tier-list",
  "/phantom-blade-zero/tier-list",
  "/dragon-traveler/tier-list",
  "/wild-rift/tier-list",
  "/anime-expeditions/tier-list",
  "/slay-the-spire-2/tier-list",
  "/about",
];

export function normalizeAdPath(pathname: string): string {
  if (!pathname) return "/";
  const withoutQuery = pathname.split("?")[0]?.split("#")[0] ?? pathname;
  const collapsed = withoutQuery.replace(/\/{2,}/g, "/");
  const trimmed = collapsed.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function isAdEligiblePath(pathname: string): boolean {
  return adEligiblePaths.includes(normalizeAdPath(pathname));
}

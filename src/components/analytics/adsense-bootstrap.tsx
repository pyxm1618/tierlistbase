"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { scheduleAdSenseBootstrap } from "@/components/analytics/adsense-scheduling";
import { isAdEligiblePath } from "@/config/adsense.config";

// Kept as a client component on purpose: it attaches the AdSense bootstrap after
// the document has loaded instead of shipping it as an eager `<head>` script
// that competes with the LCP image. See `adsense-scheduling.ts` for the policy.
//
// The pathname decides whether Auto Ads may place units. Pages outside the
// content allowlist — legal, sign-in, account, not-found, error — still load the
// script, because it is what boots the Google consent message, but they queue
// the documented page-level opt-out before the script initialises.
export function AdSenseBootstrap() {
  const pathname = usePathname();
  const autoAds = isAdEligiblePath(pathname ?? "/");

  useEffect(() => scheduleAdSenseBootstrap(window, { autoAds }), [autoAds]);

  return null;
}

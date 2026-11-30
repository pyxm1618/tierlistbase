import type { Metadata } from "next";
import { connection } from "next/server";
import type { ReactNode } from "react";

import { AdSenseBootstrap } from "@/components/analytics/adsense-bootstrap";
import { SiteFooter } from "@/components/navigation/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { siteConfig } from "@/config/site.config";
import { rootMetadata } from "@/platform/seo/root-metadata";

import "../globals.css";

export const metadata: Metadata = rootMetadata();

export default async function LegalLayout({ children }: Readonly<{ children: ReactNode }>) {
  await connection();
  const shouldLoadCmp =
    process.env.APP_ENV === "production" || process.env.CREAT_WEB_E2E_ENABLED_FEATURES === "1";

  return (
    <html lang={siteConfig.defaultLocale}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-2804737462866511" />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        {/*
          The legal shell used to inline `adsbygoogle.js` as an eager <head>
          script, which competed with first paint on pages that carry no ad
          inventory. The shared deferred bootstrap keeps the Google consent
          message available without putting a 295 KiB third-party script on the
          critical path.

          Analytics stays off these pages on purpose: `<AnalyticsBoundary />` is
          deliberately not mounted here, so legal pages never load GA4 or
          Clarity even when consent was granted elsewhere.

          Auto Ads on non-content URLs is NOT handled here. A production probe on
          2026-11-30 showed Google still injects its ad container on /privacy and
          /terms, and the documented `enable_page_level_ads: false` page-level
          flag did not remove it (it added an empty container instead), so that
          change was not shipped. Suppression belongs in the AdSense URL
          exclusions for this site.
        */}
        {shouldLoadCmp ? <AdSenseBootstrap /> : null}
      </body>
    </html>
  );
}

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
          script. That both competed with first paint and let Auto Ads place
          units on pages with no publisher content. The shared bootstrap keeps
          the Google consent message available, defers the third-party script,
          and queues the page-level Auto Ads opt-out for every route in this
          group, since none of them is on the ad allowlist.

          Analytics stays off these pages on purpose: `<AnalyticsBoundary />` is
          deliberately not mounted here, so legal pages never load GA4 or
          Clarity even when consent was granted elsewhere.
        */}
        {shouldLoadCmp ? <AdSenseBootstrap /> : null}
      </body>
    </html>
  );
}

import { describe, expect, it } from "vitest";

import { ADSENSE_CLIENT_ID, attachAdSenseScript } from "@/components/analytics/adsense-scheduling";
import { adEligiblePaths, isAdEligiblePath } from "@/config/adsense.config";
import { routeRegistry } from "@/config/routes.config";

/**
 * A browser probe of production on 2026-11-30 found an Auto Ads slot holder on
 * `/privacy`, `/terms` and the tier list pages alike. These assertions keep ads
 * on pages that carry reviewed content and off the legal and account shell.
 */

type FakeNode = { tag: string; id: string; async: boolean; crossOrigin: string; src: string };

function fakeDocument() {
  const pushed: unknown[] = [];
  const appended: FakeNode[] = [];
  const documentRef = {
    defaultView: {
      adsbygoogle: {
        push: (value: unknown) => {
          pushed.push(value);
        },
      },
    },
    getElementById: () => null,
    querySelector: () => null,
    createElement: (tag: string): FakeNode => ({
      tag,
      id: "",
      async: false,
      crossOrigin: "",
      src: "",
    }),
    head: { append: (node: FakeNode) => void appended.push(node) },
  };
  return { documentRef, pushed, appended };
}

describe("ad eligibility allowlist", () => {
  it("admits the homepage and every indexable tier list", () => {
    expect(isAdEligiblePath("/")).toBe(true);
    for (const path of [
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
    ]) {
      expect(isAdEligiblePath(path), path).toBe(true);
    }
  });

  it("rejects the legal, account and auth shell", () => {
    for (const path of [
      "/privacy",
      "/terms",
      "/acceptable-use",
      "/refund-policy",
      "/contact",
      "/account-deletion",
      "/sign-in",
      "/account",
      "/account/security",
      "/account/billing",
      "/account/deleted",
      "/checkout/return",
      "/wow-forever/vanguard",
      "/this-route-does-not-exist",
    ]) {
      expect(isAdEligiblePath(path), path).toBe(false);
    }
  });

  it("normalises trailing slashes, duplicate slashes and query strings", () => {
    expect(isAdEligiblePath("/wild-rift/tier-list/")).toBe(true);
    expect(isAdEligiblePath("/wild-rift//tier-list")).toBe(true);
    expect(isAdEligiblePath("/wild-rift/tier-list?role=jungle")).toBe(true);
    expect(isAdEligiblePath("/privacy/")).toBe(false);
    expect(isAdEligiblePath("")).toBe(true);
  });

  it("stays in step with the route registry", () => {
    const indexable = routeRegistry.routes
      .filter((entry) => entry.class === "public_indexable")
      .map((entry) => entry.route)
      .sort();
    expect([...adEligiblePaths].sort()).toEqual(indexable);

    for (const path of adEligiblePaths) {
      expect(routeRegistry.get(path).class, path).toBe("public_indexable");
    }
  });
});

describe("Auto Ads page-level opt-out", () => {
  it("queues enable_page_level_ads:false when the page is not ad eligible", () => {
    const { documentRef, pushed, appended } = fakeDocument();

    attachAdSenseScript(documentRef as unknown as Document, { autoAds: false });

    expect(appended).toHaveLength(1);
    expect(pushed).toEqual([{ google_ad_client: ADSENSE_CLIENT_ID, enable_page_level_ads: false }]);
  });

  it("still loads the script so the Google consent message can boot", () => {
    const { documentRef, appended } = fakeDocument();

    attachAdSenseScript(documentRef as unknown as Document, { autoAds: false });

    expect(appended[0]?.src).toContain("pagead2.googlesyndication.com");
    expect(appended[0]?.src).toContain(ADSENSE_CLIENT_ID);
    expect(appended[0]?.async).toBe(true);
  });

  it("leaves Auto Ads untouched on content pages", () => {
    const { documentRef, pushed, appended } = fakeDocument();

    attachAdSenseScript(documentRef as unknown as Document, { autoAds: true });

    expect(appended).toHaveLength(1);
    expect(pushed).toEqual([]);
  });
});

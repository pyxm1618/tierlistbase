import { describe, expect, it } from "vitest";

import {
  buildContentSecurityPolicy,
  vanguardR2UploadOrigin,
} from "@/platform/security/content-security-policy";

describe("buildContentSecurityPolicy", () => {
  it("allows only nonce-authorized inline scripts without unsafe-inline", () => {
    const csp = buildContentSecurityPolicy({
      nonce: "nonce-value",
      development: false,
      production: true,
      analytics: { ga4: false, clarity: false },
      turnstile: false,
      cmp: false,
    });

    const scriptDirective = csp.match(/(?:^|; )script-src ([^;]+)/)?.[1] ?? "";
    expect(scriptDirective).toContain("'self'");
    expect(scriptDirective).toContain("'nonce-nonce-value'");
    expect(scriptDirective).toContain("https://pagead2.googlesyndication.com");
    expect(scriptDirective).toContain("https://fundingchoicesmessages.google.com");
    expect(scriptDirective).not.toContain("'unsafe-inline'");
    expect(scriptDirective).not.toContain("'unsafe-eval'");
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("admits only enabled third-party analytics and Turnstile origins", () => {
    const csp = buildContentSecurityPolicy({
      nonce: "test-nonce",
      development: true,
      production: false,
      analytics: { ga4: true, clarity: true },
      turnstile: true,
      cmp: false,
    });

    expect(csp).toContain("https://www.googletagmanager.com");
    expect(csp).toContain("https://www.google-analytics.com");
    expect(csp).toContain("https://region1.google-analytics.com");
    expect(csp).toContain("https://www.clarity.ms");
    expect(csp).toContain("https://scripts.clarity.ms");
    expect(csp).toContain("https://*.clarity.ms");
    expect(csp).toContain("https://challenges.cloudflare.com");
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).not.toContain("upgrade-insecure-requests");
  });

  it("configures strict img-src with allowed media origin and no wildcard or bare scheme", () => {
    const csp = buildContentSecurityPolicy({
      nonce: "test-nonce",
      development: false,
      production: true,
      analytics: { ga4: true, clarity: true },
      turnstile: false,
      cmp: false,
    });

    const imageDirective = csp.match(/(?:^|; )img-src ([^;]+)/)?.[1] ?? "";
    const tokens = imageDirective.split(/\s+/).filter(Boolean);

    expect(tokens).toContain("'self'");
    expect(tokens).toContain("data:");
    expect(tokens).toContain("blob:");
    expect(tokens).toContain("https://media.tierlistbase.com");
    // The Slay the Spire 2 mirror is no longer loaded, so its hosts are gone too.
    expect(tokens).not.toContain("https://spire-codex.com");
    expect(tokens).not.toContain("https://cdn.spire-codex.com");

    expect(tokens).not.toContain("*");
    expect(tokens).not.toContain("https:");
    expect(tokens).not.toContain("http:");

    for (const token of tokens) {
      if (token === "'self'" || token === "data:" || token === "blob:") continue;
      expect(token).toMatch(/^https:\/\/[a-zA-Z0-9.*-]+\.[a-zA-Z]{2,}/);
    }
  });
});

describe("Vanguard R2 upload CSP", () => {
  it("allows only the configured private bucket-qualified R2 origin", () => {
    const accountId = "a".repeat(32);
    const uploadOrigin = vanguardR2UploadOrigin(accountId, "tierlistbase-vanguard-private");
    expect(uploadOrigin).toBe(
      `https://tierlistbase-vanguard-private.${accountId}.r2.cloudflarestorage.com`,
    );

    const csp = buildContentSecurityPolicy({
      nonce: "vanguard-nonce",
      development: false,
      production: true,
      analytics: { ga4: false, clarity: false },
      turnstile: false,
      cmp: false,
      vanguard: { uploadOrigin },
    });
    const connectDirective = csp.match(/(?:^|; )connect-src ([^;]+)/)?.[1] ?? "";
    const tokens = connectDirective.split(/\s+/).filter(Boolean);

    expect(tokens).toContain(uploadOrigin);
    expect(tokens).not.toContain(`https://${accountId}.r2.cloudflarestorage.com`);
    expect(tokens).not.toContain("https://*.r2.cloudflarestorage.com");
    expect(tokens).not.toContain("https://r2.cloudflarestorage.com");
    expect(vanguardR2UploadOrigin(accountId, "unrelated.example.com")).toBeUndefined();
    expect(
      vanguardR2UploadOrigin("not-an-account", "tierlistbase-vanguard-private"),
    ).toBeUndefined();
  });
});

describe("Google consent message origins", () => {
  const base = {
    nonce: "nimble-nonce",
    development: false,
    production: true,
    analytics: { ga4: false, clarity: false },
    turnstile: false,
  } as const;

  it("admits the verified Google Fonts style and font origins when the CMP loads", () => {
    const csp = buildContentSecurityPolicy({ ...base, cmp: true });
    const styleDirective = csp.match(/(?:^|; )style-src ([^;]+)/)?.[1] ?? "";
    const fontDirective = csp.match(/(?:^|; )font-src ([^;]+)/)?.[1] ?? "";

    expect(styleDirective.split(/\s+/)).toContain("https://fonts.googleapis.com");
    expect(fontDirective.split(/\s+/)).toContain("https://fonts.gstatic.com");
    // The allowance stays a single explicit origin, never a Google wildcard.
    expect(styleDirective).not.toContain("*.googleapis.com");
    expect(fontDirective).not.toContain("*.gstatic.com");
  });

  it("keeps the fonts origins out when the CMP is not loaded", () => {
    const csp = buildContentSecurityPolicy({ ...base, cmp: false });
    expect(csp).not.toContain("fonts.googleapis.com");
    expect(csp).not.toContain("fonts.gstatic.com");
  });
});

export type ContentSecurityPolicyInput = Readonly<{
  nonce: string;
  development: boolean;
  production: boolean;
  analytics: Readonly<{ ga4: boolean; clarity: boolean }>;
  turnstile: boolean;
  /**
   * True when the page loads `adsbygoogle.js`, which is also what pulls in the
   * Google FundingChoices consent message. That message renders inline in the
   * publisher document (not in a frame), so its stylesheet and web fonts are
   * governed by this policy.
   */
  cmp: boolean;
  vanguard?: { uploadOrigin?: string | undefined };
}>;

export function vanguardR2UploadOrigin(
  accountId: string | undefined,
  privateBucket: string | undefined,
): string | undefined {
  const account = accountId?.trim() ?? "";
  const bucket = privateBucket?.trim() ?? "";
  if (!/^[a-f0-9]{32}$/.test(account)) return undefined;
  if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket)) return undefined;
  return `https://${bucket}.${account}.r2.cloudflarestorage.com`;
}

export function buildContentSecurityPolicy(input: ContentSecurityPolicyInput): string {
  if (!input.nonce.trim()) throw new Error("CSP nonce is required");

  const turnstileOrigin = "https://challenges.cloudflare.com";
  const cmpScriptOrigins = [
    "https://pagead2.googlesyndication.com",
    "https://fundingchoicesmessages.google.com",
    "https://*.adtrafficquality.google",
  ];
  const cmpConnectOrigins = [
    "https://pagead2.googlesyndication.com",
    "https://fundingchoicesmessages.google.com",
    "https://*.adtrafficquality.google",
    "https://adtrafficquality.google",
    "https://googleads.g.doubleclick.net",
    "https://*.google.com",
  ];
  const cmpFrameOrigins = [
    "https://fundingchoicesmessages.google.com",
    "https://googleads.g.doubleclick.net",
    "https://*.adtrafficquality.google",
    "https://*.google.com",
  ];
  const cmpImageOrigins = [
    "https://pagead2.googlesyndication.com",
    "https://fundingchoicesmessages.google.com",
    "https://*.adtrafficquality.google",
    "https://adtrafficquality.google",
    "https://*.google.com",
    "https://googleads.g.doubleclick.net",
  ];
  // Verified against the live consent message on 2026-11-30 with Google's
  // documented `?fc=alwaysshow` trigger. The message pulls one stylesheet from
  // fonts.googleapis.com and its woff2 files from fonts.gstatic.com; without
  // these two origins the browser blocked 1 stylesheet and 24 font files.
  // No other origin was blocked, so nothing else is admitted.
  const cmpStyleOrigins = ["https://fonts.googleapis.com"];
  const cmpFontOrigins = ["https://fonts.gstatic.com"];

  const scriptSources = [
    "'self'",
    `'nonce-${input.nonce}'`,
    ...(input.development ? ["'unsafe-eval'"] : []),
    ...(input.vanguard ? ["'wasm-unsafe-eval'"] : []),
    ...cmpScriptOrigins,
    ...(input.analytics.ga4 ? ["https://www.googletagmanager.com"] : []),
    ...(input.analytics.clarity ? ["https://www.clarity.ms", "https://scripts.clarity.ms"] : []),
    ...(input.turnstile ? [turnstileOrigin] : []),
  ];
  const connectSources = [
    "'self'",
    ...(input.vanguard?.uploadOrigin ? [input.vanguard.uploadOrigin] : []),
    ...cmpConnectOrigins,
    ...(input.analytics.ga4
      ? ["https://www.google-analytics.com", "https://region1.google-analytics.com"]
      : []),
    ...(input.analytics.clarity ? ["https://*.clarity.ms"] : []),
    ...(input.turnstile ? [turnstileOrigin] : []),
  ];
  const imageSources = [
    "'self'",
    "data:",
    "blob:",
    "https://media.tierlistbase.com",
    "https://spire-codex.com",
    "https://cdn.spire-codex.com",
    "https://startupfa.me",
    "https://www.betterlaunch.co",
    "https://shipstry.com",
    "https://statics.startupbase.io",
    "https://findly.tools",
    "https://firstlook.tools",
    "https://twelve.tools",
    "https://www.codehype.ai",
    "https://assets.bestsky.tools",
    "https://launchkiwi.com",
    "https://launchbuck.com",
    "https://www.founder.best",
    "https://saascubes.com",
    "https://sumodir.com",
    "https://tooldirs.com",
    "https://hicyou.com",
    "https://smollaunch.com/badges/featured-dark.svg",
    ...cmpImageOrigins,
    ...(input.analytics.ga4 ? ["https://www.google-analytics.com"] : []),
    ...(input.analytics.clarity ? ["https://*.clarity.ms"] : []),
  ];
  const frameSources = [
    "'self'",
    ...cmpFrameOrigins,
    ...(input.turnstile ? [turnstileOrigin] : []),
  ];
  const styleSources = ["'self'", "'unsafe-inline'", ...(input.cmp ? cmpStyleOrigins : [])];
  const fontSources = ["'self'", "data:", ...(input.cmp ? cmpFontOrigins : [])];

  return [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    `style-src ${styleSources.join(" ")}`,
    `img-src ${imageSources.join(" ")}`,
    `font-src ${fontSources.join(" ")}`,
    `connect-src ${connectSources.join(" ")}`,
    `frame-src ${frameSources.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "worker-src 'self' blob:",
    ...(input.production ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

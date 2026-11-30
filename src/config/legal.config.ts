import type { LegalConfig } from "@/platform/legal/types";

export const legalConfig = {
  releaseStatus: "reviewed",
  operator: {
    legalName: "Wang Yufei",
    establishment: "People's Republic of China",
    supportEmail: "support@tierlistbase.com",
  },
  dataCategories: [
    "Google account identity and session data; historical Vanguard public text, optional image, inscription and report records retained from the Vanguard event that closed on 4 November 2026",
    "request, network, and security metadata processed by hosting/security infrastructure",
    "support correspondence only when a visitor chooses to email the published support address",
    "optional analytics event and session-interaction data only when a visitor explicitly consents",
  ],
  authMethods: ["Google OAuth through the existing TierListBase account system"],
  processors: [
    {
      name: "Google OAuth",
      purpose: "Google account sign-in and identity verification for TierListBase accounts.",
      privacyUrl: "https://policies.google.com/privacy",
    },
    {
      name: "Google Advertising & Privacy Messaging",
      purpose:
        "Google advertising and privacy-consent infrastructure. TierListBase loads Google publisher code on its public pages so that Google can serve advertising there, and loads Google privacy messaging so visitors can accept or refuse advertising and analytics choices. Google may receive technical request, browser, device, network and cookie information needed to serve and measure advertising, present and record consent, and prevent fraud or abuse.",
      privacyUrl: "https://policies.google.com/privacy",
    },
    {
      name: "Resend",
      purpose: "Transactional system and Vanguard report notification email delivery.",
      privacyUrl: "https://resend.com/legal/privacy-policy",
    },
    {
      name: "Cloudflare",
      purpose:
        "Cloudflare Workers hosting, edge delivery/security, private R2 uploads and approved image storage, and Workers AI automated image screening. Cloudflare may process request and security metadata needed to deliver and protect the site.",
      privacyUrl: "https://www.cloudflare.com/privacypolicy/",
    },
    {
      name: "Neon",
      purpose:
        "PostgreSQL hosting for TierListBase game, ranking and evidence data, existing Google account/session records, Vanguard inscriptions, holds, media metadata and reports. Images are stored in Cloudflare R2, not as database binaries.",
      privacyUrl: "https://neon.com/privacy-policy",
    },
    {
      name: "Dynadot",
      purpose:
        "Email hosting for support correspondence voluntarily sent to support@tierlistbase.com.",
    },
    {
      name: "Google Analytics",
      purpose: "Optional website analytics loaded only after explicit visitor consent.",
      privacyUrl: "https://policies.google.com/privacy",
    },
    {
      name: "Microsoft Clarity",
      purpose:
        "Optional session analytics and interaction measurement loaded only after explicit visitor consent.",
      privacyUrl: "https://privacy.microsoft.com/privacystatement",
    },
  ],
  paymentModel: "none",
  oneTimePurchases: false,
  subscriptions: false,
  credits: false,
  refundPolicy: {
    summary:
      "TierListBase V1 is a free, publicly accessible information service without paid tiers, subscriptions, or digital credits. No payment processing is enabled.",
    cancellationSummary:
      "No paid subscriptions exist on TierListBase V1. Recurring billing and subscription mechanisms are disabled.",
  },
  subscriptionTerms: null,
  retentionRules: [
    {
      category: "Vanguard pending images",
      period: "24-hour R2 pending-prefix lifecycle",
      basis: "temporary upload validation and automated screening",
    },
    {
      category: "Completed Vanguard inscriptions",
      period:
        "retained as the record of a closed event, subject to privacy, legal and moderation removal",
      basis:
        "the inscription was requested by its author for the Vanguard tribute; neutral Seat identity is retained after removal",
    },
    {
      category: "infrastructure request and security metadata",
      period:
        "no fixed public period is asserted; retention depends on verified provider configuration and operational need",
      basis: "site delivery, security, abuse prevention, and troubleshooting",
    },
  ],
  accountDeletion: {
    enabled: true,
    summary:
      "Use the existing Account security and account deletion flow, or contact support for privacy or legal removal. Any Vanguard text and images you submitted are removed or hidden; the account binding is detached. The Seat and Seat ID remain recorded as an Unavailable Plate and are never reassigned.",
  },
  internationalTransfers:
    "TierListBase uses infrastructure providers that operate internationally. This notice does not claim that request or security metadata remains in a single country or region.",
  documents: {
    privacy: { version: "1.4", effectiveDate: "2026-11-30", reviewStatus: "reviewed" },
    terms: { version: "1.4", effectiveDate: "2026-11-30", reviewStatus: "reviewed" },
    acceptable_use: { version: "1.2", effectiveDate: "2026-10-19", reviewStatus: "reviewed" },
    refund_policy: { version: "1.0", effectiveDate: "2026-10-09", reviewStatus: "reviewed" },
    account_deletion: { version: "1.2", effectiveDate: "2026-10-19", reviewStatus: "reviewed" },
  },
  content: {
    privacy: [
      {
        heading: "Vanguard images and reports",
        paragraphs: [
          "Selected images are cropped and normalized, screened automatically by Cloudflare Workers AI, and published only after approval. Metadata such as EXIF and GPS is removed. Private pending R2 objects have a 24-hour deletion lifecycle; completed inscriptions used separate storage. The public Monument page was retired on 5 November 2026 and now returns a 410 Gone response, so stored inscriptions are no longer published through it; the underlying records are retained and remain subject to privacy, legal and moderation removal.",
          "Reports contain a fixed reason, Seat ID, timestamp and public Seat link and notify support through Resend. A single report does not automatically hide content. Approved images and public text may be hidden or deleted for policy, privacy or legal reasons.",
        ],
      },
      {
        heading: "Scope and service status",
        paragraphs: [
          "TierListBase provides public game rankings and tier-list analysis. Browsing every ranking page is public and requires no account. The Vanguard tribute ran as a time-limited community event: it closed on 4 November 2026, new Seat claims are no longer accepted, and the public Monument page has been retired. Records created during the event are retained as described below, and the account deletion flow continues to apply to them. Sign-in remains available for account management only. Vanguard seats were free; no payments, subscriptions or credits are required for anything on this site. In production, TierListBase loads Google advertising and privacy-consent infrastructure on public marketing and content pages so that Google can serve advertising and so visitors can manage their privacy choices. Optional Google Analytics (GA4) and Microsoft Clarity analytics are available only if a visitor grants explicit consent.",
        ],
      },
      {
        heading: "Information processed",
        paragraphs: [
          "When you request a page, hosting and security infrastructure may process technical information needed to deliver and protect the service, such as IP address, request and routing metadata, browser or user-agent information, timestamps, and security signals. Google sign-in creates an account and session. Vanguard stores a separately chosen public name, faction, class, optional guild, battle cry, optional image and permanent Seat ID. Your Google name and email are not automatically used as a public Vanguard Name.",
          "The Contact page is a mailto link, not a web form. If you choose to send an email to the published support address, the sender details and content you include in that email are processed as support correspondence outside the website form flow.",
        ],
      },
      {
        heading: "Why this information is processed",
        paragraphs: [
          "Technical request and security information is used to deliver pages, maintain service reliability, prevent abuse, investigate errors, and protect the service.",
          "Account and session information supports Google sign-in, the global one-account-one-seat rule and account security. Submitted Vanguard text and approved images support the public Monument, Focus, Seal and Seat sharing; image screening and reports support content safety and privacy removal.",
          "Support correspondence is used only to receive and respond to the message and for related operational or legal record-keeping where necessary.",
        ],
      },
      {
        heading: "Infrastructure providers",
        paragraphs: [
          "Cloudflare provides Cloudflare Workers hosting, edge delivery/security, private R2 uploads and approved image storage, and Workers AI automated image screening. Cloudflare processes end-user request and security metadata as part of delivering and protecting the site.",
          "Neon provides the production PostgreSQL database used for game, ranking, source, and evidence data. The same database also stores existing account and session records, Vanguard inscriptions, holds, image metadata and reports.",
          "Dynadot provides email hosting for support correspondence voluntarily sent to support@tierlistbase.com. Dynadot is not used to process general website visits.",
          "Google provides OAuth sign-in. Cloudflare R2 stores images, Workers AI screens images before public display, and Resend delivers system and report notifications. These functional services are separate from optional consent-based analytics.",
        ],
      },
      {
        heading: "Cookies and browser storage",
        paragraphs: [
          "TierListBase uses necessary account session cookies. Vanguard may store text drafts across Google sign-in and music preferences in your browser. If you choose to allow optional analytics, Google Analytics and Microsoft Clarity may set analytics measurement cookies, and your consent choice is stored in local browser storage. If analytics consent is declined or withdrawn, analytics cookies are removed and the consent choice remains stored locally so the site can remember your preference.",
          "Cloudflare security features may set strictly necessary security or challenge cookies when needed to protect or deliver the site. The exact cookie depends on the Cloudflare protection feature triggered. TierListBase does not use those cookies for advertising or behavioral profiling.",
        ],
      },
      {
        heading: "Analytics and advertising",
        paragraphs: [
          "Optional Google Analytics (GA4) and Microsoft Clarity are available on TierListBase public pages only after explicit visitor consent. If consent is not granted, or if it is withdrawn, these analytics providers are not loaded. Clarity is used for session and interaction analytics, while GA4 is used for aggregate website measurement.",
          "TierListBase is supported by advertising. It publishes Google publisher verification and authorization metadata, including ads.txt, embeds the Google AdSense tag on public pages, and serves advertising supplied by Google and its advertising partners on those pages. Google, as a third-party vendor, uses cookies to serve ads on this site. Google's use of advertising cookies enables it and its partners to serve ads to visitors based on their visit to this and other sites. Visitors can opt out of personalized advertising through Google Ads Settings, and can review or change their consent choice at any time with the Privacy & cookie settings control.",
          "Third-party advertising technology providers involved in serving ads may place or read cookies in a visitor's browser, or use web beacons, IP addresses, browser or device identifiers, and similar technologies to deliver and measure advertising, limit how often an ad is shown, prevent fraud or abuse, manage consent, provide publisher functionality, and produce reporting or measurement. Advertising cookies are only set where the applicable consent choice allows them, and visitors in regions covered by the Google EU user consent policy are asked before advertising or analytics storage is used.",
          "Where consent is applicable, visitors can manage their choices through the existing Privacy & cookie settings control. Any future activation of commercial advertising requires review of the then-current provider configuration, disclosures, and consent controls before activation.",
        ],
      },
      {
        heading: "Retention and international processing",
        paragraphs: [
          "TierListBase does not publish an unverified fixed retention period for infrastructure logs or optional analytics data. Request, security, and consent-based analytics data may be retained according to the applicable provider configuration and policies, subject to applicable requirements.",
          "Cloudflare operates global infrastructure, and infrastructure providers may process data in more than one country according to their service configuration and contractual terms. TierListBase therefore does not claim that request or security metadata remains only in the UK, EEA, or any other single region.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Where applicable data-protection law gives you rights in relation to personal information, those rights may include access, rectification, erasure, restriction, objection, portability where applicable, withdrawal of consent where processing is based on consent, and the right to complain to the relevant supervisory authority. These rights are subject to the conditions and exceptions in the applicable law.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "TierListBase is operated by Wang Yufei, an individual established in the People's Republic of China. Privacy or support questions may be sent to support@tierlistbase.com.",
        ],
      },
    ],
    terms: [
      {
        heading: "Vanguard display license",
        paragraphs: [
          "You retain rights in your uploaded content and confirm that you have the right to submit it. You grant TierListBase a non-exclusive license to store, normalize, screen and display your submitted text and images in the Monument, Focus and Vanguard Seal and related Seat sharing, subject to applicable removal rights. Vanguard is an unofficial community tribute and is not affiliated with, endorsed by, or sponsored by Blizzard Entertainment.",
        ],
      },
      {
        heading: "Service overview",
        paragraphs: [
          "TierListBase provides public game ranking, tier-list, comparison, and analysis pages across supported games. The service combines reviewed source material, performance data where available, and TierListBase editorial analysis.",
        ],
      },
      {
        heading: "Informational service and ranking limitations",
        paragraphs: [
          "Tier lists, scores, tier placements, explanations, and change records are informational analysis, not official game guidance or a guarantee of in-game results. Rankings depend on the stated methodology, version, sample coverage, available evidence, and editorial assumptions, all of which may change.",
        ],
      },
      {
        heading: "Third-party sources and links",
        paragraphs: [
          "TierListBase may cite or link to third-party sources, including game publishers, Forever Logs, and other documented evidence sources. Source links and attribution identify where evidence came from; they do not transfer ownership of third-party material to TierListBase or make TierListBase responsible for the availability, accuracy, or terms of external sites.",
          "Where a third-party source imposes attribution, access, redistribution, or other usage conditions, those conditions remain applicable independently of these Terms.",
        ],
      },
      {
        heading: "Intellectual property and non-affiliation",
        paragraphs: [
          "TierListBase original analysis, ranking presentation, and original site content are distinct from third-party game intellectual property. Game names, character names, class and specialization names, trademarks, logos, icons, artwork, and other publisher-owned material remain the property of their respective rights holders.",
          "Genshin Impact and related intellectual property are owned by COGNOSPHERE PTE. LTD. and its licensors. World of Warcraft, Warcraft, Blizzard, and related intellectual property are owned by Blizzard Entertainment, Inc. and its licensors. TierListBase is an independent third-party site and is not affiliated with, sponsored by, or endorsed by COGNOSPHERE, HoYoverse, Blizzard Entertainment, or Forever Logs.",
        ],
      },
      {
        heading: "Accounts and closed Vanguard event",
        paragraphs: [
          "Browsing is public and needs no account. Google sign-in remains available for account management. The Vanguard tribute closed on 4 November 2026: new Seat claims are not accepted, a completed inscription could not be edited by its participant, and each account could hold only one completed Seat. Records from the event are retained and remain covered by the account deletion flow.",
        ],
      },
      {
        heading: "Availability and changes",
        paragraphs: [
          "TierListBase may update rankings, evidence, methodology, pages, or service availability as the product and source material change. No fixed uptime, permanent availability, or permanent preservation of any ranking is promised.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "You must not use TierListBase to violate applicable law, interfere with site security or availability, distribute malware, bypass access controls, or perform abusive automated traffic. The separate Acceptable Use Policy provides the current baseline restrictions.",
        ],
      },
      {
        heading: "Disclaimers and liability",
        paragraphs: [
          "To the extent permitted by applicable law, TierListBase is provided on an as-available basis without a warranty that rankings, source links, third-party data, or service availability will always be complete, current, accurate, or uninterrupted.",
          "To the extent permitted by applicable law, TierListBase is not responsible for losses arising solely from reliance on a ranking, a third-party source changing or becoming unavailable, or temporary service interruption. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "TierListBase is operated by Wang Yufei, an individual established in the People's Republic of China. Questions about these Terms may be sent to support@tierlistbase.com.",
        ],
      },
    ],
    acceptable_use: [
      {
        heading: "Vanguard content",
        paragraphs: [
          "Do not submit sexual or graphic content, hate, harassment, impersonation, unlawful or abusive material, private sensitive information, spam, advertising, QR codes or offsite promotion. Text must be plain text without URLs, email addresses, phone numbers or Discord invitations. Content is screened automatically and may be reported, hidden or deleted. A removed Seat is never reassigned.",
        ],
      },
      {
        heading: "Baseline restrictions",
        paragraphs: [
          "Do not use the service to violate applicable law, disrupt infrastructure availability, circumvent security controls, distribute malware, or perform abusive denial-of-service queries.",
        ],
      },
    ],
    refund_policy: [
      {
        heading: "Free service status",
        paragraphs: [
          "TierListBase V1 has no enabled paid product, subscription, or token purchase. All features are free and unmonetized.",
        ],
      },
    ],
    account_deletion: [
      {
        heading: "Deleting your account",
        paragraphs: [
          "Use Account → Security and account deletion, or contact support@tierlistbase.com for privacy or legal removal. Account deletion detaches your account from the inscription and removes or hides public personal text and images. Public media is revoked and its CDN cache purged. The Seat and Seat ID remain as a neutral Unavailable Plate and are never released or reassigned.",
        ],
      },
    ],
  },
} as const satisfies LegalConfig;

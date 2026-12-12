// Content facts and editorial evidence are deliberately independent of the October ranking archive.
// The update date describes the catalog and recruitment schedule, never a new tier-list version.
export const catalogObservedOn = "2026-12-12";
export const catalogContentUpdate = "December 3 winter update / December 10 release";
export const catalogSources = {
  anniversary:
    "https://press.levelinfinite.com/THE-BATTLE-FOR-HUMANITYS-FUTURE-ESCALATES-AS-GODDESS-OF-VICTORY-NIKKE-",
  anniversaryRules: "https://nikke.gg/october-29-patch-notes/",
  winter:
    "https://press.levelinfinite.com/en-US/HAVE-YOURSELF-A-NIKKE-LITTLE-CHRISTMAS---GODDESS-OF-VICTORY-NIKKE-UNWR",
  winterRules: "https://nikke.gg/december-3-patch-notes/",
  catalog: "https://enikk.app/characters",
  sdk: "https://github.com/Sancti0n/nikke-utils/blob/71cdf67cdfc30d98e0f18be6f3d5c34e0642216d/src/data/characters.js",
} as const;

type Addition = {
  slug: string;
  name: string;
  releasedOn: string;
  burst: string;
  cooldown: "20s" | "40s";
  element: "Fire" | "Wind" | "Iron";
  weapon: "AR" | "MG" | "RL" | "SR";
  classType: "Attacker" | "Supporter";
  manufacturer: "Pilgrim" | "Elysion" | "Tetra";
  availability: "Standard" | "Limited" | "Event / Welfare";
  acquisition: string;
  summary: string;
  burstNote: string;
  roles: readonly string[];
  sources: readonly string[];
};

export const catalogAdditions: readonly Addition[] = [
  {
    slug: "marian-queen",
    name: "Marian: Queen",
    releasedOn: "2026-10-29",
    burst: "Burst III",
    cooldown: "40s",
    element: "Fire",
    weapon: "MG",
    classType: "Attacker",
    manufacturer: "Pilgrim",
    availability: "Standard",
    acquisition: "Ordinary Recruit and molds from December 3; not the tutorial pool.",
    summary:
      "Fire damage dealer with multi-target attacks. Consider her for fire-weak waves and raids.",
    burstNote: "Alternate her 40s Burst III with a second damage dealer.",
    roles: ["Damage", "Wave clear"],
    sources: [
      catalogSources.sdk,
      catalogSources.anniversary,
      catalogSources.winterRules,
      "https://nikke.gg/4th-anniversary-livestream-summary/",
    ],
  },
  {
    slug: "rapunzel-sanctuary",
    name: "Rapunzel: Sanctuary",
    releasedOn: "2026-10-29",
    burst: "Burst II",
    cooldown: "20s",
    element: "Fire",
    weapon: "RL",
    classType: "Supporter",
    manufacturer: "Pilgrim",
    availability: "Event / Welfare",
    acquisition:
      "Anniversary distribution ended November 19. Spare bodies are not a way to acquire the first copy.",
    summary: "Provides healing and shields, with additional support for allies in Into the Fray.",
    burstNote:
      "A once-per-battle mass revive requires at least three incapacitated allies; that activation adds 40s to the cooldown.",
    roles: ["Healing", "Shield", "Buff"],
    sources: [
      catalogSources.sdk,
      catalogSources.anniversaryRules,
      "https://nikke.gg/characters/rapunzel-sanctuary/",
    ],
  },
  {
    slug: "scarlet-goddeath",
    name: "Scarlet: Goddeath",
    releasedOn: "2026-11-05",
    burst: "Burst III",
    cooldown: "40s",
    element: "Fire",
    weapon: "AR",
    classType: "Attacker",
    manufacturer: "Pilgrim",
    availability: "Standard",
    acquisition: "Ordinary Recruit and molds from December 3; not the tutorial pool.",
    summary: "Fire attacker with piercing normal attacks and a stronger Burst damage window.",
    burstNote:
      "Pierce benefits depend on target geometry; alternate Burst III for repeated cycles.",
    roles: ["Damage", "Pierce"],
    sources: [
      catalogSources.sdk,
      catalogSources.anniversary,
      catalogSources.winterRules,
      "https://nikke.gg/characters/scarlet-goddeath/",
    ],
  },
  {
    slug: "sky",
    name: "Sky",
    releasedOn: "2026-11-19",
    burst: "Burst I",
    cooldown: "40s",
    element: "Iron",
    weapon: "SR",
    classType: "Supporter",
    manufacturer: "Elysion",
    availability: "Standard",
    acquisition:
      "Ordinary Recruit, Social Point Recruit and molds from December 3; not the tutorial pool.",
    summary: "Iron support for piercing attacks. A 40s Burst I requires cooldown planning.",
    burstNote: "Do not assume a solo 40s Burst I can sustain a 20s rotation.",
    roles: ["Buff", "Pierce"],
    sources: [
      catalogSources.winterRules,
      "https://nikkehub.com/en/nikkes/sky",
      "https://nikke.gg/characters/sky/",
    ],
  },
  {
    slug: "bready-santa-stollen",
    name: "Bready: Santa Stollen",
    releasedOn: "2026-12-03",
    burst: "Burst II",
    cooldown: "20s",
    element: "Wind",
    weapon: "SR",
    classType: "Attacker",
    manufacturer: "Tetra",
    availability: "Limited",
    acquisition: "Winter limited recruitment; check the dated schedule below.",
    summary: "Wind attacker with HP-dependent gifts that provide offensive support or healing.",
    burstNote:
      "At maximum Gingerbread Cookies, her Burst repeats stage II; bring another stage II unit if using that activation.",
    roles: ["Damage", "Healing", "Buff"],
    sources: [
      catalogSources.winter,
      catalogSources.winterRules,
      "https://nikke.gg/characters/bready-santa-stollen",
      "https://nikkehub.com/en/nikkes/bready-santa-stollen",
    ],
  },
  {
    slug: "quiry-blind-rudolph",
    name: "Quiry: Blind Rudolph",
    releasedOn: "2026-12-10",
    burst: "Burst III",
    cooldown: "40s",
    element: "Wind",
    weapon: "MG",
    classType: "Attacker",
    manufacturer: "Elysion",
    availability: "Limited",
    acquisition: "Winter limited recruitment; check the dated schedule below.",
    summary: "Wind damage dealer whose combat state changes when the stage target appears.",
    burstNote:
      "Her stronger critical state depends on the stage target and Burst activation; do not assume it is active throughout every wave.",
    roles: ["Damage"],
    sources: [
      catalogSources.winter,
      catalogSources.winterRules,
      "https://nikke.gg/characters/quiry-blind-rudolph",
      "https://nikkehub.com/en/nikkes/quiry-blind-rudolph",
    ],
  },
];

export const catalogFieldCorrections: Record<string, { cooldown: "20s"; source: string }> = {
  Rem: { cooldown: "20s", source: "https://enikk.app/characters/rem" },
  "iDoll Ocean": { cooldown: "20s", source: "https://enikk.app/characters/idoll-ocean" },
  "Product 23": { cooldown: "20s", source: "https://enikk.app/characters/product-23" },
  "Soldier FA": { cooldown: "20s", source: "https://enikk.app/characters/soldier-fa" },
};

export const burstMechanics: Record<string, { note: string; source: string }> = {
  "Red Hood": {
    note: "All three stages share a cooldown; the stage I and II resets each activate once per battle. Plan later cycles with separate stage I and II units.",
    source: "https://nikke.gg/characters/red-hood/",
  },
  "Rapi: Red Hood": {
    note: "Stage I is conditional on the absence of another stage I ally; stage III otherwise. Her stage I activation reduces her own nominal 40s cooldown.",
    source: "https://www.prydwen.gg/nikke/characters/rapi-red-hood/",
  },
  Tia: {
    note: "Her Burst repeats stage I. Bring an advancing stage I unit and account for the cover-repair cooldown reduction.",
    source: "https://nikke.gg/characters/tia/",
  },
  Blanc: {
    note: "Nominal 60s. After Full Burst ends with a living squad 777 ally, her cooldown is reduced. Otherwise provide another stage II option.",
    source: "https://nikke.gg/characterguides/blanc/",
  },
};

export const favoriteItemRequirements =
  "Two limit breaks (three total copies), bond level 30, SR doll phase 15, then the exclusive quest. Phase 1 unlock costs no item materials; Phase 2 costs 50; Phase 3 costs another 110 (160 total).";
export const favoriteItemGuideSource =
  "https://www.invenglobal.com/articles/29108/from-levels-to-favorite-items-a-growth-guide-for-beginner-commanders-in-nikke";

export function effectiveBurstNote(name: string, phase: string | undefined) {
  if (!phase) return null;
  if (name === "Milk") {
    return phase === "Base"
      ? "40s B1; second B1 for repeated cycles"
      : "40s nominal; effective 20s B1 from Phase 1";
  }
  if (name === "Viper") {
    return phase === "Phase 3"
      ? "B2 re-entry; another advancing B2 required"
      : "Advancing B2 (before Phase 3)";
  }
  if (name === "Anis: Star") {
    return "Sole B1: CDR/ATK; other B1: re-entry/heal";
  }
  return null;
}

export type Banner = {
  character: string;
  opens: string;
  closes: string;
  rerun: boolean;
  source: string;
};

// The December 3 opening uses the announced maintenance end, not an exact observed server unlock.
// All close boundaries are exclusive; UTC+9 is explicit to prevent local-time drift.
export const winterBanners: readonly Banner[] = [
  {
    character: "Bready: Santa Stollen",
    opens: "2026-12-03T18:00:00+09:00",
    closes: "2026-12-24T05:00:00+09:00",
    rerun: false,
    source: catalogSources.winterRules,
  },
  {
    character: "Quiry: Blind Rudolph",
    opens: "2026-12-10T05:00:00+09:00",
    closes: "2027-01-01T00:00:00+09:00",
    rerun: false,
    source: catalogSources.winterRules,
  },
  {
    character: "Diesel: Winter Sweets",
    opens: "2026-12-03T18:00:00+09:00",
    closes: "2026-12-24T05:00:00+09:00",
    rerun: true,
    source: catalogSources.winterRules,
  },
  {
    character: "Brid: Silent Track",
    opens: "2026-12-03T18:00:00+09:00",
    closes: "2026-12-24T05:00:00+09:00",
    rerun: true,
    source: catalogSources.winterRules,
  },
];

export function bannerStatus(banner: Banner, now: number) {
  const opens = Date.parse(banner.opens);
  const closes = Date.parse(banner.closes);
  if (
    !Number.isFinite(now) ||
    !Number.isFinite(opens) ||
    !Number.isFinite(closes) ||
    closes <= opens
  ) {
    return "Unverified";
  }
  if (now < opens) return "Scheduled";
  if (now >= closes) return "Ended";
  return "Within announced window";
}

export const decisionEvidence: Record<
  string,
  Partial<Record<"campaign" | "boss" | "pvp", { note: string; source: string; observedOn: string }>>
> = {
  Jackal: {
    pvp: {
      note: "A recorded Season 42 squad won with Jackal and Scarlet: Goddeath; Jackal also appears on losing teams. This supports matchup-specific use, not a personal win rate.",
      source:
        "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL",
      observedOn: catalogObservedOn,
    },
  },
  Noah: {
    pvp: {
      note: "A recorded defensive squad won with Noah and Jackal. Short-duration protection is timing-sensitive and the team outcome cannot isolate Noah's contribution.",
      source:
        "https://enikk.app/champion-arena/compositions/328101%3A343001%3A101801%3A423201%3A111101",
      observedOn: catalogObservedOn,
    },
  },
  Crown: {
    boss: {
      note: "A published November 5 three-minute Wind boss training test kept Crown fixed while comparing a fifth support slot. This supports a conditional role, not a standalone grade.",
      source: "https://note.com/humeijin617/n/n7d1eaca3c688",
      observedOn: catalogObservedOn,
    },
    campaign: {
      note: "A shield and offensive support core appears in recorded low-power Hard clears across stages. It is a credible team-building candidate, not proof of an isolated rank.",
      source: "https://enikk.app/campaign/26-27",
      observedOn: catalogObservedOn,
    },
  },
  "Rapi: Red Hood": {
    campaign: {
      note: "Observed in low-power Hard 26-27 clears; use stage III when another stage I is present. Clear records do not isolate her damage or support contribution.",
      source: "https://enikk.app/campaign/26-27",
      observedOn: catalogObservedOn,
    },
    boss: {
      note: "A published Season 43 player report uses her alongside Marian. The result is team-specific and depends on reload and Burst timing.",
      source: "https://note.com/shiro_gov/n/nea61a6aec590",
      observedOn: catalogObservedOn,
    },
  },
  "Marian: Queen": {
    campaign: {
      note: "Recorded on successful low-power Hard 13-13 teams. Consider fire damage and wave layout rather than assuming a universal ranking.",
      source: "https://enikk.app/campaign/13-13",
      observedOn: catalogObservedOn,
    },
    boss: {
      note: "A Season 43 player report documents a successful fire team built around Marian and Rapi. This is one player's result, not a controlled roster-wide comparison.",
      source: "https://note.com/shiro_gov/n/nea61a6aec590",
      observedOn: catalogObservedOn,
    },
  },
  "Scarlet: Goddeath": {
    pvp: {
      note: "Season 42 records include both wins and losses with this attacker. Opening Burst, opponent and combat power matter; do not extrapolate a universal Arena rank.",
      source:
        "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL",
      observedOn: catalogObservedOn,
    },
    campaign: {
      note: "Observed in successful Hard 13-13 clears. Pierce and fire advantage are relevant, but the records do not establish a standalone grade.",
      source: "https://enikk.app/campaign/13-13",
      observedOn: catalogObservedOn,
    },
    boss: {
      note: "A Season 43 player report includes her among the fire attack options. Evaluate parts, element and teammates for the particular boss.",
      source: "https://note.com/shiro_gov/n/nea61a6aec590",
      observedOn: catalogObservedOn,
    },
  },
  Liter: {
    campaign: {
      note: "Observed on a recorded low-power Hard 13-13 clear. Use as a stage I cooldown support when the account needs a stable cycle.",
      source: "https://enikk.app/campaign/13-13",
      observedOn: catalogObservedOn,
    },
  },
  "Rapunzel: Sanctuary": {
    campaign: {
      note: "Appears with Marian and Scarlet in recorded Hard 13-13 lineups. Her Into the Fray support is conditional; the revive can interrupt a planned repeat cycle.",
      source: "https://enikk.app/campaign/13-13",
      observedOn: catalogObservedOn,
    },
  },
};

export const lineupGuidance: Record<string, string> = {
  "Crown-Naga Meta Core":
    "Mixed manufacturers: story and general Tribe Tower only, not a manufacturer tower. Liter supplies stage I; keep Crown for stage II and alternate Red Hood and Modernia when required.",
  "Bunnies Classic Core":
    "Blanc needs a living squad 777 ally when Full Burst ends for her cooldown reduction. Keep Noir or another verified 777 partner; without one, use another stage II option and reassess sustain.",
  "Tia-Naga Schoolgirls Core":
    "Tia repeats stage I, so Liter must advance it. Naga benefits from shields and cover interactions; replacing Tia with a generic stage I loses that synergy.",
  "Electric Hypercarry":
    "Use for electric-weak targets where Cinderella fits. This is one raid squad; it overlaps the other raid example and cannot be assigned to both in the same five-team run.",
  "Pierce Boss Buster":
    "Alice and Maxwell benefit from appropriate piercing targets and investment. This example shares Liter, Crown and Naga with Electric Hypercarry; allocate them to only one Solo Raid squad.",
  "Burst Rush (速充核爆)":
    "Arena is matchup- and position-dependent. Select an advancing stage I and stage II and plan first Burst III; do not infer wins from a nominal cooldown or a PvE grade.",
  "Stall & Protect (无敌保核)":
    "Defensive option rather than a guaranteed counter. Jackal and Scarlet overlap the other PvP example; Special Arena squads must not reuse a character.",
};

export const recruitGuideSource = "https://www.prydwen.gg/nikke/guides/reroll";
export const progressionGuideSource =
  "https://www.invenglobal.com/articles/29108/from-levels-to-favorite-items-a-growth-guide-for-beginner-commanders-in-nikke";

export const observedSquads = {
  boss: {
    title: "November 5 shooting-range comparison (not Raid leaderboard)",
    members: ["Anis: Star", "Crown", "Scarlet: Goddeath", "Marian: Queen", "Privaty"],
    conditions:
      "Wind boss, three minutes, five auto trials per configuration, all skills 10. Privaty is Favorite Item Phase 3. Anis is the sole standard B1, with CDR/ATK rather than her conditional heal; Goddeath Bursts before Marian. The report compares Privaty with Helm Phase 3 and Rapunzel: Sanctuary, not an isolated rank or Raid score.",
    source: "https://note.com/humeijin617/n/n7d1eaca3c688",
  },
  pvp: {
    title: "Recorded Season 42 winning Arena squad",
    members: ["Noise", "Scarlet: Goddeath", "Maiden: Ice Rose", "Blanc", "Jackal"],
    conditions:
      "One observed attack against a lower-power squad. Preserve the intended first Burst and positioning; the result is not a guarantee against other teams.",
    source:
      "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL",
  },
} as const;

export const verifiedInvestmentNotes: Record<string, { note: string; source: string }> = {
  Tove: {
    note: "Skill levels affect the shot-count threshold after Phase 1. Start at S1 level 3 and test timing before raising to 6 or 9; Phase 3 changes crit, not attack speed. Save the extra 110 materials unless needed.",
    source: "https://nikke.gg/tove-favorite-item-analysis/",
  },
  "Snow White: Heavy Arms": {
    note: "Arena gauge comes from the screen and sequential hits, not faster charge-speed gear. Her enhanced shot is slower; a matchup can favor a different active B3. Treat gear and cube spending as conditional.",
    source: "https://www.prydwen.gg/nikke/characters/snow-white-heavy-arms",
  },
  Viper: {
    note: "Before upgrading Phase 3, check the intended lineup. The new re-entry effect requires another advancing Burst II. A squad relying on Viper alone for stage II can lose its Full Burst cycle.",
    source: "https://www.prydwen.gg/nikke/characters/viper-treasure",
  },
  Privaty: {
    note: "Phase 3 and base are different evaluation states. One November 5 team comparison recorded performance for a particular fully-skilled fire squad; it does not establish a universal upgrade priority.",
    source: "https://note.com/humeijin617/n/n7d1eaca3c688",
  },
  Liter: {
    note: "If Liter is not owned, N102 can provide an inexpensive 20s Burst I attack buff. This is a temporary rotation option, not a replacement for Liter's cooldown reduction or cover repair.",
    source: "https://nikke.gg/characters/n102",
  },
  N102: {
    note: "A 20s Burst I attack buff can fill the early rotation. Avoid heavy spending until the account has a longer-term cooldown support.",
    source: "https://nikke.gg/characters/n102",
  },
};

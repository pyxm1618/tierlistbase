import { WOW_CLASSES } from "@/platform/games/wow-classes";

export type WowClass = (typeof WOW_CLASSES)[number];

export const WOW_LIVE_REVIEWED_AT = "2026-12-12";
export const WOW_LIVE_SOURCES = {
  classes:
    "https://news.blizzard.com/en-us/article/24304075/create-the-hero-you-want-to-be-in-world-of-warcraft-forever",
  launch: "https://news.blizzard.com/en-gb/article/24315820/world-of-warcraft-forever-now-live",
  dungeons: "https://worldofwarcraft.blizzard.com/en-us/news/24301455",
  raids:
    "https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-now-live",
  hotfixes:
    "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-10-2026",
  levelingPatch: "https://maxdps.com/forever/patch-notes/2026-12-11",
  clientGuides: "https://foreverwow.com/class-guides/",
  talentChanges: "https://foreverwow.com/class-changes/",
  pvpPatch:
    "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-10-2026",
  pvpGuides: "https://wowhonor.com/guides/classes/",
  simulation: "https://github.com/wowsims/forever",
  petFeedback: "https://us.forums.blizzard.com/en/wow/t/hunter-community-pulse-128/2443838",
  raceAccess:
    "https://news.blizzard.com/en-us/article/24315643/return-to-azeroth-in-world-of-warcraft-forever",
  classTuning:
    "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-9-2026",
  paladinDeepDive:
    "https://news.blizzard.com/en-us/article/24302099/world-of-warcraft-forever-class-deep-dives-paladin",
  betaFinalNotes:
    "https://us.forums.blizzard.com/en/wow/t/wow-forever-beta-development-notes-%E2%80%93-updated-november-2/2360696/9",
  leveling: "https://overgear.com/guides/wow-forever/best-leveling-class/",
  playerExperience:
    "https://www.reddit.com/r/wowforever/comments/1yif46f/some_notes_on_early_leveling_with_different/",
  foreverLogs: "https://foreverlogs.gg/",
  warcraftLogs: "https://forever.warcraftlogs.com/",
  tankMechanics: "https://www.wowhead.com/forever/guide/classes/tier-lists/tank-pve-rankings",
  healerMechanics: "https://www.wowhead.com/forever/guide/classes/tier-lists/healer-pve-rankings",
  sourceTerms: "https://foreverlogs.gg/docs/api",
} as const;

export type DecisionSource = keyof typeof WOW_LIVE_SOURCES;

type ClassDecision = {
  readonly leveling: string;
  readonly solo: string;
  readonly group: string;
  readonly caveat: string;
  readonly sources: readonly DecisionSource[];
};

// Conditional editorial starting points, not measured speed or strength grades.
// Keep advice specific to the player's goal; no overall score or inferred rank.
export const WOW_CLASS_DECISIONS: Readonly<Record<WowClass, ClassDecision>> = {
  Warrior: {
    leveling: "Arms for weapon-focused questing; Protection if learning to tank.",
    solo: "Prioritize weapon upgrades and avoid fights that exhaust your recovery options.",
    group: "Consider Protection when you want to lead dungeon pulls, or a damage build otherwise.",
    caveat: "Early-level Protection experience is not evidence of its level-60 raid position.",
    sources: ["classes", "leveling", "playerExperience"],
  },
  Paladin: {
    leveling: "Retribution for questing; consider Protection with a regular dungeon group.",
    solo: "Defensive tools make recovery from a bad pull a meaningful part of the choice.",
    group: "Choose the build for the role: damage, tanking or Holy healing.",
    caveat: "December tuning changed threat generation; damage alone cannot rank tanks.",
    sources: ["classes", "leveling", "classTuning"],
  },
  Hunter: {
    leveling: "Beast Mastery if you prefer a pet-supported questing route.",
    solo: "Practice controlling your pet and positioning rather than assuming every pull is safe.",
    group: "Consider ranged damage and encounter control; compare trap use with group needs.",
    caveat: "December damage tuning and trap fixes mean older Hunter comparisons need rechecking.",
    sources: ["classes", "leveling", "classTuning", "hotfixes"],
  },
  Rogue: {
    leveling: "Combat for a direct melee questing build.",
    solo: "Choose fights with a safe exit and compare weapon upgrades before changing builds.",
    group: "Value interrupts and control as well as damage; match the build to encounter uptime.",
    caveat: "All three Rogue specializations received December tuning; do not reuse Beta grades.",
    sources: ["classes", "leveling", "classTuning", "playerExperience"],
  },
  Priest: {
    leveling: "Shadow for solo damage; consider a healing build with regular group access.",
    solo: "Balance damage against mana recovery and use shields to manage risky fights.",
    group: "Compare Holy healing with Discipline prevention according to group damage patterns.",
    caveat: "A December 11 client-data comparison reports improved early shields, not max rank.",
    sources: ["classes", "leveling", "classTuning", "levelingPatch"],
  },
  Shaman: {
    leveling: "Enhancement for melee questing; consider Elemental for ranged spell damage.",
    solo: "Compare melee gear, spell resources and the time needed between pulls.",
    group: "Decide whether damage or Restoration healing is the role your party needs.",
    caveat: "December Elemental mana-cost and Enhancement spell changes affect build comparisons.",
    sources: ["classes", "leveling", "classTuning"],
  },
  Mage: {
    leveling: "Frost if you want to use range and control while questing.",
    solo: "Control pull size and allow for mana recovery; do not assume a mass-pull route is safe.",
    group: "Use control and damage in combination, and choose the build for the encounter.",
    caveat: "December 11 client-data comparison reports lower-rank ward and shield changes.",
    sources: ["classes", "leveling", "levelingPatch", "clientGuides"],
  },
  Warlock: {
    leveling: "Affliction for sustained questing; a pet-focused alternative is worth comparing.",
    solo: "Balance damage-over-time uptime, pet survival and your own health recovery.",
    group: "Consider sustained damage and utility rather than ranking by a short damage burst.",
    caveat: "December 11 client-data comparison reports early Drain Life changes, not max rank.",
    sources: ["classes", "leveling", "levelingPatch", "clientGuides"],
  },
  Druid: {
    leveling: "Feral for questing with the option to explore tanking.",
    solo: "Choose forms for movement, recovery and damage instead of treating every form alike.",
    group: "Compare bear tanking, cat or caster damage, and Restoration for the role you want.",
    caveat: "December bear defensive and threat changes must be considered separately.",
    sources: ["classes", "leveling", "classTuning"],
  },
};

type RaceOption = {
  readonly faction: "Alliance" | "Horde";
  readonly race: string;
  readonly classes: readonly WowClass[];
  readonly note?: string;
};

// Blizzard's published Forever race/class matrix, not the Classic Era matrix.
export const WOW_RACE_OPTIONS: readonly RaceOption[] = [
  {
    faction: "Alliance",
    race: "Dwarf",
    classes: ["Hunter", "Paladin", "Priest", "Rogue", "Shaman", "Warrior"],
    note: "Adds Alliance Shaman access in WoW Forever.",
  },
  {
    faction: "Alliance",
    race: "Gnome",
    classes: ["Mage", "Priest", "Rogue", "Warlock", "Warrior"],
    note: "Adds Gnome Priest access in WoW Forever.",
  },
  {
    faction: "Alliance",
    race: "Human",
    classes: ["Hunter", "Mage", "Paladin", "Priest", "Rogue", "Warlock", "Warrior"],
    note: "Adds Human Hunter access in WoW Forever.",
  },
  {
    faction: "Alliance",
    race: "Night Elf",
    classes: ["Druid", "Hunter", "Priest", "Rogue", "Warrior"],
  },
  {
    faction: "Alliance",
    race: "Skyborne",
    classes: ["Druid", "Hunter", "Mage", "Rogue", "Warrior"],
    note: "Requires Heroic Pack or higher upgrade; Alliance Skyborne includes Mage.",
  },
  {
    faction: "Horde",
    race: "Orc",
    classes: ["Hunter", "Mage", "Rogue", "Shaman", "Warlock", "Warrior"],
    note: "Adds Orc Mage access in WoW Forever.",
  },
  {
    faction: "Horde",
    race: "Tauren",
    classes: ["Druid", "Hunter", "Shaman", "Warrior"],
  },
  {
    faction: "Horde",
    race: "Troll",
    classes: ["Hunter", "Mage", "Priest", "Rogue", "Shaman", "Warlock", "Warrior"],
    note: "Adds Troll Warlock access in WoW Forever.",
  },
  {
    faction: "Horde",
    race: "Undead",
    classes: ["Mage", "Paladin", "Priest", "Rogue", "Warlock", "Warrior"],
    note: "Adds Horde Undead Paladin access in WoW Forever.",
  },
  {
    faction: "Horde",
    race: "Skyborne",
    classes: ["Druid", "Hunter", "Rogue", "Shaman", "Warrior"],
    note: "Requires Heroic Pack or higher upgrade; Horde Skyborne includes Shaman.",
  },
];

export function wowEligibleRaces(wowClass: WowClass, faction: RaceOption["faction"]) {
  return WOW_RACE_OPTIONS.filter(
    (option) => option.faction === faction && option.classes.includes(wowClass),
  ).map((option) => option.race);
}

export const WOW_LIVE_RAIDS = [
  { name: "The Barrow Deeps", players: 10 },
  { name: "Hyjal Summit", players: 20 },
  { name: "Onyxia's Lair", players: 40 },
] as const;

// Official examples of near-cap dungeons, plus Forever Logs coverage notes.
export const WOW_LIVE_DUNGEON_EXAMPLES = [
  "Upper Blackrock Spire",
  "Scholomance",
  "Stratholme - Undead",
  "Stratholme - Living",
  "Lower Blackrock Spire",
  "Blackmaw Hold",
  "Shaper's Terrace",
] as const;

export const WOW_LIVE_PERFORMANCE_STATUS = [
  {
    mode: "Level 60 dungeons",
    status: "Log-Backed (Preliminary)",
    reason:
      "Phase 2 Forever Logs across 5 core Level 55-60 dungeons; only full 5/5 location-coverage specs enter main rankings, while partial-coverage specs stay separate. Blackmaw Hold and Shaper's Terrace are not yet in Forever Logs Phase 2.",
  },
  {
    mode: "Level 60 raids",
    status: "Log-Backed (Preliminary)",
    reason:
      "Phase 2 Forever Logs across The Barrow Deeps (10p), Hyjal Summit (20p) and Onyxia's Lair (40p), with Standard and Boss-Only boss-target DPS views plus descriptive Tank/Healer stats and mechanic evaluations.",
  },
  {
    mode: "PvP",
    status: "Unrated",
    reason:
      "Objective-based mechanic decisions only; battleground roles, duels and open-world fights lack comparable aggregate logs for a single tier.",
  },
] as const;

export const WOW_LEVELING_TIERS = ["S", "A", "B"] as const;
type LevelingTier = (typeof WOW_LEVELING_TIERS)[number];

type LevelingEvaluation = {
  readonly tier: LevelingTier;
  readonly build: string;
  readonly reason: string;
  readonly condition: string;
  readonly sources: readonly DecisionSource[];
};

// Original editorial judgement for ordinary solo questing, emphasizing safe repeated
// pulls, recovery and modest gear. Not a timed race, optimized AoE route or group ranking.
export const WOW_LEVELING_EVALUATIONS: Readonly<Record<WowClass, LevelingEvaluation>> = {
  Hunter: {
    tier: "S",
    build: "Beast Mastery",
    reason: "Distance and a trained pet reduce direct damage in small pulls.",
    condition: "After obtaining a pet; check its threat and survival after recent tuning.",
    sources: ["clientGuides", "classTuning", "petFeedback", "hotfixes"],
  },
  Paladin: {
    tier: "S",
    build: "Retribution",
    reason: "Armor and healing offer repeatable recovery without relying on crowd control.",
    condition: "Weapon upgrades still matter, and long fights consume mana.",
    sources: ["classes", "clientGuides", "leveling"],
  },
  Druid: {
    tier: "S",
    build: "Feral",
    reason: "Bear defense, cat damage and healing allow recovery from different pull sizes.",
    condition: "Cat Form arrives at level 20; early levels and form changes cost time.",
    sources: ["clientGuides", "leveling", "classTuning"],
  },
  Warlock: {
    tier: "A",
    build: "Affliction",
    reason: "Demons, damage over time and health-to-mana conversion support sustained questing.",
    condition:
      "Manage pet survival and health while using Life Tap; do not assume safe large pulls.",
    sources: ["clientGuides", "leveling", "levelingPatch", "petFeedback"],
  },
  Mage: {
    tier: "A",
    build: "Frost",
    reason: "Slows and range limit incoming hits, with strong situational pack-clearing tools.",
    condition: "Requires space, control timing and mana management; risky when trapped.",
    sources: ["clientGuides", "leveling", "levelingPatch"],
  },
  Priest: {
    tier: "A",
    build: "Shadow",
    reason: "Shields and damage over time make sequential quest pulls more manageable.",
    condition: "Mana and access to deeper talents constrain early progress; no raid grade implied.",
    sources: ["clientGuides", "classTuning", "levelingPatch"],
  },
  Shaman: {
    tier: "A",
    build: "Enhancement",
    reason: "Healing and weapon enhancements help sustain melee questing.",
    condition: "Weapon quality and mana expenditure affect pace; Windfury arrives later.",
    sources: ["clientGuides", "leveling", "classTuning"],
  },
  Rogue: {
    tier: "B",
    build: "Combat",
    reason: "Stealth and interrupts improve pull selection, but do not restore lost health.",
    condition: "Weapon upgrades and recovery between fights matter; December damage buffs help.",
    sources: ["clientGuides", "leveling", "classTuning"],
  },
  Warrior: {
    tier: "B",
    build: "Arms",
    reason: "Weapon damage and rage depend on the fight; recovery is more constrained.",
    condition: "Victory Rush helps after kills; gear and a healing partner change the comparison.",
    sources: ["clientGuides", "leveling", "classes"],
  },
};

export const WOW_LEVELING_DEFINITIONS: Readonly<Record<LevelingTier, string>> = {
  S: "Repeatable defensive or recovery advantages in ordinary solo pulls.",
  A: "Useful sustained questing with a material execution or resource constraint.",
  B: "More sensitive to equipment and recovery; a partner can change the comparison.",
};

export type EndgameRoleDecision = {
  readonly role: "DPS" | "Tank" | "Healer";
  readonly spec: string;
  readonly providerKey: string;
  readonly dungeon: string;
  readonly raid: string;
  readonly groupValue: string;
  readonly limit: string;
  readonly sources: readonly DecisionSource[];
};

// Functional comparisons from class mechanics. Keeps group utility separate from raw output bands.
export const WOW_ENDGAME_ROLE_DECISIONS: readonly EndgameRoleDecision[] = [
  {
    role: "DPS",
    spec: "Balance Druid",
    providerKey: "Druid::Balance",
    dungeon: "Ranged spell damage and control let you contribute when melee access is limited.",
    raid: "Compare sustained spell uptime with fights that require frequent movement.",
    groupValue: "Spell crit aura, Innervate, Battle Resurrection and off-healing flexibility.",
    limit:
      "Mana use and the revised Eclipse and Dreamstate talents matter; do not use Classic-era assumptions.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Feral Druid (Cat)",
    providerKey: "Druid::Feral Combat",
    dungeon: "Mobile melee damage and access to forms suit changing pack situations.",
    raid: "Consider melee uptime and the loss of damage while using defensive or support forms.",
    groupValue: "Leader of the Pack melee crit support, emergency bear off-tanking and Rebirth.",
    limit: "A cat build is not a bear tank evaluation; gear and talent differences matter.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Beast Mastery Hunter",
    providerKey: "Hunter::Beast Mastery",
    dungeon: "A pet can maintain pressure while the player manages range and traps.",
    raid: "Check pet uptime and survival as well as player damage in boss mechanics.",
    groupValue:
      "Consistent ranged damage on movement-heavy fights, Freezing Trap control, Hunter's Mark and Tranquilizing Shot.",
    limit: "December pet hit, damage and health fixes make pre-fix comparisons unreliable.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Marksmanship Hunter",
    providerKey: "Hunter::Marksmanship",
    dungeon: "Ranged direct damage is useful when targets must be reached from a distance.",
    raid: "Account for movement and line of sight when comparing direct ranged output.",
    groupValue:
      "Trueshot Aura attack power support, reliable ranged target swaps and Tranquilizing Shot.",
    limit: "Petless and pet-based builds must not be pooled as identical configurations.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Survival Hunter",
    providerKey: "Hunter::Survival",
    dungeon: "Traps and close-range tools suit a group that can maintain controlled packs.",
    raid: "Compare melee and ranged configurations separately on bosses.",
    groupValue:
      "Trap control, Tranquilizing Shot and flexible hybrid range profile when encounters allow close positioning.",
    limit:
      "Recent trap fixes and damage tuning affect the evidence; avoid treating all Survival builds alike.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Arcane Mage",
    providerKey: "Mage::Arcane",
    dungeon: "Timed spell bursts can help with priority targets in short pulls.",
    raid: "Choose sustained or burst sequences around movement and fight length.",
    groupValue: "Arcane Intellect, decurse, Polymorph control and focused priority burst windows.",
    limit: "Mana constraints and recovery opportunities affect repeatable output.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Fire Mage",
    providerKey: "Mage::Fire",
    dungeon: "Direct spell damage and target switching can help focus dangerous enemies.",
    raid: "Consider windows for sustained damage, critical effects and boss movement.",
    groupValue:
      "High scaling burst potential, Polymorph and decurse alongside standard Mage utility.",
    limit: "Do not transfer optimized single-target simulations directly to multi-target runs.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Frost Mage",
    providerKey: "Mage::Frost",
    dungeon: "Range and slows can reduce pressure on the party during controlled pulls.",
    raid: "Assess boss susceptibility to control separately from raw spell damage.",
    groupValue: "Strong kiting, AoE slows, Polymorph, decurse and safe dungeon pack control.",
    limit: "Defensive and control value does not imply the highest raid DPS.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Retribution Paladin",
    providerKey: "Paladin::Retribution",
    dungeon: "Melee damage comes with blessings and situational defensive support.",
    raid: "Consider available blessings, melee uptime and the needs of the raid.",
    groupValue:
      "Paladin baseline Blessing of Kings/Wisdom, auras, Cleanse and situational defensive saves.",
    limit: "December tuning changed damage and threat-related effects; avoid old Beta grades.",
    sources: ["clientGuides", "talentChanges", "classTuning", "paladinDeepDive"],
  },
  {
    role: "DPS",
    spec: "Shadow Priest",
    providerKey: "Priest::Shadow",
    dungeon:
      "Sustained Shadow pressure is useful where targets live long enough for periodic damage.",
    raid: "Shadow effects and support value depend on the encounter and the group's composition.",
    groupValue:
      "Vampiric party sustain, Fortitude/Spirit buffs, dispels and steady boss-target pressure.",
    limit: "December Shadow tuning changes the comparison; mana remains a consideration.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Assassination Rogue",
    providerKey: "Rogue::Assassination",
    dungeon: "Poisons and focused attacks suit durable priority targets.",
    raid: "Compare poison uptime and target switches on each boss.",
    groupValue: "Strong boss-target pressure, reliable Kick interrupts and Sap control.",
    limit: "December Rogue damage tuning invalidates simple launch-week carryover.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Combat Rogue",
    providerKey: "Rogue::Combat",
    dungeon: "Weapon-focused attacks and interrupts support controlled melee pulls.",
    raid: "Assess sustained melee uptime and weapon availability.",
    groupValue: "Consistent cleave on add fights, Kick interrupts and reliable melee target swaps.",
    limit: "Weapon upgrades and the duration of each target can change results.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Subtlety Rogue",
    providerKey: "Rogue::Subtlety",
    dungeon: "Stealth-based opening tools help select and control priority targets.",
    raid: "Compare sustained boss uptime rather than only opening burst.",
    groupValue:
      "Strong raid boss-target output in current logs, Kick interrupts and utility openers.",
    limit: "Different opener opportunities and December tuning require separate evidence.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Elemental Shaman",
    providerKey: "Shaman::Elemental",
    dungeon:
      "Ranged spell attacks and totems support parties that can remain within effective range.",
    raid: "Consider spell uptime, mana and the group's elemental support needs.",
    groupValue:
      "High dungeon burst potential, raid-wide totems (such as Flametongue/Grace of Air), interrupts and purge/cleanse utility.",
    limit: "December Elemental mana and cooldown changes affect sustained performance.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Enhancement Shaman",
    providerKey: "Shaman::Enhancement",
    dungeon: "Melee weapon damage and totems fit parties with reliable melee access.",
    raid: "Assess weapon-dependent output, movement and party utility together.",
    groupValue:
      "Raid-wide melee totems (Windfury, Strength of Earth, Grace of Air), interrupts and purge/cleanse support.",
    limit:
      "December spell changes require fresh data; do not infer strength from old weapon builds.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Affliction Warlock",
    providerKey: "Warlock::Affliction",
    dungeon: "Periodic damage suits longer pulls with multiple durable targets.",
    raid: "Compare damage-over-time uptime on bosses and target transitions.",
    groupValue: "Curses, Healthstones, Soulstone, Summoning and sustained boss-target pressure.",
    limit: "Short-lived targets and movement change the value of long-duration effects.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Demonology Warlock",
    providerKey: "Warlock::Demonology",
    dungeon:
      "A demon offers continuing pressure while the player handles control or repositioning.",
    raid: "Compare both demon and player uptime on encounters with movement.",
    groupValue: "Durable pet pressure, Curses, Healthstones and Soulstone utility.",
    limit: "Pet mechanics and survival must be part of any comparable build assumptions.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Destruction Warlock",
    providerKey: "Warlock::Destruction",
    dungeon: "Direct spell damage supports focused priority targets.",
    raid: "Consider spell uptime and mana across the encounter length.",
    groupValue: "Direct spell burst plus Curses, Healthstones and Soulstone support.",
    limit:
      "Incomplete location coverage currently keeps Destruction out of full-coverage main rankings; check boss mana needs.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Arms Warrior",
    providerKey: "Warrior::Arms",
    dungeon: "A two-handed weapon and stance tools suit targeted melee pressure.",
    raid: "Evaluate melee uptime, weapon quality and the encounter's damage opportunities.",
    groupValue:
      "Battle Shout, Sunder Armor, interrupts and sweeping cleave when gear supports rage.",
    limit:
      "Log coverage is currently partial/pending in both dungeons and raids; weapon quality drives output.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Fury Warrior",
    providerKey: "Warrior::Fury",
    dungeon: "Repeated weapon attacks reward reliable contact with enemies.",
    raid: "Assess sustained uptime and equipment before comparing melee builds.",
    groupValue: "Battle Shout, Sunder Armor, cleave scaling and strong execute-phase pressure.",
    limit: "Do not compare well-equipped dual-weapon builds with ordinary leveling gear.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "Tank",
    spec: "Protection Warrior",
    providerKey: "Warrior::Protection",
    dungeon: "Shield-based mitigation, interrupts and target control suit planned pulls.",
    raid: "Shield Wall and Last Stand are tools for dangerous damage windows.",
    groupValue:
      "Reliable single-target boss control, Sunder Armor, interrupts and major defensive cooldowns.",
    limit: "Compare rage, cooldown availability, threat and actual damage taken.",
    sources: ["classes", "clientGuides", "tankMechanics"],
  },
  {
    role: "Tank",
    spec: "Protection Paladin",
    providerKey: "Paladin::Protection",
    dungeon: "Consecration and other Holy attacks help establish threat across a pack.",
    raid: "Assess Holy threat, defensive cooldowns and the encounter damage profile.",
    groupValue:
      "Baseline Consecration AoE threat, taunting Judgement, Paladin baseline Blessings, Cleanse and block sustain.",
    limit:
      "December Righteous Fury threat increased while several damage effects decreased; no kick interrupt.",
    sources: ["classTuning", "clientGuides", "tankMechanics", "paladinDeepDive"],
  },
  {
    role: "Tank",
    spec: "Feral Druid (Bear)",
    providerKey: "Druid::Guardian",
    dungeon: "Armor and health support sustained physical damage; manage pack threat.",
    raid: "Consider steady incoming hits and swap or off-tank responsibilities.",
    groupValue:
      "High armor/health pool, melee crit support, flexible off-tank/DPS swap and Rebirth.",
    limit: "December armor and dodge increased while several threat multipliers decreased.",
    sources: ["classTuning", "clientGuides", "tankMechanics"],
  },
  {
    role: "Healer",
    spec: "Holy Paladin",
    providerKey: "Paladin::Holy",
    dungeon: "Direct healing supports focused damage on the tank and emergency saves.",
    raid: "Consider assigned tank healing and roster blessing coverage rather than raw group HPS alone.",
    groupValue:
      "Holy-focused single-target tank healing and mana efficiency; shares Paladin baseline Blessings (Kings/Wisdom), auras, Cleanse and Blessing of Protection/Freedom when no other Paladin covers them.",
    limit:
      "Blessing of Salvation was removed before launch; value depends on tank-healing needs and existing Paladin coverage in the roster.",
    sources: [
      "classTuning",
      "clientGuides",
      "healerMechanics",
      "paladinDeepDive",
      "betaFinalNotes",
    ],
  },
  {
    role: "Healer",
    spec: "Discipline Priest",
    providerKey: "Priest::Discipline",
    dungeon: "Absorption can prevent a dangerous hit before direct healing is needed.",
    raid: "Plan mitigation and shielding around predictable incoming damage.",
    groupValue:
      "Proactive shields/damage prevention, Fortitude/Spirit buffs and Magic/Disease dispels.",
    limit:
      "Separate prevented damage and actual healing; raid log coverage is currently partial/pending.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Holy Priest",
    providerKey: "Priest::Holy",
    dungeon: "Direct heals and group recovery offer tools for varied party damage.",
    raid: "Assign single-target or group recovery according to encounter mechanics.",
    groupValue:
      "Versatile direct and group healing toolkit, Fortitude/Spirit buffs and dual dispels.",
    limit: "Mana, overhealing and positioning determine the value of actual output.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Restoration Shaman",
    providerKey: "Shaman::Restoration",
    dungeon: "Chain Heal and totems support groups that remain within effective range.",
    raid: "Choose assignments where chained healing, raid-wide totems and group-scoped Mana Tide can contribute.",
    groupValue:
      "Stacked-target Chain Heal, raid-wide totems (such as Strength of Earth, Grace of Air, Windfury, Flametongue), group-scoped Mana Tide Totem, Tremor and Disease/Poison cleanse.",
    limit: "Spread players or long movement windows can reduce the value of chained healing.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Restoration Druid",
    providerKey: "Druid::Restoration",
    dungeon: "Healing over time can cover expected damage while supporting other allies.",
    raid: "Prepare healing effects for ongoing group damage and use Wild Growth as needed.",
    groupValue:
      "Mobile HoT blanket healing, Wild Growth raid recovery, Innervate and Battle Resurrection.",
    limit: "Check mana, cast timing and direct recovery needs; HPS is not a universal grade.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
];

export function findEndgameDecisionByProviderKey(
  providerKey: string,
): EndgameRoleDecision | undefined {
  return WOW_ENDGAME_ROLE_DECISIONS.find((entry) => entry.providerKey === providerKey);
}

export const WOW_EXCLUDED_DPS_TAGS = [
  {
    spec: "Paladin::Justicar",
    reason:
      "Non-standard shield/hybrid Paladin tag in Forever Logs with tank-adjacent output; excluded from standard DPS benchmark medians.",
  },
  {
    spec: "Warrior::Gladiator",
    reason:
      "Non-standard shield-DPS Warrior tag in Forever Logs; excluded from standard DPS benchmark medians so standard specs compare cleanly.",
  },
] as const;

export type TankEditorialEvaluation = {
  readonly providerKey: string;
  readonly spec: string;
  readonly mode: "dungeon" | "raid";
  readonly roleFocus: string;
  readonly survival: string;
  readonly threat: string;
  readonly cooldownsAndControl: string;
  readonly groupUtility: string;
  readonly dtpsNote: string;
  readonly sources: readonly DecisionSource[];
};

// Mechanic-based editorial guidance for Tanks. DTPS is never treated as a strength tier,
// and aggregate /statistics logs cannot establish block uptime or tank-assignment causality.
export const WOW_TANK_ROLE_EVALUATIONS: readonly TankEditorialEvaluation[] = [
  {
    providerKey: "Paladin::Protection",
    spec: "Protection Paladin",
    mode: "dungeon",
    roleFocus: "Multi-target pack control specialist · Mechanic Editorial",
    survival:
      "Plate armor, active block mitigation and self-recovery handle frequent dungeon packs.",
    threat:
      "Baseline Consecration plus December Righteous Fury threat buffs secure AoE pulls cleanly.",
    cooldownsAndControl:
      "Taunting Judgement and defensive saves cover emergencies, but lacks a dedicated kick interrupt.",
    groupUtility:
      "Paladin baseline Blessings (Kings/Wisdom), auras and Cleanse add strong five-player value when no other Paladin is present.",
    dtpsNote:
      "Observed dungeon DTPS index sits below the 100 cohort median; shield/block mechanics, pull pacing or party composition may influence damage taken, but aggregate logs cannot prove the cause.",
    sources: ["classTuning", "clientGuides", "tankMechanics", "paladinDeepDive"],
  },
  {
    providerKey: "Warrior::Protection",
    spec: "Protection Warrior",
    mode: "dungeon",
    roleFocus: "Disciplined single-target & caster control · Mechanic Editorial",
    survival: "Consistent shield block mitigation against hard-hitting dungeon bosses.",
    threat: "Reliable single-target snaps; requires deliberate tab-targeting on large packs.",
    cooldownsAndControl:
      "Interrupts, stuns, Shield Wall and Last Stand excel against dangerous caster pulls.",
    groupUtility: "Sunder Armor and Battle Shout amplify physical dungeon comps.",
    dtpsNote:
      "Observed dungeon DTPS index sits near the 100 cohort median; aggregate logs do not expose pull size, interrupt rate or mitigation uptime, so read DTPS as descriptive only.",
    sources: ["classes", "clientGuides", "tankMechanics"],
  },
  {
    providerKey: "Druid::Guardian",
    spec: "Feral Druid (Bear)",
    mode: "dungeon",
    roleFocus: "High armor/health sponge & flexible hybrid · Mechanic Editorial",
    survival: "Large health pool and December armor/dodge buffs smooth steady physical damage.",
    threat:
      "Solid single-target pressure, though December threat-multiplier reductions require careful AoE openers.",
    cooldownsAndControl:
      "Bash interrupt and mobility help control pulls; fewer hard panic buttons than Warrior.",
    groupUtility:
      "Leader of the Pack crit support, Rebirth and Innervate bring strong party utility.",
    dtpsNote:
      "Observed dungeon DTPS index sits above the 100 cohort median; lack of shield block, pull style or encounter mix may contribute, and aggregate DTPS cannot establish overall tank weakness.",
    sources: ["classTuning", "clientGuides", "tankMechanics"],
  },
  {
    providerKey: "Warrior::Protection",
    spec: "Protection Warrior",
    mode: "raid",
    roleFocus: "Single-target boss tank anchor · Mechanic Editorial",
    survival: "Shield Block and uncrittable gearing smooth heavy boss melee swings.",
    threat: "Strong single-target boss threat and reliable taunt swaps under raid buffs.",
    cooldownsAndControl:
      "Shield Wall and Last Stand remain benchmark emergency buttons for lethal boss spikes.",
    groupUtility:
      "Sunder Armor, Demoralizing Shout and Battle Shout support raid-wide durability and melee DPS.",
    dtpsNote:
      "Observed raid DTPS index is higher than the cohort median; main-tank vs off-tank boss assignment or encounter differences can raise raw DTPS, though aggregate logs cannot prove specific tank assignments.",
    sources: ["classes", "clientGuides", "tankMechanics"],
  },
  {
    providerKey: "Paladin::Protection",
    spec: "Protection Paladin",
    mode: "raid",
    roleFocus: "Add-tank specialist & main/off-tank hybrid · Mechanic Editorial",
    survival:
      "Block mitigation and mana-on-block sustain fit steady multi-target or boss contact when geared for raid hits.",
    threat:
      "Strong multi-target add pickup via baseline Consecration and December Righteous Fury threat buffs.",
    cooldownsAndControl:
      "Taunting Judgement and defensive bubbles cover swaps; coordinate raid interrupts with melee DPS.",
    groupUtility:
      "Paladin baseline Blessings (Kings/Wisdom), auras and Cleanse reduce raid slot pressure when other Paladins are scarce.",
    dtpsNote:
      "Observed raid DTPS index sits below the 100 cohort median; off-tank/add duties or block profile could influence damage taken, but aggregate logs do not record tank assignments and cannot turn low DTPS into a tier.",
    sources: ["classTuning", "clientGuides", "tankMechanics", "paladinDeepDive"],
  },
  {
    providerKey: "Druid::Guardian",
    spec: "Feral Druid (Bear)",
    mode: "raid",
    roleFocus: "High-EHP boss/off-tank with DPS flex · Mechanic Editorial",
    survival:
      "December armor and dodge increases reinforce high effective health against physical bosses.",
    threat:
      "Monitor threat ceilings after December threat-multiplier reductions on bursty raid openers.",
    cooldownsAndControl:
      "Can shift to Cat DPS when only one tank is needed, adding raid damage on single-tank bosses.",
    groupUtility:
      "Melee crit aura, Battle Resurrection and Innervate add strong utility when the roster lacks another Druid.",
    dtpsNote:
      "Observed raid DTPS index sits near the 100 cohort median; aggregate logs do not separate main-tank from off-tank or cat-flex windows, so treat DTPS strictly as descriptive context.",
    sources: ["classTuning", "clientGuides", "tankMechanics"],
  },
];

export type HealerEditorialEvaluation = {
  readonly providerKey: string;
  readonly spec: string;
  readonly mode: "dungeon" | "raid";
  readonly roleFocus: string;
  readonly effectiveHealing: string;
  readonly absorbsAndMitigation: string;
  readonly manaAndDispels: string;
  readonly groupUtility: string;
  readonly hpsNote: string;
  readonly sources: readonly DecisionSource[];
};

// Mechanic-based editorial guidance for Healers. Raw HPS is never treated as a strength tier,
// and aggregate /statistics logs cannot establish assignment, overheal or full mitigation causality.
export const WOW_HEALER_ROLE_EVALUATIONS: readonly HealerEditorialEvaluation[] = [
  {
    providerKey: "Priest::Holy",
    spec: "Holy Priest",
    mode: "dungeon",
    roleFocus: "All-purpose party stabilizer · Mechanic Editorial",
    effectiveHealing:
      "Fast direct triage plus party-wide recovery cover unpredictable dungeon pulls.",
    absorbsAndMitigation:
      "Power Word: Shield provides quick burst cushions before direct heals land.",
    manaAndDispels:
      "Magic and Disease dispels solve key Level 55-60 dungeon debuffs; pace flash heals.",
    groupUtility: "Power Word: Fortitude and Divine Spirit strengthen every five-player party.",
    hpsNote:
      "Observed dungeon HPS index sits above the 100 cohort median; broad direct and group healing tools may contribute, though aggregate logs cannot separate encounter pace or overhealing.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Priest::Discipline",
    spec: "Discipline Priest",
    mode: "dungeon",
    roleFocus: "Proactive damage prevention · Mechanic Editorial",
    effectiveHealing: "Solid direct follow-up once shields absorb initial tank or party spikes.",
    absorbsAndMitigation:
      "Preventive shields help stop deaths before health bars drop—preventive value that raw aggregate HPS cannot fully capture.",
    manaAndDispels:
      "Strong mana control with Magic and Disease dispels for Stratholme/Scholomance.",
    groupUtility: "Fortitude, Spirit and defensive cooldowns keep fragile pulls stable.",
    hpsNote:
      "Observed dungeon HPS index sits near the 100 cohort median; aggregate avg_hps does not document full preventive mitigation value or encounter assignments.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Druid::Restoration",
    spec: "Restoration Druid",
    mode: "dungeon",
    roleFocus: "Mobile HoT smoothing · Mechanic Editorial",
    effectiveHealing:
      "Healing over time and Wild Growth keep rolling dungeon pulls moving smoothly.",
    absorbsAndMitigation:
      "Relies on pre-HoTs rather than absorbs; anticipate sharp tank spikes early.",
    manaAndDispels: "Curse and Poison removal plus Innervate provide steady dungeon uptime.",
    groupUtility: "Mark of the Wild and Battle Resurrection rescue accidental dungeon deaths.",
    hpsNote:
      "Observed dungeon HPS index sits near the 100 cohort median; HoT uptime and pull speed may influence throughput, but aggregate logs do not measure overhealing or emergency saves.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Shaman::Restoration",
    spec: "Restoration Shaman",
    mode: "dungeon",
    roleFocus: "Stacked-group healing & totem support · Mechanic Editorial",
    effectiveHealing:
      "Chain Heal shines in melee-heavy parties; single-target heals cover tank pulls.",
    absorbsAndMitigation:
      "Lacks strong absorption shields; relies on proactive casts and totem protection.",
    manaAndDispels:
      "Poison/Disease cleansing totems and group-scoped Mana Tide help long dungeon clears.",
    groupUtility:
      "Raid-wide offensive/defensive totems (such as Windfury, Strength of Earth, Grace of Air), Tremor and Grounding speed clears.",
    hpsNote:
      "Observed dungeon HPS index sits below the 100 cohort median; party spread, group composition or totem globals may affect logged HPS, and aggregate logs cannot prove the cause.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Paladin::Holy",
    spec: "Holy Paladin",
    mode: "dungeon",
    roleFocus: "Tank-anchor triage & Cleanse utility · Mechanic Editorial",
    effectiveHealing:
      "Reliable, mana-efficient single-target heals plus AoE healing keep tanks upright.",
    absorbsAndMitigation:
      "Plate durability, Divine Shield and Blessing of Protection prevent healer/ally deaths.",
    manaAndDispels:
      "Paladin baseline Cleanse removes Magic, Poison and Disease in one cast—valuable in Scholomance/Stratholme if no other Paladin covers it.",
    groupUtility:
      "Paladin baseline Blessings (Kings/Wisdom) and auras add high value when no other Paladin is in the party.",
    hpsNote:
      "Observed dungeon HPS index sits below the 100 cohort median; single-target tank focus or encounter damage profiles may influence raw HPS, though aggregate logs do not report overhealing or healing assignments.",
    sources: ["classTuning", "clientGuides", "healerMechanics", "paladinDeepDive"],
  },
  {
    providerKey: "Druid::Restoration",
    spec: "Restoration Druid",
    mode: "raid",
    roleFocus: "Raid-wide HoT & Wild Growth throughput · Mechanic Editorial",
    effectiveHealing:
      "Blanket HoTs and Wild Growth cover continuous raid-wide damage in 10/20/40-player encounters.",
    absorbsAndMitigation:
      "Pre-HoT coverage buffers steady ticks; pair with direct tank healers for sudden boss spikes.",
    manaAndDispels: "Innervate supports long boss fights alongside Curse and Poison removal.",
    groupUtility:
      "Battle Resurrection and Mark of the Wild are high-value roster utility when the raid needs Druid coverage.",
    hpsNote:
      "Observed raid HPS index sits highest in the full-coverage cohort; continuous raid-wide HoT profiles may contribute, though aggregate logs cannot prove assignment or overheal breakdown.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Priest::Holy",
    spec: "Holy Priest",
    mode: "raid",
    roleFocus: "Flexible raid & spot-triage backbone · Mechanic Editorial",
    effectiveHealing: "Handles both stacked raid bursts and sudden single-target triage smoothly.",
    absorbsAndMitigation: "Emergency shields supplement high-throughput direct and group casts.",
    manaAndDispels:
      "Critical Magic/Disease dispel coverage; coordinate mana regen on extended Hyjal bosses.",
    groupUtility:
      "Fortitude and Spirit buffs plus adaptable healing assignments across all raid sizes.",
    hpsNote:
      "Observed raid HPS index sits above the 100 cohort median with the largest raid healer parse sample; read alongside assignment flexibility rather than raw throughput alone.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Shaman::Restoration",
    spec: "Restoration Shaman",
    mode: "raid",
    roleFocus: "Melee/stacked Chain Heal & totem support · Mechanic Editorial",
    effectiveHealing:
      "Chain Heal excels whenever melee or stacked ranged groups take repeated splash damage.",
    absorbsAndMitigation:
      "Totems mitigate fear, poison and incoming spell mechanics rather than direct shields.",
    manaAndDispels:
      "Group-scoped Mana Tide Totem supports its own healer/caster party alongside Poison/Disease cleansing.",
    groupUtility:
      "Raid-wide totems (Strength of Earth, Grace of Air, Windfury, Flametongue) plus group-scoped Mana Tide add strong roster value depending on encounter needs and other Shamans present.",
    hpsNote:
      "Observed raid HPS index sits below the 100 cohort median; spread vs stacked raid positioning or healing assignments may influence logged HPS, which aggregate stats cannot separate.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    providerKey: "Paladin::Holy",
    spec: "Holy Paladin",
    mode: "raid",
    roleFocus: "Conditional tank-healing specialist · Mechanic Editorial",
    effectiveHealing:
      "Holy-spec strengths center on sustained, mana-efficient single-target tank healing during heavy boss melee windows.",
    absorbsAndMitigation:
      "Paladin baseline Blessing of Protection, Freedom and aura tools help prevent critical deaths when assigned.",
    manaAndDispels:
      "Strong single-target mana efficiency on long encounters, plus Paladin baseline triple-type Cleanse when the roster needs dispel coverage.",
    groupUtility:
      "Adds Paladin baseline Blessings (Kings/Wisdom; Salvation was removed before launch) if the raid lacks Retribution or Protection Paladins—valuable for tank healing and buff fill-in rather than mandatory in every roster.",
    hpsNote:
      "Observed raid HPS index sits below the 100 cohort median; tank-healing assignments and encounter damage shape may lower raw HPS compared to raid-wide HoT healers, though aggregate logs cannot prove assignment causality.",
    sources: [
      "classTuning",
      "clientGuides",
      "healerMechanics",
      "paladinDeepDive",
      "betaFinalNotes",
    ],
  },
  {
    providerKey: "Priest::Discipline",
    spec: "Discipline Priest",
    mode: "raid",
    roleFocus: "Predictable-spike mitigation (Partial Raid Coverage) · Mechanic Editorial",
    effectiveHealing:
      "Complements throughput healers by stabilizing targets before lethal hits land.",
    absorbsAndMitigation:
      "Core raid value sits in proactive absorption shields and mitigation rather than reactive throughput alone.",
    manaAndDispels:
      "Brings Fortitude, Spirit and Magic/Disease dispels with strong mana efficiency.",
    groupUtility:
      "Pairs well with throughput healers (Holy Priest/Resto Druid) when predictable spikes threaten deaths.",
    hpsNote:
      "Excluded from the full-coverage raid HPS cohort due to partial raid coverage (insufficient parses in multiple raids); evaluate via shield mechanics until full raid coverage is available.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
];

export const WOW_PVP_DECISIONS = [
  {
    objective: "Flag carrying and escape",
    choice:
      "Consider Druid forms (Feral/Restoration) or mobility and freedom support (Paladin/Shaman).",
    condition: "Practice route and healer coordination; mobility does not guarantee a capture.",
  },
  {
    objective: "Defending an objective",
    choice: "Consider Rogue stealth and interrupts, or Hunter traps and ranged pressure.",
    condition: "Control and delaying a capture can matter more than the damage meter.",
  },
  {
    objective: "Team-fight pressure",
    choice:
      "Compare Mage control, Warlock periodic pressure and melee uptime (Warrior/Retribution/Rogue).",
    condition: "Your group's control, dispels and target calls matter more than a duel result.",
  },
  {
    objective: "Supporting a group",
    choice:
      "Consider Priest shields and dispels, Paladin defensive blessings and mobile Druid/Shaman healing.",
    condition: "Test range, protection, mana and coordination with the team's intended objective.",
  },
] as const;

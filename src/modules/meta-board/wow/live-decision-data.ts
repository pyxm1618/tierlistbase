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
  leveling: "https://overgear.com/guides/wow-forever/best-leveling-class/",
  playerExperience:
    "https://www.reddit.com/r/wowforever/comments/1yif46f/some_notes_on_early_leveling_with_different/",
  foreverLogs: "https://foreverlogs.gg/",
  warcraftLogs: "https://forever.warcraftlogs.com/",
  tankMechanics: "https://www.wowhead.com/forever/guide/classes/tier-lists/tank-pve-rankings",
  healerMechanics: "https://www.wowhead.com/forever/guide/classes/tier-lists/healer-pve-rankings",
  sourceTerms: "https://foreverlogs.gg/docs/api",
} as const;

type DecisionSource = keyof typeof WOW_LIVE_SOURCES;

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
};

// Blizzard's published Forever race/class matrix, not the Classic Era matrix.
export const WOW_RACE_OPTIONS: readonly RaceOption[] = [
  {
    faction: "Alliance",
    race: "Dwarf",
    classes: ["Hunter", "Paladin", "Priest", "Rogue", "Shaman", "Warrior"],
  },
  {
    faction: "Alliance",
    race: "Gnome",
    classes: ["Mage", "Priest", "Rogue", "Warlock", "Warrior"],
  },
  {
    faction: "Alliance",
    race: "Human",
    classes: ["Hunter", "Mage", "Paladin", "Priest", "Rogue", "Warlock", "Warrior"],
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
  },
  {
    faction: "Horde",
    race: "Orc",
    classes: ["Hunter", "Mage", "Rogue", "Shaman", "Warlock", "Warrior"],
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
  },
  {
    faction: "Horde",
    race: "Undead",
    classes: ["Mage", "Paladin", "Priest", "Rogue", "Warlock", "Warrior"],
  },
  {
    faction: "Horde",
    race: "Skyborne",
    classes: ["Druid", "Hunter", "Rogue", "Shaman", "Warrior"],
  },
];

export function wowEligibleRaces(wowClass: WowClass, faction: RaceOption["faction"]) {
  return WOW_RACE_OPTIONS.filter(
    (option) => option.faction === faction && option.classes.includes(wowClass),
  ).map((option) => option.race);
}

export const WOW_LIVE_RAIDS = [
  { name: "Barrow Deeps", players: 10 },
  { name: "Hyjal Summit", players: 20 },
  { name: "Onyxia's Lair", players: 40 },
] as const;

// Official examples of near-cap dungeons, not a certified provider taxonomy.
export const WOW_LIVE_DUNGEON_EXAMPLES = [
  "Blackmaw Hold",
  "Shaper's Terrace",
  "Upper Blackrock Spire",
  "Stratholme",
  "Scholomance",
] as const;

export const WOW_LIVE_PERFORMANCE_STATUS = [
  {
    mode: "Level 60 dungeons",
    status: "Pending",
    reason: "Current phase, eligible specs and level-appropriate log coverage need verification.",
  },
  {
    mode: "Level 60 raids",
    status: "Pending",
    reason: "Separate encounters and hotfix windows before comparing DPS, tanking or healing.",
  },
  {
    mode: "PvP",
    status: "Unrated",
    reason: "Battleground objectives, duels and open-world fights need separate evidence.",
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

type EndgameRoleDecision = {
  readonly role: "DPS" | "Tank" | "Healer";
  readonly spec: string;
  readonly dungeon: string;
  readonly raid: string;
  readonly limit: string;
  readonly sources: readonly DecisionSource[];
};

// Functional comparisons from class mechanics. No implied ordering or measured grades.
export const WOW_ENDGAME_ROLE_DECISIONS: readonly EndgameRoleDecision[] = [
  {
    role: "DPS",
    spec: "Balance Druid",
    dungeon: "Ranged spell damage and control let you contribute when melee access is limited.",
    raid: "Compare sustained spell uptime with fights that require frequent movement.",
    limit:
      "Mana use and the revised Eclipse and Dreamstate talents matter; do not use Classic-era assumptions.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Feral Druid (Cat)",
    dungeon: "Mobile melee damage and access to forms suit changing pack situations.",
    raid: "Consider melee uptime and the loss of damage while using defensive or support forms.",
    limit: "A cat build is not a bear tank evaluation; gear and talent differences matter.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Beast Mastery Hunter",
    dungeon: "A pet can maintain pressure while the player manages range and traps.",
    raid: "Check pet uptime and survival as well as player damage in boss mechanics.",
    limit: "December pet hit, damage and health fixes make pre-fix comparisons unreliable.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Marksmanship Hunter",
    dungeon: "Ranged direct damage is useful when targets must be reached from a distance.",
    raid: "Account for movement and line of sight when comparing direct ranged output.",
    limit: "Petless and pet-based builds must not be pooled as identical configurations.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Survival Hunter",
    dungeon: "Traps and close-range tools suit a group that can maintain controlled packs.",
    raid: "Compare melee and ranged configurations separately on bosses.",
    limit:
      "Recent trap fixes and damage tuning affect the evidence; avoid treating all Survival builds alike.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Arcane Mage",
    dungeon: "Timed spell bursts can help with priority targets in short pulls.",
    raid: "Choose sustained or burst sequences around movement and fight length.",
    limit: "Mana constraints and recovery opportunities affect repeatable output.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Fire Mage",
    dungeon: "Direct spell damage and target switching can help focus dangerous enemies.",
    raid: "Consider windows for sustained damage, critical effects and boss movement.",
    limit: "Do not transfer optimized single-target simulations directly to multi-target runs.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Frost Mage",
    dungeon: "Range and slows can reduce pressure on the party during controlled pulls.",
    raid: "Assess boss susceptibility to control separately from raw spell damage.",
    limit: "Defensive and control value does not imply the highest raid DPS.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Retribution Paladin",
    dungeon: "Melee damage comes with blessings and situational defensive support.",
    raid: "Consider available blessings, melee uptime and the needs of the raid.",
    limit: "December tuning changed damage and threat-related effects; avoid old Beta grades.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Shadow Priest",
    dungeon:
      "Sustained Shadow pressure is useful where targets live long enough for periodic damage.",
    raid: "Shadow effects and support value depend on the encounter and the group's composition.",
    limit: "December Shadow tuning changes the comparison; mana remains a consideration.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Assassination Rogue",
    dungeon: "Poisons and focused attacks suit durable priority targets.",
    raid: "Compare poison uptime and target switches on each boss.",
    limit: "December Rogue damage tuning invalidates simple launch-week carryover.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Combat Rogue",
    dungeon: "Weapon-focused attacks and interrupts support controlled melee pulls.",
    raid: "Assess sustained melee uptime and weapon availability.",
    limit: "Weapon upgrades and the duration of each target can change results.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Subtlety Rogue",
    dungeon: "Stealth-based opening tools help select and control priority targets.",
    raid: "Compare sustained boss uptime rather than only opening burst.",
    limit: "Different opener opportunities and December tuning require separate evidence.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Elemental Shaman",
    dungeon:
      "Ranged spell attacks and totems support parties that can remain within effective range.",
    raid: "Consider spell uptime, mana and the group's elemental support needs.",
    limit: "December Elemental mana and cooldown changes affect sustained performance.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Enhancement Shaman",
    dungeon: "Melee weapon damage and totems fit parties with reliable melee access.",
    raid: "Assess weapon-dependent output, movement and party utility together.",
    limit:
      "December spell changes require fresh data; do not infer strength from old weapon builds.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Affliction Warlock",
    dungeon: "Periodic damage suits longer pulls with multiple durable targets.",
    raid: "Compare damage-over-time uptime on bosses and target transitions.",
    limit: "Short-lived targets and movement change the value of long-duration effects.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Demonology Warlock",
    dungeon:
      "A demon offers continuing pressure while the player handles control or repositioning.",
    raid: "Compare both demon and player uptime on encounters with movement.",
    limit: "Pet mechanics and survival must be part of any comparable build assumptions.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Destruction Warlock",
    dungeon: "Direct spell damage supports focused priority targets.",
    raid: "Consider spell uptime and mana across the encounter length.",
    limit: "Burst potential is not a substitute for measured sustained performance.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Arms Warrior",
    dungeon: "A two-handed weapon and stance tools suit targeted melee pressure.",
    raid: "Evaluate melee uptime, weapon quality and the encounter's damage opportunities.",
    limit: "Rage availability and weapon investment materially change output.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "DPS",
    spec: "Fury Warrior",
    dungeon: "Repeated weapon attacks reward reliable contact with enemies.",
    raid: "Assess sustained uptime and equipment before comparing melee builds.",
    limit: "Do not compare well-equipped dual-weapon builds with ordinary leveling gear.",
    sources: ["clientGuides", "talentChanges", "classTuning"],
  },
  {
    role: "Tank",
    spec: "Protection Warrior",
    dungeon: "Shield-based mitigation, interrupts and target control suit planned pulls.",
    raid: "Shield Wall and Last Stand are tools for dangerous damage windows.",
    limit: "Compare rage, cooldown availability, threat and actual damage taken.",
    sources: ["classes", "clientGuides", "tankMechanics"],
  },
  {
    role: "Tank",
    spec: "Protection Paladin",
    dungeon: "Consecration and other Holy attacks help establish threat across a pack.",
    raid: "Assess Holy threat, defensive cooldowns and the encounter damage profile.",
    limit: "December Righteous Fury threat increased while several damage effects decreased.",
    sources: ["classTuning", "clientGuides", "tankMechanics"],
  },
  {
    role: "Tank",
    spec: "Feral Druid (Bear)",
    dungeon: "Armor and health support sustained physical damage; manage pack threat.",
    raid: "Consider steady incoming hits and swap or off-tank responsibilities.",
    limit: "December armor and dodge increased while several threat multipliers decreased.",
    sources: ["classTuning", "clientGuides", "tankMechanics"],
  },
  {
    role: "Healer",
    spec: "Holy Paladin",
    dungeon: "Direct healing supports focused damage on the tank and emergency saves.",
    raid: "Consider assigned tank healing instead of comparing raw group HPS alone.",
    limit: "Check movement, raid-wide healing demand and mana on long encounters.",
    sources: ["classTuning", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Discipline Priest",
    dungeon: "Absorption can prevent a dangerous hit before direct healing is needed.",
    raid: "Plan mitigation and shielding around predictable incoming damage.",
    limit: "Separate prevented damage and actual healing; avoid comparing only HPS.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Holy Priest",
    dungeon: "Direct heals and group recovery offer tools for varied party damage.",
    raid: "Assign single-target or group recovery according to encounter mechanics.",
    limit: "Mana, overhealing and positioning determine the value of actual output.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Restoration Shaman",
    dungeon: "Chain Heal and totems support groups that remain within effective range.",
    raid: "Choose assignments where chained healing and party utility can reach allies.",
    limit: "Spread players or long movement windows can reduce the value of these tools.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
  {
    role: "Healer",
    spec: "Restoration Druid",
    dungeon: "Healing over time can cover expected damage while supporting other allies.",
    raid: "Prepare healing effects for ongoing group damage and use Wild Growth as needed.",
    limit: "Check mana, cast timing and direct recovery needs; HPS is not a universal grade.",
    sources: ["classes", "clientGuides", "healerMechanics"],
  },
];

export const WOW_PVP_DECISIONS = [
  {
    objective: "Flag carrying and escape",
    choice: "Consider Druid forms or other mobility and recovery tools.",
    condition: "Practice route and healer coordination; mobility does not guarantee a capture.",
  },
  {
    objective: "Defending an objective",
    choice: "Consider Rogue stealth and interrupts, or Hunter traps and ranged pressure.",
    condition: "Control and delaying a capture can matter more than the damage meter.",
  },
  {
    objective: "Team-fight pressure",
    choice: "Compare Mage control, Warlock periodic pressure and melee uptime.",
    condition: "Your group's control, dispels and target calls matter more than a duel result.",
  },
  {
    objective: "Supporting a group",
    choice: "Consider Priest shields, Paladin defensive support and mobile healing choices.",
    condition: "Test range, protection, mana and coordination with the team's intended objective.",
  },
] as const;

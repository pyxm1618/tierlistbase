import { WOW_CLASSES } from "@/platform/games/wow-classes";

export type WowClass = (typeof WOW_CLASSES)[number];

export const WOW_LIVE_REVIEWED_AT = "2026-12-12";
export const WOW_LIVE_SOURCES = {
  classes: "https://worldofwarcraft.blizzard.com/en-us/news/24304075/",
  launch:
    "https://worldofwarcraft.blizzard.com/en-us/news/24315820/world-of-warcraft-forever-now-live",
  dungeons: "https://worldofwarcraft.blizzard.com/en-us/news/24301455",
  raids:
    "https://worldofwarcraft.blizzard.com/en-us/news/24320506/las-bandas-de-world-of-warcraft-forever-comienzan-el-9-de-diciembre",
  hotfixes:
    "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-11-2026/2403040/1",
  classTuning:
    "https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-%E2%80%93-december-4-7/2438971",
  leveling: "https://overgear.com/guides/wow-forever/best-leveling-class/",
  playerExperience:
    "https://www.reddit.com/r/wowforever/comments/1yif46f/some_notes_on_early_leveling_with_different/",
  foreverLogs: "https://foreverlogs.gg/",
  warcraftLogs: "https://forever.warcraftlogs.com/",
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
    caveat: "December tuning changed both threat and mitigation; damage alone cannot rank tanks.",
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
    caveat: "Lower-rank shields improved December 11; that does not establish a raid healing buff.",
    sources: ["classes", "leveling", "classTuning", "hotfixes"],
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
    caveat: "December 11 improved lower-rank defensive spells, not their maximum ranks.",
    sources: ["classes", "leveling", "hotfixes", "playerExperience"],
  },
  Warlock: {
    leveling: "Affliction for sustained questing; a pet-focused alternative is worth comparing.",
    solo: "Balance damage-over-time uptime, pet survival and your own health recovery.",
    group: "Consider sustained damage and utility rather than ranking by a short damage burst.",
    caveat: "Lower-rank Drain Life improved December 11; max-rank Drain Life was unchanged.",
    sources: ["classes", "leveling", "hotfixes", "playerExperience"],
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

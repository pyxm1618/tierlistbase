import type { ModeKey, Rating } from "./data";

export const editorialDate = "2026-12-12";
export const editorialUpdate = "December winter update (December 3 / December 10 releases)";
export const buildPhases = ["Reviewed build", "Base", "Phase 1", "Phase 2", "Phase 3", "Archive"] as const;
export type BuildPhase = (typeof buildPhases)[number];
export type EvidenceKind = "Editorial" | "Battle-supported" | "Provisional";
export type ReviewGrade = { mode: ModeKey; grade: Exclude<Rating, "NR">; reason: string; kind: EvidenceKind; battle?: string };
export type EditorialProfile = {
  name: string;
  phase: Exclude<BuildPhase, "Reviewed build" | "Archive">;
  source: string;
  roles: string[];
  newPlayer: string;
  investment: string;
  priority: string;
  build: { budget: string; target: string; order: string; gear: string; cube: string; condition: string };
  grades: ReviewGrade[];
};

// Original editorial assessments; grades are judgments, not measured battle statistics.
// Numeric skill targets are spending ceilings for the stated use, not proven breakpoints.
export const editorialProfiles: EditorialProfile[] = [
  {
    "name": "Crown",
    "phase": "Base",
    "source": "https://enikk.app/characters/crown",
    "roles": [
      "Buff",
      "Shield"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 and Burst, then S1",
      "gear": "Survival first; do not reroll damage lines for support",
      "cube": "Resilience",
      "condition": "Pair with a healer when possible; shield and reload buffs benefit multiple carry types."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SSS",
        "reason": "Shield uptime and team reload/damage support stabilize high-deficit waves.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Teamwide multipliers and reload support make the B2 slot efficient across damage types.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Protection helps, but the slower MG gauge and delayed defensive value compete with dedicated opening-arena B2s.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anis: Star",
    "phase": "Base",
    "source": "https://enikk.app/characters/anis-star",
    "roles": [
      "Buff",
      "CDR",
      "Healing",
      "Burst gauge",
      "Re-entry"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 and Burst",
      "gear": "Survival before damage; check DEF-gated effect",
      "cube": "Resilience",
      "condition": "If another regular B1 is present, plan her re-entry and the advancing B1; otherwise use her own advancing cycle."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SSS",
        "reason": "CDR, sustain and a conditional two-B1 chain support fast wave cycles.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Healing and offensive buffs let a fire-oriented or mixed carry team retain a damage slot.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Gauge support and opening utility can matter before sustained damage; verify the second B1 path.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Marian: Queen",
    "phase": "Base",
    "source": "https://enikk.app/characters/marian-queen",
    "roles": [
      "Damage",
      "Wave clear",
      "Debuff"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Core",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst then damage passives",
      "gear": "ATK, matching elemental damage, ammo where useful",
      "cube": "Resilience",
      "condition": "Fire-weak targets and clustered enemies favor her; provide a stable B1/B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SSS",
        "reason": "Periodic spears plus Burst core and area hits cover waves without giving up the carry slot.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Fire core hits and damage-taken support are valuable in long fights; observed fire Raid carry.",
        "kind": "Battle-supported",
        "battle": "https://note.com/shiro_gov/n/nea61a6aec590"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Strong area damage but MG charge timing and first-burst survival determine arena performance.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Scarlet: Goddeath",
    "phase": "Base",
    "source": "https://enikk.app/characters/scarlet-goddeath",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Core",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and main damage passive",
      "gear": "ATK, elemental damage, ammo/reload as applicable",
      "cube": "Resilience",
      "condition": "Fire advantage and multiple aligned targets reward piercing geometry; use a reload/buff core."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Wide piercing shots and stronger Burst reach make her a reliable second wave carry.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Sustained pierce, critical damage and reload windows scale especially well on fire-weak targets.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Wide opening damage can decide a matchup if the team reaches B3 first.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL"
      }
    ]
  },
  {
    "name": "Rapi: Red Hood",
    "phase": "Base",
    "source": "https://enikk.app/characters/rapi-red-hood",
    "roles": [
      "Damage",
      "CDR",
      "Wave clear"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Core",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and damage passive; CDR if B1",
      "gear": "ATK, elemental damage, ammo",
      "cube": "Resilience",
      "condition": "No other regular B1: she changes stage and cooldown; with one she is B3. Do not count both stages in the same planned rotation."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SSS",
        "reason": "Flexible B1 or B3 assignment plus projectile damage relieves early roster constraints.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Flexible rotation and strong fire carry value; check B1 versus B3 role before comparison.",
        "kind": "Battle-supported",
        "battle": "https://note.com/shiro_gov/n/nea61a6aec590"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Useful role flexibility but MG charge timing is less favorable than dedicated rush units.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Little Mermaid",
    "phase": "Base",
    "source": "https://enikk.app/characters/little-mermaid",
    "roles": [
      "Buff",
      "CDR",
      "Burst gauge",
      "Debuff"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "CDR and gauge/buff skills before damage",
      "gear": "Survival; ammo only if her firing uptime benefits",
      "cube": "Bastion",
      "condition": "High firing/ammo consumption allies increase gauge contribution; retain a reliable advancing B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SSS",
        "reason": "Fast rotations and gauge acceleration help across mixed waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "CDR plus focused-target utility works across sustained carry teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Gauge effects and control can improve first-cycle access; test composition timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Liter",
    "phase": "Base",
    "source": "https://enikk.app/characters/liter",
    "roles": [
      "Buff",
      "CDR",
      "Cover repair"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 and Burst, then S2",
      "gear": "Survival; no damage OL priority",
      "cube": "Resilience",
      "condition": "A dependable 20s B1; ramped CDR and short ATK buff need repeated Full Bursts."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Reliable CDR and cover repair solve early and midgame progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Reliable cycling and ATK buff support multiple damage types; burst timing matters.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Ramped cooldown utility is less decisive in a short arena opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Snow White: Heavy Arms",
    "phase": "Base",
    "source": "https://enikk.app/characters/snow-white-heavy-arms",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst then charge/target skills",
      "gear": "ATK, elemental damage; test charge breakpoints",
      "cube": "Resilience",
      "condition": "Enhanced charged shots reward aligned core/parts targets; protect the charge window."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Multi-target lock-on and piercing charge cover dense waves.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Parts damage and enhanced shots reward large targets and charge-window buffs.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Long charge windows are easier to interrupt than quick opening nukes.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Nayuta",
    "phase": "Base",
    "source": "https://enikk.app/characters/nayuta",
    "roles": [
      "Buff",
      "Healing",
      "Shield"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Stack and team buff skills before damage",
      "gear": "Survival; avoid damage OL rerolls",
      "cube": "Resilience",
      "condition": "Benefits from stacking over repeated cycles; initial indomitability is time-limited."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Initial protection plus stacking healing and offensive support help difficult waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Stacked core/attack and healing support reward sustained Raid cycles.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Opening indomitability offers real defensive value; not permanent invulnerability.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mint",
    "phase": "Base",
    "source": "https://enikk.app/characters/mint",
    "roles": [
      "Buff",
      "Healing",
      "Pierce support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Team buff and healing mode before personal damage",
      "gear": "Survival, uptime",
      "cube": "Resilience",
      "condition": "Match singing mode and projectile/pierce carries; account for Prika's extended B2 cooldown."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Flexible sustain or damage support fits many waves but mode setup matters.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Projectile/pierce and critical buffs favor matched sustained teams.",
        "kind": "Battle-supported",
        "battle": "https://note.com/shiro_gov/n/nea61a6aec590"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Mode-dependent long-cycle buffs are less reliable for a first-burst race.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Prika",
    "phase": "Base",
    "source": "https://enikk.app/characters/prika",
    "roles": [
      "Buff",
      "Healing",
      "Pierce support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Full-charge support before Burst damage",
      "gear": "Survival, charge uptime",
      "cube": "Resilience",
      "condition": "40s B2, with Mint cooldown interaction; keep another advancing B2 for repeated cycles."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing and specialized damage support are useful when the other B2 covers rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Pierce and explosion support can justify a specialist Raid slot.",
        "kind": "Battle-supported",
        "battle": "https://note.com/shiro_gov/n/nea61a6aec590"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Charge setup and conditional B2 availability are less attractive for a quick arena opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Naga",
    "phase": "Base",
    "source": "https://enikk.app/characters/naga",
    "roles": [
      "Buff",
      "Healing",
      "Cover repair"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 then Burst",
      "gear": "Survival; no damage OL priority",
      "cube": "Resilience",
      "condition": "Use an actual shield provider to unlock extra buffs; attacks on cores gain the most."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Cover repair, healing and shield-linked core buffs improve hard waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Core amplification and healing support precise core-hitting carries.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Most value depends on team shields/core mechanics rather than fast opening damage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Tia",
    "phase": "Base",
    "source": "https://enikk.app/characters/tia",
    "roles": [
      "Shield",
      "Buff",
      "Re-entry"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Cooldown/cover skill before defensive Burst",
      "gear": "Survival and HP",
      "cube": "Resilience",
      "condition": "B1 re-entry requires an advancing B1; cover repair helps cooldown, especially alongside Naga."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Shield and damage support are strong in a functioning cover-repair chain.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Conditional support is valuable but two support slots and cover uptime constrain flexibility.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra B1 activation can delay the opening B3; avoid an incomplete chain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Alice",
    "phase": "Base",
    "source": "https://enikk.app/characters/alice",
    "roles": [
      "Damage",
      "Pierce"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "10/4/10",
      "order": "S1 and Burst to charge breakpoint; then S2",
      "gear": "Charge speed to useful breakpoint, ATK, ammo, elemental damage",
      "cube": "Resilience",
      "condition": "Maintain HP threshold for piercing; high charge speed and manual fire improve output."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Fast piercing after investment can clear waves; low-investment output is less reliable.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Core/parts pierce and charge scaling reward high investment and manual timing.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Charged opening damage can work, but she needs time and protection to fire.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Cinderella",
    "phase": "Base",
    "source": "https://enikk.app/characters/cinderella",
    "roles": [
      "Damage",
      "Shield"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and HP-scaling passive",
      "gear": "Elemental damage, ATK where effective, ammo; HP through gear/skills",
      "cube": "Resilience",
      "condition": "HP-scaling multi-hit Burst favors single targets and surviving the first cycle."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Random repeated hits can overkill small waves; durable decoy helps in harder content.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Multiple hits on one boss and HP scaling provide strong electric carry value.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Multi-hit nuke and durability fit protected opening teams.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Cinderella: Crystal Wave",
    "phase": "Base",
    "source": "https://enikk.app/characters/cinderella-crystal-wave",
    "roles": [
      "Damage",
      "Burst gauge",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and reload-mode passives",
      "gear": "ATK, elemental damage, ammo according to mode",
      "cube": "Resilience",
      "condition": "Reload switches target behavior; choose core versus parts according to geometry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Mode flexibility and decoy cover varied waves.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/campaign/26-27"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Core/parts modes and burst output reward target-specific rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Gauge support and decoy make protected first-Burst teams plausible.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mast: Romantic Maid",
    "phase": "Base",
    "source": "https://enikk.app/characters/mast-romantic-maid",
    "roles": [
      "Buff",
      "Distributed damage support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Distributed damage/reload buffs first",
      "gear": "Survival; avoid damage OL rerolls",
      "cube": "Resilience",
      "condition": "Pair with Anchor: Innocent Maid or plan stack clearing and 40s B2 alternation."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Stacked buffs improve carry damage, but stun risk and two B2 slots constrain waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Distributed damage and reload support reward a matched pair.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stack buildup and self-stun risk work against a fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anchor: Innocent Maid",
    "phase": "Base",
    "source": "https://enikk.app/characters/anchor-innocent-maid",
    "roles": [
      "Buff",
      "Healing",
      "Distributed damage support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Healing/stack clear then team buffs",
      "gear": "Survival, uptime",
      "cube": "Resilience",
      "condition": "Alternate 40s B2 with Mast maid; account for stack clearing on repeated Full Bursts."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Healing and pair synergy stabilize repeated waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enables longer Mast-maid rotations and distributed damage teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Repeated-cycle pair payoff is unlikely to dominate the opening arena cycle.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Scarlet: Black Shadow",
    "phase": "Base",
    "source": "https://enikk.app/characters/scarlet-black-shadow",
    "roles": [
      "Damage",
      "Distributed damage"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and distributed damage skills",
      "gear": "ATK, elemental damage, charge/ammo where needed",
      "cube": "Resilience",
      "condition": "Distributed damage concentrates on a lone target; pair with relevant support, not generic hit-count assumptions."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Rapid charged distributed damage covers mobs well.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Strong single-target concentration and self-reload fit sustained wind damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Launcher charge and distributed burst help, but enemy count dilutes individual damage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Modernia",
    "phase": "Base",
    "source": "https://enikk.app/characters/modernia",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Normal attack damage skills; Burst for waves",
      "gear": "ATK, elemental damage, ammo",
      "cube": "Bastion",
      "condition": "Her longer Full Burst helps waves but can cost Raid cycles; use off-Burst when appropriate."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Sustained MG and extended wave-clearing Burst remain useful for progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Strong off-Burst fire damage; prolonged Full Burst can lower team rotation frequency.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Slow MG gauge and long damage horizon are weak against early rush.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Red Hood",
    "phase": "Base",
    "source": "https://enikk.app/characters/red-hood",
    "roles": [
      "Damage",
      "Pierce",
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst then damage/charge skills",
      "gear": "ATK, elemental damage, useful charge speed, ammo",
      "cube": "Resilience",
      "condition": "Shared 40s cooldown and one-time B1/B2 resets: supply permanent later-stage partners."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Flexible first-cycle burst and piercing shots handle difficult waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Pierce and first-cycle amplification support core/parts damage, with permanent later-stage partners.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Flexible first-cycle and strong B3 can finish early if her chain is planned.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "D: Killer Wife",
    "phase": "Base",
    "source": "https://enikk.app/characters/d-killer-wife",
    "roles": [
      "Buff",
      "CDR",
      "Pierce support"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Full-charge CDR skill first",
      "gear": "Survival, firing uptime",
      "cube": "Resilience",
      "condition": "Full-charge shots trigger CDR; keep pierce/sniper allies for specialist buffs."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Reliable B1 CDR with full-charge uptime fits Elysion progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "CDR and sniper/pierce support enable focused boss compositions.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Repeated full-charge CDR is less important than first-cycle speed.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Blanc",
    "phase": "Base",
    "source": "https://enikk.app/characters/blanc",
    "roles": [
      "Shield",
      "Healing",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and healing/defense skills",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "With another living squad 777 ally at Full Burst end she can reduce her 60s cooldown; otherwise use additional B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Sustain, damage taken and protection are valuable with a valid 777 chain.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Debuff and survival are useful, but a paired slot competes with stronger offensive B2s.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Indomitability on a vulnerable ally can preserve a carry through the opening nuke.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL"
      }
    ]
  },
  {
    "name": "Noir",
    "phase": "Base",
    "source": "https://enikk.app/characters/noir",
    "roles": [
      "Buff",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Ammo/ATK passive before Burst damage",
      "gear": "ATK, elemental damage if used as carry",
      "cube": "Resilience",
      "condition": "Keep HP above passive threshold and pair with Blanc if using her cooldown mechanic."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Ammo/attack support and pair effect improve sustained progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Passive ammo and attack help; shotgun range and paired-slot opportunity cost limit general Raid value.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun gauge has situational value but damage depends on opening range.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Jackal",
    "phase": "Base",
    "source": "https://enikk.app/characters/jackal",
    "roles": [
      "Burst gauge",
      "Damage share"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Arena core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Damage-share and gauge-relevant skill before Burst",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "Highest-ATK target selection and position affect damage share; verify team gauge and opponent."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Damage sharing can save a fragile carry but little sustained offensive buff.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "A defensive share occupies a slot better used by dedicated Raid amplifiers unless survival blocks completion.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SSS",
        "reason": "Opening damage share and launcher gauge are useful foundations for speed teams.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL"
      }
    ]
  },
  {
    "name": "Noah",
    "phase": "Base",
    "source": "https://enikk.app/characters/noah",
    "roles": [
      "Shield",
      "Taunt"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Arena core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst invulnerability first",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "40s B2; time the three-second protection and provide another B2 if repeated cycles matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Brief invulnerability can solve specific scripted danger but taunt and cooldown restrict general progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Timed invulnerability can salvage mechanics, at offensive slot cost.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SSS",
        "reason": "Team invulnerability can counter a first-burst nuke when timed correctly.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Noise",
    "phase": "Base",
    "source": "https://enikk.app/characters/noise",
    "roles": [
      "Healing",
      "Taunt"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Arena specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Healing and HP/taunt skills",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "40s B1; pair with advancing 20s B1 for repeat cycles, or use one-cycle arena plans."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Taunt and healing can stabilize specific waves, but 40s B1 complicates cycling.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Sustain can solve survival checks but has limited offensive contribution.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Taunt and HP sustain help protected opener or stall teams.",
        "kind": "Battle-supported",
        "battle": "https://enikk.app/champion-arena/matches/c9de05f4-6819-4608-9b14-3a29f642530d?composition=422301%3A235201%3A447001%3A582101%3A447101&season=42&server=ALL"
      }
    ]
  },
  {
    "name": "Biscuit",
    "phase": "Base",
    "source": "https://enikk.app/characters/biscuit",
    "roles": [
      "Healing",
      "Shield",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Arena specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Defender protection and relevant Burst",
      "gear": "Survival",
      "cube": "Resilience",
      "condition": "Protects defenders at low HP for limited triggers; pair with a defender and a sustainable B2 chain."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cover recovery and defender protection help difficult waves; 40s B2 needs rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Can prevent a failed run, but conditional protection costs damage versus standard B2s.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Repeated defender protection enables specific stall and counter comps.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Scarlet",
    "phase": "Base",
    "source": "https://enikk.app/characters/scarlet",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Attack passive and Burst",
      "gear": "ATK, elemental damage, ammo/reload",
      "cube": "Resilience",
      "condition": "HP loss and reload require sustain; AoE timing matters against waves."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Immediate screen damage remains useful, but HP and reload need support.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Strong normal fire with reload/HP constraints; dedicated single-target carries can win.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Screen nuke and retaliation are dangerous with fast gauge and protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Emilia",
    "phase": "Base",
    "source": "https://enikk.app/characters/emilia",
    "roles": [
      "Damage",
      "Wave clear",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Arena specialist",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and charged projectile skill",
      "gear": "ATK, elemental damage, charge speed where relevant",
      "cube": "Resilience",
      "condition": "Delayed charged nuke needs first-Burst access and surviving the charge; collaboration availability limited."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Large explosion can clear grouped mobs.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "AoE/charge geometry can help parts, but delay reduces single-target consistency.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Large charged nuke threatens clustered teams when protected through the wind-up.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "N102",
    "phase": "Base",
    "source": "https://enikk.app/characters/n102",
    "roles": [
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Burst first; stop when a better B1 is ready",
      "gear": "No OL investment for a temporary starter",
      "cube": "Resilience",
      "condition": "20s B1 attack buff without CDR; useful until a permanent cooldown support arrives."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cheap advancing B1 with a team attack buff helps new accounts.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "A functional early attack buffer lacks the long-cycle CDR of premium B1s.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Generic attack support does not solve speed or protection requirements.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rei",
    "phase": "Base",
    "source": "https://enikk.app/characters/rei",
    "roles": [
      "Taunt",
      "Shield"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Decoy/survival before Burst",
      "gear": "No OL rerolls for temporary use",
      "cube": "Resilience",
      "condition": "Decoy survival is conditional; use only if it fills a missing defensive slot."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Decoy helps early survival but little damage amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Defensive utility rarely raises damage if the team already survives.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Decoy can distract attacks in narrow matchups, not a dedicated rush core.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soda",
    "phase": "Base",
    "source": "https://enikk.app/characters/soda",
    "roles": [
      "Healing",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Healing/stack skill before Burst",
      "gear": "Survival",
      "cube": "Resilience",
      "condition": "20s B1 healer; stacks require uptime and she does not replace CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Stacked healing gives an accessible sustain B1.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Healing is useful only when needed; offensive support and CDR are limited.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Slow stacks and MG firing are poorly suited to short first-burst fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rupee",
    "phase": "Base",
    "source": "https://enikk.app/characters/rupee",
    "roles": [
      "Buff",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Team attack and stacks before Burst",
      "gear": "ATK only if retained long term",
      "cube": "Resilience",
      "condition": "20s advancing B2 and ramped attack; no major sustain."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "A straightforward B2 attack buff completes a starter rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Iron damage and attack support can fill a secondary team, with ramp and slot limits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Stack payoff is weaker in short arena rounds.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Viper",
    "phase": "Base",
    "source": "https://enikk.app/characters/viper",
    "roles": [
      "Debuff",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Target debuff before damage",
      "gear": "ATK if retained; survival",
      "cube": "Resilience",
      "condition": "Base B2 advances; stage-target triggers favor waves with a marked target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Advancing 20s B2 and target debuff help a budget team.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Stage-target damage support can fill a secondary team but lacks enhanced-item effects.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun range helps gauge situationally; target-based buffs are less reliable.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Viper",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/viper",
    "roles": [
      "Debuff",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Unlock Phase 2 for target effect before optional Phase 3",
      "gear": "ATK and elemental damage if retained",
      "cube": "Resilience",
      "condition": "Phase 2 retains an advancing B2 while adding target damage/debuff utility."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Extra stage-target effects improve progression without requiring a second B2.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Damage-over-time and defense debuff raise specialist value where target conditions hold.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Stage-target effects do not automatically solve arena timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Viper",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/viper",
    "roles": [
      "Debuff",
      "Damage",
      "Re-entry"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Only unlock when a second advancing B2 is secured",
      "gear": "ATK and elemental damage if retained",
      "cube": "Resilience",
      "condition": "Phase 3 re-enters B2; do not upgrade a sole advancing B2 without a replacement."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Strong target utility with an extra advancing B2; incomplete chains are invalid.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Enhanced target support is useful if the team can afford the extra B2 slot.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Re-entry can disrupt a rush sequence unless explicitly planned.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Privaty",
    "phase": "Base",
    "source": "https://enikk.app/characters/privaty",
    "roles": [
      "Buff",
      "Wave clear",
      "Control"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "7/4/4",
      "order": "Reload/ATK passive before Burst",
      "gear": "Survival or ATK if used as carry",
      "cube": "Resilience",
      "condition": "Ammo reduction can harm ammo-dependent allies; use with reload/last-bullet synergies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Wave stun and reload/attack support make her a useful early flex.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Non-Burst reload support helps matching teams; reduced ammo can harm others.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Screen stun can enable a follow-up against teams without immunity.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Privaty",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/privaty",
    "roles": [
      "Buff",
      "Debuff",
      "Control"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Upgrade passive team effect; do not assume Burst priority",
      "gear": "Survival before personal damage",
      "cube": "Resilience",
      "condition": "Full item improves attack damage but retains ammo interaction; check carry reload and last-bullet needs."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Improved team damage and reload support plus wave stun strengthen flex value.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SSS",
        "reason": "Enhanced attack damage support can outperform an alternative sustain flex in a matching fire lineup.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Stun remains useful; improved team buffs do not guarantee faster opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Helm",
    "phase": "Base",
    "source": "https://enikk.app/characters/helm",
    "roles": [
      "Healing",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/7",
      "order": "Healing Burst when required",
      "gear": "ATK if used to heal via damage; survival",
      "cube": "Resilience",
      "condition": "Base B3 healing trades a carry Burst for sustain; do not confuse base with Treasure."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing Burst can clear a survival wall, with damage opportunity cost.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Use if damage-based healing prevents failure; not generally a primary damage carry.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Healing may be too late against first-burst nukes.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Helm",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/helm",
    "roles": [
      "Healing",
      "Buff",
      "Damage",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Team damage support and enhanced Burst first",
      "gear": "ATK, elemental damage if used on-field",
      "cube": "Resilience",
      "condition": "Enhanced full-charge gauge and team attack damage support plus lifesteal; compare against needed flex role."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Team amplification and healing create a stronger flex than base.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced non-Burst support and sustain contribute to a matching fire team.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Improved charge gauge and sustain add options when the opening chain is valid.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Flora",
    "phase": "Base",
    "source": "https://enikk.app/characters/flora",
    "roles": [
      "Healing",
      "Shield"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Healing and survival before damage",
      "gear": "Survival",
      "cube": "Resilience",
      "condition": "40s B2 requires a partner; position adjacent allies deliberately."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Adjacent healing is useful but position and cooldown constrain wave teams.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "A sustain flex can help mechanics but offers limited base amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Position-based healing is conditional and slower than dedicated opening protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Flora",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/flora",
    "roles": [
      "Healing",
      "Shield",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Shield/attack support then enhanced Burst",
      "gear": "Survival",
      "cube": "Resilience",
      "condition": "Plan adjacent positions and a second B2; observed campaign lineup does not prove this exact phase."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Expanded shielding and attack support improve sustain in high-deficit waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Team attack and true-damage support make the enhanced flex useful on matching bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Better protection can help stall, but opening timing and position remain constraints.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Centi",
    "phase": "Base",
    "source": "https://enikk.app/characters/centi",
    "roles": [
      "Shield",
      "Burst gauge"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Shield skill before damage",
      "gear": "Survival and HP",
      "cube": "Resilience",
      "condition": "20s B2 shield and rapid launcher fire; no blanket claim of Phase 3 effects."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Frequent small shields and an advancing B2 help early waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defense and gauge can solve mechanics but weak direct boss amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Launcher gauge and shielding can accelerate and protect an opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Centi",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/centi",
    "roles": [
      "Shield",
      "Healing",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Shield/heal and enhanced debuff",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "Enhanced healing and defense effects need relevant conditions; use iron advantage where useful."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Added heal and debuff improve sustained high-deficit progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "More offensive and sustain value than base, with iron matchup benefits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Launcher gauge plus enhanced survival makes a stronger rush support.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bay",
    "phase": "Base",
    "source": "https://enikk.app/characters/bay",
    "roles": [
      "Damage share",
      "Shield"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Arena specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Protection before damage",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "40s B2; cover/damage sharing has positional and durability constraints."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Cover sharing can prevent death but restricts rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Defensive slot has little general boss damage payoff.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Damage distribution can keep key targets alive in specific arena openings.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bay",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/bay",
    "roles": [
      "Damage share",
      "Healing",
      "Cover repair"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Arena specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Enhanced cover and damage-share effects",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "Enhanced persistent sharing and cover recovery favor stall; plan actual opponent damage and B2 timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced cover/sustain improves survival when damage is spread.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Survival utility is situational, not a general damage recommendation.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Persistent damage sharing and cover restoration make her more compelling against burst teams.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Tove",
    "phase": "Base",
    "source": "https://enikk.app/characters/tove",
    "roles": [
      "Buff",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Stack/shotgun attack skills",
      "gear": "Survival and firing uptime",
      "cube": "Resilience",
      "condition": "Build only for a shotgun carry roster; base stack reliability limits her."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Shotgun specialization and ramp reduce general wave flexibility.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Shotgun team can use her attack/speed support when stacks cooperate.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stack setup is less useful than immediate arena protection or gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Tove",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/tove",
    "roles": [
      "Buff",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Enhanced stack reliability and shotgun speed effects",
      "gear": "Survival and uptime",
      "cube": "Resilience",
      "condition": "Favorite Item is targeted shotgun investment, not universal; keep a sustainable B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Improved consistency makes shotgun waves more practical, still restricted by range.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced ammo/attack/speed support substantially strengthens dedicated shotgun teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Enhanced shotgun buffs can help but do not replace speed and protection planning.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sky",
    "phase": "Base",
    "source": "https://enikk.app/characters/sky",
    "roles": [
      "Buff",
      "Pierce support"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Pierce support then Burst",
      "gear": "Survival",
      "cube": "Resilience",
      "condition": "40s B1; prolonged buff expiration can impose ATK loss/self-stun. Schedule another B1 and buff windows."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Pierce support has value on aligned waves; uptime and penalty constrain use.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Long pierce buff supports a matching carry with rotation/expiration managed.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Delayed buff payoff and potential self-stun are poor fits for rush.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rapunzel: Sanctuary",
    "phase": "Base",
    "source": "https://enikk.app/characters/rapunzel-sanctuary",
    "roles": [
      "Shield",
      "Healing",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Shield/healing and offensive support first",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "20s B2; exceptional revive adds cooldown. Do not depend on revival as normal rotation."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Shield and sustain improve hard waves, especially alongside matching fire carries.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Offensive support with healing can replace a flex where survival matters.",
        "kind": "Battle-supported",
        "battle": "https://note.com/humeijin617/n/n7d1eaca3c688"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Revive can turn a rare multi-death situation; timing and cooldown prevent a guaranteed counter.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bready: Santa Stollen",
    "phase": "Base",
    "source": "https://enikk.app/characters/bready-santa-stollen",
    "roles": [
      "Buff",
      "Healing",
      "Re-entry"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Provisional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Trial before higher skill spend",
      "gear": "Defer OL rerolls pending tested lineup",
      "cube": "Resilience",
      "condition": "Wind specialist, HP-dependent gifts and max cookies re-enter B2; supply an advancing B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing or buff gifts may help a wind wave team; new release requires testing.",
        "kind": "Provisional"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Wind support is promising in a suitable re-entry chain, but season44 results are not established.",
        "kind": "Provisional"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Conditional stacking/re-entry needs direct timing checks; do not buy for this grade.",
        "kind": "Provisional"
      }
    ]
  },
  {
    "name": "Quiry: Blind Rudolph",
    "phase": "Base",
    "source": "https://enikk.app/characters/quiry-blind-rudolph",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Provisional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Trial before high skill spend",
      "gear": "Defer OL rerolls; evaluate wind advantage first",
      "cube": "Bastion",
      "condition": "Stage-target state and Burst change critical/elemental output; no established Raid result."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Wind output depends on marked targets and activation, not a proven general carry.",
        "kind": "Provisional"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Promising wind-advantage critical damage; target conditions and real Raid performance need testing.",
        "kind": "Provisional"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "MG gauge and stage-target dependency suggest a weak fit, not a tested Arena result.",
        "kind": "Provisional"
      }
    ]
  },
  {
    "name": "Vesti: Tactical Upgrade",
    "phase": "Base",
    "source": "https://enikk.app/characters/vesti-tactical-upgrade",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and full-charge skills",
      "gear": "ATK, elemental damage, useful charge speed",
      "cube": "Resilience",
      "condition": "Full-charge true damage and parts AoE; Emma/Eunhwa variant conditions matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Charge-based true damage and area Burst can deal with dense waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Parts and full-charge payoff favor matching bosses and squad synergy.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Strong hit potential but slow initial charge requires protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ada",
    "phase": "Base",
    "source": "https://enikk.app/characters/ada",
    "roles": [
      "Damage",
      "Healing",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/7",
      "order": "Prior-B3 support and zone damage first",
      "gear": "ATK, elemental damage",
      "cube": "Resilience",
      "condition": "Coordinate prior B3 user and zone timing; collaboration acquisition is conditional."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Zone damage and previous B3 support help mixed waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "True damage and carry support make a useful second-cycle or flex option.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Delayed charge/zone timing needs a protected opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Liberalio",
    "phase": "Base",
    "source": "https://enikk.app/characters/liberalio",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and target/core skills",
      "gear": "ATK, elemental damage; avoid useless charge rolls with fixed speed",
      "cube": "Resilience",
      "condition": "Target/core conditions and fixed speed determine build; do not assume every charge line helps."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Marked target and area hits can remove clustered waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Core/target damage supports focused sustained DPS.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Fixed timing and burst output can work but require specific gauge support.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Laplace: Ultimate Hero",
    "phase": "Base",
    "source": "https://enikk.app/characters/laplace-ultimate-hero",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Enhanced weapon and Burst skills",
      "gear": "ATK, elemental damage; test HP scaling and charge timing",
      "cube": "Resilience",
      "condition": "Warmup changes weapon behavior; long fights permit Over Energy payoff."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Piercing enhanced weapon and large AoE improve wave coverage after warmup.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Long boss cycles reward enhanced weapon and HP-related scaling.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Warmup and later energy effects are less useful in short opening fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Neon: Vision Eye",
    "phase": "Base",
    "source": "https://enikk.app/characters/neon-vision-eye",
    "roles": [
      "Damage",
      "Burst gauge",
      "Shield"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Opening gauge/protection and Burst",
      "gear": "ATK, elemental damage, survival",
      "cube": "Resilience",
      "condition": "Initial gauge and reactive invulnerability depend on timing; stage-target effects vary by mode."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Area damage plus reactive defense help hard waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Stage-target explosions and repeated protection support sustained target fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Initial gauge and triggered protection offer a promising fast opener with correct matchups.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Takina",
    "phase": "Base",
    "source": "https://enikk.app/characters/takina",
    "roles": [
      "Debuff",
      "Control",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Control/debuff and allied true damage first",
      "gear": "ATK and elemental damage if used as carry",
      "cube": "Resilience",
      "condition": "20s B2 and transformation; collaboration availability limits alternatives."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Stun and debuff across enemies can control dangerous waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "True-damage support and debuff add a specialist B2 option.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Wide stun and debuff threaten teams that cannot prevent or absorb control.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Drake: Great Villain",
    "phase": "Base",
    "source": "https://enikk.app/characters/drake-great-villain",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and HP/stack scaling",
      "gear": "ATK, elemental damage, appropriate HP investment",
      "cube": "Resilience",
      "condition": "Late stacks and enhanced weapon reward repeated Full Bursts."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Area Burst can clear groups after stacking, but early waves may limit ramp.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Long fights offer enhanced-weapon and stack payoff.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Late stacking limits first-burst performance.",
        "kind": "Editorial"
      }
    ]
  }
];

export function getEditorialProfile(name: string, phase: BuildPhase, favoriteItem: boolean): EditorialProfile | undefined {
  if (phase === "Archive") return undefined;
  const profiles = editorialProfiles.filter((profile) => profile.name === name);
  if (phase === "Reviewed build") return profiles.at(-1);
  return profiles.find((profile) => profile.phase === (favoriteItem ? phase : "Base"));
}

export function getEditorialGrade(name: string, mode: ModeKey, phase: BuildPhase, favoriteItem: boolean): ReviewGrade | undefined {
  return getEditorialProfile(name, phase, favoriteItem)?.grades.find((grade) => grade.mode === mode);
}

export function editorialRatings(name: string, phase: BuildPhase, favoriteItem: boolean): Record<ModeKey, Rating> {
  const profile = getEditorialProfile(name, phase, favoriteItem);
  const grade = (mode: ModeKey): Rating => profile?.grades.find((item) => item.mode === mode)?.grade ?? "NR";
  return { campaign: grade("campaign"), boss: grade("boss"), pvp: grade("pvp") };
}

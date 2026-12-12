import type { EditorialProfile } from "./editorial-data";

export const expandedEditorialProfiles: EditorialProfile[] = [
  {
    "name": "Rouge",
    "phase": "Base",
    "source": "https://enikk.app/characters/rouge",
    "roles": [
      "Buff",
      "CDR",
      "Healing"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "CDR then position and HP buffs",
      "gear": "Survival and charge uptime",
      "cube": "Resilience",
      "condition": "Place back-row adjacent carries to receive coin effects; full-charge shots drive CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "20s CDR and position-linked damage buffs enable strong early and midgame rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "HP-related support and targeted damage buffs fit Cinderella or other matched carries.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Position-linked buffs and charge gauge can help, but repeated charges are less relevant at first Burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Maxwell",
    "phase": "Base",
    "source": "https://enikk.app/characters/maxwell",
    "roles": [
      "Buff",
      "Damage",
      "Pierce"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/4/7",
      "order": "S1 for allies, Burst if on-field",
      "gear": "ATK, elemental damage, useful charge speed",
      "cube": "Resilience",
      "condition": "Two highest-ATK allies receive charge/attack buff; align piercing Burst with target geometry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Charge and attack support plus piercing shot helps strong sniper teams.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Off-Burst charge support and focused piercing Burst improve core/parts carries.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Targeted buffs help a nuke carry, but charge timing limits first-cycle consistency.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Maiden: Ice Rose",
    "phase": "Base",
    "source": "https://enikk.app/characters/maiden-ice-rose",
    "roles": [
      "Damage",
      "Buff",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "MP and electric buff then Burst",
      "gear": "ATK, elemental damage; HP scaling through gear",
      "cube": "Resilience",
      "condition": "Electric allies benefit from MP replenishment; using her own Burst spends MP, so choose active versus flex role."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Repeated charged damage and electric support help selected progression stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "MP-based electric support or HP-scaling Burst fits an electric-weak boss.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Launcher gauge and concentrated Burst damage fit protected arena teams.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Marciana",
    "phase": "Base",
    "source": "https://enikk.app/characters/marciana",
    "roles": [
      "Healing"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/7/7",
      "order": "Healing skills before damage",
      "gear": "Survival and HP",
      "cube": "Resilience",
      "condition": "20s B2; last-bullet healing favors reload support. Verified class is Supporter, not SDK Defender."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Reliable B2 healing solves attrition when team damage is otherwise adequate.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Use to meet survival thresholds, but little damage amplification compared with specialist B2.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Healing after damage may help stall but is not immunity to a nuke.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Dorothy",
    "phase": "Base",
    "source": "https://enikk.app/characters/dorothy",
    "roles": [
      "CDR",
      "Damage",
      "Distributed damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 cooldown; Burst for Brand damage",
      "gear": "ATK, elemental damage; avoid ammo increases if last-bullet cadence suffers",
      "cube": "Resilience",
      "condition": "Last-round triggers drive CDR and parts support; Brand payoff depends on target lifetime and damage."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "CDR and delayed distributed damage help waves if targets survive the Brand setup.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Parts support and Brand add real water boss value with consistent last-bullet cycling.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Delayed Brand and last-bullet effects are weaker in fast opener matchups.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Dorothy: Serendipity",
    "phase": "Base",
    "source": "https://enikk.app/characters/dorothy-serendipity",
    "roles": [
      "Damage",
      "Pierce",
      "Shotgun support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Burst and pierce damage skills",
      "gear": "ATK, elemental damage, ammo and hit reliability",
      "cube": "Resilience",
      "condition": "High pellet count and increased firing rate need close target geometry and reload support."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Piercing pellets help clustered waves at usable range.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced pellet count and attack speed reward large targets and shotgun partners.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Burst damage can threaten nearby opponents, with shotgun range and speed constraints.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Volume",
    "phase": "Base",
    "source": "https://enikk.app/characters/volume",
    "roles": [
      "CDR",
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/7/4",
      "order": "Cooldown skill first",
      "gear": "Survival; no damage OL priority",
      "cube": "Resilience",
      "condition": "20s B1 and ramped CDR; crit support is weaker where the carry needs attack or other multipliers."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Accessible cooldown option completes a regular burst chain.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "A second-team cooldown buffer can enable rotations, with limited general amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Ramped cooldown and crit window are poor solutions to fast arena opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Pepper",
    "phase": "Base",
    "source": "https://enikk.app/characters/pepper",
    "roles": [
      "Healing",
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "7/4/7",
      "order": "Healing stack and Burst",
      "gear": "Survival; preserve useful last-bullet cadence",
      "cube": "Resilience",
      "condition": "20s B1 heals and raises stackable buffs; no general CDR. Manual partial reload may matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing and stack support keep early teams alive.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Can fill a sustain or stack-support role when needed, not a damage-maximizing B1.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Heal and single-target Burst may help a prolonged fight, but do not ensure first Burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Dolla",
    "phase": "Base",
    "source": "https://enikk.app/characters/dolla",
    "roles": [
      "CDR",
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "4/4/4",
      "target": "4/7/4",
      "order": "S2 cooldown first, then S1",
      "gear": "Survival and uptime",
      "cube": "Resilience",
      "condition": "20s advancing B2 provides CDR when B1 has none; repeated Full Bursts increase payoff."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "CDR at B2 fixes otherwise awkward early rotations.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Useful secondary CDR source, but offensive buff duration and slot competition matter.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Cycle acceleration after Full Burst is not first-cycle gauge support.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Novel",
    "phase": "Base",
    "source": "https://enikk.app/characters/novel",
    "roles": [
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/7/7",
      "order": "Stack and damage-taken Burst",
      "gear": "Survival, firing uptime",
      "cube": "Resilience",
      "condition": "Build stacks before the damage-taken effect; a long target lifetime matters."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Stack ramp and single-target emphasis limit general wave clear.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stacked vulnerability gives a sustained single-boss team a specialized B2.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Slow stacking offers little opening value.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rosanna: Chic Ocean",
    "phase": "Base",
    "source": "https://enikk.app/characters/rosanna-chic-ocean",
    "roles": [
      "Buff",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Damage-taken Burst first",
      "gear": "Survival, firing uptime",
      "cube": "Resilience",
      "condition": "20s B2; prioritize sustained-damage partners and long target windows. Limited unit."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Enemy-wide vulnerability helps clear multiple waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Damage-taken plus sustained-damage amplification benefits a compatible DoT team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Debuff can contribute but no dedicated fast opener or immunity.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anis: Sparkling Summer",
    "phase": "Base",
    "source": "https://enikk.app/characters/anis-sparkling-summer",
    "roles": [
      "Damage",
      "Buff",
      "Shotgun support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/7",
      "target": "7/10/10",
      "order": "Last-bullet and Burst before support",
      "gear": "ATK, elemental damage; avoid excess ammo for last-bullet plan",
      "cube": "Resilience",
      "condition": "Electric allies and low-ammo last-bullet build; do not pair indiscriminately with ammo-increase supports."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Electric damage and team support are strong in suitable close-range stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Last-bullet cycling and electric advantage reward focused teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Shotgun gauge and repeated damage can pressure an opponent with sufficient opening support.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mihara: Bonding Chain",
    "phase": "Base",
    "source": "https://enikk.app/characters/mihara-bonding-chain",
    "roles": [
      "Damage",
      "Distributed damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/7",
      "target": "7/7/10",
      "order": "Chain stacking and sustained damage",
      "gear": "ATK, elemental damage, ammo",
      "cube": "Bastion",
      "condition": "Persistent chains stack with normal hits; target lifespan and sustained-damage amplifiers matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Marked enemies and persistent chains provide wave pressure, with ramp constraints.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Long-lived target and stacking DoT can exploit sustained-damage supports.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Stack payoff is slower than an immediate opening nuke.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ludmilla: Winter Owner",
    "phase": "Base",
    "source": "https://enikk.app/characters/ludmilla-winter-owner",
    "roles": [
      "Damage",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Hit-trigger damage and vulnerability before Burst",
      "gear": "ATK, elemental damage, ammo",
      "cube": "Bastion",
      "condition": "Repeated MG hits and core access are key; choose water weakness and retain firing uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Sustained MG damage helps waves but has less instant area pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Hit-trigger vulnerability and core damage remain useful on water-weak long fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Slow MG gauge and damage ramp offer little rush value.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Leona",
    "phase": "Base",
    "source": "https://enikk.app/characters/leona",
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
      "order": "Pellet and shotgun buff before Burst",
      "gear": "Survival; no damage OL priority",
      "cube": "Resilience",
      "condition": "Use with two strong shotguns and appropriate range; pellet and stack effects do not support all weapons."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Specialist buffs have little value with a mixed weapon roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Additional pellets and range-oriented support make a dedicated shotgun team much more coherent.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun support helps specific lineups, but stacking and timing limit general arena value.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Elegg",
    "phase": "Base",
    "source": "https://enikk.app/characters/elegg",
    "roles": [
      "Buff",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Distributed damage Burst and target effect",
      "gear": "Survival; maintain firing uptime",
      "cube": "Bastion",
      "condition": "One-time stage-target gauge fill is not repeatable arena gauge. Pair distributed damage carries."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Stage-target gauge fill and defense reduction can accelerate important waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Distributed damage and target debuff fit matching long boss teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stage-target gauge trigger should not be assumed to work as an Arena opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Grave",
    "phase": "Base",
    "source": "https://enikk.app/characters/grave",
    "roles": [
      "Buff",
      "Pierce support",
      "Damage"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Core",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst pierce and damage buff first",
      "gear": "Survival and appropriate firing uptime",
      "cube": "Bastion",
      "condition": "20s B2; pierce buffs favor aligned cores/parts and unlimited-ammo burst window; health drain needs sustain."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Strong attack-damage and pierce window assists high-deficit waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Broad damage and pierce buffs work particularly well against aligned boss parts.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Firing-based ramp and health cost reduce value against first-cycle nukes.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rapunzel",
    "phase": "Base",
    "source": "https://enikk.app/characters/rapunzel",
    "roles": [
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/4/7",
      "order": "Full-charge healing and revive Burst",
      "gear": "HP and survival",
      "cube": "Resilience",
      "condition": "60s B1; keep a separate advancing 20s B1; revive is emergency value."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Non-Burst healing plus emergency revive can rescue difficult stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Healing and revive can preserve a run when damage is already adequate.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Revive can counter single-target elimination if timing allows; not guaranteed.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Diesel",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/diesel",
    "roles": [
      "Taunt",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Taunt survival before damage",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base 20s B2 taunt and hit recovery; no enhanced pierce buff."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Taunt can absorb selected waves but exposes Diesel to lethal damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Ammo replenishment is situational and defensive role has limited damage gain.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Taunt does not stop an area nuke and MG gauge is slow.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Diesel",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/diesel",
    "roles": [
      "Taunt",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 first",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 improves team reload and adds pierce support after stacks; need sustained firing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Reload and piercing support become useful in sustained waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stacked ammo and pierce buff suit a matching sniper carry.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stack payoff is too late for most opening fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Diesel",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/diesel",
    "roles": [
      "Taunt",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 also upgrades Burst; preserve 20s B2 and taunt only when survivable."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced Burst and stack support can stabilize progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Pierce specialization remains conditional on stack uptime.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra Burst effect can help defense but cannot guarantee survival.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Diesel",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/diesel",
    "roles": [
      "Taunt",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2, then defensive Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 further improves hit recovery and stack acceleration while taunting."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Better survival and faster stack cycles increase use in sustained waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Pierce and reload support justify a specialist B2 where conditions match.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Taunt sustain improves but no universal first-burst protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Drake",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/drake",
    "roles": [
      "Buff",
      "Shotgun support",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Skill 1 first",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base has Full Burst hit/attack buff and area shotgun Burst; no enhanced SG buff."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Short-range burst and moderate team buff give limited progression value.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Generic passive buff can fill a flex but base lacks specialist amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shotgun pressure can help opening teams in appropriate range.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Drake",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/drake",
    "roles": [
      "Buff",
      "Shotgun support",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 first",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 adds substantial shotgun-only attack/ammo support during Full Burst."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Dedicated SG team gains real offensive support, with range limits.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced shotgun attack and ammo justify a non-Burst flex in SG teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shotgun team damage improves but gauge still depends on position.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Drake",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/drake",
    "roles": [
      "Buff",
      "Shotgun support",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 then Skill 2",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 also adds more frequent low-HP-target damage; keep shotgun team condition."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Extra low-HP hits improve clearing wounded enemies.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Shotgun amplification remains primary value, plus extra personal hits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Repeated low-HP hits may finish exposed arena units.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Drake",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/drake",
    "roles": [
      "Buff",
      "Shotgun support",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 first; Burst for active carry",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 enhances area Burst; use it only if it outperforms the main carry's Burst."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Enhanced area Burst improves nearby wave clears.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced SG support and Burst are valuable in close-range long fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Stronger opening damage can finish targets with correct timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Exia",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/exia",
    "roles": [
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Defer skill spending unless B1 missing",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base last-bullet stack and defense debuff; 20s B1 but no CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Slow last-round setup and small debuff limit general progress.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Base debuff provides little sustained amplification for a B1 slot.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "D",
        "reason": "Requires stacks and last rounds, not reliable opening utility.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Exia",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/exia",
    "roles": [
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 first",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 adds charge-triggered stacks and electric ally ATK stacking on last round."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Electric buff helps matched stages when charges and reloads land.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Electric attack stacking can support a matching sustained team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stack/last-round timing is weak for first Burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Exia",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/exia",
    "roles": [
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 then Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 also enhances Burst; keep charge/last-bullet electric synergy."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced burst and matched electric buffs improve conditional clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "More value in a sustained electric team than base.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Long-cycle stacking still limits arena utility.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Exia",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/exia",
    "roles": [
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 then Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 fixes high reload speed in Full Burst; keep last-bullet cadence."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Faster reload can support repeated electric buffs across waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Reliable stack application helps electric Raid support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Faster reload adds some follow-up pressure, not initial gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Frima",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/frima",
    "roles": [
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Do not commit high skill resources",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base 20s B1 defense and brief HP changes; no true-damage amplifier."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Brief HP and defense effects may fill an empty B1, with little wave damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Generic defense reduction is weaker than matching damage amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "D",
        "reason": "Brief HP change is not a reliable opener defense.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Frima",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/frima",
    "roles": [
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 first",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 charge stacks unlock personal true damage against a marked target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Charge stacking helps a long-lived target, not short waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Personal true damage adds niche boss contribution.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Repeated charges delay meaningful payoff.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Frima",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/frima",
    "roles": [
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 also improves Burst; require charge stacks and appropriate target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Enhanced Burst adds niche utility but does not solve fast clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Enhanced burst and personal damage can support a specialized boss team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stack dependence persists in short matches.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Frima",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/frima",
    "roles": [
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 and Skill 2",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 adds team true-damage support during Wake Up; use with actual true damage allies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Team true-damage buff can help suitable waves if Wake Up remains active.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "True-damage amplification gives a defined long-target niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Charge-stacked team buff is delayed in arena.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Julia",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/julia",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Defer major investment",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base critical stacks and multi-target burst need ramp; no team buff."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Critical-stack damage has limited consistency in fast high-deficit waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "No target-specialized team multiplier or sustained single-target advantage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Multi-target Burst can hit several enemies but stack setup is costly.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Julia",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/julia",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 then S1",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 adds extra critical-triggered hits and initial S1 activation."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Additional crit-trigger hits improve early pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Repeated crit-hit procs help sustained output, still condition-dependent.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Initial skill and additional hits improve opening potential.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Julia",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/julia",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 and S1",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 adds stronger normal-attack crit/attack effect."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Higher critical reliability improves normal fire across waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "More dependable proc frequency makes an iron carry niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Opening critical pressure improves without dedicated gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Julia",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/julia",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 then Burst",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 also upgrades Burst; require crit-oriented support, not a mandatory upgrade."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Improved Burst adds wave payoff when stacks are ready.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Sustained crit damage is a conditional option if the roster lacks a stronger carry.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Enhanced opening damage can work with a fast supported chain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Laplace",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/laplace",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Burst when used, then damage passive",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base short piercing beam and parts effect; cannot take cover while using beam."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Beam can clear aligned waves but leaves her exposed.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Pierce and parts damage help selected boss geometry.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Launcher gauge and beam provide niche opening pressure.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Laplace",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/laplace",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 before Burst",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 changes damage trigger to full charge; align parts and protect charge windows."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Full-charge damage improves repeatable wave pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "More frequent damage triggers reward charged parts hits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra charged attacks require time; opener is conditional.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Laplace",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/laplace",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and Skill 2",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 lengthens/enhances piercing beam; do not confuse with Ultimate Hero."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Enhanced beam improves aligned wave damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Longer pierce window helps large iron-weak multipart bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Stronger beam can finish targets if protected.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Laplace",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/laplace",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst, then charge skills",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 adds enhanced charge explosion radius; compare against available iron carries."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Larger charged explosions and enhanced beam cover clustered targets.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Full item maximizes pierce and parts-oriented specialist potential.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Launcher and enhanced Burst have conditional arena utility.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Milk",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/milk",
    "roles": [
      "Buff",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Avoid high spend until rotation solved",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base 40s B1 with delayed attack buff and lifesteal; another B1 required."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "40s B1 restricts a basic story chain.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Attack and lifesteal can fill narrow secondary roles.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Lifesteal can help after a hit but cannot prevent a lethal opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Milk",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/milk",
    "roles": [
      "Buff",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 first",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 reduces own Burst cooldown by 20s and buffs three high-ATK allies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Now a viable regular B1 with attack support.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Improved rotation makes the attack buffer more usable in secondary teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Self cooldown change matters more in long fights than opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Milk",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/milk",
    "roles": [
      "Buff",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 and Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds team CDR after full-charge attacks; keep charge uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Team cooldown support plus attack makes a practical B1.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Charge-driven CDR and damage support enable a sustained secondary team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Charge-driven CDR is not first-cycle gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Milk",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/milk",
    "roles": [
      "Buff",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "CDR and attack then Burst healing",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 also improves Burst; sustain needs attack uptime and damageable enemies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Healing plus sustainable B1 support can solve attrition.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Sustain/CDR flex is useful where survival matters.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Lifesteal after the opener may help, but damage immunity and lethal nukes counter it.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Miranda",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/miranda",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Burst if main carry needs targeted buff",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base B1 targets highest-ATK ally for attack/crit and no CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Targeted buff helps one carry but lacks cooldown and sustain.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "A single-carry attack window is useful with separate CDR.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Targeted damage buff does not accelerate opening gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Miranda",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/miranda",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst first",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 improves Burst; use with the intended highest-ATK ally."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced targeted burst supports a selected carry.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Stronger targeted damage window makes a specialist B1 plausible.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Targeted opening amplification can help a fast composition.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Miranda",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/miranda",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst then Skill 2",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds own and carry-related Full Burst effects."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Extra Full Burst effects support carry-centric waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Enhanced targeted damage support helps compatible boss compositions.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra damage still requires actual first-Burst access.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Miranda",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/miranda",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and Skill 2, then Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 adds SMG hit and self attack support; do not use as universal CDR replacement."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced hit effects help SMG-oriented teams but not every carry.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Conditional single-carry/SMG support can be used when CDR is supplied elsewhere.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Normal-shot hit effects need uptime beyond the opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Moran",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/moran",
    "roles": [
      "Taunt",
      "Damage share"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Defensive skills before damage",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base 40s B1 tank with low-HP emergency effects; use another B1 in repeat cycles."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Taunt and damage reduction help selected survival checks.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Defensive slot costs boss damage unless survival is the bottleneck.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Low-HP emergency durability and damage reduction can counter focused openings.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Moran",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/moran",
    "roles": [
      "Taunt",
      "Damage share"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 before Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 reduces own Burst cooldown when Raptures appear, not a generic arena 20s B1."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "PvE cooldown reduction makes repeat survival cycles easier.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Long boss cycle becomes more practical where a tank is needed.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Arena still uses actual 40s behavior; protection remains matchup-specific.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Moran",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/moran",
    "roles": [
      "Taunt",
      "Damage share"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 and Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 enhances taunt/low-HP survival; preserve other advancing B1 in arena if needed."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Better survival makes repeated PvE tanking useful.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Extra defensive value can save a run but does not establish a damage niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Emergency survival improves defensive counter potential.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Moran",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/moran",
    "roles": [
      "Taunt",
      "Damage share"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Defensive Skill 2 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 enhances Burst; protect the team according to the enemy's damage pattern."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "PvE rotation and stronger protection can stabilize high-pressure stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Sustain and damage mitigation may justify a specialist slot on lethal bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Improved tanking supports protected openers; not an unconditional win.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Phantom",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/phantom",
    "roles": [
      "Damage",
      "Debuff",
      "Distributed damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Skill 2/Burst for marked targets",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base calling card targets Raptures, stack removal and distributed Burst; water carry niche."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Mark clearing and distributed Burst help waves with enough targets.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Stack/mark conditions can limit sustained single-target output.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Rapture-specific marking does not establish strong arena payoff.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Phantom",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/phantom",
    "roles": [
      "Damage",
      "Debuff",
      "Distributed damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 then damage skills",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 improves marking and can gain stacks on stage target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "More dependable marks and hit damage improve progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stage-target stacks help a longer boss fight.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stage-target/Rapture effects are not generic arena mechanics.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Phantom",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/phantom",
    "roles": [
      "Damage",
      "Debuff",
      "Distributed damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 and Skill 2",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 also improves damage at maximum dagger stacks."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Faster stack conversion supports wave and target damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Improved stacking makes a water boss niche more useful.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Additional hit damage may help, but arena trigger differences remain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Phantom",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/phantom",
    "roles": [
      "Damage",
      "Debuff",
      "Distributed damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "All damage skills if using as carry",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 improves distributed Burst; target and stack requirements still matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Enhanced distributed Burst and repeat marks offer stronger water progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Full item improves sustained marked-target and distributed damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Burst can contribute when reached but Rapture triggers are not guaranteed.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Poli",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/poli",
    "roles": [
      "Buff",
      "Shield",
      "Damage share"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Burst only if shielding is needed",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base 40s B2 team shield/attack and damage share; needs another advancing B2 for repeat cycles."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Shield can solve a wave but 40s B2 limits normal rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Attack/shield flex can save runs at a slot cost.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Strong team shield and damage share may absorb a first nuke.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Poli",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/poli",
    "roles": [
      "Buff",
      "Shield",
      "Damage share"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 grants initial personal shield in addition to team attack passive."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Initial personal protection improves survival before first Burst.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defensive utility remains situational without an offensive specialist.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Opening shield helps absorb focus fire.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Poli",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/poli",
    "roles": [
      "Buff",
      "Shield",
      "Damage share"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 enhances Burst around initial shield; 40s nominal B2 must be planned."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced protection helps repeated waves if another B2 advances.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Conditional offensive/defensive support can fill secondary slot.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Opening shield synergy improves first-cycle defensive counter.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Poli",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/poli",
    "roles": [
      "Buff",
      "Shield",
      "Damage share"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 then Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 adds recovery after Police Badge and enhanced damage-sharing behavior."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Improved sustain helps tank pressure in hard waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Better survival still trades a slot for protection.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Shield and recovery strengthen matchup-specific stall and anti-nuke teams.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rosanna",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/rosanna",
    "roles": [
      "Damage",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Do not use as sole PvE B1",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base B1 targets opposing attackers and gains gauge from incapacitations; 40s."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Attacker-targeted Burst and 40s cooldown are a poor general Rapture fit.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "No broad boss amplification; use only for a particular effect.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Targeted attacker damage and death-triggered gauge are strong against exposed carries.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rosanna",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/rosanna",
    "roles": [
      "Damage",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 before Burst",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 enhances concealment/death-related skill; keep opponent-targeting condition."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "PvE still lacks a reliable advancing support rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Concealment and death effects do not establish sustained boss damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Opening concealment and gauge effects improve targeted counter use.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rosanna",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/rosanna",
    "roles": [
      "Damage",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and Skill 2",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 improves anti-attacker Burst; first-Burst timing matters."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Enhanced Burst does not remove enemy-class targeting restriction.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Boss role remains narrow compared with dedicated buffers.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Stronger targeted Burst pressures unprotected attacker units.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rosanna",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/rosanna",
    "roles": [
      "Damage",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 and Burst",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 adds buff removal and stage-target elemental effect; distinguish PvE and Arena triggers."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Stage-target benefit gives some PvE niche but 40s B1 remains restrictive.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Extra elemental damage can contribute on matching target, not a general support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SSS",
        "reason": "Early buff removal plus targeted damage can counter protected attacker teams.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sugar",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/sugar",
    "roles": [
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Skill 2 and Burst if used",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Base ammo support and rapid shotgun Burst need close range."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Range and cover-dependent effects limit varied waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Shotgun ammo and speed fit a niche close target.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun gauge helps in selected teams but opening damage depends on Burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sugar",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/sugar",
    "roles": [
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 1 first",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 1 adds cover-linked damage and Fire-target advantage conversion."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cover upkeep and target advantage improve matching waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Special target advantage and sustained shotgun damage create a useful niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Cover/element conditions are not a general arena advantage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sugar",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/sugar",
    "roles": [
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 and Skill 1",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 2 enhances Full Burst shotgun buffs and personal output."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Improved shotgun buffs help a close-range team.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced shotgun support and personal damage reward a dedicated team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "More shotgun pressure can help short range matchups.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sugar",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/sugar",
    "roles": [
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Skill 2 and Burst",
      "gear": "ATK, elemental damage, ammo or charge as useful",
      "cube": "Resilience",
      "condition": "Phase 3 upgrades rapid-fire Burst; preserve cover and target fit."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Fast enhanced shotgun output improves matching wave clears.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Full item is a reasonable specialist investment for a close-range target.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Stronger Burst needs first-cycle access and close-range positioning.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Zwei",
    "phase": "Base",
    "source": "https://www.prydwen.gg/nikke/characters/zwei",
    "roles": [
      "Buff",
      "Pierce support",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "Pierce buff before damage",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Base advancing 20s B1 provides cover heal and pierce buff; no CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cover and pierce support help compatible waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "A usable pierce buffer when another slot provides CDR.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Cover and limited-shot buffs do not guarantee a fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Zwei",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/zwei",
    "roles": [
      "Buff",
      "Pierce support",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and Skill 1",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 enhances Burst pierce support; use a meaningful pierce carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Enhanced pierce window helps aligned wave damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Better targeted buff rewards a properly matched sniper.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Pierce window only helps a suitable opening carry.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Zwei",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/zwei",
    "roles": [
      "Buff",
      "Pierce support",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 2 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 improves cover-related skill; maintain firing cadence."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Enhanced cover and pierce support improve hard-wave consistency.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Extra sustain supports pierce composition when cover matters.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Cover utility remains conditional in arena.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Zwei",
    "phase": "Phase 3",
    "source": "https://enikk.app/characters/zwei",
    "roles": [
      "Buff",
      "Pierce support",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Skill 1 and Burst",
      "gear": "Survival and uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 3 adds repeated full-burst pierce stacking; still needs a compatible carry and CDR plan."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Repeated pierce amplification helps difficult aligned waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Enhanced pierce stacking provides a meaningful specialist B1 for long target fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Better follow-up damage supports a suitable carry, not a universal rush core.",
        "kind": "Editorial"
      }
    ]
  }
];

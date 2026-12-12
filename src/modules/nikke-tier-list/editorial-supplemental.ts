import type { EditorialProfile } from "./editorial-data";

export const supplementalProfiles: EditorialProfile[] = [
  {
    "name": "EVE",
    "phase": "Base",
    "source": "https://enikk.app/characters/eve",
    "roles": [
      "Damage",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for repeated hits and ammo; Burst for enhanced state",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Critical-hit count drives extra sequential hits; Electric Code targets additionally enable vulnerability and ammo return. Match the enemy element and firing uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Repeated critical procs and self attack help sustained waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Against Electric Code targets, repeated hits add vulnerability and ammo support to strong Iron damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "AR gauge and accumulated critical hits are slower than dedicated rush mechanics.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rem",
    "phase": "Base",
    "source": "https://enikk.app/characters/rem",
    "roles": [
      "Buff",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for lifesteal sharing; Burst for RL buff; S1 for active damage",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Lifesteal sharing and attack/ammo Burst support are strongest with rocket-launcher allies. Do not assume identical benefits for all weapons."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Sustain and launcher buffs help difficult waves with compatible weapons.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "A matching launcher carry gains attack and ammunition, with sustain.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "MG gauge and heal-after-damage limit first-cycle reliability.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Raven",
    "phase": "Base",
    "source": "https://enikk.app/characters/raven",
    "roles": [
      "Damage",
      "Sustained damage",
      "Parts"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 for sustained damage; S2 and Burst for parts/AN mode",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Full-charge stacking DOT targets the unit near the crosshair; part destruction changes her own buff before Burst. Keep target contact."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Full-charge DOT and area Burst help waves that live long enough.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Repeated stacks, parts and Burst DOT amplification reward long targets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Launcher gauge and area Burst can matter, but DOT needs time to mature.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rupee: Winter Shopper",
    "phase": "Base",
    "source": "https://enikk.app/characters/rupee-winter-shopper",
    "roles": [
      "Re-entry",
      "Taunt",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for reload; S2 for post-full-burst gauge if used",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1 always re-enters stage I; a separate advancing B1 is required. Taunt and lifesteal are not permanent immunity."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Reload support is useful but extra B1 and taunt cost flexibility.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Reload niche requires an advancing B1 and compatible carries.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Re-entry and post-cycle gauge make first-burst use difficult.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Asuka",
    "phase": "Base",
    "source": "https://enikk.app/characters/asuka",
    "roles": [
      "Damage",
      "Pierce",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for core support; S1 for own damage; Burst if active",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Fire core support is teamwide for Fire allies; healing and shield conditions boost her own damage. Choose shield/heal partners and accessible cores."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Shield-breaking and pierce support handle appropriate progression targets.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Fire core amplification and sustained piercing attacks fit fire-weak core bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shield breaking and sustained hits can matter, but first-burst access is not automatic.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Asuka: WILLE",
    "phase": "Base",
    "source": "https://enikk.app/characters/asuka-wille",
    "roles": [
      "Damage",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for sustained sequence; Burst for annihilation window",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Bastion",
      "condition": "Annihilation requires sustained MG hits to apply stacks; the ending sequence briefly disrupts ramp and reload. Do not model maximum stacks from battle start."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Repeated targeted damage and vulnerability help long-lived waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Stacked vulnerability and Wind MG damage can pay off in sustained targets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Delayed stacking and MG gauge are weak for rapid opening fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mari",
    "phase": "Base",
    "source": "https://enikk.app/characters/mari",
    "roles": [
      "Buff",
      "Pierce support",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for attack damage; S1 for pierce; S2 for general ATK",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Core hits and full-charge attacks supply separate pierce and shield effects. Pair with a pierce carry and target the core."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Team attack damage, area Burst and core-hit pierce buffs cover varied stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Persistent pierce support plus 20s team damage window benefit aligned targets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Repeated target/charge conditions are less reliable in a fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Quency: Escape Queen",
    "phase": "Base",
    "source": "https://enikk.app/characters/quency-escape-queen",
    "roles": [
      "Damage",
      "Distributed damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for stack reliability, S1 for max-stack effects, then Burst",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Keep short-duration stack stages active by continuous fire and reload support. Core access increases the value of later stacks."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Rapid stacking and area distributed burst help waves when firing uptime holds.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Maintained stack stages and core amplification create strong Water target value.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Short-duration stacks and delayed firing payoff make opening value uncertain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Quency",
    "phase": "Base",
    "source": "https://enikk.app/characters/quency",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Specialist",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 then Burst; avoid defensive self-stack spending unless needed",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Highest-ATK allies receive short HP/critical windows; no CDR. Use when those particular allies need her effects."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "An advancing B2 and targeted ATK provide a workable secondary option.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "HP and crit windows can support a specific carry but lack broad amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Short focused buff helps only if the opening chain reaches her Burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Nihilister",
    "phase": "Base",
    "source": "https://enikk.app/characters/nihilister",
    "roles": [
      "Damage",
      "Pierce",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 for full-charge pierce; Burst if used regularly",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "20s advancing B2, available through liberation progression. Full-charge pierce requires aligned enemies for extra hits."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Piercing shots can fill a Pilgrim B2 gap and clear aligned enemies.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Part geometry offers damage but little team amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "20s B2 and charge shots can fill a roster gap, with limited protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mica: Snow Buddy",
    "phase": "Base",
    "source": "https://enikk.app/characters/mica-snow-buddy",
    "roles": [
      "Buff",
      "Cleanse",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for cleanse/attack; S1 for damage reduction; S2 for stack support",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1 with increased personal gauge, cleanse and long hit-count ramp. Ammo increase is not desirable for every last-bullet carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Gauge and cleanse help certain waves, while defense stacks take time.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Stack support and cleansing fit specific bosses; no general CDR.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Immediate gauge multiplier and cleanse create a practical opening-support option.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mast",
    "phase": "Base",
    "source": "https://enikk.app/characters/mast",
    "roles": [
      "Buff",
      "HP support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for HP/crit window; S1/S2 when their triggers benefit intended allies",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Highest-ATK targeting and low-HP crit triggers matter; temporary max HP does not restore current HP. Match an HP-scaling carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Short targeted crit/HP buffs can assist a focused progression carry.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "HP scaling and crit support suit certain carries, not every boss.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Temporary HP and crit effects do not substitute for immunity or gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Nero",
    "phase": "Base",
    "source": "https://enikk.app/characters/nero",
    "roles": [
      "Taunt",
      "Healing",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for tanking; Burst if maintaining taunt",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Incoming heals build her defensive payoff and taunt exposes her to focused damage; supply sufficient healer uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healer-supported taunt can protect a vulnerable progression team.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defensive niche trades a slot for survival, not general damage amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Durability and taunt can be useful against focused damage if healed.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ludmilla",
    "phase": "Base",
    "source": "https://enikk.app/characters/ludmilla",
    "roles": [
      "Taunt",
      "Debuff",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for tanking, S1 for debuff; Burst lower priority",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1. Full Burst triggers self reduction and taunt; last-bullet attack/defense debuff needs firing uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Damage reduction during taunt can protect the team through challenging waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Use when survival is the constraint, not as a universal offensive B1.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Defensive Full Burst may redirect attacks, but initial protection depends on timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Makima",
    "phase": "Base",
    "source": "https://enikk.app/characters/makima",
    "roles": [
      "Taunt",
      "Protection",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for survival trigger; Burst for recovery; S1 for reload",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Lethal-hit indomitability triggers only once; damage-based self-heal needs attacks to land. Do not expect repeat invulnerability."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "One emergency survival window can solve a short difficult wave.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Tank utility may preserve a run; limited offensive support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Once-per-battle lethal-hit survival can counter a focused opening, with matchup limits.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Snow White: Innocent Days",
    "phase": "Base",
    "source": "https://enikk.app/characters/snow-white-innocent-days",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "High",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 and S2 for repeated hits; Burst for faster proc cadence",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Bastion",
      "condition": "Repeated normal hits drive area procs; ammunition uptime and clustered enemies matter. Welfare variant, not the charged Snow White."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Frequent area procs and burst ammo window help early and midgame waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Hit-based damage continues against bosses, but area payoff declines on lone targets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "AR firing ramp and hit thresholds are weaker than immediate nukes.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rapunzel: Pure Grace",
    "phase": "Base",
    "source": "https://enikk.app/characters/rapunzel-pure-grace",
    "roles": [
      "Shield",
      "Buff"
    ],
    "newPlayer": "High",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for team damage; S1/S2 when shield-hold play is intended",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1. The extra attack-damage effect needs a shield and deliberately held full charge; repeated shield repair costs current HP."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Shield-linked support can help early progression, but charge-hold reduces firing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "20s B1 damage support can fill a secondary slot with shield and charge management.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Held charge and shield placement make fast arena use conditional.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anis",
    "phase": "Base",
    "source": "https://enikk.app/characters/anis",
    "roles": [
      "Damage share",
      "Debuff",
      "Burst gauge"
    ],
    "newPlayer": "High",
    "investment": "Low",
    "priority": "Starter",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst if early B2; S2 only when sharing is needed",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s advancing B2; shares damage with selected high-ATK allies and provides short defense reduction. Use as affordable starter or gauge specialist."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Reliable 20s B2 fills an early roster slot and spreads pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Small defense window and limited damage generally lose to specialist B2.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Launcher gauge and damage sharing make a budget rush-support option.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Neon",
    "phase": "Base",
    "source": "https://enikk.app/characters/neon",
    "roles": [
      "Buff",
      "Shotgun support"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst only if shotgun ammo is useful",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1; shotgun ammo and a short two-shot critical effect favor specific teams. Do not use as CDR replacement."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Advancing B1 is accessible, but short crit buffs are weak generic support.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Shotgun ammo niche without broad damage or cooldown amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun gauge can help a budget opener; limited protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anchor",
    "phase": "Base",
    "source": "https://enikk.app/characters/anchor",
    "roles": [
      "Taunt",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 only if a projectile check blocks progress",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1; last-round taunt and projectile-specific damage are situational. Keep investments small."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Affordable advancing B1 and targeted projectile utility help early stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Projectile checks are a narrow niche and damage amplification is limited.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Launcher gauge and area Burst offer budget utility without broad protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Belorta",
    "phase": "Base",
    "source": "https://enikk.app/characters/belorta",
    "roles": [
      "Damage",
      "Buff",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for early B2; S1 if wave clearing is needed",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Wide explosions and multi-enemy defense debuff work best on clustered waves; charge-speed buff is small."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Budget advancing B2 can clear groups and support charge units.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Multi-target trigger is unreliable against lone boss targets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Launcher gauge is useful while damage and buffs are limited.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Delta",
    "phase": "Base",
    "source": "https://enikk.app/characters/delta",
    "roles": [
      "Decoy",
      "Taunt"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for decoy if needed",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B2; decoy and taunt need a separate 20s advancing B2 for repeated cycles."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "One decoy can help a difficult wave, but 40s B2 limits progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Low offensive contribution; only use for a specific survival mechanic.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Timed decoy may distract attacks in a narrow matchup.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ether",
    "phase": "Base",
    "source": "https://enikk.app/characters/ether",
    "roles": [
      "Shield",
      "Protection",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S1 and Burst only to solve a survival check",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1; shields protect selected low-HP allies, not necessarily every ally. Pair with another advancing B1."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Low-HP protection can save fragile early teams if rotation is valid.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Shielding is useful only where survival blocks damage uptime.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Targeted shield might resist a focused nuke if reached in time.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mica",
    "phase": "Base",
    "source": "https://enikk.app/characters/mica",
    "roles": [
      "Buff",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for defense debuff; S2 if ammo is useful",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1; offers targeted ammo and brief defense reduction. Avoid high spending or ammo-dependent conflicts."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Basic advancing B1 is useful when the starter roster is incomplete.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Short defense and ammo effects are limited general boss support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Launcher can contribute gauge but buffs are modest.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mihara",
    "phase": "Base",
    "source": "https://enikk.app/characters/mihara",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst only if deliberately using the shortened-cycle niche",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B3 shortens team Full Burst duration; later Burst uses add self buffs and damage. Shortening changes rotation timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Area damage can clear easy waves but shorter Full Burst may lower carry uptime.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Limited damage and shorter team burst window make long fights poor default use.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Later Burst payoff is rarely reached in a short fight.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Neve",
    "phase": "Base",
    "source": "https://enikk.app/characters/neve",
    "roles": [
      "Damage",
      "Pierce"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 for empowered shots; defer major spending",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B3, two empowered piercing shots per Full Burst. Match short range and aligned targets; event acquisition may vary."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Two strong close-range shots can help early waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Short piercing window can fill a low-cost shotgun role.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun gauge and empowered shots can help a suitable opening.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rapi",
    "phase": "Base",
    "source": "https://enikk.app/characters/rapi",
    "roles": [
      "Damage",
      "Taunt"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 only if targeted damage is useful",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B2; taunt can expose an attacker, so include another advancing B2 for a repeated chain. Not Rapi: Red Hood."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Starter damage has limited area utility and a risky taunt.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "40s B2 and weak team support are poor general boss value.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Focused damage may finish a target but taunt increases exposure.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ram",
    "phase": "Base",
    "source": "https://enikk.app/characters/ram",
    "roles": [
      "Shield",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for group shield; S1 for debuff and conditional cooldown",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "Nominal 40s B1; same-squad ally reduces cooldown after Full Burst. Check Rem or Emilia availability and actual rotation."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Conditional B1 shield can help a limited starter roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Shielding and mild attack debuff do not provide strong damage amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Group shield can help a specific opening, but activation matters.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Himeno",
    "phase": "Base",
    "source": "https://enikk.app/characters/himeno",
    "roles": [
      "Buff",
      "Debuff",
      "Charge"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 for sniper support; Burst for intended charge carry",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2; sniper-only ATK/ammo and highest-ATK charge damage reward a matching carry. Limited collaboration SR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Budget sniper support can improve aligned wave clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Weapon-specific buffs give a real niche with a strong sniper carry.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Targeted charge buff is useful only when the team reaches burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Power",
    "phase": "Base",
    "source": "https://enikk.app/characters/power",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 for stacks then Burst; S2 for radius if needed",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Charged attacks maintain short attack stacks; the single-target Burst bonus needs maximum stacks. Avoid assuming the one-time reload repeats."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Explosion radius helps groups but stack and hit count take time.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "A strong prepared single-target Burst fits a particular Fire target.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Highest-ATK targeting can threaten a carry if stacks and speed align.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Clay",
    "phase": "Base",
    "source": "https://enikk.app/characters/clay",
    "roles": [
      "Buff",
      "True damage support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst if amplifying true damage; passive ATK only when useful",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B2 with true-damage-only Burst amplification. Bring another advancing B2 and a genuine true-damage carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Specific true-damage support is useful in matching waves, not general progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Provides conditional true-damage amplification for a specialized roster.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "40s and narrow damage type do not reliably win an opening race.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mary",
    "phase": "Base",
    "source": "https://enikk.app/characters/mary",
    "roles": [
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S1 for sustain; Burst only if a heal is required",
      "gear": "HP and survival; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1; last-bullet healing targets the lowest-HP ally and active heal needs a separate advancing B1."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Healing can solve attrition, with costly B1 rotation.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Survival-only contribution is limited when boss damage is the goal.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Reactive healing may help stall but cannot save an already lethal hit.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mary: Bay Goddess",
    "phase": "Base",
    "source": "https://enikk.app/characters/mary-bay-goddess",
    "roles": [
      "Healing",
      "Water support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for Water buff; Burst/S1 for healing as needed",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1; Water-only advantage support ramps with successive Burst uses. Use on a suitable Water damage team."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing and Water advantage support enable selected progression stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Repeated Water-specific advantage buffs and sustain reward long matched fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Healing and repeated element ramp have limited opening payoff.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Maiden",
    "phase": "Base",
    "source": "https://enikk.app/characters/maiden",
    "roles": [
      "Damage",
      "Taunt",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and S1 for area damage; S2 if taunt is survivable",
      "gear": "ATK, matched elemental damage; evaluate ammo and charge uptime",
      "cube": "Resilience",
      "condition": "Area Burst extra damage depends on being attacked enough to activate Revenge. Taunt exposes her; add protection and plan arena target timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Screen damage helps waves if Maiden survives the taunt.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Area damage and hit-triggered self buff have limited single-target support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Area Burst with Revenge is a relevant opening-nuke option when protected.",
        "kind": "Editorial"
      }
    ]
  }
];

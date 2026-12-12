import type { EditorialProfile } from "./editorial-data";

export const specialistProfiles: EditorialProfile[] = [
  {
    "name": "Diesel: Winter Sweets",
    "phase": "Base",
    "source": "https://enikk.app/characters/diesel-winter-sweets",
    "roles": [
      "Damage",
      "Debuff",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 and S2 before Burst unless she is the active debuffer",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Prefer Highlight off-burst sustained damage; part breaks replenish Mute, while her Burst can blind allies briefly. Use against suitable bosses, not indiscriminately."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Stage-target damage and periodic DOT are useful, but limited early wave control.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Part-break and charged-shot DOT scaling plus vulnerability create a strong specialized boss option.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Highlight blindness and delayed damage are poor general first-cycle tools.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Brid: Silent Track",
    "phase": "Base",
    "source": "https://enikk.app/characters/brid-silent-track",
    "roles": [
      "Buff",
      "Debuff",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for ATK, then S1/S2 against Wind Code enemies",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; wind-enemy vulnerability and team ATK are separate effects. Use on appropriate wind-weakness target, no claim that the vulnerability applies everywhere."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Regular burst and area damage support waves even outside the wind-enemy niche.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Wind Code target vulnerability and sizeable burst ATK are strong when both effects apply.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Team attack boost and shotgun hits can support early pressure; enemy element matters.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ade: Agent Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/ade-agent-bunny",
    "roles": [
      "Buff",
      "Pierce",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst then S1/S2 for range and pierce",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2, full charges must hit within effective range to buff allies. Stack Spy Lens and choose compatible pierce carries."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Attack-damage burst and range-conditioned buffs help mixed stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Piercing carries profit from team pierce and attack damage if effective range is maintained.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Full-charge/range conditions are harder to realize during a fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Arcana: Fortune Mate",
    "phase": "Base",
    "source": "https://enikk.app/characters/arcana-fortune-mate",
    "roles": [
      "Buff",
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for shotgun buff then Burst; invest S1 if she contributes damage",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; burst enables making-memories state, shotgun-only attack-damage buff and pellet stacks. Use with shotgun carry, not generic weapon lineup."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Short-range weapon limits flexible clears but burst damage helps a shotgun squad.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Shotgun-only damage buff and sustained pellets make a valuable specialist.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Can advance a shotgun chain, but team needs gauge and survival.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Avistar",
    "phase": "Base",
    "source": "https://enikk.app/characters/avistar",
    "roles": [
      "Buff",
      "Re-entry"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 and S1 first; Burst if using the Stargazer state",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B1 always re-enters. Need a second advancing B1; designate intended favorite pop star and respect self-HP cost."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Extra buff slot supports a projectile carry but costs a team position.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Large single-carry projectile/attack damage bonuses fit an appropriate long fight.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Second B1 requirement and targeted support complicate first-burst races.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Belorta: Pumpkin Witch",
    "phase": "Base",
    "source": "https://enikk.app/characters/belorta-pumpkin-witch",
    "roles": [
      "Buff",
      "Debuff",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for charge-triggered effects then S1 and Burst",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B2, must bring another advancing B2 for repeated burst. Put intended DOT carry immediately to her right; concealment breaks on direct hits."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Adjacent carry amplification and debuff can help focused progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Positioned sustained-damage support fits a DOT specialist lineup.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Directional buffs and concealment are situational against opener pressure.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bready",
    "phase": "Base",
    "source": "https://enikk.app/characters/bready",
    "roles": [
      "Damage",
      "Distributed damage",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for selected taste then Burst/S1",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Select sustained or distributed buff archetype deliberately; its taste state reduces charge speed and is not generic free damage."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Charge and taste mechanics limit flexible fast wave clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Matching taste buff and stable charge shots provide specialized long-fight damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Buff-dependent charge slowdown is a liability before first burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Chime",
    "phase": "Base",
    "source": "https://enikk.app/characters/chime",
    "roles": [
      "Buff",
      "Re-entry"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for king; Burst for ammo only if compatible",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2 re-enters Burst II; reserve a second advancing B2. Choose actual king target and normal-attack carry; ammo buff can hurt last-bullet kits."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Targeted normal-shot support helps but extra B2 costs flexibility.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Strong designated normal-attack buff is useful in matching teams, with slot cost.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra stage and single-target amplification require tested first-cycle planning.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Crust",
    "phase": "Base",
    "source": "https://enikk.app/characters/crust",
    "roles": [
      "Buff",
      "Cleanse",
      "Distributed damage",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and S1 for selected mode; S2 if cleansing matters",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; manual uncharged shots select Maillard for distributed damage, held full charges select Blanching for sustained damage. Do not assume both modes at once."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Cleanse and damage buff with controllable mode help challenging waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "A specialist distributed-damage team gains a strong targeted mode; sustained mode is different.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Manual mode preparation is less reliable in arena automation.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Delta: Ninja Thief",
    "phase": "Base",
    "source": "https://enikk.app/characters/delta-ninja-thief",
    "roles": [
      "Debuff",
      "Shield",
      "Healing",
      "Distributed damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 first for debuff, then S2 survival; Burst if rotating B2",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B2; own shield or heal-storage behavior changes with another defender. Teamwide debuff works independently of B2 burst, use another advancing B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Off-burst vulnerability and formation-dependent survival are useful in hard waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Persistent vulnerability and distributed burst support make a strong flex when formation fits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "MG gauge and delayed recovery are not a reliable anti-nuke plan.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "E.H.",
    "phase": "Base",
    "source": "https://enikk.app/characters/e-h",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 and S2 for resource loop, then Burst",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Accumulate scraps to make magazines before weapon-changing burst; choose long fights with matching elemental advantage."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Magazine preparation slows early waves but enhanced burst can clear targets.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Crafted ammunition and sustained elemental benefit make longer boss encounters suitable.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Resource ramp is a poor fit for first-cycle rush.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Elegg: Boom and Shock",
    "phase": "Base",
    "source": "https://enikk.app/characters/elegg-boom-and-shock",
    "roles": [
      "Damage",
      "Buff",
      "Water support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 for Water ghost buffs, then Burst/S2",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Team total hits capture ghosts; use high-hit-count Water allies and allow ramp time. Avoid treating eventual buffs as present at battle start."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Persistent ghost progression benefits water waves with enough hits.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Water advantage amplification and repeated captures reward long, high-hit-count fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Ghost collection requires time, so opening value is conditional.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Emma: Tactical Upgrade",
    "phase": "Base",
    "source": "https://enikk.app/characters/emma-tactical-upgrade",
    "roles": [
      "Buff",
      "Healing",
      "Debuff",
      "True damage support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 and S2 for setup/formation, Burst for attack",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B1; true damage and shorter setup cycle depend on Absolute formation. Bring compatible formation partners and plan CDR separately."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Healing and area vulnerability support progression when formation effects are maintained.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "True-damage support and amplification fit an Absolute-themed long-fight core.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Opening setup and healing can help defense; do not assume formation bonuses without partners.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Eunhwa: Tactical Upgrade",
    "phase": "Base",
    "source": "https://enikk.app/characters/eunhwa-tactical-upgrade",
    "roles": [
      "Damage",
      "Buff",
      "Debuff",
      "True damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 and Burst first, S1 if maintaining camouflage",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2, camouflage can break on direct hit. Charge support and LT formation bonuses need suitable team; use the burst projectile on intended target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Charge support and area debuff help waves, especially with formation synergy.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Charge damage and true-damage support with useful vulnerability fit compatible boss teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Camouflage and quick burst offer conditional opening value, not universal immunity.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Guilty: Mighty Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/guilty-mighty-bunny",
    "roles": [
      "Damage",
      "Charge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst first, S1/S2 for mode and charged damage",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Bunny-mode switches synchronize with other bunny-mode allies; full-charge hold changes mode. The single large Stomp needs a suitable target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Single large charged strike is less flexible against many small waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Large one-shot charge payoff can be valuable against an appropriate boss window.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Charge and stance preparation can be interrupted before a large hit.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Label",
    "phase": "Base",
    "source": "https://enikk.app/characters/label",
    "roles": [
      "Shield",
      "Buff",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 and S2 for shield/ATK, then Burst for shield state",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "20s B1; Delusion shield protects self, Shared Delusion buffs allies and makes shield invulnerable during burst. Broken shield causes penalties."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Conditional durable shield and attack buff support progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Strong conditional buff has uptime risk and no inherent broad CDR.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Protected shield state may survive pressure; break/stun risk requires matchup planning.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Marciana: Marine Study",
    "phase": "Base",
    "source": "https://enikk.app/characters/marciana-marine-study",
    "roles": [
      "Damage",
      "Wave clear",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 and Burst for target marks; S2 for related follow-up",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Marked target kill triggers an additional attack; high-risk-target hit counting supports focused damage. Choose stages with add waves."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Target-kill chain attacks can convert wave eliminations into more damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Focused target hit effects contribute, but kill-chain value depends on adds.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Mark and kill follow-up may snowball if initial targets are defeated.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Maxwell: Ordinary Mechanic",
    "phase": "Base",
    "source": "https://enikk.app/characters/maxwell-ordinary-mechanic",
    "roles": [
      "Buff",
      "Burst gauge",
      "Pierce"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for gauge, S1 and Burst for carry buff and ramp",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; repeated charges stack HP, repeated bursts advance Overcurrent. Late fast weapon mode does not exist at first burst."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Gauge and general damage support aid progression even before final ramp.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Long fight allows Overcurrent and HP scaling plus team attack damage to mature.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Charged-shot team gauge helps opener; assess first-burst weapon delay separately.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Milk: Blooming Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/milk-blooming-bunny",
    "roles": [
      "Damage",
      "Pierce",
      "Distributed damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 and Burst first; S1 for state transition",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Embarrassment and overconfidence change attack type and reload; use actual state and pierce alignment, avoid assuming simultaneous damage bonuses."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Pierce and distributed damage help in matching wave formations.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Strong burst pierce window and distributed ticks benefit target alignment.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Forced reload and state timing make opening performance conditional.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mori",
    "phase": "Base",
    "source": "https://enikk.app/characters/mori",
    "roles": [
      "Shield",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/4",
      "order": "S1/S2 for shield and damage loop; Burst for DOT support",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "20s B2; Struggle changes self-shield recovery and HP behavior. Modest team sustained-damage buff is useful only in a compatible team."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Self-protection helps survival but limited offensive support slows progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Small sustained-damage bonus can fill a missing DOT B2 at low opportunity cost.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shield and survival may help a matchup but not an all-team protection solution.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sin: Swift Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/sin-swift-bunny",
    "roles": [
      "Damage",
      "True damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst first, then S1/S2 for preferred stance",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Bunny stance switches with matching partners; enhanced weapon and area burst differ by state. Do not assume both stance effects apply."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Large area burst plus mode-specific extra damage clear groups.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Mode-dependent charge and true damage can fit a suitable boss lineup.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Area burst has strong opener potential with actual gauge and correct stance.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Snow Crane",
    "phase": "Base",
    "source": "https://enikk.app/characters/snow-crane",
    "roles": [
      "Healing",
      "Shield",
      "Pierce"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for protection then Burst when healing needed",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "40s B2, requires a second advancing B2; sustain and shield behavior depend on violation stacks. Choose survival-focused builds."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Strong team heal and shield can help but 40s B2 costs flexibility.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Useful survival specialist where damage would otherwise end the run.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shield and heal can help defensive teams, provided the opener is reached.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soline: Frost Ticket",
    "phase": "Base",
    "source": "https://enikk.app/characters/soline-frost-ticket",
    "roles": [
      "Healing",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for emergency heal then Burst; S1 for ticket loop",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B1; tickets heal low-HP allies and the opening discount lasts six seconds. Need another advancing B1 for repeated PvE burst."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Emergency recovery helps difficult stages without a full burst every cycle.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Use when sustain is required; limited damage support and 40s B1.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Opening ticket discount and low-HP healing can resist first-cycle pressure.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sora",
    "phase": "Base",
    "source": "https://enikk.app/characters/sora",
    "roles": [
      "Healing",
      "Cleanse",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for cleanse/heal then supporting skills",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B1, team heal and one-debuff cleanse; use a second advancing B1 in repeat rotations. Buff value depends on applicable target."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Large heal and cleanse aid stages with unavoidable debuffs.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Survival and cleanse justify a slot only if the boss requires them.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Reactive heal is not guaranteed to prevent lethal opening damage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Trina",
    "phase": "Base",
    "source": "https://enikk.app/characters/trina",
    "roles": [
      "Healing",
      "Buff",
      "Protection",
      "Electric support"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for targeted support, then S1 healing/Burst",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Place intended Electric AR ally leftmost to receive starting invulnerability and burst attack/reload. Other weapons do not receive that specialization."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Healing and strong targeted buff help compatible stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Electric AR specialist supplies focused attack damage and reload support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Two-second opening invulnerability can protect a designated Electric AR carry.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Velvet",
    "phase": "Base",
    "source": "https://enikk.app/characters/velvet",
    "roles": [
      "Buff",
      "Charge"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for charge support then S1/Burst for resource loop",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; team ammo expenditure feeds pouch. Full-charge actions spend resource for attack/charge buff. Monitor ammo balance and use suitable fast-firing allies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Charge support fits strong carries, provided pouch resources keep up.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Sustained resource-funded charge damage benefits a matching boss composition.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Resource and full-charge timing make initial impact uncertain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Arcana",
    "phase": "Base",
    "source": "https://enikk.app/characters/arcana",
    "roles": [
      "Buff",
      "CDR",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for timing and Burst for electric vulnerability",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B2; end-of-full-burst cooldown/attack effects depend on Wheel of Fortune; use another reliable B2. Electric burst buff is element-specific."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cooldown and vulnerability are useful when rotation is properly arranged.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Electric damage and conditional cooldown support fit a specialized long fight.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "End-of-full-burst payoff does not accelerate an initial opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ark Ranger Black",
    "phase": "Base",
    "source": "https://enikk.app/characters/ark-ranger-black",
    "roles": [
      "Damage",
      "Sustained damage",
      "Wind support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for transformation and wind support, Burst if active carry",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Transformation consumes battery; team sustained-damage buff applies to Wind AR allies. Plan transformation uptime and matching damage archetype."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Transformation applies repeated area DOT as enemies appear.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Wind AR sustained-damage specialist adds meaningful amplification in matching lineups.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Transformation damage can matter if survival and gauge allow a cycle.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Mana",
    "phase": "Base",
    "source": "https://enikk.app/characters/mana",
    "roles": [
      "Damage",
      "Healing",
      "Revive",
      "Burst gauge"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1 for sustain/revive, S2 for gauge and charge support, then Burst",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Starts with enhanced gauge; revival can trigger under Metal gamma, once state is consumed. Target longest base charge ally for charge-time reduction."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Revival and sustain plus carry support can rescue hard stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Charge-time support and own sustained damage add flexible long-fight utility.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Initial gauge boost and conditional revival can be useful in arena.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Privaty: Unkind Maid",
    "phase": "Base",
    "source": "https://enikk.app/characters/privaty-unkind-maid",
    "roles": [
      "Damage",
      "Wave clear",
      "Shotgun support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for pellet loop, then Burst for area clear",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Pellet count fuels reload and attack stacks. Use close-range shotgun core; not interchangeable with base Privaty's item effects."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Screen burst and pellet-driven damage aid close-range waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Repeated pellet hits and reload sustain are useful in dedicated shotgun teams.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Screen damage can pressure an opponent if the team reaches burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Snow White",
    "phase": "Base",
    "source": "https://enikk.app/characters/snow-white",
    "roles": [
      "Damage",
      "Pierce"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst first; S2/S1 only after damage breakpoint",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Five-second charge burst, single piercing shot. Align parts and stack compatible short buff windows; use manual timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Single huge charged shot can clear aligned threats but is slow for ordinary waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Large piercing shot benefits multi-part overlap and prepared burst windows.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Five-second charge exposes her to first-cycle interruption.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soda: Twinkling Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/soda-twinkling-bunny",
    "roles": [
      "Damage",
      "Shotgun support"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for duration, S1 for chips, then Burst",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Golden Chip stacks extend Full Burst; verify rotation and preserve chip loop. Extended duration may change CDR timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Extended Full Burst and pellet damage help short-range progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Shotgun composition can exploit longer full burst and repeated hits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Chip ramp and duration effects matter after the opener, not before it.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ein",
    "phase": "Base",
    "source": "https://enikk.app/characters/ein",
    "roles": [
      "Damage",
      "True damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for feather loop and Burst for true damage",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Near Feather targets can be random; use charge and true-damage amplifiers and target-appropriate element."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Defense-independent true damage and multi-target burst help high-deficit stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Sustained feather and charged damage fit suitable bosses, especially with true-damage support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Multi-target burst has value but charge and targeting depend on matchup.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Helm: Aquamarine",
    "phase": "Base",
    "source": "https://enikk.app/characters/helm-aquamarine",
    "roles": [
      "Damage",
      "Debuff",
      "CDR"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 cooldown then S2 for Electric target; Burst lower priority",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2, cooldown support and Electric-enemy-only vulnerability. Use against the correct target or as a rotation alternative."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "B2 cooldown option is useful when standard B1 CDR is unavailable.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stacked vulnerability is especially valuable against Electric Code enemies.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Target-specific debuff and delayed effects do not ensure first-cycle control.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rumani",
    "phase": "Base",
    "source": "https://enikk.app/characters/rumani",
    "roles": [
      "Buff",
      "Taunt",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for stack and part buff; Burst for survival",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "20s B1 with part-hit and normal-attack support. Taunt/survival depend on Muscle Up; do not assume CDR."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Part buff and tank behavior help particular stages but lack general cooldown support.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Normal-attack and parts support can fit a secondary squad.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Launcher and defensive burst may help a protected opener, with no guaranteed immunity.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "2B",
    "phase": "Base",
    "source": "https://enikk.app/characters/2b",
    "roles": [
      "Damage",
      "HP scaling"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for HP-to-ATK, Burst for HP-scaled damage, then S1",
      "gear": "HP and matching element; check ATK conversion and damage lines",
      "cube": "Resilience",
      "condition": "ATK scales with max HP; repeated bursts increase max HP, so protect and build for a long target rather than assuming full stacks immediately."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Area periodic hits help waves, with delayed HP scaling.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "HP scaling and accumulated max HP reward long boss rotations.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "HP bulk and burst damage can help survival, but first-cycle stacking is limited.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "A2",
    "phase": "Base",
    "source": "https://enikk.app/characters/a2",
    "roles": [
      "Damage",
      "Parts",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and S1 for transformed damage; S2 for parts",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Large explosion radius and part damage reward clustered parts; keep HP with healing while Mode B is active."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Large radius can clear groups and overlapping hitboxes.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Part damage and wider explosion benefit bosses with multiple reachable parts.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Charge time and HP maintenance constrain short arena fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Ade",
    "phase": "Base",
    "source": "https://enikk.app/characters/ade",
    "roles": [
      "Cleanse",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S1 for immunity, then Burst if using as advancing B2",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; starting single-debuff immunity and eventual refresh are situational. Choose for known debuff mechanics."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Initial debuff immunity solves specific wave mechanics.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Useful if debuff prevents completion; not broad boss damage amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Starting debuff immunity may counter one relevant control effect.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Admi",
    "phase": "Base",
    "source": "https://enikk.app/characters/admi",
    "roles": [
      "Buff",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/4/7",
      "order": "Burst for reload first; S2 protection if needed",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2; burst reload/critical buff and protection for two highest-ATK allies. Do not rely on being hit twenty times for short fights."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Reload support and carry protection improve selected progression teams.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Reload-heavy carries can use the buff but no major direct multiplier.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Protection can help, while reload bonus is more relevant after first shots.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Alice: Wonderland Bunny",
    "phase": "Base",
    "source": "https://enikk.app/characters/alice-wonderland-bunny",
    "roles": [
      "Healing",
      "Buff",
      "Re-entry"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for ammo/healing loop; Burst for recovery",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B1 always re-enters stage I; another advancing B1 mandatory. Ammo increase can conflict with last-bullet carry mechanics."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Healing and ammo support can sustain a rotation with a second B1.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Ammo and sustain help a matching long-fight carry team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Extra stage and healing have a cost in first-cycle planning.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Anne: Miracle Fairy",
    "phase": "Base",
    "source": "https://enikk.app/characters/anne-miracle-fairy",
    "roles": [
      "Healing",
      "Revive",
      "Buff",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst first for attacker buff/revive, then S2 for anti-heal",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "60s B2; requires another B2 for repeated cycles. Attacker-only buff and one-time revive, enemy heal reduction depends on last bullet/high HP."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "One strong recovery window may rescue a stage but long cooldown limits consistency.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Large short attacker buff useful in planned burst windows, with long cooldown.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Revive and enemy healing reduction can swing specific arena matchups.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Aria",
    "phase": "Base",
    "source": "https://enikk.app/characters/aria",
    "roles": [
      "Shield",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for shield if needed; S1 for critical damage",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B2 needs another advancing B2 for repeat bursts. Shield helps survival; critical buffs are not universal damage amplification."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Shield supports survival but paired B2 requirement costs damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Critical buffs can help niche builds without solving major boss mechanics.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shield can absorb relevant early pressure if timed before damage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Brid",
    "phase": "Base",
    "source": "https://enikk.app/characters/brid",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst if sole damage carry; defer other investment",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Single-target burst extra hit requires full HP. Keep healing if relying on it; no broad wave control."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Highest-defense target attack misses the need for general area clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Full-HP bonus can provide focused damage with sustain.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Single-target burst may finish a target but full HP requirement is fragile.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Cocoa",
    "phase": "Base",
    "source": "https://enikk.app/characters/cocoa",
    "roles": [
      "Cleanse",
      "Cover repair"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S1 and Burst for cleanse and cover",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B1 and periodic cover recovery/cleanse. Use for stages where cleansable debuffs or cover loss actually matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cover repair and cleansing are practical for specific hard-stage mechanics.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Use when a debuff or cover check blocks the run; little offensive support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Cleanse can counter removable debuffs but does not itself accelerate burst.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Crow",
    "phase": "Base",
    "source": "https://enikk.app/characters/crow",
    "roles": [
      "Debuff",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S1 only if attack reduction solves a mechanic",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "40s B3; attack reduction triggers on Full Burst and personal last-bullet damage is modest. Do not invest unless a specific attack debuff is necessary."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Enemy attack reduction offers narrow survival without strong clear damage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Little sustained damage or amplification compared with relevant dedicated supports.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Attack reduction may help a niche defensive matchup but no fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "D",
    "phase": "Base",
    "source": "https://enikk.app/characters/d",
    "roles": [
      "Damage",
      "Burst gauge",
      "Parts"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 for opening gauge, Burst for parts if using the niche",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Opening gauge effect is one-time and tied to stage-target appearance. Full Burst extension and parts damage affect subsequent rotation timing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Stage-target gauge can accelerate a dangerous final wave.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Part damage and extended full burst may aid a specific boss plan.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Stage-target gauge trigger is not a general arena opening guarantee.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Epinel",
    "phase": "Base",
    "source": "https://enikk.app/characters/epinel",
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
      "order": "S1 and Burst only if using as early wave carry",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Kill stacks power the screen burst; difficult waves may deny the initial kills, single bosses may lack adds."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Kill-based ramp can snowball easy groups but fails without early kills.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Single targets without adds deny the main stack mechanic.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Opening lacks stacks until an enemy is defeated.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Eunhwa",
    "phase": "Base",
    "source": "https://enikk.app/characters/eunhwa",
    "roles": [
      "Damage",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 if defense debuff useful; Burst secondary",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "20s B2, last-bullet defense reduction and short charge effects; no blanket team amplification."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Targeted debuff and low area burst provide limited progression help.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Repeat defense debuff can contribute to a narrow secondary team.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Last-round setup and small area damage do not solve first-burst races.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Folkwang",
    "phase": "Base",
    "source": "https://enikk.app/characters/folkwang",
    "roles": [
      "Shield",
      "Healing",
      "Taunt"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for shields and lifesteal, then S1",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "40s B2; shield/heal target two highest-ATK allies, keep another advancing B2. Taunt may expose her."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Shield and healing can stabilize targeted carry but long cooldown costs a slot.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Choose only if damage dealers cannot survive otherwise.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Carry protection and lifesteal can help against focused attacks.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Guillotine",
    "phase": "Base",
    "source": "https://enikk.app/characters/guillotine",
    "roles": [
      "Damage",
      "HP scaling"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Conditional",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "S2 for low-HP ATK, Burst if using active damage",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "HP loss raises attack as HP decreases; healing and survivability must be managed. Avoid investing as generic low-HP carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Self-damage and limited area coverage make high-deficit progression risky.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Low-HP attack scaling offers a niche with controlled sustain.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Slow MG stack and HP loss can make opening survival difficult.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Guillotine: Winter Slayer",
    "phase": "Base",
    "source": "https://enikk.app/characters/guillotine-winter-slayer",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S1/S2 for EXP and level effects, then Burst",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "EXP accumulates from normal hits/core hits; longer fights mature Hero Level and elemental advantage. Compare at realistic fight duration."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Long ramp may not mature before short waves are over.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stacked attack and elemental advantage are useful on matching long fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "EXP ramp is poorly suited to a first-cycle race.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Guilty",
    "phase": "Base",
    "source": "https://enikk.app/characters/guilty",
    "roles": [
      "Damage",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "4/7/7",
      "order": "S1 for copied attack, S2 for Wind stacks, then Burst",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "20s B2; copies highest ally ATK through shots; Wind allies can gain stack count. Use where hit count and short range are practical."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "B2 slot and copied attack support a close-range wave team.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Wind stack support and copied ATK can help compatible bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shotgun pressure can help but stack duration needs actual timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Harran",
    "phase": "Base",
    "source": "https://enikk.app/characters/harran",
    "roles": [
      "Damage",
      "Pierce",
      "Wave clear",
      "Sustained damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and S1 for waves; S2 for charge",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Virus spreads after kills and ATK stacks depend on defeats. Full-charge pierce and area burst work best in add-rich stages."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Area burst and spreading DOT can chain kills through waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Few adds limit attack stack and virus spread potential.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Area burst can pressure groups, but gauge and charge need protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Viper",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/viper",
    "roles": [
      "Buff",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 first; preserve advancing B2",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Phase 1 upgrades S1: stage-target buffs and Vamp-triggered sustained damage stacks. Burst still advances B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Stage-target attack buff helps final waves; no Phase 3 re-entry yet.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Stage-target buff and Vamp DOT stacks fit compatible fights.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Concealment and target trigger are conditional in first-cycle arena.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Privaty",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/privaty",
    "roles": [
      "Damage",
      "Control",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst for active damage and stun, S1 if used as reload flex",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Phase 1 upgrades Burst with elemental advantage; base reload/ammo tradeoff remains. No Phase 2 debuff or Phase 3 team attack damage."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Enhanced screen burst has elemental niche and keeps stun utility.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Elemental burst helps matching boss, but later phase damage-taken support not unlocked.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Area stun remains valuable with a fast advancing chain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Privaty",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/privaty",
    "roles": [
      "Damage",
      "Control",
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for last-bullet debuff, S1 for reload, Burst if active",
      "gear": "ATK and matching elemental damage; test ammo or charge before rerolling",
      "cube": "Resilience",
      "condition": "Phase 2 adds last-bullet vulnerability and Designated Target hit effect. Phase 3 team attack damage is not unlocked; manage ammo reduction."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Last-bullet vulnerability and area stun help selected progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Additional debuff can amplify focused target with frequent last bullets.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Screen stun and vulnerability may help first burst, with reload timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Helm",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/helm",
    "roles": [
      "Healing",
      "Burst gauge",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 for heal and gauge, Burst only if healing cycle needed",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 upgrades full-charge heal and gauge; team attack-damage passive from Phase 2 is not available yet."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Charge-based recovery and gauge are valuable for progressing teams.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Heal and gauge can support repeat fights, but later damage passive absent.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Full-charge gauge boost can enable a faster opener with compatible team.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Helm",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/helm",
    "roles": [
      "Healing",
      "Burst gauge",
      "Buff",
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 for gauge/heal, S2 for team damage, Burst if needed",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds Full Burst attack damage and interruption-part damage; no Phase 3 burst upgrade. Can remain off-burst."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Charge gauge, healing and team damage improve consistent progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Off-burst attack damage and recovery support a broad range of carries.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Gauge and team damage are valuable, but assess actual opener timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Flora",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/flora",
    "roles": [
      "Healing",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 before S2 or Burst; use second advancing B2",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 changes S1: adjacent continuous healing, Electric stack increments and HP effects. Choose both adjacent allies deliberately."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Adjacent continuous healing supports high-deficit survival.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Electric stack support is niche and no Phase 2 true-damage bonus yet.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Adjacent heal can help sustain; not immediate group immunity.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Flora",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/flora",
    "roles": [
      "Healing",
      "Shield",
      "Buff",
      "True damage support"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for shield/true damage, S1 for healing loop",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds shield on adjacent ally HP drop and true damage when adjacent ally reaches full HP; shield-triggered ATK for Peace of Mind allies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Shield and healing stabilize an adjacent team when thresholds occur.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "True-damage multiplier and targeted ATK fit matching carry and healing loop.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Threshold shield may help a defensive lineup, not a guaranteed first-hit block.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Centi",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/centi",
    "roles": [
      "Shield",
      "Buff",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for shield/ATK and S1 for shield uptime",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 enhances S2 shared shield and stacking team attack. Phase 2 Iron element and stockpile effects remain locked."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "20s B2, shared shield and stacking attack support progression.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Frequent shield activation supplies team attack buff.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "S",
        "reason": "Launcher generation plus shield can protect an opening chain.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Centi",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/centi",
    "roles": [
      "Shield",
      "Buff",
      "Healing",
      "Burst gauge"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for repeated shield and elemental buff",
      "gear": "HP and survival; avoid offensive gear rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds Iron ally elemental advantage on S2 and initial healing stockpile. Final burst heal from Phase 3 remains locked."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "SS",
        "reason": "Protection and stack effects improve repeated high-deficit waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Iron specialist gains elemental benefit while retaining general team attack.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Initial stockpile and shielding add defensive value with launcher gauge.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bay",
    "phase": "Phase 1",
    "source": "https://enikk.app/characters/bay",
    "roles": [
      "Protection",
      "Damage share",
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 for damage-share and healing; Burst to initiate state",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 adds continuous damage sharing after burst and full-charge heal for other allies. Cover-sharing upgrade remains Phase 2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Healing and sharing can protect a fragile squad with a second B2.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defensive slot is useful if survival matters more than damage.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Damage redistribution after burst can resist focused attacks.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Bay",
    "phase": "Phase 2",
    "source": "https://enikk.app/characters/bay",
    "roles": [
      "Protection",
      "Damage share",
      "Healing",
      "Cover repair"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for sustained sharing and recovery",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 adds continuous sharing with own cover and cover recovery; once-per-battle rebuild remains Phase 3."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Cover sharing supports long waves if cover survives.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Sustain benefit conditional on surviving cover and actual damage pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "SS",
        "reason": "Cover and team share can frustrate focus-fire teams when activated.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Tove",
    "phase": "Phase 1",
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
      "order": "S1 for reliable temporary modification, then base Burst",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 1 improves recurring ammo stacking; Phase 2 shotgun burst attack and Phase 3 stronger speed not yet unlocked."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Reliable ammo stacking helps matching shotgun team.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "S",
        "reason": "Stack uptime supports close-range shotguns; later buff upgrades not included.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Stack-building requirement limits first-burst impact.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Tove",
    "phase": "Phase 2",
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
      "order": "S1 then Burst for shotgun attack; S2 only after need",
      "gear": "Survival and weapon uptime; defer damage rerolls",
      "cube": "Resilience",
      "condition": "Phase 2 upgrades shotgun-targeted attack burst based on temporary modification stacks; Phase 3 attack-speed increase not yet unlocked."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Shotgun attack support helps short-range stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Reliable stacks and shotgun-specific attack make a valuable matching team core.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Stack buildup and weapon restriction require a tested opening plan.",
        "kind": "Editorial"
      }
    ]
  }
];

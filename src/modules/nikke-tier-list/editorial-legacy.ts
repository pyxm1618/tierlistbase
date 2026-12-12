import type { EditorialProfile } from "./editorial-data";

// Original mechanic-based judgments; not measured rankings.
export const legacyProfiles: EditorialProfile[] = [
  {
    "name": "Aigis",
    "phase": "Base",
    "source": "https://enikk.app/characters/aigis",
    "roles": [
      "Buff",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst before optional passives",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "20s advancing B2; her team attack and defense effects depend on her surviving. Use as a temporary support."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Advances a starter chain with distributed damage and team buffs.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "A secondary attack buff is useful, but competes with stronger dedicated amplifiers.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Short-cycle support lacks a reliable opening denial or gauge advantage.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Chisato",
    "phase": "Base",
    "source": "https://enikk.app/characters/chisato",
    "roles": [
      "Damage",
      "True damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and resource-dependent damage skills",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "Extrasensory depletes over time; use her opening protection and refill through Burst. Maintain resource and firing uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Resource-backed damage and initial protection help clear dangerous waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "A sustained resource cycle enables repeated true-damage attacks.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Opening protection is relevant, but gauge timing and later depletion constrain matchups.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Claire",
    "phase": "Base",
    "source": "https://enikk.app/characters/claire",
    "roles": [
      "Healing",
      "Shield",
      "Cleanse"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst and charge healing",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1 requires another advancing B1 for repeat cycles. Charge healing targets high-ATK allies; use when survival is a bottleneck."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Targeted healing, shield and cleanse can address early survival at a rotation-slot cost.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defensive utility can preserve attempts but adds limited offensive amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Shield and cleanse can help particular matchups if the team reaches its opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Emma",
    "phase": "Base",
    "source": "https://enikk.app/characters/emma",
    "roles": [
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Healing passive and Burst",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1. Incoming hits trigger healing probabilistically; bring an advancing B1 and assess actual healing needs."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Repeated incoming hits can activate team healing but require a second B1.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Reactive healing addresses survival, not the damage requirement of most bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Rapid-hit opponents may trigger valuable healing; survival and timing are decisive.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "iDoll Flower",
    "phase": "Base",
    "source": "https://enikk.app/characters/idoll-flower",
    "roles": [
      "Debuff",
      "Taunt"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; debuff only if required",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B1; attack reduction targets dangerous enemies and taunt can expose her. Replace as stronger support is acquired."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Low-cost advancing B1 and attack reduction can stabilize early encounters.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Attack reduction is a narrow defensive use with little developed-roster damage contribution.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Taunt and attack reduction can alter targeting without a strong opening team payoff.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "iDoll Ocean",
    "phase": "Base",
    "source": "https://enikk.app/characters/idoll-ocean",
    "roles": [
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; Burst if required",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B1 on direct skill page. Basic healing bridges a missing support; does not provide cooldown reduction."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "An advancing B1 with healing fills a temporary early roster shortage.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Limited healing without meaningful amplification rarely merits a developed raid slot.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Recovery may help beginner fights but cannot reliably prevent a first-burst loss.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "iDoll Sun",
    "phase": "Base",
    "source": "https://enikk.app/characters/idoll-sun",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; no scarce upgrades",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "40s B3; self ammunition and personal buffs do not replace team support. Use only as available starter damage."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Personal ammunition utility can fill an otherwise empty attacker slot.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "F",
        "reason": "The limited personal kit establishes no meaningful developed-roster boss niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "D",
        "reason": "Personal damage offers little established-arena opening utility.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Isabel",
    "phase": "Base",
    "source": "https://enikk.app/characters/isabel",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and stacking passive for short-cycle plan",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3. Repeated Burst stages improve her personal effects while shortening Full Burst; plan CDR and alternating B3."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Area damage helps, but ramp and shortened Full Burst complicate clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Repeated short cycles can suit a dedicated composition at the cost of shared Full Burst uptime.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "An area hit offers opening potential, while later stacking benefits arrive slowly.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Jill",
    "phase": "Base",
    "source": "https://enikk.app/characters/jill",
    "roles": [
      "Damage",
      "Sustained damage",
      "True damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Reload/acid passives and Burst",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "Full-reload triggers and acid effects reward uninterrupted cycles. Burst changes ammo behavior; test reload and magazine interactions."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Acid and repeat attacks supply clearing when firing cycles can continue.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Repeated reload effects and true damage provide a sustained-damage option for matched bosses.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Opening damage is useful but reload-dependent payoff needs survival and suitable timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "K",
    "phase": "Base",
    "source": "https://enikk.app/characters/k",
    "roles": [
      "Damage",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for team effect; Burst/S1 for personal output",
      "gear": "ATK and elemental damage; avoid ammo rolls that defeat last-bullet triggers",
      "cube": "Resilience",
      "condition": "40s B3. Last-bullet stacks trigger team attack damage with reduced ammo; similar ammo reduction cannot stack. Pair with last-bullet allies."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Last-bullet support accelerates compatible carries but harms some long-magazine builds.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "A tuned last-bullet composition exploits her damage window and changed weapon.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Opening damage has potential, but initial last-bullet setup limits universal use.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Kilo",
    "phase": "Base",
    "source": "https://enikk.app/characters/kilo",
    "roles": [
      "Shield",
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 for shield; Burst for area damage",
      "gear": "HP and shield survival first",
      "cube": "Resilience",
      "condition": "40s B3; area damage conversion requires intact Nano Coating. Without it the Burst emphasizes self protection. Judge actual shield state."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Intact shield enables HP-based area attacks while absorbing early pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Self protection helps but a broken shield can remove the intended offensive Burst.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Starting shield helps resist pressure; area output depends on preserving it.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Kurumi",
    "phase": "Base",
    "source": "https://enikk.app/characters/kurumi",
    "roles": [
      "Sustained damage",
      "Debuff"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst for vulnerability; then damage passive",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1. Repeated hits and Burst vulnerability support early or secondary teams; does not replace a CDR core."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Advancing B1 and vulnerability add utility on a constrained roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Debuff-focused secondary B1 can help a sustained-damage team with CDR elsewhere.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Debuff can assist an opener, but hit-dependent effects and gauge compete with faster B1s.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Lily",
    "phase": "Base",
    "source": "https://enikk.app/characters/lily",
    "roles": [
      "Buff",
      "Cover repair"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Cover recovery if survival requires it",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B2. Cover recovery is a niche; destroyed-cover recovery selects a target, not necessarily the desired carry. Bring advancing B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Cover repair may rescue progression, but targeting and cooldown reduce consistency.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "A cover-dependent strategy may use her as fallback rather than primary amplifier.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Random recovery after damage is not dependable first-cycle protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Misato",
    "phase": "Base",
    "source": "https://enikk.app/characters/misato",
    "roles": [
      "Healing",
      "Shield damage"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Healing and hit-dependent utility if needed",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1. Hit-count buildup enables shield-damage and healing effects; use another advancing B1 for repeat bursts."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Shield damage and healing offer stage-specific utility on a limited roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Shielded or survival-heavy targets can justify the utility, but ramp and cooldown cost slots.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Hit-count buildup and recovery are less reliable than immediate opening protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Neon: Blue Ocean",
    "phase": "Base",
    "source": "https://enikk.app/characters/neon-blue-ocean",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Element passives and Burst",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3. Repeated Full Burst entries and changed weapon reward Water damage against Fire targets. Avoid building for neutral encounters alone."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Element and stacking requirements constrain consistent clearing outside Fire enemies.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Long Fire-target encounters offer a narrow ramped Water-damage niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Repeated-cycle stacking offers little early payoff in fast arena fights.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Pascal",
    "phase": "Base",
    "source": "https://enikk.app/characters/pascal",
    "roles": [
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Burst healing only if used",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1. Targeted recovery can fill a shortage but requires another advancing B1 for repeat cycles."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Basic recovery bridges early sustain shortages when the rotation is complete.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Limited healing without offensive contribution is rarely a developed raid choice.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Targeted healing may preserve an ally after the opener but cannot guarantee survival.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Product 08",
    "phase": "Base",
    "source": "https://enikk.app/characters/product-08",
    "roles": [
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; Burst if no alternative",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B1. Basic attack support and targeted critical utility complete an early chain. Save resources for stronger support."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Low-cost advancing attack support is functional for an incomplete roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Small offensive effects have limited return against stronger B1 amplifiers.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Attack support fills a gap without reliable opening protection or acceleration.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Product 12",
    "phase": "Base",
    "source": "https://enikk.app/characters/product-12",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; no scarce upgrades",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "40s B3. Hit-count ramp and low-HP targeting are personal effects; use as temporary filler."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Area damage fills an empty B3 but substantial hit buildup limits payoff.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "F",
        "reason": "The personal hit-count kit establishes no developed-roster boss niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "F",
        "reason": "Slow MG gauge and delayed effects offer little established-arena value.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Product 23",
    "phase": "Base",
    "source": "https://enikk.app/characters/product-23",
    "roles": [
      "Debuff",
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; Burst if required",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B2 on direct skill page. Defense reduction and self recovery offer a starter role; not broad team damage-taken amplification."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Advancing B2 plus basic debuff bridges a missing early support.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "C",
        "reason": "Defense reduction offers a narrow secondary fallback, not a developed-roster core.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Self recovery and debuff fill a starter slot without strong opening control.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Queen: Makoto Niijima",
    "phase": "Base",
    "source": "https://enikk.app/characters/queen-makoto",
    "roles": [
      "Damage",
      "Distributed damage",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Burst and persona follow-up skills",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3. Persona Follow Up and Baton Pass reward compatible allies and stack sequence. Fire weakness and shotgun reach matter."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Distributed shotgun and linked follow-up attacks clear grouped enemies.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Correctly sequenced Persona teams exploit fire distributed damage and ally support.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Follow-up damage assists compatible short-range teams; setup and gauge constrain opening results.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Quiry",
    "phase": "Base",
    "source": "https://enikk.app/characters/quiry",
    "roles": [
      "Healing",
      "Debuff",
      "Buff"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst healing and defender support",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B3 support. Defender-related buffs and team healing are reasons to select her; not a generic carry."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Healing and defender utility solve specific survival problems at a damage-Burst cost.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defender or sustain-dependent teams can use her, but broad amplification is limited.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Healing and attack reduction help targeted matchups if she survives to activate.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rei Ayanami",
    "phase": "Base",
    "source": "https://enikk.app/characters/rei-831",
    "roles": [
      "Damage",
      "Shield",
      "Buff",
      "Shield damage"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for Fire buff; Burst for active amplification; S1 next",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "Original Fire MG Rei; rapid shield removal and Fire-only buffs favor shielded enemies and Fire carries. Not the Tentative Name variant."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Area Burst and shield damage help appropriate waves; team support is Fire-specific.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Fire-only attack and Burst attack-damage support provide strong matching-carry utility.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Shield and area hit are useful after B3, but MG gauge and elemental restriction matter.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Rei Ayanami (Tentative Name)",
    "phase": "Base",
    "source": "https://enikk.app/characters/rei-tentative-name",
    "roles": [
      "Damage",
      "Buff",
      "Wave clear"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Damage and compatible-ally effects, then Burst",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "Separate AR variant with anti-A.T.-Field and Annihilation synergy; match Asuka: WILLE where relevant. Do not transfer original Rei's rating."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Area and repeat-hit damage help waves when variant-specific conditions hold.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Matched anti-field and Annihilation interactions provide a specialist sustained composition.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Area damage helps an opener, but buildup and partner requirements reduce universal value.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sakura",
    "phase": "Base",
    "source": "https://enikk.app/characters/sakura",
    "roles": [
      "CDR",
      "Protection",
      "Buff"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst protection for target; cooldown passive next",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1. Once-per-battle protection against Wind enemies is encounter-specific; pair with a stable advancing B1."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Wind-enemy protection and rotation utility can enable specific difficult stages.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Appropriate Wind encounters justify defensive support alongside a stable B1 cycle.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Element- and timing-dependent protection is not unconditional arena defense.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sakura: Bloom in Summer",
    "phase": "Base",
    "source": "https://enikk.app/characters/sakura-bloom-in-summer",
    "roles": [
      "Damage",
      "Sustained damage",
      "Parts"
    ],
    "newPlayer": "Medium",
    "investment": "High",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "S2 for sustained damage, then Burst and S1",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3. Part breaks extend her damage-over-time states; prioritize breakable parts and compatible sustained-damage amplifiers."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Repeat damage and sequential Burst help waves with persistent enemies and breakable parts.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Parts-rich Wind-favorable fights maintain damage-over-time windows and sequential hits.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Long damage windows and part-break effects are difficult to realize in a fast opener.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sakura Suzuhara",
    "phase": "Base",
    "source": "https://enikk.app/characters/sakura-836",
    "roles": [
      "Healing",
      "Debuff",
      "Protection"
    ],
    "newPlayer": "Medium",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "4/4/4",
      "order": "Healing if needed; debuff next",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B1. Hit-count debuff and low-HP ally recovery require firing uptime and complete repeatable Burst chain. Not Tetra Sakura."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Targeted survival and delayed vulnerability assist a limited early roster.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Hit-dependent vulnerability adds secondary utility at a B1-slot and ramp cost.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Delayed hit-count effects and recovery do not supply reliable initial defense.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Signal",
    "phase": "Base",
    "source": "https://enikk.app/characters/signal",
    "roles": [
      "Debuff",
      "Healing"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Debuff skills; Burst if used",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Repeated hits lower target attack and defense, with self recovery. Use only when those specific effects help."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Advancing B2 and targeted debuff are usable but have limited wave control.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Defense reduction helps a narrow secondary lineup, below strong team multipliers.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Hit-count buildup and self healing have limited rapid-opening impact.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Sin",
    "phase": "Base",
    "source": "https://enikk.app/characters/sin",
    "roles": [
      "Taunt",
      "Protection",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Taunt/survival effects only as needed",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Taunt, borrowed HP and self recovery require survival; multi-enemy vulnerability is not automatically active on a lone boss."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Taunt redirects pressure, while offensive payoff requires the appropriate enemy count.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Single-boss conditions usually miss her multi-enemy debuff niche.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Durable taunting B2 can alter targeting without guaranteeing team protection.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soldier EG",
    "phase": "Base",
    "source": "https://enikk.app/characters/soldier-eg",
    "roles": [
      "Damage"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; no scarce upgrades",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "40s B3. Personal ammunition and attack effects are starter filler; preserve scarce resources."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "D",
        "reason": "Personal attack and area reach help only while the attacker roster is incomplete.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "F",
        "reason": "Limited self buffs establish no developed-roster boss role.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "D",
        "reason": "Basic damage fills a starter slot without specialized opening utility.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soldier FA",
    "phase": "Base",
    "source": "https://enikk.app/characters/soldier-fa",
    "roles": [
      "Healing",
      "Protection"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; no scarce upgrades",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B2 on direct skill page. Personal HP and lifesteal help herself rather than team sustain; replace with established B2."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Low-cost advancing B2 completes an early chain with limited personal survival.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "E",
        "reason": "Self sustain contributes little when stronger advancing B2 options are available.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Personal recovery helps a starter matchup but does not protect the squad.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soldier OW",
    "phase": "Base",
    "source": "https://enikk.app/characters/soldier-ow",
    "roles": [
      "Buff",
      "Cover"
    ],
    "newPlayer": "Low",
    "investment": "Low",
    "priority": "Temporary",
    "build": {
      "budget": "1/1/1",
      "target": "1/1/1",
      "order": "Default; only use when specific effect helps",
      "gear": "Spare gear only; preserve scarce upgrades",
      "cube": "Resilience",
      "condition": "20s B1. Fire ally ammunition and targeted cover protection are inexpensive filler while stronger support is missing."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "C",
        "reason": "Advancing B1 with small Fire-specific effect is a temporary roster bridge.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "D",
        "reason": "Ammo and cover effects have narrow use without developed offensive multipliers.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Targeted cover protection helps a starter team but lacks dependable opening control.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Soline",
    "phase": "Base",
    "source": "https://enikk.app/characters/soline",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and full-HP damage passive",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3; full-HP conditions govern critical and added area damage. Pair with reliable healing; avoid pressure that immediately breaks the threshold."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Area damage is usable while full HP holds, but the condition is difficult under pressure.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Sustain can maintain her personal effects at an opportunity cost in carry strength.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Conditional area damage helps if the opener preserves her full-HP state.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Trony",
    "phase": "Base",
    "source": "https://enikk.app/characters/trony",
    "roles": [
      "Damage",
      "Distributed damage",
      "Debuff"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1/S2 for accumulation, then Burst",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "40s B3. Charges build cumulative damage that releases as distributed damage; threshold depends on her own damage. Do not assume low-investment explosion rate."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Charge-based accumulation is difficult to realize against rapidly dying waves.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Persistent targets allow cumulative damage and distributed-damage effects to work.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "C",
        "reason": "Several full charges and accumulated damage are poorly matched to rapid knockouts.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Vesti",
    "phase": "Base",
    "source": "https://enikk.app/characters/vesti",
    "roles": [
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "High",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Burst and stacking passive for deliberate short-cycle team",
      "gear": "ATK, matched elemental damage; evaluate ammo/reload and firing uptime",
      "cube": "Resilience",
      "condition": "Original 40s B3. Repeated Burst uses improve personal output and reduce shared Full Burst duration. Not Vesti: Tactical Upgrade."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Area rockets help groups, but later stacks and reduced Full Burst need coordination.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Short-cycle strategies can use her effects, although lost team uptime may outweigh gains.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Area damage assists an opener, while most cumulative benefits arrive later.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Yan",
    "phase": "Base",
    "source": "https://enikk.app/characters/yan",
    "roles": [
      "Buff",
      "Control",
      "Damage"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "Charge buff and Burst grouping",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B1. Charge-oriented team effects and enemy grouping favor rocket/sniper allies; not a general CDR replacement."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Advancing B1 and grouping effects help charge-based wave clearing.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Charge support has a secondary-team niche but limited universal amplification.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Control and rocket gauge help selected matchups; verify timing and targeting.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Yukiko",
    "phase": "Base",
    "source": "https://enikk.app/characters/yukiko",
    "roles": [
      "Damage",
      "Distributed damage",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Carry",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/10",
      "order": "Persona/follow-up skills and Burst",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B3. Persona follow-ups and Fire distributed damage reward compatible sequences; passive healing preserves uptime."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "S",
        "reason": "Distributed damage and recovery help sustained waves with compatible persona interactions.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "SS",
        "reason": "Matched Fire persona teams exploit follow-up damage and repeated firing uptime.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "A",
        "reason": "Follow-ups and recovery assist a compatible opener; MG gauge and setup constrain speed.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Yulha",
    "phase": "Base",
    "source": "https://enikk.app/characters/yulha",
    "roles": [
      "Buff",
      "Damage",
      "Wave clear"
    ],
    "newPlayer": "Low",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S2 for timed buff; Burst only for active use",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "40s B3. Brief periodic team ATK and damage sharing must align with the carry; additional Burst payoff needs her hit-triggered Calm state."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "B",
        "reason": "Short periodic attack window helps waves but is less consistent than constant buffs.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "A",
        "reason": "Planned damage windows exploit the large brief buff; poor alignment wastes it.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Damage sharing and area damage offer niche utility, with unreliable short-fight timing.",
        "kind": "Editorial"
      }
    ]
  },
  {
    "name": "Yuni",
    "phase": "Base",
    "source": "https://enikk.app/characters/yuni",
    "roles": [
      "Buff",
      "Control",
      "Healing"
    ],
    "newPlayer": "Medium",
    "investment": "Medium",
    "priority": "Specialist",
    "build": {
      "budget": "4/4/4",
      "target": "7/7/7",
      "order": "S1 charge support, S2 conditional utility, Burst for control",
      "gear": "Survival and firing uptime; defer offensive rerolls",
      "cube": "Resilience",
      "condition": "20s B2. Charge speed, conditional recovery/ammo and area immobilization favor charge allies. Immobilization is not universal stun."
    },
    "grades": [
      {
        "mode": "campaign",
        "grade": "A",
        "reason": "Advancing B2 and charge/sustain utility help compatible early teams.",
        "kind": "Editorial"
      },
      {
        "mode": "boss",
        "grade": "B",
        "reason": "Charge-focused secondary teams can benefit, but support competes for a valuable B2 slot.",
        "kind": "Editorial"
      },
      {
        "mode": "pvp",
        "grade": "B",
        "reason": "Area immobilization has matchup-specific value; it does not prevent every opposing attack.",
        "kind": "Editorial"
      }
    ]
  }
];

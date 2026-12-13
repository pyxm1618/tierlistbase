// Patch facts and decision guidance are separate from the historical ranking
// snapshot. Reading a patch note does not revalidate an old tier.
export const pbzVersionReview = {
  version: "1.0304629",
  announcedOn: "2026-11-26",
  releasedOn: "2026-11-28",
  checkedOn: "2026-12-13",
  source: "https://pbz.s-game.com/en-US/news/patch-notes-1-0304629/",
  impacts: [
    {
      label: "Soft Snake Sword",
      detail: "Guard Stance sidesteps have a longer invulnerability window, and Sword Blossom Shield now uses a hold-Execute input.",
      entityIds: ["soft-snake-sword"],
    },
    {
      label: "Chill and Bastion",
      detail: "Chill resistance now works correctly, and the level-25 Bastion Sha-Chi restoration bug was fixed. Recheck frost builds and defensive Edge recommendations.",
      entityIds: ["freezing-chaos", "whiteshadow", "bastion"],
    },
    {
      label: "War Wagon and accessories",
      detail: "War Wagon's Earthshaking Slam no longer stacks unintended hits. Dance Fan no longer applies a persistent bonus to every skill, and Nuo Mask's discount is restricted to Summon-type Edges.",
      entityIds: ["war-wagon"],
    },
    {
      label: "Fatal Execution",
      detail: "The advanced skill learned through Sanguine Reach no longer causes unintended guaranteed stagger with two-handed weapons.",
      entityIds: ["sanguine-reach"],
    },
  ],
} as const;

export const pbzDecisionGuidance = [
  {
    title: "Early progression: guard break and bleed",
    recommendation:
      "Try Scarlet Wraithblade to pressure enemy Sha-Chi, paired with Jagged Steel for health damage against bleed-susceptible enemies.",
    condition:
      "Both are available in Weeping Creek Valley. Against bleed-immune Puppets or Phantoms, use a non-bleed damage option instead. This is a situational pairing, not a tested best-in-slot claim.",
    sources: [
      {
        label: "PlayStation combat and Scarlet Wraithblade mechanics",
        url: "https://blog.playstation.com/2026/10/28/phantom-blade-zero-how-boss-weapons-transform-combat-and-exploration/",
      },
      {
        label: "Early weapon card comparison",
        url: "https://allthings.how/phantom-blade-zero-best-weapons/",
      },
      {
        label: "Jagged Steel matchup limitations",
        url: "https://mobalytics.gg/gamebase/guides/phantom-blade-zero-weapon-tier-list",
      },
    ],
  },
  {
    title: "Choose a complementary second weapon",
    recommendation:
      "Pair weapons for different jobs, such as depleting enemy Sha-Chi and punishing an opening. Swap during combat to recover your own Sha-Chi.",
    condition:
      "A high-tier weapon is not automatically the best second slot. Consider enemy type, your timing skill, and the weapons you have unlocked.",
    sources: [
      {
        label: "PlayStation combat system explanation",
        url: "https://blog.playstation.com/2026/10/28/phantom-blade-zero-how-boss-weapons-transform-combat-and-exploration/",
      },
    ],
  },
  {
    title: "Invest for the weapon's next form",
    recommendation:
      "Check Soul Tempering before abandoning a low-ranked starter weapon. Sanguine and Sanguine Twin can become Infernal Rouge and Shadowless Edge.",
    condition:
      "A base weapon and its tempered form must be evaluated separately. Do not recommend an unavailable form to an early-game player.",
    sources: [
      {
        label: "Weapon forms and upgrade catalogue",
        url: "https://wikily.gg/phantom-blade-zero/weapons",
      },
      {
        label: "Tempered weapon mechanics and availability",
        url: "https://mobalytics.gg/gamebase/guides/phantom-blade-zero-weapon-tier-list",
      },
    ],
  },
] as const;

/**
 * Homepage decision notes.
 *
 * These are the only editorial claims the homepage makes in the first server
 * response. Every figure here is copied from a reviewed module snapshot, never
 * from a publisher summary, and `tests/unit/editorial/home-decisions.test.ts`
 * re-reads both snapshots and fails if a number, date or version drifts.
 *
 * Two rules keep this honest:
 * - `evidenceCapturedOn` is the evidence cutoff / capture date, not today.
 * - a note may only say what the snapshot supports; it never implies the data
 *   is live, and never promises what happens after the capture date.
 */

export type HomepageDecisionNote = {
  readonly id: string;
  readonly game: string;
  readonly gameVersion: string;
  readonly versionStatus: string;
  readonly evidenceCapturedOn: string;
  readonly reviewedOn: string;
  readonly appliesTo: string;
  readonly headline: string;
  readonly recommendation: string;
  readonly reasoning: readonly string[];
  readonly limits: readonly string[];
  readonly tierListHref: string;
  readonly tierListLabel: string;
};

export const homepageDecisionNotes: readonly HomepageDecisionNote[] = [
  {
    id: "anime-expeditions-evolution-order",
    game: "Anime Expeditions",
    gameVersion: "Update 5 · Hallows Eve",
    versionStatus: "Current source reviewed",
    evidenceCapturedOn: "2026-11-08",
    reviewedOn: "2026-11-10",
    appliesTo:
      "Accounts partway through progression that have to choose one carry evolution to fund before the next update lands.",
    headline: "Fund the evolution your team can actually trigger",
    recommendation:
      "If your damage is physical, spend first on Subject 8 → Subject 8 (Monster): it is the same S Overall carry, it already fits Raid, and the evolution adds Dismember plus 10% Physical damage. Take Metallic Alchemist → Alchemy Brothers (Truth) instead when your roster is magical or damage-over-time and can keep Alchemy Marks applied, because that evolution amplifies the marks and adds a 70% Slow rather than adding raw damage.",
    reasoning: [
      "Subject 8 holds S in the Overall view as a DPS unit with a High investment cost, so the evolution compounds a placement you were going to build anyway.",
      "Alchemy Brothers (Truth) only reaches its ceiling once marks are established; the recorded reason also notes a 50% Magical damage cap that mark setup has to justify.",
      "Of the 49 evolutions recorded for this snapshot, 12 are grouped as High Priority, 24 as Worth Evolving and 13 as Situational. This note is a first-spend shortlist, not a full upgrade order.",
    ],
    limits: [
      "The Subject 8 damage bonus only applies once enemies enter 50% of the unit's range, so long-range or repositioning-heavy stages get less from it.",
      "The snapshot's evidence cutoff is 2026-11-08 and the review pass ran on 2026-11-10. Later updates, weekly modifiers and banners are outside that review.",
    ],
    tierListHref: "/anime-expeditions/tier-list",
    tierListLabel: "Open the Anime Expeditions tier list",
  },
  {
    id: "wild-rift-jungle-contest-rate",
    game: "Wild Rift",
    gameVersion: "Patch 7.3e",
    versionStatus: "Latest Ranked balance change 7.3d",
    evidenceCapturedOn: "2026-11-07",
    reviewedOn: "2026-11-09",
    appliesTo:
      "Solo-queue junglers drafting inside the CN Master+ Ranked sample this page was built from.",
    headline: "Take the uncontested tank, not the ban magnet",
    recommendation:
      "Plan your jungle around Rammus or Amumu. Rammus holds S+ on a 56.2% win rate at a 4.4% pick rate, and Amumu holds S+ on 55.1% at a 2.7% pick rate with a 0.1% ban rate, so both are usually still on the board when you pick. Nocturne is S+ on the same sample but is banned in 66.3% of games, which makes it a bonus when it slips through rather than something to build a draft around.",
    reasoning: [
      "Win rate, pick rate and ban rate all come from one Master+ Ranked capture, so the three figures are directly comparable with each other.",
      "Contest rate is the figure players skip: a 56% win rate on a 4% pick rate is available in nearly every draft, while a 66% ban rate removes the champion before the pick phase resolves.",
    ],
    limits: [
      "The sample is Master+ Ranked solo queue in CN. Placements can differ at other ranks and in coordinated play.",
      "Win rate does not measure draft fit on its own; each placement on the tier list also records solo-queue reliability, blind-pick safety and team dependence.",
      "Captured 2026-11-07, after the 7.3d Ranked balance change. Later patches are outside this snapshot.",
    ],
    tierListHref: "/wild-rift/tier-list",
    tierListLabel: "Open the Wild Rift tier list by role",
  },
] as const;

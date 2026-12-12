# Genshin Impact Editorial Review & Maintenance Runbook

Operational runbook for maintaining the `/genshin-impact/tier-list` versioned editorial review, endgame decision guides, and frozen historical archives without paid APIs or scraper dependencies.

## Source-of-Truth Files

| File | Responsibility | Mutability |
| --- | --- | --- |
| `src/modules/genshin-tier-list/archived-snapshots/genshin-impact.json` | Frozen Version 7.1 snapshot (121 entities, original tiers/roles/assumptions) | **Immutable** — never overwrite historical 7.1 ratings |
| `src/modules/genshin-tier-list/archive-presentation.en.json` & `archive-evidence.json` | Reviewed English presentation and exact 130 historical evidence URLs for 7.1 | Frozen alongside 7.1 archive |
| `src/modules/genshin-tier-list/version-review-data.json` | Current version roster, `addedCharacters`, 129+ combat-entry evaluations (`Mechanics-based editorial` / `Provisional`), and review checkpoints | Updated per patch or verified kit change |
| `src/modules/genshin-tier-list/mechanics-source-checks.json` | Dated source-check ledger binding every graded entry to a verified mechanics reference, source version, and check scope | Updated whenever an assessment or reference changes |
| `src/modules/genshin-tier-list/decision-guide-data.json` | Dated Spiral Abyss, Imaginarium Theater, Stygian Onslaught, Phase wish, and role-comparison guidance with independent `reviewBy` checkpoints | Updated per mode/banner reset |
| `scripts/genshin-review-audit.ts` | Read-only structural, source-binding, roster-uniqueness, and freshness gate | Run on every Genshin update |

## Evidence & Rating Rules

- **Baseline assumptions**: 5★ at `C0 / No Signature Weapon`; 4★ at `C6 / Accessible 4★ Weapon`. Traveler forms are evaluated separately at C0 (do not assume free constellations in C0 baselines) and remain mutually exclusive forms of one character.
- **Qualitative five-dimension weighting**: Endgame Performance, Team Contribution, Flexibility, Replaceability, and Consistency. Cross-team enablers and multi-role supports occupy `S`; dedicated carries typically peak at `A+`.
- **Evidence statuses**:
  - `Mechanics-based editorial`: current-patch mechanics (including Witch's Homework / Hexerei and Witch's Revelation buffs) and 6.x–7.x cross-roster comparisons are verified against linked references.
  - `Provisional`: newly released units, units with unfixed official combat bugs, or older-guide units lacking fresh current-patch cross-roster comparison. Every provisional entry must explain its specific uncertainty in `limitations`.
  - `Unrated` (`Pending Evaluation`): default when an entity has no current-version assessment; historical archive tiers are **never** inherited.
- **Prohibited practices**: never copy competitor tier tables, fabricate clear rates/DPS numbers, credit announced future-patch bug fixes before release, or mark unreleased patches (e.g., Version 7.3 before official launch) as live.

## Routine Update Procedures

### 1. New Version & New Character Release (e.g., 7.2 → 7.3)

1. Confirm the patch has officially launched (do not publish live grades from teasers or pre-release notices).
2. Add newly released playable combat characters to `roster` and `addedCharacters` in `version-review-data.json` (exclude non-combat UGC avatars such as Wonderland Manekin).
3. Author initial entries as `Provisional` until live mechanics, bugs, and cross-roster comparisons stabilize; record official update/known-issues notices and mechanics guides in `mechanics-source-checks.json`.
4. Update `version`, `checkedAt`, and `reviewBy` (next expected patch transition date). Keep the 7.1 archive untouched.

### 2. Existing Character Kit Buffs or Known Issues

1. Check official patch notes and Known Issues notices for direct talent adjustments, Hexerei (`Witch's Homework`), or Revelation (`Witch's Revelation`) updates.
2. Update affected entries in `version-review-data.json`, bind the new source URL in `additionalUrls` (or `url`), and update the corresponding entry in `mechanics-source-checks.json`.
3. Never credit announced future-patch fixes in the current version's grade.

### 3. Independent Endgame & Wish Cycle Updates

Update only the affected section in `decision-guide-data.json` — each mode keeps its own `reviewBy` boundary and server-time caveat (`Asia UTC+8 / Europe UTC+1 / America UTC-5`):

- **Spiral Abyss**: resets on the 16th of each month (04:00 server time). Keep 8 distinct characters across halves and note non-default constellations/weapons on public player examples.
- **Imaginarium Theater**: resets on the 1st of each month (independent of mid-month game version rollovers). Update required elements, 6 opening characters, 4 special guests, and difficulty roster thresholds (`Hard 16+`, `Visionary 22+`, `Lunar 28+`); do not create a universal Theater tier list.
- **Stygian Onslaught**: ~42-day cycle closing `03:59` server time on the final day. Maintain 12 distinct characters across 3 bosses, separate-equipment constraints, conditional alternatives for constellation-gated setups, and explicit source attribution.
- **Event Wishes**: update Phase I / II featured units and `reviewBy` when banners rotate; keep advice conditional on existing roster gaps, owned constellations, weapons/artifacts, and team dependencies.

### 4. Expired / Stale & Regional Rollover Handling

`decisionTransitionStatus({ earliestEndUtc, latestEndUtc }, nowIso)` and `evaluateDecisionSchedule(...)` track exact regional server reset windows (`Asia UTC+8` earliest → `America UTC-5` latest):

- Before `earliestEndUtc`: renders `dated`.
- Between `earliestEndUtc` and `latestEndUtc`: renders `region-transition` (warning that the earliest region has already closed and players must check their regional timer).
- At or after `latestEndUtc`: renders `review-due` (`Expired / historical reference`).

Because each surface has its own window, a mid-month global patch maintenance (`2026-12-15T22:00:00Z`) transitions the 7.2 review board without falsely expiring the still-active December Imaginarium Theater season (`2026-12-31T20:00:00Z`–`2027-01-01T09:00:00Z`).

## Required Verification Gates

Run locally before opening or updating a PR:

```bash
bun scripts/genshin-review-audit.ts --require-coverage --require-mechanics-checks
bun scripts/genshin-review-audit.ts --require-full
bun run test:unit -- tests/unit/genshin-tier-list/
bun run format:check
bun run lint
bun run typecheck
bun run verify:seo
```

Note: `--require-full` intentionally exits non-zero whenever honest `Provisional` entries remain or `reviewDue` is `true`. Report its output transparently rather than weakening the gate or inflating evidence statuses.

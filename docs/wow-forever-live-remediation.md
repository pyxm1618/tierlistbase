# WoW Forever — Live Decision & Data Maintenance Runbook

Baseline: `dd0b799739b92e8eae1499b864723f287d15c040`. Live Phase 2 reviewed and updated: `2026-12-12`.
Inherits the approved `/wow-forever/tier-list` URL, primary/secondary keywords (`wow tier list`, `wow dps tier list`, `wow forever tier list`), frozen Level 30 Beta archive, role controls and V1.0 quality gates.

## Current live product scope & evaluation taxonomy

The page separates **Live Phase 2 (Level 1–60)** decisions from the **frozen Level 30 Beta archive** below:

- **Strict Comparability Rule (Full-Coverage Main Cohort vs Separate Partial Observations)**:
  - Only specializations meeting `>= 5` parses in **every** required location (`coverage === locations.length`) and `>= 20` total included parses enter the main comparable cohort, output index, tier bands and main sorting. Every comparable spec uses the exact same location set and equal location weights.
  - Partial-coverage specializations (`1 <= coverage < locations.length`) retain their real `sampleCount`, `coverage`, `coveredLocations` and `missingLocations`, stay `index: null` / `tier: "Pending"` / `evaluationType: "partial-observation"`, and are rendered in a separate section excluded from main rankings and cross-scope sorting to prevent location-mix rank reversals.
- **Log-Backed · Preliminary (DPS Output Tiers)**:
  - **Level 55–60 Core Dungeons · Standard** (`Lower Blackrock Spire`, `Scholomance`, `Stratholme - Living`, `Stratholme - Undead`, `Upper Blackrock Spire`): 14 full 5/5 coverage DPS specs in the main cohort + 6 partial-coverage observations displayed separately. Official new dungeons `Blackmaw Hold` (55–60) and `Shaper's Terrace` (58–60) are not yet listed in Forever Logs Phase 2 locations.
  - **Level 60 Raids (10/20/40-Player) · Standard & Boss-Only** (`The Barrow Deeps` 10p, `Hyjal Summit` 20p, `Onyxia's Lair` 40p, opened Dec 9): 15 full 3/3 coverage DPS specs in the main cohort + 5 partial-coverage observations displayed separately across both Standard (bosses + adds) and Boss-Only (live damage dealt directly to bosses, excluding adds—not a controlled single-target build or rotation benchmark).
  - Non-standard shield/hybrid DPS tags (`Paladin::Justicar`, `Warrior::Gladiator`) are explicitly listed in `excludedSpecs` so standard DPS benchmark medians remain clean.
  - Raw output bands (`S ≥ 120`, `A ≥ 105`, `B ≥ 90`, `C < 90`) measure relative damage output only and are paired with expandable group utility and patch caveats.
- **Descriptive Metric · Unrated + Mechanic Editorial (Tank & Healer)**:
  - **Dungeon Tank & Raid Tank** (`Druid::Guardian`, `Paladin::Protection`, `Warrior::Protection`): `avg_dtps` is displayed strictly as a descriptive intake metric (`Unrated`). Aggregate `/statistics` logs do not expose block uptime, pull size or main-tank vs off-tank assignments and cannot establish causal strength conclusions. Paired with mode-specific mechanic evaluations.
  - **Dungeon Healer & Raid Healer** (`Druid::Restoration`, `Paladin::Holy`, `Priest::Discipline`, `Priest::Holy`, `Shaman::Restoration`): `avg_hps` is displayed strictly as a descriptive aggregate metric (`Unrated`; Raid `Priest::Discipline` is shown separately as partial coverage). Aggregate `/statistics` logs cannot prove healing assignments, overhealing or full preventive mitigation value. Paired with conditional mechanic evaluations (noting Blessing of Salvation was removed before launch, Paladin baseline Blessings vs Holy-specific healing, and raid-wide Shaman totems vs group-scoped Mana Tide Totem).
- **Mechanic Editorial (Leveling, Races, 28-Spec Guide & PvP)**:
  - Original S/A/B solo-questing editorial tiers across all 9 classes (not timed speed or endgame ranks), plus Blizzard's 10-row Forever race/faction matrix (including Alliance Dwarf Shaman, Horde Undead Paladin, and Skyborne Heroic Pack eligibility).
  - 28 standard endgame spec mechanic comparisons (20 DPS, 3 Tank, 5 Healer) with group value and patch caveats.
  - 4 objective-oriented PvP decisions (`Unrated`, reflecting the December 1 survivability changes and December 10 Warsong Gulch honor hotfix; no cross-mode universal PvP tier).
- **Frozen Level 30 Beta Archive**:
  - Kept strictly isolated on its original database/cache path (`levelCap: 30`, `mode: dungeon`, `role: dps|tank|healer`) with no query-parameter bleed from live Level 60 controls.

## Verified Forever Logs API contract & terms

Verified against live OpenAPI 3.1.0 (`https://foreverlogs.gg/api/public/v1/openapi.json`), `/phases`, `/bosses`, `/statistics` and `https://foreverlogs.gg/faq`:

- Free self-serve keys include `stats:read` (30 req/min, 5,000 req/day). Visible attribution linking back to `https://foreverlogs.gg/` is required; bulk dataset redistribution is prohibited.
- Active phase: `Phase 2` (`WoW Forever`, `start_date: 2026-11-04T00:00:00.000Z`, `end_date: null`, `is_active: true`).
- In Phase 2, Forever Logs normalizes `difficulty` and `bracket` to `"all"` because each raid has a fixed size and single difficulty. Supported `damageMode` values: `standard`, `boss-only`, `trash`.
- **Strict week-filter binding**: When `weekNumber` is requested, `probeForeverLogs` and `buildWowLiveBoard` strictly verify `root.week_number` from the actual HTTP response and reject missing, `null`, or mismatched values rather than copying request parameters. Even when `week_number` matches, a provider week does not automatically equal an exact post-hotfix timestamp window; maintainers must still review hotfix dates against the week bounds.
- Warcraft Logs commercial terms require prior approval: external reader link only; no API dependency or scraping.

## Repeatable update workflow & private evidence retention

Trigger a refresh whenever Blizzard publishes a new Phase, class balance hotfix, raid/dungeon unlock, or when snapshots exceed the 7-day staleness guardrail (`isWowLiveBoardStale`).

1. **Discover active phase, locations and spec taxonomy** (read-only; never print or commit `FOREVER_LOGS_API_KEY`):

```bash
bun scripts/probe-wow-forever-live-data.ts
bun scripts/probe-wow-forever-live-data.ts --location "<exact active location>"
```

2. **Review scope definitions** in `src/modules/meta-board/wow/live-review-scopes.json`:
   - Update `phase`, `locations`, `eligibleSpecs`, `excludedSpecs`, `officialSourceUrl`, `scopeReason`, and optional `weekNumber` (`null` for `phase-aggregate`, or a verified positive integer for `phase-week` once post-hotfix week timing is manually confirmed).
   - Never guess provider values or reuse old grades without re-capturing.

3. **Capture and retain private receipts outside the repository** (`0700` dir, `0600` files, persistent location outside `/tmp` so independent audit recomputation remains reproducible). **Always use a unique UTC-timestamped batch directory** (never reuse a date-only or previously created directory):

```bash
BATCH_DIR="$HOME/.local/state/tierlistbase-audit/wow-live-receipts-$(date -u +%Y-%m-%dT%H%M%SZ)"
bun scripts/probe-wow-forever-live-data.ts \
  --manifest src/modules/meta-board/wow/live-review-scopes.json \
  --out-dir "$BATCH_DIR"
```

Overwrite protection & retry rules:
- `--out-dir` atomically claims a brand-new directory via non-recursive `mkdir(..., { recursive: false })` and creates an exclusive `.capture-in-progress.lock` (`O_EXCL` / `wx`) **before** issuing any API request, then writes `bundle.json` and `provenance.json` with `flag: "wx"` (`0600`).
- Existing complete batches, partial/interrupted batches, and concurrent invocations targeting the same `--out-dir` are immediately rejected without modifying any existing file.
- For same-day refreshes or retries after an interrupted capture, always generate a new unique `BATCH_DIR` (new UTC timestamp or suffix such as `-r2`) rather than overwriting or deleting an already-reviewed batch directory. Never delete the active release's private receipt directory before independent audit and merge complete.

4. **Dry-run build & review complete diff** against the checked-in snapshot registry:

```bash
bun scripts/build-wow-live-board.ts \
  --batch "$BATCH_DIR/bundle.json" \
  --compare src/modules/meta-board/wow/live-performance-snapshots.json
```

Review `boards` (`fullCoverageSpecs`, `partialSpecs`, `insufficientSpecs`), `diffs[].rowChanges` (`added`, `removed`, `updated` for tiers/indexes/samples/coverage), `diffs[].metadataChanges` (`phase`, `locations`, `locationKind`, `eligibleSpecs`, `excludedSpecs`, `filters`, `weekNumber`, `timeWindow`, `minCoverageRequired`, `scopeLabel`, `officialSourceUrl`), and `capturedAtChanged`.

5. **Write validated derived snapshots** (derived public summaries only; no raw logs or per-location median tables committed; production DB untouched):

```bash
bun scripts/build-wow-live-board.ts \
  --batch "$BATCH_DIR/bundle.json" \
  --compare src/modules/meta-board/wow/live-performance-snapshots.json \
  --write src/modules/meta-board/wow/live-performance-snapshots.json
```

6. **Update review dates & run verification gates**:
   - Update `WOW_LIVE_REVIEWED_AT` in `src/modules/meta-board/wow/live-decision-data.ts` and `lastModified` + `reviewFingerprint` in `src/config/routes.config.ts` when content changes.
   - Run `bun run format:check`, `bun run lint`, `bun run typecheck`, `bun run test:unit`, `bun run verify:seo`, `bun run build`, and Playwright browser/SEO/performance checks before submitting for independent review.

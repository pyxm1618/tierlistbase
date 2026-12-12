# WoW Forever — Live Decision & Data Maintenance Runbook

Baseline: `dd0b799739b92e8eae1499b864723f287d15c040`. Live Phase 2 reviewed and populated: `2026-12-12`.
Inherits the approved `/wow-forever/tier-list` URL, primary/secondary keywords (`wow tier list`, `wow dps tier list`, `wow forever tier list`), frozen Level 30 Beta archive, role controls and V1.0 quality gates.

## Current live product scope & evaluation taxonomy

The page separates **Live Phase 2 (Level 1–60)** decisions from the **frozen Level 30 Beta archive** below:

- **Log-Backed · Preliminary (DPS Output Tiers)**:
  - **Level 55–60 Core Dungeons · Standard** (`Lower Blackrock Spire`, `Scholomance`, `Stratholme - Living`, `Stratholme - Undead`, `Upper Blackrock Spire`): 18 rated standard DPS specs + 2 Pending (`Rogue::Subtlety`, `Warrior::Arms`), 6,626 included parses. Official new dungeons `Blackmaw Hold` (55–60) and `Shaper's Terrace` (58–60) are not yet listed in Forever Logs Phase 2 locations.
  - **Level 60 Raids (10/20/40-Player) · Standard & Boss-Only** (`The Barrow Deeps` 10p, `Hyjal Summit` 20p, `Onyxia's Lair` 40p, opened Dec 9): 17 rated standard DPS specs + 3 Pending (`Warlock::Demonology`, `Warlock::Destruction`, `Warrior::Arms`) across both Standard (1,821 parses) and Boss-Only (1,818 parses) views.
  - Non-standard shield/hybrid DPS tags (`Paladin::Justicar`, `Warrior::Gladiator`) are explicitly listed in `excludedSpecs` so standard DPS benchmark medians remain clean.
  - Raw output bands (`S ≥ 120`, `A ≥ 105`, `B ≥ 90`, `C < 90`) measure relative damage output only and are paired with expandable group utility and patch caveats.
- **Descriptive Metric · Unrated + Mechanic Editorial (Tank & Healer)**:
  - **Dungeon Tank & Raid Tank** (`Druid::Guardian`, `Paladin::Protection`, `Warrior::Protection`): `avg_dtps` is displayed strictly as a descriptive intake metric (`Unrated`)—never equated to tank strength (for example, main-tank boss uptime on Onyxia raises Protection Warrior DTPS). Paired with mode-specific mechanic evaluations covering survival, threat (including Dec 9–10 tuning), cooldowns, control and group utility.
  - **Dungeon Healer & Raid Healer** (`Druid::Restoration`, `Paladin::Holy`, `Priest::Discipline`, `Priest::Holy`, `Shaman::Restoration`): `avg_hps` is displayed strictly as a descriptive throughput metric (`Unrated`; Raid `Priest::Discipline` stays `Pending` due to 1/3 raid coverage / 5 parses). Paired with mode-specific mechanic evaluations covering effective healing, absorbs/mitigation, mana/dispels and group utility.
- **Mechanic Editorial (Leveling, Races, 28-Spec Guide & PvP)**:
  - Original S/A/B solo-questing editorial tiers across all 9 classes (not timed speed or endgame ranks), plus Blizzard's 10-row Forever race/faction matrix (including Alliance Dwarf Shaman, Horde Undead Paladin, and Skyborne Heroic Pack eligibility).
  - 28 standard endgame spec mechanic comparisons (20 DPS, 3 Tank, 5 Healer) with group value and patch caveats.
  - 4 objective-oriented PvP decisions (`Unrated`, incorporating Dec 10 survivability changes; no cross-mode universal PvP tier).
- **Frozen Level 30 Beta Archive**:
  - Kept strictly isolated on its original database/cache path (`levelCap: 30`, `mode: dungeon`, `role: dps|tank|healer`) with no query-parameter bleed from live Level 60 controls.

## Verified Forever Logs API contract & terms

Verified against live OpenAPI 3.1.0 (`https://foreverlogs.gg/api/public/v1/openapi.json`), `/phases`, `/bosses`, `/statistics` and `https://foreverlogs.gg/faq`:

- Free self-serve keys include `stats:read` (30 req/min, 5,000 req/day). Visible attribution linking back to `https://foreverlogs.gg/` is required; bulk dataset redistribution is prohibited.
- Active phase: `Phase 2` (`WoW Forever`, `start_date: 2026-11-04T00:00:00.000Z`, `end_date: null`, `is_active: true`).
- In Phase 2, Forever Logs normalizes `difficulty` and `bracket` to `"all"` because each raid has a fixed size and single difficulty. Supported `damageMode` values: `standard`, `boss-only`, `trash`. Optional `weekNumber` and `bossId` filters are supported.
- Warcraft Logs commercial terms require prior approval: external reader link only; no API dependency or scraping.

## Repeatable update workflow (patches, hotfixes, phases, new dungeons/raids)

Trigger a refresh whenever Blizzard publishes a new Phase, class balance hotfix, raid/dungeon unlock, or when snapshots exceed the 7-day staleness guardrail (`isWowLiveBoardStale`).

1. **Discover active phase, locations and spec taxonomy** (read-only; never print or commit `FOREVER_LOGS_API_KEY`):

```bash
bun scripts/probe-wow-forever-live-data.ts
bun scripts/probe-wow-forever-live-data.ts --location "<exact active location>"
```

2. **Review scope definitions** in `src/modules/meta-board/wow/live-review-scopes.json`:
   - Update `phase`, `locations` (for example, when `Blackmaw Hold`, `Shaper's Terrace` or new raids appear in `/phases`), `eligibleSpecs`, `excludedSpecs`, `officialSourceUrl`, `scopeReason`, and optional `weekNumber` (set `weekNumber` when isolating a single post-hotfix week once sufficient samples exist; otherwise keep `null` with explicit `phase-aggregate` disclosure).
   - Never guess provider values or reuse old grades without re-capturing.

3. **Capture private receipts** (redirect to a private temporary directory outside the repo; built-in caching and HTTP 429 backoff):

```bash
bun scripts/probe-wow-forever-live-data.ts \
  --manifest src/modules/meta-board/wow/live-review-scopes.json \
  > /private/tmp/wow-live-bundle.json
```

4. **Dry-run build & review diff** against the existing checked-in snapshot registry:

```bash
bun scripts/build-wow-live-board.ts \
  --batch /private/tmp/wow-live-bundle.json \
  --compare src/modules/meta-board/wow/live-performance-snapshots.json
```

Inspect every board's coverage (`minCoverageRequired`), sample counts (`>= 5/location`, `>= 20 total`), `Pending` entries, tier/index deltas (`diffs`), and editorial caveats (especially Tank/Healer mechanics and DPS utility notes in `live-decision-data.ts`).

5. **Write validated derived snapshots** (derived public summaries only; no raw logs or per-location median tables committed; production DB untouched):

```bash
bun scripts/build-wow-live-board.ts \
  --batch /private/tmp/wow-live-bundle.json \
  --compare src/modules/meta-board/wow/live-performance-snapshots.json \
  --write src/modules/meta-board/wow/live-performance-snapshots.json
```

6. **Update review dates & run verification gates**:
   - Update `WOW_LIVE_REVIEWED_AT` in `src/modules/meta-board/wow/live-decision-data.ts` and `lastModified` + `reviewFingerprint` in `src/config/routes.config.ts` when content changes.
   - Run `bun run format:check`, `bun run lint`, `bun run typecheck`, `bun run test:unit`, `bun run verify:seo`, `bun run build`, and Playwright browser/SEO/performance checks before submitting for independent review.

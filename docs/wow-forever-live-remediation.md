# WoW Forever — live product remediation (in progress)

Baseline: `dd0b799739b92e8eae1499b864723f287d15c040`. Reviewed 2026-12-12.
Inherit the approved URL, primary/secondary keywords, Beta archive, role controls and
NIKKE V1.0 demand/product/data/implementation/independent-audit/production sequence.

## Scope and evidence

- Class choice and solo/group leveling: original S/A/B editorial tiers for forgiving solo
  questing with ordinary equipment, plus conditional starting builds and race compatibility.
  Not a measured speed, dungeon or PvP tier list. Player evidence:
  https://www.reddit.com/r/wowforever/comments/1xvif6b/what_specs_have_you_found_strong_levelling/
  and https://www.reddit.com/r/wowforever/comments/1yif46f/some_notes_on_early_leveling_with_different/.
- Endgame DPS/tank/healer: retain role distinctions; separate dungeon and raid contexts.
  Level 60 scope and three raid sizes are official. See source references in live-decision-data.
- Healing demand: https://www.reddit.com/r/wowforever/comments/1yhp0mk/months_of_feedback_that_healing_balance_sucks/
  and https://www.reddit.com/r/wowforever/comments/1ye1n8y/will_all_healer_classes_be_wanted_in_raid_groups/.
- PvP remains unrated pending mode-specific evidence; do not use a universal grade.
- No new keyword selection, paid API, copied competitor grades, or new unrelated page.
  Historical search volumes have not been recovered from the earlier conversation
  or project records; no fabricated volume or new Semrush API requests.
- December 10 official hotfix changes raid difficulty and Hunter traps. December 11
  client-file comparison (MaxDPS) reports low-rank spell changes, not a certified
  official note or max-rank change. Existing Beta data is not current.
- Race eligibility is based on Blizzard's published Forever matrix (ten faction/race rows).
  Class guidance is conditional editorial advice, not logged rankings.

## Live source gate

Forever Logs documents a free authenticated API and attribution requirement:
https://foreverlogs.gg/docs/api. No bulk redistribution. Forever Logs explicitly permits aggregate data for tier lists with attribution:
https://foreverlogs.gg/faq. Warcraft Logs requires prior approval for commercial
applications (including ads):
https://www.archon.gg/wow-forever/articles/help/rpg-logs-api-terms-of-service.
Do not make Warcraft Logs an implementation or launch dependency; external reader
link only, no scraping or reuse of its data without the required approval. The current chat
does not have the previously configured server-side Forever Logs credential.

Read-only diagnostic, using the existing securely configured environment:

```bash
bun scripts/probe-wow-forever-live-data.ts
bun scripts/probe-wow-forever-live-data.ts --location "<exact active location>"
```

The first discovers the provider phase and location names; the second checks three
existing statistics contract variants and returns aggregate medians and sample counts
for one exact location. Keep diagnostic results private until usage and scope are reviewed. No ranks, raw log
redistribution, database writes, secret output or publication switch. Validate
actual API responses and role taxonomy before extending this to a production source.
Provider phase alone does not establish level cap, patch window or eligible roles.

## Remaining implementation and acceptance

- Collect verified live level-60 data, spec/role taxonomy, coverage, source terms and
  hotfix time segmentation; add independently derived dungeon/raid score methods.
  DTPS and HPS are descriptive metrics rather than complete tank/healer ratings.
- Add reviewed spec-level rankings and decision detail when supported; keep
  preliminary and pending states distinct. Leveling grades are editorial only;
  spec-level comparative speed and PvP remain without adequate evidence.
- Mechanism-based role guidance covers 20 standard damage builds, three standard tank
  builds and five healer builds; these are not a certified provider taxonomy or ranks.
  PvP adds four objective-based decisions without cross-mode grades.
- Establish repeatable snapshot generation with official changes as review triggers;
  never route live data into the frozen Beta archive.
- Complete exact-head CI, independent product/data/code Audit 2 and owner merge,
  then Main/production verification. This in-progress change is not MERGE SAFE.

## Reviewed snapshot production

A local, offline builder now accepts a reviewed scope plus one real diagnostic
receipt per selected location. It rejects mismatched phase, query, time, mode,
unreviewed role taxonomy, repeated observations and incomplete receipt sets.
Review each eligible and explicitly excluded spec; never infer the taxonomy
from the metric alone. A raid location must be a verified encounter, not a
whole raid aggregate. The current provider contract may not expose these
encounters, exact raid bracket/difficulty, or the required cap-specific scope. In that case leave that board
empty rather than guessing.

```bash
bun scripts/probe-wow-forever-live-data.ts --review /private/review.json > /private/review-and-probes.json
bun scripts/build-wow-live-board.ts /private/review-and-probes.json > /tmp/wow-board.json
```

Input: an object with `review` and `probes`. Review fields:
`mode` dungeon/raid; `role` dps/tank/healer; exact `phase` number/name;
`levelCap` 60; `checkedAt` UTC ISO; `officialSourceUrl`; `scopeReason`;
`filters` with exact provider-supported `difficulty`, `bracket`, `damageMode`;
`locationKind` dungeon/raid-encounter; exact `locations` (at least two);
`eligibleSpecs` and `excludedSpecs` in Class::Spec form;
`sourceTermsReviewed` and `scopeVerified` true only after actual review.
Use the review-only JSON with the `--review` command to collect the reviewed
locations sequentially. It emits a private review-and-probes receipt, which can
be reused offline. The diagnostic default remains all/all/standard for discovery;
raid publication requires a specific reviewed bracket and difficulty, and the
actual response must echo the requested filters. Do not guess provider values.
Keep complete diagnostic outputs private. No raw log or per-location median table is committed.

Compare the same full-coverage cohort with an equal weight per location.
Minimum five parses per location and twenty total; these are conservative
product thresholds, not a claim of statistical significance. DPS bands are
relative output, not overall PvE strength. HPS and DTPS are descriptive only.
The builder labels phase-wide aggregates explicitly; it does not claim that
retrieval time is a post-hotfix combat window. If phase-wide data mixes patches,
review whether it is useful or withhold the board. No invented time filters.

After content review, place each accepted derived board in the JSON array at
`src/modules/meta-board/wow/live-performance-snapshots.json`, one per mode/role/filter scope,
then run targeted tests and exact-head CI. The checked-in array is deliberately
empty until genuine data is accepted. The page already renders each available
board and explicit Pending states, with snapshots older than seven days labeled
historical (a product guardrail, not a guarantee of freshness). All changed patch or scope contexts require
a new review and regenerated snapshot, not copying previous grades.

WoWSims Forever (https://github.com/wowsims/forever) is MIT-licensed, with a
requested visible link for reuse. It is an optional future simulation method,
not an implemented dependency or a source of measured combat observations.

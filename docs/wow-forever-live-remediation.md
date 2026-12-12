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
- Mechanism-based role guidance covers three standard tank builds and five healer
  builds, without claiming a complete provider taxonomy or raid/Dungeon grade.
- Establish repeatable snapshot generation with official changes as review triggers;
  never route live data into the frozen Beta archive.
- Complete exact-head CI, independent product/data/code Audit 2 and owner merge,
  then Main/production verification. This in-progress change is not MERGE SAFE.

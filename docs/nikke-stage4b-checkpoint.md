# NIKKE Stage 4B — implementation checkpoint

Base: 47e55d3a778fa70c46b23faf82ac5283794fda99. Stage 4A #183 is inherited. This draft is deliberately not release-approved.

## Data / provenance
- The 203-row October archive and original CSV are unchanged. Restore 159 raw E/F grades in the runtime projection instead of rewriting their source or calling them independent December grades.
- Six additions are linked to the December 3 winter / December 10 release and the earlier anniversary notices. 209 is the cross-supported working catalog, not a certified complete official export. New portraits are explicitly missing.
- Source links, acquisition restrictions and conditional mechanics live beside the new catalog records; factual cross-checks include the MIT-licensed nikke-utils revision `71cdf67cdfc30d98e0f18be6f3d5c34e0642216d` (207 records, Sky incomplete). Marciana remains Supporter because current character pages agree on that field despite the SDK's conflicting Defender value.
- Archived grades are not independently approved for the current content update; 203 historical grades and six unrated entities per mode, zero new definite grades. Thirteen directly traceable conditional observations are separated from grades. The prior study found 20 supported positions in 19 states, but its evidence has not all been transferred into the release dataset. No third-party ranking is imported.
- 21 recorded Favorite Item characters: archive did not specify state; no Phase 3 grade or blanket High priority is authorized. Their exact phases remain unresolved. All archive skill and build values are historical.
- Four dated winter recruitment entries automatically transition at their exclusive closing timestamps. Opening after maintenance is an announced estimate, not live availability. No forced pull/skip grade.
- Seven historical teams remain selectable, with original guidance about rotation, manufacturer restrictions and duplicate units. They are not verified current optimal lineups. Adds separate observed Boss training-range and PvP match examples, plus a conditional N102-for-Liter fallback and Viper/Privaty Favorite Item guidance. Full substitutions and five-team allocation are incomplete.

## Maintenance and validation
- `stage4b-data.ts`: observed date, source links, additions, conditional observations, schedule, lineup guidance.
- Update against a pinned SDK revision and official announcement; review changed/unknown fields before adjusting data, do not execute upstream JavaScript or treat its role labels as evidence of strength.
- Unit tests assert the preserved archive, original tier values, unique catalog, roster references, evidence separation and expiry boundaries. Browser test adds catalog and cooldown interaction.
- Automatic upstream reconciliation is now implemented as a read-only command: `bun scripts/nikke-catalog-audit.ts` (or pass a downloaded source file). The checked-in report `docs/nikke-stage4b-catalog-audit.json` records the exact 207-row SDK comparison against 209 catalog entries. A matching field is corroboration, not official certification; source-only, catalog-only and field differences require editorial review.
- Fully automated official announcement detection, field-level evidence beyond this SDK comparison, versioned independent evaluation, full seven-team revalidation, resource priorities, legal review of historical content, current roster exhaustiveness and separate Favorite Item state ratings remain open. No new project, deploy, cooperation request or other-game changes authorized.

## Source acknowledgment
The source of some factual catalog/mechanic cross-checks is nikke-utils, MIT License, Copyright (c) 2025 Jérémie M. Full license: https://github.com/Sancti0n/nikke-utils/blob/71cdf67cdfc30d98e0f18be6f3d5c34e0642216d/LICENSE . Only limited character facts are used, no code or original ranking copied.

## Release boundary
This checkpoint is partial engineering/data remediation, not a completed Phase 4B or Audit 2 candidate. Do not merge until the remaining real product/evidence gaps, formatting, CI, browser and independent audit have been addressed.

# NIKKE Stage 4B — implementation and review boundary

Base: 47e55d3a778fa70c46b23faf82ac5283794fda99. Stage 4A #183 is inherited. PR #185 is not authorized for merge without final CI and independent Audit 2.

## Data and evidence

- The original 203-row October JSON and CSV remain unchanged. Archive projection preserves raw E/F values (159 entries). Archive grades are not winter grades.
- The December 12 cross-supported working catalog includes 209 characters, including six additions. It is not a certified official export. Missing portraits are explicitly labeled letter placeholders, not invented artwork.
- Original, dated editorial profiles cover the 209 base states plus Base and Phase 1/2/3 distinctions for the 21 recorded Favorite Item characters (272 distinct character/build states, 816 mode judgments). Each record identifies its skill-page source, mode rationale, condition, build budget, priority and skill order. Provisional grades are retained for the two new winter units Bready: Santa Stollen and Quiry: Blind Rudolph in all three modes; they are excluded from recommended Quick Picks. No rank is imported from a competitor. These are editorial judgments, not measured roster-wide rankings.
- Battle-supported labels refer to actual conditional clear/team records or published controlled configuration comparisons, not proof of each character's isolated rank. Source pages, observed teams and conditions are linked. The rest are mechanic-based editorial evaluations. Skill levels are suggested spending budgets/targets, not proven breakpoints, and actual account needs take precedence.
- Direct skill-page cooldown corrections: Rem, iDoll Ocean, Product 23 and Soldier FA use 20s. The archived file remains untouched. Other conditional effects are explained rather than represented as guaranteed nominal cooldowns.
- The MIT-licensed SDK revision below contains 207 records; catalog-only records, incomplete fields and mismatches require human review. Marciana remains Supporter based on direct skill-page evidence, not the SDK's Defender value.

## Player decisions

- Mode-specific current editorial grade sorting, build-phase selection, evidence/role/weapon/element/rarity/manufacturer and nominal cooldown filters, Quick Picks, detailed source/condition links and an independent Archive view.
- Three campaign plans, five non-overlapping Solo Raid allocation examples, three non-overlapping Arena allocations, seven retained historical lineups and conditional replacement notes. These are not tested optimal multi-team results; boss/element, Burst order, ownership, stage re-entry and placement can invalidate a plan.
- Four 20-slot wishlist plans, tutorial-candidate boundary, level-160 and resource guidance. Confirm actual in-game availability before rolling. Four announced winter recruit windows transition at their exclusive UTC+9 closing timestamps. New-unit recommendations remain conditional and provisional; rerun advice depends on team fit.

## Maintenance and verification

- Run `bun scripts/nikke-catalog-audit.ts --revision 71cdf67cdfc30d98e0f18be6f3d5c34e0642216d` for a reproducible comparison. Alternatively omit the revision to resolve upstream main, or pass a downloaded source file. SDK retrieval does not execute upstream JavaScript. Any source difference requires editorial review before publication.
- Run `bun scripts/nikke-editorial-audit.ts` for coverage and evidence counts. Run NIKKE unit tests, targeted browser interactions, full formal CI and independent Audit 2 before publishing a changed review.
- Review direct skill pages and announcements for additions or balance changes; update the dated source records and associated profiles only after checking the actual effects. Update the metadata date and review fingerprint with a new review. Do not infer ranks from popularity or a factual catalog match.
- No claim of comprehensive measured performance, certified official roster completeness, guaranteed team results or universal upgrade priority. New patches, recruitment pool changes and account-specific behavior need further review. No external cooperation, paid data, third-party rank-table copy, deployment, or other-game modification is required or performed.

## Source acknowledgment

Some factual catalog/mechanic cross-checks use nikke-utils, MIT License, Copyright (c) 2025 Jérémie M. Full license: https://github.com/Sancti0n/nikke-utils/blob/71cdf67cdfc30d98e0f18be6f3d5c34e0642216d/LICENSE . Limited factual fields only; no upstream code or original rankings copied.

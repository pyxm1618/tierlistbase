import type { RecentRatingChangeItem } from "../db/queries";
import { WOW_DUNGEONS, type WowSpec } from "./model";
import styles from "./wow-tier-list.module.css";
export function WowInsights({
  specs,
  changes,
}: {
  specs: WowSpec[];
  changes: RecentRatingChangeItem[];
}) {
  const ranked = specs.filter((s) => s.score !== null);
  const top = ranked[0];
  const largest = [...specs]
    .filter((s) => s.parses !== null && s.parses > 0)
    .sort((a, b) => b.parses! - a.parses!)[0];
  const coverage = [...specs]
    .filter((s) => s.coverage !== null && s.coverage > 0)
    .sort((a, b) => b.coverage! - a.coverage!)[0];
  const pending = specs.filter((s) => s.tier === "Pending");
  const bands = ["S", "A", "B", "C"];
  const movers = changes
    .filter((c) => bands.includes(c.previousTier) && bands.includes(c.newTier))
    .sort(
      (a, b) =>
        Math.abs(bands.indexOf(b.previousTier) - bands.indexOf(b.newTier)) -
        Math.abs(bands.indexOf(a.previousTier) - bands.indexOf(a.newTier)),
    );
  const mover = movers[0];
  const insights = [
    [
      "Top Performance",
      top?.name ?? "Not enough data",
      top ? `Score: ${top.score!.toFixed(1)}` : "No ranked performance yet",
    ],
    [
      "Largest Sample",
      largest?.name ?? "No recorded data",
      largest ? `${largest.parses!.toLocaleString("en-US")} included parses` : "N/A",
    ],
    [
      "Widest Coverage",
      coverage?.name ?? "No recorded data",
      coverage ? `${coverage.coverage} / ${WOW_DUNGEONS.length} dungeons` : "N/A",
    ],
    [
      "Biggest Mover",
      mover?.entityName ?? "No recorded movement yet",
      mover ? `${mover.previousTier} → ${mover.newTier}` : "Comparable tier movement unavailable",
    ],
    [
      "Needs More Data",
      `${pending.length} pending specs`,
      pending.length ? pending.map((s) => s.name).join(", ") : "No pending specs recorded",
    ],
  ];
  return (
    <section className={styles.section} aria-labelledby="wow-insights-heading">
      <h2 id="wow-insights-heading">
        Quick Insights <span>· Archived Level 30 Beta Snapshot</span>
      </h2>
      <p>
        These WoW Tier List insights summarize the archived Beta ranking snapshot without changing
        the underlying scores, samples or evidence.
      </p>
      <div className={styles.insights}>
        {insights.map(([label, name, detail]) => (
          <article key={label}>
            <h3>{label}</h3>
            <strong>{name}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function WowChanges({ changes }: { changes: RecentRatingChangeItem[] }) {
  return (
    <section className={styles.section} aria-labelledby="wow-changes-heading">
      <h2 id="wow-changes-heading">
        What Changed <span>· Beta snapshot movement</span>
      </h2>
      {changes.length === 0 ? (
        <p>No recorded tier changes yet.</p>
      ) : (
        <ol className={styles.changes}>
          {changes.map((change) => (
            <li key={change.id}>
              <strong>{change.entityName}</strong>
              <span>
                {change.previousTier} → {change.newTier}
              </span>
              <time dateTime={new Date(change.changedAt).toISOString()}>
                {new Date(change.changedAt).toISOString().slice(0, 10)}
              </time>
            </li>
          ))}
        </ol>
      )}
      <p className={styles.contextNote}>
        For this archived WoW Forever Tier List, only movement recorded within the selected Beta
        context and version is shown. A missing record does not establish Stable. The WoW Tier List
        does not infer launch-era buffs or nerfs from this Beta record.
      </p>
    </section>
  );
}
export function WowSources({ specs }: { specs: WowSpec[] }) {
  const sources = [
    ...new Map(
      specs
        .flatMap((s) => s.item.sources.filter((source) => source.versionMatch))
        .map((s) => [s.sourceId, s]),
    ).values(),
  ];
  return (
    <section className={styles.section} aria-labelledby="wow-sources-heading">
      <h2 id="wow-sources-heading">Sources &amp; Evidence</h2>
      <p>
        Evidence for this archived WoW Tier List links the recorded Beta performance data to Forever
        Logs and the historical Beta context to Blizzard.
      </p>
      <div className={styles.sourceGrid}>
        <article>
          <a href="https://foreverlogs.gg/" target="_blank" rel="noopener noreferrer">
            Forever Logs ↗
          </a>
          <strong>Primary Performance Data</strong>
          <p>
            {sources.filter((s) => s.sourceType === "data").length} linked performance data
            source(s). This WoW Tier List preserves aggregate dungeon performance visibly attributed
            to Forever Logs.
          </p>
        </article>
        <article>
          <a
            href="https://us.forums.blizzard.com/en/wow/t/wow-forever-beta-development-notes-%E2%80%93-updated-october-8/2360696"
            target="_blank"
            rel="noopener noreferrer"
          >
            Blizzard ↗
          </a>
          <strong>Official Beta Snapshot Context</strong>
          <p>
            The WoW Tier List uses the official Beta level cap and dungeon availability for this
            archived snapshot. This is not a live post-launch performance source.
          </p>
        </article>
        {["Wowhead", "Mobalytics"].map((name) => (
          <article key={name}>
            <h3>{name}</h3>
            <strong>Editorial Cross-check</strong>
            <p>
              No reviewed cross-check linked to this context and version. Not used in the data
              ranking.
            </p>
          </article>
        ))}
      </div>
      {sources.length > 0 && (
        <details className={styles.sourceRecords}>
          <summary>Recorded evidence and check dates ({sources.length})</summary>
          {sources.map((source) => (
            <p key={source.sourceId}>
              <a href={source.sourceUrl} target="_blank" rel="noopener noreferrer">
                {source.sourceName}
              </a>{" "}
              · checked {new Date(source.checkedAt).toISOString().slice(0, 10)} ·{" "}
              {source.sourceFreshness}
            </p>
          ))}
        </details>
      )}
    </section>
  );
}
export function WowMethodology() {
  const faqs = [
    [
      "How do you calculate the score?",
      "Within each dungeon, 100 is the median eligible spec benchmark. Higher median DPS/HPS is better; Tank uses inverse median DTPS. Scores across dungeons are weighted by included parses.",
    ],
    [
      "What are the data requirements?",
      "At least 5 parses per dungeon, at least 2 selected near-cap dungeons, and at least 20 included parses. Insufficient evidence remains Pending.",
    ],
    [
      "What are the Tier Bands?",
      "S ≥ 120 · A ≥ 105 · B ≥ 90 · C < 90. Pending means evidence is insufficient, not poor performance.",
    ],
    [
      "Does Level 30 mean only Level 30 players?",
      "No. Level 30 was the Beta level-cap context for this archived snapshot. Forever Logs aggregate statistics did not expose a player-level filter. This board preserves the selected near-cap dungeons from that Beta dataset.",
    ],
    [
      "What does the snapshot status mean?",
      "The Beta snapshot status describes evidence freshness against the stored Level 30 Beta publication policy at capture time. Current Phase 2 Level 60 boards, leveling tiers, race availability and PvP decisions are published separately in the Live WoW Forever section above, while this Level 30 board stays frozen as a historical archive.",
    ],
    [
      "Which dungeons are included?",
      WOW_DUNGEONS.join(" · ") +
        ". Coverage counts only included observations that meet the minimum sample requirement.",
    ],
  ];
  return (
    <section className={styles.methodology} aria-labelledby="wow-methodology-heading">
      <h2 id="wow-methodology-heading">Methodology &amp; FAQ</h2>
      <p>
        This WoW Tier List methodology preserves the existing score, sample and tier-band rules for
        the archived Dungeon snapshot. The WoW Forever Tier List keeps Pending when Beta evidence
        was insufficient.
      </p>
      <div>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

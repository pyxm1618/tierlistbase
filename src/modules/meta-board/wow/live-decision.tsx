import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  WOW_CLASS_DECISIONS,
  WOW_LIVE_DUNGEON_EXAMPLES,
  WOW_LIVE_PERFORMANCE_STATUS,
  WOW_LIVE_RAIDS,
  WOW_LIVE_REVIEWED_AT,
  WOW_LIVE_SOURCES,
  wowEligibleRaces,
} from "./live-decision-data";
import styles from "./wow-tier-list.module.css";

export function WowLiveDecisionGuide() {
  return (
    <section className={styles.methodology} aria-labelledby="wow-live-guide-heading">
      <h2 id="wow-live-guide-heading">Live Game: Class &amp; Leveling Decisions</h2>
      <p>
        Reviewed <time dateTime={WOW_LIVE_REVIEWED_AT}>{WOW_LIVE_REVIEWED_AT}</time> · Level 1–60.
        Use the conditional editorial advice below to choose a character or leveling approach.
        These are not measured performance rankings. The Level 30 Beta board below remains a
        historical archive.
      </p>
      <p>
        <a href={WOW_LIVE_SOURCES.launch}>Official launch context</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.classes}>Race and class availability</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.hotfixes}>Latest reviewed hotfix notes</a>
      </p>
      <div>
        {WOW_CLASSES.map((wowClass) => {
          const decision = WOW_CLASS_DECISIONS[wowClass];
          return (
            <details key={wowClass}>
              <summary>
                {wowClass} · {decision.leveling}
              </summary>
              <p>
                <strong>Solo:</strong> {decision.solo}
              </p>
              <p>
                <strong>Group:</strong> {decision.group}
              </p>
              <p>
                <strong>Trade-off / patch:</strong> {decision.caveat}
              </p>
              <p>
                <strong>Alliance:</strong> {wowEligibleRaces(wowClass, "Alliance").join(", ")}
                {" · "}
                <strong>Horde:</strong> {wowEligibleRaces(wowClass, "Horde").join(", ")}
              </p>
              <p>
                Evidence:{" "}
                {decision.sources.map((source, index) => (
                  <span key={source}>
                    {index > 0 && " · "}
                    <a href={WOW_LIVE_SOURCES[source]}>{source}</a>
                  </span>
                ))}
              </p>
            </details>
          );
        })}
      </div>
      <h3>Preparing for endgame</h3>
      <p>
        Near-cap dungeon examples: {WOW_LIVE_DUNGEON_EXAMPLES.join(", ")}.{" "}
        <a href={WOW_LIVE_SOURCES.dungeons}>Dungeon overview</a>.
      </p>
      <p>
        Level 60 raids opened December 9:{" "}
        {WOW_LIVE_RAIDS.map((raid) => `${raid.name} (${raid.players} players)`).join(", ")}.{" "}
        <a href={WOW_LIVE_SOURCES.raids}>Raid overview and attunement</a>.
      </p>
      <div>
        {WOW_LIVE_PERFORMANCE_STATUS.map((entry) => (
          <details key={entry.mode}>
            <summary>
              {entry.mode} · {entry.status}
            </summary>
            <p>{entry.reason}</p>
          </details>
        ))}
      </div>
      <p>
        For live combat records, consult <a href={WOW_LIVE_SOURCES.foreverLogs}>Forever Logs</a>{" "}
        or <a href={WOW_LIVE_SOURCES.warcraftLogs}>Warcraft Logs</a>. No live performance grade
        has been imported or computed here. The archival scores below are not substitutes.
      </p>
    </section>
  );
}

import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  WOW_CLASS_DECISIONS,
  WOW_LEVELING_DEFINITIONS,
  WOW_LEVELING_EVALUATIONS,
  WOW_LEVELING_TIERS,
  WOW_LIVE_DUNGEON_EXAMPLES,
  WOW_LIVE_PERFORMANCE_STATUS,
  WOW_LIVE_RAIDS,
  WOW_LIVE_REVIEWED_AT,
  WOW_LIVE_SOURCES,
  wowEligibleRaces,
} from "./live-decision-data";
import styles from "./wow-tier-list.module.css";

function EvidenceLinks({ sources }: { sources: readonly (keyof typeof WOW_LIVE_SOURCES)[] }) {
  return (
    <p>
      Evidence:{" "}
      {sources.map((source, index) => (
        <span key={source}>
          {index > 0 && " · "}
          <a href={WOW_LIVE_SOURCES[source]}>{source}</a>
        </span>
      ))}
    </p>
  );
}

export function WowLiveDecisionGuide() {
  return (
    <section className={styles.methodology} aria-labelledby="wow-live-guide-heading">
      <h2 id="wow-live-guide-heading">Live Game: Class &amp; Leveling Decisions</h2>
      <p>
        Reviewed <time dateTime={WOW_LIVE_REVIEWED_AT}>{WOW_LIVE_REVIEWED_AT}</time> · Level 1–60.
      </p>
      <p>Editorial tiers for forgiving solo questing with ordinary gear, not measured speed.</p>
      <p>Not a dungeon, raid or PvP tier list. The Level 30 Beta board below remains archived.</p>
      <p>
        <a href={WOW_LIVE_SOURCES.launch}>Official launch context</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.classes}>Race and class availability</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.hotfixes}>December 10 official hotfixes</a>
      </p>
      <p>
        Skyborne requires a Heroic Pack or higher upgrade.{" "}
        <a href={WOW_LIVE_SOURCES.raceAccess}>Access requirements</a>.
      </p>
      {WOW_LEVELING_TIERS.map((tier) => (
        <section key={tier} aria-label={`Leveling tier ${tier}`}>
          <h3>{tier} tier</h3>
          <p>{WOW_LEVELING_DEFINITIONS[tier]}</p>
          <div className={styles.liveClassGrid}>
            {WOW_CLASSES.filter((wowClass) => WOW_LEVELING_EVALUATIONS[wowClass].tier === tier).map(
              (wowClass) => {
                const grade = WOW_LEVELING_EVALUATIONS[wowClass];
                const decision = WOW_CLASS_DECISIONS[wowClass];
                return (
                  <details key={wowClass}>
                    <summary>{`${wowClass} · ${grade.build}`}</summary>
                    <p>{grade.reason}</p>
                    <p>{grade.condition}</p>
                    <p>{decision.leveling}</p>
                    <p>
                      <strong>Solo:</strong> {decision.solo}
                    </p>
                    <p>
                      <strong>Group:</strong> {decision.group}
                    </p>
                    <p>
                      <strong>Patch context:</strong> {decision.caveat}
                    </p>
                    <p>
                      <strong>Alliance:</strong> {wowEligibleRaces(wowClass, "Alliance").join(", ")}
                    </p>
                    <p>
                      <strong>Horde:</strong> {wowEligibleRaces(wowClass, "Horde").join(", ")}
                    </p>
                    <EvidenceLinks sources={[...new Set([...grade.sources, ...decision.sources])]} />
                  </details>
                );
              },
            )}
          </div>
        </section>
      ))}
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
            <summary>{`${entry.mode} · ${entry.status}`}</summary>
            <p>{entry.reason}</p>
          </details>
        ))}
      </div>
      <p>
        <a href={WOW_LIVE_SOURCES.foreverLogs}>Forever Logs</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.warcraftLogs}>Warcraft Logs</a>
      </p>
      <p>Live endgame grades remain pending. Archival scores are not substitutes.</p>
    </section>
  );
}

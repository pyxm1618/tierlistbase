import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  type WowClass,
  WOW_CLASS_DECISIONS,
  WOW_ENDGAME_ROLE_DECISIONS,
  WOW_LEVELING_DEFINITIONS,
  WOW_LEVELING_EVALUATIONS,
  WOW_LEVELING_TIERS,
  WOW_LIVE_DUNGEON_EXAMPLES,
  WOW_LIVE_RAIDS,
  WOW_LIVE_REVIEWED_AT,
  WOW_LIVE_SOURCES,
  WOW_PVP_DECISIONS,
  wowEligibleRaces,
} from "./live-decision-data";
import styles from "./wow-tier-list.module.css";
import { WowLivePerformanceView } from "./live-performance-view";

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

function LevelingCard({ wowClass }: { wowClass: WowClass }) {
  const grade = WOW_LEVELING_EVALUATIONS[wowClass];
  const decision = WOW_CLASS_DECISIONS[wowClass];
  const sources = [...new Set([...grade.sources, ...decision.sources])];
  const alliance = wowEligibleRaces(wowClass, "Alliance").join(", ");
  const horde = wowEligibleRaces(wowClass, "Horde").join(", ");
  return (
    <details>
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
        <strong>Alliance:</strong> {alliance}
      </p>
      <p>
        <strong>Horde:</strong> {horde}
      </p>
      <EvidenceLinks sources={sources} />
    </details>
  );
}

function EndgameRoleGuide() {
  return (
    <>
      <h3>Choosing an endgame specialization</h3>
      <p>Mechanic-based comparisons, not ranked performance or a complete provider taxonomy.</p>
      {(["DPS", "Tank", "Healer"] as const).map((role) => {
        const decisions = WOW_ENDGAME_ROLE_DECISIONS.filter((entry) => entry.role === role);
        return (
          <section key={role} aria-label={`${role} decisions`}>
            <h4>{role}</h4>
            <div className={styles.liveClassGrid}>
              {decisions.map((entry) => (
                <details key={entry.spec}>
                  <summary>{entry.spec}</summary>
                  <p>
                    <strong>Dungeon:</strong> {entry.dungeon}
                  </p>
                  <p>
                    <strong>Raid:</strong> {entry.raid}
                  </p>
                  <p>{entry.limit}</p>
                  <EvidenceLinks sources={entry.sources} />
                </details>
              ))}
            </div>
          </section>
        );
      })}
      <p>Experimental tank builds require separate role and encounter evidence.</p>
    </>
  );
}

export function WowLiveDecisionGuide() {
  const raidSummary = WOW_LIVE_RAIDS.map((raid) => `${raid.name} (${raid.players} players)`).join(
    ", ",
  );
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
      {WOW_LEVELING_TIERS.map((tier) => {
        const classes = WOW_CLASSES.filter(
          (wowClass) => WOW_LEVELING_EVALUATIONS[wowClass].tier === tier,
        );
        return (
          <section key={tier} aria-label={`Leveling tier ${tier}`}>
            <h3>{tier} tier</h3>
            <p>{WOW_LEVELING_DEFINITIONS[tier]}</p>
            <div className={styles.liveClassGrid}>
              {classes.map((wowClass) => (
                <LevelingCard key={wowClass} wowClass={wowClass} />
              ))}
            </div>
          </section>
        );
      })}
      <EndgameRoleGuide />
      <WowLivePerformanceView />
      <h3>Preparing for endgame</h3>
      <p>
        Near-cap dungeon examples: {WOW_LIVE_DUNGEON_EXAMPLES.join(", ")}.{" "}
        <a href={WOW_LIVE_SOURCES.dungeons}>Dungeon overview</a>.
      </p>
      <p>
        Level 60 raids opened December 9: {raidSummary}.{" "}
        <a href={WOW_LIVE_SOURCES.raids}>Raid overview and attunement</a>.
      </p>
      <h3>PvP objectives · Unrated</h3>
      <p>
        The December survivability changes increased health and recovery. Choose for the
        battleground objective and team, not one universal class grade.
      </p>
      <p>
        <a href={WOW_LIVE_SOURCES.pvpPatch}>Official balance changes</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.pvpGuides}>Class mechanics reference</a>
      </p>
      <div className={styles.liveClassGrid}>
        {WOW_PVP_DECISIONS.map((entry) => (
          <details key={entry.objective}>
            <summary>{entry.objective}</summary>
            <p>{entry.choice}</p>
            <p>{entry.condition}</p>
          </details>
        ))}
      </div>
      <p>
        <a href={WOW_LIVE_SOURCES.foreverLogs}>Forever Logs</a> ·{" "}
        <a href={WOW_LIVE_SOURCES.sourceTerms}>API attribution and terms</a>
      </p>
      <p>
        <a href={WOW_LIVE_SOURCES.warcraftLogs}>Warcraft Logs</a> is an external reference only.
      </p>
      <p>Archival scores are not substitutes for level-60 comparisons.</p>
    </section>
  );
}

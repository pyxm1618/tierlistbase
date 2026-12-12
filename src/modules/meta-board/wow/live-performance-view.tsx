import { getWowLiveBoards } from "./live-performance-registry";
import { type WowLiveBoard, wowLiveBoardKey } from "./live-performance";
import styles from "./wow-tier-list.module.css";

const modes = ["dungeon", "raid"] as const;
const roles = ["dps", "tank", "healer"] as const;
const metricLabels = { dps: "DPS", healer: "HPS", tank: "DTPS" } as const;
const MAX_DISPLAY_AGE = 7 * 24 * 60 * 60 * 1000;

function isStale(board: WowLiveBoard) {
  const age = Date.now() - Date.parse(board.capturedAt);
  return age < 0 || age > MAX_DISPLAY_AGE;
}

function Board({ board }: { board: WowLiveBoard }) {
  return (
    <>
      <p>
        Phase {board.phase.number} · {board.phase.name} · Captured{" "}
        <time dateTime={board.capturedAt}>{board.capturedAt.slice(0, 10)}</time>
      </p>
      <p>{board.scopeReason}</p>
      <p>Scope: {board.locations.join(", ")}</p>
      <p>
        Difficulty: {board.filters.difficulty} · Bracket: {board.filters.bracket} · Damage metric
        mode: {board.filters.damageMode}
      </p>
      <p>Phase-wide aggregate: may include pre-hotfix logs; not a verified post-hotfix ranking.</p>
      {isStale(board) && <p>Historical observation only. A fresh review is required.</p>}
      <p>
        100 = median of the fully covered comparison cohort within each location, with equal
        location weights. Counts are included parses, not distinct players.
      </p>
      {board.role === "dps" ? (
        <p>Preliminary output tiers: S ≥ 120, A ≥ 105, B ≥ 90, C below 90.</p>
      ) : (
        <p>Descriptive metric only. No overall tank or healer strength grade.</p>
      )}
      <ul className={styles.liveMetricList}>
        {board.rows.map((row) => (
          <li key={row.spec}>
            <strong>{row.spec.replace("::", " · ")}</strong>
            <span>
              {metricLabels[board.role]} index: {row.index?.toFixed(1) ?? "N/A"}
            </span>
            <span>
              {row.tier} · {row.coverage}/{board.locations.length} locations · {row.sampleCount}{" "}
              parses
            </span>
          </li>
        ))}
      </ul>
      <p>
        <a href={board.sourceUrl}>Forever Logs</a> ·{" "}
        <a href={board.officialSourceUrl}>Official context</a>
      </p>
    </>
  );
}

export function WowLivePerformanceView() {
  let boards: WowLiveBoard[] = [];
  try {
    boards = getWowLiveBoards();
  } catch {
    return <p role="status">Live performance snapshots unavailable. Archive data is separate.</p>;
  }
  return (
    <section aria-labelledby="wow-live-performance-heading">
      <h3 id="wow-live-performance-heading">Level 60 performance comparisons</h3>
      <p>Separate modes and roles. Missing evidence is Pending, not a low tier.</p>
      <div className={styles.liveClassGrid}>
        {modes.flatMap((mode) =>
          roles.map((role) => {
            const scoped = boards.filter((entry) => entry.mode === mode && entry.role === role);
            const label = mode === "dungeon" ? "Dungeon" : "Raid";
            const status = scoped.length === 0 ? "Pending" : scoped.length + " reviewed scopes";
            const title = label + " " + role.toUpperCase() + " · " + status;
            return (
              <details key={mode + ":" + role}>
                <summary>{title}</summary>
                {scoped.length === 0 ? (
                  <p>No reviewed live snapshot available.</p>
                ) : (
                  scoped.map((board) => (
                    <section key={wowLiveBoardKey(board)}>
                      <h4>{board.filters.bracket + " · " + board.filters.difficulty}</h4>
                      <Board board={board} />
                    </section>
                  ))
                )}
              </details>
            );
          }),
        )}
      </div>
    </section>
  );
}

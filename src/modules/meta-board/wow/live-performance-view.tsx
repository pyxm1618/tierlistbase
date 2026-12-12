"use client";

import { useState } from "react";
import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  findEndgameDecisionByProviderKey,
  WOW_EXCLUDED_DPS_TAGS,
  WOW_HEALER_ROLE_EVALUATIONS,
  WOW_LIVE_SOURCES,
  WOW_TANK_ROLE_EVALUATIONS,
} from "./live-decision-data";
import {
  isWowLiveBoardStale,
  type WowLiveBoard,
  type WowLiveRow,
  wowLiveBoardKey,
} from "./live-performance";
import styles from "./wow-tier-list.module.css";

const MODES = [
  { id: "dungeon", label: "Level 60 Dungeons" },
  { id: "raid", label: "Level 60 Raids" },
] as const;

const ROLES = [
  { id: "dps", label: "DPS" },
  { id: "tank", label: "Tank" },
  { id: "healer", label: "Healer" },
] as const;

const METRIC_LABELS = { dps: "DPS", healer: "HPS", tank: "DTPS" } as const;

type SortKey = "default" | "samples" | "spec";

function formatSpecDisplay(specKey: string) {
  const [cls, spec] = specKey.split("::");
  return {
    cls: cls ?? specKey,
    spec: spec ?? specKey,
    label: `${spec ?? specKey} ${cls ?? ""}`.trim(),
  };
}

function evaluationBadgeText(row: WowLiveRow) {
  if (row.evaluationType === "preliminary-log") return "Log-Backed · Preliminary";
  if (row.evaluationType === "descriptive-metric") return "Descriptive Metric · Unrated";
  if (row.evaluationType === "partial-observation")
    return "Partial Coverage · Excluded from Main Rank";
  return "Pending · Insufficient Sample";
}

function sortComparableRows(
  rows: readonly WowLiveRow[],
  role: WowLiveBoard["role"],
  sortBy: SortKey,
) {
  const copy = [...rows];
  if (sortBy === "samples") {
    return copy.sort((a, b) => b.sampleCount - a.sampleCount || a.spec.localeCompare(b.spec));
  }
  if (sortBy === "spec") {
    return copy.sort((a, b) => a.spec.localeCompare(b.spec));
  }
  if (role === "dps") {
    return copy.sort((a, b) => (b.index ?? -1) - (a.index ?? -1) || a.spec.localeCompare(b.spec));
  }
  return copy.sort((a, b) => a.spec.localeCompare(b.spec));
}

export function WowLivePerformanceView({ boards }: { boards: readonly WowLiveBoard[] }) {
  const [mode, setMode] = useState<"dungeon" | "raid">("dungeon");
  const [role, setRole] = useState<"dps" | "tank" | "healer">("dps");
  const [scopeIndex, setScopeIndex] = useState(0);
  const [classFilter, setClassFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortKey>("default");

  const matchingBoards = boards.filter((entry) => entry.mode === mode && entry.role === role);
  const activeBoard = matchingBoards[scopeIndex] ?? matchingBoards[0] ?? null;

  const classMatches = (row: WowLiveRow) =>
    classFilter === "All" || row.spec.startsWith(`${classFilter}::`);

  // R1: Main comparable cohort strictly contains full-coverage specs sharing the exact same location set.
  const fullCoverageRows = activeBoard
    ? sortComparableRows(
        activeBoard.rows.filter(
          (row) => row.coverageStatus === "full" && row.index !== null && classMatches(row),
        ),
        activeBoard.role,
        sortBy,
      )
    : [];

  // R1: Partial-coverage and insufficient-sample specs are displayed separately and never cross-ranked.
  const separateObservationRows = activeBoard
    ? [...activeBoard.rows]
        .filter((row) => row.coverageStatus !== "full" && classMatches(row))
        .sort(
          (a, b) =>
            b.coverage - a.coverage ||
            b.sampleCount - a.sampleCount ||
            a.spec.localeCompare(b.spec),
        )
    : [];

  const tankEditorial =
    role === "tank" ? WOW_TANK_ROLE_EVALUATIONS.filter((entry) => entry.mode === mode) : [];
  const healerEditorial =
    role === "healer" ? WOW_HEALER_ROLE_EVALUATIONS.filter((entry) => entry.mode === mode) : [];

  return (
    <section
      className={styles.liveBoardPanel}
      aria-labelledby="wow-live-performance-heading"
      data-wow-live-boards
    >
      <div className={styles.livePanelHeader}>
        <div>
          <h3 id="wow-live-performance-heading">Level 60 Live Performance &amp; Role Boards</h3>
          <p>
            Powered by reviewed Forever Logs Phase 2 data ({boards.length} active scopes). Only
            specs covering the exact same full location set enter main rankings; partial-coverage
            specs stay separate with their true samples and location limits.
          </p>
        </div>
        <div className={styles.liveLegend} aria-label="Evaluation types">
          <span className={styles.badgeLog}>Log-Backed · Preliminary</span>
          <span className={styles.badgeEditorial}>Mechanic Editorial</span>
          <span className={styles.badgeUnrated}>Descriptive · Unrated</span>
          <span className={styles.badgePending}>Partial / Pending (Unranked)</span>
        </div>
      </div>

      <div className={styles.liveControlsBar}>
        <div className={styles.liveControlGroup} role="group" aria-label="Content mode">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.liveToggleBtn}
              aria-pressed={mode === item.id}
              onClick={() => {
                setMode(item.id);
                setScopeIndex(0);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.liveControlGroup} role="group" aria-label="Role selector">
          {ROLES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.liveToggleBtn}
              aria-pressed={role === item.id}
              onClick={() => {
                setRole(item.id);
                setScopeIndex(0);
                setClassFilter("All");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {matchingBoards.length > 1 && (
          <div className={styles.liveControlGroup} role="group" aria-label="Damage scope">
            {matchingBoards.map((board, index) => (
              <button
                key={wowLiveBoardKey(board)}
                type="button"
                className={styles.liveToggleBtn}
                aria-pressed={index === (matchingBoards[scopeIndex] ? scopeIndex : 0)}
                onClick={() => setScopeIndex(index)}
              >
                {board.filters.damageMode === "boss-only"
                  ? "Boss-Target Damage (Excl. Adds)"
                  : "Standard (Bosses + Adds)"}
              </button>
            ))}
          </div>
        )}
      </div>

      {!activeBoard ? (
        <p role="status" className={styles.empty}>
          No reviewed live snapshot available for this mode and role. Pending evidence gap.
        </p>
      ) : (
        <div className={styles.liveBoardBody}>
          <div className={styles.liveScopeMeta}>
            <div>
              <h4>{activeBoard.scopeLabel}</h4>
              <p>{activeBoard.scopeReason}</p>
            </div>
            <dl className={styles.liveScopeFacts}>
              <div>
                <dt>Phase / Cap</dt>
                <dd>
                  Phase {activeBoard.phase.number} · {activeBoard.phase.name} (Level{" "}
                  {activeBoard.levelCap})
                </dd>
              </div>
              <div>
                <dt>Captured (UTC)</dt>
                <dd>
                  <time dateTime={activeBoard.capturedAt}>
                    {activeBoard.capturedAt.slice(0, 10)}
                  </time>{" "}
                  ·{" "}
                  {activeBoard.timeWindow === "phase-aggregate"
                    ? "Phase-wide aggregate"
                    : `Phase Week ${activeBoard.weekNumber}`}
                </dd>
              </div>
              <div>
                <dt>Required Equal-Weight Locations ({activeBoard.locations.length})</dt>
                <dd>{activeBoard.locations.join(", ")}</dd>
              </div>
              <div>
                <dt>Provider Filters</dt>
                <dd>
                  Difficulty: {activeBoard.filters.difficulty} · Bracket:{" "}
                  {activeBoard.filters.bracket} · Damage: {activeBoard.filters.damageMode}
                </dd>
              </div>
            </dl>
            <p className={styles.liveCaveat}>
              {activeBoard.timeWindow === "phase-aggregate"
                ? "Phase-wide aggregate may include pre-hotfix logs from the current phase and is labeled preliminary rather than a guaranteed post-hotfix ranking."
                : "Phase-week slices reflect the full provider week window and do not automatically guarantee post-hotfix separation."}{" "}
              100 = median of the full-coverage cohort ({activeBoard.locations.length}/
              {activeBoard.locations.length} locations, ≥5 parses/location, ≥20 total parses) with
              equal location weights. Parse counts reflect included provider parses, not unique
              players.
              {activeBoard.filters.damageMode === "boss-only" &&
                " Boss-only counts live damage dealt directly to bosses (excluding adds), not a controlled single-target build or rotation benchmark."}
              {isWowLiveBoardStale(activeBoard) &&
                " Historical observation (>7 days old): a fresh review is required."}
            </p>
          </div>

          <div className={styles.liveFilterRow}>
            <label className={styles.liveSelectLabel}>
              Class filter
              <select
                value={classFilter}
                onChange={(event) => setClassFilter(event.target.value)}
                aria-label="Filter live board by class"
              >
                <option value="All">All Classes</option>
                {WOW_CLASSES.map((wowClass) => (
                  <option key={wowClass} value={wowClass}>
                    {wowClass}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.liveSelectLabel}>
              Sort main cohort by
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortKey)}
                aria-label="Sort live board rows"
              >
                <option value="default">
                  {activeBoard.role === "dps" ? "Output Index (High to Low)" : "Spec Name (A-Z)"}
                </option>
                <option value="samples">Sample Parses (High to Low)</option>
                <option value="spec">Class &amp; Spec (A-Z)</option>
              </select>
            </label>
            <span className={styles.liveRuleSummary}>
              {activeBoard.role === "dps"
                ? `Main cohort (${fullCoverageRows.length} specs with full ${activeBoard.locations.length}/${activeBoard.locations.length} coverage): S ≥ 120 · A ≥ 105 · B ≥ 90 · C < 90`
                : `Full-coverage descriptive cohort (${fullCoverageRows.length} specs, Unrated). Read mechanic evaluations below for role strength.`}
            </span>
          </div>

          <section
            aria-label={`Main comparable cohort for ${activeBoard.scopeLabel}`}
            data-wow-main-cohort
          >
            <h4 className={styles.liveCohortHeading}>
              Main Comparable Cohort · Full {activeBoard.locations.length}/
              {activeBoard.locations.length} Location Coverage
            </h4>
            {fullCoverageRows.length === 0 ? (
              <p className={styles.empty}>
                No full-coverage specs match the selected class filter.
              </p>
            ) : (
              <ul className={styles.liveMetricList} aria-label={`${activeBoard.scopeLabel} rows`}>
                {fullCoverageRows.map((row) => {
                  const display = formatSpecDisplay(row.spec);
                  const decision = findEndgameDecisionByProviderKey(row.spec);
                  return (
                    <li key={row.spec} className={styles.liveMetricCard} data-live-tier={row.tier}>
                      <div className={styles.liveRowHeader}>
                        <span className={styles.liveTierBadge} data-tier={row.tier}>
                          {row.tier}
                        </span>
                        <div className={styles.liveSpecName}>
                          <strong>{display.label}</strong>
                          <small>{evaluationBadgeText(row)}</small>
                        </div>
                        <div className={styles.liveRowStats}>
                          <span>
                            <strong>
                              {METRIC_LABELS[activeBoard.role]} Index:{" "}
                              {row.index !== null ? row.index.toFixed(1) : "N/A"}
                            </strong>
                          </span>
                          <span>
                            {row.coverage}/{activeBoard.locations.length} locations (full) ·{" "}
                            {row.sampleCount.toLocaleString("en-US")} parses · {row.confidence}{" "}
                            threshold
                          </span>
                        </div>
                      </div>
                      {decision && (
                        <details className={styles.liveRowDetail}>
                          <summary>Group utility, {mode} context &amp; patch caveats</summary>
                          <p>
                            <strong>Group value:</strong> {decision.groupValue}
                          </p>
                          <p>
                            <strong>{mode === "dungeon" ? "Dungeon role:" : "Raid role:"}</strong>{" "}
                            {mode === "dungeon" ? decision.dungeon : decision.raid}
                          </p>
                          <p>
                            <strong>Caveat:</strong> {decision.limit}
                          </p>
                        </details>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {separateObservationRows.length > 0 && (
            <section
              className={styles.livePartialSection}
              aria-label={`Partial-coverage and pending observations for ${activeBoard.scopeLabel}`}
              data-wow-partial-observations
            >
              <h4 className={styles.liveCohortHeading}>
                Partial-Coverage &amp; Pending Observations (Excluded from Main Ranking)
              </h4>
              <p>
                These specs do not meet the ≥5 parses threshold in every required location, so they
                are excluded from main cohort tiers and cross-scope sorting to avoid location-mix
                rank reversals.
              </p>
              <ul className={styles.liveMetricList}>
                {separateObservationRows.map((row) => {
                  const display = formatSpecDisplay(row.spec);
                  const decision = findEndgameDecisionByProviderKey(row.spec);
                  return (
                    <li
                      key={row.spec}
                      className={styles.liveMetricCard}
                      data-live-tier={row.tier}
                      data-coverage-status={row.coverageStatus}
                    >
                      <div className={styles.liveRowHeader}>
                        <span className={styles.liveTierBadge} data-tier="Pending">
                          {row.coverageStatus === "partial" ? "Partial" : "Pending"}
                        </span>
                        <div className={styles.liveSpecName}>
                          <strong>{display.label}</strong>
                          <small>{evaluationBadgeText(row)}</small>
                        </div>
                        <div className={styles.liveRowStats}>
                          <span>
                            <strong>Main Rank: Unranked (N/A)</strong>
                          </span>
                          <span>
                            {row.coverage}/{activeBoard.locations.length} locations ·{" "}
                            {row.sampleCount.toLocaleString("en-US")} included parses
                          </span>
                        </div>
                      </div>
                      <p className={styles.liveCoverageBreakdown}>
                        <strong>Covered (≥5 parses):</strong>{" "}
                        {row.coveredLocations.length > 0 ? row.coveredLocations.join(", ") : "None"}{" "}
                        · <strong>Missing (&lt;5 parses):</strong> {row.missingLocations.join(", ")}
                      </p>
                      {decision && (
                        <details className={styles.liveRowDetail}>
                          <summary>Group utility, {mode} context &amp; patch caveats</summary>
                          <p>
                            <strong>Group value:</strong> {decision.groupValue}
                          </p>
                          <p>
                            <strong>{mode === "dungeon" ? "Dungeon role:" : "Raid role:"}</strong>{" "}
                            {mode === "dungeon" ? decision.dungeon : decision.raid}
                          </p>
                          <p>
                            <strong>Caveat:</strong> {decision.limit}
                          </p>
                        </details>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {activeBoard.role === "dps" && activeBoard.excludedSpecs.length > 0 && (
            <div className={styles.liveExcludedBox}>
              <strong>Excluded non-standard tags:</strong>{" "}
              {WOW_EXCLUDED_DPS_TAGS.map(
                (item) => `${item.spec.replace("::", " ")} (${item.reason})`,
              ).join(" ")}
            </div>
          )}

          {tankEditorial.length > 0 && (
            <div className={styles.liveEditorialSection}>
              <h4>
                {mode === "dungeon" ? "Dungeon Tank" : "Raid Tank"} Mechanic Editorial Evaluation
              </h4>
              <p>
                Lower DTPS does not equal a stronger tank—aggregate /statistics logs cannot separate
                main-tank vs off-tank assignments, pull pacing or mitigation uptime. Evaluate
                survival, threat, cooldowns, control and group utility together.
              </p>
              <div className={styles.liveClassGrid}>
                {tankEditorial.map((entry) => (
                  <article
                    key={`${entry.mode}:${entry.providerKey}`}
                    className={styles.liveRoleCard}
                  >
                    <h5>{entry.spec}</h5>
                    <p className={styles.liveRoleFocus}>{entry.roleFocus}</p>
                    <p>
                      <strong>Survival:</strong> {entry.survival}
                    </p>
                    <p>
                      <strong>Threat:</strong> {entry.threat}
                    </p>
                    <p>
                      <strong>Cooldowns &amp; Control:</strong> {entry.cooldownsAndControl}
                    </p>
                    <p>
                      <strong>Group Utility:</strong> {entry.groupUtility}
                    </p>
                    <p>
                      <strong>DTPS Reading:</strong> {entry.dtpsNote}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {healerEditorial.length > 0 && (
            <div className={styles.liveEditorialSection}>
              <h4>
                {mode === "dungeon" ? "Dungeon Healer" : "Raid Healer"} Mechanic Editorial
                Evaluation
              </h4>
              <p>
                Higher raw HPS does not equal a stronger healer—aggregate /statistics logs cannot
                establish healing assignments, overhealing or full preventive mitigation value.
              </p>
              <div className={styles.liveClassGrid}>
                {healerEditorial.map((entry) => (
                  <article
                    key={`${entry.mode}:${entry.providerKey}`}
                    className={styles.liveRoleCard}
                  >
                    <h5>{entry.spec}</h5>
                    <p className={styles.liveRoleFocus}>{entry.roleFocus}</p>
                    <p>
                      <strong>Effective Healing:</strong> {entry.effectiveHealing}
                    </p>
                    <p>
                      <strong>Absorbs &amp; Mitigation:</strong> {entry.absorbsAndMitigation}
                    </p>
                    <p>
                      <strong>Mana &amp; Dispels:</strong> {entry.manaAndDispels}
                    </p>
                    <p>
                      <strong>Group Utility:</strong> {entry.groupUtility}
                    </p>
                    <p>
                      <strong>HPS Reading:</strong> {entry.hpsNote}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          <p className={styles.liveAttribution}>
            Data attributed to{" "}
            <a href={activeBoard.sourceUrl} target="_blank" rel="noopener noreferrer">
              Forever Logs
            </a>{" "}
            (<a href={WOW_LIVE_SOURCES.sourceTerms}>API attribution &amp; terms</a>) ·{" "}
            <a href={activeBoard.officialSourceUrl} target="_blank" rel="noopener noreferrer">
              Blizzard official context
            </a>{" "}
            ·{" "}
            <a href={WOW_LIVE_SOURCES.warcraftLogs} target="_blank" rel="noopener noreferrer">
              Warcraft Logs (external reference only)
            </a>
          </p>
        </div>
      )}
    </section>
  );
}

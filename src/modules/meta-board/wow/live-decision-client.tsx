"use client";

import { useState } from "react";
import { WOW_CLASSES } from "@/platform/games/wow-classes";
import {
  type DecisionSource,
  type WowClass,
  WOW_CLASS_DECISIONS,
  WOW_ENDGAME_ROLE_DECISIONS,
  WOW_LEVELING_DEFINITIONS,
  WOW_LEVELING_EVALUATIONS,
  WOW_LEVELING_TIERS,
  WOW_LIVE_DUNGEON_EXAMPLES,
  WOW_LIVE_PERFORMANCE_STATUS,
  WOW_LIVE_RAIDS,
  WOW_LIVE_REVIEWED_AT,
  WOW_LIVE_SOURCES,
  WOW_PVP_DECISIONS,
  WOW_RACE_OPTIONS,
  wowEligibleRaces,
} from "./live-decision-data";
import type { WowLiveBoard } from "./live-performance";
import { WowLivePerformanceView } from "./live-performance-view";
import styles from "./wow-tier-list.module.css";

type GuideTab = "boards" | "leveling" | "mechanics" | "pvp";

const GUIDE_TABS: readonly { id: GuideTab; label: string }[] = [
  { id: "boards", label: "Level 60 Live Boards" },
  { id: "leveling", label: "Class, Leveling & Races" },
  { id: "mechanics", label: "28-Spec Mechanics" },
  { id: "pvp", label: "PvP Objectives (Unrated)" },
];

function EvidenceLinks({ sources }: { sources: readonly DecisionSource[] }) {
  return (
    <p>
      Evidence:{" "}
      {sources.map((source, index) => (
        <span key={source}>
          {index > 0 && " · "}
          <a href={WOW_LIVE_SOURCES[source]} target="_blank" rel="noopener noreferrer">
            {source}
          </a>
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

export function WowLiveDecisionClient({ boards }: { boards: readonly WowLiveBoard[] }) {
  const [activeTab, setActiveTab] = useState<GuideTab>("boards");
  const [factionFilter, setFactionFilter] = useState<"All" | "Alliance" | "Horde">("All");
  const [mechanicsRole, setMechanicsRole] = useState<"All" | "DPS" | "Tank" | "Healer">("All");

  const raidSummary = WOW_LIVE_RAIDS.map((raid) => `${raid.name} (${raid.players} players)`).join(
    ", ",
  );
  const visibleRaces = WOW_RACE_OPTIONS.filter(
    (item) => factionFilter === "All" || item.faction === factionFilter,
  );
  const visibleMechanics = WOW_ENDGAME_ROLE_DECISIONS.filter(
    (entry) => mechanicsRole === "All" || entry.role === mechanicsRole,
  );

  return (
    <section
      className={styles.liveGuide}
      aria-labelledby="wow-live-guide-heading"
      data-wow-live-guide
    >
      <div className={styles.liveGuideTop}>
        <div>
          <h2 id="wow-live-guide-heading">
            Live WoW Forever Guide: Level 60 Boards, Leveling, Races &amp; PvP
          </h2>
          <p>
            Reviewed <time dateTime={WOW_LIVE_REVIEWED_AT}>{WOW_LIVE_REVIEWED_AT}</time> · Phase 2
            (Level 1–60) · Live Forever Logs data and mechanic decisions are strictly separate from
            the archived Level 30 Beta board below.
          </p>
        </div>
        <p className={styles.liveSourceLinks}>
          <a href={WOW_LIVE_SOURCES.launch} target="_blank" rel="noopener noreferrer">
            Official launch
          </a>{" "}
          ·{" "}
          <a href={WOW_LIVE_SOURCES.classes} target="_blank" rel="noopener noreferrer">
            Race/class matrix
          </a>{" "}
          ·{" "}
          <a href={WOW_LIVE_SOURCES.raids} target="_blank" rel="noopener noreferrer">
            Level 60 raids
          </a>{" "}
          ·{" "}
          <a href={WOW_LIVE_SOURCES.hotfixes} target="_blank" rel="noopener noreferrer">
            Dec 10 hotfixes
          </a>
        </p>
      </div>

      <div className={styles.liveStatusStrip} aria-label="Live data coverage status">
        {WOW_LIVE_PERFORMANCE_STATUS.map((item) => (
          <article key={item.mode} className={styles.liveStatusItem}>
            <strong>
              {item.mode}: {item.status}
            </strong>
            <p>{item.reason}</p>
          </article>
        ))}
      </div>

      <nav className={styles.liveTabBar} aria-label="Live WoW Forever decision views">
        {GUIDE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            id={`wow-live-view-${tab.id}`}
            aria-pressed={activeTab === tab.id}
            className={styles.liveTabBtn}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === "boards" && (
        <div id="wow-live-panel-boards">
          <WowLivePerformanceView boards={boards} />
          <div className={styles.liveEndgameFooter}>
            <p>
              <strong>Level 55–60 dungeons:</strong> {WOW_LIVE_DUNGEON_EXAMPLES.join(", ")}.{" "}
              <a href={WOW_LIVE_SOURCES.dungeons} target="_blank" rel="noopener noreferrer">
                Official dungeon overview
              </a>
              .
            </p>
            <p>
              <strong>Level 60 raids (opened Dec 9):</strong> {raidSummary}.{" "}
              <a href={WOW_LIVE_SOURCES.raids} target="_blank" rel="noopener noreferrer">
                Raid overview &amp; attunement
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {activeTab === "leveling" && (
        <div id="wow-live-panel-leveling" className={styles.liveSubPanel}>
          <h3>Leveling Tier List (Level 1–60) · Mechanic Editorial</h3>
          <p>
            Editorial tiers for forgiving solo questing with ordinary gear, not measured speed. Not
            a dungeon, raid or PvP tier list.
          </p>
          {WOW_LEVELING_TIERS.map((tier) => {
            const classes = WOW_CLASSES.filter(
              (wowClass) => WOW_LEVELING_EVALUATIONS[wowClass].tier === tier,
            );
            return (
              <section key={tier} aria-label={`Leveling tier ${tier}`}>
                <h4>{tier} tier</h4>
                <p>{WOW_LEVELING_DEFINITIONS[tier]}</p>
                <div className={styles.liveClassGrid}>
                  {classes.map((wowClass) => (
                    <LevelingCard key={wowClass} wowClass={wowClass} />
                  ))}
                </div>
              </section>
            );
          })}

          <div className={styles.liveRaceSection}>
            <div className={styles.liveRaceHeader}>
              <div>
                <h3>Race &amp; Faction Availability (10 Options)</h3>
                <p>
                  WoW Forever expands Classic combinations (including Alliance Dwarf Shaman and
                  Horde Undead Paladin). Skyborne requires a Heroic Pack or higher upgrade.{" "}
                  <a href={WOW_LIVE_SOURCES.raceAccess} target="_blank" rel="noopener noreferrer">
                    Access requirements
                  </a>
                  .
                </p>
              </div>
              <div className={styles.liveControlGroup} role="group" aria-label="Faction filter">
                {(["All", "Alliance", "Horde"] as const).map((faction) => (
                  <button
                    key={faction}
                    type="button"
                    className={styles.liveToggleBtn}
                    aria-pressed={factionFilter === faction}
                    onClick={() => setFactionFilter(faction)}
                  >
                    {faction}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.liveClassGrid}>
              {visibleRaces.map((entry) => (
                <article key={`${entry.faction}:${entry.race}`} className={styles.liveRoleCard}>
                  <h4>
                    {entry.race} · {entry.faction}
                  </h4>
                  <p>
                    <strong>Classes:</strong> {entry.classes.join(", ")}
                  </p>
                  {entry.note && <p>{entry.note}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "mechanics" && (
        <div id="wow-live-panel-mechanics" className={styles.liveSubPanel}>
          <div className={styles.liveRaceHeader}>
            <div>
              <h3>Choosing an Endgame Specialization (28 Standard Specs)</h3>
              <p>
                Mechanic-based comparisons and group utility notes for all 20 DPS, 3 Tank and 5
                Healer standard specs—separate from raw meter tiers.
              </p>
            </div>
            <div
              className={styles.liveControlGroup}
              role="group"
              aria-label="Filter mechanics by role"
            >
              {(["All", "DPS", "Tank", "Healer"] as const).map((roleOption) => (
                <button
                  key={roleOption}
                  type="button"
                  className={styles.liveToggleBtn}
                  aria-pressed={mechanicsRole === roleOption}
                  onClick={() => setMechanicsRole(roleOption)}
                >
                  {roleOption}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.liveClassGrid}>
            {visibleMechanics.map((entry) => (
              <details key={entry.spec}>
                <summary>{`${entry.spec} · ${entry.role}`}</summary>
                <p>
                  <strong>Group value:</strong> {entry.groupValue}
                </p>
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
          <p>
            Non-standard shield-DPS builds (Paladin Justicar, Warrior Gladiator) and experimental
            tanks require separate encounter evidence.
          </p>
        </div>
      )}

      {activeTab === "pvp" && (
        <div id="wow-live-panel-pvp" className={styles.liveSubPanel}>
          <h3>PvP Objectives · Unrated (Mechanic Editorial)</h3>
          <p>
            The December 1 survivability changes increased Stamina health scaling and recovery
            (while the December 10 PvP hotfix adjusted Warsong Gulch flag-capture honor). Choose for
            the battleground objective and team composition rather than one universal class grade.
          </p>
          <p>
            <a href={WOW_LIVE_SOURCES.pvpPatch} target="_blank" rel="noopener noreferrer">
              Official hotfix log (incl. Dec 1 &amp; Dec 10 entries)
            </a>{" "}
            ·{" "}
            <a href={WOW_LIVE_SOURCES.pvpGuides} target="_blank" rel="noopener noreferrer">
              Class mechanics reference
            </a>
          </p>
          <div className={styles.liveClassGrid}>
            {WOW_PVP_DECISIONS.map((entry) => (
              <article key={entry.objective} className={styles.liveRoleCard}>
                <h4>{entry.objective}</h4>
                <p>{entry.choice}</p>
                <p>
                  <strong>Condition:</strong> {entry.condition}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

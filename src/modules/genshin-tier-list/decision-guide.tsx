import data from "./decision-guide-data.json";
import { decisionTransitionStatus } from "./decision-review-status";
import styles from "./genshin-tier-list.module.css";

type SourceKey = keyof typeof data.sourceLinks;

function SourceLinks({ keys }: { keys: readonly string[] }) {
  return (
    <p className={styles.decisionSources}>
      Evidence:{" "}
      {keys.map((key, index) => {
        const source = data.sourceLinks[key as SourceKey];
        return (
          <span key={key}>
            {index > 0 && " · "}
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.name}
            </a>
          </span>
        );
      })}
    </p>
  );
}

function DateBound({
  reviewBy,
  earliestEndUtc,
  latestEndUtc,
  scheduleNote,
  nowIso,
}: {
  reviewBy: string;
  earliestEndUtc: string;
  latestEndUtc: string;
  scheduleNote?: string;
  nowIso: string;
}) {
  const status = decisionTransitionStatus({ earliestEndUtc, latestEndUtc }, nowIso);
  const bannerClass = status === "dated" ? styles.reviewDatedBanner : styles.reviewDueBanner;
  const heading =
    status === "review-due"
      ? "Expired / historical reference — review required since "
      : status === "region-transition"
        ? "Regional rollover in progress (earliest server closed) — verify in-game timer; checkpoint "
        : "Dated reference — review checkpoint ";
  return (
    <div className={bannerClass} data-review-status={status}>
      <p className={styles.label}>
        {heading}
        <time dateTime={earliestEndUtc}>{reviewBy}</time>
      </p>
      {scheduleNote && <p className={styles.scheduleNote}>{scheduleNote}</p>}
    </div>
  );
}

export function GenshinDecisionGuide({ nowIso }: { nowIso?: string } = {}) {
  const currentIso = nowIso ?? new Date().toISOString();
  return (
    <section
      className={`${styles.editorialPanel} ${styles.decisionGuide}`}
      data-ia-section="decision-guide"
      aria-labelledby="genshin-decisions-heading"
    >
      <h2 id="genshin-decisions-heading">Endgame and resource decisions</h2>
      <p>
        Version {data.version} reference · checked{" "}
        <time dateTime={data.reviewedOn}>{data.reviewedOn}</time>. These dated mechanics-based
        examples are separate from the 7.1 archived rankings and do not claim measured clear times.
        This guide is not a complete new ranking.
      </p>
      <div className={styles.decisionGrid}>
        <article className={styles.decisionCard} aria-label="New 7.2 characters">
          <h3>New 7.2 characters — provisional review</h3>
          {data.newCharacters.map((character) => (
            <div key={character.name}>
              <h4>{character.name}</h4>
              <p>
                {character.rarity}★ · {character.element} · {character.weapon} · {character.role}
              </p>
              <p>{character.note}</p>
              <SourceLinks keys={character.sources} />
            </div>
          ))}
        </article>
        <article className={styles.decisionCard} aria-label="Spiral Abyss decisions">
          <h3>{data.abyss.title}</h3>
          <DateBound
            reviewBy={data.abyss.reviewBy}
            earliestEndUtc={data.abyss.earliestEndUtc}
            latestEndUtc={data.abyss.latestEndUtc}
            scheduleNote={data.abyss.scheduleNote}
            nowIso={currentIso}
          />
          <p>{data.abyss.description}</p>
          {data.abyss.reportedTeams.map((team) => (
            <div key={team.side}>
              <h4>{team.side}</h4>
              <p>{team.members.join(" · ")}</p>
              <p>{team.note}</p>
              <SourceLinks keys={team.sources} />
            </div>
          ))}
          <SourceLinks keys={data.abyss.sources} />
        </article>
        <article className={styles.decisionCard} aria-label="Imaginarium Theater planning">
          <h3>{data.theater.title}</h3>
          <DateBound
            reviewBy={data.theater.reviewBy}
            earliestEndUtc={data.theater.earliestEndUtc}
            latestEndUtc={data.theater.latestEndUtc}
            scheduleNote={data.theater.scheduleNote}
            nowIso={currentIso}
          />
          <p>
            <strong>Roster &amp; eligibility focus:</strong> {data.theater.noUniversalTierNote}
          </p>
          <ul className={styles.decisionBullets}>
            <li>
              <strong>Required elements:</strong> {data.theater.elements.join(", ")}
            </li>
            <li>
              <strong>Opening characters (6, free trial available):</strong>{" "}
              {data.theater.openingCharacters.join(", ")}
            </li>
            <li>
              <strong>Special guests (4, no trial):</strong> {data.theater.specialGuests.join(", ")}
            </li>
            <li>
              <strong>Minimum Lv. 70+ roster:</strong>{" "}
              {data.theater.difficultyRequirements
                .map((req) => `${req.difficulty} ${req.minimumEligible}+`)
                .join(" · ")}
            </li>
            {data.theater.eligibilityRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <p>{data.theater.description}</p>
          <SourceLinks keys={data.theater.sources} />
        </article>
      </div>
      <h3>{data.bosses.title}</h3>
      <DateBound
        reviewBy={data.bosses.reviewBy}
        earliestEndUtc={data.bosses.earliestEndUtc}
        latestEndUtc={data.bosses.latestEndUtc}
        scheduleNote={data.bosses.scheduleNote}
        nowIso={currentIso}
      />
      <p>
        An illustrative allocation of three non-overlapping teams with separate equipment.{" "}
        {data.bosses.attributionNote}
      </p>
      <ul className={styles.decisionBullets}>
        {data.bosses.constraints.map((constraint) => (
          <li key={constraint}>{constraint}</li>
        ))}
      </ul>
      <div className={styles.decisionGrid}>
        {data.bosses.teams.map((team) => (
          <article key={team.boss} className={styles.decisionCard}>
            <h4>{team.boss}</h4>
            <p>
              <strong>Illustrative lineup:</strong> {team.members.join(" · ")}
            </p>
            <p>{team.reason}</p>
            <p>
              <strong>Conditional alternative:</strong> {team.conditionalAlternative}
            </p>
            <p>
              <strong>Separate equipment:</strong> {team.equipmentNote}
            </p>
            <p>{team.reportedExample}</p>
            <SourceLinks keys={team.sources} />
          </article>
        ))}
      </div>
      <h3>{data.comparisons.title}</h3>
      <DateBound
        reviewBy={data.comparisons.reviewBy}
        earliestEndUtc={data.comparisons.earliestEndUtc}
        latestEndUtc={data.comparisons.latestEndUtc}
        scheduleNote={data.comparisons.scheduleNote}
        nowIso={currentIso}
      />
      <p>{data.comparisons.assumptions}</p>
      <p>
        {data.comparisons.records.length} selected character comparisons for additional decision
        context. See the separate version review for overall grades.
      </p>
      <div className={styles.decisionGrid}>
        {data.comparisons.records.map((record) => (
          <article key={record.name} className={styles.decisionCard}>
            <h4>{record.name}</h4>
            <p>
              {record.baseline} · {record.context}
            </p>
            <p>
              <strong>{record.priority}</strong> · {record.status}
            </p>
            <p>{record.reason}</p>
            <p>
              <strong>Investment:</strong> {record.investment}
            </p>
            <SourceLinks keys={record.sources} />
          </article>
        ))}
      </div>
      <h3>{data.pulls.title}</h3>
      <DateBound
        reviewBy={data.pulls.reviewBy}
        earliestEndUtc={data.pulls.earliestEndUtc}
        latestEndUtc={data.pulls.latestEndUtc}
        scheduleNote={data.pulls.scheduleNote}
        nowIso={currentIso}
      />
      <p>{data.pulls.note}</p>
      <ul className={styles.decisionBullets}>
        {data.pulls.decisionFactors.map((factor) => (
          <li key={factor}>{factor}</li>
        ))}
      </ul>
      <div className={styles.decisionGrid}>
        {data.pulls.options.map((option) => (
          <article key={option.name} className={styles.decisionCard}>
            <h4>{option.name}</h4>
            <p>{option.advice}</p>
            <p>
              <strong>Investment:</strong> {option.investment}
            </p>
            <SourceLinks keys={option.sources} />
          </article>
        ))}
      </div>
    </section>
  );
}

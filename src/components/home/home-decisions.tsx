import Link from "next/link";

import { homepageDecisionNotes, type HomepageDecisionNote } from "@/config/home-decisions.config";

function formatNoteDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function DecisionNote({ note }: { note: HomepageDecisionNote }) {
  return (
    <article className="tlb-decision" aria-labelledby={`decision-${note.id}-title`}>
      <div className="tlb-decision-meta">
        <span className="tlb-decision-game">{note.game}</span>
        <span className="tlb-decision-version">{note.gameVersion}</span>
      </div>
      <h3 id={`decision-${note.id}-title`}>{note.headline}</h3>
      <p className="tlb-decision-applies">
        <span>Applies to</span> {note.appliesTo}
      </p>
      <p className="tlb-decision-recommendation">{note.recommendation}</p>
      <div className="tlb-decision-detail">
        <h4>Why</h4>
        <ul>
          {note.reasoning.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>Limits</h4>
        <ul>
          {note.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className="tlb-decision-source">
        {note.versionStatus} · data captured {formatNoteDate(note.evidenceCapturedOn)} · reviewed{" "}
        {formatNoteDate(note.reviewedOn)}
      </p>
      <Link className="tlb-decision-link" href={note.tierListHref}>
        {note.tierListLabel}
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

/**
 * Server component on purpose: the decision notes have to exist in the initial
 * HTML so a reader and a crawler get the same page without running JavaScript.
 */
export function HomeDecisions() {
  return (
    <section className="tlb-section" id="decision-notes" aria-labelledby="decision-notes-title">
      <div className="tlb-section-heading">
        <h2 id="decision-notes-title">What to actually do this week</h2>
        <p>
          Two decisions pulled from reviewed tier list snapshots, with the version and capture date
          each one rests on.
        </p>
      </div>
      <div className="tlb-decision-grid">
        {homepageDecisionNotes.map((note) => (
          <DecisionNote key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
}

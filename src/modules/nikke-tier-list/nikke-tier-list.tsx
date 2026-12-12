"use client";

import Image, { type StaticImageData } from "next/image";
import { useMemo, useState, useSyncExternalStore } from "react";

import bossRaidArt from "./assets/boss-raid.avif";
import campaignTowerArt from "./assets/campaign-tower.avif";
import heroArt from "./assets/hero.avif";
import pvpArenaArt from "./assets/pvp-arena.avif";
import { getCharacterAvatar } from "./character-avatars";
import {
  characters,
  historicalBanner,
  recommendedTeams,
  snapshot,
  snapshotDate,
  snapshotPhase,
  snapshotVersion,
  sourceSummary,
  type Character,
  type ModeKey,
} from "./data";
import { matchesBurstType, sortCharacters } from "./list-controls";
import {
  buildPhases,
  editorialDate,
  editorialUpdate,
  editorialProfiles,
  editorialRatings,
  getEditorialProfile,
  type BuildPhase,
  type EditorialProfile,
} from "./editorial-data";
import {
  campaignTeams,
  raidTeams,
  arenaTeams,
  recruitmentPlans,
  rerollCandidates,
  recruitEligibility,
  tutorialEligibilitySource,
  replacementRules,
  type EditorialTeam,
} from "./decision-data";
import styles from "./nikke-tier-list.module.css";
import {
  bannerStatus,
  catalogAdditions,
  catalogContentUpdate,
  catalogObservedOn,
  decisionEvidence,
  effectiveBurstNote,
  favoriteItemRequirements,
  favoriteItemGuideSource,
  lineupGuidance,
  observedSquads,
  progressionGuideSource,
  recruitGuideSource,
  verifiedInvestmentNotes,
  winterBanners,
} from "./stage4b-data";

function formatSnapshotDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

const snapshotContextLabel = `${snapshotPhase} snapshot`;

const modes: Array<{
  key: ModeKey;
  title: string;
  description: string;
  tone: string;
  image: StaticImageData;
}> = [
  {
    key: "campaign",
    title: "CAMPAIGN / TOWER TIER LIST",
    description: "Best for story, normal tower and general PvE.",
    tone: "red",
    image: campaignTowerArt,
  },
  {
    key: "boss",
    title: "BOSS / RAID TIER LIST",
    description: "Best for boss battles, interception and raids.",
    tone: "blue",
    image: bossRaidArt,
  },
  {
    key: "pvp",
    title: "PVP / ARENA TIER LIST",
    description: "Best for rookie, special and champion arena.",
    tone: "violet",
    image: pvpArenaArt,
  },
];

const navItems = [
  ["tier-list", "Tier List"],
  ["quick-picks", "Quick Picks"],
  ["teams", "Teams"],
  ["reroll", "Reroll"],
  ["wishlist", "Wishlist"],
  ["banner-advice", "Banner Advice"],
  ["methodology", "Methodology"],
  ["changelog", "Changelog"],
] as const;

function CharacterAvatar({
  name,
  variant = "portrait",
  priority = false,
}: {
  name: string;
  variant?: "portrait" | "compact" | "feature";
  priority?: boolean;
}) {
  const catalogOnly = catalogAdditions.some((entry) => entry.name === name);
  const containerClass =
    variant === "compact"
      ? styles.detailAvatar
      : variant === "feature"
        ? styles.featureAvatar
        : styles.characterPortrait;

  if (catalogOnly) {
    return (
      <div
        className={containerClass}
        role="img"
        aria-label={`${name}: verified portrait unavailable`}
      >
        <span aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>
      </div>
    );
  }

  return (
    <div className={containerClass} role="group" aria-label={`${name} avatar`}>
      <Image
        src={getCharacterAvatar(name)}
        alt={name}
        fill
        sizes={
          variant === "compact"
            ? "92px"
            : variant === "feature"
              ? "132px"
              : "(max-width: 768px) 60px, 80px"
        }
        priority={priority}
        className={styles.avatarImage}
      />
    </div>
  );
}

function FilterButtons({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <fieldset className={styles.filterGroup}>
      <legend>{label}</legend>
      <div className={styles.filterButtonRow}>
        {values.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

type ReviewedCharacter = Character & { profile: EditorialProfile | undefined; view: BuildPhase };

function CharacterCard({
  character,
  mode,
  selected,
  onSelect,
}: {
  character: ReviewedCharacter;
  mode: ModeKey;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={styles.characterCard}
      data-selected={selected}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <CharacterAvatar name={character.name} />
      <strong>{character.name}</strong>
      <div className={styles.ratingStrip}>
        <span>{character.ratings.campaign}</span>
        <span>{character.ratings.boss}</span>
        <span>{character.ratings.pvp}</span>
      </div>
      <span className={styles.activeRating}>{character.ratings[mode]}</span>
      <small className={styles.reviewLabel}>
        {character.view === "Archive"
          ? "Archive"
          : character.profile
            ? `${character.profile.phase} · ${character.profile.grades.find((grade) => grade.mode === mode)?.kind ?? "Unreviewed"}`
            : "Unreviewed"}
      </small>
      {effectiveBurstNote(character.name, character.profile?.phase) ? (
        <small className={styles.reviewLabel}>
          {effectiveBurstNote(character.name, character.profile?.phase)}
        </small>
      ) : null}
    </button>
  );
}

function DetailPanel({ character, mode }: { character: ReviewedCharacter; mode: ModeKey }) {
  const evidence =
    character.view === "Archive" ? decisionEvidence[character.name]?.[mode] : undefined;
  const review = character.profile?.grades.find((grade) => grade.mode === mode);
  return (
    <aside className={styles.detailPanel} aria-label="Character Detail">
      <div className={styles.detailHeader}>
        <CharacterAvatar name={character.name} variant="compact" />
        <div>
          <h3>{character.name}</h3>
          <strong className={styles.rarity}>{character.rarity}</strong>
          <span className={styles.limited}>{character.availability}</span>
        </div>
      </div>

      <div className={styles.basicFacts}>
        <span>{character.burst}</span>
        <span>{character.cooldown}</span>
        <span>{character.element}</span>
        <span>{character.weapon}</span>
        <span>{character.classType}</span>
        <span>{character.manufacturer}</span>
      </div>

      <div className={styles.detailSubnav}>
        <strong>
          {character.view === "Archive"
            ? "Historical Tier Ratings"
            : character.profile
              ? "Editorial Tier Ratings"
              : "Not rated"}
        </strong>
        <span>Overview</span>
      </div>

      <div className={styles.tierRatings}>
        <div>
          <span>Campaign</span>
          <strong>{character.ratings.campaign}</strong>
        </div>
        <div>
          <span>Boss / Raid</span>
          <strong>{character.ratings.boss}</strong>
        </div>
        <div>
          <span>PvP / Arena</span>
          <strong>{character.ratings.pvp}</strong>
        </div>
      </div>

      <section className={styles.detailBlock}>
        <h4>Evidence status</h4>
        <p>
          {character.view === "Archive"
            ? "October archive only; not re-certified for the winter update."
            : review
              ? `${character.profile?.phase} · ${review.kind} · reviewed ${editorialDate}. Grade is an editorial judgment, not a measured win rate or damage ranking.`
              : "No reviewed grade for this build. NR is not a low tier."}
        </p>
        {review && character.profile ? (
          <>
            <p>{review.reason}</p>
            <p>{character.profile.build.condition}</p>
            <p>
              <a href={character.profile.source}>Character skill evidence</a>
            </p>
            {review.battle ? (
              <p>
                <a href={review.battle}>Observed battle or controlled test</a> —
                composition-specific, not an isolated character comparison.
              </p>
            ) : null}
            <div className={styles.tagRow}>
              {character.profile.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
          </>
        ) : null}
        {evidence ? (
          <>
            <p>{evidence.note}</p>
            <p>
              <a href={evidence.source}>Observed battle evidence</a> · {evidence.observedOn}
            </p>
          </>
        ) : null}
        {character.favoriteItem ? (
          <p>
            Favorite Item states are separate. Switch the build selector to compare Base, Phase 1,
            Phase 2 and Phase 3; an unreviewed phase is not inferred from another phase.
          </p>
        ) : null}
        {character.acquisition ? <p>{character.acquisition}</p> : null}
        {character.burstNote ? <p>{character.burstNote}</p> : null}
        {character.sources.map((source, index) => (
          <p key={source}>
            <a href={source}>Mechanic / catalog source {index + 1}</a>
          </p>
        ))}
      </section>

      <div className={styles.valueGrid}>
        <div>
          <span>New Player Value {character.view === "Archive" ? "(archive)" : ""}</span>
          <strong>{character.newPlayer}</strong>
        </div>
        <div>
          <span>Investment Cost {character.view === "Archive" ? "(archive)" : ""}</span>
          <strong>{character.investment}</strong>
        </div>
      </div>

      <section className={styles.detailBlock}>
        <h4>{character.view === "Archive" ? "Historical notes" : "Build conditions"}</h4>
        <p>
          {character.view === "Archive"
            ? character.summary
            : (character.profile?.build.condition ??
              character.burstNote ??
              "No build recommendation has been reviewed.")}
        </p>
      </section>

      {character.whyThisTier ? (
        <section className={styles.detailBlock}>
          <h4>Why this tier?</h4>
          <p>{character.whyThisTier}</p>
        </section>
      ) : null}

      {character.view === "Archive" && character.dependencies.length > 0 ? (
        <section className={styles.detailBlock}>
          <h4>Dependencies</h4>
          <div className={styles.tagRow}>
            {character.dependencies.map((dependency) => (
              <span key={dependency}>{dependency}</span>
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  );
}

function EditorialTeamList({ mode }: { mode: ModeKey }) {
  const teams: readonly EditorialTeam[] =
    mode === "campaign" ? campaignTeams : mode === "boss" ? raidTeams : arenaTeams;
  return (
    <section className={styles.editorialTeams} aria-label="Reviewed team plans">
      <h4>
        {mode === "boss"
          ? "Five non-overlapping raid roster examples"
          : mode === "pvp"
            ? "Three non-overlapping arena roster examples"
            : "Campaign team plans"}
      </h4>
      <p>
        {mode === "campaign"
          ? "Observed clear and practical substitutes; not manufacturer-tower teams."
          : "Allocation examples, not a tested multi-team score or guaranteed wins. Re-plan for the actual boss or opponent."}
      </p>
      {teams.map((team) => (
        <article key={team.title}>
          <strong>
            {team.title} · {team.kind}
          </strong>
          <p>{team.members.join(" · ")}</p>
          <p>{team.chain}</p>
          <p>{team.condition}</p>
          <p>{team.substitute}</p>
          <a href={team.source}>Evidence / mechanic reference</a>
        </article>
      ))}
    </section>
  );
}

function TeamPanel({ mode }: { mode: ModeKey }) {
  const teams = recommendedTeams[mode];
  const observed = mode === "campaign" ? null : observedSquads[mode];
  const [selectedTeamIndex, setSelectedTeamIndex] = useState(0);
  const selectedTeam = teams[selectedTeamIndex] ?? teams[0]!;
  const title =
    mode === "campaign" ? "Campaign Team" : mode === "boss" ? "Boss / Raid Team" : "PvP Team";

  return (
    <div className={styles.teamPanel}>
      <h3>{title}</h3>
      <div className={styles.subtabs} role="group" aria-label="Snapshot team lineups">
        {teams.map((team, index) => (
          <button
            key={team.teamName}
            type="button"
            data-active={selectedTeam.teamName === team.teamName}
            aria-pressed={selectedTeam.teamName === team.teamName}
            onClick={() => setSelectedTeamIndex(index)}
          >
            {team.teamName}
          </button>
        ))}
      </div>
      <div className={styles.teamLineup} role="group" aria-label="Selected team members">
        {selectedTeam.members.map((name) => (
          <div key={name}>
            <CharacterAvatar name={name} />
            <strong>{name}</strong>
          </div>
        ))}
      </div>
      <p>Selected snapshot lineup: {selectedTeam.teamName}.</p>
      <p>{lineupGuidance[selectedTeam.teamName]}</p>
      <p role="note" aria-label="Team snapshot context">
        Historical lineups from the{" "}
        <time dateTime={snapshotDate}>{formatSnapshotDate(snapshotDate)}</time>{" "}
        {snapshotPhase.toLowerCase()} snapshot ({snapshotVersion}). Awaiting re-review; these are
        not current optimal teams.
      </p>
      <EditorialTeamList mode={mode} />
      {observed ? (
        <section>
          <h4>{observed.title}</h4>
          <p>{observed.members.join(" · ")}</p>
          <p>{observed.conditions}</p>
          <p>
            <a href={observed.source}>Original battle or test record</a>
          </p>
        </section>
      ) : null}
    </div>
  );
}

function subscribeBannerClock(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}

function BannerPanel() {
  const now = useSyncExternalStore(
    subscribeBannerClock,
    () => Math.floor(Date.now() / 60000),
    () => -1,
  );
  return (
    <section id="banner-advice" className={styles.panel}>
      <h2>▣ Banner Advice · Announced schedule</h2>
      <p>Observed {catalogObservedOn}. The server announcement is not a live in-game feed.</p>
      {winterBanners.map((banner) => (
        <div key={banner.character} className={styles.bannerBody}>
          <CharacterAvatar name={banner.character} />
          <div>
            <div className={styles.bannerBadges}>
              <span>{now < 0 ? "Checking schedule" : bannerStatus(banner, now * 60000)}</span>
              <span>{banner.rerun ? "Limited rerun" : "Limited / evaluation pending"}</span>
            </div>
            <strong>{banner.character}</strong>
            <p>
              Until{" "}
              <time dateTime={banner.closes}>{banner.closes.slice(0, 16).replace("T", " ")}</time>{" "}
              UTC+9 (exclusive). Check in-game availability before spending.
            </p>
            <p>{getEditorialProfile(banner.character, "Base", false)?.build.condition}</p>
            <p>
              <a href={banner.source}>Recruitment announcement</a>
              {" · "}
              <a href={getEditorialProfile(banner.character, "Base", false)?.source}>
                Skill evidence
              </a>
            </p>
          </div>
        </div>
      ))}
      <p>
        For new limited units, the announcement gives a 2% featured rate and 200 Gold Mileage
        Tickets for a copy. Ordinary tickets cannot be used. Unspent gold mileage carries over.
        Trial Bready and Quiry in the shooting range before spending: their wind-target potential is
        provisional. Save resources if your primary team is incomplete or you are near the level-160
        wall. Rerun units require a matching lineup; do not pull only because they are limited.
      </p>
      <p>
        Historical only: {historicalBanner.character}, ended {historicalBanner.endDate}.
      </p>
    </section>
  );
}

export function NikkeTierListPage() {
  const [mode, setMode] = useState<ModeKey>("campaign");
  const [selectedName, setSelectedName] = useState("Red Hood");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Default");
  const [buildPhase, setBuildPhase] = useState<BuildPhase>("Reviewed build");
  const [evidenceFilter, setEvidenceFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const [burst, setBurst] = useState("All");
  const [cooldown, setCooldown] = useState("All");
  const [newPlayer, setNewPlayer] = useState("All");
  const [investment, setInvestment] = useState("All");
  const [element, setElement] = useState("All");
  const [weapon, setWeapon] = useState("All");
  const [classType, setClassType] = useState("All");
  const [manufacturer, setManufacturer] = useState("All");
  const [rarity, setRarity] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [favoriteItem, setFavoriteItem] = useState("All");
  const [teamMode, setTeamMode] = useState<ModeKey>("campaign");
  const [wishlist, setWishlist] = useState("New Player");
  const [methodology, setMethodology] = useState<ModeKey>("campaign");
  const [activeNav, setActiveNav] = useState("tier-list");

  const roster: ReviewedCharacter[] = useMemo(
    () =>
      characters.map((character) => {
        const profile = getEditorialProfile(character.name, buildPhase, character.favoriteItem);
        return {
          ...character,
          profile,
          view: buildPhase,
          ratings:
            buildPhase === "Archive"
              ? character.ratings
              : editorialRatings(character.name, buildPhase, character.favoriteItem),
          newPlayer:
            buildPhase === "Archive" ? character.newPlayer : (profile?.newPlayer ?? "Unreviewed"),
          investment:
            buildPhase === "Archive" ? character.investment : (profile?.investment ?? "Unreviewed"),
        };
      }),
    [buildPhase],
  );
  const selected = roster.find((character) => character.name === selectedName) ?? roster[0]!;
  const skillLevels = selected.skillInvestment?.recommended.split("/") ?? [];
  const investmentNote = verifiedInvestmentNotes[selected.name];
  const wishlistEntries = recruitmentPlans[wishlist] ?? recruitmentPlans["New Player"]!;
  const reviewedPicksRoster = useMemo(
    () =>
      characters.map((character) => ({
        ...character,
        profile: getEditorialProfile(character.name, "Reviewed build", character.favoriteItem),
        ratings: editorialRatings(character.name, "Reviewed build", character.favoriteItem),
      })),
    [],
  );
  const eligibleRerollCandidates = rerollCandidates.filter((candidate) =>
    characters.some((row) => row.name === candidate.name && recruitEligibility(row).tutorial),
  );
  const quickPicks = modes.map((item, index) => {
    const available = reviewedPicksRoster.filter((character) =>
      character.profile?.grades.some(
        (grade) => grade.mode === item.key && grade.kind !== "Provisional",
      ),
    );
    return {
      title: ["Campaign picks", "Boss picks", "Arena picks"][index]!,
      mode: item.key,
      tone: ["red", "purple", "blue"][index]!,
      names: sortCharacters(available, item.key)
        .slice(0, 6)
        .map((character) => character.name),
    };
  });
  const eligibleStarters = reviewedPicksRoster.filter(
    (character) =>
      character.profile?.newPlayer === "High" && character.profile.priority !== "Provisional",
  );
  const picks = [
    ...quickPicks,
    {
      title: "Starter value",
      mode: "campaign" as const,
      tone: "green",
      names: sortCharacters(eligibleStarters, "campaign")
        .slice(0, 6)
        .map((character) => character.name),
    },
    {
      title: "Tutorial candidates",
      mode: "campaign" as const,
      tone: "orange",
      names: eligibleRerollCandidates.map((candidate) => candidate.name),
    },
  ];
  const roles = [...new Set(editorialProfiles.flatMap((profile) => profile.roles))].sort();
  const coverage = roster.filter((character) =>
    character.profile?.grades.some((grade) => grade.mode === mode && grade.kind !== "Provisional"),
  ).length;
  const provisional = roster.filter((character) =>
    character.profile?.grades.some((grade) => grade.mode === mode && grade.kind === "Provisional"),
  ).length;

  const methodologyItems: Record<ModeKey, string[]> = {
    campaign: [
      "Story and tower progression consistency",
      "Wave clear, survivability and general PvE utility",
      "Team flexibility and new-player accessibility",
      "Investment and Favorite Item impact",
    ],
    boss: [
      "Sustained single-target damage and raid contribution",
      "Core and parts damage, support uptime and team synergy",
      "Element-specific value and replacement flexibility",
      "Investment and Favorite Item impact",
    ],
    pvp: [
      "Burst generation speed and opening pressure",
      "Attack, defense, sustain, stall and counter value",
      "Arena-specific team synergy and reliability",
      "Investment and Favorite Item impact",
    ],
  };

  const filteredCharacters = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    const next = roster.filter((character) => {
      return (
        (!normalized || character.name.toLowerCase().includes(normalized)) &&
        (evidenceFilter === "All" ||
          (character.view === "Archive"
            ? "Archive"
            : (character.profile?.grades.find((grade) => grade.mode === mode)?.kind ??
              "Unreviewed")) === evidenceFilter) &&
        (roleFilter === "All" || Boolean(character.profile?.roles.includes(roleFilter))) &&
        matchesBurstType(character.burst, burst) &&
        (cooldown === "All" || character.cooldown === cooldown) &&
        (newPlayer === "All" || character.newPlayer === newPlayer) &&
        (investment === "All" || character.investment === investment) &&
        (element === "All" || character.element === element) &&
        (weapon === "All" || character.weapon === weapon) &&
        (classType === "All" || character.classType === classType) &&
        (manufacturer === "All" || character.manufacturer === manufacturer) &&
        (rarity === "All" || character.rarity === rarity) &&
        (availability === "All" || character.availability === availability) &&
        (favoriteItem === "All" ||
          (favoriteItem === "Has Favorite Item" ? character.favoriteItem : !character.favoriteItem))
      );
    });

    return sortCharacters(next, mode, sort);
  }, [
    availability,
    burst,
    classType,
    cooldown,
    element,
    evidenceFilter,
    favoriteItem,
    investment,
    manufacturer,
    mode,
    newPlayer,
    rarity,
    roleFilter,
    roster,
    search,
    sort,
    weapon,
  ]);

  function resetFilters() {
    setSearch("");
    setBurst("All");
    setCooldown("All");
    setNewPlayer("All");
    setInvestment("All");
    setElement("All");
    setWeapon("All");
    setClassType("All");
    setManufacturer("All");
    setRarity("All");
    setAvailability("All");
    setFavoriteItem("All");
    setEvidenceFilter("All");
    setRoleFilter("All");
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-label="NIKKE hero">
        <Image
          src={heroArt}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <div className={styles.heroTitle}>
            <h1>NIKKE Tier List</h1>
            <span className={styles.gameEyebrow}>GODDESS OF VICTORY</span>
            <strong>Compare NIKKE characters across Campaign, Boss, Raid, and PvP.</strong>
            <p>
              Use this Goddess of Victory NIKKE tier list to review character rankings by mode. This
              NIKKE character tier list also highlights team fit, reroll value, and investment
              context.
            </p>
          </div>
        </div>
      </section>

      <nav className={styles.pageNav} aria-label="NIKKE page navigation">
        <div className={styles.shell}>
          <div className={styles.pageNavItems}>
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                data-active={activeNav === id}
                aria-current={activeNav === id ? "location" : undefined}
                onClick={() => setActiveNav(id)}
              >
                {label}
              </a>
            ))}
          </div>
          <div className={styles.versionInfo}>
            <span>Archive version</span>
            <strong>{snapshotVersion}</strong>
            <span>Archive date</span>
            <strong>
              <time dateTime={snapshotDate}>{snapshotDate}</time>
            </strong>
            <span>Roster</span>
            <strong>{characters.length} Catalog Characters</strong>
          </div>
        </div>
      </nav>

      <div className={styles.shell}>
        <section id="quick-picks" className={styles.section}>
          <div className={styles.sectionTitle}>
            <h2>♛ Quick Picks</h2>
            <p>
              NIKKE tier list picks use the reviewed build and separate tutorial eligibility.
              Provisional grades and historical tiers are not recruitment recommendations.
            </p>
          </div>
          <div className={styles.quickGrid}>
            {picks.map((pick) => (
              <article key={pick.title} className={styles.quickCard} data-tone={pick.tone}>
                <h3>{pick.title}</h3>
                <div>
                  {pick.names.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        resetFilters();
                        setMode(pick.mode);
                        setSelectedName(name);
                        setBuildPhase("Reviewed build");
                        setActiveNav("tier-list");
                        requestAnimationFrame(() => {
                          document.getElementById("tier-list")?.scrollIntoView({
                            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                              ? "auto"
                              : "smooth",
                            block: "start",
                          });
                        });
                      }}
                    >
                      <CharacterAvatar name={name} />
                      <span>{name}</span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tier-list" className={styles.section}>
          <div className={styles.sectionTitleRow}>
            <div className={styles.sectionTitle}>
              <h2>🎮 Characters &amp; Tier List</h2>
              <p>
                Compare the NIKKE tier list across Campaign, Boss and PvP, then filter characters by
                burst type, weapon, element, rarity and availability.
              </p>
            </div>
            <div className={styles.topControls}>
              <label>
                <span className="sr-only">Search characters</span>
                <input
                  type="search"
                  placeholder="Search characters..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label>
                <span>Build / ranking view</span>
                <select
                  value={buildPhase}
                  onChange={(event) => {
                    setBuildPhase(event.target.value as BuildPhase);
                    setEvidenceFilter("All");
                    setRoleFilter("All");
                  }}
                >
                  {buildPhases.map((phase) => (
                    <option key={phase}>{phase}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Sort by</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option>Default</option>
                  <option>Name</option>
                  <option>Tier</option>
                </select>
              </label>
            </div>
          </div>

          <div className={styles.rankingContext} role="note" aria-label="Ranking snapshot context">
            <div className={styles.rankingContextMeta}>
              <strong>Archive Version {snapshotVersion}</strong>
              <time dateTime={snapshotDate}>Snapshot · {formatSnapshotDate(snapshotDate)}</time>
              <span>{snapshotContextLabel}</span>
            </div>
            <p>
              October archive ({snapshotVersion}) is preserved separately; it is not live rankings.
              Editorial review {editorialDate} · {editorialUpdate}. Grades are judgments, not
              measured win rates. NR means not rated, not a low grade.
            </p>
            <p>
              Catalog: {characters.length} entries · {catalogContentUpdate} · observed{" "}
              {catalogObservedOn}.{" "}
              {buildPhase === "Archive"
                ? "Archive includes original E/F labels."
                : `${coverage}/${roster.length} reviewed for this mode · ${provisional} provisional · ${roster.length - coverage - provisional} unreviewed. Reviewed build shows the last reviewed phase, not a mandatory upgrade; non-Favorite Item characters remain Base.`}
            </p>
          </div>

          <div className={styles.modeGrid}>
            {modes.map((item) => (
              <button
                key={item.key}
                type="button"
                data-tone={item.tone}
                data-active={mode === item.key}
                aria-pressed={mode === item.key}
                onClick={() => setMode(item.key)}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 680px) calc(100vw - 32px), 33vw"
                  className={styles.modeArt}
                />
                <span className={styles.modeShade} aria-hidden="true" />
                <span className={styles.modeContent}>
                  <span className={styles.modeIcon}>◇</span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className={styles.workspace}>
            <aside className={styles.filters} aria-label="Filters">
              <div className={styles.filterHeader}>
                <h3>☷ FILTERS</h3>
                <button type="button" onClick={resetFilters}>
                  Reset All
                </button>
              </div>
              <label className={styles.filterSearch}>
                <span className="sr-only">Filter characters</span>
                <input
                  type="search"
                  placeholder="Search or filter characters..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <FilterButtons
                label="Burst Type (nominal)"
                values={["All", "Burst I", "Burst II", "Burst III", "Burst I/II/III"]}
                value={burst}
                onChange={setBurst}
              />
              <FilterButtons
                label="Burst Cooldown (nominal)"
                values={["All", "20s", "40s", "60s"]}
                value={cooldown}
                onChange={setCooldown}
              />
              <p>Nominal filters do not guarantee an advancing Burst or effective cooldown.</p>
              <FilterButtons
                label="New Player Value"
                values={["All", "High", "Medium", "Low", "Unreviewed"]}
                value={newPlayer}
                onChange={setNewPlayer}
              />
              <FilterButtons
                label="Investment Cost"
                values={["All", "High", "Medium", "Low", "Unreviewed"]}
                value={investment}
                onChange={setInvestment}
              />
              <FilterButtons
                label="Evidence"
                values={[
                  "All",
                  "Battle-supported",
                  "Editorial",
                  "Provisional",
                  "Unreviewed",
                  "Archive",
                ]}
                value={evidenceFilter}
                onChange={setEvidenceFilter}
              />
              <label className={styles.roleFilter}>
                Reviewed role
                <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                  {["All", ...roles].map((role) => (
                    <option key={role}>{role}</option>
                  ))}
                </select>
              </label>
              <FilterButtons
                label="Element"
                values={["All", "Fire", "Water", "Wind", "Iron", "Electric"]}
                value={element}
                onChange={setElement}
              />
              <FilterButtons
                label="Weapon"
                values={["All", "AR", "SMG", "SG", "SR", "RL", "MG"]}
                value={weapon}
                onChange={setWeapon}
              />
              <FilterButtons
                label="Class"
                values={["All", "Attacker", "Defender", "Supporter"]}
                value={classType}
                onChange={setClassType}
              />
              <FilterButtons
                label="Manufacturer"
                values={["All", "Elysion", "Missilis", "Tetra", "Pilgrim", "Abnormal"]}
                value={manufacturer}
                onChange={setManufacturer}
              />
              <FilterButtons
                label="Rarity"
                values={["All", "SSR", "SR", "R"]}
                value={rarity}
                onChange={setRarity}
              />
              <FilterButtons
                label="Availability"
                values={["All", "Standard", "Limited", "Collaboration", "Event / Welfare"]}
                value={availability}
                onChange={setAvailability}
              />
              <FilterButtons
                label="Favorite Item / Treasure"
                values={["All", "Has Favorite Item", "No Favorite Item"]}
                value={favoriteItem}
                onChange={setFavoriteItem}
              />
            </aside>

            <section className={styles.characterArea} aria-label="Character List">
              <div className={styles.characterAreaHeader}>
                <h3>⚙ Character List</h3>
                <span>{filteredCharacters.length} characters</span>
              </div>
              <div className={styles.characterGrid}>
                {filteredCharacters.map((character) => (
                  <CharacterCard
                    key={character.name}
                    character={character}
                    mode={mode}
                    selected={selected.name === character.name}
                    onSelect={() => setSelectedName(character.name)}
                  />
                ))}
              </div>

              <div className={styles.characterInfo}>
                <div className={styles.characterFeature}>
                  <CharacterAvatar name={selected.name} variant="feature" priority />
                  <div>
                    <h3>{selected.name}</h3>
                    <p>
                      {selected.burst} · {selected.cooldown}
                    </p>
                  </div>
                </div>

                <div className={styles.keyInfo}>
                  <h4>Key Information</h4>
                  <dl>
                    <div>
                      <dt>Rarity</dt>
                      <dd>{selected.rarity}</dd>
                    </div>
                    <div>
                      <dt>Burst Type</dt>
                      <dd>{selected.burst}</dd>
                    </div>
                    <div>
                      <dt>Burst Cooldown</dt>
                      <dd>{selected.cooldown}</dd>
                    </div>
                    <div>
                      <dt>Element</dt>
                      <dd>{selected.element}</dd>
                    </div>
                    <div>
                      <dt>Weapon</dt>
                      <dd>{selected.weapon}</dd>
                    </div>
                    <div>
                      <dt>Class</dt>
                      <dd>{selected.classType}</dd>
                    </div>
                    <div>
                      <dt>Manufacturer</dt>
                      <dd>{selected.manufacturer}</dd>
                    </div>
                    <div>
                      <dt>Availability</dt>
                      <dd>{selected.availability}</dd>
                    </div>
                    <div>
                      <dt>Favorite Item / Treasure</dt>
                      <dd>{selected.favoriteItem ? "Available" : "None"}</dd>
                    </div>
                  </dl>
                </div>

                {buildPhase === "Archive" &&
                (selected.strengths.length > 0 || selected.weaknesses.length > 0) ? (
                  <div className={styles.strengths}>
                    <h4>Strengths &amp; Weaknesses</h4>
                    {selected.strengths.length > 0 ? (
                      <>
                        <strong>Strengths</strong>
                        <ul>
                          {selected.strengths.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    {selected.weaknesses.length > 0 ? (
                      <>
                        <strong>Weaknesses</strong>
                        <ul>
                          {selected.weaknesses.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {buildPhase !== "Archive" && replacementRules[selected.name] ? (
                <section className={styles.editorialTeams}>
                  <h4>Core partners / alternatives</h4>
                  <p>{replacementRules[selected.name]}</p>
                </section>
              ) : null}
              {buildPhase === "Archive" &&
              (selected.corePartners.length > 0 ||
                selected.alternatives.length > 0 ||
                selected.bestUse) ? (
                <div className={styles.relationshipGrid}>
                  {selected.corePartners.length > 0 ? (
                    <section>
                      <h4>Core Partners</h4>
                      <div className={styles.partnerRow}>
                        {selected.corePartners.map((name) => (
                          <CharacterAvatar key={name} name={name} />
                        ))}
                      </div>
                    </section>
                  ) : null}
                  {selected.alternatives.length > 0 ? (
                    <section>
                      <h4>Replacement / Alternatives</h4>
                      <div className={styles.partnerRow}>
                        {selected.alternatives.map((name) => (
                          <CharacterAvatar key={name} name={name} />
                        ))}
                      </div>
                    </section>
                  ) : null}
                  {selected.bestUse ? (
                    <section>
                      <h4>Best Use</h4>
                      <div className={styles.tagRow}>
                        <span>{selected.bestUse}</span>
                      </div>
                    </section>
                  ) : null}
                </div>
              ) : null}
            </section>

            <DetailPanel character={selected} mode={mode} />
          </div>
        </section>

        <section id="teams" className={styles.bottomGrid}>
          <div className={styles.panelWide}>
            <div className={styles.panelHeader}>
              <h2>⚔ Recommended Teams</h2>
              <div className={styles.panelTabs}>
                <button
                  type="button"
                  data-active={teamMode === "campaign"}
                  aria-pressed={teamMode === "campaign"}
                  onClick={() => setTeamMode("campaign")}
                >
                  Campaign Team
                </button>
                <button
                  type="button"
                  data-active={teamMode === "boss"}
                  aria-pressed={teamMode === "boss"}
                  onClick={() => setTeamMode("boss")}
                >
                  Boss / Raid Team
                </button>
                <button
                  type="button"
                  data-active={teamMode === "pvp"}
                  aria-pressed={teamMode === "pvp"}
                  onClick={() => setTeamMode("pvp")}
                >
                  PvP Team
                </button>
              </div>
            </div>
            <TeamPanel key={teamMode} mode={teamMode} />
          </div>

          <section className={styles.panel}>
            <h2>◉ Investment Details</h2>
            <p>
              Establish an advancing 20s B1/B2 chain first. Spend on the main carry, then on buffs
              and cooldown skills that enable it. For a second or third team, prioritize unmet roles
              over duplicate investment. Skill targets below are suggested budgets, not proven
              breakpoints.
            </p>
            {buildPhase !== "Archive" ? (
              selected.profile ? (
                <section className={styles.editorialTeams}>
                  <h3>
                    {selected.name} · {selected.profile.phase}
                  </h3>
                  <p>
                    Priority: {selected.profile.priority} · Cost: {selected.profile.investment}
                  </p>
                  <p>
                    Budget S1/S2/Burst: {selected.profile.build.budget} · Target:{" "}
                    {selected.profile.build.target}
                  </p>
                  <p>Skill order: {selected.profile.build.order}</p>
                  <p>Equipment: {selected.profile.build.gear}</p>
                  <p>Cube: {selected.profile.build.cube}</p>
                  <p>{selected.profile.build.condition}</p>
                  {selected.favoriteItem ? (
                    <>
                      <p>{favoriteItemRequirements}</p>
                      <a href={favoriteItemGuideSource}>Favorite Item requirements and costs</a>
                    </>
                  ) : null}
                  <a href={selected.profile.source}>Skill evidence</a>
                </section>
              ) : (
                <p>
                  No reviewed spending guidance for this build. Preserve resources until its role
                  and conditions are checked.
                </p>
              )
            ) : null}
            {buildPhase === "Archive" ? (
              <>
                <div className={styles.metricRow}>
                  <span>Recorded Investment Cost</span>
                  <strong>{selected.investment}</strong>
                </div>
                {selected.skillInvestment ? (
                  <>
                    <h3>Archived Skill Investment</h3>
                    <div className={styles.skillGrid}>
                      <span>
                        Skill 1<br />
                        <strong>{skillLevels[0] ?? "—"}</strong>
                      </span>
                      <span>
                        Skill 2<br />
                        <strong>{skillLevels[1] ?? "—"}</strong>
                      </span>
                      <span>
                        Burst
                        <br />
                        <strong>{skillLevels[2] ?? "—"}</strong>
                      </span>
                    </div>
                    <div className={styles.metricRow}>
                      <span>Recorded skill order</span>
                      <strong>{selected.skillInvestment.priorityOrder}</strong>
                    </div>
                    <div className={styles.metricRow}>
                      <span>Recorded budget (S1 / S2 / Burst)</span>
                      <strong>{selected.skillInvestment.budget}</strong>
                    </div>
                  </>
                ) : null}
                {selected.overloadGearPriority.length > 0 ? (
                  <div className={styles.metricRow}>
                    <span>Recorded Overload priorities</span>
                    <strong>{selected.overloadGearPriority.join(" / ")}</strong>
                  </div>
                ) : null}
                {selected.cubeRecommendation.length > 0 ? (
                  <div className={styles.metricRow}>
                    <span>Cube</span>
                    <strong>{selected.cubeRecommendation.join(" / ")}</strong>
                  </div>
                ) : null}
                <div className={styles.metricRow}>
                  <span>Favorite Item / Treasure</span>
                  <strong>{selected.favoriteItem ? "Available" : "None"}</strong>
                </div>
              </>
            ) : null}
            {investmentNote ? (
              <section>
                <h3>Conditional investment guidance</h3>
                <p>{investmentNote.note}</p>
                <p>
                  <a href={investmentNote.source}>Mechanic or test evidence</a>
                </p>
              </section>
            ) : null}
          </section>

          <section id="reroll" className={styles.panel}>
            <h2>🎁 Reroll Guide</h2>
            <p>
              The tutorial excludes Pilgrims, Overspec, limited and collaboration units. The live
              probability list is authoritative.
            </p>
            <p>
              <a href={recruitGuideSource}>Recruitment rules reference</a>
            </p>
            <p>
              <a href={tutorialEligibilitySource}>Launch-pool candidate evidence</a>
            </p>
            <h3>Tutorial pool candidates (verify displayed probability list)</h3>
            <div className={styles.rerollRow}>
              {eligibleRerollCandidates.map((entry) => (
                <div key={entry.name}>
                  <CharacterAvatar name={entry.name} />
                  <strong>{entry.name}</strong>
                  <span>{entry.reason}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="wishlist" className={styles.panel}>
            <h2>◎ Wishlist Priority</h2>
            <p>
              First copy: prioritize missing roles. For the level-160 wall, focus on five SSRs close
              to three limit breaks.
            </p>
            <p>Favorite Items need two limit breaks, bond 30, SR doll 15 and a quest.</p>
            <p>
              <a href={progressionGuideSource}>Progression rules reference</a>
            </p>
            <p>
              Fill all 20 slots after 40 ordinary recruits: five each for Elysion, Missilis, Tetra,
              and Pilgrim/Overspec. These are role-based candidate plans; replace unavailable units
              with eligible units you own or need.{" "}
              <a href="https://nikke.gg/december-26-patch-notes/">Pool rules</a>.
            </p>
            <p>Overspec uses Pilgrim/Overspec slots, not manufacturer slots.</p>
            <p>New Player and General PvE intentionally share a role-first baseline.</p>
            <p>
              Pool evidence reviewed December 12, 2026.{" "}
              <a href="https://nikkers.cc/updates/2026-12-03">December 3 notice</a>
              {" · "}
              <a href="https://nikkers.cc/updates/2026-06-11">June 11 notice</a>
              {" · "}
              <a href="https://nikkers.cc/updates/2026-05-14">May 14 notice</a>
            </p>
            <div className={styles.panelTabs}>
              {["New Player", "General PvE", "Raid", "PvP"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  data-active={wishlist === tab}
                  aria-pressed={wishlist === tab}
                  onClick={() => setWishlist(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className={styles.editorialTeams}>
              {Object.entries(wishlistEntries).map(([manufacturer, names]) => (
                <article key={manufacturer}>
                  <strong>{manufacturer} · 5 slots</strong>
                  <p>{names.join(" · ")}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="methodology" className={styles.panel}>
            <h2>♜ Ranking Methodology</h2>
            <p>
              The Goddess of Victory NIKKE tier list evaluates character performance by game mode,
              team flexibility, investment requirements, and new-player value. SSS is a
              mode-defining option, SS a highly useful core, S a strong option, A a useful
              conditional option, B a niche option, C/D limited general value. E/F remain available
              in the archive. Each reviewed phase has separate evidence. Battle-supported still
              means an editorial grade; provisional grades are not established performance
              recommendations.
            </p>
            <div className={styles.panelTabs}>
              <button
                type="button"
                data-active={methodology === "campaign"}
                aria-pressed={methodology === "campaign"}
                onClick={() => setMethodology("campaign")}
              >
                Campaign
              </button>
              <button
                type="button"
                data-active={methodology === "boss"}
                aria-pressed={methodology === "boss"}
                onClick={() => setMethodology("boss")}
              >
                Boss / Raid
              </button>
              <button
                type="button"
                data-active={methodology === "pvp"}
                aria-pressed={methodology === "pvp"}
                onClick={() => setMethodology("pvp")}
              >
                PvP
              </button>
            </div>
            <ul className={styles.methodologyList}>
              {methodologyItems[methodology].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section id="changelog" className={styles.panel}>
            <h2>◴ Changelog / Tier History</h2>
            <p>
              Track NIKKE tier list changes, NIKKE character tier list reviews and ranking updates.
            </p>
            <div className={styles.changeList}>
              <div>
                <span>{catalogObservedOn}</span>
                <strong>Catalog and winter recruitment schedule</strong>
                <em>
                  Six additions; original E/F archive semantics restored; separate winter editorial
                  reviews, build conditions and evidence.
                </em>
              </div>
              <div>
                <span>{snapshotDate}</span>
                <strong>
                  {snapshotContextLabel} · {snapshotVersion}
                </strong>
                <em>
                  {snapshot.collected_characters} characters recorded across Campaign, Boss and PvP.
                </em>
              </div>
            </div>
          </section>

          <BannerPanel />

          <section className={styles.panel}>
            <h2>▤ Data Sources</h2>
            <p>
              Archive source log: {snapshotDate} · {snapshotVersion}. Winter editorial profiles link
              directly to individual skills and observed battle records. Unreviewed entries receive
              no winter grade.
            </p>
            <div className={styles.evidenceGrid}>
              {sourceSummary.map((source) => (
                <a key={source.url} href={source.url}>
                  {source.name}
                </a>
              ))}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

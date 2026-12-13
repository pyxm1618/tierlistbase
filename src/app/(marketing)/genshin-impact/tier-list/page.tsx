import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { routeRegistry } from "@/config/routes.config";
import {
  buildVersionReview,
  decisionTransitionStatus,
  versionReview,
  loadGenshinData,
  GenshinChanges,
  GenshinDecisionGuide,
  GenshinEditorial,
  presentArchivedCharacters,
  GenshinTierBoard,
  genshinHero as hero,
  genshinStyles as styles,
} from "@/modules/genshin-tier-list";
import { currentSeoEnvironment } from "@/platform/seo/environment-policy";
import { metadataForRoute } from "@/platform/seo/metadata";
import { webApplicationJsonLd } from "@/platform/seo/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForRoute(routeRegistry, "/genshin-impact/tier-list", currentSeoEnvironment());
}

export const dynamic = "force-dynamic";

const loadReviewedData = async () => {
  const result = await loadGenshinData();
  // A failed read must not become a cached unavailable page.
  if (result.status === "unavailable") throw new Error("Reviewed ranking data unavailable");
  return result;
};

const getCachedReviewedData = unstable_cache(
  loadReviewedData,
  ["tierlistbase-genshin-reviewed-data-v1"],
  { revalidate: 30 },
);

async function getReviewedData() {
  // E2E workers share one test server/database; bypass the shared data cache so fixture writes
  // cannot leak stale Genshin data across test files. Production keeps the existing 30s cache.
  return process.env.APP_ENV === "test" ? loadReviewedData() : getCachedReviewedData();
}

export default async function GenshinImpactTierListPage() {
  let result: Awaited<ReturnType<typeof loadGenshinData>>;
  try {
    result = await getReviewedData();
  } catch (error) {
    console.error("Genshin ranking read unavailable", error);
    result = { status: "unavailable" };
  }
  if (result.status === "unavailable")
    return (
      <main className={styles.page}>
        <div className={styles.shell}>
          <h1>Genshin Tier List</h1>
          <p role="status">
            Reviewed ranking data is currently unavailable. Please try again later.
          </p>
        </div>
      </main>
    );
  const { data } = result;
  const reviewCharacters = data.version === "7.1" ? buildVersionReview(data.characters) : null;
  const reviewDue =
    decisionTransitionStatus(
      { earliestEndUtc: versionReview.reviewByUtc, latestEndUtc: versionReview.reviewByUtc },
      new Date().toISOString(),
    ) !== "dated";
  const reviewLabel = `${versionReview.version} editorial review`;
  const reviewHeading = `Version ${versionReview.version} Editorial Review`;
  const archiveHeading = `Version ${data.version} Archive`;
  const snapshotHeading = `Version ${data.version} Snapshot · Endgame Overall Character Rankings`;
  const currentHeading = `${reviewHeading} · ${archiveHeading}`;
  const editionHeading = reviewCharacters ? currentHeading : snapshotHeading;
  const coverageCount = `${versionReview.assessed}/${versionReview.count}`;
  const coverageTitle = `${reviewHeading} · ${coverageCount} assessed combat entries`;
  const editorialCount = versionReview.assessed - versionReview.provisional;
  const reviewStatus = reviewDue
    ? "Historical reference — review required."
    : "Provisional grades require further evidence review.";
  const reviewDescription = [
    `${editorialCount} mechanics-based editorial; ${versionReview.provisional} provisional.`,
    "Unreviewed entries have no grade.",
    `Checked ${versionReview.checkedAt}; review checkpoint ${versionReview.reviewBy}.`,
    "Traveler forms are alternatives of one character, not separate team slots.",
    reviewStatus,
  ].join(" ");
  const reviewMethodology = [
    "Qualitative tiers weigh role utility, encounter fit, roster flexibility and investment cost.",
    "Cross-team enablers and multi-role supports occupy S tier; dedicated carries typically peak at A+.",
    "Mechanics-based judgments use linked references; provisional grades need further comparison.",
    "Neither is an independently measured damage ranking.",
  ].join(" ");
  return (
    <main className={styles.page}>
      <JsonLd
        value={webApplicationJsonLd({
          name: "Genshin Tier List",
          url: `${routeRegistry.site.canonicalOrigin}/genshin-impact/tier-list`,
          description:
            "Genshin Impact editorial character rankings with evidence status, investment advice, and version archives.",
        })}
      />
      <header className={styles.hero} data-ia-section="page-header">
        <Image
          src={hero}
          alt=""
          fill
          priority
          quality={90}
          sizes="(max-width: 600px) 560px, (max-width: 1820px) 100vw, 1820px"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} />
        <div className={styles.shell}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Genshin Impact</span>
            <span aria-hidden="true">›</span>
            <span>Tier List</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.titleGroup}>
              <div className={styles.gameBadge}>
                <span aria-hidden="true">✦</span>
                <strong>
                  Genshin
                  <br />
                  Impact
                </strong>
              </div>
              <div>
                <h1>Genshin Tier List</h1>
                <p>{editionHeading}</p>
                <p className={styles.subtitle}>
                  Use this Genshin Tier List to compare endgame characters under shared assumptions,
                  with tier explanations and linked evidence. Editorial and provisional grades are
                  not measured damage rankings.
                </p>
              </div>
            </div>
            <section
              className={styles.context}
              data-ia-section="ranking-context"
              aria-label="Ranking Context"
            >
              <div>
                <span>Snapshot Version</span>
                <strong>{data.version}</strong>
              </div>
              <div>
                <span>Ranking Data Captured</span>
                <strong>
                  <time dateTime={data.updatedAt}>{data.updatedAt.slice(0, 10)}</time>
                </strong>
              </div>
              <div>
                <span>Ranking Context</span>
                <strong>Endgame Overall</strong>
              </div>
              <div>
                <span>5★ Baseline</span>
                <strong>C0 / No Signature Weapon</strong>
              </div>
              <div>
                <span>4★ Baseline</span>
                <strong>C6 / Accessible 4★ Weapon</strong>
              </div>
              <div>
                <span>Main Reference Content</span>
                <strong>See character Best-use Context</strong>
              </div>
            </section>
          </div>
        </div>
      </header>
      <div className={styles.shell}>
        <div className={styles.mockNotice}>
          <strong>Archived Genshin Tier List Snapshot</strong>
          <span>
            Character rankings captured for Version {data.version}; this snapshot is not a
            live-version ranking.
          </span>
        </div>
        {reviewCharacters && (
          <div className={styles.mockNotice}>
            <strong>{coverageTitle}</strong>
            <span>{reviewDescription}</span>
            <span>{reviewMethodology}</span>
          </div>
        )}
        <GenshinTierBoard
          {...(reviewCharacters
            ? { reviewCharacters, reviewLabel, reviewDue, reviewBy: versionReview.reviewBy }
            : {})}
          characters={presentArchivedCharacters(data.version, data.characters)}
          changes={<GenshinChanges data={data} />}
        />
        <GenshinDecisionGuide />
        <GenshinEditorial data={data} />
      </div>
    </main>
  );
}

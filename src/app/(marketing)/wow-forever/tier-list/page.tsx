import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Image from "next/image";
import { wowClassFromQuery } from "@/modules/wow-vanguard";
import { JsonLd } from "@/components/seo/json-ld";
import { routeRegistry } from "@/config/routes.config";
import { getGameMetaBoardData, getRecentRatingChanges } from "@/modules/meta-board";
import {
  buildWowSpecs,
  getWowLiveBoards,
  summarizeWowStatus,
  WOW_LIVE_REVIEWED_AT,
  WowWorkspace,
  WowLiveDecisionGuide,
  WowRoleLinks,
  WowChanges,
  WowInsights,
  WowMethodology,
  WowSources,
  wowHero as hero,
  wowStyles as styles,
} from "@/modules/meta-board";
import { currentSeoEnvironment } from "@/platform/seo/environment-policy";
import { metadataForRoute } from "@/platform/seo/metadata";
import { webApplicationJsonLd } from "@/platform/seo/structured-data";

type PageProps = {
  searchParams: Promise<{
    role?: string;
    mode?: string;
    level?: string;
    build?: string;
    class?: string;
  }>;
};

type ValidWowRole = "dps" | "tank" | "healer";

function normalizeWowRole(role: string | undefined): ValidWowRole {
  return role === "tank" || role === "healer" || role === "dps" ? role : "dps";
}

export async function generateMetadata(): Promise<Metadata> {
  return metadataForRoute(routeRegistry, "/wow-forever/tier-list", currentSeoEnvironment());
}
const getWowPageData = unstable_cache(
  async (role: ValidWowRole) => {
    // Dungeon / Level 30 / stored Beta version remain fixed V1 snapshot dimensions.
    const data = await getGameMetaBoardData({
      gameSlug: "wow-forever",
      mode: "dungeon",
      role,
      levelCap: 30,
    });
    if (!data.hasData) {
      throw new Error("WoW ranking data unavailable");
    }
    const changes =
      data.activeContext && data.version
        ? await getRecentRatingChanges("wow-forever", 10, undefined, {
            rankingContextId: data.activeContext.id,
            toVersionId: data.version.id,
          })
        : [];
    return { data, changes };
  },
  ["tierlistbase-wow-page-data-v1"],
  { revalidate: 30 },
);

export default async function WowForeverTierListPage({ searchParams }: PageProps) {
  const route = routeRegistry.get("/wow-forever/tier-list");
  if (route.class !== "public_indexable") throw new Error("WoW tier list must be indexable");
  const { role, class: classQuery } = await searchParams;
  const selectedClass = wowClassFromQuery(classQuery);
  const targetRole = normalizeWowRole(role);

  let pageData: Awaited<ReturnType<typeof getWowPageData>>;
  try {
    pageData = await getWowPageData(targetRole);
  } catch {
    return (
      <div className={styles.pageBackground}>
        <main className={styles.page}>
          <section className={styles.context} aria-labelledby="wow-unavailable-heading">
            <h1 id="wow-unavailable-heading">{route.h1}</h1>
            <p role="status">WoW ranking data is currently unavailable. Please try again later.</p>
          </section>
          <WowLiveDecisionGuide />
        </main>
      </div>
    );
  }

  const { data, changes } = pageData;
  const specs = buildWowSpecs(data);
  const status = summarizeWowStatus(data, undefined, specs);
  // Conservative publication status also applies to every card and Detail, not only the Hero.
  for (const spec of specs) {
    if (status === "Stale") spec.status = "Stale";
    else if (status === "Preliminary" && spec.status === "Current") spec.status = "Preliminary";
  }
  const retrieved = specs
    .flatMap((spec) => (spec.retrievedAt ? [spec.retrievedAt] : []))
    .sort()
    .at(-1);
  let liveBoardCount = 0;
  try {
    liveBoardCount = getWowLiveBoards().length;
  } catch {
    liveBoardCount = 0;
  }
  const canonicalUrl = `${routeRegistry.site.canonicalOrigin}/wow-forever/tier-list`;
  return (
    <div className={styles.pageBackground}>
      <main className={styles.page}>
        <JsonLd
          value={webApplicationJsonLd({
            name: route.h1,
            url: canonicalUrl,
            description: route.description,
          })}
        />
        <header className={styles.hero} data-wow-hero>
          <Image
            src={hero}
            alt=""
            fill
            quality={85}
            sizes="(max-width: 767px) 640px, (max-width: 1640px) calc(100vw - 48px), 1592px"
            priority
            className={styles.heroImage}
          />
          <div className={styles.heroContent}>
            <div>
              <h1>{route.h1}</h1>
              <p className={styles.heroSubtitle}>
                Live Phase 2 (Level 60) Rankings &amp; Decision Guide · Level 30 Beta Archive Below
              </p>
              <p>
                This WoW Tier List covers live Phase 2 Level 60 dungeons, raids, leveling, races and
                PvP in World of Warcraft: Forever using Forever Logs data and mechanic reviews.
                Compare our WoW DPS Tier List alongside Tank, Healer and WoW Forever Tier List
                guidance, while the Level 30 Beta snapshot stays archived below.
              </p>
            </div>
            <dl className={styles.heroFacts}>
              <div>
                <dt>Live Phase / Level Cap</dt>
                <dd>Phase 2 · Level 60</dd>
              </div>
              <div>
                <dt>Live Forever Logs Scopes</dt>
                <dd>
                  {liveBoardCount > 0 ? `${liveBoardCount} Reviewed Scopes` : "Pending review"}
                </dd>
              </div>
              <div>
                <dt>Live Reviewed · UTC</dt>
                <dd>{WOW_LIVE_REVIEWED_AT}</dd>
              </div>
              <div>
                <dt>Beta Archive Below (Lv 30)</dt>
                <dd data-status={status}>
                  {status}
                  {retrieved ? ` · ${retrieved.slice(0, 10)}` : ""}
                </dd>
              </div>
            </dl>
          </div>
        </header>
        <WowLiveDecisionGuide />
        <section className={styles.context} aria-labelledby="wow-context-heading">
          <h2 id="wow-context-heading">Archived Beta Ranking Context</h2>
          <p>
            The archived WoW Tier List board below is fixed to the Dungeon, Level 30 Beta snapshot
            captured before launch ({data.version?.version ?? "Beta snapshot"}). Its scores describe
            the Beta environment only and remain separate from the live Level 60 boards above.
          </p>
          <dl>
            <div>
              <dt>Mode</dt>
              <dd>Dungeon</dd>
            </div>
            <div>
              <dt>Level Cap</dt>
              <dd>30 Beta</dd>
            </div>
            <div>
              <dt>Version</dt>
              <dd>Archived WoW Forever Beta snapshot</dd>
            </div>
          </dl>
          <WowRoleLinks
            availableRoles={data.availableRoles}
            currentRole={data.activeContext?.role}
            className={selectedClass ?? undefined}
          />
        </section>
        <WowWorkspace
          key={`${data.activeContext?.id ?? "none"}:${data.version?.id ?? "none"}:${selectedClass ?? "all"}`}
          initialClass={selectedClass ?? undefined}
          specs={specs}
        >
          <WowInsights specs={specs} changes={changes} />
          <WowChanges changes={changes} />
          <WowSources specs={specs} />
        </WowWorkspace>
        <WowMethodology />
      </main>
    </div>
  );
}

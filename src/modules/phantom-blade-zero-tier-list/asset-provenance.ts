export type PhantomBladeZeroAssetStatus = "verified_local" | "source_verified_binary_missing";

export type PhantomBladeZeroAssetProvenance = {
  readonly id: string;
  readonly entityId: string | null;
  readonly role: "hero" | "tier_icon";
  readonly required: "P0";
  readonly sourceUrl: string;
  readonly sourcePage: string;
  readonly sourceType: "official" | "public_verified_game_capture" | "user_provided_design_asset";
  readonly checkedAt: string;
  readonly originalDimensions: { readonly width: number; readonly height: number } | null;
  readonly outputDimensions: { readonly width: number; readonly height: number } | null;
  readonly sourceSha256: string | null;
  readonly sha256: string | null;
  readonly transform: string | null;
  readonly crop: string | null;
  readonly attribution: string;
  readonly status: PhantomBladeZeroAssetStatus;
  readonly localPath: string | null;
};

/**
 * Assets that still ship with the page.
 *
 * The 35 tier icons that used to sit here were copied from pbz.gg, a third-party
 * database, and reproduced S-GAME entity artwork. S-GAME publishes an official
 * media gallery labelled "official assets (c) S-GAME - editorial use"; pbz.gg is
 * not part of that grant, and the icons carried no licence of their own. They
 * were removed on 2026-11-30 and the ranking now renders letter tiles from the
 * entity name instead. Only the hero supplied by the site owner remains, and it
 * is flagged for a rights confirmation in the PR description.
 */
export const phantomBladeZeroAssetProvenance: readonly PhantomBladeZeroAssetProvenance[] = [
  {
    id: "hero",
    entityId: null,
    role: "hero",
    required: "P0",
    sourceUrl: "user-provided://phantom-blade-zero-final-hero",
    sourcePage: "Final design asset supplied for PR #117 closeout",
    sourceType: "user_provided_design_asset",
    checkedAt: "2026-11-03",
    originalDimensions: { width: 2048, height: 682 },
    outputDimensions: { width: 1280, height: 426 },
    sourceSha256: "30f73bce41c10f2f10ee827435c1891da2920ae6bf340cf2e0c93f1491179005",
    sha256: "8167d8d31e178cdf5634c1c130b7f5ac57e43fc7503486a86a8e4309cffc07a5",
    transform:
      "auto-orient; resize to 1280x426; strip metadata; WebP quality 48; responsive crop handled in CSS",
    crop: "responsive cover; desktop object-position 50% center; responsive object-position preserves right-side character; no text baked into image",
    attribution: "User-provided final Phantom Blade Zero hero artwork for PR #117 closeout",
    status: "verified_local",
    localPath: "/images/phantom-blade-zero/hero.webp",
  },
];

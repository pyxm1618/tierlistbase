import type { CSSProperties } from "react";

import { entityInitials, entityMonogramStyle } from "@/platform/presentation/entity-monogram";

import type { SinnerName } from "./data";
import styles from "./limbus-tier-list.module.css";

/**
 * Sinner tile.
 *
 * The twelve Sinner portraits were official Project Moon artwork, which the
 * Fanwork Guidelines do not license for an advertising-funded site (see
 * `artwork.ts`). Each Sinner now gets a letter tile: initials from the Sinner
 * name, colour from the same stable hash the AssetSlot uses, so the Sinner
 * columns, the Identity grid and the E.G.O matrix stay visually aligned without
 * shipping any publisher image.
 */

function monogramStyle(name: string): CSSProperties {
  const tile = entityMonogramStyle(name);
  return {
    backgroundColor: tile.background,
    borderColor: tile.borderColor,
    color: tile.color,
  };
}

export function SinnerPortrait({
  sinner,
  variant = "compact",
}: {
  sinner: SinnerName;
  variant?: "compact" | "identity" | "ego";
}) {
  return (
    <span
      aria-label={`${sinner} Sinner tile`}
      data-entity-tile="sinner"
      className={[
        styles.assetSlot,
        variant === "identity" ? styles.assetSlotWide : styles.assetSlotCompact,
        styles.assetMonogram,
        styles.sinnerMonogram,
      ].join(" ")}
      style={monogramStyle(sinner)}
    >
      <span aria-hidden="true">{entityInitials(sinner)}</span>
    </span>
  );
}

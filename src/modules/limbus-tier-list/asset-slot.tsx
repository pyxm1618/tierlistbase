import Image from "next/image";
import type { CSSProperties } from "react";

import { entityInitials, entityMonogramStyle } from "@/platform/presentation/entity-monogram";

import styles from "./limbus-tier-list.module.css";

/**
 * 槽位取图宽度：48w 覆盖 23–38px 槽位在 DPR 1，96w 覆盖 DPR 2。
 * 刻意不传 `sizes`：传了会让 Next 输出 16 条 srcSet，大幅膨胀 HTML。
 */
const SLOT_ART_SIZE = 48;

export type AssetSlotProps = {
  /** 已解析的同源图片 URL；缺省时渲染字母图块，不模糊匹配、不静默替换。 */
  src?: string | undefined;
  /** 相邻已有同名可见文本时传 ""，纯图标条则传资产名。 */
  alt?: string;
  /** 字母图块取自哪个实体名。缺省时用 `alt`，再缺省用 "ART"。 */
  label?: string;
  compact?: boolean;
  wide?: boolean;
};

function monogramStyle(label: string): CSSProperties {
  const tile = entityMonogramStyle(label);
  return {
    backgroundColor: tile.background,
    borderColor: tile.borderColor,
    color: tile.color,
  };
}

/**
 * Identity / E.G.O 素材槽位。
 *
 * wrapper 始终沿用 `assetSlot` + `assetSlotCompact|assetSlotWide`，有真实图片时
 * 只额外叠加 `sinnerIcon`（关掉斜纹红叉并换成实底），因此 38px / 82x94 / wide
 * 等既有尺寸与布局完全不变。
 *
 * 无图时不再显示 "ART / 素材缺失" 占位，而是渲染该实体的首字母图块：颜色由实体名
 * 稳定哈希得出，所以同一角色在列表、快捷选择与详情里始终同色。
 */
export function AssetSlot({ src, alt = "", label, compact = false, wide = false }: AssetSlotProps) {
  const className = [
    styles.assetSlot,
    compact ? styles.assetSlotCompact : "",
    wide ? styles.assetSlotWide : "",
    src ? styles.sinnerIcon : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (!src) {
    const source = label ?? alt ?? "ART";
    return (
      <span
        aria-label={alt || source}
        className={`${className} ${styles.assetMonogram}`}
        data-entity-tile="identity"
        style={monogramStyle(source)}
      >
        <span aria-hidden="true">{entityInitials(source)}</span>
      </span>
    );
  }

  return (
    <span className={className}>
      <Image
        src={src}
        alt={alt}
        width={SLOT_ART_SIZE}
        height={SLOT_ART_SIZE}
        loading="lazy"
        className={styles.sinnerIconImage}
      />
    </span>
  );
}

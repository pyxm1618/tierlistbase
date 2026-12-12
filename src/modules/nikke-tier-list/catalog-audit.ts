import type { Character } from "./data";

type ComparableCharacter = Pick<
  Character,
  | "name"
  | "rarity"
  | "burst"
  | "cooldown"
  | "element"
  | "classType"
  | "weapon"
  | "manufacturer"
  | "favoriteItem"
>;

const aliases: Record<string, string> = {
  "Asuka Shikinami Langley": "Asuka",
  "Mari Makinami Illustrious": "Mari",
  "Misato Katsuragi": "Misato",
  "Claire Redfield": "Claire",
  "Asuka Shikinami Langley: Wille": "Asuka: WILLE",
  "Little Mermaid (Siren)": "Little Mermaid",
  "Jill Valentine": "Jill",
  "Ada Wong": "Ada",
  "Chisato Nishikigi": "Chisato",
  "Takina Inoue": "Takina",
  "Queen (Makoto Niijima)": "Queen: Makoto Niijima",
  "Yukiko Amagi": "Yukiko",
};
const weapons: Record<string, string> = {
  "Assault Rifle": "AR",
  "Rocket Launcher": "RL",
  Shotgun: "SG",
  "Machine Gun": "MG",
  "Sniper Rifle": "SR",
  "Sub Machine Gun": "SMG",
};
const manufacturers: Record<string, string> = {
  "Tetra Line": "Tetra",
  "Missilis Industry": "Missilis",
};

// Parse only the data rows. Never evaluate or import the upstream JavaScript.
export function parseSdkCatalog(source: string) {
  const section = source.match(/const characters = \[\s*\n([\s\S]*?)\n\];/);
  if (!section?.[1]) throw new Error("Missing upstream catalog array");
  const seen = new Set<number>();
  return section[1]
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      if (!/^\s*\{ id: \d+,.*\},?\s*$/.test(line)) {
        throw new Error("Upstream catalog row format changed");
      }
      const get = (key: string) => {
        const match = line.match(new RegExp(`\\b${key}: "([^"]*)"`));
        if (!match) throw new Error(`Missing SDK field: ${key}`);
        return match[1] ?? "";
      };
      const name = get("name");
      const id = Number(line.match(/\{ id: (\d+),/)?.[1]);
      if (!name || !Number.isSafeInteger(id) || seen.has(id)) {
        throw new Error("Invalid or duplicate SDK row");
      }
      seen.add(id);
      const burst = get("burst");
      const cooldown = line.match(/\bcooldown: \{([^}]*)\}/)?.[1];
      if (cooldown === undefined) throw new Error("Missing SDK cooldown object");
      const baseStage = burst.split("-")[0];
      const seconds = cooldown.match(new RegExp(`"${baseStage}": (\\d+)`))?.[1];
      const conditionalStageOne = get("canChangeBurstStageThreeToOne") === "yes";
      const treasure = get("treasure");
      if (treasure !== "yes" && treasure !== "no") {
        throw new Error("Unknown SDK treasure value");
      }
      return {
        id,
        name,
        characterId: get("character_id"),
        dateAdded: get("dateAdded"),
        fields: {
          rarity: get("rarity"),
          burst: burst
            ? `Burst ${conditionalStageOne && burst === "III" ? "I/III" : burst.replaceAll("-", "/")}`
            : "",
          cooldown: seconds ? `${seconds}s` : "",
          element: get("element"),
          classType: get("class"),
          weapon: weapons[get("weapon")] ?? get("weapon"),
          manufacturer: manufacturers[get("manufacturer")] ?? get("manufacturer"),
          favoriteItem: treasure,
        },
      };
    });
}

export function compareSdkCatalog(
  rows: ReturnType<typeof parseSdkCatalog>,
  catalog: readonly ComparableCharacter[],
) {
  const index = new Map<string, ComparableCharacter>();
  for (const row of catalog) {
    const key = row.name.toLowerCase();
    if (index.has(key)) throw new Error(`Duplicate catalog name: ${row.name}`);
    index.set(key, row);
  }
  const found = new Set<string>();
  const records = rows.map((row) => {
    const local = index.get((aliases[row.name] ?? row.name).toLowerCase());
    if (!local) return { upstream: row.name, sdkId: row.id, status: "source-only" };
    if (found.has(local.name)) throw new Error(`Duplicate SDK match: ${local.name}`);
    found.add(local.name);
    const diffs = Object.entries(row.fields).flatMap(([field, sourceValue]) => {
      const localValue =
        field === "favoriteItem"
          ? local.favoriteItem
            ? "yes"
            : "no"
          : local[field as Exclude<keyof ComparableCharacter, "favoriteItem">];
      return !sourceValue || localValue !== sourceValue
        ? [{ field, local: localValue, source: sourceValue || null }]
        : [];
    });
    return {
      character: local.name,
      upstream: row.name,
      sdkId: row.id,
      characterId: row.characterId || null,
      dateAdded: row.dateAdded,
      checkedFields: Object.keys(row.fields),
      differences: diffs,
      status: diffs.length ? "review" : "match",
    };
  });
  return {
    sdkRows: rows.length,
    catalogRows: catalog.length,
    records,
    catalogOnly: catalog.filter((row) => !found.has(row.name)).map((row) => row.name),
  };
}

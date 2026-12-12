import { readFile } from "node:fs/promises";

import { compareSdkCatalog, parseSdkCatalog } from "../src/modules/nikke-tier-list/catalog-audit";
import { characters } from "../src/modules/nikke-tier-list/data";

// Read-only manual check: no API key, no source-code execution, and no automatic promotion.
const repo = "Sancti0n/nikke-utils";
const path = "src/data/characters.js";
const argument = process.argv[2];
const pinnedRevision = argument === "--revision" ? process.argv[3] : undefined;
if (argument === "--revision" && (!pinnedRevision || !/^[0-9a-f]{40}$/.test(pinnedRevision))) {
  throw new Error("Expected an immutable 40-character SDK revision");
}
const localFile = argument === "--revision" ? undefined : argument;
let source: string;
let revision: string;
if (localFile) {
  source = await readFile(localFile, "utf8");
  revision = "local-file";
} else {
  if (pinnedRevision) {
    revision = pinnedRevision;
  } else {
    const head = await fetch(`https://api.github.com/repos/${repo}/commits/main`, {
      signal: AbortSignal.timeout(15000),
    });
    if (!head.ok) throw new Error(`SDK revision request failed: ${head.status}`);
    const result = (await head.json()) as { sha?: string };
    if (!result.sha || !/^[0-9a-f]{40}$/.test(result.sha)) {
      throw new Error("Unexpected SDK revision");
    }
    revision = result.sha;
  }
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/${revision}/${path}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`SDK source request failed: ${response.status}`);
  source = await response.text();
}
const report = compareSdkCatalog(parseSdkCatalog(source), characters);
console.log(JSON.stringify({ revision, checkedOn: new Date().toISOString(), ...report }, null, 2));

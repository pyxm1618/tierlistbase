import { characters, type ModeKey } from "../src/modules/nikke-tier-list/data";
import {
  editorialDate,
  editorialUpdate,
  editorialProfiles,
  getEditorialGrade,
} from "../src/modules/nikke-tier-list/editorial-data";

const modes: ModeKey[] = ["campaign", "boss", "pvp"];
const byMode = modes.map((mode) => {
  const rows = characters.map((character) => ({
    name: character.name,
    grade: getEditorialGrade(character.name, mode, "Reviewed build", character.favoriteItem),
  }));
  return {
    mode,
    editorial: rows.filter((row) => row.grade?.kind === "Editorial").length,
    battleSupported: rows.filter((row) => row.grade?.kind === "Battle-supported").length,
    provisional: rows.filter((row) => row.grade?.kind === "Provisional").map((row) => row.name),
    unreviewed: rows.filter((row) => !row.grade).map((row) => row.name),
  };
});
const allGrades = editorialProfiles.flatMap((profile) => profile.grades);
console.log(
  JSON.stringify(
    {
      editorialDate,
      editorialUpdate,
      catalogCount: characters.length,
      favoriteItemCount: characters.filter((character) => character.favoriteItem).length,
      stateCount: editorialProfiles.length,
      stateModeGradeCount: allGrades.length,
      evidence: {
        editorial: allGrades.filter((grade) => grade.kind === "Editorial").length,
        battleSupported: allGrades.filter((grade) => grade.kind === "Battle-supported").length,
        provisional: allGrades.filter((grade) => grade.kind === "Provisional").length,
      },
      byMode,
      limitations:
        "Editorial grades are judgments. Observed records support conditional usage, not controlled roster-wide comparisons.",
    },
    null,
    2,
  ),
);

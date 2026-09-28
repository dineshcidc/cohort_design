import { ALL_COHORTS, COHORT_DETAIL } from "../cohorts/demoData";
import { SEASONS, parseTerm } from "../cohorts/terms";
import { SITE_NAMES } from "../setup/sites";
import { isExampleProgram, programmeName, programmeRows } from "../setup/programmes";

/* ============================================================================
   REPORTS — THE FILTERS, AND THEY ARE THE SAME ON EVERY REPORT
   ----------------------------------------------------------------------------
   Four reports, one filter vocabulary. Dinesh, 2026-09-16: "indha A2 maari
   thaan remaining card-kaana report page, we keep same style but data thaan
   maarum."

   🔑 So the filters are defined ONCE here rather than per report. Four screens
   each declaring their own Program select is four places for the program
   list to fall behind #43, and a report menu whose filters disagree with the
   product is a report menu nobody can defend a number from.

   ── EVERY OPTION IS DERIVED, NONE IS TYPED ──────────────────────────────
   Programs come from `programmeRows()`, sites from `sites.js`, intake terms
   from the cohorts that exist. Add a program at #45 and it appears in every
   report's filter without anybody remembering to come here.

   ⚠️ WHICH ALSO MEANS A FILTER CAN BE EMPTY, and that is honest: a college
   with one campus should not be offered a Site filter with one option and an
   "All". `optionsFor` returns the list and the screen decides; `USABLE` below
   is the rule it decides by.

   ── 🔴 WHAT IS NOT HERE, AND WILL NOT BE ────────────────────────────────
   A DATE RANGE. Every report in this menu is built from terms, and the app
   has no term dates — a semester is "Summer 2026", not a span of days. A date
   picker would invite a question the data cannot answer, and the answer it
   gave would be a guess with a regulator's name on it.

   Also absent, for the same reason: faculty, demographics, funding. None of
   them exists in the schema, and a greyed-out control is a promise.
   ========================================================================= */

/* A cohort's program as the filter names it — the same pairing #43 uses for
   a row id, so the two can never drift into naming programs differently. */
const programmeKey = (programme, track) =>
  `${programme}|${track ?? ""}`;

export const cohortProgrammeKey = (cohort) =>
  programmeKey(cohort.program, cohort.track);

/* ⚠️ THE SAME KEY FROM A PROGRAM ROW, WHICH SPELLS THE FIELD DIFFERENTLY.
   A cohort has `program`; #43's row has `programme`. Passing a program row
   to `cohortProgrammeKey` reads `undefined` for the family and quietly
   produces "|Traditional" — a key that matches nothing, so a lookup returns
   no row and the screen shows a program with no name rather than an error.

   Two functions because the two shapes are real, named so a caller cannot
   pick the wrong one by accident. */
export const programmeRowKey = (row) =>
  programmeKey(row.programme, row.track);

/* Newest intake first: a Director filtering by intake is far more often
   asking about the cohort that just started than the one from 2023. */
function intakeTerms() {
  const seen = new Set();
  for (const c of ALL_COHORTS) {
    const term = COHORT_DETAIL[c.id]?.intakeTerm;
    if (term) seen.add(term);
  }
  /* `terms.js` keeps its own term-to-integer helper private, so the ordering
     is rebuilt from the exported `SEASONS` rather than reaching in. One array,
     two readers — the sequence Spring · Summer · Fall is the fact, and it is
     exported precisely so nobody hard-codes it again. */
  const rank = (label) => {
    const t = parseTerm(label);
    return t ? t.year * 3 + SEASONS.indexOf(t.season) : -1;
  };

  return [...seen].sort((a, b) => rank(b) - rank(a));
}

/* ── THE CATALOGUE ───────────────────────────────────────────────────────
   `all` is the label the empty value takes, and it is written out per filter
   rather than being a shared "All" — "All programs" and "Both sites" are
   the sentences a person would say, and one generic "All" on four controls
   reads as a form that could not be bothered. */
export function filterCatalogue() {
  return {
    programme: {
      label: "Program",
      all: "All programs",
      /* 🔴 `programmeName`, NOT `family + track` — fixed the first time this
         list was printed. Two of the six programs have no track, so joining
         the family and the track gave ADN Transition and the example program the
         same label: "ADN", twice, with different values behind them. A filter
         with two identical options is a filter nobody can use, and it would
         have looked like a duplicate row rather than a naming bug.

         🔑 It is also the rule this file already claims to follow: #43 names
         a program, and every other screen asks it rather than re-deriving
         the name from its parts. */
      /* Not the example program — no cohort can be on it (Betty, Q6). */
      options: programmeRows()
        .filter((p) => !isExampleProgram(p))
        .map((p) => ({
        value: programmeKey(p.programme, p.track),
        label: programmeName(p),
      })),
    },
    site: {
      label: "Site",
      all: "All sites",
      options: SITE_NAMES.map((name) => ({ value: name, label: name })),
    },
    intake: {
      label: "Intake term",
      all: "All intakes",
      options: intakeTerms().map((t) => ({ value: t, label: t })),
    },
    status: {
      label: "Cohort status",
      all: "In progress and graduated",
      /* The client's own two words, and the same pair #9's lens uses. A third
         "All" option would be what the empty value already is. */
      options: [
        { value: "flight", label: "In progress" },
        { value: "graduated", label: "Graduated" },
      ],
    },
  };
}

/* A filter earns its control when it can actually divide the data. One option
   plus "All" is a control whose two settings return the same rows — furniture
   that a reader has to rule out before getting to the ones that matter. */
export const USABLE = (filter) => filter.options.length > 1;

export const BLANK_FILTERS = {
  programme: "",
  site: "",
  intake: "",
  status: "",
};

/* ── APPLYING THEM ───────────────────────────────────────────────────────
   One function, taking cohorts, because every report in this menu starts from
   a set of cohorts — progression counts their terms, outcomes reads their
   graduates, attrition reads their exits, enrolment counts their students.

   Empty string means "not filtered", never "matches nothing". */
export function cohortsMatching(values, cohorts = ALL_COHORTS) {
  return cohorts.filter((c) => {
    if (values.programme && cohortProgrammeKey(c) !== values.programme) return false;
    if (values.site && c.site !== values.site) return false;
    if (values.status && c.status !== values.status) return false;
    if (values.intake && COHORT_DETAIL[c.id]?.intakeTerm !== values.intake) return false;
    return true;
  });
}

/* ── THE FILTER SET, IN WORDS ────────────────────────────────────────────
   🔑 This is the most load-bearing function in the file, and it is here rather
   than in a component because THREE places have to say the same sentence and
   they must never disagree:

     the saved report's own name in the list
     the heading of the generated report
     the line inside the downloaded CSV

   A file that says "Term progression" without saying it was filtered to
   Martin is a file somebody will read as the whole college. That is not a
   cosmetic failure — it is a wrong figure with a college's name on it. */
export function describeFilters(values) {
  const cat = filterCatalogue();
  const parts = [];

  for (const key of ["programme", "site", "intake", "status"]) {
    const value = values[key];
    if (!value) continue;
    const found = cat[key].options.find((o) => o.value === value);
    if (found) parts.push(found.label);
  }

  /* "Everything" rather than an empty string: a report with no filters has
     been read as "the filters failed to save" at least once in every product
     that left the line blank. */
  return parts.length ? parts.join(" · ") : "Everything";
}

/* ── 🆕 EVERY FILTER, SET OR NOT — 2026-09-16, Dinesh ────────────────────
   `describeFilters` gives the short name a saved row is listed under:
   "Martin". That is right for a list and wrong on the report itself, because
   it says what WAS narrowed and nothing about what was not.

   🔑 A filed report has to answer both. "Martin" leaves a reader to assume
   the program filter — and assuming wrong is how a campus figure gets read
   as a college figure. So the report prints all four lines, including the
   ones that say "All programs", and the CSV carries the same four.

   Returned in the order the filters are drawn, so the record and the form
   read the same way round. */
export function filterDetail(values, keys = ["programme", "site", "intake", "status"]) {
  const cat = filterCatalogue();

  return keys.map((key) => {
    const filter = cat[key];
    const chosen = filter.options.find((o) => o.value === values[key]);
    return {
      key,
      label: filter.label,
      /* The filter's own "all" wording rather than a shared em dash: "All
         programs" is a statement about the report, "—" is a blank. */
      value: chosen ? chosen.label : filter.all,
      /* So the report can show at a glance which lines actually narrowed
         anything, without the reader comparing eight strings. */
      narrowed: Boolean(chosen),
    };
  });
}

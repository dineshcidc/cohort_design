import { useSyncExternalStore } from "react";

/* ============================================================================
   NCLEX LICENSURE — each graduate's result, and the cohort figures from them

   Client Q13, asked 2026-09-04 and answered 2026-09-09: YES, Easy Cohort holds
   these. Her Program Data workbook leaves three lines blank under every
   graduating cohort — tested, passed, pass rate — and those blanks were the
   reason to build this rather than evidence it was out of scope.

   ── 🔴 ONE RESULT PER STUDENT, NOT THREE NUMBERS PER COHORT ─────────────
   Betty, design review 2026-09-28, question 3:

     "On the Progression Tracker page, for each cohort, may we add a column
      for their respective NCLEX outcome, pass or fail (P/F) and a place to
      enter or select which attempt it is for the student. For example, P –
      1st attempt or F – 1st attempt, P – 3rd attempt, etc. This way the NCLEX
      data stays with the cohort."

   Until then this file held three TYPED figures per cohort — sat, confirmed,
   passed first time — entered on the cohort's Overview card. Her Q13 answer
   had already said the Board's reports list STUDENTS; we had summed them into
   a cohort total, and she wants the students back.

   So the stored fact is now one per graduate — the LATEST result she knows:

       { result: "P" | "F", attempt: 1, 2, 3 … }        shown as "P – 1st"

   and every cohort figure is COUNTED from those, never typed:

       sat           graduates with a result
       passedFirst   of those, "P – 1st"
       first-time pass rate  =  passedFirst / sat

   🔑 ONE CELL IS ENOUGH TO KNOW THE FIRST ATTEMPT. NCLEX is not retaken after
   a pass, so "P – 3rd" says the first two were fails, and "F – 2nd" says the
   first was too. A first-time pass is exactly "P – 1st" — which is the figure
   ACEN asks for ("80% or greater for all first-time test takers"), and the
   reason there is no second column for the attempt history.

   🔑 AND THERE IS ONE PLACE TO TYPE IT. The Tracker's NCLEX column is where a
   result is entered; the cohort's Overview card, the Dashboard's queue row and
   the Cohort outcomes report all read these counts. Two places to type the
   same figure is two figures.

   ⚠️ "CONFIRMED BY THE BOARD" IS GONE. The three-figure card separated who had
   sat (monthly report) from who the January report had confirmed. With a
   result per student, Betty enters a result when she has one — a graduate
   without a result is simply "no result yet", whichever report is late.
   `confirmed` is still returned, equal to `sat`, so the report columns that
   read it keep working.

   ── ⚠️ WHAT IS STILL OPEN: THE THRESHOLD ────────────────────────────────
   "Against the expected level of achievement" means there IS a benchmark, and
   she did not say what it is. So the rate is printed plain, with no colour and
   no verdict — the same rule #10 applies to progression.

   ── AND WHY THIS IS ITS OWN MODULE ──────────────────────────────────────
   #11's cohort Overview draws the card; #7's Dashboard counts the cohorts
   still missing results; #8's Tracker enters them. `cohorts/demoData.js`
   already imports from `dashboard/demoData.js`, so this file imports no
   demo data — the seed below carries each student's cohort itself.

   ── IN MEMORY ONLY — the same prototype call every store here makes ─────
   A refresh returns the demo. The developer adds persistence here: a
   `nclex_result` row per student — result, attempt, and who entered it when.
   ========================================================================= */

/* The attempts a result can name. NCLEX allows retakes well past five; five
   covers every case a nursing office sees, and the list is one line to grow. */
export const NCLEX_ATTEMPTS = [1, 2, 3, 4, 5];

const ORDINAL = { 1: "1st", 2: "2nd", 3: "3rd" };
export const ordinal = (n) => ORDINAL[n] ?? `${n}th`;

/* "P – 1st". Her own notation, from the question, so the cell reads the way
   she wrote it. */
export const nclexLabel = (r) => (r ? `${r.result} – ${ordinal(r.attempt)}` : "");

/* "P1" ⇄ { result: "P", attempt: 1 } — the compact form a select's value and
   the seed use. */
export const nclexCode = (r) => (r ? `${r.result}${r.attempt}` : "");
export const parseNclex = (code) => {
  const m = /^([PF])(\d+)$/.exec(code ?? "");
  return m ? { result: m[1], attempt: Number(m[2]) } : null;
};

/* ── ⚠️ DEMO RESULTS — every value invented ──────────────────────────────
   The same totals the three-figure card showed, so every figure on every
   screen stays where it was: 31 of 36, 13 of 14, 11 of 12, and 0825 PN p.m.
   with nothing entered — the empty state, and the Dashboard's queue row.
   A student not listed has no result yet. Client Q8 is "start fresh", so a
   real installation starts with none of this. */
const SEED = {
  /* 38 walked. 36 have a result: 31 P – 1st, three passed on a 2nd attempt,
     one on a 3rd, one failed their 1st. Two have not sat yet. */
  "0525-rn-trad":
    "20255351 P1 20255386 P1 20255470 P1 20255309 P1 20255519 P1 20255547 P1 20255393 P1 " +
    "20255372 P1 20255526 P1 20255463 P1 20255442 P1 20255330 P1 20255554 P1 20255407 P1 " +
    "20255456 P1 20255435 P1 20255498 P1 20255491 P1 20255358 P1 20255428 P1 20255533 P1 " +
    "20255421 P1 20255379 P1 20255316 P1 20255561 P1 20255449 P1 20255484 P1 20255400 P1 " +
    "20255477 P1 20255512 P1 20255414 P1 20255323 P2 20255365 P2 20255505 P2 20255540 P3 " +
    "20255344 F1",
  /* 14 walked, all with a result. One passed on the 2nd attempt. */
  "0525-rn-mob":
    "20255575 P1 20255596 P1 20255624 P1 20255659 P1 20255617 P1 20255589 P1 20255631 P1 " +
    "20255638 P1 20255610 P1 20255582 P1 20255652 P1 20255666 P1 20255645 P1 20255603 P2",
  /* 14 walked, 12 with a result: 11 P – 1st, one failed their 1st. */
  "0825-pn-bibb":
    "20255141 P1 20255190 P1 20255197 P1 20255134 P1 20255127 P1 20255169 P1 20255162 P1 " +
    "20255204 P1 20255120 P1 20255155 P1 20255148 P1 20255183 F1",
  "0825-pn-pm": "",
};

function seeded() {
  const results = {};
  for (const [cohortId, text] of Object.entries(SEED)) {
    const parts = text.split(/\s+/).filter(Boolean);
    for (let i = 0; i < parts.length; i += 2) {
      results[parts[i]] = { cohortId, ...parseNclex(parts[i + 1]) };
    }
  }
  return results;
}

let state = { results: seeded() };
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getSnapshot = () => state;

/* Subscribed by every screen that shows a count, so a result saved on the
   Tracker is already on the cohort's card when she goes to look. */
export const useLicensure = () =>
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

export const nclexFor = (studentId) => state.results[studentId] ?? null;

/* Several at once — the Tracker saves a whole column's worth together. A
   `null` result clears the student back to "no result yet". */
export function saveNclex(entries) {
  const results = { ...state.results };
  for (const { studentId, cohortId, result } of entries) {
    if (result) results[studentId] = { cohortId, ...result };
    else delete results[studentId];
  }
  state = { results };
  for (const listener of listeners) listener();
}

/* How each cohort reads in a sentence. It sits here rather than being derived
   from an id or looked up in `ALL_COHORTS`, because the Dashboard's queue row
   needs it and `cohorts/demoData.js` already imports from
   `dashboard/demoData.js` — a lookup would close that loop. Four hand-written
   strings against a cycle is the cheaper trade. */
export const LICENSURE_LABEL = {
  "0525-rn-trad": "0525 ADN · Traditional",
  "0525-rn-mob": "0525 ADN · Mobility/Transition",
  "0825-pn-bibb": "0825 PN · Bibb",
  "0825-pn-pm": "0825 PN · p.m.",
};

const resultsOf = (cohortId) =>
  Object.values(state.results).filter((r) => r.cohortId === cohortId);

/* Graduated cohorts with no result entered for anybody — the queue row. */
export const missingLicensure = () =>
  Object.keys(LICENSURE_LABEL).filter((id) => resultsOf(id).length === 0);

/* `walked` is passed in rather than looked up — everyone who graduated, which
   is the original-intake graduates PLUS reinstated joiners who finished
   alongside them. It is NOT `cohort.graduates`: that field is the completion
   rate's numerator and deliberately excludes joiners (Client Q16). A joiner
   who graduates still sits NCLEX, so using it here would quietly shrink the
   denominator of a regulatory figure. */
export function licensureFor(cohortId, walked) {
  const results = resultsOf(cohortId);
  if (results.length === 0) return { entered: false, walked };

  const sat = results.length;
  const passedFirst = results.filter((r) => r.result === "P" && r.attempt === 1).length;
  const passedLater = results.filter((r) => r.result === "P" && r.attempt > 1).length;
  const failed = results.filter((r) => r.result === "F").length;

  return {
    entered: true,
    walked,
    sat,
    /* Kept, equal to `sat` — see the header. */
    confirmed: sat,
    passedFirst,
    passedLater,
    failed,
    notSat: Math.max(0, walked - sat),
    rate: sat > 0 ? Math.round((passedFirst / sat) * 100) : null,
  };
}

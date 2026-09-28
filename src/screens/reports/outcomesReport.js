import { ALL_COHORTS, COHORT_DETAIL } from "../cohorts/demoData";
import { licensureFor } from "../cohorts/licensure";
import { cohortsMatching } from "./reportFilters";

/* ============================================================================
   #28 COHORT OUTCOMES — completion, and how the graduates did on the NCLEX
   ----------------------------------------------------------------------------
   Two halves of one question — *what happened to the cohorts that finished?* —
   and they are one report rather than two because they share a row. Every
   figure here belongs to one graduated cohort, so a reader comparing
   completion against pass rate reads across a line instead of across a screen.

   ── 🔴 GRADUATED COHORTS ONLY, AND THE STATUS FILTER GOES WITH THAT ─────
   Completion is measured when a cohort finishes; a cohort still running has
   neither an on-time count nor an NCLEX sitting. So this report starts from
   the graduated ones and the "Cohort status" filter is not offered — it would
   be a control whose two settings return the same rows, which is the rule
   `reportFilters.js` already states.

   ── 🔑 THE ACEN DEFINITION, AND IT IS NOT "GRADUATES ÷ INTAKE" ──────────
   ACEN's own words: the completion rate is the share of students who complete
   "in the advertised program length (i.e., on-time)". Three consequences, all
   of them already settled elsewhere in this product and all of them read from
   there rather than re-derived here:

     the denominator is the CENSUS headcount, not the roster       (#11)
     a student who takes seven terms to finish a five-term
       program has completed but NOT completed on-time           (#13)
     a reinstated joiner belongs to the cohort they STARTED in,
       so they are excluded from this one's rate                   (Q15, Q16)

   `cohort.graduates` is already that number — the on-time, original-intake
   count — because #13 captured it at the moment of graduation. This report
   does not recompute it. A report that worked out its own completion rate
   would eventually disagree with the cohort page it came from, and nobody
   could say which was right.

   ── ⚠️ AND THE NCLEX DENOMINATOR IS A DIFFERENT NUMBER ──────────────────
   The trap on this screen. The pass rate divides by graduates WITH A RESULT
   (entered per student on the Tracker, `licensure.js`), and it
   counts everybody who walked — including the reinstated joiners the
   completion rate excludes. A joiner who graduates sits the exam like anyone
   else, so using `cohort.graduates` here would quietly shrink the denominator
   of a figure that goes to ACEN. `OverviewTab` made the same note when it
   drew this for one cohort; the expression is copied from it deliberately.
   ========================================================================= */

export const OUTCOMES_COLUMNS = [
  { key: "cohort", label: "Cohort", align: "left" },
  { key: "intake", label: "Intake", align: "left" },

  /* Three under one banner, because "Rate" on its own beside another "Rate"
     four columns later is how two different measures get read as one. */
  { key: "census", label: "Census", align: "right", group: "Completion" },
  { key: "onTime", label: "On time", align: "right", group: "Completion" },
  { key: "completion", label: "Rate", align: "right", group: "Completion", percent: true },

  /* 🔴 ONE COLUMN WHERE THERE WERE TWO — 2026-09-28. "Sat" and "Results in"
     were the monthly and the January report. With a result per student on
     the Tracker (Betty, design review Q3), a graduate has a result or not,
     and the two columns would always print the same number. */
  { key: "sat", label: "With a result", align: "right", group: "NCLEX" },
  { key: "passedFirst", label: "Passed first time", align: "right", group: "NCLEX" },
  { key: "passRate", label: "Rate", align: "right", group: "NCLEX", percent: true },
];

/* The same four-part identity #9 settled on, written flat because a report row
   cannot carry a component. */
function cohortLabel(cohort) {
  return [cohort.code, cohort.program, cohort.track, cohort.site, cohort.sitting]
    .filter(Boolean)
    .join(" · ");
}

export function outcomesReport(values) {
  /* Graduated first, then the filters — so a filter set that names an
     in-progress cohort returns nothing rather than a row of dashes. */
  const graduated = ALL_COHORTS.filter((c) => c.status === "graduated");
  const cohorts = cohortsMatching(values, graduated);

  const waiting = [];

  const rows = cohorts.map((cohort) => {
    const detail = COHORT_DETAIL[cohort.id];
    /* EVERYONE WHO WALKED — see the header. Not `cohort.graduates`. */
    const walked = cohort.graduates + (detail?.reinstated ?? 0);
    const licensure = licensureFor(cohort.id, walked);

    if (!licensure.entered) waiting.push(cohortLabel(cohort));

    return {
      cohort: cohortLabel(cohort),
      intake: detail?.intakeTerm ?? "—",
      census: cohort.census,
      onTime: cohort.graduates,
      /* Recomputed from the two figures beside it rather than read from
         `cohort.completion`, so a reader can check the row's own arithmetic.
         The two agree — that they do is what says the stored field is right. */
      completion:
        cohort.census > 0
          ? Math.round((cohort.graduates / cohort.census) * 100)
          : null,

      /* ⚠️ `null`, not 0, where nobody has entered the figures. The result
         view prints an em dash for null; a zero here would read as "nobody
         passed", which is the opposite of "we have not been told yet". */
      sat: licensure.entered ? licensure.sat : null,
      confirmed: licensure.entered ? licensure.confirmed : null,
      passedFirst: licensure.entered ? licensure.passedFirst : null,
      passRate: licensure.entered ? licensure.rate : null,
    };
  });

  /* ── THE TOTAL ROW ─────────────────────────────────────────────────────
     ⚠️ Both rates are summed first and divided once. Averaging percentages
     would give a 12-student cohort the same weight as a 54-student one, which
     is how a report ends up claiming 88% while the largest intake is at 67%.

     And the NCLEX total skips the cohorts with no figures entirely — summing
     `null` as zero would put them in the denominator as failures. */
  const sum = (key) => rows.reduce((a, r) => a + (r[key] ?? 0), 0);
  const census = sum("census");
  const onTime = sum("onTime");
  const confirmed = sum("confirmed");
  const passedFirst = sum("passedFirst");
  const withLicensure = rows.filter((r) => r.confirmed !== null).length;

  const totals =
    rows.length > 0
      ? {
          /* "Total", as on every report — Betty, design review Q4. */
          cohort: "Total",
          intake: "",
          census,
          onTime,
          completion: census > 0 ? Math.round((onTime / census) * 100) : null,
          sat: withLicensure > 0 ? sum("sat") : null,
          confirmed: withLicensure > 0 ? confirmed : null,
          passedFirst: withLicensure > 0 ? passedFirst : null,
          passRate:
            confirmed > 0 ? Math.round((passedFirst / confirmed) * 100) : null,
        }
      : null;

  return { columns: OUTCOMES_COLUMNS, rows, totals, waiting };
}

export function outcomesScope(values) {
  const { rows, waiting } = outcomesReport(values);

  return {
    ready: rows.length > 0,
    summary:
      rows.length === 0
        ? "No graduated cohorts match these filters"
        : `${rows.length} graduated cohort${rows.length === 1 ? "" : "s"}`,
    /* ⚠️ Said before generating, not after. A Director who expects four
       pass rates and finds three assumes the report is broken; told first,
       she knows it is a figure somebody still has to enter — and #7's queue
       is where she clears it. */
    note:
      waiting.length > 0
        ? `${waiting.length} cohort${waiting.length === 1 ? "" : "s"} still waiting on NCLEX results — completion is shown, the pass rate is not.`
        : null,
  };
}

import { ABN_DUE, ABN_REPORTS, abnDueYear } from "../../../config/abn";
import {
  peekAbnState,
  progressFor,
  reportFor,
  submissionFor,
  yearsHeld,
} from "./abnStore";

/* ============================================================================
   ABN — WHICH YEARS EXIST, AND HOW FAR EACH REPORT HAS GOT
   ----------------------------------------------------------------------------
   The ACEN list's twin (`acenYears.js`), with differences that come straight
   from ABN's instructions and Betty's answers:

     🟢 "Reporting Period: October 1, 20XX, through September 30, 20XX."
        A FISCAL year, not ACEN's July–June. FY 2026 is October 2025 to
        September 2026, and the label always spells both ends out. Betty
        confirmed it, 2026-09-28 (question 5).

     🔴 THREE REPORTS A YEAR — ADN, PN Martin, PN Bibb (`config/abn.js`).
        Until Betty's answer to question 2 a year was one row of progress.
        It is now three, each with its own progress and its own "sent" — the
        way ACEN's year holds a worksheet per program type.

     🔴 DUE THE APRIL AFTER, TWO WEEKS — question 5. Not "October + 30 days".

   ── THE OPEN YEAR IS A CONSTANT ─────────────────────────────────────────
   For the reason `acenYears.js` gives: a report year exists because the
   regulator asked for it, not because a clock ticked over.
   ========================================================================= */

export const CURRENT_ABN_YEAR = 2026;

export function abnPeriod(year) {
  return {
    kind: "Fiscal year",
    label: `October 1, ${year - 1} – September 30, ${year}`,
    from: `${year - 1}-10-01`,
    to: `${year}-09-30`,
    due: `${ABN_DUE.month} ${abnDueYear(year)}`,
  };
}

function reportRow(s, year, report) {
  const submission = submissionFor(s, year, report.id);
  const progress = progressFor(s, year, report.id);
  const touched =
    Object.keys(reportFor(s, year, report.id).answers).length > 0 || progress.done > 0;

  return {
    ...report,
    state: submission ? "sent" : touched ? "progress" : "none",
    sentOn: submission?.sentOn ?? null,
    progress,
  };
}

export function abnYearRows() {
  const s = peekAbnState();

  const years = [...new Set([CURRENT_ABN_YEAR, ...yearsHeld(s)])].sort((a, b) => b - a);

  return years.map((year) => {
    const reports = ABN_REPORTS.map((report) => reportRow(s, year, report));
    const sent = reports.filter((r) => r.state === "sent");

    return {
      year,
      period: abnPeriod(year),
      reports,
      /* The YEAR is sent when all three are. One or two sent is still a
         year in progress — and the rows say which. */
      state:
        sent.length === reports.length
          ? "sent"
          : reports.some((r) => r.state !== "none")
            ? "progress"
            : "none",
      /* The last of the three, since that is the day the year was done. */
      sentOn:
        sent.length === reports.length
          ? sent.map((r) => r.sentOn).sort().at(-1)
          : null,
      isOpen: year === CURRENT_ABN_YEAR,
    };
  });
}

export const abnYearKnown = (year) =>
  abnYearRows().some((row) => row.year === year);

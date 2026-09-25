import { peekAbnState, progressFor, reportFor, submissionFor } from "./abnStore";

/* ============================================================================
   ABN — WHICH YEARS EXIST, AND HOW FAR EACH HAS GOT
   ----------------------------------------------------------------------------
   The ACEN list's twin (`acenYears.js`), with two differences that come
   straight from ABN's instructions:

     🟢 "Reporting Period: October 1, 20XX, through September 30, 20XX."
        A FISCAL year, not ACEN's July–June. FY 2026 is October 2025 to
        September 2026, and the label always spells both ends out.

     🟢 One report a year for ADN and PN together — `config/abn.js`. So a year
        is one row of progress, not two worksheets.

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
  };
}

export function abnYearRows() {
  const s = peekAbnState();

  const years = [
    ...new Set([
      CURRENT_ABN_YEAR,
      ...Object.keys(s.reports).map(Number),
      ...s.submissions.map((x) => x.year),
    ]),
  ].sort((a, b) => b - a);

  return years.map((year) => {
    const submission = submissionFor(s, year);
    const progress = progressFor(s, year);
    const touched =
      Object.keys(reportFor(s, year).answers).length > 0 || progress.done > 0;

    return {
      year,
      period: abnPeriod(year),
      state: submission ? "sent" : touched ? "progress" : "none",
      sentOn: submission?.sentOn ?? null,
      progress,
      isOpen: year === CURRENT_ABN_YEAR,
    };
  });
}

export const abnYearKnown = (year) =>
  abnYearRows().some((row) => row.year === year);

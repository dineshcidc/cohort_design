import ReportWorkspace from "./ReportWorkspace";
import { reportCards } from "./reportsIndex";
import { attritionReport, attritionScope } from "./attritionReport";

/* ============================================================================
   SCREEN #31 — ATTRITION & EXITS
   ----------------------------------------------------------------------------
   Third report, third file this size. The screen is `ReportWorkspace` and the
   arithmetic is `attritionReport.js`.

   ── ALL FOUR FILTERS ────────────────────────────────────────────────────
   Every one of them divides this report. Programme and site are the two
   comparisons a Director actually makes — is Mobility losing more than
   Traditional, is Bibb losing more than Martin — and intake and status narrow
   it to a year or to the cohorts that have finished.
   ========================================================================= */

const REPORT = reportCards().find((c) => c.id === "attrition");

export default function AttritionPage() {
  return (
    <ReportWorkspace
      report={REPORT}
      filterKeys={["programme", "site", "intake", "status"]}
      scopeOf={attritionScope}
      buildReport={attritionReport}
      resultHref={(id) => `#/reports/attrition/${id}`}
    />
  );
}

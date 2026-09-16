import ReportWorkspace from "./ReportWorkspace";
import { reportCards } from "./reportsIndex";
import { outcomesReport, outcomesScope } from "./outcomesReport";

/* ============================================================================
   SCREEN #28 — COHORT OUTCOMES
   ----------------------------------------------------------------------------
   The second report, and the test of whether the split at #27 worked: the
   whole screen is `ReportWorkspace` and the whole calculation is
   `outcomesReport.js`. What is left is this file.

   ── THREE FILTERS, NOT FOUR ─────────────────────────────────────────────
   🔑 No "Cohort status". This report is graduated cohorts by definition — a
   cohort still running has no on-time count and has sat no exam — so the
   filter would be a control whose two settings return the same rows. The
   workspace drops any filter that cannot divide its data, and this one is
   simply not offered to it.

   The other three all divide it meaningfully: which programme, which campus,
   which intake.
   ========================================================================= */

const REPORT = reportCards().find((c) => c.id === "outcomes");

export default function CohortOutcomesPage() {
  return (
    <ReportWorkspace
      report={REPORT}
      filterKeys={["programme", "site", "intake"]}
      scopeOf={outcomesScope}
      buildReport={outcomesReport}
      resultHref={(id) => `#/reports/outcomes/${id}`}
    />
  );
}

import ReportWorkspace from "./ReportWorkspace";
import { reportCards } from "./reportsIndex";
import { enrolmentReport, enrolmentScope } from "./enrolmentReport";

/* ============================================================================
   SCREEN #32 — ENROLMENT SNAPSHOT
   ----------------------------------------------------------------------------
   The last of the four, and the fourth file this size.

   ── THREE FILTERS ───────────────────────────────────────────────────────
   No "Cohort status", for the same reason #28 drops it: this counts the
   students studying TODAY, so every cohort it reads is in progress by
   definition. Offering a filter whose "Graduated" setting returns an empty
   table would be a control that exists to produce nothing.
   ========================================================================= */

const REPORT = reportCards().find((c) => c.id === "enrolment");

export default function EnrolmentPage() {
  return (
    <ReportWorkspace
      report={REPORT}
      filterKeys={["programme", "site", "intake"]}
      scopeOf={enrolmentScope}
      buildReport={enrolmentReport}
      resultHref={(id) => `#/reports/enrolment/${id}`}
    />
  );
}

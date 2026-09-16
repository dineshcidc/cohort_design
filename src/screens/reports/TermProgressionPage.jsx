import ReportWorkspace from "./ReportWorkspace";
import { reportCards } from "./reportsIndex";
import { progressionReport, progressionScope } from "./progressionReport";

/* ============================================================================
   SCREEN #27 — TERM PROGRESSION
   ----------------------------------------------------------------------------
   Deliberately this short. Everything visible on the screen is
   `ReportWorkspace`; everything countable is `progressionReport.js`. What is
   left here is the wiring, and that is the whole test of whether the split
   worked — the next three reports should each be a file this size.

   🔑 The title and the one-line description come from `reportsIndex.js`, the
   same object #26's card is drawn from. A reader who clicked "Term
   progression" has to land on a page that calls itself that, and two files
   spelling it separately is how they stop matching.

   ── ALL FOUR FILTERS ────────────────────────────────────────────────────
   Programme, site, intake term and cohort status all divide this report
   meaningfully — it is per cohort per term, so every one of them changes which
   rows appear. A report where one of them did nothing would list only the
   three that do; the workspace drops any filter that cannot divide its data.
   ========================================================================= */

const REPORT = reportCards().find((c) => c.id === "progression");

export default function TermProgressionPage() {
  return (
    <ReportWorkspace
      report={REPORT}
      filterKeys={["programme", "site", "intake", "status"]}
      scopeOf={progressionScope}
      buildReport={progressionReport}
      resultHref={(id) => `#/reports/progression/${id}`}
    />
  );
}

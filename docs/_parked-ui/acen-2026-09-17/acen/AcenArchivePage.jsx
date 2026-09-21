import Alert from "../../../components/ui/Alert";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Button from "../../../components/ui/Button";
import { ChevronRightIcon } from "../../../components/icons";
import AcenSheet from "./AcenSheet";
import { prettyWhen, submissionById, useAcen } from "./acenStore";
import { seedAcen } from "./acenSeed";

seedAcen();

/* ============================================================================
   SCREEN #38 — ACEN SUBMITTED ARCHIVE
   ----------------------------------------------------------------------------
   What was sent, kept as it was sent. The page list calls it "an immutable
   record of exactly what was submitted", and every decision here follows from
   taking that literally.

   ── 🔑 THE FIGURES ARE FROZEN, NOT LOOKED UP ────────────────────────────
   `acenStore.js` carries the argument in full and it is the same one
   `reportStore.js` makes for a generated Analytics report, only with more at
   stake. A filed ACEN report answers "what did we tell our accreditor?", not
   "what would we tell them today". Re-deriving it on open would mean a
   college that corrected a graduation date last month has no way to see the
   completion rate it actually submitted.

   So a submission stores its own rendered fields. Opening one shows the
   figures as they were, with the date and the person.

   ── ⚠️ NO DELETE, AND NO EDIT ───────────────────────────────────────────
   Every other list in this product has a bin. This one must not. Deleting a
   submission would leave the college unable to answer the one question the
   archive exists for, and there is no case where that is what somebody meant
   — a mistake in a filed report is corrected by filing again, which is a
   second row with a later date, not an overwrite of the first.

   🔑 That also means the archive can carry MORE THAN ONE record for a year,
   and the list has to read correctly when it does. The newest is not "the
   report"; it is the latest thing said.

   ── AND NO CSV ──────────────────────────────────────────────────────────
   The Analytics result page offers one because those rows are data somebody
   analyses further. These twenty-eight fields are not data — they are a
   statement made on a day. A spreadsheet of them invites exactly the thing
   #37's copy control is deliberately withheld here to prevent: last year's
   figures pasted into this year's portal.
   ========================================================================= */

/* ── THE LIST ────────────────────────────────────────────────────────── */
function SubmissionRow({ submission }) {
  const settled = submission.worksheets.reduce(
    (a, w) => a + w.summary.settled,
    0,
  );
  const total = submission.worksheets.reduce((a, w) => a + w.summary.total, 0);

  return (
    <a
      href={`#/reports/acen/archive/${submission.id}`}
      className={[
        "group flex items-center gap-4 border-t border-line-soft px-5 py-4 first:border-t-0",
        "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
      ].join(" ")}
    >
      <span className="min-w-0 flex-1">
        <span className="text-h3 text-ink">
          {submission.year} Annual Report
        </span>
        <span className="mt-1 block text-data text-ink-muted">
          {/* Absolute, never "10 months ago". `acenStore.js` gives the reason:
              this is the date a college told an accreditor something, and
              "last year" is not a date anybody can quote back. */}
          Submitted {prettyWhen(submission.at)} by {submission.by}
          {" · "}
          {settled} of {total} fields settled at the time
        </span>
      </span>

      <span
        aria-hidden="true"
        className={[
          "shrink-0 text-ink-faint transition-[color,transform] duration-quick ease-out-soft",
          "group-hover:translate-x-0.5 group-hover:text-action",
        ].join(" ")}
      >
        <ChevronRightIcon size={16} />
      </span>
    </a>
  );
}

export function AcenArchiveListPage() {
  const store = useAcen();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Reports", href: "#/reports" },
          { label: "ACEN Annual Report", href: "#/reports/acen" },
          { label: "Submitted" },
        ]}
      />

      <header>
        <h1 className="text-h1 font-bold text-ink">Submitted reports</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-ink-2">
          Each record holds the figures exactly as they were sent. Nothing here
          is recalculated, so a rate that has since moved still reads the way
          the college reported it.
        </p>
      </header>

      {store.submitted.length === 0 ? (
        /* ⚠️ The empty state names the screen that fills it. An archive with
           nothing in it is indistinguishable from an archive that is broken
           unless it says where records come from. */
        <Alert tone="info" title="Nothing has been submitted yet" live={false}>
          A report lands here when a year is marked as submitted on its{" "}
          <a href="#/reports/acen" className="font-medium underline">
            review page
          </a>
          .
        </Alert>
      ) : (
        <section className="overflow-hidden rounded-lg border border-line bg-surface">
          {store.submitted.map((submission) => (
            <SubmissionRow key={submission.id} submission={submission} />
          ))}
        </section>
      )}
    </>
  );
}

/* ── ONE FILED REPORT ────────────────────────────────────────────────── */
export function AcenArchiveRecordPage({ id }) {
  const store = useAcen();
  const submission = submissionById(store, id);

  if (!submission) {
    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: "Not found" },
          ]}
        />
        <Alert tone="warn" title="That submission is not here" live={false}>
          It may have been filed in another session — this prototype keeps
          submissions for as long as the browser tab is open.{" "}
          <a href="#/reports/acen/archive" className="font-medium underline">
            Everything that has been submitted
          </a>
          .
        </Alert>
      </>
    );
  }

  return (
    <>
      <div className="print:hidden">
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: "Submitted", href: "#/reports/acen/archive" },
            { label: String(submission.year) },
          ]}
        />
      </div>

      <header className="rounded-lg border border-line bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <h1 className="text-h1 font-bold text-ink">
              {submission.year} ACEN Annual Report
            </h1>
            <p className="mt-1 text-sm text-ink-2">
              Submitted {prettyWhen(submission.at)} by {submission.by}
            </p>
          </div>

          <div className="shrink-0 print:hidden">
            <Button variant="action" icon={null} onClick={() => window.print()}>
              Print
            </Button>
          </div>
        </div>

        {/* ── THE SENTENCE THAT MAKES THIS A RECORD ────────────────────
            🔑 Without it, a reader who spots a figure here that disagrees with
            the live worksheet concludes one of the two screens is broken. With
            it, the disagreement is the feature: the numbers moved, and this is
            what was said before they did.

            ⚠️ It is a statement about the page, not a caveat about the data,
            so it sits in the head where it is read once rather than as a
            warning banner that implies something is wrong. */}
        <p className="mt-4 max-w-3xl border-t border-line-soft pt-4 text-data leading-relaxed text-ink-muted">
          These figures are stored as they stood when the report was filed. They
          are not recalculated, so they may differ from the current worksheet —
          a cohort corrected since, a target the faculty have revised, or a
          licensure rate the Board has restated.
        </p>
      </header>

      {submission.worksheets.map((worksheet) => (
        /* `copy` is off, deliberately. `AcenSheet.jsx` states why: the moment
           somebody copies last year's completion rate into this year's portal,
           the archive has caused the error it exists to prevent. */
        <AcenSheet key={worksheet.type.id} worksheet={worksheet} />
      ))}
    </>
  );
}

import Alert from "../../../components/ui/Alert";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Button from "../../../components/ui/Button";
import { currentUser } from "../../../config/session";
import { PROGRAM_TYPES } from "../../../config/acen";
import { REPORT_YEARS } from "./acenPeriods";
import { acenWorksheet } from "./acenReport";
import AcenSheet from "./AcenSheet";
import { submissionFor, submitYear, useAcen } from "./acenStore";
import { seedAcen } from "./acenSeed";

seedAcen();

/* ============================================================================
   SCREEN #37 — ACEN PREVIEW & SUBMIT
   ----------------------------------------------------------------------------
   Both worksheets, all twenty-eight fields, in ACEN's order, laid out to be
   typed off — and the one place a year can be filed.

   ── 🔑 THIS IS NOT A PDF, AND THAT IS THE DESIGN DECISION ───────────────
   The page list calls it "Preview & Print" and print is here, but the primary
   output is not a document. 🔴 §12 question 20: "What is the actual submission
   mechanism — an online portal? If so, our export may really be a screen you
   read values off while typing them into ACEN's portal, which changes the
   design."

   We do not know ACEN's mechanism. We DO know the Board of Nursing's, and it
   is a portal with seventeen modules that cannot be edited after submission —
   which is why `REPORTS.md` already concluded, for ABN, that "namma velai PDF
   kudukkuradhu illa". The same bet is the right one here, and it costs
   nothing if we are wrong: a screen built to be copied off prints perfectly
   well, while a PDF built to be filed is useless beside a browser window.

   So: no percent symbols on the values, a copy control on each one, both
   program types on one page in ACEN's own field order, and print as a
   secondary.

   ── ⚠️ WHAT IS OUTSTANDING IS SAID BEFORE THE SHEETS, NOT AFTER ─────────
   The list of unanswered fields sits above the twenty-eight, where somebody
   decides whether to start typing. Below them it would be a summary of a page
   already read — and the specific failure that invites is filing a report
   with an empty licensure rate because the gap was three screens down.

   ── AND SUBMITTING IS A ONE-WAY DOOR ────────────────────────────────────
   `acenStore.js` allows no edit and no delete on a filed record. So the
   button says what it will do in its own words, the outstanding count sits
   beside it, and it stays available even when fields are missing — because a
   college may genuinely have to file with a gap, and a product that blocked
   that would be inventing a rule ACEN has not set. What it will not do is let
   the gap go unmentioned.
   ========================================================================= */

export default function AcenPreviewPage({ year }) {
  const store = useAcen();
  const numericYear = Number(year);

  if (!REPORT_YEARS.includes(numericYear)) {
    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: "ACEN", href: "#/reports/acen" },
            { label: "Not found" },
          ]}
        />
        <Alert tone="warn" title="No such report year" live={false}>
          The ACEN report covers {REPORT_YEARS.join(" and ")}.{" "}
          <a href="#/reports/acen" className="font-medium underline">
            Back to the report list
          </a>
          .
        </Alert>
      </>
    );
  }

  const worksheets = PROGRAM_TYPES.map((type) =>
    acenWorksheet(store, numericYear, type.id),
  );
  const submission = submissionFor(store, numericYear);

  /* Every field somebody can still act on, named with its program type — a
     count alone ("4 outstanding") sends a Director to both worksheets to find
     out which four. `missing` only: a blocked verdict clears itself the moment
     the field it waits on is filled, and listing it would be describing a
     consequence as a task. */
  const outstanding = worksheets.flatMap((w) =>
    w.fields
      .filter((f) => f.state === "missing")
      .map((f) => ({ type: w.type, field: f })),
  );

  return (
    <>
      <div className="print:hidden">
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: `${numericYear} · Review` },
          ]}
        />
      </div>

      {/* ── THE HEAD ───────────────────────────────────────────────────── */}
      <header className="rounded-lg border border-line bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <h1 className="text-h1 font-bold text-ink">
              {numericYear} ACEN Annual Report
            </h1>
            {/* The instruction for using the page, and it is one sentence
                because it is read once. It says what the sheet is FOR, which
                is the thing a reader cannot infer from a table of figures. */}
            <p className="mt-1.5 max-w-2xl text-sm text-ink-2">
              Every field ACEN asks for, in their order, formatted the way their
              form accepts — no percent symbols, rates to two decimal places.
              Keep this open beside the submission and copy straight across.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 print:hidden">
            {/* No "Download PDF". The whole argument above — and #8's print
                view set the precedent that the browser's own print is the
                right door here. */}
            <Button variant="action" icon={null} onClick={() => window.print()}>
              Print
            </Button>

            {!submission && (
              <Button
                variant="create"
                icon={null}
                onClick={() =>
                  submitYear({
                    year: numericYear,
                    by: currentUser.name,
                    /* 🔑 The rendered worksheets, copied and frozen — not a
                       reference to the year. `acenStore.js` sets out why at
                       length: an ELA moves, the Board revises a rate, a
                       graduation date is corrected, and a record that looked
                       its figures up again would silently restate what the
                       college told an accreditor. */
                    worksheets,
                  })
                }
              >
                Mark {numericYear} as submitted
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* ── ALREADY FILED ─────────────────────────────────────────────── */}
      {submission && (
        <Alert tone="info" title={`${numericYear} has been submitted`} live={false}>
          Filed by {submission.by}. The figures below are live and may have
          moved since it went.{" "}
          <a
            href={`#/reports/acen/archive/${submission.id}`}
            className="font-medium underline"
          >
            See exactly what was filed
          </a>
          .
        </Alert>
      )}

      {/* ── WHAT IS STILL MISSING ─────────────────────────────────────── */}
      {!submission && outstanding.length > 0 && (
        <Alert
          tone="warn"
          title={`${outstanding.length} field${outstanding.length === 1 ? "" : "s"} still to enter`}
          live={false}
        >
          <ul className="mt-1 space-y-1">
            {outstanding.map(({ type, field }) => (
              <li key={`${type.id}-${field.key}`}>
                <a
                  href={`#/reports/acen/${numericYear}/${type.id}`}
                  className="font-medium underline"
                >
                  {type.acen}
                </a>
                {" · "}
                {field.n}. {field.label}
              </li>
            ))}
          </ul>
        </Alert>
      )}

      {/* ── 🟢 THE CONTAINMENT RULE, ACROSS BOTH WORKSHEETS ───────────
          ③ ≤ ② ≤ ①. Repeated here rather than left on #35, because this is the
          last screen before the figures leave the building — and ACEN attaches
          a warning to this rule precisely because people get it wrong. */}
      {worksheets.some((w) => w.containment.length > 0) && (
        <Alert tone="danger" title="These counts cannot all be right">
          <ul className="list-disc space-y-1 pl-4">
            {worksheets.flatMap((w) =>
              w.containment.map((line) => (
                <li key={`${w.type.id}-${line}`}>
                  <span className="font-medium">{w.type.acen}:</span> {line}
                </li>
              )),
            )}
          </ul>
        </Alert>
      )}

      {/* ── THE TWO SHEETS ────────────────────────────────────────────
          Stacked, never side by side. Twenty-eight rows in two columns halves
          the reading width, and the label column is the one that carries a
          sentence — it is also how somebody copying field 6 of Associate ends
          up in field 6 of Practical. */}
      {worksheets.map((worksheet) => (
        <AcenSheet key={worksheet.type.id} worksheet={worksheet} copy />
      ))}

      {/* ── THE FOOT ─────────────────────────────────────────────────────
          Printed on purpose. A sheet of figures that leaves the building with
          no date and no source is a sheet somebody finds in six months and
          cannot place — and the three periods are the one thing about this
          report that cannot be guessed from the numbers. */}
      <footer className="border-t border-line-soft pt-5 text-data leading-relaxed text-ink-muted">
        <p>
          Easy Cohort · {numericYear} ACEN Annual Report · prepared{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
          .
        </p>
        <p className="mt-1">
          Completion covers {worksheets[0].periods.completion.label}. Enrolment
          is a head count {worksheets[0].periods.enrolment.label}, taken when
          this page opened rather than on that date. Licensure covers{" "}
          {worksheets[0].periods.licensure.label}, first-time test takers, as
          published by the Alabama Board of Nursing.
        </p>
      </footer>
    </>
  );
}

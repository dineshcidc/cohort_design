import { ChevronRightIcon, CheckCircleIcon, ClockIcon } from "../../../components/icons";
import { PROGRAM_TYPES } from "../../../config/acen";
import { REPORT_YEARS } from "./acenPeriods";
import { acenWorksheet } from "./acenReport";
import { SettledBar } from "./acenPieces";
import { prettyWhen, submissionFor, useAcen } from "./acenStore";
import { seedAcen } from "./acenSeed";

/* Demo state, once, before anything mounts. `acenSeed.js` states what is
   invented and how it is removed — the same shape `ReportWorkspace` uses for
   its own seed. */
seedAcen();

/* ============================================================================
   SCREEN #34 — ACEN REPORTS LIST
   ----------------------------------------------------------------------------
   The door into the ACEN menu, and the answer to one question: *which annual
   report am I working on?*

   ── 🔑 A YEAR IS THE ROW, AND THE TWO PROGRAM TYPES SIT INSIDE IT ───────
   Decided with Dinesh, 2026-09-17, against a flat list of one worksheet per
   row. Three reasons, and the first is the one that settled it:

     1  ACEN ASKS FOR ONE FORM A YEAR. 🟢 The requirement is "the requested
        information for each individual program" — two program types inside
        one annual submission, not two submissions. A flat list would draw
        four peers where the college has two reports, and the question
        "is 2026 done?" would have no row to be answered on.

     2  THE TWO HALVES ARE SUBMITTED TOGETHER. #37 previews a year and
        `submitYear` files a year. A list whose rows are worksheets would send
        somebody to a screen that acts on something larger than the thing they
        clicked.

     3  IT IS WHERE THE THREE CLOCKS CAN BE STATED ONCE. Each year card names
        its three periods in its foot, so a reader knows what "2026" covers
        before they open either half — and does not meet three different date
        ranges for the first time inside a form.

   ── ⚠️ AND THE STATUS IS ON THE YEAR, NOT ON THE WORKSHEET ──────────────
   Draft, or submitted with a date. A worksheet has no status of its own; it
   has a count of what is settled, which is a different claim and is drawn
   differently — a bar and a fraction rather than a word.

   🔑 THE FRACTION IS NEVER A PERCENTAGE. `acenPieces.js` gives the reason:
   "57% complete" on an accreditation form reads as progress on a task and
   invites somebody to submit at ninety. "9 of 14 settled" cannot be rounded
   up in the reader's head.

   ── NO "NEW REPORT" BUTTON ──────────────────────────────────────────────
   Every other list in this product has one. This one cannot: a report year is
   not a thing the college creates, it is a thing ACEN's calendar produces,
   and a button implying otherwise would suggest a college could choose not to
   file one. `acenPeriods.js` holds the years, and a developer adds 2027 the
   way they add any other constant.
   ========================================================================= */

/* ── ONE WORKSHEET ROW ───────────────────────────────────────────────────
   A whole-row link, the same idiom as #9, #15, #43 and #26: the target is the
   row, not a button inside it. Middle-click opens a new tab, which is what
   somebody comparing the two program types actually does. */
function WorksheetRow({ year, worksheet, submitted }) {
  const { type, summary, noCompleters } = worksheet;

  return (
    <a
      href={`#/reports/acen/${year}/${type.id}`}
      className={[
        "group flex items-center gap-4 border-t border-line-soft px-5 py-4",
        "transition-colors duration-quick ease-out-soft",
        "hover:bg-surface-sunk",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
      ].join(" ")}
    >
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          {/* ACEN's word and the college's, together. `programmes.js` makes
              the same point about ADN and RN: "the two have to be shown
              together or the screen and the record stop matching." */}
          <span className="text-h3 text-ink">{type.acen}</span>
          <span className="text-data text-ink-muted">{type.label}</span>
        </span>

        {/* ⚠️ A worksheet with nothing completing in the window says so HERE,
            on the list, rather than letting somebody open it to find eleven
            of fourteen fields marked Not applicable and assume the screen is
            broken. It is the honest state of half this college's reports —
            ADN graduates in May and PN in August, so ACEN's July-to-June year
            always splits them. */}
        <span className="mt-2 block">
          {noCompleters ? (
            <span className="text-data text-ink-muted">
              No cohort completed inside this academic year — enrolment and the
              licensure rate only.
            </span>
          ) : (
            <SettledBar summary={summary} />
          )}
        </span>
      </span>

      {/* Outstanding work, and only where somebody can act on it.
          `summary.actionable` counts `missing`, never `blocked` — a blocked
          verdict clears itself, and listing it as a task would send a Director
          looking for a box that does not exist. */}
      {!submitted && summary.actionable > 0 && (
        <span className="shrink-0 rounded-full border border-warn-500/30 bg-warn-50 px-2.5 py-1 text-data text-warn-600">
          {summary.actionable} to enter
        </span>
      )}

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

/* ── ONE YEAR ────────────────────────────────────────────────────────── */
function YearCard({ year, worksheets, submission }) {
  const periods = worksheets[0].periods;
  const outstanding = worksheets.reduce(
    (a, w) => a + w.summary.actionable,
    0,
  );

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface">
      {/* ── THE HEAD: THE YEAR, AND WHETHER IT HAS GONE ─────────────── */}
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <h2 className="text-h2 text-ink">{year} Annual Report</h2>

          {submission ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-step-done-edge/40 bg-step-done-fill px-2.5 py-1 text-data text-step-done-text">
              <CheckCircleIcon size={13} />
              Submitted {prettyWhen(submission.at).split(" · ")[0]}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-sunk px-2.5 py-1 text-data text-ink-2">
              <ClockIcon size={13} />
              Draft
            </span>
          )}
        </div>

        {/* 🔑 THE ACTION DEPENDS ON THE STATE, AND THERE IS ONLY EVER ONE.
            A draft year goes to #37 to be checked and filed; a filed year goes
            to #38 to be read. Offering both on both would put a "Submit"
            button on a report that has already gone — the one control on this
            menu that must never be available twice. */}
        {submission ? (
          <a
            href={`#/reports/acen/archive/${submission.id}`}
            className="text-sm font-medium text-action hover:text-action-hover hover:underline"
          >
            View what was filed
          </a>
        ) : (
          <a
            href={`#/reports/acen/${year}/preview`}
            className="text-sm font-medium text-action hover:text-action-hover hover:underline"
          >
            {outstanding > 0 ? "Review what is outstanding" : "Review and submit"}
          </a>
        )}
      </header>

      {/* ── THE TWO WORKSHEETS ───────────────────────────────────────── */}
      {worksheets.map((worksheet) => (
        <WorksheetRow
          key={worksheet.type.id}
          year={year}
          worksheet={worksheet}
          submitted={Boolean(submission)}
        />
      ))}

      {/* ── THE THREE CLOCKS, STATED ONCE PER YEAR ───────────────────
          🔑 The most useful thing this card can carry, and the reason the
          year is the row. `acenPeriods.js`: three periods on one form, none of
          them the same, and no global date picker is possible. Meeting all
          three here means a reader opens the worksheet already knowing that
          its figures are not on one clock — rather than discovering it field
          by field and wondering whether the screen is inconsistent.

          ⚠️ Written out in full, not abbreviated. "AY 2025/26" beside "CY
          2024" is two abbreviations a reader has to decode, and the whole job
          of these lines is to stop one period being read as agreeing with the
          one beside it. */}
      <dl className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-line-soft bg-surface-sunk px-5 py-4 sm:grid-cols-3">
        {[
          ["Completion", periods.completion],
          ["Enrolment", periods.enrolment],
          ["Licensure", periods.licensure],
        ].map(([label, period]) => (
          <div key={label} className="min-w-0">
            <dt className="text-micro uppercase text-ink-muted">{label}</dt>
            <dd className="mt-1 text-data text-ink-2">{period.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function AcenListPage() {
  const store = useAcen();

  return (
    <>
      <header>
        <h1 className="text-h1 font-bold text-ink">ACEN Annual Report</h1>

        {/* ── WHAT THIS MENU IS, IN TWO SENTENCES ────────────────────────
            #26's introduction says where the Analytics figures come from,
            because that is the most useful thing a reader can know before
            opening one. The equivalent here is different and more important:
            these figures do NOT all come from one place, and the second
            sentence is the whole design of screen #35 compressed into a line.

            ⚠️ "Accreditation Commission for Education in Nursing" is spelled
            out once, here, and nowhere else. The rail says ACEN and so does
            every screen below this one — an acronym expanded on every page is
            a page that thinks its reader has just arrived. */}
        <p className="mt-1.5 max-w-3xl text-sm text-ink-2">
          The Accreditation Commission for Education in Nursing takes one
          report a year, covering three outcomes for each program type:
          completion, licensure and job placement. Every figure is labelled
          with where it came from — counted from the college’s records, set by
          the faculty, published by the Board of Nursing, or typed in — because
          on this form those are four different kinds of answer.
        </p>
      </header>

      {/* ── THE YEARS, NEWEST FIRST ──────────────────────────────────── */}
      <div className="flex flex-col gap-shell">
        {REPORT_YEARS.map((year) => (
          <YearCard
            key={year}
            year={year}
            worksheets={PROGRAM_TYPES.map((type) =>
              acenWorksheet(store, year, type.id),
            )}
            submission={submissionFor(store, year)}
          />
        ))}
      </div>

      {/* ── THE ARCHIVE ──────────────────────────────────────────────────
          One line, at the foot, and not a card. #38 is reached from the
          submitted year above it — which is how somebody looking for last
          year's figures will actually get there — so this is the second door,
          for the case where you want the list rather than one record.

          ⚠️ It is NOT in the rail. Reports already has three children and the
          rail is the one place in this product that has to stay truthful about
          hierarchy — `reportsIndex.js` records the same correction being made
          when ACEN and ABN were listed at the bottom of #26. */}
      <footer className="border-t border-line-soft pt-5">
        <a
          href="#/reports/acen/archive"
          className="text-sm font-medium text-action hover:text-action-hover hover:underline"
        >
          Everything that has been submitted →
        </a>
        <p className="mt-1.5 text-data text-ink-muted">
          A filed report is kept exactly as it was sent, including the figures
          the college has since revised.
        </p>
      </footer>
    </>
  );
}

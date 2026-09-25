import { ALL_COHORTS } from "../cohorts/demoData";
import { surveyFor } from "../cohorts/survey";

/* ============================================================================
   GUIDES → SURVEY TIMELINE — `#/guides/survey-timeline`
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-25: "sidebar bottom-la oru new menu add panu, athula indha
   From intake to the ACEN report page — full page, nalla gap space, accordion
   illa, direct-aa kaattu, clear-aa."

   🔑 WHO IT IS FOR. Betty and the dev team, and both have the same question:
   "the six-month survey — when does it happen, who does it, and how does it
   end up in the ACEN report?" The answer crosses four menus (Students,
   Cohorts, an inbox that is not in the app, Reports → ACEN), so it cannot be
   told from inside any one of them.

   🔑 A REAL COHORT, NOT A DUMMY. Every date on the page is worked out from the
   example cohort's own record by `cohorts/survey.js` — the same function the
   cohort page's survey card uses — so the guide cannot drift from the app.

   ── THE HISTORY OF THIS PAGE, IN ONE DAY ─────────────────────────────────
     1  a list + Copy inside ACEN card 4        wrong month: Feb, not Oct
     2  a 3-step strip in the cohort's card     "how is it calculated?"
     3  the strip full width, pills on lines    "very worst look"
     4  a vertical rail, then an accordion      "dev team + Betty ku puriyanum"
     5  this page: every step open, one column, room between them
     6  no cohort picker, no links, text full width — Dinesh: "this page
        only for explanation purpose"

   ⚠️ NOTHING IS ENTERED HERE, AND NOTHING LINKS OUT. It is an explanation,
   read top to bottom. `?cohort=` still picks the example, so the survey card
   on a cohort page opens it on that cohort.
   ========================================================================= */

const GRADUATED = ALL_COHORTS.filter((c) => c.status === "graduated");

const cohortLabel = (c) =>
  [c.code, c.program, c.track].filter(Boolean).join(" ");

/* ── WHO DOES IT ─────────────────────────────────────────────────────────
   A word, never a colour alone. `app` takes the primary because it is the
   product's own voice — the steps the app works out; the people are neutral. */
function Who({ children, app = false }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-micro font-medium uppercase",
        app
          ? "bg-action-wash text-action ring-1 ring-inset ring-action-edge"
          : "bg-surface-alt text-ink-2",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

/* ── ONE STEP ────────────────────────────────────────────────────────────
   Three columns: the date, the rail, the step. The date column is what makes
   the arithmetic readable — read down it and the sums are there.

   Everything is open. The step is a card of its own on the page ground, so
   the rail reads as the thing joining them and each step as a place. */
const ROW = "grid grid-cols-[7.5rem_2.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[9rem_2.5rem_minmax(0,1fr)]";

function Rail({ first, last }) {
  return (
    <span
      aria-hidden="true"
      className={[
        "absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-action-edge",
        first ? "top-6" : "top-0",
        last ? "h-6" : "bottom-0",
      ].join(" ")}
    />
  );
}

function Step({ n, date, dateNote, title, who, first, last, warn, children }) {
  return (
    <li className={ROW}>
      <div className="pt-3 text-right">
        <p className="font-mono text-body font-semibold tabular-nums text-ink">
          {date}
        </p>
        {dateNote && (
          <p className="mt-0.5 text-data text-ink-muted">{dateNote}</p>
        )}
      </div>

      <div className="relative flex justify-center">
        {!(first && last) && <Rail first={first} last={last} />}
        <span
          aria-hidden="true"
          className={[
            "relative mt-2 inline-flex size-9 items-center justify-center rounded-full font-mono text-sm font-semibold ring-1 ring-inset",
            warn
              ? "bg-warn-50 text-warn-600 ring-warn-600"
              : "bg-action-wash text-action ring-action-edge",
          ].join(" ")}
        >
          {n}
        </span>
      </div>

      <div className={last ? "" : "pb-8"}>
        <section
          className={[
            "rounded-lg border bg-surface p-5",
            warn ? "border-warn-600" : "border-line",
          ].join(" ")}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="text-h3 text-ink">{title}</h2>
            <div className="flex flex-wrap gap-1.5">{who}</div>
          </div>

          <div
            className={[
              "mt-3 space-y-2 text-sm leading-[1.7]",
              warn ? "text-warn-600" : "text-ink-2",
            ].join(" ")}
          >
            {children}
          </div>

        </section>
      </div>
    </li>
  );
}

/* The time between two steps. Its own row, in the date column, so the column
   reads as a sum: Aug 8, 2025 · + 6 months · Feb 8, 2026. The line beside it
   says what is happening in that gap, because "six months" alone invites the
   question "and what do we do meanwhile?" */
function Gap({ label, children }) {
  return (
    <li className={ROW}>
      <p className="pb-8 text-right text-sm font-semibold text-action">
        {label}
      </p>
      <div className="relative">
        <Rail />
      </div>
      <p className="pb-8 text-sm italic text-ink-muted">{children}</p>
    </li>
  );
}

export default function SurveyTimelinePage({ cohortId }) {
  const cohort =
    GRADUATED.find((c) => c.id === cohortId) ?? GRADUATED[0] ?? null;
  const survey = surveyFor(cohort);

  if (!cohort || !survey) {
    return (
      <div className="rounded-lg border border-line bg-surface px-5 py-8">
        <p className="text-sm text-ink-2">
          No graduated cohort yet, so there is nothing to walk through.
        </p>
      </div>
    );
  }

  const missing = survey.list.length - survey.withEmail.length;

  return (
    <div className="flex flex-col gap-8">
      {/* ── HEADER ──────────────────────────────────────────────────────── */}
      <header>
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">
            From intake to the ACEN report
          </h1>
          <p className="mt-2 text-sm leading-[1.7] text-ink-2">
            How one cohort&rsquo;s run ends in the six-month employment survey,
            and how its replies reach ACEN. An example, walked through with the
            dates of{" "}
            <span className="font-medium text-ink">{cohortLabel(cohort)}</span>.
          </p>
        </div>

      </header>

      {/* ── THE TIMELINE ────────────────────────────────────────────────── */}
      <ol className="rounded-xl border border-line bg-surface-sunk px-4 py-8 sm:px-8">
        <Step
          n="1"
          first
          date={survey.censusDate ?? survey.intakeTerm ?? "—"}
          dateNote={survey.intakeTerm ? `${survey.intakeTerm} intake` : null}
          title="The cohort starts"
          who={<Who>Betty</Who>}
        >
          <p>
            {survey.census != null ? (
              <>
                <span className="font-medium text-ink">{survey.census} students</span>{" "}
                on the census date. That headcount is frozen — the completion rate
                divides by it.
              </>
            ) : (
              "The intake is counted on the census date, and the completion rate divides by it."
            )}
          </p>
          <p>
            <span className="font-medium text-ink">Ask each student for a personal email when they are added.</span>{" "}
            Not the college address — that one stops working when they leave.
          </p>
        </Step>

        <Step
          n="2"
          date={survey.finalTerm ?? "—"}
          dateNote={`semester ${survey.semesters} of ${survey.semesters}`}
          title="The last semester"
          who={<Who>Faculty</Who>}
        >
          <p>
            The programme&rsquo;s advertised length is {survey.semesters}{" "}
            semesters. Students who finish here finish{" "}
            <span className="font-medium text-ink">on time</span>, which is what
            ACEN&rsquo;s completion rate counts.
          </p>
        </Step>

        <Step
          n="3"
          date={survey.short.graduated}
          title="Graduation"
          who={<><Who>Students</Who><Who>Betty</Who></>}
        >
          <p>
            Students fill in the <span className="font-medium text-ink">pre-employment survey</span>{" "}
            on the day. It asks about job offers — it is{" "}
            <span className="font-medium text-ink">not</span> the survey ACEN&rsquo;s
            placement rate comes from.
          </p>
          <p>
            Check every graduate has a personal email on record.{" "}
            {missing > 0 ? (
              <span className="font-medium text-ink">
                {missing} of {survey.list.length} in this cohort still{" "}
                {missing === 1 ? "does" : "do"} not.
              </span>
            ) : (
              "Everyone in this cohort does."
            )}{" "}
            If an address has changed, update it in Edit student.
          </p>
        </Step>

        <Gap label="+ 6 months">
          Graduates look for a nursing job. Nothing to do in the app.
        </Gap>

        <Step
          n="4"
          date={survey.short.due}
          dateNote="graduation + 6 months"
          title="The survey email goes out"
          who={<Who>Director of Nursing Programs</Who>}
        >
          <p>
            On the cohort page, the{" "}
            <span className="font-medium text-ink">Six-month employment survey</span>{" "}
            card has <span className="font-medium text-ink">Copy emails</span> —{" "}
            {survey.withEmail.length} addresses for this cohort. Paste them into
            Outlook and send one email:{" "}
            <span className="italic">are you working in nursing?</span>
          </p>
          <p>The app does not send it. It only gives the list.</p>
        </Step>

        <Gap label="+ about 3 months">
          Replies arrive in the Director&rsquo;s inbox. Not every graduate
          answers.
        </Gap>

        <Step
          n="5"
          date={survey.repliesBy}
          dateNote="an allowance, not a rule"
          title="Count the replies"
          who={<Who>Director of Nursing Programs</Who>}
        >
          <p>Two numbers, both from the replies:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <span className="font-medium text-ink">How many replied</span>
            </li>
            <li>
              <span className="font-medium text-ink">
                How many of those are working in nursing
              </span>
            </li>
          </ul>
          <p>
            A graduate who never replies is left out, not counted as unemployed.
          </p>
        </Step>

        <Step
          n="6"
          last
          date={survey.short.opens ?? String(survey.reportYear)}
          dateNote={
            survey.formCloses ? `form closes ${survey.formCloses}` : `ACEN ${survey.reportYear} report`
          }
          title={`ACEN ${survey.reportYear} report`}
          who={<><Who>Betty</Who><Who app>App works out the rate</Who></>}
          warn={survey.late}
        >
          {survey.late ? (
            <p>
              The survey is due after ACEN&rsquo;s form closes on{" "}
              {survey.formCloses}, so these replies cannot be in this report.
            </p>
          ) : (
            <>
              <p>
                Betty types the two counts into{" "}
                <span className="font-medium text-ink">card 4 — Job placement</span>{" "}
                of the {survey.reportYear} worksheet
                {survey.formCloses ? `, while ACEN's form is open (it closes ${survey.formCloses})` : ""}.
              </p>
              <p>
                The app divides:{" "}
                <span className="font-mono text-ink">working ÷ replied</span> ={" "}
                job placement rate, and compares it with the faculty&rsquo;s
                target.
              </p>
            </>
          )}
        </Step>
      </ol>

      {/* ── FOR THE DEV TEAM — where each date comes from ────────────────── */}
      <section className="rounded-lg border border-line bg-surface p-6">
        <h2 className="text-h3 text-ink">Where each date comes from</h2>
        <p className="mt-1 text-sm text-ink-muted">
          None of these is typed on this page. <span className="font-mono">cohorts/survey.js</span>{" "}
          works them out.
        </p>

        <dl className="mt-5 divide-y divide-line-soft border-t border-line-soft">
          {[
            ["Census date", "The cohort record (set when the cohort is created)."],
            ["Last semester", "Intake term + the programme's length, from Setup."],
            ["Graduation", "The cohort record (set at Graduate cohort)."],
            ["Survey due", "Graduation + 6 months — Betty's answer to question 8."],
            ["Replies", "Survey due + about 3 months. A working allowance: nobody has set a reply deadline."],
            ["ACEN report", "The July boundary: graduating July – June counts in the report of the June's year. Form dates from config/acen.js."],
          ].map(([term, def]) => (
            <div key={term} className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm font-medium text-ink">{term}</dt>
              <dd className="text-sm leading-[1.6] text-ink-2">{def}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

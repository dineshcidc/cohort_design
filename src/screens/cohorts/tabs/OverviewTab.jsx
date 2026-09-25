import { useState } from "react";
import Alert from "../../../components/ui/Alert";
import Button from "../../../components/ui/Button";
import { CheckIcon, MailIcon } from "../../../components/icons";
import { STATUS_TOKENS } from "../../dashboard/demoData";
import { formatDate } from "../terms";
import { licensureFor } from "../licensure";
import { surveyFor } from "../survey";

/* ============================================================================
   OVERVIEW TAB — what the header's four figures are made of

   The header carries the summary and it stays on screen across every tab, so
   this tab does NOT repeat it. Its job is the layer underneath:

     1  the exception count broken into the client's own eight statuses
     2  the census record — the denominator, and the dates behind it
     3  NCLEX licensure, once graduated (gated behind Client Q13)

   Two columns at xl, stacking below. The exception breakdown gets the wide
   side because it is a list of rows with labels and counts; the census record
   is six short pairs and would leave half a card empty at full width.

   ── THE BREAKDOWN USES THE CLIENT'S EIGHT COLOURS, AND SHOWS ALL OF THEM ─
   Only the statuses actually present get a row. The obvious alternative —
   render all eight with zeros — was rejected: seven zeroes and a one is a
   table that hides its own content, and Client Q6 settled that most of those
   eight are never used in practice ("We really only used the Withdrew option.
   I have not seen them used in my three years there.").

   But the ones that ARE present are drawn with the client's own fill, edge and
   label from the design system's status tokens, because those come from their
   COLOR CODES worksheet and staff read them fluently. The rule that colour is
   never the only signal holds: fill, edge stripe and the written label, every
   time, because these get printed and emailed.

   ── THE CENSUS CARD EXISTS TO MAKE THE DENOMINATOR CHECKABLE ────────────
   Every completion rate this college files is `graduates / census headcount`,
   and the census figure is frozen on the cohort record at #11. A percentage
   nobody can trace to a date and a number is a percentage nobody should
   defend in an audit — so the date, the term and the frozen count sit
   together, once, where the rate is read.

   ⚠️ `census_date` DOES NOT EXIST IN THE PM'S SCHEMA. `COHORT_SEMESTERS`
   carries `start_date` and `end_date` and nothing else. This card is designed
   against a field that has to be added; it is the oldest outstanding PM item,
   flagged since Day 3 and recorded in COHORTS.md §10.1. The dates rendered
   here are demo values.
   ========================================================================= */

function Card({ title, children, className = "" }) {
  return (
    <section
      className={[
        "flex min-w-0 flex-col rounded-lg border border-line bg-surface",
        className,
      ].join(" ")}
    >
      <h3 className="border-b border-line-soft px-5 py-3.5 text-h3 text-ink">
        {title}
      </h3>
      {children}
    </section>
  );
}

function ExceptionRow({ statusKey, count, total }) {
  const token = STATUS_TOKENS[statusKey];
  if (!token) return null;

  return (
    <li className="flex items-center gap-3 px-5 py-3">
      {/* The client's fill with their edge as a left stripe. `data-status`
          carries it into print, where index.css turns it into a border in
          currentColor — so the row survives losing its colour entirely, which
          is the stated requirement rather than a nicety. */}
      <span
        data-status={statusKey}
        className={[
          "h-6 w-1.5 shrink-0 rounded-full",
          token.edge,
        ].join(" ")}
      />

      <span className="min-w-0 flex-1 text-sm text-ink-2">{token.label}</span>

      <span className="shrink-0 font-mono text-body font-medium text-ink">
        {count}
      </span>

      {/* Share of the ACTIVE cohort, not of the exceptions. "1 of 31" is the
          fact a Director acts on; "33% of exceptions" is a statistic about a
          statistic. */}
      <span className="w-16 shrink-0 text-right font-mono text-data text-ink-muted">
        of {total}
      </span>
    </li>
  );
}

function Pair({ label, value, note }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
      <dt className="shrink-0 text-sm text-ink-muted">{label}</dt>
      <dd className="min-w-0 text-right">
        <span className="text-sm font-medium text-ink">{value}</span>
        {note && (
          <span className="mt-0.5 block text-data text-ink-muted">{note}</span>
        )}
      </dd>
    </div>
  );
}

/* One figure and its qualifier, for the licensure card's row of three. A
   `Pair` would not do: that is a label-left / value-right row built for a
   narrow column, and three of them stacked in a wide card wastes the width
   that made the card wide. */
function Figure({ label, value, note }) {
  return (
    <div className="min-w-0">
      <dt className="text-label text-ink-muted">{label}</dt>
      <dd className="mt-0.5">
        <span className="font-mono text-h2 font-semibold text-ink">{value}</span>
        {note && (
          <span className="mt-0.5 block text-data text-ink-muted">{note}</span>
        )}
      </dd>
    </div>
  );
}

/* ── 🆕 THE SIX-MONTH EMPLOYMENT SURVEY — ACEN question 17, 2026-09-25 ──
   Under NCLEX, because it is the next thing that happens to a graduated
   class: graduation → licensure → six months on, "are you working in
   nursing?". The Director comes HERE in February for the addresses, and Betty
   types the replies into ACEN card 4 in October. See `survey.js` for why it is
   on this page and not in ACEN.

   ⚠️ ONE BUTTON COPIES, AND NOTHING IS SENT FROM HERE. The Director sends from
   her own mailbox; an app that emailed graduates would be a mail system with a
   college's name on it. Semicolons, because that is what Outlook's To and Bcc
   boxes take.

   ⚠️ A MISSING ADDRESS IS NAMED, NOT SKIPPED. A graduate left off the copied
   list is a graduate who is never asked, and nothing downstream would show it.
   So the line counts them and the list puts an Add link on each. */
function SurveyCard({ survey, cohortId }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const total = survey.list.length;
  const have = survey.withEmail.length;
  const missing = total - have;

  function copy() {
    /* Wrapped: the clipboard API rejects on an insecure origin and in a window
       that has lost focus. The addresses are readable in the list, so a
       failure here stays silent rather than putting up a banner. */
    try {
      navigator.clipboard?.writeText(survey.withEmail.map((s) => s.email).join("; "));
    } catch {
      /* ignored */
    }
    setCopied(true);
  }

  return (
    <Card title="Six-month employment survey">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <div className="min-w-0">
          <p className="text-sm text-ink-2">
            <span className="font-medium text-ink">Due {survey.due}</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            {have} of {total} graduates have a personal email on record
            {missing > 0 ? `. ${missing} ${missing === 1 ? "does" : "do"} not.` : "."}
          </p>
          {/* The whole flow — intake to ACEN — lives on its own page under
              Guides. One quiet link, not the timeline again. */}
          <a
            href={`#/guides/survey-timeline?cohort=${cohortId}`}
            className="mt-1.5 inline-block rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            How the survey works, step by step
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            icon={null}
            onClick={() => setOpen((was) => !was)}
            aria-expanded={open}
            aria-controls="survey-list"
          >
            {open ? "Hide list" : "See list"}
          </Button>
          <Button
            variant="create"
            icon={copied ? CheckIcon : MailIcon}
            disabled={have === 0}
            onClick={copy}
          >
            {copied ? "Copied" : "Copy emails"}
          </Button>
        </div>
      </div>

      {open && (
        <div id="survey-list" className="overflow-x-auto border-t border-line-soft">
          <table className="w-full min-w-[30rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface-sunk">
                <th scope="col" className="px-5 py-2 text-micro font-medium uppercase text-ink-muted">
                  Graduate
                </th>
                <th scope="col" className="px-5 py-2 text-micro font-medium uppercase text-ink-muted">
                  Personal email
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {survey.list.map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-2.5 align-top">
                    <a
                      href={`#/students/${s.id}`}
                      className="text-sm font-medium text-ink underline-offset-2 hover:text-action hover:underline"
                    >
                      {s.name}
                    </a>
                    <span className="ml-2 font-mono text-data text-ink-muted">{s.id}</span>
                  </td>
                  <td className="px-5 py-2.5 align-top">
                    {s.email ? (
                      <span className="break-all text-sm text-ink-2">{s.email}</span>
                    ) : (
                      <span className="text-sm text-ink-muted">
                        Not on record ·{" "}
                        <a
                          href={`#/students/${s.id}/edit`}
                          className="font-medium text-action underline-offset-2 hover:underline"
                        >
                          Add
                        </a>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

export default function OverviewTab({
  cohort,
  detail,
  exceptions,
  transition,
  onDismissTransition,
}) {
  const graduated = cohort.status === "graduated";
  const breakdown = Object.entries(detail.exceptionBreakdown);
  const active = graduated ? cohort.graduates : cohort.students;
  /* EVERYONE WHO WALKED, not `cohort.graduates`. That field excludes
     reinstated joiners because it is the completion rate's numerator (Q16),
     and a joiner who graduates sits NCLEX like anyone else — using it here
     would shrink the denominator of a figure that goes to ACEN. */
  const licensure = licensureFor(cohort.id, cohort.graduates + detail.reinstated);
  const survey = surveyFor(cohort);

  return (
    <>
      {/* ── AFTER A TRANSITION (#12 ADVANCE OR #13 GRADUATE) ────────────────
          Both land here rather than on the Roster, because what they change is
          the cohort's POSITION and the figures it just wrote — not who is on
          the list.

          Each restates the fraction it recorded, because those figures end up
          in a regulatory submission and this is the last moment anyone sees
          them in context. `info` tone: azure is the app's own voice, and the
          design system is explicit that confirmation reuses the primary rather
          than adding a ninth green. */}
      {transition && (
        <div className="border-b border-line-soft px-5 pt-5">
          <Alert
            tone="info"
            title={
              transition.kind === "graduate"
                ? `Cohort graduated — ${transition.total} students, ${formatDate(transition.date)}`
                : `Advanced to Semester ${transition.nextSemester}, effective ${transition.effective}`
            }
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span>
                {transition.kind === "graduate" ? (
                  <>
                    <span className="font-mono font-medium">
                      {transition.onTime}
                    </span>{" "}
                    on time
                    {transition.late > 0 && (
                      <>
                        ,{" "}
                        <span className="font-mono font-medium">
                          {transition.late}
                        </span>{" "}
                        beyond the advertised length
                      </>
                    )}
                    . Completion rate recorded as{" "}
                    <span className="font-mono">
                      {transition.originals}/{transition.census} ={" "}
                      {transition.completion}%
                    </span>
                    .{" "}
                  </>
                ) : (
                  <>
                    <span className="font-mono font-medium">
                      {transition.advanced}
                    </span>{" "}
                    advanced
                    {transition.repeating > 0 && (
                      <>
                        ,{" "}
                        <span className="font-mono font-medium">
                          {transition.repeating}
                        </span>{" "}
                        repeating
                      </>
                    )}
                    {transition.joined > 0 && (
                      <>
                        ,{" "}
                        <span className="font-mono font-medium">
                          {transition.joined}
                        </span>{" "}
                        joined by reinstatement
                      </>
                    )}
                    . The closing semester was recorded as{" "}
                    <span className="font-mono">
                      {transition.ended}/{transition.started} ={" "}
                      {transition.progression}%
                    </span>
                    .{" "}
                    {/* The Advance screen warned that this figure was
                        provisional; the confirmation has to carry the same
                        caveat, or the warning dies at the moment the number
                        becomes real and a reader is left with a settled-looking
                        rate. Client Q14 = B — an unresolved Incomplete is not
                        counted until it is finished. */}
                    {transition.heldIncomplete > 0 && (
                      <>
                        {transition.heldIncomplete === 1
                          ? "One student was"
                          : `${transition.heldIncomplete} students were`}{" "}
                        left out of that figure for an unresolved Incomplete, so
                        it rises to{" "}
                        <span className="font-mono">
                          {transition.endedIfResolved}/{transition.started} ={" "}
                          {transition.progressionIfResolved}%
                        </span>{" "}
                        if they all resolve.{" "}
                      </>
                    )}
                  </>
                )}
                <em className="not-italic text-ink-muted">
                  Not persisted — this prototype has no database, so the figures
                  above have not moved.
                </em>
              </span>
              <button
                type="button"
                onClick={onDismissTransition}
                className={[
                  "shrink-0 rounded-md px-1.5 py-0.5 text-label font-medium text-action",
                  "transition-colors duration-quick ease-out-soft hover:bg-action-wash",
                ].join(" ")}
              >
                Dismiss
              </button>
            </div>
          </Alert>
        </div>
      )}

      {/* `items-start` — WITHOUT IT A GRID STRETCHES EVERY ITEM to the height
          of the tallest one, so the Exceptions card grew a slab of empty white
          to match the column beside it. A card whose height is borrowed from
          its neighbour reads as a card with content missing.

          It also lets the wide card below sit tight under both of them rather
          than under a pair of stretched boxes. */}
      <div className="grid grid-cols-1 items-start gap-shell p-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      {/* THE LEFT COLUMN — the cohort's own numbers, stacked. The completion
          rate (or the exceptions, while it is still running) and then, for a
          graduated cohort, what happened at licensure. In that order because
          it is the order the events happen in. */}
      <div className="flex min-w-0 flex-col gap-shell">
      {/* A FINISHED COHORT GETS THE COMPLETION ARITHMETIC, NOT AN EXCEPTIONS
          CARD. Nobody in it is in an exception state, so the card would say
          "no exceptions" — a true sentence with no reader. What IS read on a
          graduated cohort is its completion rate, because that figure goes
          into an ACEN submission and has to be defensible years later.

          So the wide card becomes the fraction, worked out in full: numerator,
          denominator, and the exclusion that makes them differ. This is
          COHORTS.md §5 shown rather than stated — and it is the one screen
          where getting it wrong is expensive. */}
      {graduated ? (
        <Card title="Completion rate">
          <div className="px-5 py-5">
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-mono text-display font-bold text-ink">
                {cohort.completion}
                <span className="text-h2 text-ink-muted">%</span>
              </span>
              <span className="font-mono text-body text-ink-2">
                {cohort.graduates} of {cohort.census}
              </span>
            </p>

            <p className="mt-3 text-sm text-ink-muted">
              Graduates from the original intake, divided by the census-date
              headcount.
            </p>
          </div>

          <dl className="divide-y divide-line-soft border-t border-line-soft">
            <Pair
              label="Graduated from original intake"
              value={<span className="font-mono">{cohort.graduates}</span>}
            />
            <Pair
              label="Census intake"
              value={<span className="font-mono">{cohort.census}</span>}
              note="the denominator"
            />
            {detail.reinstated > 0 && (
              <Pair
                label="Reinstated joiners who graduated"
                value={<span className="font-mono">{detail.reinstated}</span>}
                note="excluded — counted toward their original cohort"
              />
            )}
          </dl>

          {detail.reinstated > 0 && (
            <p className="border-t border-line-soft px-5 py-3 text-sm text-ink-muted">
              {cohort.graduates + detail.reinstated} students graduated with
              this cohort, but {detail.reinstated} of them joined by
              reinstatement — so the rate is{" "}
              <span className="font-mono">
                {cohort.graduates}/{cohort.census}
              </span>
              , not{" "}
              <span className="font-mono">
                {cohort.graduates + detail.reinstated}/{cohort.census}
              </span>
              . This is the client&rsquo;s own rule, taken from their Program
              Data workbook.
            </p>
          )}
        </Card>
      ) : (
      <Card title="Exceptions">
        {breakdown.length > 0 ? (
          <>
            <ul className="divide-y divide-line-soft">
              {breakdown.map(([statusKey, count]) => (
                <ExceptionRow
                  key={statusKey}
                  statusKey={statusKey}
                  count={count}
                  total={active}
                />
              ))}
            </ul>

            <p className="border-t border-line-soft px-5 py-3 text-sm text-ink-muted">
              {exceptions} of {active} active students are in an exception
              state. Roughly 30–50% of rows carry one in the client's own
              worksheets, so this is the main event rather than a side path.
            </p>
          </>
        ) : (
          /* A cohort with no exceptions is a real and good state, not an empty
             table. It gets a sentence rather than the empty-state furniture —
             an icon and a heading here would dramatise the absence of a
             problem. */
          <p className="px-5 py-6 text-sm text-ink-muted">
            No student in this cohort is currently in an exception state.
          </p>
        )}
      </Card>
      )}

      {/* ── NCLEX LICENSURE — Client Q13 = A, answered 2026-09-09 ──────────
          UNDER THE COMPLETION RATE, in the same column, at the same width.
          It briefly spanned the whole grid and that was too much: a card that
          wide put its four figures a long way apart and made the licensure
          block shout louder than the completion rate above it — which is the
          wrong way round, since completion is the figure the cohort is judged
          on and licensure is what happens afterwards. Dinesh's call.

          The 1fr column is still wide enough for the thing that mattered about
          the width: the rate on the left and the three figures ACROSS from it.
          Read vertically they are four separate facts; read across they are
          one sentence — how many finished, how many sat, how many the Board
          has reported on, and what fraction of those passed first time.

          The card draws THREE figures because her answer described three, and
          the middle one is what a two-figure card would have lost:

            Sat           who has taken it              monthly ABN report
            Confirmed     who an annual report covers   January report
            Passed first  the ACEN numerator            January report

          ⚠️ THE RATE DIVIDES BY CONFIRMED, NOT BY SAT. A graduate who sat in
          March is not in any annual report until the following January, so
          including them would put a known-unknown in the denominator and the
          rate would lurch every January for reasons unrelated to the students.
          See licensure.js for the whole derivation.

          NO COLOUR ON THE RATE, deliberately. She tracks it "against the
          expected level of achievement" for ACEN and did not say what that
          level is, so there is no threshold to judge against — and inventing
          one would be inventing an accreditation verdict. Same rule #10
          applies to progression, and for the same reason. */}
      {graduated && (
        <Card title="NCLEX licensure">
          {licensure.entered ? (
            <div className="grid gap-x-8 gap-y-5 px-5 py-5 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)]">
              {/* THE RATE LEADS. It is the only reason anyone opens this card,
                  and the fraction under it is what makes it checkable — a bare
                  86% invites exactly the question the next line answers. */}
              <div className="md:border-r md:border-line md:pr-8">
                <p className="font-mono text-display font-bold text-ink">
                  {licensure.rate}
                  <span className="text-h2 font-normal text-ink-muted">%</span>
                </p>
                <p className="mt-0.5 text-sm font-medium text-ink-2">
                  First-time pass rate
                </p>
                <p className="mt-2 font-mono text-data text-ink-muted">
                  {licensure.passedFirst} of {licensure.confirmed} confirmed
                </p>
              </div>

              <div className="min-w-0">
                {/* ACROSS, not stacked. Left to right these three read as the
                    funnel they are: everyone who finished → everyone who has
                    sat → everyone the Board has reported on. The rate to the
                    left divides the last of them. */}
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                  <Figure
                    label="Graduates"
                    value={licensure.walked}
                    note="joiners included"
                  />
                  <Figure
                    label="Have sat NCLEX"
                    value={licensure.sat}
                    note={
                      licensure.notSat > 0
                        ? `${licensure.notSat} not sat yet`
                        : "all of them"
                    }
                  />
                  {/* THE WAIT IS ITS OWN FIGURE. These students have a result;
                      the Board simply has not reported it. That is a different
                      thing from not having sat, and a director reading "2 not
                      counted" needs to know which before chasing anyone. */}
                  <Figure
                    label="Confirmed by the Board"
                    value={licensure.confirmed}
                    note={
                      licensure.awaiting > 0
                        ? `${licensure.awaiting} awaiting January`
                        : "all reported"
                    }
                  />
                </dl>

                <p className="mt-5 border-t border-line-soft pt-3.5 text-data text-ink-muted">
                  Two reports, two clocks. The Board&rsquo;s{" "}
                  <span className="font-medium text-ink-2">monthly</span> report
                  says who tested; only the{" "}
                  <span className="font-medium text-ink-2">
                    {licensure.report}
                  </span>{" "}
                  annual report says whether each of them passed on the first
                  attempt &mdash; which is the figure ACEN asks for.
                </p>
              </div>
            </div>
          ) : (
            /* NOT AN ERROR STATE. Client Q8 is "start fresh, nothing
               historical", so on day one every graduated cohort reads like this
               and will until the first monthly report is entered. The line says
               what is needed and where it comes from, not that something is
               wrong. */
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
              <p className="max-w-[68ch] text-sm text-ink-muted">
                No licensure figures recorded for this cohort yet. They come
                from the Alabama Board of Nursing &mdash; a monthly report of
                who tested, and each January an annual report giving the
                first-attempt result for the previous calendar year.
              </p>
              <p className="inline-flex shrink-0 items-center gap-2 rounded-md bg-warn-50 px-2.5 py-1.5 text-data text-warn-600">
                Nothing entered
              </p>
            </div>
          )}
        </Card>
      )}

      {survey && survey.list.length > 0 && (
        <SurveyCard survey={survey} cohortId={cohort.id} />
      )}
      </div>

      <div className="flex min-w-0 flex-col gap-shell">
        <Card title="Census record">
          <dl className="divide-y divide-line-soft">
            <Pair label="Programme" value={cohort.program} />
            {cohort.track && <Pair label="Track" value={cohort.track} />}
            <Pair
              label="Site"
              value={cohort.site}
              note={cohort.sitting ? `${cohort.sitting} sitting` : null}
            />
            <Pair label="Intake term" value={detail.intakeTerm} />
            <Pair label="Census date" value={detail.censusDate} />
            {/* THE DENOMINATOR, named as such. This figure is frozen at #11
                and every completion rate the college files divides by it, so
                calling it "headcount" here and "denominator" in the reports
                would be two names for the number that has to be defended. */}
            <Pair
              label="Census headcount"
              value={<span className="font-mono">{cohort.census}</span>}
              note="the completion-rate denominator"
            />
            <Pair
              label="Expected graduation"
              value={`${cohort.code.slice(0, 2)}/20${cohort.code.slice(2)}`}
              note="the cohort code is this date"
            />
          </dl>
        </Card>

      </div>

    </div>
    </>
  );
}

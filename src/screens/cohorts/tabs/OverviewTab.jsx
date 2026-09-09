import Alert from "../../../components/ui/Alert";
import { STATUS_TOKENS } from "../../dashboard/demoData";
import { formatDate } from "../terms";
import { licensureFor } from "../licensure";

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

      <div className="grid grid-cols-1 gap-shell p-5 xl:grid-cols-[minmax(0,1fr)_360px]">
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

        {/* NCLEX LICENSURE — Client Q13 = A, answered 2026-09-09, and only ever
            on a graduated cohort. It was a gated placeholder until then.

            The card draws THREE figures because her answer described three,
            and the middle one is the one a two-figure card would have lost:

              Sat           who has taken it              monthly ABN report
              Confirmed     who an annual report covers   January report
              Passed first  the ACEN numerator            January report

            ⚠️ THE RATE DIVIDES BY CONFIRMED, NOT BY SAT. A graduate who sat in
            March is not in any annual report until the following January, so
            including them would put a known-unknown in the denominator and the
            rate would lurch every January for reasons unrelated to the
            students. See licensure.js for the whole derivation.

            NO COLOUR ON THE RATE, deliberately. She tracks it "against the
            expected level of achievement" for ACEN and did not say what that
            level is, so there is no threshold to judge against — and inventing
            one would be inventing an accreditation verdict. Same rule #10
            applies to progression, and for the same reason. */}
        {graduated && (
          <Card title="NCLEX licensure">
            {licensure.entered ? (
              <>
                {/* The rate leads, because it is the figure that reaches ACEN
                    and the only reason anyone opens this card. The fraction
                    underneath is what makes it checkable — a bare 86% invites
                    the question this line answers. */}
                <div className="border-b border-line-soft px-5 py-4">
                  <p className="font-mono text-display font-bold text-ink">
                    {licensure.rate}
                    <span className="text-h2 font-normal text-ink-muted">%</span>
                  </p>
                  <p className="mt-0.5 text-sm text-ink-2">
                    First-time pass rate &mdash;{" "}
                    <span className="font-mono">
                      {licensure.passedFirst} of {licensure.confirmed}
                    </span>{" "}
                    confirmed
                  </p>
                  <p className="mt-2 text-data text-ink-muted">
                    From the Board&rsquo;s {licensure.report} annual report,
                    which is the one that says whether each student passed on
                    the first attempt.
                  </p>
                </div>

                <dl className="divide-y divide-line-soft">
                  <Pair
                    label="Graduates"
                    value={licensure.walked}
                    note="everyone who finished, joiners included"
                  />
                  <Pair
                    label="Have sat NCLEX"
                    value={licensure.sat}
                    note={
                      licensure.notSat > 0
                        ? `${licensure.notSat} ${licensure.notSat === 1 ? "graduate has" : "graduates have"} not sat it yet`
                        : "all of them"
                    }
                  />
                  {/* THE WAIT, and it only appears when there is one. These
                      students have a result; the Board simply has not reported
                      it yet, and that is a different thing from not having sat
                      — a director reading "2 not counted" needs to know which
                      of the two it is before deciding whether to chase anyone. */}
                  {licensure.awaiting > 0 && (
                    <Pair
                      label="Awaiting confirmation"
                      value={licensure.awaiting}
                      note={`sat this calendar year — the next January report covers ${licensure.awaiting === 1 ? "them" : "them"}`}
                    />
                  )}
                </dl>
              </>
            ) : (
              /* NOT AN ERROR STATE. Client Q8 is "start fresh, nothing
                 historical", so on day one every graduated cohort reads like
                 this and will until the first monthly report is entered. The
                 line therefore says what is needed and where it comes from,
                 not that something is wrong. */
              <div className="px-5 py-4">
                <p className="text-sm text-ink-muted">
                  No licensure figures recorded for this cohort yet. They come
                  from the Alabama Board of Nursing &mdash; a monthly report of
                  who tested, and each January an annual report giving the
                  first-attempt result for the previous calendar year.
                </p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-warn-50 px-2.5 py-1.5 text-data text-warn-600">
                  Nothing entered
                </p>
              </div>
            )}
          </Card>
        )}
        )}
      </div>
      </div>
    </>
  );
}

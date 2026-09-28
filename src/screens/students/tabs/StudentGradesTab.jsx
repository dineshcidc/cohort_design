import { useState } from "react";
import {
  gradeRecord,
  nonProgressionWatch,
  TRANSITION_PREREQ,
  COURSES,
  MOBILITY,
} from "../courses";
import {
  CheckCircleIcon,
  ClockIcon,
  AlertIcon,
  TermIcon,
  ChevronDownIcon,
} from "../../../components/icons";

/* ============================================================================
   COURSE & GRADE PROGRESS — one student, every requirement, by semester

   Unblocked 2026-09-08 when the client's course document arrived. Everything
   on this tab comes from `courses.js`, which is their curriculum transcribed
   and cross-checked in COURSES.md before a line of this was written.

   ── WHY THIS IS A LIST AND NOT A GRID ───────────────────────────────────
   #8 Progression Tracker is the GRID: many students down, fourteen course
   columns across. This is one student, and rotating that grid to a single row
   would give fourteen columns of one cell each — unreadable, and it would hide
   the thing that actually matters here, which is the SEMESTER GROUPING. A
   student's courses are not a flat set; they are five ordered blocks, and the
   client's own document is organised exactly that way.

   ── THE CELL CARRIES A LETTER, AND WHY THAT IS NOT THE WHOLE STORY ──────
   Client Q1: "the letter grade", and on a failure "we enter the failing grade
   and color the row red". Both are honoured. But their handbook adds something
   the letter hides:

     nursing course   C is 75%
     academic course  C is 70%

   So a C in BIO 201 and a C in NUR 112 are NOT the same achievement, and a
   screen showing only the letter says they are. Every row therefore carries
   its own pass mark, and nursing rows are marked as nursing — that difference
   is also why #12 Advance repeats a semester for a failed nursing course and
   does not for an academic one.

   ── REPEATS SIT BESIDE, NOT BEHIND ──────────────────────────────────────
   Client Q3: the new grade replaces the old one, "but we want both attempts
   visible". So a repeated course shows the current grade at full weight with
   the previous attempt struck through beside it. Putting the old attempt
   behind a click would satisfy the letter of that answer and lose its point.

   ── WHAT IS DELIBERATELY EMPTY ──────────────────────────────────────────
   Client Q8, "start fresh, nothing historical": on go-live every cell here is
   empty and fills in term by term. A semester the cohort has not reached shows
   its courses with no grade, because the courses are known long before the
   marks are — and that IS the useful view for a director planning ahead.

   ── THE DOSAGE GATE STAYS OUT, AND THAT IS NOW HER DECISION ─────────────
   Their handbook: "Courses with a dosage calculation component require an 85%
   grade in that component to pass the entire course." Q19 asked whether to
   record the dosage result beside the grade, and she answered B: "the course
   grade on its own is enough. If they fail dosage they fail the course, and
   that is what gets recorded."

   ⚠️ WHICH MADE A LINE ON THIS SCREEN WRONG. It read "a passing grade alone
   does not always mean a pass" — true while we assumed the two were recorded
   separately, and false under B. Under B the grade IS the outcome: the dosage
   rule has already been applied by the time anyone types a letter here, so
   there is no case where this tab shows a pass over a dosage failure. The line
   now says the useful half of that — the rule exists, and the grade already
   accounts for it — which is what stops a reader hunting for a figure this
   system will never hold.

   ── AND A `W` IS A CELL VALUE, WITH A RULE READING ACROSS THEM ──────────
   Q20 = A: two course withdrawals in SEPARATE semesters is non-progression,
   and she asked to be warned as soon as it happens. The withdrawals show as
   `W` cells in the semesters they happened in; the warning sits at the top of
   this tab, because that is the one screen where both of them are visible at
   once. The rule itself is in courses.js — see the note there on why counting
   withdrawals instead of semesters is the wrong build.
   ========================================================================= */

const STATE = {
  passed: {
    label: "Passed",
    dot: "bg-step-done-fill text-step-done-text",
    icon: CheckCircleIcon,
  },
  failed: {
    label: "Unsuccessful",
    dot: "bg-st-nursing-fill text-st-nursing-text",
    icon: AlertIcon,
  },
  incomplete: {
    label: "Incomplete",
    dot: "bg-st-incomplete-fill text-st-incomplete-text",
    icon: ClockIcon,
  },
  current: {
    label: "In progress",
    dot: "bg-step-now-fill text-step-now-text",
    icon: ClockIcon,
  },
  /* The client's own Withdrew colour, not the failure red. Dropping a course
     is not failing it, and their COLOR CODES worksheet already separates the
     two — borrowing red here would say something about the student that the
     record does not. */
  withdrawn: {
    label: "Withdrawn",
    dot: "bg-st-withdrew-fill text-st-withdrew-text",
    icon: AlertIcon,
  },
  ahead: { label: "Not yet taken", dot: "bg-surface-alt text-ink-faint", icon: TermIcon },
  /* 🆕 "E" — not required to take NUR 209 (Betty, design review Q1). Grey
     and a tick: nothing is owed, and nothing was graded. */
  exempt: {
    label: "Exempt",
    dot: "bg-surface-alt text-ink-2",
    icon: CheckCircleIcon,
  },
  prior: {
    label: "Completed before this cohort",
    dot: "bg-st-reinstated-fill text-st-reinstated-text",
    icon: CheckCircleIcon,
  },
};

/* The letter, at the size a letter grade deserves. It is the one thing on the
   row a person is looking for, and at `text-sm` it was losing to the course
   name beside it. */
function Grade({ course }) {
  const state = STATE[course.state];

  if (course.grade) {
    const failed = course.state === "failed";
    const withdrawn = course.state === "withdrawn";
    return (
      <span className="flex items-baseline justify-end gap-2">
        {/* Q3: the replaced attempt stays visible, struck through, BEFORE the
            current one — so the pair reads left to right as a history. */}
        {course.prior && (
          <span className="font-mono text-data text-ink-faint line-through">
            {course.prior.grade}
          </span>
        )}
        <span
          className={[
            "font-mono text-h3 font-semibold tabular-nums",
            failed && "text-st-nursing-text",
            withdrawn && "text-st-withdrew-text",
            !failed && !withdrawn && "text-ink",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {course.grade}
        </span>
      </span>
    );
  }

  return (
    <span className="text-data text-ink-muted">
      {course.state === "incomplete" ? "I" : state?.label}
    </span>
  );
}

function CourseRow({ course }) {
  const state = STATE[course.state] ?? STATE.ahead;
  const Glyph = state.icon;
  const failed = course.state === "failed";

  return (
    /* Q1: "we enter the failing grade AND color the row red." The whole row,
       not the cell — that is what their worksheet does and what staff scan
       for. Everything else stays on the plain surface so the red is rare. */
    <tr
      data-status={failed ? "nursing" : undefined}
      className={[
        "border-t border-line-soft transition-colors duration-instant ease-out-soft",
        failed ? "bg-st-nursing-fill/60" : "hover:bg-surface-sunk",
      ].join(" ")}
    >
      <td className="py-3 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={[
              "inline-flex size-7 shrink-0 items-center justify-center rounded-full",
              state.dot,
            ].join(" ")}
          >
            <Glyph size={15} />
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-sm font-medium text-ink">
                {course.code}
              </span>
              {/* NURSING is called out and ACADEMIC is not, because only one
                  of them changes what happens on failure: a nursing course
                  repeats the semester, an academic one does not. Marking both
                  would be two labels where one carries the consequence. */}
              {course.nursing && (
                <span className="rounded-sm bg-surface-alt px-1.5 py-0.5 text-micro font-medium uppercase text-ink-2">
                  Nursing
                </span>
              )}
            </p>
            <p className="mt-0.5 text-sm text-ink-muted">{course.name}</p>
            {course.prior && (
              <p className="mt-1 text-data text-ink-muted">
                Repeated &mdash; first attempt {course.prior.grade} in{" "}
                {course.prior.term}
              </p>
            )}
          </div>
        </div>
      </td>

      <td className="px-3 py-3 text-right align-middle">
        <span className="font-mono text-data text-ink-muted">
          {course.credits}
        </span>
      </td>

      <td className="px-3 py-3 text-right align-middle">
        <span className="text-data text-ink-muted">
          {course.passMark}%
        </span>
      </td>

      <td className="py-3 pl-3 pr-5 text-right align-middle">
        <Grade course={course} />
      </td>
    </tr>
  );
}

/* ── AN ACCORDION, AND WHAT DECIDES WHICH ONE IS OPEN ────────────────────
   Five semesters of fourteen courses is a long scroll where most rows are
   settled and only one or two need anything. Collapsing them is Dinesh's call
   and it is right — but an accordion that opens nothing is a wall of headers,
   and one that opens everything is the list we already had.

   So the rule is: OPEN WHAT NEEDS ATTENTION.

     · the semester the student is sitting in
     · any semester holding a failure or an unresolved Incomplete

   A failure can be behind them — a student who failed in semester 2 and
   repeated it should still land on that row, because it is the reason their
   record looks the way it does. Everything settled starts shut, with its
   headline on the header so nothing is hidden, only folded. */
function Semester({ block, program, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);

  const done = block.courses.filter((c) => c.state === "passed").length;
  const earned = block.courses
    .filter((c) => c.state === "passed")
    .reduce((n, c) => n + c.credits, 0);

  const attention = block.courses.filter(
    (c) => c.state === "failed" || c.state === "incomplete",
  );
  const running = block.courses.some((c) => c.state === "current");
  const complete = done === block.courses.length;
  /* Read BEFORE complete and before the fallback. A prior semester passes
     neither test — nothing in it is `passed` — so without this it fell to the
     bottom of the chain and borrowed the words meant for a semester the
     student has not reached yet. */
  const prior = block.prior === true;
  /* 🆕 "E" for the whole block — the bridge, for a student not required to
     take NUR 209 (Betty, design review Q1). Not "Not yet taken". */
  const exempt = block.courses.length > 0 && block.courses.every((c) => c.state === "exempt");
  const panelId = `sem-${block.semester}-panel`;

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface">
      {/* The whole header is the control. A chevron-only target on a 900px bar
          is a small button with a large decoy beside it. */}
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className={[
            "flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5 text-left",
            "transition-colors duration-quick ease-out-soft",
            open ? "border-b border-line bg-surface-sunk" : "hover:bg-surface-sunk",
          ].join(" ")}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className={[
                "inline-flex size-9 shrink-0 items-center justify-center rounded-md",
                attention.length
                  ? "bg-st-nursing-fill text-st-nursing-text"
                  : running
                    ? "bg-step-now-fill text-step-now-text"
                    : prior
                      ? "bg-st-reinstated-fill text-st-reinstated-text"
                      : complete
                        ? "bg-step-done-fill text-step-done-text"
                        : "bg-surface-alt text-ink-faint",
              ].join(" ")}
            >
              {attention.length ? (
                <AlertIcon size={18} />
              ) : running ? (
                <ClockIcon size={18} />
              ) : prior || complete ? (
                <CheckCircleIcon size={18} />
              ) : (
                <TermIcon size={18} />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-h3 text-ink">
                {block.label ?? `Semester ${block.semester}`}
              </span>
              <span className="block text-label text-ink-muted">
                {block.courses.length} {block.courses.length === 1 ? "course" : "courses"} · {block.credits} credits
              </span>
            </span>
          </span>

          <span className="flex items-center gap-3">
            {/* THE HEADLINE STAYS VISIBLE WHEN SHUT. A collapsed semester that
                says only "Semester 2" makes a reader open all five to find the
                one they want, which is the scroll the accordion removed. */}
            {attention.length > 0 ? (
              <span className="rounded-sm bg-st-nursing-fill px-2 py-0.5 text-label font-medium text-st-nursing-text">
                {attention.length === 1
                  ? attention[0].state === "incomplete"
                    ? "Incomplete"
                    : "Unsuccessful"
                  : `${attention.length} to resolve`}
              </span>
            ) : running ? (
              <span className="rounded-sm bg-step-now-fill px-2 py-0.5 text-label font-medium text-step-now-text">
                In progress
              </span>
            ) : exempt ? (
              <span className="rounded-sm bg-surface-alt px-2 py-0.5 text-label font-medium text-ink-2">
                Exempt
              </span>
            ) : prior ? (
              /* NOT "Not yet taken", and not a credit count either. This
                 semester IS behind them — Client Q7: passing reinstatement
                 testing means those semesters "count as completed" — but the
                 credits were earned somewhere this system cannot add up, so
                 printing "0/5 passed · 0 cr" would be a second wrong answer
                 dressed as arithmetic. The word, and only the word. */
              <span className="rounded-sm bg-st-reinstated-fill px-2 py-0.5 text-label font-medium text-st-reinstated-text">
                Completed before this cohort
              </span>
            ) : (
              <span className="font-mono text-data text-ink-muted">
                {done > 0
                  ? `${done}/${block.courses.length} passed · ${earned} cr`
                  : "Not yet taken"}
              </span>
            )}
            <ChevronDownIcon
              size={16}
              aria-hidden="true"
              className={[
                "shrink-0 text-ink-muted transition-transform duration-quick ease-out-soft",
                open ? "rotate-180" : "",
              ].join(" ")}
            />
          </span>
        </button>
      </h3>

      <div id={panelId} hidden={!open}>
        {/* ── WHERE THESE RAN, AND WHY THE GRADE COLUMN IS EMPTY ──────────
            The rows below each say "Completed before this cohort" and that is
            only half an answer. Betty asked the other half — WHERE — and a
            reader who opens this panel is asking it too, because a table of
            ticks with an empty Grade column looks like data that failed to
            load.

            Two sentences, because there are two different facts and they come
            from different places. The first is the college’s rule (Q7:
            reinstatement testing means those semesters count as completed).
            The second is about US — this app did not exist yet. Merging them
            would let a reader think the missing grade is the rule, and it is
            not: it is our own history, and it stops being true for anyone
            reinstated from here on.

            🔴 SO THIS WILL NEED A SECOND SHAPE. Once a student is reinstated
            out of a cohort Easy Cohort itself ran, the grades WILL be held and
            this panel should show them rather than explain their absence. The
            question is with Betty. */}
        {prior && (
          <p className="flex items-start gap-2.5 border-b border-line-soft bg-surface-sunk px-5 py-3">
            <span aria-hidden="true" className="mt-px shrink-0 text-st-reinstated-text">
              <CheckCircleIcon size={15} />
            </span>
            <span className="min-w-0 text-data text-ink-muted">
              {block.priorCohort ? (
                <>
                  These ran in{" "}
                  <span className="font-medium text-ink-2">{block.priorCohort}</span>
                  , and reinstatement testing counted them as complete.
                </>
              ) : (
                "These ran with an earlier cohort, and reinstatement testing counted them as complete."
              )}{" "}
              That cohort finished before Easy Cohort held records, so no
              grades were captured for it.
            </span>
          </p>
        )}

        <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <caption className="sr-only">
            {block.label ?? `Semester ${block.semester}`} courses for this {program} student
          </caption>
          <thead>
            {/* ⚠️ WHITE, while every list table in the product took
                `bg-surface-sunk` on its header on 2026-09-15. Not an
                oversight: this table opens directly under a semester header
                that is already `bg-surface-sunk`, and two tinted bands with
                one hairline between them read as a single grey block rather
                than as a heading and a table.

                The rule, which `SemesterTable` states at length for the same
                reason: a header is tinted when it is the top band of a WHITE
                sheet, and stays white when it opens under a sunk one. */}
            <tr className="bg-surface">
              <th scope="col" className="py-2 pl-5 pr-3 text-micro font-medium uppercase text-ink-muted">
                Course
              </th>
              <th scope="col" className="px-3 py-2 text-right text-micro font-medium uppercase text-ink-muted">
                Credits
              </th>
              <th scope="col" className="px-3 py-2 text-right text-micro font-medium uppercase text-ink-muted">
                Pass mark
              </th>
              <th scope="col" className="py-2 pl-3 pr-5 text-right text-micro font-medium uppercase text-ink-muted">
                Grade
              </th>
            </tr>
          </thead>
          <tbody>
            {block.courses.map((c) => (
              <CourseRow key={c.code} course={c} />
            ))}
          </tbody>
        </table>
        </div>
      </div>

      {/* The licensure note their own document attaches to this semester. A
          student may leave as an LPN after semester 3 — that is a decision
          point, not a footnote. Folds with the panel: on a shut semester it
          would be a sentence with no table to belong to. */}
      {block.note && open && (
        <p className="border-t border-line-soft bg-surface-sunk px-5 py-3 text-data text-ink-muted">
          {block.note}
        </p>
      )}
    </section>
  );
}

export default function StudentGradesTab({ student, recorded }) {
  const record = gradeRecord(student);

  if (!record) {
    return (
      <div className="p-5">
        <section className="rounded-lg border border-line bg-surface p-5">
          <p className="text-h3 text-ink">No curriculum to show</p>
          <p className="mt-1.5 text-sm text-ink-muted">
            {student.program
              ? `No course list is held for ${student.program}.`
              : "This student has no program yet, so there is no set of courses to measure them against. It appears once they are placed in a cohort."}
          </p>
        </section>
      </div>
    );
  }

  /* An exempt NUR 209 is not owed (Betty, design review Q1), so it is in
     neither total — "0 / 21", not "0 / 31" for a student who will never
     sit it. */
  const all = record.flatMap((b) => b.courses).filter((c) => c.state !== "exempt");
  const passed = all.filter((c) => c.state === "passed");
  const earned = passed.reduce((n, c) => n + c.credits, 0);
  const total = all.reduce((n, c) => n + c.credits, 0);
  const transition = student.track === MOBILITY;
  const needsAttention = all.filter(
    (c) => c.state === "failed" || c.state === "incomplete",
  ).length;

  /* Which semesters start open: the one running, and any holding something
     unresolved. If a graduated student has neither, the LAST semester opens
     rather than none — landing on five shut headers reads as an empty tab. */
  const openSemesters = new Set(
    record
      .filter((b) =>
        b.courses.some(
          (c) =>
            c.state === "current" ||
            c.state === "failed" ||
            c.state === "incomplete",
        ),
      )
      .map((b) => b.semester),
  );
  if (openSemesters.size === 0) openSemesters.add(record[record.length - 1].semester);

  /* Client Q20. Null unless the handbook's bar has actually been reached, so
     the banner below cannot appear for a student with one withdrawal — or with
     two in the same semester, which is not the rule. */
  const watch = nonProgressionWatch(student);

  return (
    <div className="flex flex-col gap-shell p-5">
      {/* ── NON-PROGRESSION, AND THIS ONE IS AN ALERT ────────────────────
          The summary row below deliberately is not one — a statistic in an
          Alert gives a plain fact the voice of an announcement. This is the
          opposite case. It is not a statistic; it is the system telling the
          reader something they asked to be told, about a rule that spans two
          terms and that they said themselves is easy to miss.

          It sits ABOVE the summary because it is not a property of the credit
          count, and it names the two withdrawals with their terms rather than
          asserting "two separate semesters" — the reader can then see the rule
          being satisfied instead of taking our word for it. That is also what
          makes a false positive obvious rather than authoritative.

          WARN, DO NOT BAR. The handbook says non-progression results; Q7 and
          Q21 both put the decision with the Director of Nursing Programs and
          the Associate Dean, and this is the third place that rule holds. */}
      {watch && (
        <section
          data-status="withdrew"
          className="rounded-lg border-l-4 border-st-withdrew-edge bg-st-withdrew-fill px-5 py-4"
        >
          <p className="text-sm font-medium text-st-withdrew-text">
            Two course withdrawals, in separate semesters
          </p>
          <p className="mt-1.5 text-data text-ink-2">
            The handbook says withdrawing from a course in two separate
            semesters results in non-progression.
          </p>
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {watch.withdrawals.map((w) => (
              <li
                key={w.code}
                className="flex flex-wrap items-baseline gap-x-2.5 text-data text-ink-2"
              >
                <span className="font-mono font-medium text-ink">{w.code}</span>
                <span>{COURSES[w.code]?.name}</span>
                <span className="text-ink-muted">
                  semester {w.semester} &middot; {w.term}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-data text-ink-muted">
            Nothing is blocked. The Director of Nursing Programs and the
            Associate Dean decide what happens next.
          </p>
        </section>
      )}
      {/* ── A SUMMARY, NOT AN ALERT ──────────────────────────────────────
          This was an `Alert tone="info"`, and that was wrong twice.

          An Alert is for SAYING something. Holding a statistic in one gives a
          plain fact the voice of an announcement, and if every screen does
          that the tone stops meaning anything.

          It also carried a second sentence — "a nursing course needs 75% for a
          C… each row shows which mark applies to it" — which was the UI
          explaining itself. There is a column headed "Pass mark" showing 75%
          and 70%; telling the reader that column exists is worse than the
          column. Cut on Dinesh's question, and he was right to ask.

          ── AND THEN IT STOPPED BEING A CARD AT ALL ─────────────────────
          Dinesh again, and the diagnosis was the same shape as the wireframe
          one: "all looks box box one by one". He was right. Below this sit
          five semester cards, and a sixth bordered full-width box on top of
          them made the summary look like another semester rather than the
          total OF them.

          A total is not a peer of the things it totals. So it lost its border,
          its fill and its width and became three badges on the left — the
          lightest thing on the tab, sitting above the heaviest. The rhythm now
          goes label → cards, instead of card → cards → cards → cards.

          ── LABEL UNDER THE FIGURE, AND THREE DIFFERENT TINTS ───────────
          Both of those are Dinesh's, and both make the row work harder.

          The label moved OUT of the badge. Inside it, "45 / 66 credits" was
          one long pill and the eye had to read to the end to find out what the
          number was — so the badge held the figure at pill width instead, and
          the word sits under it where a caption belongs. Three short pills
          scan; three long ones are a sentence in three pieces.

          And each tint already means what it is doing here, which is the only
          reason there are three:

            credits earned   azure — the app's own measure of progress
            courses passed   the DONE green, the same one a passed course
                             carries in the table below
            to resolve       the client's nursing red, same as the row it
                             counts

          None of them is decoration, and the third only appears when it is
          not zero — which is what keeps its colour worth something.

          ── LABEL ON TOP, AND THE GREEN MOVED ───────────────────────────
          The label leads and the figure answers it, which is the order the
          reader actually asks in — "credits earned… how many?" With the label
          underneath, the eye met a number before it knew what was being
          counted, and three unexplained numbers in a row is a puzzle.

          It also earns being read: 13.5px, ink-2, semibold. At 12px muted it
          was a caption apologising for the badge above it.

          ── WHERE THE THREE TINTS ENDED UP ──────────────────────────────
          Green went to credits, then off the row entirely — Dinesh did not
          want it on either badge. What is left is the honest split, and it is
          also the last one available:

            credits earned   NEUTRAL. A credit total is a quantity, not a
                             state. Nothing has happened to a student because
                             they hold 45 credits, so nothing needs colouring.
            courses passed   azure, the app's own measure of progress
            to resolve       the client's nursing red, same as the row it
                             counts

          ⚠️ THE LIGHT PALETTE IS NOW SPENT. Every remaining pale fill is a
          client status: incomplete blue, optedtemp plum, withdrew yellow,
          academic ochre, optedperm green, reinstated grey. There is no fourth
          decorative tint to reach for, and inventing one would put a colour on
          this screen that means nothing while six nearby colours mean
          something exact. If another badge is ever added here, it takes
          neutral too.

          Badges are also a size down — px-2.5/py-1 at `text-data`. Beside a
          13.5px semibold label the old 13.5px pill was the same weight as its
          own heading, and a total should not shout as loud as the word for it. */}
      {recorded && (
        <p className="rounded-lg border border-action-edge bg-action-wash px-4 py-3 text-sm text-ink-2">
          <span className="font-medium text-action">{recorded.label}</span>{" "}
          was just recorded
          {recorded.effectiveDate ? ` — effective ${recorded.effectiveDate}` : ""}.
          The rows below are still derived from the roster, so they have not
          moved.
        </p>
      )}

      <ul className="-mt-1 flex flex-wrap items-start gap-x-7 gap-y-4">
        <li className="flex flex-col items-start gap-1.5">
          <span className="text-sm font-semibold text-ink-2">
            Credits earned
          </span>
          <span className="rounded-md bg-surface-alt px-2.5 py-1 font-mono text-data font-semibold tabular-nums text-ink">
            {earned}
            <span className="font-normal text-ink-muted"> / {total}</span>
          </span>
        </li>

        <li className="flex flex-col items-start gap-1.5">
          <span className="text-sm font-semibold text-ink-2">
            Courses passed
          </span>
          <span className="rounded-md bg-action-wash px-2.5 py-1 font-mono text-data font-semibold tabular-nums text-action">
            {passed.length}
            <span className="font-normal opacity-70"> / {all.length}</span>
          </span>
        </li>

        {needsAttention > 0 && (
          <li className="flex flex-col items-start gap-1.5">
            <span className="text-sm font-semibold text-ink-2">To resolve</span>
            <span className="rounded-md bg-st-nursing-fill px-2.5 py-1 font-mono text-data font-semibold tabular-nums text-st-nursing-text">
              {needsAttention}
            </span>
          </li>
        )}
      </ul>

      {/* Client Q2: the asterisk in their tracker marks mobility students "not
          required to take the first three semesters of nursing courses". Those
          courses are not missing from this record — they were never owed. */}
      {transition && (
        <section className="rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-st-reinstated-fill text-st-reinstated-text"
            >
              <CheckCircleIcon size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-h3 text-ink">Brought in before NUR 209</h3>
              <p className="text-label text-ink-muted">
                Required before the transition course, not part of the three
                semesters here
              </p>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2 border-t border-line-soft pt-4">
            {TRANSITION_PREREQ.map((code) => (
              <li
                key={code}
                className="inline-flex items-baseline gap-2 rounded-md bg-surface-alt px-2.5 py-1.5"
              >
                <span className="font-mono text-data font-medium text-ink-2">
                  {code}
                </span>
                <span className="text-data text-ink-muted">
                  {COURSES[code]?.credits}cr
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {record.map((block) => (
        <Semester
          key={block.semester}
          block={block}
          program={student.program}
          defaultOpen={openSemesters.has(block.semester)}
        />
      ))}

      {/* ⚠️ THE RULE STAYS, THE PROJECT STATUS GOES. Dinesh asked whether this
          was needed and the answer was: half of it.

          The rule itself changes how the Pass mark column reads — a student
          can hold a passing grade and still not pass — so leaving it out makes
          that column look more complete than it is. It is also HER handbook,
          so its absence would be the odd thing.

          The sentence that followed it ("which courses carry one… is with the
          college") was ours, not the reader's: nobody using this app can act
          on it. Same rule as the Q18 note on #10 and the licensure card on
          #7 — the UI states the fact, docs/04-client-questions tracks the ask. */}
      <p className="px-1 text-data text-ink-muted">
        Some courses also require 85% in a dosage calculation component to pass
        the course. The grade recorded here is the outcome after that rule has
        been applied &mdash; the component result itself is not held separately.
      </p>
    </div>
  );
}

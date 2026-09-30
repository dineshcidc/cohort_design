import CohortIdentity, { fullName } from "../../components/cohort/CohortIdentity";
import SemesterTrack from "../../components/cohort/SemesterTrack";
import { currentSemester, milestoneLabel } from "../tracker/trackerData";
import { ChevronRightIcon } from "../../components/icons";

/* ============================================================================
   COHORTS TABLE — the body of #9

   ── D4: NO `table-fixed`, AND THIS IS THE SCREEN THAT PROVES WHY ────────
   The Dashboard's version of this table is `table-fixed` with a colgroup —
   six columns of exactly equal width. That was the right fix for the problem
   it had: auto-sizing had given `Site` the width of the word "Martin" and
   dumped every leftover pixel into `Next`, so the columns had no rhythm.

   Equal columns are the wrong answer HERE, and the reason is decision D3. The
   identity cell now carries four parts over two lines — the code and
   program, then track, site and sitting. It is the widest thing in the row
   and the only thing a person is actually looking for. Six equal columns give
   it exactly as much room as `Exceptions`, whose every value is one digit.
   Squeezing the one column that matters to buy symmetry with a column of
   single digits is backwards.

   So: content-driven widths, and the table scrolls inside its own
   `overflow-x-auto` container below its natural minimum. The page body never
   scrolls horizontally.

   This also settles the open 1024 item from the Day 5 visual pass, where the
   Dashboard's card broke "5 of 5" across three lines at 696px of main. That
   was never a palette bug and it was never really a Dashboard bug either — it
   was `table-fixed` dividing too little width into six equal parts. Fixed as
   a PATTERN here rather than patched there, because #9's table is the one
   every list after it copies: #15 Students, and onward.

   Two guards keep content-driven widths from drifting back into the
   no-rhythm problem the Dashboard hit:

     · `min-w-*` on the table, so columns compress to a floor and then the
       container scrolls instead of the text wrapping to three lines.
     · `whitespace-nowrap` on every short cell — the counts, the semester
       fraction, the milestone date. A cell that must never wrap says so,
       rather than relying on there being enough room.

   The identity cell is the ONE that may wrap, and it is `min-w-0` with a
   truncating second line, so it absorbs the pressure instead of exporting it.

   ── THE LAST NUMERIC COLUMN SWAPS WITH THE LENS ─────────────────────────
   Progression and completion are different measures and the client calls both
   of them "completion rate" in places. COHORTS.md §5 is unambiguous that
   conflating them produces wrong regulatory numbers:

     progression %  =  Ended / Started, within ONE term
     completion  %  =  graduates from the original intake / census headcount

   An in-flight cohort has no completion rate — nobody has graduated. A
   graduated cohort's final-term progression is not a figure anyone asks for.
   Two columns would mean one is always empty; one column meaning both is
   exactly the conflation §5 forbids.

   So the column IS the lens: heading, definition and value change together
   when the status control changes. Under "All" it falls back to progression
   and graduated rows read "—", because a mixed list is the one case where no
   single measure is true for every row.

   ── EXCEPTIONS ARE NOT TINTED ───────────────────────────────────────────
   Carried over from the Dashboard deliberately. An exception count is a mix of
   several statuses, so borrowing any ONE of the client's eight fills for it
   would state something untrue. Weight and a quiet grey chip carry it instead.
   ========================================================================= */

const CELL = "px-5 py-3.5";
const HEAD = "px-5 py-3 text-micro font-medium uppercase text-ink-muted";

/* The definition travels with the heading rather than living in a footnote,
   because a rate on a screen that feeds a regulatory submission has to be
   checkable at the point it is read. `title` puts it in the tooltip and
   `aria-describedby` would over-announce on every row, so the note under the
   table carries it for everyone. */
const MEASURE = {
  progression: {
    label: "Progression",
    note: "Progression % is students who ended the term divided by students who started it, for the last semester that closed.",
    field: "progression",
  },
  completion: {
    label: "Completion",
    /* BA review #11, 2026-09-30 — no internal wording on a client screen. */
    note: "Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded.",
    field: "completion",
  },
};

function Rate({ value }) {
  if (value == null) {
    return (
      <span className="font-mono text-data text-ink-muted" title="Not yet available">
        —
      </span>
    );
  }
  return (
    <span className="font-mono text-body font-medium text-ink">
      {value}
      <span className="text-data text-ink-muted">%</span>
    </span>
  );
}

export default function CohortsTable({ cohorts, status }) {
  const measure = status === "graduated" ? MEASURE.completion : MEASURE.progression;

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse">
          <thead>
            <tr className="border-b border-line bg-surface-sunk">
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Cohort
              </th>
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Semester
              </th>
              {/* "HEADCOUNT", which is the page list's own word, and it is the
                  only heading that stays true across both lenses. "Students"
                  was wrong: under the Graduated lens the cell holds the number
                  who GRADUATED, so the heading would have named one thing and
                  the value another — the same conflation §5 forbids for the
                  rates, one column to the right.

                  It is not solved by swapping the heading with the lens,
                  because the "All" lens mixes both kinds of row and no single
                  heading is true for all of them. So the heading stays neutral
                  and the SECOND LINE of each cell says which count it is.

                  One column and two lines, not two columns: separating a
                  number from the denominator that gives it meaning is what
                  makes it unreadable. The Dashboard settled that — a bare 158
                  says nothing and "158, of 175 at census" is a fact. */}
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                Headcount
              </th>
              <th scope="col" className={[HEAD, "text-center"].join(" ")}>
                Exceptions
              </th>
              <th
                scope="col"
                title={measure.note}
                className={[HEAD, "text-right"].join(" ")}
              >
                {measure.label}
              </th>
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                {status === "graduated" ? "Graduated" : "Next"}
              </th>
              <th scope="col">
                <span className="sr-only">Open cohort</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {cohorts.map((cohort) => (
              <tr
                key={cohort.id}
                className={[
                  "group relative border-b border-line-soft last:border-b-0",
                  "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
                ].join(" ")}
              >
                <td className={[CELL, "min-w-0"].join(" ")}>
                  {/* ONE stretched link per row: the whole row is clickable and
                      there is still exactly one tab stop and one accessible
                      name, which a row of nested links would destroy.

                      The accessible name is the FULL identity via `fullName`,
                      not the rendered text. The rendered block splits across
                      two lines and drops a separator for the eye; a screen
                      reader needs "1226, RN, Traditional, Martin, morning" or
                      it gets the same ambiguity the visual design exists to
                      prevent.

                      The focus ring goes on the `after` layer, which spans the
                      row exactly, rather than on the inline element — that
                      element is only as wide as the identity block, so ringing
                      it would put a box around a third of the thing that
                      activates. Drawn inward because the panel clips. */}
                  <a
                    href={`#/cohorts/${cohort.id}`}
                    aria-label={fullName(cohort)}
                    className={[
                      "after:absolute after:inset-0 after:content-['']",
                      "focus-visible:outline-none",
                      "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                      "focus-visible:after:-outline-offset-2",
                    ].join(" ")}
                  >
                    <CohortIdentity cohort={cohort} />
                  </a>
                </td>

                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  {cohort.status === "graduated" ? (
                    /* A graduated cohort's track would read as five filled
                       segments, i.e. "in its final semester" — present tense
                       for something that is over. The word is the honest
                       version, and it keeps the column from implying the
                       cohort is still moving. */
                    <span className="text-sm text-ink-muted">Complete</span>
                  ) : (
                    <SemesterTrack
                semester={cohort.semester}
                of={cohort.of}
                shown={currentSemester(cohort)}
              />
                  )}
                </td>

                {/* The second line names the count, because the heading
                    cannot. "of 41 at census" is a live cohort against its
                    frozen denominator; "graduated of 54" is a finished one. In
                    both cases the denominator is the census headcount — the
                    ACEN denominator — so it is on screen beside every figure
                    derived from it rather than buried on #10. */}
                <td className={[CELL, "whitespace-nowrap text-right"].join(" ")}>
                  <span className="block font-mono text-body font-medium text-ink">
                    {cohort.status === "graduated"
                      ? cohort.graduates
                      : cohort.students}
                  </span>
                  <span className="mt-0.5 block font-mono text-data text-ink-muted">
                    {cohort.status === "graduated"
                      ? `graduated of ${cohort.census}`
                      : `of ${cohort.census} at census`}
                  </span>
                </td>

                <td className={[CELL, "text-center"].join(" ")}>
                  {cohort.exceptions > 0 ? (
                    <span className="inline-block min-w-7 rounded-md bg-surface-alt px-2 py-0.5 font-mono text-data font-medium text-ink">
                      {cohort.exceptions}
                    </span>
                  ) : (
                    <span className="font-mono text-data text-ink-muted">—</span>
                  )}
                </td>

                <td className={[CELL, "whitespace-nowrap text-right"].join(" ")}>
                  <Rate value={cohort[measure.field]} />
                </td>

                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  <span className="block text-sm text-ink-2">{milestoneLabel(cohort)}</span>
                  <span className="mt-0.5 block font-mono text-data text-ink-muted">
                    {cohort.when}
                  </span>
                </td>

                <td className="pr-5">
                  <ChevronRightIcon
                    size={16}
                    className="text-ink-faint transition-colors duration-instant group-hover:text-action"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* The measure's definition, in full, under the table it applies to.
          These figures end up inside ACEN and ABN submissions, and the client's
          own workbook has two different rates loosely sharing one name — so a
          percentage on this screen that cannot be checked at the point it is
          read is a percentage nobody should trust. It changes with the lens,
          for the same reason the column does. */}
      <p className="border-t border-line-soft px-5 py-3 text-sm text-ink-muted">
        {measure.note}
      </p>
    </>
  );
}

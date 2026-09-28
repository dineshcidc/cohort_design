import Panel from "../../components/ui/Panel";
import SemesterTrack from "../../components/cohort/SemesterTrack";
import { currentSemester, milestoneLabel } from "../tracker/trackerData";
import { ChevronRightIcon } from "../../components/icons";
import { COHORTS_IN_FLIGHT } from "./demoData";

/* ============================================================================
   COHORTS IN FLIGHT

   This table, not the stat row, is the Dashboard's real answer to "how is the
   program doing". The client's entire workbook is one worksheet per cohort —
   that IS their mental model of the program — so this section is that
   workbook's index page, and it earns the full width because tables want width
   and six rows with subjects beat four counts without them.

   It comes last on the page rather than first because it is the state of the
   world, and the queue above it is the work. Work before weather.

   ── ALIGNMENT, revised 2026-09-04 ────────────────────────────────────────
   The first pass let the browser size the columns and right-aligned the two
   counts. Both were wrong, and they compounded: auto-sizing gave `Site` the
   width of the word "Martin" and dumped every leftover pixel into `Next`, so
   the columns had no rhythm — and right-aligning then threw the two numbers
   against the far edge of a column that had grown wide, leaving them stranded
   half a screen from the headings they belong to.

   The first fix was `table-fixed` with a colgroup — six exactly equal columns.
   It bought even rhythm and cost legibility at 1024, and was replaced on
   2026-09-07 by decision D4: content-driven widths over a `min-w` floor, with
   the container scrolling below it. The full argument is at the table below.

   The two counts are CENTRED in their own columns rather than pushed to the
   end. Centring a numeric column normally breaks digit alignment, which
   the design system cares about; it does not bite here because every value in
   both columns is one or two digits. `tabular-nums` still holds them on the
   same grid. The four text columns stay left-aligned — centring a cohort code
   or a milestone would cost scannability to buy symmetry.

   SEMESTER IS A TRACK, NOT A FRACTION. "3 of 5" is legible but it has to be
   read; five segments with three filled is understood before it is read, and
   being scannable is this row's entire job. The fraction stays beside it for
   the exact number and for the screen reader.

   ⚠️ The track must never be read as a timeline that greys out ahead of the
   student. That mistake belongs to #8, where academic courses are taken out of
   order — and this component is not allowed to teach it here first.
   ========================================================================= */

/* One definition drives the headings AND the cells, so a column cannot end up
   left-aligned in the head and centred in the body. */
const COLUMNS = [
  { key: "cohort", label: "Cohort", align: "text-left" },
  { key: "site", label: "Site", align: "text-left" },
  { key: "semester", label: "Semester", align: "text-left" },
  { key: "students", label: "Students", align: "text-center" },
  { key: "exceptions", label: "Exceptions", align: "text-center" },
  { key: "next", label: "Next", align: "text-left" },
];

const CELL = "px-5 py-3.5";

/* SemesterTrack moved to components/cohort/ on 2026-09-07, when #9 needed the
   same thing. It was already right here; the second copy is what would have
   been wrong. */

export default function CohortsInFlight() {
  return (
    <Panel
      title="Cohorts in progress"
      count={COHORTS_IN_FLIGHT.length}
      flush
      action={
        <a
          href="#/cohorts"
          className={[
            "inline-flex items-center gap-1 rounded-md px-2 py-1 text-label",
            "text-action transition-colors duration-quick ease-out-soft",
            "hover:bg-action-wash hover:text-action-hover",
          ].join(" ")}
        >
          All cohorts
          <ChevronRightIcon size={13} />
        </a>
      }
    >
      <div className="overflow-x-auto">
        {/* ⚠️ WAS `table-fixed` WITH A COLGROUP — six columns of exactly equal
            width. Replaced 2026-09-07 by decision D4, taken while designing #9.

            Equal columns were the right fix for the problem they solved:
            auto-sizing had given `Site` the width of the word "Martin" and
            dumped every leftover pixel into `Next`, so the columns had no
            rhythm and a longer milestone string reflowed everything to its
            left. But they created the item the Day 5 visual pass found and
            left open — at 1024 with the rail expanded, main is 696px against
            this table's 680px minimum, six equal columns come out at ~113px
            each, and "5 of 5" broke across THREE LINES. Nothing clipped, so
            Day 4's arithmetic was right that it fits; fitting and reading well
            are different things.

            It was never a palette bug — identical in teal — and it was never
            really a Dashboard bug either. Dividing too little width into six
            equal parts gives the widest content the same room as a column of
            single digits. So the pattern changed rather than this instance
            being patched: content-driven widths, a floor via `min-w-*`, and
            the container scrolls below it. #9's table sets this for every list
            after it.

            The old rhythm problem is held off by the floor plus
            `whitespace-nowrap` on the cells that must never wrap, rather than
            by forcing every column to one width. */}
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-line bg-surface-sunk">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={[
                    "whitespace-nowrap px-5 py-3 text-micro font-medium uppercase text-ink-muted",
                    column.align,
                  ].join(" ")}
                >
                  {column.label}
                </th>
              ))}
              <th scope="col">
                <span className="sr-only">Open cohort</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {COHORTS_IN_FLIGHT.map((cohort) => (
              <tr
                key={cohort.id}
                className={[
                  "group relative border-b border-line-soft last:border-b-0",
                  "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
                ].join(" ")}
              >
                <td className={CELL}>
                  {/* One stretched link per row: the whole row is clickable and
                      there is still exactly one tab stop and one accessible
                      name — which a row of nested links would destroy.

                      THE FOCUS RING GOES ON THE PSEUDO-ELEMENT, corrected
                      2026-09-04. The base `:focus-visible` rule outlines the
                      element itself, and this element is an inline box holding
                      the code and the program — about 180px. So a keyboard
                      user got a ring around a sixth of the thing that
                      activates, while a mouse user's hover lit the whole row.
                      The `after` layer already spans the row exactly, so it is
                      the correct thing to ring: the element's own outline is
                      suppressed and the ring is drawn INSIDE the row bounds
                      (`-outline-offset-2`), which matters because the Panel
                      clips — an outward ring would lose its top and bottom
                      edges on the first and last rows. */}
                  <a
                    href={`#/cohorts/${cohort.id}`}
                    className={[
                      "after:absolute after:inset-0 after:content-['']",
                      "focus-visible:outline-none",
                      "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                      "focus-visible:after:-outline-offset-2",
                    ].join(" ")}
                  >
                    <span className="font-mono text-body font-medium text-ink">
                      {cohort.code}
                    </span>{" "}
                    {/* Program cannot be dropped to save a column: two
                        cohorts can share a code — an RN and a PN both
                        graduating in December are both 1226. The code alone is
                        not an identifier. */}
                    <span className="text-sm text-ink-2">{cohort.program}</span>
                    {/* 🆕 THE TRACK, UNDER IT — Betty, design review Q1. Her
                        own list has two 0527 ADN cohorts and two 0827 ADN
                        cohorts; the track (Traditional, Embedded, Mobility/
                        Transition) is the only thing that tells them apart,
                        and it is the column she wrote first after the code. */}
                    {cohort.track && (
                      <span className="mt-0.5 block text-data text-ink-muted">
                        {cohort.track}
                      </span>
                    )}
                  </a>
                </td>

                {/* Campus AND time of day, as her list pairs them — "Martin
                    - pm". Two cohorts can share a campus and differ only by
                    sitting. */}
                <td className={[CELL, "whitespace-nowrap text-sm text-ink-muted"].join(" ")}>
                  {cohort.site}
                  {cohort.sitting && (
                    <span className="text-ink-faint"> · {cohort.sitting}</span>
                  )}
                </td>

                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  <SemesterTrack
                semester={cohort.semester}
                of={cohort.of}
                shown={currentSemester(cohort)}
              />
                </td>

                <td className={[CELL, "whitespace-nowrap text-center font-mono text-body text-ink"].join(" ")}>
                  {cohort.students}
                </td>

                <td className={[CELL, "whitespace-nowrap text-center"].join(" ")}>
                  {cohort.exceptions > 0 ? (
                    /* Deliberately NOT tinted. An exception count is a mix of
                       several statuses, so borrowing any one of the client's
                       eight fills for it would state something untrue. Weight
                       and a quiet chip carry it instead — the design system's
                       own rule for hierarchy below ink-muted. */
                    <span className="inline-block min-w-7 rounded-md bg-surface-alt px-2 py-0.5 font-mono text-data font-medium text-ink">
                      {cohort.exceptions}
                    </span>
                  ) : (
                    <span className="font-mono text-data text-ink-muted">—</span>
                  )}
                </td>

                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  <span className="block text-sm text-ink-2">{milestoneLabel(cohort)}</span>
                  <span className="block font-mono text-data text-ink-muted">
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
    </Panel>
  );
}

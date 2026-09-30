import { useState } from "react";
import Button from "../../components/ui/Button";
import { ChevronRightIcon } from "../../components/icons";
import ProgramFormDialog from "./ProgramFormDialog";
import { isExampleProgram, programmeRows, programmeName } from "./programmes";

/* ============================================================================
   SCREEN #43 — PROGRAMS LIST
   ----------------------------------------------------------------------------
   What `Setup → Programs & Curriculum` opens, and the entry point to the whole
   module. Five rows.

   ── WHY IT IS NOT A LIST OF THREE THINGS ────────────────────────────────
   The page list's example says "ADN Traditional, ADN Mobility, PN Stand-Alone".
   The data has FIVE program-and-track pairs, and the two missing ones are
   not edge cases: PN Embedded carries three cohorts, Transition carries one
   in progress right now.

   ── THE SEMESTER STRIP IS THE ROW ───────────────────────────────────────
   🔑 The decision worth keeping. A program is not usefully described by a
   number of semesters — it is described by its SHAPE, and three programs
   with "3 semesters" against them look identical in a table while being
   nothing alike.

   So each row draws its semesters as blocks, one per semester, labelled with
   how many courses that semester holds:

     ADN Traditional   [3][4][3][2][2]        five, front-loaded
     PN Embedded       [3][4][3]              ADN's first three, exactly
     ADN Mobility      (6)[1][2][2]           a prerequisite block, then three

   That last one is the shape nothing else in the product shows. The six
   prerequisites are drawn OUTSIDE the numbered blocks because the client's
   document puts them before the program starts — the same distinction #8's
   grid makes with its prefix columns. A reader sees in one line why Mobility
   is three semesters inside a five-semester program.

   ── NO FILTERS, NO SEARCH, NO SORT ──────────────────────────────────────
   Five rows. #47 has fifteen and skips sorting for the same reason; a control
   that narrows five rows is a control that costs more attention than it saves.

   ── 🗑️ IT CARRIED A FINDING, AND IT NO LONGER DOES ──────────────────────
   Two rows resolve to the same curriculum and the same length — ADN Mobility
   and Transition — and a warn Alert under the table said so. Removed
   2026-09-15 on Dinesh's call, with the reasoning at the foot of the render.

   In short: Q2 answered it ("Transition and Mobility are the same thing"), so
   what is left is a data cleanup rather than a standing feature, and a
   permanent warning under a working table tells every reader on every visit
   that the screen is unhealthy. The argument is kept in `programmes.js`,
   which is where it was always really written down.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2.5 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-3.5";

/* One block per semester, the number inside it being how many courses that
   semester requires. Width is fixed rather than proportional: these are
   counts, not durations, and a wide block would claim semester two is longer
   than semester one when it only holds one more course. */
function SemesterStrip({ row }) {
  return (
    <span className="flex flex-wrap items-center gap-1">
      {row.prereq > 0 && (
        <>
          {/* Rounded, dashed, and OUTSIDE the numbered run — a prerequisite
              block is not semester zero. Their document puts these before the
              program begins, and #8 draws them as a prefix for the same
              reason. */}
          <span
            title={`${row.prereq} prerequisite courses, ${row.prereqCredits} credits`}
            className="inline-flex h-7 items-center rounded-full border border-dashed border-line-strong px-2.5 font-mono text-micro text-ink-muted"
          >
            {row.prereq} pre
          </span>
          <span aria-hidden="true" className="px-0.5 text-ink-faint">
            ·
          </span>
        </>
      )}

      {/* 🆕 THE BRIDGE — NUR 209, Betty 2026-09-15 ────────────────────────
          "This course does not count in with the five semesters… it's really
          a pre-mobility or bridge course." So it is drawn the way the
          prerequisites are — rounded, dashed, outside the numbered run — and
          in its own chip rather than inside theirs, because one is what a
          student arrives with and the other is what this college teaches
          them first. */}
      {row.bridge > 0 && (
        <>
          <span
            title={`${row.bridgeCodes.join(", ")} — the bridge course, ${row.bridgeCredits} credits, outside the numbered semesters`}
            className="inline-flex h-7 items-center rounded-full border border-dashed border-line-strong px-2.5 font-mono text-micro text-ink-muted"
          >
            {row.bridgeCodes.join(" ")}
          </span>
          <span aria-hidden="true" className="px-0.5 text-ink-faint">
            ·
          </span>
        </>
      )}

      {row.semesters.map((count, i) => (
        <span
          key={i}
          /* The number the college uses, not this array's index — Transition
             starts at four. */
          title={`Semester ${row.firstSemester + i} — ${count} courses`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] bg-action-wash font-mono text-sm tabular-nums text-action ring-1 ring-action-edge ring-inset"
        >
          {count}
        </span>
      ))}
    </span>
  );
}

function Figure({ value, muted = false }) {
  return (
    <span
      className={[
        "font-mono text-sm tabular-nums",
        value === 0 || muted ? "text-ink-faint" : "text-ink",
      ].join(" ")}
    >
      {value === 0 ? "—" : value}
    </span>
  );
}

export default function ProgramsListPage() {
  const rows = programmeRows();
  /* null closed, "" a new program, an id an existing one — the same single
     piece of state #47 uses for its own two doors into a form. */
  const [editing, setEditing] = useState(null);

  return (
    <div className="flex flex-col gap-shell">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">Programs</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Programs offered by the college, including their semester
            structure, courses, and credit requirements.
          </p>
        </div>

        {/* ONE BUTTON. A "Course catalogue →" link sat beside this until
            2026-09-11, because the catalogue had no rail item of its own and
            had to be reached from somewhere. It has one now — see the note in
            `navigation.js` — so the link is gone and this header carries only
            what this screen DOES. */}
        <Button variant="create" onClick={() => setEditing("")}>
          {/* BA review #31, 2026-09-30 — "Create", same as Create cohort. */}
          Create program
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface-sunk">
                <th scope="col" className={HEAD}>
                  Program
                </th>
                {/* BA review #32, 2026-09-30 — the numbers in the boxes are
                    courses, and now the header says so. */}
                <th scope="col" className={HEAD}>
                  Semesters
                  <span className="ml-1.5 normal-case text-ink-faint">
                    · courses per semester
                  </span>
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Courses
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Credits
                </th>
                {/* 🔴 "In flight" until 2026-09-15 — a MISS from the
                     2026-09-12 pass on Betty's point 1, which changed
                     seventeen places and not this one. It is a table header on
                     the screen that names what the college teaches, so it is
                     about as visible as the phrase gets. */}
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  In progress
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Students
                </th>
                <th className={HEAD} />
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="group relative border-b border-line-soft transition-colors duration-quick ease-out-soft last:border-b-0 hover:bg-surface-sunk"
                >
                  <td className={[CELL, "min-w-[220px] align-middle"].join(" ")}>
                    {/* The row opens #44 — #9's and #15's idiom, an `<a>`
                        stretched over the row by `after:inset-0`, with the
                        focus ring on that layer because it is what spans the
                        row. The accessible name is the full identity: the
                        rendered block splits across two lines and drops the
                        separator for the eye. */}
                    <a
                      href={`#/setup/${row.id}`}
                      aria-label={`${programmeName(row)} — ${row.programme}${row.track ? ` ${row.track}` : ""}`}
                      className={[
                        "after:absolute after:inset-0 after:content-['']",
                        "focus-visible:outline-none",
                        "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                        "focus-visible:after:-outline-offset-2",
                      ].join(" ")}
                    >
                      <span className="block text-sm font-medium text-ink">
                        {programmeName(row)}
                      </span>
                      <span className={isExampleProgram(row) ? "mt-0.5 block max-w-[26ch] text-data leading-snug text-ink-muted" : "mt-0.5 block font-mono text-data text-ink-muted"}>
                        {isExampleProgram(row)
                          ? "Not a real program — shows a new one before courses are added"
                          : `${row.programme}${row.track ? ` · ${row.track}` : ""}`}
                      </span>
                    </a>
                  </td>

                  <td className={[CELL, "align-middle"].join(" ")}>
                    <SemesterStrip row={row} />
                    {/* ── 🆕 A PROGRAM WITH NO COURSES YET — 2026-09-15 ────
                        Dinesh: the empty state has to be visible, not
                        described. A brand-new program is created with its
                        semesters NUMBERED and EMPTY, and the row already says
                        so in dashes — but dashes alone read as "no data",
                        which is the same thing a broken row looks like.

                        🔑 So the line says which of the two it is, and what
                        to do next. It is the one moment this screen can hand
                        somebody the next step, and the next step is a
                        different page. */}
                    <span className="mt-1.5 block text-data text-ink-muted">
                      {row.courses === 0 ? (
                        <span className="text-ink-2">
                          {row.length} semesters, none taught yet — open it to
                          add courses
                        </span>
                      ) : (
                        <>
                          {row.length} semesters
                          {row.prereq > 0
                            ? `, after ${row.prereq} prerequisites`
                            : ""}
                        </>
                      )}
                    </span>
                  </td>

                  <td className={[CELL, "text-right align-middle"].join(" ")}>
                    <Figure value={row.courses} />
                  </td>
                  <td className={[CELL, "text-right align-middle"].join(" ")}>
                    <Figure value={row.credits} />
                    {row.prereqCredits > 0 && (
                      <span className="mt-0.5 block font-mono text-micro text-ink-faint">
                        +{row.prereqCredits} pre
                      </span>
                    )}
                  </td>

                  <td className={[CELL, "text-right align-middle"].join(" ")}>
                    <Figure value={row.inFlight} />
                    {row.cohorts > row.inFlight && (
                      <span className="mt-0.5 block font-mono text-micro text-ink-faint">
                        {row.cohorts} total
                      </span>
                    )}
                  </td>
                  <td className={[CELL, "text-right align-middle"].join(" ")}>
                    <Figure value={row.students} />
                  </td>

                  <td className="pr-4 align-middle">
                    <span className="inline-flex h-7 items-center text-ink-faint transition-colors duration-instant group-hover:text-action">
                      <ChevronRightIcon size={16} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 🗑️ TWO BLOCKS STOOD HERE, AND BOTH ARE GONE — 2026-09-15 ───────
          Dinesh: "table below i see unwanted one info card and subtext — ui la
          idhellam need aa? if no need kindly remove."

          They were a warn `Alert` naming Transition and Mobility as one
          program under two names, and a paragraph explaining what Embedded
          means. Both were TRUE, and neither was this screen's job:

            · the Alert asked a question that has already been answered.
              Client Q2 — "Transition and Mobility are the same thing, the
              terms are used interchangeably" — is in `CLIENT-ANSWERS.md`, and
              what remains is a data cleanup, not a standing product feature.
              A permanent warning under a working table says the screen is
              unhealthy every single time it is opened.

            · the paragraph taught the reader the PN/ADN relationship, and #44
              already shows it where it is actually legible — the courses are
              on the page, side by side, in the semester tables.

          The ARGUMENT survives where arguments belong. `programmes.js` carries
          the whole finding in its header ("🔴 AND FIVE ROWS CARRY FOUR
          PROGRAMS"), which is why `sameCurriculum()` went with the Alert
          rather than being left exported with no caller — the same route
          `StatusLegend.jsx` and `Drawer.jsx` took. */}

      <ProgramFormDialog
        open={editing !== null}
        programmeId={editing || null}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}

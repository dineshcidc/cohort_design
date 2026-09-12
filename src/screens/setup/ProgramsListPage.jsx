import { useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import { ChevronRightIcon } from "../../components/icons";
import ProgramFormDialog from "./ProgramFormDialog";
import { programmeRows, sameCurriculum, programmeName } from "./programmes";

/* ============================================================================
   SCREEN #43 — PROGRAMS LIST
   ----------------------------------------------------------------------------
   What `Setup → Programs & Curriculum` opens, and the entry point to the whole
   module. Five rows.

   ── WHY IT IS NOT A LIST OF THREE THINGS ────────────────────────────────
   The page list's example says "ADN Traditional, ADN Mobility, PN Stand-Alone".
   The data has FIVE programme-and-track pairs, and the two missing ones are
   not edge cases: PN Embedded carries three cohorts, Transition carries one
   in progress right now.

   ── THE SEMESTER STRIP IS THE ROW ───────────────────────────────────────
   🔑 The decision worth keeping. A programme is not usefully described by a
   number of semesters — it is described by its SHAPE, and three programmes
   with "3 semesters" against them look identical in a table while being
   nothing alike.

   So each row draws its semesters as blocks, one per semester, labelled with
   how many courses that semester holds:

     ADN Traditional   [3][4][3][2][2]        five, front-loaded
     PN Embedded       [3][4][3]              ADN's first three, exactly
     ADN Mobility      (6)[1][2][2]           a prerequisite block, then three

   That last one is the shape nothing else in the product shows. The six
   prerequisites are drawn OUTSIDE the numbered blocks because the client's
   document puts them before the programme starts — the same distinction #8's
   grid makes with its prefix columns. A reader sees in one line why Mobility
   is three semesters inside a five-semester programme.

   ── NO FILTERS, NO SEARCH, NO SORT ──────────────────────────────────────
   Five rows. #47 has fifteen and skips sorting for the same reason; a control
   that narrows five rows is a control that costs more attention than it saves.

   ── AND IT CARRIES THE ONE FINDING NOTHING ELSE COULD ───────────────────
   Two rows resolve to the same curriculum and the same length — ADN Mobility
   and Transition. Q2 says they are the same thing under two names. #9 has
   been listing both for weeks and could not show it, because a cohort list
   shows cohorts. This is the screen where a programme is the row, so this is
   the screen where it becomes visible. See `programmes.js`.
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
              programme begins, and #8 draws them as a prefix for the same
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

      {row.semesters.map((count, i) => (
        <span
          key={i}
          title={`Semester ${i + 1} — ${count} courses`}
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
  const duplicates = sameCurriculum(rows);

  /* null closed, "" a new programme, an id an existing one — the same single
     piece of state #47 uses for its own two doors into a form. */
  const [editing, setEditing] = useState(null);

  return (
    <div className="flex flex-col gap-shell">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">Programs</h1>
          <p className="mt-1 text-sm text-ink-muted">
            What the college teaches, and how long each one takes. Everything
            else in the product is measured against these.
          </p>
        </div>

        {/* ONE BUTTON. A "Course catalogue →" link sat beside this until
            2026-09-11, because the catalogue had no rail item of its own and
            had to be reached from somewhere. It has one now — see the note in
            `navigation.js` — so the link is gone and this header carries only
            what this screen DOES. */}
        <Button variant="create" onClick={() => setEditing("")}>
          New programme
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className={HEAD}>
                  Programme
                </th>
                <th scope="col" className={HEAD}>
                  Semesters
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Courses
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Credits
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  In flight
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
                      <span className="mt-0.5 block font-mono text-data text-ink-muted">
                        {row.programme}
                        {row.track ? ` · ${row.track}` : ""}
                      </span>
                    </a>
                  </td>

                  <td className={[CELL, "align-middle"].join(" ")}>
                    <SemesterStrip row={row} />
                    <span className="mt-1.5 block text-data text-ink-muted">
                      {row.length} semesters
                      {row.prereq > 0
                        ? `, after ${row.prereq} prerequisites`
                        : ""}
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
                        {row.cohorts} ever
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

      {/* ── THE FINDING ────────────────────────────────────────────────────
          Below the table rather than as a banner above it: it is a question
          about the data, not a problem with the screen, and putting it first
          would make a working list look broken. */}
      {duplicates.map((group) => (
        <Alert
          key={group.map((r) => r.id).join("-")}
          tone="warn"
          live={false}
          title={`${group.map(programmeName).join(" and ")} are the same programme`}
        >
          Same length, same curriculum, same fourteen-column grid — and Client
          Q2 says so directly: &ldquo;Transition and Mobility are the same
          thing, the terms are used interchangeably.&rdquo; The college records
          it under both names, so the product does too. Worth settling which
          name wins before the ACEN report has to pick one.
        </Alert>
      ))}

      <p className="text-data text-ink-muted">
        PN is ADN&rsquo;s first three semesters, course for course — which is
        what <span className="text-ink-2">Embedded</span> means, and why an
        embedded PN cohort sits in the same room as the ADN one.{" "}
        <span className="text-ink-2">Stand-Alone</span> teaches the same three
        semesters as its own cohort.
      </p>

      <ProgramFormDialog
        open={editing !== null}
        programmeId={editing || null}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}

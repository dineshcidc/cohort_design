import CourseIdentity from "../../components/course/CourseIdentity";
import { ChevronDownIcon, XIcon } from "../../components/icons";

/* ============================================================================
   ONE SEMESTER'S COURSES — the table, shared by #44 and #46
   ----------------------------------------------------------------------------
   🔑 Extracted 2026-09-15, the moment #46 became its own page, and the
   extraction is the thing that makes that split safe.

   The argument AGAINST giving #46 its own screen was always drift: the
   semester table is already drawn correctly on #44, and a second screen would
   be the same table redrawn in an input-shaped way, with two definitions of
   what a semester looks like slowly disagreeing about column order, about
   where the Total row goes, about whether clinical hours are shown. Dinesh is
   right that an admin wants one semester on one page — so the answer is not to
   refuse the page, it is to make sure there is only ever ONE table.

   This is it. #44 renders it read-only inside the accordion; #46 renders it
   with `edit` and gets three controls per row. Neither owns it.

   ── THEIR DOCUMENT IS THE SPEC ──────────────────────────────────────────
   Every curriculum table in `nursing-program-information.md` is one semester,
   its courses, and a bold Total row. Semester one of ADN must come out at
   `14 credits · 10 theory · 8 lab · 3 clinical · 21 weekly`, and it does —
   computed from the rows above it, so the table cannot print a total its own
   rows do not add up to. That is also the check that we read them right.

   ── AND THE ROW ORDER IS NOT DECORATION ─────────────────────────────────
   `CURRICULUM[key]` flattened IS the column order of #8's grid, so the order
   of these rows is the order of the Tracker's columns. That is why #46 has
   reorder controls at all, and why they are buttons rather than a drag: the
   action is small, exact and reversible, and a drag target a keyboard cannot
   reach would put a grid column out of reach too.

   ── ⚠️ THE HEADER ROW IS NOT TINTED, AND THAT IS ON PURPOSE ─────────────
   Every list table in the product took `bg-surface-sunk` on its header on
   2026-09-15 — #9, #15, #43, #47, #49, #14's picker, #10's two tabs, matching
   what #8's grid had from the start. This one did not, and the reason is what
   sits above it.

   At #44 this table opens INSIDE an accordion whose `<summary>` is already
   `bg-surface-sunk`. A tinted header directly beneath a tinted summary, with
   one hairline between them, reads as a single tall grey band — the header
   stops looking like the top of a table and starts looking like more of the
   thing you just clicked. So it keeps the white, and the sunk summary above
   is what separates it from the page.

   🔑 The rule, stated once: a table header is tinted when it is the top band
   of a WHITE sheet, and stays white when it opens under a sunk one.
   `StudentGradesTab` reached the same answer independently for the same
   reason and carries the same note.

   ⚠️ At #46 the table has no summary above it — but it keeps the white header
   anyway, because it is the SAME component and a semester that changed
   appearance between the page you read it on and the page you edit it on
   would undo the whole point of there being one table.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-2.5 align-middle";

function Num({ value, strong = false }) {
  return (
    <span
      className={[
        "font-mono text-sm tabular-nums",
        value === 0 ? "text-ink-faint" : strong ? "text-ink" : "text-ink-2",
      ].join(" ")}
    >
      {value}
    </span>
  );
}

/* A row control at #46. Square, quiet, and only ever three of them. Labelled
   with the course code in it, because "Remove" repeated four times down a
   column is four identical announcements for four different courses. */
function RowButton({ label, onClick, disabled = false, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={[
        "inline-flex size-7 cursor-pointer items-center justify-center rounded-md",
        "text-ink-muted transition-colors duration-quick ease-out-soft",
        "hover:bg-surface-alt hover:text-ink",
        "focus-visible:shadow-focus-ring focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:text-ink-faint disabled:hover:bg-transparent",
      ].join(" ")}
    >
      <span className="sr-only">{label}</span>
      {children}
    </button>
  );
}

export default function SemesterTable({ courses, totals, edit = null }) {
  const cols = edit ? 7 : 6;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line-soft">
            <th scope="col" className={HEAD}>
              Course
            </th>
            <th scope="col" className={[HEAD, "text-right"].join(" ")}>
              Credits
            </th>
            <th
              scope="col"
              className={[HEAD, "border-l border-line-soft text-right"].join(" ")}
            >
              Theory
            </th>
            <th scope="col" className={[HEAD, "text-right"].join(" ")}>
              Lab
            </th>
            <th scope="col" className={[HEAD, "text-right"].join(" ")}>
              Clinical
            </th>
            <th
              scope="col"
              className={[HEAD, "border-r border-line-soft text-right"].join(" ")}
            >
              Weekly
            </th>
            {edit && (
              <th scope="col" className={HEAD}>
                <span className="sr-only">Reorder or remove</span>
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {courses.length === 0 && (
            <tr>
              <td
                colSpan={cols}
                className="px-4 py-6 text-center text-sm text-ink-muted"
              >
                No courses in this semester.
              </td>
            </tr>
          )}

          {courses.map((c, i) => (
            <tr key={c.code} className="border-b border-line-soft last:border-b-0">
              <td className={[CELL, "min-w-[240px]"].join(" ")}>
                <CourseIdentity code={c.code} name={c.name} />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={c.credits} strong />
              </td>
              <td
                className={[CELL, "border-l border-line-soft text-right"].join(" ")}
              >
                <Num value={c.theory} />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={c.lab} />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={c.clinical} />
              </td>
              <td
                className={[CELL, "border-r border-line-soft text-right"].join(" ")}
              >
                <Num value={c.weekly} strong />
              </td>

              {edit && (
                <td className={[CELL, "w-px whitespace-nowrap"].join(" ")}>
                  <span className="flex items-center gap-0.5">
                    <RowButton
                      label={`Move ${c.code} up`}
                      disabled={i === 0}
                      onClick={() => edit.onMove(c.code, -1)}
                    >
                      <ChevronDownIcon size={15} className="rotate-180" />
                    </RowButton>
                    <RowButton
                      label={`Move ${c.code} down`}
                      disabled={i === courses.length - 1}
                      onClick={() => edit.onMove(c.code, 1)}
                    >
                      <ChevronDownIcon size={15} />
                    </RowButton>
                    <RowButton
                      label={`Remove ${c.code} from this semester`}
                      onClick={() => edit.onRemove(c.code)}
                    >
                      <XIcon size={15} />
                    </RowButton>
                  </span>
                </td>
              )}
            </tr>
          ))}
        </tbody>

        {/* THEIR OWN TOTAL ROW. Computed from the courses above it — which is
            also what makes it worth watching while you edit. */}
        <tfoot>
          <tr className="border-t border-line bg-surface-sunk">
            <td
              className={[
                CELL,
                "text-micro font-medium uppercase text-ink-muted",
              ].join(" ")}
            >
              Total
            </td>
            <td className={[CELL, "text-right"].join(" ")}>
              <Num value={totals.credits} strong />
            </td>
            <td
              className={[CELL, "border-l border-line-soft text-right"].join(" ")}
            >
              <Num value={totals.theory} strong />
            </td>
            <td className={[CELL, "text-right"].join(" ")}>
              <Num value={totals.lab} strong />
            </td>
            <td className={[CELL, "text-right"].join(" ")}>
              <Num value={totals.clinical} strong />
            </td>
            <td
              className={[CELL, "border-r border-line-soft text-right"].join(" ")}
            >
              <Num value={totals.weekly} strong />
            </td>
            {edit && <td className={CELL} />}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

import CourseIdentity from "../../components/course/CourseIdentity";
import { ChevronRightIcon, SearchIcon } from "../../components/icons";

/* ============================================================================
   #47 — THE CATALOGUE TABLE

   ── THE HEADER IS THEIR DOCUMENT, REDRAWN ───────────────────────────────
   🔥 The one decision that makes this screen feel like the client's rather
   than ours. Every curriculum table in `nursing-program-information.md` has
   the same six columns:

     Course Name and Number | Total Credits | Theory/Lecture Hours |
     Lab Hours | Clinical Hours | Total Weekly Contact Hours

   The last four are one measurement in four parts, so they take a SPANNING
   header — `Contact hours per week` — over four narrow numeric columns. Four
   sibling headings would have said they are four unrelated facts, and it is
   the shape the Director already reads every year.

   The idiom is #8's own: semester banners over the course columns, a grouped
   header row above a detail row. Same table, one screen apart.

   ── NUMBERS ARE MONO AND TABULAR ────────────────────────────────────────
   `font-mono tabular-nums`, right-aligned, and a ZERO IS DRAWN FAINT rather
   than hidden. An empty cell would read as "not recorded"; MTH 100 genuinely
   has no lab, and that is a fact about the course. Faint keeps the column
   scannable — the eye finds the courses that DO have lab hours without
   reading a single number.

   ── NO TOTALS ROW, AND THAT IS A DECISION ───────────────────────────────
   Their tables end with a bold Total, and it was tempting to copy. It would
   be wrong here: their total is one SEMESTER's load, a real figure a student
   carries. The sum of every course in the college is not carried by anybody —
   nobody takes all fifteen. The totals row belongs at #44 Program Detail,
   where a semester is the row, and it will be there.

   What this screen owes instead is the count of what is on screen, and that
   sits in the filter strip where #9 and #15 already put it.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2.5 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-3";

/* A zero is a fact, not a blank. Faint so a column of them recedes and the
   real numbers come forward. */
function Hours({ value, strong = false }) {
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

/* Where the course is taught. Quiet on purpose — fifteen rows carrying up to
   three of these each would shout if they were coloured, and the program a
   course belongs to is context, not a status. */
/* BA review #5, 2026-09-30 — hover names the chip in full. */
const USED_IN_PROGRAM = { ADN: "ADN", PN: "PN", TR: "Mobility/Transition" };
const usedInTitle = (r) =>
  `${USED_IN_PROGRAM[r.programme] ?? r.programme} · ${
    r.semester === "pre" ? "Prerequisite" : r.semester === "bridge" ? "Bridge" : `Semester ${r.semester}`
  }`;

function UsedIn({ rows }) {
  if (rows.length === 0) {
    return (
      <span className="text-data text-ink-faint">Not in any semester yet</span>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-1">
      {rows.map((r) => (
        <span
          key={r.key}
          title={usedInTitle(r)}
          className="inline-flex items-center gap-1 rounded-[5px] bg-surface-alt px-1.5 py-0.5 font-mono text-micro text-ink-2"
        >
          <span className="font-medium">{r.programme}</span>
          <span className="text-ink-muted">{r.semester}</span>
        </span>
      ))}
    </span>
  );
}

export default function CoursesTable({
  rows,
  query,
  searching,
  onClear,
  /* How many the OTHER lens holds for this same search, and how to get
     there. See below — this is what replaces the All lens. */
  elsewhere = 0,
  otherLens,
  onSwitch,
  onEdit,
}) {
  if (rows.length === 0) {
    const LABEL = { nursing: "nursing", academic: "academic" };

    return (
      <div className="flex flex-col items-center px-5 py-16 text-center">
        <span
          aria-hidden="true"
          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
        >
          <SearchIcon size={22} />
        </span>

        {/* 🔑 THE EMPTY STATE IS WHERE THE REMOVED "ALL" LENS IS PAID FOR.
            With two lenses and no All, a search can find nothing HERE while
            the answer sits one segment away — type "microbiology" on the
            Nursing side and BIO 220 is invisible. An empty table that does
            not say so is the moment a person decides the course is missing
            from the catalogue and goes to add it again.

            So the message names the other side, counts what is over there,
            and offers the click. Nobody has to know the lens is why. */}
        {elsewhere > 0 ? (
          <>
            <p className="mt-4 text-h3 text-ink">
              {elsewhere === 1 ? "It is an" : "They are"}{" "}
              {LABEL[otherLens] ?? "other"} course
              {elsewhere === 1 ? "" : "s"}
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
              No {LABEL[otherLens] === "nursing" ? "academic" : "nursing"}{" "}
              course matches &ldquo;{query.trim()}&rdquo;, but{" "}
              <span className="text-ink-2">{elsewhere}</span>{" "}
              {LABEL[otherLens]} one{elsewhere === 1 ? "" : "s"} do
              {elsewhere === 1 ? "es" : ""}.
            </p>
            <button
              type="button"
              onClick={onSwitch}
              className="mt-5 text-sm font-medium text-action hover:underline"
            >
              Show {LABEL[otherLens]} courses
            </button>
          </>
        ) : (
          <>
            <p className="mt-4 text-h3 text-ink">No courses match</p>
            <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
              Nothing in the catalog is called &ldquo;{query.trim()}&rdquo; —
              on either side.
            </p>
            {searching && (
              <button
                type="button"
                onClick={onClear}
                className="mt-5 text-sm font-medium text-action hover:underline"
              >
                Clear the search
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    /* The app's own rule from #9 (decision D4): content-driven widths inside
       an overflow container, never `table-fixed`. Eight columns of which four
       are two characters wide — a fixed table would give `Lab` the same room
       as the course title. */
    <div className="overflow-x-auto">
      <table className="w-full min-w-[880px] border-collapse text-left">
        <thead>
          {/* ── the grouping row — their document's shape ──────────────── */}
          <tr className="border-b border-line bg-surface-sunk">
            <th className={HEAD} />
            <th className={[HEAD, "text-right"].join(" ")} />
            <th
              colSpan={4}
              scope="colgroup"
              className={[
                HEAD,
                "border-x border-line-soft bg-surface-sunk text-center",
              ].join(" ")}
            >
              Contact hours per week
            </th>
            <th className={HEAD} />
            <th className={HEAD} />
          </tr>

          <tr className="border-b border-line">
            <th scope="col" className={HEAD}>
              Course
            </th>
            <th scope="col" className={[HEAD, "text-right"].join(" ")}>
              Credits
            </th>
            <th scope="col" className={[HEAD, "border-l border-line-soft text-right"].join(" ")}>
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
              Total
            </th>
            <th scope="col" className={HEAD}>
              Used in
            </th>
            {/* The chevron column has no heading — it is an affordance, not
                a fact about the course. */}
            <th className={HEAD} />
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            /* `relative` and `group` are both load-bearing: the overlay below
               spans this element, and the chevron reads the hover from it. */
            <tr
              key={row.code}
              className="group relative border-b border-line-soft transition-colors duration-quick ease-out-soft last:border-b-0 hover:bg-surface-sunk"
            >
              <td className={[CELL, "min-w-[260px]"].join(" ")}>
                {/* ── THE WHOLE ROW OPENS #48 ────────────────────────────
                    The idiom #9 and #15 already use, with one change: those
                    rows go to a URL, so they are an `<a>`. This one opens a
                    dialog, so it is a `<button>` — everything else is the
                    same technique. `after:inset-0` stretches one control
                    across the row, so the click target is the row while the
                    accessible name stays the course rather than "row".

                    ⚠️ No pencil icon per row. Fifteen rows carrying an edit
                    glyph is fifteen copies of a thing that is true of every
                    row — the chevron at the end says it once, and the row
                    itself is the target.

                    The focus ring goes on the `after` layer because that is
                    what spans the row; ringing the button would draw a box
                    around the identity block, which is a third of what
                    actually activates. */}
                <button
                  type="button"
                  onClick={() => onEdit?.(row.code)}
                  aria-label={`Edit ${row.code} ${row.name}`}
                  className={[
                    "text-left",
                    "after:absolute after:inset-0 after:content-['']",
                    "focus-visible:outline-none",
                    "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                    "focus-visible:after:-outline-offset-2",
                  ].join(" ")}
                >
                  {/* The pass mark rides with the identity rather than taking
                      a column of its own: it is a PROPERTY of the course's
                      type, not an independent measurement, and a column would
                      have printed 75 or 70 fifteen times beside a code that
                      already says which. */}
                  <CourseIdentity code={row.code} name={row.name} withPass />
                </button>
              </td>

              <td className={[CELL, "text-right"].join(" ")}>
                <Hours value={row.credits} strong />
              </td>

              <td className={[CELL, "border-l border-line-soft text-right"].join(" ")}>
                <Hours value={row.theory} />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Hours value={row.lab} />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Hours value={row.clinical} />
              </td>
              <td
                className={[CELL, "border-r border-line-soft text-right"].join(" ")}
              >
                <Hours value={row.weekly} strong />
              </td>

              <td className={[CELL, "min-w-[180px]"].join(" ")}>
                <UsedIn rows={row.usedIn} />
              </td>

              <td className="pr-4">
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
  );
}

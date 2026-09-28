import { useEffect, useRef } from "react";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { surnameFirst } from "../../components/cohort/StudentIdentity";
import { ChevronDownIcon, ChevronRightIcon } from "../../components/icons";
import { NCLEX_ATTEMPTS, nclexLabel, ordinal, parseNclex } from "../cohorts/licensure";
import { cellValue, currentSemester, rowTone } from "./trackerData";

/* ============================================================================
   TR1 · THE GRID — and TR3 and TR4 inside it

   The hero screen. Students down, courses across, edited in place. This is the
   direct replacement for the client's "Semesterly Progression Tracking"
   workbook, and the bar it has to clear is stated in the page list:

     "If a secretary keeps Excel open alongside this screen, the project has
      failed."

   Everything below is in service of that one sentence.

   ── WHY TR3 AND TR4 ARE NOT SEPARATE COMPONENTS ─────────────────────────
   The page list lists them as separate states, and they are — but they are
   both "what happens when the focused cell moves", and splitting them would
   put the arrow-key handler in one file and the Enter handler in another. One
   cursor, one keyboard handler, one place to reason about it.

   Bulk mode (TR4) is therefore not a different grid. It is the same cursor
   with two changes: it cannot leave its column, and Enter is guaranteed to go
   DOWN. That is the whole feature, and building it as a mode of the cursor
   rather than as a second screen is why you can drop into it and out of it
   without losing your place.

   ── SIX FROZEN EDGES, NOT FOUR ──────────────────────────────────────────
   Revised 2026-09-09 on Dinesh's call, and it is the change that turns this
   from a long page into a spreadsheet.

   The grid used to scroll horizontally only, inside a page that scrolled
   vertically — so a secretary forty rows down a cohort of forty-two had no
   column headings on screen and no idea which course they were typing into.
   Now the scroll container owns BOTH axes and four things freeze against it:

       left    Student — the id, and the full name in surname order
       right   Notes
       top     the semester banner, then the course codes
       corner  where those two meet

   The corners are the part that is easy to get wrong. A cell that is sticky
   left AND sticky top has to outrank both, or the identity column slides over
   the course headings — or under them, which looks like a rendering fault.
   Hence the z-order: corners 40, edges 30, frozen body cells 20.

   ⚠️ AND THE TABLE IS `border-separate`, NOT `border-collapse`. Collapsed
   borders are resolved between neighbouring cells, and a cell lifted out of
   the flow by `position: sticky` has no neighbours to resolve against — so its
   borders drop out at exactly the moment it starts sticking. Separate borders
   belong to the cell, travel with it, and survive. The cost is that a `<tr>`
   can no longer carry a border, so every row's bottom rule lives on its cells.

   ⚠️ Sticky cells also need an OPAQUE background of their own, or the
   scrolling content slides under them. Every frozen cell therefore paints, and
   paints the ROW's colour rather than white, or the status fill would stop at
   the scroll boundary.

   ── EMPHASISE THE CURRENT SEMESTER, HIDE NOTHING ────────────────────────
   Locked constraint: "Show the program's full width, with the current semester
   emphasised rather than the rest hidden." So the semester now running takes
   an azure banner and an azure rule along the top of its columns — and its
   CELLS stay white, because a tinted column of thirty-six cells would be more
   colour than every status fill on the screen put together.

   ── AND THE BLANKS ARE THE POINT ────────────────────────────────────────
   A secretary at term end is not reading grades, they are hunting for the ones
   that are MISSING. So "reached but not yet graded" is plain white and
   "semester not reached yet" is faintly sunk. That single difference is what
   makes a gap in the current column jump out — without it, an empty cell in
   semester 4 and an empty cell in semester 5 look identical and the column can
   never be seen to be finished.

   ── NEVER ENFORCE SEQUENCE ──────────────────────────────────────────────
   Every cell is editable, always, including the faintly-sunk ones. Their
   academic courses are genuinely taken out of order — a semester 4 student
   may still owe MTH 100 from semester 1 — so greying a "future" column out of
   reach would break real work to enforce a rule the college does not have.
   The tint says "not expected yet". It does not say "not allowed".
   ========================================================================= */

/* Widths are fixed and stated once. A content-sized grid re-flows as grades are
   typed — the column carrying "A" is narrower than the one carrying "I" — and
   a table that moves under the cursor while you are working down it is
   unusable. `table-fixed` plus these is what holds it still.

   ── ONE IDENTITY COLUMN, NOT THREE ──────────────────────────────────────
   Revised 2026-09-09 on Dinesh's review. ID, Last name and First name were
   three frozen columns costing 304px — a quarter of the usable width of the
   screen, spent on a heading each rather than on the grid.

   They are one column now, 224px, carrying the id above the full name. That
   is 80px back, and 80px is more than one course column: the change pays for
   itself in the thing the screen is actually for.

   ⚠️ THE ID GOES ON TOP, WHICH IS THE OPPOSITE OF EVERY OTHER LIST IN THE APP
   — #15, #10 and #12 all lead with the name and put the secondary fact under
   it. Dinesh's call, and it is defensible here: this is the only screen where
   the identity block is a fixed rail rather than the subject of the row, and
   the id is what a secretary reads off a paper list while they type.

   ── AND THE COURSE COLUMNS GOT WIDER ────────────────────────────────────
   58px → 68px. At 58 the fourteen columns packed against each other and the
   semester blocks stopped reading as blocks; the grid looked dense rather than
   organised. The extra 140px comes straight out of the horizontal scroll,
   which is what that scroll is FOR — the locked constraint is "show the
   program's full width", not "fit it on screen without scrolling".

   ⚠️ A 2px DIVIDER AT EACH SEMESTER BOUNDARY WAS TRIED AND REMOVED, same day.
   The argument for it was that the grouping should survive scrolling past the
   banner that declares it. In practice it drew four dark vertical rules
   through a grid whose entire colour rule is that only exceptions are marked —
   so the loudest lines on screen belonged to structure rather than to a
   student who needs attention. Dinesh's call, and it is the same principle
   that keeps active rows white. Every rule is now one weight; the width is
   what separates the blocks. */
const W = { who: "224px", course: "68px", note: "212px", nclex: "116px" };

/* The NCLEX column freezes against the Notes column, so it sits exactly one
   Notes-width in from the right edge. A style rather than a class: Tailwind
   cannot build `right-[212px]` from a variable. */
const NCLEX_RIGHT = { right: W.note, width: W.nclex };

/* The two header rows carry explicit heights because the second one has to
   know where the first one ends in order to stick beneath it. Derived from
   content it would be a number that changes when the copy does. */
const BANNER_H = "h-8";
const COURSE_TOP = "top-8";

const HEAD = "text-micro font-medium uppercase text-ink-muted";

/* ── ONE CELL'S APPEARANCE ───────────────────────────────────────────────
   The grade's colour answers "what happened in this course", and it is NOT the
   row's colour. A student can be mid-withdrawal (row yellow) and still have
   passed NUR 113 (cell plain). Collapsing the two would let the row's
   condition rewrite the record of a course that went fine. */
function gradeTone(state) {
  if (state === "failed") return "text-st-nursing-text font-semibold";
  if (state === "incomplete") return "text-st-incomplete-text font-semibold";
  if (state === "withdrawn") return "text-st-withdrew-text font-semibold";
  /* "E" — exempt from NUR 209. Quiet: nothing is owed and nothing failed. */
  if (state === "exempt") return "text-ink-muted";
  return "text-ink";
}

/* ── 🆕 THE NCLEX CELL — Betty, design review 2026-09-28, question 3 ─────
   "A column for their respective NCLEX outcome, pass or fail (P/F) and a
   place to enter or select which attempt it is for the student … P – 1st
   attempt or F – 1st attempt, P – 3rd attempt."

   🔑 A SELECT, NOT A TYPED LETTER. A grade is one keystroke from a closed
   vocabulary, which is why the grade cells take typing. An NCLEX result is
   TWO facts — the result and the attempt — and she asked to "enter or
   select" it. One select holding both, in her notation, is one choice
   instead of two, and cannot produce a "P" with no attempt.

   A native <select> dressed as the cell: it opens outside the grid's scroll
   box (a custom popover would be clipped on the bottom rows), and it works
   from the keyboard for free.

   A pass is plain ink and a fail uses the failed-course red the grade cells
   use — only the exception gets colour here. The letter carries it too, so
   the printout still says which is which. */
function NclexCell({ value, edited, rowBg, onChange, label }) {
  const result = parseNclex(value);
  const tone =
    result?.result === "F"
      ? "font-semibold text-st-nursing-text"
      : result
        ? "font-medium text-ink"
        : "text-ink-faint";

  return (
    <td
      className={[
        "sticky z-20 border-b border-l border-line-soft border-l-line p-0 text-center align-middle",
        rowBg,
      ].join(" ")}
      style={NCLEX_RIGHT}
    >
      <span className="group/nclex relative block">
        {/* What the closed cell shows is the SHORT form, "P – 1st", drawn
            under a transparent select — a native select can only show its
            option's own text, and "P – 1st attempt" does not fit. */}
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-0 flex items-center justify-center pr-3 font-mono text-sm",
            tone,
          ].join(" ")}
        >
          {result ? nclexLabel(result) : "—"}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className={[
            "relative h-9 w-full cursor-pointer appearance-none bg-transparent text-transparent",
            "outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-inset",
          ].join(" ")}
        >
          <option value="" className="text-ink">No result yet</option>
          <optgroup label="Passed" className="text-ink">
            {NCLEX_ATTEMPTS.map((n) => (
              <option key={`P${n}`} value={`P${n}`} className="text-ink">
                P – {ordinal(n)} attempt
              </option>
            ))}
          </optgroup>
          <optgroup label="Failed" className="text-ink">
            {NCLEX_ATTEMPTS.map((n) => (
              <option key={`F${n}`} value={`F${n}`} className="text-ink">
                F – {ordinal(n)} attempt
              </option>
            ))}
          </optgroup>
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ink-faint transition-colors duration-instant group-hover/nclex:text-ink-2"
        >
          <ChevronDownIcon size={12} />
        </span>
        {/* UNSAVED — the grade cells' dot, for the same reason. */}
        {edited && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1 size-1.5 rounded-full bg-action"
          />
        )}
      </span>
    </td>
  );
}

function GradeCell({
  cell,
  value,
  edited,
  focused,
  editing,
  draft,
  dimmed,
  cellRef,
  onFocus,
  onDraft,
  label,
}) {
  /* `ahead` and `prior` are the two states that are not "a grade you have not
     typed yet" — one is a term the cohort has not reached, the other a term
     the student completed elsewhere (Client Q7). Both stay editable. */
  const notReached = cell?.state === "ahead";
  const prior = cell?.state === "prior";

  return (
    <td
      className="relative border-b border-r border-line-soft p-0 text-center align-middle"
      style={{ width: W.course }}
    >
      {editing ? (
        /* ONE INPUT, IN THE FOCUSED CELL. Rendering an input in all 504 cells
           would be 504 focusable stops for a keyboard user and a real cost to
           every re-render. The cursor is a position, not a widget. */
        <input
          ref={cellRef}
          value={draft}
          onChange={(e) => onDraft(e.target.value.toUpperCase().slice(0, 1))}
          aria-label={label}
          className="h-9 w-full rounded-xs border-0 bg-action-wash text-center font-mono text-body font-semibold text-ink outline-none ring-2 ring-action ring-inset"
        />
      ) : (
        <button
          ref={cellRef}
          type="button"
          onClick={onFocus}
          aria-label={label}
          className={[
            /* `cursor-cell`, and it OVERRIDES the app-wide pointer that
               index.css restores. A grade cell is not a link or a button in
               any sense a person recognises — it is a cell, and the crosshair
               is the one bit of chrome that says "type here" before you have
               clicked anything. */
            "h-9 w-full cursor-cell font-mono text-body transition-colors duration-instant ease-out-soft",
            "outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-inset",
            notReached && !value ? "bg-surface-sunk" : "",
            prior ? "text-ink-faint" : gradeTone(cell?.state),
            /* THE CURSOR, and it has to survive a coloured row. A ring rather
               than a fill: a fill would have to beat eight different status
               tints and would lose against at least one. */
            focused ? "ring-2 ring-action ring-inset" : "",
            dimmed ? "opacity-35" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {value || (prior ? "–" : "")}
          {/* UNSAVED, marked on the cell itself. The strip above says how many;
              this says WHICH, which is the half a count cannot give. */}
          {edited && (
            <span
              aria-hidden="true"
              className="absolute right-1 top-1 size-1.5 rounded-full bg-action"
            />
          )}
        </button>
      )}
    </td>
  );
}

export default function TrackerGrid({
  cohort,
  columns,
  groups,
  rows,
  edits,
  focus,
  editing,
  draft,
  bulkColumn,
  emptyStatus,
  onClearStatus,
  onFocus,
  onDraft,
  onKeyDown,
  /* 🆕 `{ valueFor, editedFor, onChange }` on a graduated cohort, null on a
     running one — nobody has sat NCLEX before they graduate. */
  nclex = null,
}) {
  const refs = useRef(new Map());

  /* 🔴 WHICH NUMBERED SEMESTER THIS COHORT IS IN — and NOT `cohort.semester`,
     which is its position in the run. The two were the same number for every
     program until 2026-09-15, when Betty's answer put NUR 209 outside the
     numbering and a Transition cohort in its second term became semester
     FOUR. `null` while it is still on the bridge. See `trackerData`. */
  const at = currentSemester(cohort);
  /* 🔴 A GRADUATED COHORT HAS NO "NOW" — Dinesh, 2026-09-28. Its last
     semester still carried the azure banner and "· now", as if the class
     were sitting it. Every semester of a graduated grid is finished, so
     none is emphasised; on that grid the azure belongs to NCLEX alone, the
     one column still being filled in. */
  const live = cohort.status !== "graduated";
  const isNow = (g) => live && (g.bridge ? at === null : !g.prereq && g.semester === at);

  /* The DOM follows the cursor, rather than the cursor following the DOM. With
     `focus` as the single source of truth, arrow keys, clicks and bulk mode all
     move the same thing and the browser's own focus is a consequence. */
  useEffect(() => {
    if (!focus) return;
    const node = refs.current.get(`${focus.r}:${focus.c}`);
    if (!node) return;
    node.focus({ preventScroll: false });
    if (editing && node.select) node.select();
  }, [focus, editing]);

  const bulkIndex = bulkColumn
    ? columns.findIndex((c) => c.code === bulkColumn)
    : -1;

  return (
    /* BOTH AXES, and this element is the only thing on the page that scrolls.
       `min-h-0` is what lets a flex child shrink below its content — without
       it the container grows to fit forty-two rows and the PAGE scrolls
       instead, which is the behaviour this replaced.

       `scrollbar-visible` opts back OUT of the app-wide hidden scrollbar;
       index.css names this screen as the reason that utility exists. Fourteen
       columns run off to the right and the bar is the only passive signal they
       are there. `tracker-scroll` is the print hook. */
    <div
      className="tracker-scroll min-h-0 flex-1 overflow-auto scrollbar-visible"
      onKeyDown={onKeyDown}
      role="region"
      aria-label={`Progression grid for ${cohort.code} ${cohort.program}`}
      tabIndex={-1}
    >
      <table className="w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          Every student in {cohort.code} {cohort.program} down the side, every
          course in the program across the top. Arrow keys move between
          cells; typing a letter records a grade.
        </caption>

        <thead>
          {/* ── SEMESTER BANNERS ─────────────────────────────────────────
              A second header row spanning the courses beneath it. The client's
              curriculum IS organised in semester blocks, and fourteen
              undifferentiated columns would lose the one grouping that tells a
              reader where the cohort currently is. */}
          <tr>
            <th
              scope="col"
              className={[
                "sticky left-0 top-0 z-40 border-b border-r border-line bg-surface-sunk px-4 text-left",
                BANNER_H,
              ].join(" ")}
              style={{ width: W.who }}
            >
              <span className={HEAD}>{rows.length} students</span>
            </th>

            {groups.map((g) => {
              /* A prerequisite block is never "now", whatever semester the
                 cohort is in: it sits outside the semesters entirely. */
              /* 🆕 2026-09-15. Prerequisites are never "now" — they arrive
                  with the student. The BRIDGE can be: it is a term these
                  students attend, and a cohort sitting in it has no numbered
                  semester yet, which is exactly what `currentSemester`
                  returns null for. */
              const now = isNow(g);
              return (
                <th
                  key={g.semester}
                  colSpan={g.span}
                  scope="colgroup"
                  className={[
                    "sticky top-0 z-30 border-b border-r border-line px-2 text-center",
                    BANNER_H,
                    now ? "bg-action-wash" : "bg-surface-sunk",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "text-micro font-medium uppercase",
                      now ? "text-action" : "text-ink-muted",
                    ].join(" ")}
                  >
                    {/* "Prereq", not "Sem 0". These six academic courses are
                        entry requirements a Mobility student arrives holding —
                        their own document puts them outside the semesters, and
                        numbering them zero would imply a term nobody sat. */}
                    {g.prereq ? "Prereq" : g.bridge ? "Bridge" : "Sem " + g.semester}
                  </span>
                  {/* The one word that says where the cohort actually is. It
                      goes on the banner and nowhere else on the grid. */}
                  {now && (
                    <span className="ml-1.5 text-micro font-medium uppercase text-action">
                      · now
                    </span>
                  )}
                </th>
              );
            })}

            {/* 🆕 NCLEX — graduated cohorts only. Frozen beside Notes, so it
                is on screen at every scroll position: on a graduated cohort
                it is the one column still being filled in, and it wears the
                azure the running semester wears on a live cohort. */}
            {nclex && (
              <th
                scope="col"
                className={[
                  "sticky top-0 z-40 border-b border-l border-line bg-action-wash px-2 text-center",
                  BANNER_H,
                ].join(" ")}
                style={NCLEX_RIGHT}
              >
                <span className="text-micro font-medium uppercase text-action">NCLEX</span>
              </th>
            )}

            <th
              scope="col"
              className={[
                "sticky right-0 top-0 z-40 border-b border-l border-line bg-surface-sunk px-3 text-left",
                BANNER_H,
              ].join(" ")}
              style={{ width: W.note }}
            >
              <span className={HEAD}>Notes</span>
            </th>
          </tr>

          {/* ── COURSE CODES ─────────────────────────────────────────────
              The code, and under it the pass mark. Their handbook sets 75% for
              a nursing course and 70% for an academic one, so a C in BIO 201
              and a C in NUR 112 are not the same achievement — and a grid
              showing only letters says they are. Two characters of chrome
              carries the whole distinction. */}
          <tr>
            <th
              scope="col"
              className={[
                "sticky left-0 z-40 h-10 border-b border-r border-line bg-surface-sunk px-4 pb-2 pt-1 text-left align-bottom",
                COURSE_TOP,
                HEAD,
              ].join(" ")}
              style={{ width: W.who }}
            >
              Student
            </th>

            {columns.map((col) => {
              const now = isNow(col);
              return (
                <th
                  key={col.code}
                  scope="col"
                  title={`${col.name} — ${col.credits} credits, pass at ${col.passMark}%`}
                  className={[
                    "sticky z-30 h-10 border-b border-r border-line-soft px-1 pb-2 pt-1 text-center align-bottom",
                    COURSE_TOP,
                    now ? "border-t-2 border-t-action bg-action-wash" : "bg-surface-sunk",
                  ].join(" ")}
                  style={{ width: W.course }}
                >
                  {/* NURSING IS MARKED, ACADEMIC IS NOT. Only one of them
                      changes what happens on a failure — a nursing course
                      repeats the semester, an academic one does not — so
                      marking both would be two labels where one carries the
                      consequence. */}
                  <span
                    className={[
                      "block font-mono text-label font-medium",
                      col.nursing ? "text-ink" : "text-ink-muted",
                    ].join(" ")}
                  >
                    {col.code}
                  </span>
                  <span className="mt-0.5 block font-mono text-micro text-ink-faint">
                    {col.passMark}%
                  </span>
                </th>
              );
            })}

            {nclex && (
              <th
                scope="col"
                className={[
                  "sticky z-40 h-10 border-b border-l border-t-2 border-line border-t-action bg-action-wash px-1 pb-2 pt-1 text-center align-bottom",
                  COURSE_TOP,
                ].join(" ")}
                style={NCLEX_RIGHT}
              >
                <span className="block font-mono text-label font-medium text-ink">Result</span>
                <span className="mt-0.5 block font-mono text-micro text-ink-faint">and attempt</span>
              </th>
            )}

            <th
              scope="col"
              className={[
                "sticky right-0 z-40 h-10 border-b border-l border-line bg-surface-sunk",
                COURSE_TOP,
              ].join(" ")}
              style={{ width: W.note }}
            />
          </tr>
        </thead>

        <tbody>
          {/* ── NOBODY HAS THIS STATUS ───────────────────────────────────
              The status list offers all eight whether or not the cohort has
              any, because the eight are the client's vocabulary and a list
              that changes its contents cannot be learned. That makes an empty
              result an ordinary outcome rather than a fault — so it is
              answered here, plainly, and the way back is in the message.

              INSIDE the table, not instead of it. The headers stay: they are
              what says you are still looking at 0527 RN, still fourteen
              courses, and that nothing has gone wrong except that this
              particular filter has no members. Replacing the whole grid with a
              panel would lose all of that and read like an error page.

              A colSpan across every column, so the message sits in the middle
              of the width rather than under the frozen identity rail. */}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + (nclex ? 3 : 2)} className="px-4 py-16 text-center">
                <p className="text-h3 text-ink">
                  No students with this status
                </p>
                <p className="mx-auto mt-1.5 max-w-[46ch] text-sm text-ink-muted">
                  Nobody in {cohort.code} {cohort.program} is currently marked{" "}
                  <span className="font-medium text-ink-2">{emptyStatus}</span>.
                  The status is on the list for every cohort, so you can see it
                  is empty rather than wonder whether it applies.
                </p>
                <button
                  type="button"
                  onClick={onClearStatus}
                  className="mt-4 inline-flex h-9 items-center rounded-field border border-action-edge bg-action-wash px-3.5 text-sm font-medium text-action transition-colors duration-instant ease-out-soft hover:border-action hover:bg-azure-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action"
                >
                  Show everyone
                </button>
              </td>
            </tr>
          )}

          {rows.map(({ student, byCode }, r) => {
            const status = rowTone(student);
            const token = status ? STATUS_TOKENS[status] : null;
            /* The frozen cells paint the ROW's colour. Painting them white
               would stop the status fill at the scroll boundary, which reads
               as a rendering fault rather than as a frozen column. */
            const rowBg = token ? token.fill : "bg-surface";

            return (
              <tr key={student.id} data-status={status ?? undefined} className="group">
                {/* ONE COLUMN: the id, then the full name in surname order —
                    which is the order every one of the client's worksheets is
                    in, so a secretary reading a paper list against this screen
                    is reading the same sequence. */}
                <th
                  scope="row"
                  className={[
                    "sticky left-0 z-20 border-b border-r border-line-soft border-r-line px-4 py-1.5 text-left font-normal",
                    rowBg,
                  ].join(" ")}
                  style={{ width: W.who }}
                >
                  {/* NO ASTERISK. It was here for reinstated students and the
                      asterisk is the CLIENT'S mark for something else — Q2:
                      mobility / transition. Reinstatement now shows the way
                      every other exception does: the row is tinted and the
                      Notes column says the word. */}
                  <span className="block font-mono text-micro text-ink-faint">
                    {student.id}
                  </span>
                  <a
                    href={`#/students/${student.id}`}
                    className="block truncate text-sm font-medium text-ink underline-offset-2 hover:underline"
                    title={student.name}
                  >
                    {surnameFirst(student.name)}
                  </a>
                </th>

                {columns.map((col, c) => {
                  const cell = byCode[col.code];
                  const key = `${student.id}:${col.code}`;
                  const isFocus = focus?.r === r && focus?.c === c;
                  return (
                    <GradeCell
                      key={col.code}
                      cell={cell}
                      value={cellValue(cell, edits[key])}
                      edited={edits[key] !== undefined}
                      focused={isFocus}
                      editing={isFocus && editing}
                      draft={draft}
                      dimmed={bulkIndex >= 0 && c !== bulkIndex}
                      cellRef={(n) => {
                        if (n) refs.current.set(`${r}:${c}`, n);
                        else refs.current.delete(`${r}:${c}`);
                      }}
                      onFocus={() => onFocus(r, c)}
                      onDraft={onDraft}
                      label={`${student.name}, ${col.code}`}
                    />
                  );
                })}

                {nclex && (
                  <NclexCell
                    value={nclex.valueFor(student.id)}
                    edited={nclex.editedFor(student.id)}
                    rowBg={rowBg}
                    onChange={(code) => nclex.onChange(student.id, code)}
                    label={`${student.name}, NCLEX result`}
                  />
                )}

                {/* ── NOTES, FROZEN RIGHT ──────────────────────────────────
                    The status label, then the client's own note. Colour is
                    never the only signal — these sheets get printed and
                    emailed — so the word is here whether or not the fill
                    survives the printer.

                    TR5 lives here too: the chevron opens #18 for this student.
                    It is a PAGE rather than the drawer the page list assumed,
                    because #18 was rebuilt as a page on 2026-09-08 — twelve
                    events, five of which explain why they are unavailable, is
                    not a drawer's worth of screen. */}
                <td
                  className={[
                    "sticky right-0 z-20 border-b border-l border-line-soft border-l-line px-3 py-2",
                    rowBg,
                  ].join(" ")}
                  style={{ width: W.note }}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="min-w-0">
                      {token && (
                        <span
                          className={[
                            "block truncate text-label font-medium",
                            token.text,
                          ].join(" ")}
                        >
                          {token.label}
                        </span>
                      )}
                      {/* WHICH SEMESTER THEY RE-ENTERED AT is half the fact.
                          "Reinstated" alone does not say what they still owe,
                          and that is the thing the office actually needs. */}
                      {student.membership === "reinstated" &&
                        status === "reinstated" && (
                          <span className="block truncate text-data text-st-reinstated-text">
                            Entered at semester{" "}
                            <span className="font-mono">
                              {student.entrySemester}
                            </span>
                          </span>
                        )}
                      {/* A reinstated student who ALSO has a live exception is
                          tinted for the exception — so the reinstatement,
                          which is still true, is said here in words. */}
                      {student.membership === "reinstated" &&
                        status !== "reinstated" && (
                          <span className="block truncate text-data text-ink-muted">
                            Reinstated at semester{" "}
                            <span className="font-mono">
                              {student.entrySemester}
                            </span>
                          </span>
                        )}
                      {student.note && (
                        <span
                          className="block truncate text-data text-ink-muted"
                          title={student.note}
                        >
                          {student.note}
                        </span>
                      )}
                      {!token && !student.note && (
                        <span className="text-data text-ink-faint">&mdash;</span>
                      )}
                    </span>

                    <a
                      href={`#/students/${student.id}/record`}
                      title={`Record a change for ${student.name}`}
                      className="shrink-0 rounded-sm p-1 text-ink-faint opacity-0 transition-opacity duration-instant ease-out-soft hover:bg-surface-alt hover:text-ink focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action group-hover:opacity-100"
                    >
                      <ChevronRightIcon size={14} />
                    </a>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

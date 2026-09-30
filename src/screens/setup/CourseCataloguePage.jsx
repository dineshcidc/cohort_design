import { useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import CoursesTable from "./CoursesTable";
import CourseFormDialog from "./CourseFormDialog";
import { SearchIcon } from "../../components/icons";
import {
  COURSE_LENSES,
  OTHER_LENS,
  courseRows,
  matchesLens,
  matchesQuery,
} from "./courseCatalogue";

/* ============================================================================
   SCREEN #47 — COURSE CATALOGUE
   ----------------------------------------------------------------------------
   The first screen of the Setup module, and it is first for a reason recorded
   in the design order: it is the only screen in this module whose data is
   already REAL. Fifteen courses, transcribed from the client's own document
   and cross-checked before anything was built on them. Every other list in
   this app opened with invented rows.

   ── WHAT THE SCREEN IS FOR ──────────────────────────────────────────────
   Two different people arrive here, and the screen has to serve both:

     the Director, once a year, checking a course against the catalogue
     before an ABN submission — theory hours, lab hours, credit
     whoever is setting the college up on day one, who needs every course
     to exist before a single semester can require one

   Neither is browsing. Both arrive knowing roughly what they want, which is
   why search takes the widest control on the strip and the table is one
   scroll rather than paged.

   ── FIFTEEN ROWS, SO NO PAGINATION AND NO SORTING ───────────────────────
   #15 rejected pagination at 251 rows; at fifteen it is not a question. Sort
   controls are missing for the same reason — a sortable header is a promise
   that the order matters, and fifteen rows sorted by code are already in the
   order every one of their documents prints them in. If the catalogue ever
   grows past a screenful, sorting is the thing to add.

   ── ITS OWN RAIL ITEM, NOT A PAGE UNDER PROGRAMS ────────────────────────
   `Setup → Course catalogue`, beside Programs rather than inside it. The
   catalogue is one college-wide list; a program POINTS AT courses and does
   not own them, which is what the "Used in" column says from the other side.
   No breadcrumb for the same reason — there is no parent page to return to.

   ── TWO DOORS INTO #48, AND NO EDIT ICON ────────────────────────────────
   `New course` at the top adds one; the ROW opens the one it belongs to.
   That is #9's and #15's idiom — whole row clickable, one chevron at the end
   — and the alternative was a pencil glyph on every line. Fifteen pencils is
   fifteen copies of a fact that is true of every row; the chevron says it
   once and the row itself is the target.

   Dinesh asked the right question here: the first version had `New course`
   and no way at all to reach an existing one. It was missing.
   ========================================================================= */

export default function CourseCataloguePage() {
  /* Nursing, not "everything" — there is no everything any more. See the
     note in `courseCatalogue.js` for what removing the All lens cost and
     where this screen pays it back. */
  const [lens, setLens] = useState("nursing");
  const [query, setQuery] = useState("");

  /* One piece of state for both doors into #48: null means closed, "" means
     open on a new course, a code means open on that one. Two booleans would
     have allowed the state where both are true. */
  const [editing, setEditing] = useState(null);

  /* Bumped when the dialog saves, so the table re-reads `COURSES`. */
  const [version, setVersion] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const all = useMemo(() => courseRows(), [version]);

  /* A saved course shows up at once, in the tab its prefix decides — the
     lens follows it there, so nobody has to go looking. */
  function saved(savedCode) {
    setVersion((v) => v + 1);
    setQuery("");
    setLens(savedCode.startsWith("NUR") ? "nursing" : "academic");
  }

  /* Counts come from the lens rule itself, never from a second list. The
     segment saying 7 above a table of 6 is the failure #7's queue already
     had once. */
  const counts = useMemo(() => {
    const out = {};
    for (const l of COURSE_LENSES) {
      out[l.key] = all.filter((r) => matchesLens(r, l.key)).length;
    }
    return out;
  }, [all]);

  const rows = useMemo(
    () => all.filter((r) => matchesLens(r, lens) && matchesQuery(r, query)),
    [all, lens, query],
  );

  const searching = query.trim() !== "";
  const inLens = counts[lens] ?? all.length;

  /* What the OTHER lens would have found for this search. With no All lens,
     this is the difference between an empty table and a dead end: searching
     "microbiology" from Nursing finds nothing, and the answer is one click
     away on the other side rather than nowhere. */
  const otherLens = OTHER_LENS[lens];
  const elsewhere = searching
    ? all.filter((r) => matchesLens(r, otherLens) && matchesQuery(r, query)).length
    : 0;

  function clear() {
    setQuery("");
  }

  return (
    <div className="flex flex-col gap-shell">
      {/* Title on open ground, no surface of its own — #7's resolution. */}
      {/* 🔴 NO BREADCRUMB, AND IT HAD ONE FOR AN HOUR. The trail read
          "Programs › Course catalogue", which was the same mistake the
          catalogue button on #44 was: it said the catalogue lives under
          Programs. It does not — it is its own rail item and its own subject,
          one college-wide list of fifteen courses that all five programs
          point at. A trail to a page that is not its parent is worse than
          none. See `navigation.js`. */}
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">Course catalog</h1>
          {/* ONE LINE, AND A STEP UP THE SCALE — Dinesh, 2026-09-11.
              `max-w-[70ch]` broke it across two lines under a one-line title,
              which read as a paragraph rather than as the title's own second
              line. And `text-label` is 12px — the FORM LABEL size. This is a
              sentence somebody reads, not a label on a control, so it takes
              `text-sm` (13.5px), the scale's own next step rather than an
              invented 14. */}
          <p className="mt-1 text-sm text-ink-muted">
            All courses offered by the college. Courses must be added here
            before they can be assigned to a semester.
          </p>
        </div>

          <Button variant="create" onClick={() => setEditing("")}>
            {/* BA review #4, 2026-09-30 — "Create" for a new record. */}
            Create course
          </Button>
        </div>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        {/* ── THE FILTER STRIP ─────────────────────────────────────────────
            Lens left, count in the middle, search right — the arrangement
            #15 settled. The count is a SENTENCE ("7 of 15") rather than a
            bare number, because on a filtered list a lone figure never says
            what it is a figure of. */}
        <div className="flex flex-wrap items-center gap-3 border-b border-line-soft px-4 py-3">
          <Lens lens={lens} counts={counts} onChange={setLens} />

          {/* BA review #3, 2026-09-30 — "8 academic courses · 15 total
              courses". A search shows "3 of 8" in front, so a filtered list
              still says what it is a count of. */}
          <p className="text-data text-ink-muted">
            {searching && (
              <>
                <span className="font-mono tabular-nums text-ink-2">
                  {rows.length}
                </span>
                {" of "}
              </>
            )}
            <span className="font-mono tabular-nums text-ink-2">{inLens}</span>
            {lens === "nursing" ? " nursing courses" : " academic courses"}
            {" · "}
            <span className="font-mono tabular-nums">{all.length}</span>
            {" total courses"}
          </p>

          <label className="relative ml-auto w-full min-w-[200px] sm:w-64">
            <span className="sr-only">Search courses</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-faint"
            >
              <SearchIcon size={16} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Code or title"
              className={[
                "h-9 w-full rounded-field border pl-9 pr-3 text-sm",
                "border-line-soft bg-surface text-ink placeholder:text-ink-faint",
                "transition-colors duration-quick ease-out-soft",
                "hover:border-line",
                "focus:border-action focus:shadow-focus-ring focus:outline-none",
              ].join(" ")}
            />
          </label>
        </div>

        <CoursesTable
          rows={rows}
          query={query}
          searching={searching}
          onClear={clear}
          elsewhere={elsewhere}
          otherLens={otherLens}
          onSwitch={() => setLens(otherLens)}
          onEdit={(code) => setEditing(code)}
        />
      </section>

      {/* ── THE ONE THING THIS SCREEN HAS TO SAY OUT LOUD ────────────────
          The pass marks are a rule from their handbook, not a display choice,
          and they are the reason the codes are drawn in two weights. Saying
          it once under the table is better than a legend chip on every row —
          and it is the sentence that explains what "nursing" costs a student
          who fails one. */}
      {/* FULL WIDTH — Dinesh, 2026-09-11. It carried `max-w-[80ch]`, the
          reading measure, and against a full-width card above it that read as
          a paragraph that had come loose rather than as a note belonging to
          the table.

          A measure is worth keeping for PROSE somebody reads down; this is
          two sentences somebody reads across, once. So it takes the width of
          the thing it is about, and the line is split into two spans so the
          rule and its consequence sit at opposite ends of the row rather
          than running as one 150-character line. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1.5 text-data text-ink-muted">
        <p>
          A nursing course passes at <span className="text-ink-2">75%</span>, an
          academic course at <span className="text-ink-2">70%</span> — their
          handbook sets both.
        </p>
        <p>
          Failing a nursing course repeats the semester; failing an academic one
          does not, because academic courses are taken out of sequence.
        </p>
      </div>

      <CourseFormDialog
        open={editing !== null}
        code={editing || null}
        onClose={() => setEditing(null)}
        onSaved={saved}
      />
    </div>
  );
}

/* Segmented, visible, with the count inside each segment — #15's control,
   rebuilt here rather than imported because that one is bound to
   `STUDENT_LENSES`. Same keyboard contract: one tab stop, arrows move. */
function Lens({ lens, counts, onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label="Show courses"
      className="inline-flex h-9 shrink-0 items-center gap-0.5 rounded-field bg-surface-alt p-0.5"
    >
      {COURSE_LENSES.map((l, i) => {
        const active = lens === l.key;
        return (
          <button
            key={l.key}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => {
              const step =
                e.key === "ArrowRight" || e.key === "ArrowDown"
                  ? 1
                  : e.key === "ArrowLeft" || e.key === "ArrowUp"
                    ? -1
                    : 0;
              if (!step) return;
              e.preventDefault();
              const next =
                (i + step + COURSE_LENSES.length) % COURSE_LENSES.length;
              onChange(COURSE_LENSES[next].key);
              e.currentTarget.parentElement?.children[next]?.focus();
            }}
            onClick={() => onChange(l.key)}
            className={[
              "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 text-sm",
              "transition-colors duration-quick ease-out-soft",
              active
                ? "border border-line bg-surface font-medium text-ink shadow-field"
                : "border border-transparent text-ink-muted hover:text-ink",
            ].join(" ")}
          >
            {l.label}
            <span
              className={[
                "font-mono text-data tabular-nums",
                active ? "text-ink-2" : "text-ink-faint",
              ].join(" ")}
            >
              {counts[l.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

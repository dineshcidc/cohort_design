import { useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Panel from "../../components/ui/Panel";
import StudentFilters from "./StudentFilters";
import StudentsTable from "./StudentsTable";
import { StudentsIcon, SearchIcon } from "../../components/icons";
import {
  ALL_STUDENTS,
  STUDENT_FILTERS,
  STUDENT_LENSES,
  matchesLens,
} from "./demoData";

/* ============================================================================
   STUDENTS LIST — screen #15

   ── WHAT IT IS FOR ──────────────────────────────────────────────────────
   "Which student, and where are they?" The page list calls for a DENSE,
   sortable, filterable table — and dense is the operative word: 251 student
   records against #9's ten cohorts.

   ── IT IS THE SECOND CONSUMER OF EVERY PATTERN #9 ESTABLISHED ───────────
   Which is the point. Nothing here is newly invented:

     D4 table pattern       content-driven widths over a min-w floor
     status lens            segmented, visible default, count in the segment
     filter chips           outline when active, because filled means action
     🅐 CohortIdentity       the cohort cell, not a bare code
     🅑 MembershipMarker     the Entry column
     🅓 StudentIdentity      NEW here, and already used by #10/#12/#13/#14

   ── FOUR LENSES, AND THE COUNTS SIT IN THEM ─────────────────────────────
   #9's three lenses carried no counts; their names said enough over six rows.
   Here the counts are the information. "In exception 12" is the figure the
   Director acts on every morning — it is the Dashboard's own stat, now
   clickable — and hiding it behind a click would bury the one number this
   screen exists to surface.

   ⚠️ `In exception` is a SUBSET of `Active`, not a sibling. A student carrying
   an Incomplete is still in their cohort. The three that partition the whole
   set are Active + Graduated + Not studying = 251; see the note in demoData.

   ── PAGINATION: NONE, DELIBERATELY ──────────────────────────────────────
   251 rows render in one scroll. Pagination was considered and rejected: the
   client's own worksheets are one long scroll per cohort, Ctrl-F is how they
   find people today, and a paged list breaks both the browser's find and the
   surname ordering that makes scanning work. The lens plus search is what
   keeps the visible set small — the default view is 158, and searching a name
   cuts it to one.

   If this ever reaches the thousands, the answer is virtualisation, not pages.
   ========================================================================= */

const NO_FILTERS = {
  program: null,
  track: null,
  site: null,
  cohortId: null,
};

/* `tab` — 🆕 2026-09-30: Add student opens the list on the tab the new
   student landed in (`?tab=nocohort` or `?tab=active`). */
export default function StudentsListPage({ tab }) {
  const [lens, setLens] = useState(
    STUDENT_LENSES.some((l) => l.key === tab) ? tab : "active",
  );
  const [values, setValues] = useState(NO_FILTERS);
  const [query, setQuery] = useState("");

  /* Lens counts are computed over the WHOLE set, never over the filtered
     result. A segment reading "In exception 3" because a Site filter is on
     would be answering a question nobody asked — the lens says how many
     students are in that state, and the filters then narrow within it. */
  const counts = useMemo(() => {
    const out = {};
    for (const l of STUDENT_LENSES) {
      out[l.key] = ALL_STUDENTS.filter((s) => matchesLens(s, l.key)).length;
    }
    return out;
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();

    return ALL_STUDENTS.filter((student) => {
      if (!matchesLens(student, lens)) return false;

      for (const { key } of STUDENT_FILTERS) {
        if (values[key] != null && student[key] !== values[key]) return false;
      }
      if (values.cohortId != null && student.cohort?.id !== values.cohortId) {
        return false;
      }

      if (q) {
        /* Name AND id, because the client's worksheets open with the ID
           column — looking a student up from a printed sheet means typing the
           number, not the name. Program and cohort are deliberately NOT
           searched: they have their own chips, and folding them in here would
           make "rn" return 130 people. */
        if (!`${student.name} ${student.id}`.toLowerCase().includes(q)) {
          return false;
        }
      }

      return true;
    });
  }, [lens, values, query]);

  const inLens = counts[lens] ?? ALL_STUDENTS.length;
  const filtered = shown.length !== inLens;

  const clear = () => {
    setValues(NO_FILTERS);
    setQuery("");
  };

  return (
    <>
      <StudentsHeader counts={counts} />

      <Panel flush>
        <StudentFilters
          lens={lens}
          values={values}
          query={query}
          counts={counts}
          onLensChange={setLens}
          onFilterChange={(key, value) =>
            setValues((v) => ({ ...v, [key]: value }))
          }
          onQueryChange={setQuery}
          onClear={clear}
        />

        {shown.length > 0 ? (
          <StudentsTable students={shown} />
        ) : (
          <EmptyState filtered={filtered} lens={lens} onClear={clear} />
        )}
      </Panel>
    </>
  );
}

/* ----------------------------------------------------------------------------
   HEADER

   Same shape as #9's: title on the open ground, one orienting line, one action
   on the right. No icon tile — the button occupies that slot, and a mark plus
   a button would be two objects competing.

   The summary line is DERIVED, like #9's. #7 learned that lesson expensively:
   its cohort stat carried a hand-typed note that disagreed with the array it
   described. Anything countable gets counted.
   -------------------------------------------------------------------------- */
/* 🗑️ BA review #16, 2026-09-30 — the "198 active · 12 in exception · 79
   graduated" line under the title is gone. The tabs below carry the same
   counts, and the line left out Not studying. */
function StudentsHeader() {
  return (
    <header className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <h1 className="text-h1 font-bold text-ink">Students</h1>
      </div>

      {/* ✅ Wired to #17 on 2026-09-08, which is a PAGE per decision S1. */}
      <Button
        variant="create"
        className="mt-0.5 shrink-0"
        onClick={() => (window.location.hash = "#/students/new")}
      >
        Add student
      </Button>
    </header>
  );
}

/* ----------------------------------------------------------------------------
   EMPTY STATE

   Two situations, and one message for both would leave the reader stuck in
   whichever it failed to describe. Reachable for real here: four chips plus a
   search box over five lenses makes contradictory combinations easy — "PN"
   with "Traditional", or a name search inside the Graduated lens.
   -------------------------------------------------------------------------- */
function EmptyState({ filtered, lens, onClear }) {
  const Icon = filtered ? SearchIcon : StudentsIcon;
  const lensLabel =
    STUDENT_LENSES.find((l) => l.key === lens)?.label ?? "this view";

  return (
    <div className="flex flex-col items-center px-5 py-16 text-center">
      <span
        aria-hidden="true"
        className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
      >
        <Icon size={22} />
      </span>

      <p className="mt-4 text-h3 text-ink">
        {/* `${lensLabel} is empty` rather than "No students in ${lensLabel}":
            the fourth lens was renamed to `Not studying` on 2026-09-11, and
            "No students in Not studying" is not a sentence. Putting the label
            first works for all four names without quoting any of them. */}
        {filtered ? "No students match" : `${lensLabel} is empty`}
      </p>

      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        {filtered
          ? "Every student is still here — this combination just has no rows. Try widening one filter, or clearing the search."
          : "Nobody is in this state right now."}
      </p>

      {filtered && (
        <Button variant="create" icon={null} onClick={onClear} className="mt-5">
          Clear filters
        </Button>
      )}
    </div>
  );
}

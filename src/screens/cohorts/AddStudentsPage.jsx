import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import { SearchIcon, CheckIcon } from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { TODAY } from "../students/timeline";
import {
  cohortById,
  COHORT_DETAIL,
  UNASSIGNED_STUDENTS,
  EXITED_STUDENTS,
} from "./demoData";
import { readAdds, commitAdds } from "./cohortAdds";

/* ============================================================================
   ADD STUDENTS TO COHORT — screen #14

   ── IT WAS A DRAWER UNTIL 2026-09-10. IT IS A PAGE NOW. ─────────────────
   Dinesh's call, and the same call #11, #12 and #13 already went through. The
   reason is not "drawers are out of fashion" — it is that a drawer is the
   wrong container for THIS decision, and the module had already worked out
   why three times over:

     A DRAWER EARNS ITS INTERRUPTION WHEN THE DECISION IS SHORT.

   This one is not short. It carries a permanent membership choice, a search
   over a pool, a multi-select, a per-student entry semester, and an impact
   preview holding the number that becomes the denominator of a regulatory
   completion rate. In a half-width sheet all of that scrolled inside a box
   while the two headcounts it moves scrolled away with it — the reader had to
   choose the thing and check the consequence at two different scroll
   positions, which is exactly the mistake the screen exists to prevent.

   As a page it gets what #12 and #13 got: the work on the left, and a STICKY
   ASIDE holding the counts, the arithmetic and the commit. The census figure
   is now on screen the entire time it is being moved.

   Three more things fell out of the change, and all three are improvements
   the drawer could not have had:

     A URL              `#/cohorts/0825-pn-am/add-students` is linkable,
                        survives a refresh, and Back leaves it. A drawer's
                        open-state was `useState` in #10 and had none of those.
     ROOM FOR A TABLE   the candidate pool is columns now, not stacked labels.
                        "From 0526 RN · left Sem 2 · tested through 2" was
                        three wrapped lines per row in 520px; it is three
                        columns here, and columns are what make a pool
                        comparable down a page.
     A REVIEW STEP      see below. It is the half of this screen the drawer
                        had nowhere to put.

   ── THIS IS STILL NOT AN "ADD STUDENT" FORM ─────────────────────────────
   It is two different regulatory acts sharing one screen, and the whole design
   turns on keeping them apart:

     ORIGINAL INTAKE    joins the census headcount, so joins the DENOMINATOR
                        of this cohort's completion rate
     REINSTATED JOINER  entered mid-programme and is EXCLUDED from that
                        denominator forever — they count toward the cohort
                        they originally started in

   The proof this matters is in the client's own workbook: `Semester 3 - PN A
   p.m. (0824)` shows fourteen students graduating and states the rate as
   11/12, because two of them had joined by reinstatement. Pick the wrong door
   here and that fraction is wrong in an ACEN submission years later, with
   nothing on screen to show where it went wrong.

   So the door is chosen FIRST and IN WORDS — two panels, each stating its own
   consequence and each naming the pool it draws from, because the pools are
   disjoint and that is what makes the choice real rather than a label. You
   cannot be reinstated into a programme you were never in.

   ── THREE NUMBERED STEPS, AND THE NUMBERS ARE NOT DECORATION ────────────
   The drawer was one continuous scroll, which is fine for a form where every
   field is independent. Here each step CHANGES the one after it: the door
   swaps the pool, and the pool decides what there is to review. Numbering them
   says that out loud, and the badge fills once a step is satisfied, so the one
   thing still owed is visible from the top of the page.

     1  How are they joining     the permanent choice
     2  Choose students          search, multi-select, select-all
     3  Where they enter         ← THE NEW STEP

   Not a wizard. Every step stays open and editable, because changing the door
   after choosing students is a correction someone WILL make, and hiding step 1
   behind a "back" would turn a correction into a chore.

   ── STEP 3 IS THE REAL GAIN, AND Q7 IS WHY ──────────────────────────────
   The drawer had ONE entry-semester control for the whole selection. That was
   a compromise forced by width, and it was wrong: entry semester is a fact
   about a PERSON, not about a batch. Q7 settles it — passing the reinstatement
   exams for earlier semesters COMPLETES them, so a student who tested through
   2 enters at 3 while one who has not tested at all enters where the cohort is
   now. Two students reinstated on the same day routinely differ.

   So every reinstated joiner gets their own control, defaulted from their own
   `testedThrough`, and the row says where that default came from. Choosing a
   semester ahead of their testing is allowed — the Director can decide it —
   but it is called out on the row rather than accepted in silence.

   Original intake has no such step: semester 1 is what "original intake"
   MEANS, so a control there would be a field with one legal value. That door's
   step 3 is a plain review list instead — the last look before a commit.

   ── PAST THE CENSUS DATE IT WARNS, IT DOES NOT BLOCK ────────────────────
   The first instinct was to disable Original intake once the census date has
   passed, since that headcount is frozen and every completion rate divides by
   it. That is wrong for THIS client, and Client Q8 is why: they start fresh
   with nothing historical, so on day one they will create cohorts already
   sitting in semester 3 and populate them long after those census dates. A
   block would make go-live impossible.

   So it warns in plain words and shows the census figure moving in the aside.
   The number stays protected by being VISIBLE rather than by being locked.

   ── NO CONFIRMATION DIALOG ──────────────────────────────────────────────
   That is the decision rather than an omission, and the page makes it easier
   to defend than the drawer did: the impact preview states exactly what will
   change, with numbers, and it is on screen at the moment the button is
   pressed rather than somewhere above it. A second "are you sure?" after a
   visible preview is a double confirm, and double confirms teach people to
   click through both — which is what makes the real one useless later.

   What earns confirm-weight in this module is #12 Advance, which rewrites
   every student record irreversibly, and #13 Graduate, which captures on-time
   vs late in the only place it can ever be captured. Adding students is
   additive and previewed. It is not those.

   The confirmation is the RESULT: the page lands on the Roster with the new
   rows marked New and an Alert naming the door. See CohortDetailPage.
   ========================================================================= */

const DOORS = [
  {
    key: "original",
    label: "Original intake",
    summary: "Part of this cohort from the start.",
    consequence:
      "Counted in the census headcount — the denominator of this cohort's completion rate.",
    census: "increases",
    poolLabel: "students not yet in a cohort",
  },
  {
    key: "reinstated",
    label: "Reinstated joiner",
    summary: "Returning mid-programme from another cohort.",
    consequence:
      "Excluded from this cohort's completion rate, permanently. Counts toward the cohort they originally started in.",
    census: "unchanged",
    poolLabel: "students who have exited one",
  },
];

/* Parsed from the demo string "Jan 8, 2026" against the demo's own today,
   which now comes from `timeline.js` rather than being written a second time
   here — the duplication that file's note has been complaining about since
   #16. `census_date` still does not exist in the PM's schema; it is the oldest
   outstanding item on this module, COHORTS.md §10.1. */
function censusHasPassed(censusDate) {
  const parsed = Date.parse(censusDate);
  return Number.isNaN(parsed) ? false : parsed < Date.parse(TODAY);
}

/* Q7's arithmetic, in one place. Passing the reinstatement exams for semesters
   1–2 COMPLETES them, so testing through 2 lands you at 3. Never past where the
   cohort actually is — you cannot enter a semester it has not reached — and
   where there is no testing record at all, the cohort's current position is the
   only defensible default. */
function defaultEntry(student, cohort) {
  if (student.testedThrough == null) return cohort.semester;
  return Math.min(student.testedThrough + 1, cohort.semester);
}

/* Drawn inline rather than added to the icon family, the same call the detail
   header's overflow dots made: this is a control affordance, not a subject, and
   the family has no cross form. */
function RemoveGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M3 3l6 6M9 3l-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatusChip({ status }) {
  const token = STATUS_TOKENS[status];
  if (!token) return null;
  return (
    <span
      data-status={status}
      className={[
        "inline-flex w-fit shrink-0 items-center rounded-sm border-l-2 py-0.5 pl-1.5 pr-1.5 text-label",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

/* ----------------------------------------------------------------------------
   STEP — a numbered card

   ⚠️ `overflow` is a prop rather than always-on. Step 2 clips its table to the
   card's rounded corners and wants it; step 3 holds a `Select`, whose panel is
   absolutely positioned and would be CUT OFF by an `overflow-hidden` ancestor.
   Same class of bug as #8's grid-header z-index — invisible in a screenshot,
   fatal in use.
   -------------------------------------------------------------------------- */
function Step({ n, title, note, done, aside, overflow = false, children }) {
  return (
    <section
      className={[
        "min-w-0 rounded-lg border border-line bg-surface",
        overflow ? "overflow-hidden" : "",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-start gap-x-3 gap-y-2 border-b border-line-soft px-5 py-3.5">
        <span
          aria-hidden="true"
          className={[
            "mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full text-label font-medium",
            "transition-colors duration-quick ease-out-soft",
            done
              ? "bg-action text-ink-invert"
              : "border border-line-strong bg-surface text-ink-muted",
          ].join(" ")}
        >
          {done ? <CheckIcon size={13} /> : n}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="text-body font-medium text-ink">{title}</h2>
          {note && <p className="mt-0.5 text-data text-ink-muted">{note}</p>}
        </div>

        {aside && <div className="shrink-0">{aside}</div>}
      </div>

      {children}
    </section>
  );
}

/* ----------------------------------------------------------------------------
   DOOR PANEL

   The consequence is INSIDE the option — not a footnote under the pair, not a
   tooltip. The reader has to pass through it to choose.

   Under it, two facts the drawer had no room for, and which turn the pair into
   a genuine comparison: what each door does to the census figure, and how many
   candidates it draws from. Both are visible for BOTH doors at once, which is
   the whole argument for a row rather than a stack.
   -------------------------------------------------------------------------- */
function DoorPanel({ door, checked, poolSize, onChange }) {
  return (
    <label
      className={[
        "flex cursor-pointer flex-col rounded-lg border p-4",
        "transition-[border-color,background-color] duration-quick ease-out-soft",
        checked
          ? "border-action bg-action-wash"
          : "border-line bg-surface hover:border-line-strong",
      ].join(" ")}
    >
      <span className="flex gap-3">
        <input
          type="radio"
          name="membership-door"
          value={door.key}
          checked={checked}
          onChange={() => onChange(door.key)}
          className="mt-0.5 size-4 shrink-0 accent-azure-600"
        />
        <span className="min-w-0">
          <span className="block text-body font-medium text-ink">
            {door.label}
          </span>
          <span className="mt-0.5 block text-sm text-ink-2">{door.summary}</span>
          <span
            className={[
              "mt-2 block text-data",
              checked ? "text-action" : "text-ink-muted",
            ].join(" ")}
          >
            {door.consequence}
          </span>
        </span>
      </span>

      <span
        className={[
          "mt-3.5 flex flex-col gap-1 border-t pt-3 text-data",
          checked ? "border-action-edge" : "border-line-soft",
        ].join(" ")}
      >
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-ink-muted">Census headcount</span>
          <span
            className={
              door.census === "increases"
                ? "font-medium text-ink"
                : "text-ink-2"
            }
          >
            {door.census}
          </span>
        </span>
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-ink-muted">Chooses from</span>
          <span className="text-ink-2">
            <span className="font-mono font-medium text-ink">{poolSize}</span>{" "}
            {door.poolLabel}
          </span>
        </span>
      </span>
    </label>
  );
}

/* ----------------------------------------------------------------------------
   ADD STUDENTS — the page
   -------------------------------------------------------------------------- */
export default function AddStudentsPage({ cohortId }) {
  const cohort = cohortById(cohortId);
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;

  const [door, setDoor] = useState("original");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState({});
  /* Keyed by student id, and only ever WRITTEN when someone changes a control.
     An unset id falls back to `defaultEntry`, so the defaults stay derived
     rather than copied into state on mount — which means a default corrected
     later in `defaultEntry` applies, instead of a stale copy overriding it. */
  const [entry, setEntry] = useState({});
  const [saving, setSaving] = useState(false);

  /* What earlier visits to this page already added, read once. It is what makes
     the arithmetic below truthful on a SECOND visit: without it the page would
     offer the same students again and preview the headcount from the original
     figure, both of which are wrong the moment you add twice in a session. */
  const alreadyAdded = useMemo(
    () => (cohort ? readAdds(cohort.id) : []),
    [cohort],
  );

  const pool = useMemo(() => {
    const taken = new Set(alreadyAdded.map((s) => s.id));
    const source = door === "original" ? UNASSIGNED_STUDENTS : EXITED_STUDENTS;
    return source.filter((s) => !taken.has(s.id));
  }, [door, alreadyAdded]);

  /* Both pool sizes, always — the door panels show them side by side, and a
     count that only appears for the door already chosen says nothing about the
     one that was not. */
  const poolSizes = useMemo(() => {
    const taken = new Set(alreadyAdded.map((s) => s.id));
    return {
      original: UNASSIGNED_STUDENTS.filter((s) => !taken.has(s.id)).length,
      reinstated: EXITED_STUDENTS.filter((s) => !taken.has(s.id)).length,
    };
  }, [alreadyAdded]);

  const candidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter((s) => `${s.name} ${s.id}`.toLowerCase().includes(q));
  }, [pool, query]);

  if (!cohort || !detail) return <NotFound cohortId={cohortId} />;

  const back = `#/cohorts/${cohort.id}/roster`;

  /* THE COHORT AS IT STANDS, including anything a previous visit added. Every
     figure on this page reads from here, never from the raw record. */
  const addedOriginalBefore = alreadyAdded.filter(
    (s) => s.membership === "original",
  ).length;
  const view = {
    ...cohort,
    students: cohort.students + alreadyAdded.length,
    census: cohort.census + addedOriginalBefore,
  };

  const chosen = Object.keys(picked).filter((id) => picked[id]);
  const chosenStudents = chosen
    .map((id) => pool.find((s) => s.id === id))
    .filter(Boolean);
  const count = chosenStudents.length;

  const entryFor = (student) => entry[student.id] ?? defaultEntry(student, view);

  /* Selection AND per-student entry are cleared when the door changes. The two
     pools are disjoint, so a stale pick from the other list would be invisible
     in the UI and still counted in the preview — the exact shape of bug this
     screen cannot afford. */
  const switchDoor = (key) => {
    setDoor(key);
    setPicked({});
    setEntry({});
    setQuery("");
  };

  const toggle = (id) => setPicked((p) => ({ ...p, [id]: !p[id] }));

  const allShown =
    candidates.length > 0 && candidates.every((s) => picked[s.id]);

  const selectAllShown = () => {
    setPicked((p) => {
      const next = { ...p };
      /* Filtered, not the whole pool. The button sits beside a search box and
         says "Select all 6" — selecting anything the reader cannot see would
         make that number a lie. */
      candidates.forEach((s) => {
        next[s.id] = !allShown;
      });
      return next;
    });
  };

  const pastCensus = censusHasPassed(detail.censusDate);
  const addsToCensus = door === "original";
  const graduated = cohort.status === "graduated";

  const entrySummary = () => {
    if (door === "original") return "Semester 1";
    if (count === 0) return "—";
    const sems = [...new Set(chosenStudents.map(entryFor))].sort((a, b) => a - b);
    return sems.length === 1
      ? `Semester ${sems[0]}`
      : `Semesters ${sems.join(", ")}`;
  };

  function commit() {
    setSaving(true);

    const students = chosenStudents.map((s) => ({
      id: s.id,
      name: s.name,
      membership: door,
      entrySemester: door === "original" ? 1 : entryFor(s),
      status: "active",
      /* Where a reinstated joiner came from is kept on the row, because it is
         the field their completion rate is charged against for the rest of
         time — not a detail of how they were added. */
      note: door === "original" ? null : `from ${s.originalCohort}`,
      justAdded: true,
    }));

    /* A beat of latency on purpose. An instant navigation makes a write feel
       like it did not happen, and every real save will have one — designing as
       though it is free produces a screen that only works offline. */
    window.setTimeout(() => {
      commitAdds(cohort.id, students, door);
      setSaving(false);
      window.location.hash = back;
    }, 420);
  }

  return (
    <>
      <div>
        <Breadcrumbs
          items={[
            { label: "All cohorts", href: "#/cohorts" },
            { label: `${cohort.code} ${cohort.program}`, href: back },
            { label: "Add students" },
          ]}
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">Add students</h1>
        <div className="mt-1.5">
          <CohortIdentity cohort={view} inline />
        </div>

        {/* Only reachable by typing the URL — the detail header hides this
            action on a graduated cohort. Said plainly rather than silently
            rendering a page that would move a permanent denominator. Warned,
            not blocked: Q8 means go-live includes loading finished cohorts. */}
        {graduated && (
          <p className="mt-3 flex max-w-2xl items-start gap-2 rounded-md bg-warn-50 px-2.5 py-1.5 text-data text-warn-600">
            <span className="mt-px shrink-0">⚠</span>
            <span>
              This cohort has graduated. Its census figure is the permanent
              denominator of a completion rate that has already been reported.
            </span>
          </p>
        )}

        {alreadyAdded.length > 0 && (
          <p className="mt-3 max-w-2xl text-data text-ink-muted">
            {alreadyAdded.length} student
            {alreadyAdded.length === 1 ? " has" : "s have"} already been added to
            this cohort in this session. They are not offered again below, and
            the figures on the right already include them.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ── THE WORKING COLUMN ───────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-shell">
          {/* ── STEP 1 ─────────────────────────────────────────────────── */}
          <Step
            n={1}
            title="How are they joining?"
            note="This cannot be changed later without correcting the cohort's reported figures."
            done
          >
            <fieldset className="p-5">
              <legend className="sr-only">Membership</legend>
              {/* SIDE BY SIDE, not stacked. These two are a COMPARISON — the
                  reader weighs one consequence against the other — and a
                  comparison stacked vertically is read as two separate
                  statements, the second arriving after the first has been
                  accepted. Stacking was forced by a 520px sheet. */}
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {DOORS.map((d) => (
                  <DoorPanel
                    key={d.key}
                    door={d}
                    checked={door === d.key}
                    poolSize={poolSizes[d.key]}
                    onChange={switchDoor}
                  />
                ))}
              </div>
            </fieldset>
          </Step>

          {/* ── STEP 2 ─────────────────────────────────────────────────── */}
          <Step
            n={2}
            title="Choose students"
            note={
              door === "original"
                ? "Students not yet in a cohort."
                : "Students who exited a cohort. Where they came from is the cohort their completion will always count toward."
            }
            done={count > 0}
            overflow
            aside={
              <span className="text-data text-ink-muted">
                <span className="font-mono font-medium text-ink">{count}</span>{" "}
                of {pool.length} selected
              </span>
            }
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line-soft bg-surface-sunk px-5 py-3">
              <div className="relative min-w-0 flex-1 sm:max-w-xs">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
                  <SearchIcon size={15} />
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Find a student by name or ID"
                  placeholder="Find by name or ID…"
                  className={[
                    "h-9 w-full rounded-field border border-line bg-surface pl-9 pr-3 text-sm text-ink",
                    "transition-[border-color,box-shadow] duration-quick ease-out-soft",
                    "hover:border-line-strong",
                    "focus:border-focus focus:shadow-focus-ring focus:outline-none",
                  ].join(" ")}
                />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {/* SELECT-ALL EARNS ITS PLACE HERE, and Q8 is the reason. The
                    client starts with nothing historical, so go-live is weeks
                    of loading existing students into cohorts a dozen at a time.
                    Ticking twelve boxes by hand twelve times is the kind of
                    work a screen should absorb. */}
                <button
                  type="button"
                  onClick={selectAllShown}
                  disabled={candidates.length === 0}
                  className={[
                    "rounded-md px-2 py-1 text-label font-medium text-action",
                    "transition-colors duration-quick ease-out-soft hover:bg-action-wash",
                    "disabled:cursor-not-allowed disabled:text-ink-faint disabled:hover:bg-transparent",
                  ].join(" ")}
                >
                  {allShown ? "Clear these" : `Select all ${candidates.length}`}
                </button>

                {count > 0 && (
                  <button
                    type="button"
                    onClick={() => setPicked({})}
                    className={[
                      "rounded-md px-2 py-1 text-label font-medium text-ink-muted",
                      "transition-colors duration-quick ease-out-soft hover:bg-surface-alt hover:text-ink",
                    ].join(" ")}
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {candidates.length === 0 ? (
              <p className="px-5 py-12 text-center text-sm text-ink-muted">
                {query
                  ? "No student matches that."
                  : door === "original"
                    ? "Every student is already in a cohort."
                    : "No student has exited a cohort yet."}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-line bg-surface-sunk">
                      <th scope="col" className="w-11 py-3 pl-5 pr-0">
                        <span className="sr-only">Select</span>
                      </th>
                      <th
                        scope="col"
                        className="whitespace-nowrap py-3 pr-4 text-micro font-medium uppercase text-ink-muted"
                      >
                        Student
                      </th>
                      {door === "original" ? (
                        <th
                          scope="col"
                          className="whitespace-nowrap py-3 pr-5 text-micro font-medium uppercase text-ink-muted"
                        >
                          Entered
                        </th>
                      ) : (
                        <>
                          <th
                            scope="col"
                            className="whitespace-nowrap py-3 pr-4 text-micro font-medium uppercase text-ink-muted"
                          >
                            Came from
                          </th>
                          <th
                            scope="col"
                            className="whitespace-nowrap py-3 pr-4 text-micro font-medium uppercase text-ink-muted"
                          >
                            How they left
                          </th>
                          <th
                            scope="col"
                            className="whitespace-nowrap py-3 pr-5 text-micro font-medium uppercase text-ink-muted"
                          >
                            Testing
                          </th>
                        </>
                      )}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-line-soft">
                    {candidates.map((student) => {
                      const on = !!picked[student.id];
                      return (
                        <tr
                          key={student.id}
                          onClick={() => toggle(student.id)}
                          className={[
                            "cursor-pointer align-top",
                            "transition-colors duration-instant ease-out-soft",
                            on ? "bg-action-wash" : "hover:bg-surface-alt",
                          ].join(" ")}
                        >
                          <td className="py-2.5 pl-5 pr-0">
                            <input
                              type="checkbox"
                              checked={on}
                              onChange={() => toggle(student.id)}
                              /* The row is the click target; without this the
                                 handler above fires too and the tick undoes
                                 itself. */
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Add ${student.name}`}
                              className="size-4 rounded-sm border border-line-strong accent-azure-600"
                            />
                          </td>

                          <td className="py-2.5 pr-4">
                            <span className="block text-sm font-medium text-ink">
                              {student.name}
                            </span>
                            <span className="mt-0.5 block font-mono text-data text-ink-muted">
                              {student.id}
                            </span>
                          </td>

                          {door === "original" ? (
                            <td className="py-2.5 pr-5 text-data text-ink-2">
                              {student.enteredTerm}
                            </td>
                          ) : (
                            <>
                              {/* WHERE THEY CAME FROM IS THE POINT.
                                  `originalCohort` is kept forever: when this
                                  student graduates with THIS cohort, their
                                  completion counts toward the one named here.
                                  Choosing the right person is impossible
                                  without seeing it. */}
                              <td className="py-2.5 pr-4">
                                <span className="block text-data text-ink-2">
                                  {student.originalCohort}
                                </span>
                                <span className="mt-0.5 block text-data text-ink-muted">
                                  left Sem {student.exitedFrom}
                                  {student.exitedOn
                                    ? ` · ${student.exitedOn}`
                                    : ""}
                                </span>
                              </td>

                              <td className="py-2.5 pr-4">
                                <StatusChip status={student.exitStatus} />
                              </td>

                              {/* Q7: passing the reinstatement exam means those
                                  semesters COUNT AS COMPLETED — so this is not
                                  trivia, it is what step 3 defaults from. */}
                              <td className="py-2.5 pr-5 text-data text-ink-muted">
                                {student.testedThrough
                                  ? `Through Sem ${student.testedThrough}`
                                  : "Not yet tested"}
                              </td>
                            </>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Step>

          {/* ── STEP 3 ─────────────────────────────────────────────────────
              Only once something is chosen. An empty third card with a number
              on it is a step the reader keeps checking for work that is not
              there yet. */}
          {count > 0 && (
            <Step
              n={3}
              title={
                door === "original"
                  ? "Review before adding"
                  : "Where each of them enters"
              }
              note={
                door === "original"
                  ? "Original intake starts at semester 1 — that is what the term means. Remove anyone who does not belong."
                  : "Defaulted from each student's own testing. Q7: passing the reinstatement exams for earlier semesters counts them as completed."
              }
              done
            >
              {door === "original" ? (
                <div className="p-5">
                  <ul className="flex flex-wrap gap-2">
                    {chosenStudents.map((s) => (
                      <li key={s.id}>
                        <span className="inline-flex items-center gap-2 rounded-md border border-action-edge bg-action-wash py-1 pl-2.5 pr-1.5">
                          <span className="text-sm text-ink">{s.name}</span>
                          <span className="font-mono text-data text-ink-muted">
                            {s.id}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggle(s.id)}
                            aria-label={`Remove ${s.name}`}
                            className={[
                              "inline-flex size-5 items-center justify-center rounded-sm text-action",
                              "transition-colors duration-quick ease-out-soft hover:bg-action-edge",
                            ].join(" ")}
                          >
                            <RemoveGlyph />
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-data text-ink-muted">
                    {count === 1
                      ? "This student enters at semester 1 and joins the census headcount."
                      : `All ${count} enter at semester 1 and join the census headcount.`}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-line-soft">
                  {chosenStudents.map((s) => {
                    const value = entryFor(s);
                    const reach =
                      s.testedThrough != null ? s.testedThrough + 1 : null;
                    const ahead = reach != null && value > reach;

                    return (
                      <li
                        key={s.id}
                        className="flex flex-wrap items-start gap-x-4 gap-y-3 px-5 py-3.5"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm font-medium text-ink">
                              {s.name}
                            </span>
                            <span className="font-mono text-data text-ink-muted">
                              {s.id}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-data text-ink-muted">
                            from {s.originalCohort} · left Sem {s.exitedFrom} ·{" "}
                            {s.testedThrough
                              ? `tested through Sem ${s.testedThrough}`
                              : "not yet tested"}
                          </span>

                          {/* Allowed, but never silent. Entering ahead of the
                              testing record is the Director's call to make — it
                              is not the screen's call to hide. */}
                          {ahead && (
                            <span className="mt-1 block text-data text-warn-600">
                              Ahead of Sem {reach}, which is as far as their
                              testing reaches.
                            </span>
                          )}
                        </div>

                        <div className="w-48 shrink-0">
                          <label
                            htmlFor={`entry-${s.id}`}
                            className="mb-1 block text-label text-ink-2"
                          >
                            Entry semester
                          </label>
                          {/* The custom Select, not a native one — same call as
                              #11. These options carry a second line, and a
                              native <option> cannot render one. That hint is
                              what stops a student being entered at the wrong
                              semester. */}
                          <Select
                            id={`entry-${s.id}`}
                            value={String(value)}
                            onChange={(v) =>
                              setEntry((e) => ({ ...e, [s.id]: Number(v) }))
                            }
                            options={Array.from(
                              { length: view.of },
                              (_, i) => i + 1,
                            ).map((n) => ({
                              value: String(n),
                              label: `Semester ${n}`,
                              hint:
                                n === reach
                                  ? "their testing reaches here"
                                  : n === view.semester
                                    ? "where this cohort is now"
                                    : undefined,
                            }))}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Step>
          )}
        </div>

        {/* ── THE STICKY ASIDE ───────────────────────────────────────────
            The count, the arithmetic and the commit, all three on screen while
            the steps are worked through. This is the whole reason #14 stopped
            being a drawer: the census figure no longer scrolls away from the
            selection that moves it. */}
        <div className="min-w-0">
          <div className="flex flex-col gap-shell xl:sticky xl:top-shell">
            <section className="overflow-hidden rounded-lg border border-line bg-surface">
              <p className="border-b border-line-soft px-5 py-3 text-micro uppercase text-ink-muted">
                This add
              </p>

              <dl className="divide-y divide-line-soft">
                <div className="flex items-baseline justify-between gap-3 px-5 py-2.5">
                  <dt className="min-w-0 text-sm font-medium text-ink">
                    Selected
                  </dt>
                  <dd className="shrink-0 font-mono text-h3 font-medium text-ink">
                    {count}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 px-5 py-2.5">
                  <dt className="min-w-0 text-sm text-ink-2">Joining as</dt>
                  <dd className="shrink-0 text-body text-ink-2">
                    {door === "original"
                      ? "Original intake"
                      : "Reinstated joiner"}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 px-5 py-2.5">
                  <dt className="min-w-0 text-sm text-ink-2">Entering at</dt>
                  <dd className="shrink-0 text-body text-ink-2">
                    {entrySummary()}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-line bg-surface-sunk px-5 py-3.5">
                {/* RIGHT-ALIGNED, AND THE PRIMARY IS LAST — #12's rule, and it
                    holds for the same reason: dragging the pair right without
                    reordering leaves CANCEL in the rightmost slot, which a
                    reader treats as the end of the sentence. */}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <Button
                    variant="create"
                    icon={null}
                    onClick={() => (window.location.hash = back)}
                  >
                    Cancel
                  </Button>
                  {/* Disabled until something is selected, rather than hidden.
                      A commit control that appears and disappears makes the
                      page feel like it is changing shape while being filled
                      in. */}
                  <Button
                    variant="action"
                    icon={null}
                    disabled={count === 0}
                    loading={saving}
                    loadingLabel="Adding…"
                    onClick={commit}
                  >
                    {count === 0 ? "Add to cohort" : `Add ${count} to cohort`}
                  </Button>
                </div>

                <p className="mt-2.5 text-data text-ink-muted">
                  Additive, not a transition. The two figures below are the
                  whole of what changes.
                </p>
              </div>
            </section>

            {/* ── IMPACT ─────────────────────────────────────────────────
                Two headcounts, shown separately and ALWAYS. The failure this
                screen exists to prevent is the census figure moving while the
                reader was only thinking about the active one, so both are
                stated even when one is unchanged — "16 → 16" is the
                reassurance, and it only means something if the other line can
                differ. */}
            <section className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
              <p className="text-micro uppercase text-action">
                What this will change
              </p>

              <dl className="mt-3 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <dt className="text-sm text-ink-2">Active students</dt>
                  <dd className="font-mono text-sm">
                    <span className="text-ink-muted">{view.students}</span>
                    <span className="mx-1.5 text-ink-faint">&rarr;</span>
                    <span
                      className={
                        count > 0 ? "font-medium text-ink" : "text-ink-muted"
                      }
                    >
                      {view.students + count}
                    </span>
                  </dd>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <dt className="text-sm text-ink-2">
                    Census headcount
                    <span className="ml-1.5 text-data text-ink-muted">
                      the denominator
                    </span>
                  </dt>
                  <dd className="font-mono text-sm">
                    <span className="text-ink-muted">{view.census}</span>
                    <span className="mx-1.5 text-ink-faint">&rarr;</span>
                    <span
                      className={
                        addsToCensus && count > 0
                          ? "font-medium text-ink"
                          : "text-ink-muted"
                      }
                    >
                      {view.census + (addsToCensus ? count : 0)}
                    </span>
                  </dd>
                </div>
              </dl>

              {/* ── THE CENSUS CAUTION ───────────────────────────────────
                  It was a standing info box at the top of the drawer, removed
                  2026-09-07 on Dinesh's question "is this really important?".
                  The answer was that the FACT is and the box was not: it
                  repeated the door panel and this preview, it would have fired
                  on every open during a Q8 go-live, and it warned before
                  anything was selected about a change that was not yet
                  happening.

                  Here it appears only when a frozen regulatory figure actually
                  moves, and it can state BY HOW MUCH. Contextual, numeric, and
                  impossible to have pre-dismissed. */}
              {count === 0 ? (
                <p className="mt-3 border-t border-action-edge pt-2.5 text-data text-ink-muted">
                  Nothing selected yet. Both figures are shown so it is clear
                  which of them a selection moves.
                </p>
              ) : addsToCensus && pastCensus ? (
                <p className="-mx-5 -mb-4 mt-3 flex items-start gap-1.5 rounded-b-lg border-t border-warn-500/25 bg-warn-50 px-5 py-2.5 text-data text-warn-600">
                  <span className="mt-px shrink-0">⚠</span>
                  <span>
                    Census closed on {detail.censusDate}, so this raises a frozen
                    figure by {count}. Correct while loading existing students
                    in — check twice otherwise, because every completion rate
                    for this cohort divides by it.
                  </span>
                </p>
              ) : (
                <p className="mt-3 flex items-start gap-1.5 border-t border-action-edge pt-2.5 text-data text-ink-muted">
                  <span className="mt-0.5 shrink-0 text-action">
                    <CheckIcon size={13} />
                  </span>
                  <span>
                    {addsToCensus
                      ? "Completion rate will be measured against the new census figure."
                      : `Completion rate stays measured against ${view.census}. ${
                          count === 1
                            ? "This student counts"
                            : "These students count"
                        } toward the cohort they originally started in.`}
                  </span>
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

/* ----------------------------------------------------------------------------
   NOT FOUND

   Reachable for real, not defensive boilerplate: this screen has an ID in its
   URL, so a stale bookmark or a link to a cohort someone has since corrected
   lands here.
   -------------------------------------------------------------------------- */
function NotFound({ cohortId }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-line bg-surface px-5 py-16 text-center">
      <p className="text-h3 text-ink">That cohort could not be found</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        Nothing matches <span className="font-mono text-ink-2">{cohortId}</span>.
      </p>
      <Button
        variant="create"
        icon={null}
        className="mt-5"
        onClick={() => (window.location.hash = "#/cohorts")}
      >
        Back to all cohorts
      </Button>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import {
  TrackerIcon,
  ReportsIcon,
  CheckIcon,
  ExpandIcon,
  CollapseIcon,
} from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
import {
  licensureFor,
  nclexCode,
  nclexFor,
  parseNclex,
  saveNclex,
  useLicensure,
} from "../cohorts/licensure";
import TrackerGrid from "./TrackerGrid";
import {
  columnsFor,
  semesterGroups,
  rowsFor,
  rowTone,
  trackerCohorts,
  cohortLabel,
  cohortWhere,
  columnProgress,
  statusCounts,
  cellValue,
  cellInput,
  CELL_INPUT,
  CELL_HINT,
  currentSemester,
} from "./trackerData";

/* ============================================================================
   #8 PROGRESSION TRACKER — the hero screen

   The reason this product exists. Everything else in the app reports on data;
   this is the screen that PRODUCES it, and it is open all day.

   Full explanation of what the menu is for:
   docs/05-pages-explanation/Progression-Tracker/PROGRESSION-TRACKER.md

   ── IT IS A SPREADSHEET, SO IT HOLDS THE VIEWPORT ───────────────────────
   Revised 2026-09-09 on Dinesh's review, and it is the change that matters
   most on this screen.

   Every other page in this app is a document: it grows, and the window scrolls
   past it. That is right for #9's ten rows and wrong here. A cohort of
   forty-two students on a page that scrolls means the person entering grades
   loses the column headings, the cohort selector and the Save button the
   moment they pass row twenty — and has to scroll back up to save. Nobody
   does that forty times a day; they keep Excel open instead.

   So the page is a COLUMN THAT FILLS THE VIEWPORT and exactly one thing in it
   scrolls:

       title + actions        fixed
       cohort strip + save    fixed          ← Save lives here, not at the foot
       THE GRID               scrolls x AND y, headers frozen inside it
       bulk bar              fixed

   `min-h-0` on every flex child in that chain is what makes it work. Without
   it a flex item refuses to shrink below its content, the grid grows to
   forty-two rows, and the page scrolls again — silently, with no error, and
   the layout looking like it was never changed.

   ── FULL VIEW ───────────────────────────────────────────────────────────
   Dinesh, 2026-09-09, and the reasoning is the same one that made the page
   hold the viewport in the first place: this screen replaces a spreadsheet,
   and a spreadsheet is full-screen.

   The rail and the header cost roughly 88px each way. On any other screen that
   is the price of navigation and worth paying. Here it is two course columns
   and two rows of students — on the one screen where columns and rows are the
   entire product.

   ⚠️ THE WAY OUT HAS TO BE ON THE SCREEN. Hiding the navigation is the part
   that can go wrong: a person who cannot see the rail and cannot find the exit
   is stuck, and "press Escape" is not discoverable. So the toggle stays
   exactly where it was pressed, in the same slot, with the label reversed —
   the button does not move, it changes its mind. Escape works as well, for
   anyone whose hands are already on the keyboard, and it is the LAST rung of
   the Escape ladder: cancel an edit first, then leave bulk mode, then leave
   full view. Each press undoes the most recent thing.

   ── THE STRIP AT THE FOOT IS GONE — 2026-09-12 ──────────────────────────
   It went in three steps over four days and the whole path is worth keeping,
   because the middle step was a mistake and the last one was not.

     09-09  the cell key went — I, W, ✓, –, and the pass marks. Stayed gone.
     09-09  the eight status colours went with it. That was WRONG and they
            came back the same day: the dropdown carries the WORDS, the strip
            carried COLOUR → word, and a person scanning thirty-six rows is
            reading colour. Dinesh caught it.
     09-12  Betty, on the prototype: "At the bottom of the progression
            tracking page I would like to remove the options of opted out —
            temporarily, opted out — permanently, and withdrawal in process."
            Three came off. Dinesh then took the rest: nothing at the foot of
            the table, the dropdown alone.

   ⚠️ SO WHY IS THIS NOT THE 09-09 MISTAKE REPEATED? Because in September the
   colour had NO other explanation and the argument was "the dropdown says it"
   — which was false, the dropdown is words on white. The reason now is the
   client asking for her own screen back, and the gap it leaves was checked
   rather than assumed:

     the dropdown   still lists all eight, by name
     Notes column   prints every row's status as a WORD, screen and paper
                    — TrackerGrid.jsx, and it is why the word was put there

   Colour is now a SECOND signal on this screen, never the only one. That was
   already true; removing the strip is what makes it load-bearing.

   🔴 IF A COLOUR EVER BECOMES THE ONLY CARRIER OF A FACT HERE, this decision
   has to be reopened — not the strip restored by reflex, the argument re-run.

   What stayed gone, and why each was safe to lose:

     I · W      the words are in the status filter above — "Incomplete",
                "Withdrew" — and both are universal registrar notation
     ✓          `gradeRecord` NEVER produces one. It is typeable and nothing
                more, so the only reader who needs to know it exists is the
                one entering grades — and the bulk bar already tells them,
                at the moment they are typing: "V for ✓"
     –          sits under a banner that reads "Prereq", which is the
                explanation
     75 / 70    is printed under EVERY column code, fourteen times. The strip
                was a fifteenth

   It was ~40px of the tallest screen in the app, spent restating things the
   screen already said. On paper nothing is lost either: the Notes column
   prints each row's status as a WORD, and the pass marks print in the column
   headers.

   The general rule it followed, and the one that finished the strip off on
   09-12: a legend earns its place when it decodes something that has no other
   explanation on screen. The cell values had one. The colours, once the Notes
   column was carrying the word, had one too.

   ── NO PAGE PADDING ─────────────────────────────────────────────────────
   The shell already pads the app. A second `p-shell` here was 24px of ground
   on all four sides of the widest table in the product, for nothing.

   ── NO ICON TILE ON THE TITLE ───────────────────────────────────────────
   #7 puts a mark in its title row because the Dashboard has nothing to press.
   This screen has two buttons there. A mark AND buttons is two objects
   competing on one line — the same reasoning that kept the mark off #9.

   ── AND BOTH BUTTONS ARE THE LIGHT VARIANT ──────────────────────────────
   Print was `create` (36px) and Bulk entry was `primary` (44px): two buttons
   side by side at different heights, which reads as a mistake before it reads
   as a hierarchy. Both are now `create`. Bulk entry is the more important of
   the two and is distinguished by its ICON rather than by a dark fill — solid
   azure at the top of a screen whose whole colour budget is spent on eight
   status tints would be the loudest thing on the page, sitting directly above
   a grid whose rule is that only exceptions get colour.
   ========================================================================= */

/* TR8's recovery. `sessionStorage` rather than state alone, because the thing
   being protected is thirty-six grades typed at four o'clock on the last day
   of term — a refresh, a crashed tab or a stray back-navigation losing that is
   the failure that sends a secretary back to Excel for good.

   Keyed by cohort: two half-finished cohorts must not overwrite each other. */
const DRAFT_KEY = (id) => `easycohort:tracker:${id}`;

/* 🆕 An NCLEX result waits in the same draft as the grades, under its own
   key — so "3 unsaved", Save and Discard mean exactly what they mean for a
   grade. `@` cannot start a course code, so the two can never collide. */
const NCLEX_KEY = (studentId) => `${studentId}:@nclex`;

const readDraft = (id) => {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY(id)) ?? "{}");
  } catch {
    return {};
  }
};

/* ── TR2 · THE COHORT STRIP ──────────────────────────────────────────────
   "The app equivalent of the workbook's tabs" — because that is literally what
   it replaces: one worksheet per cohort, ten tabs along the bottom of an Excel
   window.

   LEFT holds everything that says WHICH DATA you are looking at — the lens,
   the cohort, and the three counts that describe it. Those belong together and
   they read as one sentence.

   RIGHT holds the one thing you DO to it: save. Nothing else may go there.

   ⚠️ SAVE IS AT THE TOP, AND THAT IS THE POINT. It used to sit in a bar at the
   foot of the card, on the argument that it should be near the hands that made
   the changes. That was wrong, and with the grid now scrolling inside its own
   box it is obviously wrong: the foot of the card is off-screen for most of a
   cohort, so saving meant scrolling to find the button. A control you have to
   go looking for is a control people stop using — and the thing they would
   stop doing here is saving.

   THREE THINGS, AND ONLY TWO OF THEM ARE BUTTONS. The count is plain amber
   text; Discard is a quiet grey chip; Save is green with a tick. They were all
   three pills at first and that was wrong — three lozenges in a row read as
   three things you can press, one of which does nothing.

   All of it appears only when there is something to save, so its arrival is
   already the notification. At 28px it sits under the 44px cohort selector,
   which is the control that actually governs the screen.

   ⚠️ NO PROGRAM / TRACK / SITE FILTERS, and the page list asks for them.
   There are ten cohorts and every option in this list already names all four
   facts. Three selects to narrow a ten-row list is chrome that costs more
   attention than it saves. When the college has sixty cohorts this stops being
   true; the note is here so that day is a decision rather than a rediscovery.

   ⚠️ NO SEMESTER FILTER EITHER, and for a stronger reason: filtering by
   semester would HIDE columns, and "show the program's full width, with the
   current semester emphasised rather than the rest hidden" is a locked
   constraint off the client's own sheet. A control that can only do the
   forbidden thing is not a control worth building. */
function CohortStrip({
  cohorts,
  lens,
  onLens,
  cohortId,
  onCohort,
  rows,
  visible,
  columns,
  statusFilter,
  setStatusFilter,
  onResetCursor,
  dirty,
  saving,
  justSaved,
  onSave,
  onDiscard,
}) {
  const filtered = visible.length !== rows.length;

  return (
    /* ⚠️ `relative z-50` — WITHOUT IT THE COHORT LIST OPENS UNDERNEATH THE
       GRID. The Select's popup is z-40, and so are the grid's frozen header
       cells; with equal z-index the later element in the DOM wins, and the
       grid comes after this strip. So the cohort list rendered behind
       "31 students" and the Student heading.

       The fix belongs on the STRIP, not on the popup. Raising the popup to
       z-50 would fix this one case and leave the next thing added to this
       strip with the same bug; giving the strip its own stacking context
       above the grid fixes it for everything the strip will ever contain. */
    <div className="relative z-50 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-line bg-surface px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        {/* The lens first, because it changes what the selector beside it
            contains — reading left to right is then the order of the two
            decisions.

            `h-11` to match the Select. Two controls on one line at 36px and
            44px is the same mismatch the two header buttons had. */}
        <div
          role="group"
          aria-label="Which cohorts"
          className="inline-flex h-11 items-center rounded-field border border-line p-1"
        >
          {[
            /* 🔴 Read "In flight" until 2026-09-15 — the second miss from the
                pass on Betty's point 1. A segmented control at the top of the
                Tracker, so she would have seen the old word on the screen the
                feedback was written about. */
            ["flight", "In progress"],
            ["graduated", "Graduated"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onLens(key)}
              aria-pressed={lens === key}
              className={[
                "h-full rounded-md px-3 text-label font-medium transition-colors duration-instant ease-out-soft",
                lens === key
                  ? "bg-action text-ink-invert"
                  : "text-ink-muted hover:bg-surface-sunk hover:text-ink",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="w-[290px]">
          <Select
            id="tracker-cohort"
            value={cohortId}
            onChange={onCohort}
            showHint
            options={cohorts.map((c) => ({
              value: c.id,
              label: cohortLabel(c),
              hint: c.editable
                ? currentSemester(c) == null
                  ? `${cohortWhere(c)} · on the bridge`
                  : currentSemester(c) === c.semester
                    ? `${cohortWhere(c)} · semester ${c.semester} of ${c.of}`
                    : `${cohortWhere(c)} · semester ${currentSemester(c)}`
                : `${cohortWhere(c)} · graduated ${c.when}`,
            }))}
          />
        </div>

        {/* ── THE STATUS FILTER ────────────────────────────────────────
            Third control, same shape as the second, because it is the same
            kind of decision: which cohort, then which of its students.

            ⚠️ ALL EIGHT, ALWAYS. The first build offered only the statuses
            present in the cohort. Dinesh's correction: these eight are the
            client's own vocabulary off their COLOR CODES worksheet, and a
            list whose contents change from cohort to cohort cannot be learned.
            The zeros are information — "Withdrew · none" answers a question,
            while a missing row leaves a reader wondering whether the status
            does not apply, nobody has it, or the control is broken.

            A COUNT AGAINST EVERY ONE, so the choice is informed before it is
            made: a director can read the whole shape of a cohort out of this
            list without opening it on the grid. */}
        <div className="w-[248px]">
          <Select
            id="tracker-status"
            value={statusFilter ?? "all"}
            onChange={(key) => {
              setStatusFilter(key === "all" ? null : key);
              /* The cursor is a position in the table on screen, and the table
                 is about to be a different length. Leaving it would put the
                 cursor on row 30 of a three-row view. */
              onResetCursor();
            }}
            showHint
            options={[
              {
                value: "all",
                label: "Everyone",
                hint: `${rows.length} students`,
              },
              ...statusCounts(rows).map(({ key, count }) => ({
                value: key,
                label: STATUS_TOKENS[key].label,
                hint: count === 0 ? "none" : `${count} student${count === 1 ? "" : "s"}`,
              })),
            ]}
          />
        </div>

        {/* The counts sit WITH the selector, not opposite it. They describe the
            thing that was just chosen, so putting them at the far end of the
            strip made a reader's eye cross the whole card to finish one
            thought — and left the right-hand end holding nothing, on the one
            screen with a control that needed it.

            "N rows need attention" USED TO BE HERE and has gone: it is now the
            filter row below, where it is a thing you can act on rather than a
            number you then go hunting for. */}
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-data text-ink-muted">
          <span>
            {filtered ? (
              /* Filtering hides students, and a hidden student on a
                 regulatory grid must never be silent. The fraction says so
                 wherever the reader's eye lands. */
              <>
                <span className="font-mono font-medium text-ink-2">
                  {visible.length}
                </span>{" "}
                of{" "}
                <span className="font-mono font-medium text-ink-2">
                  {rows.length}
                </span>{" "}
                students
              </>
            ) : (
              <>
                <span className="font-mono font-medium text-ink-2">
                  {rows.length}
                </span>{" "}
                students
              </>
            )}
          </span>
          <span>
            <span className="font-mono font-medium text-ink-2">
              {columns.length}
            </span>{" "}
            courses
          </span>
        </p>
      </div>

      {/* ── TR8 · SAVE, AT THE TOP ───────────────────────────────────────
          Absent until there is something to save, so the strip is quiet in the
          ordinary case and the appearance of these three IS the notification.
          The count is the message — "3 unsaved" — and every one of the three
          is marked in its own cell down in the grid. */}
      {(dirty > 0 || justSaved) && (
        <div className="flex items-center gap-2">
          {dirty > 0 ? (
            <>
              {/* THE STATE IS TEXT, THE ACTIONS ARE BUTTONS, and the
                  difference is now visible at a glance. As a pill it looked
                  like a third thing you could press — three lozenges in a row,
                  one of them inert. Colour alone carries it: warn amber says
                  "outstanding" without borrowing a button's shape. */}
              <span className="text-data font-medium text-warn-600">
                <span className="font-mono font-semibold">{dirty}</span> unsaved
              </span>

              {/* The pointer cursor comes from the base rule in index.css,
                  not from a class here. Tailwind v4 dropped v3's preflight
                  default and every button in the app lost it at once; a
                  per-button fix would have left ninety-eight others wrong. */}
              {/* DISCARD RECEDES. It is the destructive one, and the
                  temptation is to mark it red — wrong: red would make the
                  dangerous option the eye-catching one. Quiet grey, and the
                  only thing that draws a click is Save. */}
              <button
                type="button"
                onClick={onDiscard}
                disabled={saving}
                className="inline-flex h-7 items-center rounded-sm border border-line bg-surface-alt px-3 text-label font-medium text-ink-muted transition-colors duration-instant ease-out-soft hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action disabled:cursor-not-allowed disabled:opacity-50"
              >
                Discard
              </button>

              {/* SAVE IS GREEN, and it is the one place on this screen that
                  colour is spent on an ACTION rather than on a student's
                  status. That is affordable because it appears only when there
                  is something to save — it is never sitting there competing
                  with a red row for attention.

                  The tick is on the button, not only in the confirmation
                  after it: at 12px the word "Save" and the word "Saving" are
                  nearly the same shape, and the glyph is what makes the
                  button findable in peripheral vision while your eyes are on
                  the grid. */}
              <button
                type="button"
                onClick={onSave}
                disabled={saving}
                className="inline-flex h-7 items-center gap-1.5 rounded-sm border border-step-done-edge/40 bg-step-done-fill px-3 text-label font-semibold text-step-done-text transition-colors duration-instant ease-out-soft hover:border-step-done-edge hover:brightness-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-step-done-edge disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CheckIcon size={13} />
                {saving ? "Saving…" : "Save changes"}
              </button>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-data font-medium text-step-done-text">
              <CheckIcon size={13} />
              {justSaved} saved
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackerPage({ full = false, cohortParam = null }) {
  const cohorts = useMemo(() => trackerCohorts(), []);
  /* 🆕 `#/tracker?cohort=0525-rn-trad` opens on that cohort — the cohort
     card's "Enter results" link lands on the graduated grid, not on the
     first running cohort with the NCLEX column nowhere in sight. */
  const asked = cohorts.find((c) => c.id === cohortParam);
  const [lens, setLens] = useState(asked && !asked.editable ? "graduated" : "flight");

  const inLens = useMemo(
    () => cohorts.filter((c) => (lens === "flight" ? c.editable : !c.editable)),
    [cohorts, lens],
  );

  const [cohortId, setCohortId] = useState(
    () => asked?.id ?? cohorts.find((c) => c.editable)?.id,
  );
  /* Subscribed so a saved result redraws the cells and the readout. */
  useLicensure();
  const cohort = cohorts.find((c) => c.id === cohortId) ?? inLens[0] ?? cohorts[0];

  /* Switching lens must land on a cohort that lens contains, or the grid shows
     a graduated cohort under an "In flight" control. */
  useEffect(() => {
    if (cohort && !inLens.some((c) => c.id === cohort.id) && inLens[0])
      setCohortId(inLens[0].id);
  }, [inLens, cohort]);

  /* Keyed on the cohort, not on `program` — a Mobility cohort carries
     `program: "RN"` and runs the transition curriculum. See
     `curriculumProgram` in trackerData.js. */
  const columns = useMemo(() => columnsFor(cohort), [cohort]);
  const groups = useMemo(() => semesterGroups(cohort), [cohort]);
  const rows = useMemo(() => rowsFor(cohort), [cohort]);

  const [edits, setEdits] = useState({});
  const [focus, setFocus] = useState(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [bulkColumn, setBulkColumn] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(null);

  /* Restore, then persist. The restore runs when the cohort changes rather
     than only on mount, because switching cohorts and switching back is the
     ordinary way a secretary handles "the other cohort's grades just came in". */
  useEffect(() => {
    if (!cohort) return;
    setEdits(readDraft(cohort.id));
    setFocus(null);
    setEditing(false);
    setBulkColumn(null);
    /* A filter is about the cohort you were looking at. Carrying "Withdrew"
       into the next one would open it already hiding thirty-nine students,
       with the reason four inches away and easy to miss. */
    setStatusFilter(null);
  }, [cohort?.id]);

  useEffect(() => {
    if (!cohort) return;
    try {
      if (Object.keys(edits).length === 0)
        sessionStorage.removeItem(DRAFT_KEY(cohort.id));
      else sessionStorage.setItem(DRAFT_KEY(cohort.id), JSON.stringify(edits));
    } catch {
      /* Private-mode browsers throw on write. Losing the safety net is not a
         reason to lose the screen, so the grid carries on in memory. */
    }
  }, [edits, cohort?.id]);

  /* WHAT THE GRID DRAWS. `rows` stays the whole cohort — every count, and the
     bulk-entry denominator, is a fact about the COHORT and must not change
     because someone narrowed their view. */
  const visible = useMemo(
    () =>
      statusFilter
        ? rows.filter(({ student }) => rowTone(student) === statusFilter)
        : rows,
    [rows, statusFilter],
  );

  const dirty = Object.keys(edits).length;

  /* ESCAPE LEAVES FULL VIEW — but only once there is nothing nearer to
     cancel. The grid's own handler takes Escape first while an edit is open or
     a column is being worked; this one is the last rung, and it is on the
     window so it fires even when focus has left the grid.

     Guarded on `full` so the listener does not exist on the ordinary page,
     where Escape belongs to whatever dialog might be open. */
  useEffect(() => {
    if (!full) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape" || editing || bulkColumn) return;
      window.location.hash = "#/tracker";
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full, editing, bulkColumn]);

  /* The browser's own guard. It is the only thing that survives a closed tab,
     and TR8 asks for exactly this. */
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (!cohort) return null;

  /* Indexed into `visible`, not `rows` — the cursor is a position in the
     table on screen. Filtering therefore invalidates it, which is why the
     filter clears the focus rather than leaving it pointing at row 30 of a
     three-row view. */
  const keyOf = (r, c) => `${visible[r].student.id}:${columns[c].code}`;
  const editable = cohort.editable;

  /* ── THE CURSOR ────────────────────────────────────────────────────────
     One function moves it, and bulk mode is a constraint on that function
     rather than a second implementation. Horizontal movement is simply not
     available while a column is being worked — which is the whole point of the
     mode: you cannot wander out of the column you are entering. */
  const move = (dr, dc) => {
    if (!focus) return;
    const r = Math.min(visible.length - 1, Math.max(0, focus.r + dr));
    const c = bulkColumn
      ? focus.c
      : Math.min(columns.length - 1, Math.max(0, focus.c + dc));
    setFocus({ r, c });
    setEditing(false);
    setDraft("");
  };

  const commit = () => {
    if (!focus || !editable) return;
    const key = keyOf(focus.r, focus.c);
    setEdits((prev) => {
      const next = { ...prev };
      /* An empty draft REMOVES the edit rather than storing "". Typing a grade
         and deleting it should leave the cell exactly as it was found, not
         leave a blank pending change to save. */
      if (draft === "") delete next[key];
      else next[key] = draft;
      return next;
    });
    setEditing(false);
    setDraft("");
  };

  const startEditing = (seed) => {
    if (!editable) return;
    setDraft(seed ?? "");
    setEditing(true);
  };

  const clearCell = () => {
    if (!focus || !editable) return;
    const key = keyOf(focus.r, focus.c);
    setEdits((prev) => ({ ...prev, [key]: "" }));
  };

  function onKeyDown(e) {
    /* The NCLEX select owns its own keys — arrows choose an option there.
       Without this the grid's cursor would take them. */
    if (e.target.tagName === "SELECT") return;
    if (!focus) return;

    if (editing) {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
        /* DOWN, always. In bulk mode that is the feature; outside it, it is
           still what a person entering a column expects, and Tab is there for
           anyone working across a row instead. */
        setFocus((f) => ({ ...f, r: Math.min(visible.length - 1, f.r + 1) }));
      } else if (e.key === "Escape") {
        e.preventDefault();
        setEditing(false);
        setDraft("");
      } else if (e.key === "Tab") {
        e.preventDefault();
        commit();
        move(0, e.shiftKey ? -1 : 1);
      }
      return;
    }

    const moves = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    if (moves[e.key]) {
      e.preventDefault();
      move(...moves[e.key]);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      move(0, e.shiftKey ? -1 : 1);
      return;
    }
    if (e.key === "Enter" || e.key === "F2") {
      e.preventDefault();
      startEditing(
        cellValue(
          visible[focus.r].byCode[columns[focus.c].code],
          edits[keyOf(focus.r, focus.c)],
        ),
      );
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      clearCell();
      return;
    }
    if (e.key === "Escape" && bulkColumn) {
      e.preventDefault();
      setBulkColumn(null);
      return;
    }
    /* TYPE-TO-EDIT. The single most valuable keystroke on the screen: a
       secretary working down a column presses `B`, not `Enter` then `B`. One
       key per student instead of two is eighteen fewer keystrokes per cohort
       per column, and it is what makes the grid feel like the spreadsheet it
       is replacing rather than a form. */
    const mapped = CELL_INPUT[e.key.toUpperCase()];
    /* "E" is NUR 209's alone — exempt from the bridge (Betty, design review
       Q1). In any other column it is not a value, so it does nothing. */
    if (mapped === "E" && !columns[focus.c]?.bridge) return;
    if (mapped && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      startEditing(mapped);
    }
  }

  const onDraft = (raw) => {
    const typed = cellInput(raw);
    const mapped = typed === "E" && !columns[focus?.c]?.bridge ? null : typed;
    /* A key that is not a cell value is IGNORED rather than shown and then
       rejected on commit. Typing "Q" into a grade cell should do nothing at
       all — a character that appears and then vanishes reads as a bug. */
    if (mapped !== null) setDraft(mapped);
  };

  const focusCell = (r, c) => {
    setFocus({ r, c });
    setEditing(false);
    setDraft("");
  };

  /* Bulk mode starts on the column the cursor is in, or — with no cursor — on
     the first course of the semester now running, which is the column a person
     pressing this button at term end almost always means. Never a prerequisite
     column: those were met before the student arrived, so there is no
     cohort-wide pass to make down one. */
  const beginBulk = () => {
    const at =
      focus?.c ??
      Math.max(
        0,
        columns.findIndex(
          (col) => !col.prereq && col.semester === cohort.semester,
        ),
      );
    /* AND IT CLEARS THE FILTER. "Work down a whole column entering an entire
       cohort's outcomes in one pass" is the feature's own description; doing
       it inside a three-row filter would enter three grades and report
       thirty-two left, which is true and useless. */
    setStatusFilter(null);
    setBulkColumn(columns[at].code);
    /* Setting `focus` is all it takes — TrackerGrid's effect moves the
       browser's focus to that cell, so the person can start typing without
       touching the mouse again. That is the difference between a mode and a
       button that only changes some colours. */
    setFocus({ r: 0, c: at });
    setEditing(false);
  };

  const bulkAt = bulkColumn ? columns.findIndex((c) => c.code === bulkColumn) : -1;
  const progress = bulkColumn ? columnProgress(rows, bulkColumn, edits) : null;

  /* ── 🆕 NCLEX ON A GRADUATED COHORT ────────────────────────────────────
     The grades stay a record; this is the one column that takes an entry.
     A choice that puts the cell back to what is stored drops the edit, so
     "unsaved" never counts a change that is not one. */
  const nclex = editable
    ? null
    : {
        valueFor: (id) => edits[NCLEX_KEY(id)] ?? nclexCode(nclexFor(id)),
        editedFor: (id) => edits[NCLEX_KEY(id)] !== undefined,
        onChange: (id, code) =>
          setEdits((prev) => {
            const next = { ...prev };
            if (code === nclexCode(nclexFor(id))) delete next[NCLEX_KEY(id)];
            else next[NCLEX_KEY(id)] = code;
            return next;
          }),
      };

  /* The cohort's figure, read from the same results as the column under it
     — so the two can be checked against each other on one screen. */
  const licensure = editable ? null : licensureFor(cohort.id, rows.length);

  const save = () => {
    setSaving(true);
    /* NCLEX results go to `licensure.js`, where the cohort card, the
       Dashboard and the outcomes report read them. */
    const results = Object.entries(edits)
      .filter(([key]) => key.endsWith(":@nclex"))
      .map(([key, code]) => ({
        studentId: key.slice(0, -":@nclex".length),
        cohortId: cohort.id,
        result: parseNclex(code),
      }));
    window.setTimeout(() => {
      if (results.length > 0) saveNclex(results);
      setEdits({});
      setSaving(false);
      setJustSaved(dirty);
      window.setTimeout(() => setJustSaved(null), 2600);
    }, 550);
  };

  return (
    /* THE VIEWPORT COLUMN. `min-h-0` + `flex-1` all the way down is what makes
       the grid the only scrolling thing; drop it from any link in the chain and
       the page silently goes back to scrolling as a whole. No `p-shell` — the
       shell already pads the app, and a second one wrapped the widest table in
       the product in 24px of ground for nothing. */
    <div className="flex min-h-0 flex-1 flex-col gap-shell">
      {/* ── HEADER — no surface, and no icon tile ────────────────────────
          #7 puts a mark in this position because the Dashboard has nothing to
          press. This screen has two buttons here, and a mark alongside them is
          two objects competing on one line. */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 text-ink">Progression Tracker</h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
            <span className="font-medium text-ink-2">{cohortLabel(cohort)}</span>
            <span aria-hidden="true">·</span>
            <span>{cohortWhere(cohort)}</span>
            <span aria-hidden="true">·</span>
            {/* A graduated cohort is not IN a semester — "Semester 3 of 3"
                read as a class still sitting its last term (Dinesh,
                2026-09-28, the same review that took "· now" off its grid). */}
            {/* The college's numbering — "On the bridge" for a Mobility/
                Transition cohort sitting NUR 209, where "Semester 1 of 3"
                named a position no heading on the grid uses. */}
            {editable ? (
              currentSemester(cohort) == null ? (
                <span>On the bridge &middot; NUR 209</span>
              ) : currentSemester(cohort) !== cohort.semester ? (
                <span>
                  Semester <span className="font-mono text-ink-2">{currentSemester(cohort)}</span>
                </span>
              ) : (
                <span>
                  Semester{" "}
                  <span className="font-mono text-ink-2">{cohort.semester}</span> of{" "}
                  <span className="font-mono">{cohort.of}</span>
                </span>
              )
            ) : (
              <span>
                All <span className="font-mono text-ink-2">{cohort.of}</span> semesters complete
              </span>
            )}
            {/* 🔴 Was "a record, not a worksheet" — true of the grades, and
                no longer of the cohort: the NCLEX column takes entries. */}
            {!editable && (
              <span className="rounded-sm bg-surface-alt px-2 py-0.5 text-label font-medium text-ink-muted">
                Graduated &mdash; grades are a record, NCLEX results can be added
              </span>
            )}
            {/* Said once, quietly, and only while the navigation is hidden.
                It is the keyboard route out — the button above is the visible
                one — and a reader who never needs it can ignore a single
                muted phrase. */}
            {full && (
              <span className="text-data text-ink-faint">
                Esc to close
              </span>
            )}
          </p>
        </div>

        {/* Both `create`: same 36px height, same light ground. Bulk entry is
            the more important of the two and says so with its icon, not with a
            dark fill that would be the loudest thing above a grid whose rule
            is that only exceptions get colour. */}
        <div className="no-print flex flex-wrap items-center gap-2">
          {/* FIRST, and it stays first in both states. The button does not
              move when the view changes — it changes its label and its glyph,
              so the exit is exactly where the entrance was. A control that
              relocates after you press it is how a person gets lost on a
              screen with no navigation. */}
          {/* THREE PEERS, THREE GROUNDS. They were all `create` and all wore
              the same azure wash — a row of three identical buttons tells a
              reader nothing about which is which, so every press starts by
              reading a label. Not a hierarchy: the accent goes to the one that
              does the WORK, and the other two separate by ground rather than
              by weight.

                outline   Full view — chrome, the quietest thing here
                quiet     Print — an artifact, ordinary
                create    Bulk entry — the reason the screen exists */}
          <Button
            variant="outline"
            icon={full ? CollapseIcon : ExpandIcon}
            onClick={() => {
              window.location.hash = full
                ? `#/tracker?cohort=${cohort.id}`
                : `#/tracker?view=full&cohort=${cohort.id}`;
            }}
          >
            {full ? "Close view" : "Full view"}
          </Button>
          <Button
            variant="quiet"
            icon={ReportsIcon}
            onClick={() => window.print()}
          >
            Print
          </Button>
          {editable && (
            <Button
              variant="create"
              icon={TrackerIcon}
              onClick={beginBulk}
              disabled={Boolean(bulkColumn)}
            >
              Bulk entry
            </Button>
          )}
        </div>
      </div>

      {/* THE CARD, and it is the flex box that gives the grid its height. */}
      <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-line bg-surface">
        <div className="no-print">
          <CohortStrip
            cohorts={inLens}
            lens={lens}
            onLens={setLens}
            cohortId={cohort.id}
            onCohort={setCohortId}
            rows={rows}
            visible={visible}
            columns={columns}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            onResetCursor={() => {
              setFocus(null);
              setEditing(false);
            }}
            dirty={dirty}
            saving={saving}
            justSaved={justSaved}
            onSave={save}
            onDiscard={() => setEdits({})}
          />
        </div>

        {/* ── 🆕 THE COHORT'S NCLEX FIGURE, OVER THE COLUMN IT COMES FROM ─
            One line, on a graduated cohort only: the first-time pass rate
            counted from the column, and what is still missing. The same
            numbers the cohort's Overview card prints. */}
        {licensure && (
          <div className="no-print flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-line-soft bg-surface-sunk px-4 py-2.5 text-sm">
            <span className="text-micro font-medium uppercase text-action">NCLEX</span>
            {licensure.entered ? (
              <>
                <span className="text-ink-2">
                  First-time pass{" "}
                  <span className="font-mono font-semibold text-ink">{licensure.rate}%</span>
                  <span className="text-ink-muted">
                    {" "}· <span className="font-mono">{licensure.passedFirst}</span> of{" "}
                    <span className="font-mono">{licensure.sat}</span> with a result
                  </span>
                </span>
                {licensure.notSat > 0 && (
                  <span className="text-ink-muted">
                    <span className="font-mono">{licensure.notSat}</span> no result yet
                  </span>
                )}
              </>
            ) : (
              <span className="text-ink-muted">
                No results yet. Choose each graduate&rsquo;s result in the NCLEX
                column, then save.
              </span>
            )}
            <span className="ml-auto text-data text-ink-faint">
              P or F, and which attempt — for example P – 1st
            </span>
          </div>
        )}

        <TrackerGrid
          nclex={nclex}
          cohort={cohort}
          columns={columns}
          groups={groups}
          rows={visible}
          edits={edits}
          focus={focus}
          editing={editing}
          draft={draft}
          bulkColumn={bulkColumn}
          emptyStatus={visible.length === 0 ? STATUS_TOKENS[statusFilter]?.label : null}
          onClearStatus={() => {
            setStatusFilter(null);
            setFocus(null);
          }}
          onFocus={focusCell}
          onDraft={onDraft}
          onKeyDown={onKeyDown}
        />

        {/* ── TR4 · THE BULK BAR ───────────────────────────────────────────
            "Work down a whole column entering an entire cohort's outcomes in
            one pass, without leaving the grid. This is the single most
            important interaction in the product."

            It stays at the FOOT, unlike Save, and the difference is real: this
            is not an action, it is a readout of the mode you are already in.
            You glance at it between keystrokes, and between keystrokes your
            eye is at the row you are typing into — which is near the bottom of
            the grid more often than the top.

            It carries HOW MANY ARE LEFT, not a percentage. "24 left" is a
            number you can finish; "33%" is a number you have to translate. The
            denominator excludes students who have left, so the column can
            actually reach zero. */}
        {bulkColumn && (
          <div className="no-print flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t-2 border-action bg-action-wash px-4 py-2.5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-micro font-medium uppercase text-action">
                Bulk entry
              </span>
              <span className="font-mono text-body font-semibold text-ink">
                {columns[bulkAt]?.code}
              </span>
              <span className="text-data text-ink-2">{columns[bulkAt]?.name}</span>
              <span className="text-data text-ink-muted">{CELL_HINT}</span>
            </p>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {progress.left > 0 ? (
                <span className="text-sm text-ink-2">
                  <span className="font-mono font-semibold text-ink">
                    {progress.left}
                  </span>{" "}
                  left of <span className="font-mono">{progress.expected}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-step-done-text">
                  <CheckIcon size={15} />
                  Column complete
                </span>
              )}

              <Button
                variant="create"
                icon={null}
                onClick={() => {
                  setBulkColumn(null);
                  setEditing(false);
                }}
              >
                Done
              </Button>
              {bulkAt < columns.length - 1 && (
                <Button
                  variant="action"
                  icon={null}
                  onClick={() => {
                    setBulkColumn(columns[bulkAt + 1].code);
                    setFocus({ r: 0, c: bulkAt + 1 });
                    setEditing(false);
                  }}
                >
                  Next course
                </Button>
              )}
            </p>
          </div>
        )}

      </section>
    </div>
  );
}

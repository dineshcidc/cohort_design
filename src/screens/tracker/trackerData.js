import { ALL_COHORTS } from "../cohorts/demoData";
import { ALL_STUDENTS } from "../students/demoData";
import { sortKey } from "../../components/cohort/StudentIdentity";
import {
  COURSES,
  TRANSITION_PREREQ,
  TRANSITION_BRIDGE,
  firstSemester,
  semestersFor,
  gradeRecord,
  isNursing,
  PASS_MARK,
  curriculumOf,
} from "../students/courses";

/* ============================================================================
   THE TRACKER'S DATA — the client's workbook, as a table

   #8 replaces one Excel file: "Semesterly Progression Tracking", one worksheet
   per cohort. This module turns a cohort into that worksheet — students down,
   courses across — and nothing here invents a fact. Every column comes from
   `courses.js` (their curriculum, transcribed) and every cell from
   `gradeRecord()`, which #16 already draws for one student at a time.

   ── THE ONE THING #8 IS THAT #16 IS NOT ─────────────────────────────────
   #16 shows one student's fourteen courses as a LIST, grouped by semester,
   because a single row of fourteen cells would be unreadable and would lose
   the grouping. #8 is the same data for thirty-six students, and there the
   grid is the only shape that works: the question is not "how is Bennett
   doing" but "who has not got a grade in NUR 211 yet", and that question is
   answered by reading DOWN a column.

   So this file's job is to produce COLUMNS, which #16 never needed.

   ── FOURTEEN COLUMNS, NOT FORTY ─────────────────────────────────────────
   The page list assumed "40+ course columns" and designed around the problem
   that creates. The client's own document, read on 2026-09-08, says otherwise:

       RN / ADN    14 columns over 5 semesters
       PN          10 columns over 3
       Transition  11 columns over 3, plus prerequisites

   Fifteen distinct courses exist in the whole college. Fourteen columns is a
   table; forty is a different product. That correction is why the identity
   block can afford three frozen columns and why Notes can be pinned right —
   neither would fit if the scroll channel had to carry forty.

   ── WHAT A CELL CAN HOLD ────────────────────────────────────────────────
   Client Q1 (the letter grade), Q14/Q18 (the `I`), Q20 (the `W`):

       A B C D F   a letter grade
       I           Incomplete, with a ~30-day deadline
       W           withdrew from the course, stayed in the program
       ✓           a requirement met with no grade (TR3's "non-grade value")

   ⚠️ AND NOT A DOSAGE FIGURE. Client Q19 = B, 2026-09-09: "the course grade on
   its own is enough. If they fail dosage they fail the course, and that is
   what gets recorded." A slot beside the grade was being held open in case the
   answer was A. It is not needed, and the cell is simpler for it.
   ========================================================================= */

/* WHAT A CELL ACCEPTS, AND WHAT EACH KEY PRODUCES — one map, here, because
   three things need it and any two of them drifting apart is a value that is
   typeable and unexplained, or explained and untypeable:

     TR3  the inline editor validates against it
     TR4  the bulk bar prints the hint from it
     TR6  the Notes column names the status behind every tinted row

   `V` maps to `✓` because the client's "requirement met" value is not on a
   keyboard and TR3 asks for it by name. Everything else is the character they
   already write by hand on the sheet this replaces. */
export const CELL_INPUT = {
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
  I: "I",
  W: "W",
  V: "✓",
  /* 🆕 Exempt — NUR 209 only (Betty, design review Q1). TrackerPage refuses
     it in any other column. */
  E: "E",
};

/* The hint, built from the map rather than typed beside it. Change the map and
   the bar that teaches it changes with it. */
export const CELL_HINT = "A–F · I · W · V for ✓ · E exempt (NUR 209) · Backspace clears";

/* Null when the key is not a cell value at all, so a caller can tell "not a
   grade" apart from "cleared" — an empty string is a legitimate value here and
   means the cell was emptied. */
export const cellInput = (raw) =>
  raw === "" ? "" : (CELL_INPUT[String(raw).toUpperCase()] ?? null);

/* ── WHICH CURRICULUM A COHORT IS ON ─────────────────────────────────────
   ⚠️ NOT `cohort.program`, and this cost a defect to find. The demo data
   describes the same program two different ways:

       0527 Transition      program "Transition", track null,     3 semesters
       0525 RN Mobility     program "RN",         track Mobility, 3 semesters

   Both are the transition route — Client Q12 and Q17 — and both run the same
   five courses. Reading `program` alone gave the Mobility cohort the full RN
   curriculum: FOURTEEN columns across FIVE semesters, for a cohort whose own
   record says 3 of 3. The grid would have offered a Mobility student nine
   courses they are explicitly not required to take.

   #16 has the same blind spot and cannot show it, because one student's list
   never states how long their program is. Putting the curriculum and the
   cohort side by side is what made it visible — which is the argument for
   building the grid rather than describing it. */
export const curriculumProgram = (cohort) =>
  cohort ? curriculumOf(cohort.program, cohort.track) : undefined;

/* ── THE COLUMNS ─────────────────────────────────────────────────────────
   Flat, in curriculum order, each carrying the semester it belongs to. Flat
   rather than nested because the grid renders one `<td>` per column and the
   semester banner is a SECOND header row spanning them — nesting the data
   would force every consumer to flatten it again.

   `first`/`last` mark where a semester block starts and ends, which is what
   lets the divider between semesters be drawn once instead of on every cell.

   ── SEMESTER 0 IS THE TRANSITION PREREQUISITE BLOCK ─────────────────────
   A Mobility cohort's grid is ELEVEN columns, not five: six academic
   prerequisites the student brings with them, then the three transition
   semesters. Their own document puts those six OUTSIDE the semesters — they
   are entry requirements, not coursework — so they are semester 0 with their
   own banner rather than folded into semester 1.

   They have to be COLUMNS and not a footnote. A prerequisite that is not on
   the grid is a requirement nobody can see was met, and #16 already lists them
   for a single student: the grid saying less than the profile would be the
   wrong way round. */
export function columnsFor(cohort) {
  const program = curriculumProgram(cohort);
  const semesters = semestersFor(program);
  if (!semesters) return [];

  /* ── 🆕 TWO PREFIX BLOCKS FOR TRANSITION, NOT ONE — 2026-09-15 ─────────
     Betty answered the NUR 209 question: "This course does not count in with
     the five semesters… it's really a pre-mobility or bridge course." It used
     to be this grid's first NUMBERED semester; now it sits in front of the
     numbering with the prerequisites, and the numbered columns that follow
     carry ADN's own four and five.

     ⚠️ THE TWO PREFIXES ARE NOT THE SAME THING and the grid says so —
     `prereq` marks courses brought in from elsewhere, `bridge` marks the one
     this college teaches before the run starts. Both sit outside the banners'
     numbering; only one of them has a grade anybody here recorded. */
  const prefix =
    program === "Transition" ? [TRANSITION_PREREQ, TRANSITION_BRIDGE] : [];
  const blocks = [...prefix, ...semesters];
  const first = firstSemester(program);

  const out = [];
  blocks.forEach((codes, i) => {
    const before = i < prefix.length;
    codes.forEach((code, j) => {
      out.push({
        code,
        name: COURSES[code]?.name ?? code,
        credits: COURSES[code]?.credits ?? 0,
        nursing: isNursing(code),
        passMark: isNursing(code) ? PASS_MARK.nursing : PASS_MARK.academic,
        /* Prefix blocks keep a negative-free unique key so the banner grouping
           below can still tell them apart; numbered blocks carry the number
           the college actually uses. */
        semester: before ? -(prefix.length - i) : first + (i - prefix.length),
        prereq: before && i === 0,
        bridge: before && i === 1,
        first: j === 0,
        last: j === codes.length - 1,
      });
    });
  });
  return out;
}

/* ── 🔴 WHICH NUMBERED SEMESTER A COHORT IS IN — 2026-09-15 ─────────────
   `cohort.semester` is its POSITION IN THE RUN — "term 2 of 3" — and until
   today that happened to equal the semester number for every program,
   because every program started at one. Transition no longer does: Betty's
   answer put NUR 209 outside the numbering, so a cohort in its second term is
   in semester FOUR.

   ⚠️ The grid compares this against a column's `semester` to decide which
   block is "now". Left as `cohort.semester` it would have gone looking for a
   Transition semester 2 that no longer exists, and the current-term highlight
   would simply have stopped appearing — a silent failure on the one screen
   that exists to show where a cohort is.

   `null` means the cohort is still on the bridge, which is a real answer and
   not a missing one. */
export function currentSemester(cohort) {
  return semesterAt(cohort, cohort?.semester);
}

/* ── 🆕 THE SAME QUESTION, ASKED OF ANY POSITION — 2026-09-16, Dinesh ────
   `currentSemester` answered it only for the term a cohort is in now, and
   #16's Program journey needs it for every node on the track: a Transition
   student's three terms are the bridge, semester four and semester five, and
   the panel was numbering them one, two, three.

   🔑 Generalised rather than copied. A second function converting a run
   position into a semester number is a second place for the offset to be got
   wrong — which is exactly how `usedIn()` and the picker's reason line ended
   up saying "TR 1" on 2026-09-15 while the program page said Semester 4.
   One rule, every caller.

   `position` is 1-based and counts TERMS — "the second term this cohort has
   run". The return is the number the college prints, or `null` where that
   term has no number because it sits in front of the run. */
export function semesterAt(cohort, position) {
  if (!cohort) return null;
  const program = curriculumProgram(cohort);
  /* Terms spent before the numbering starts. One for Transition — the bridge;
     the six prerequisites are not a term, they arrive with the student. */
  const before = program === "Transition" ? 1 : 0;
  const at = (position ?? 0) - before;
  return at < 1 ? null : firstSemester(program) + (at - 1);
}

/* ── 🔴 THE MILESTONE LABEL, DERIVED — 2026-09-16 ───────────────────────
   `cohort.milestone` is a STORED string — "Advance to Sem 3", "Graduate" —
   and it carries a semester number inside it. That was harmless while every
   program numbered from one. Betty's bridge answer broke it on 2026-09-15
   and nobody noticed, because the fix that day went to `SemesterTrack` and
   stopped there.

   🔴 So `0527 Transition` read "Semester 4" in its own track and "Advance to
   Sem 3" on the button beside it — a semester that program does not have,
   on the most prominent control of the page, saying the exact thing Betty
   wrote in to complain about:

     "0527 transition would advance to semester four"

   ⚠️ Found on 2026-09-16 while checking what to show her on a call. The stored
   string was right for three cohorts and wrong for the one she asked about.

   🔑 So the NUMBER is no longer read from the string. The stored field says
   what KIND of milestone it is — advance, or graduate — and the number comes
   from the same rule every other screen uses. A label that cannot be written
   by hand cannot be written wrong by hand.

   Everything that is not an advance is passed through untouched: "Graduate"
   and "Graduated" carry no number and mean the same on every program. */
export function milestoneLabel(cohort) {
  if (!cohort?.milestone) return "";
  if (!cohort.milestone.startsWith("Advance")) return cohort.milestone;

  /* The term AFTER the one they are in, in the college's own numbering.
     `null` would mean the next term is the bridge — which cannot happen,
     because the bridge is always a cohort's first. */
  const next = semesterAt(cohort, (cohort.semester ?? 0) + 1);
  return next === null ? cohort.milestone : `Advance to Sem ${next}`;
}

/* The semester banners, derived from the same array so a banner can never span
   a different number of columns than the columns it sits above. */
export function semesterGroups(cohort) {
  const cols = columnsFor(cohort);
  const out = [];
  for (const c of cols) {
    const at = out[out.length - 1];
    if (at && at.semester === c.semester) at.span += 1;
    else
      out.push({
        semester: c.semester,
        span: 1,
        prereq: c.prereq,
        bridge: c.bridge,
      });
  }
  return out;
}

/* ── THE ROWS ────────────────────────────────────────────────────────────
   `ALL_STUDENTS` rather than `rosterFor(cohort)`, and the difference matters:
   the roster rows carry no `program` or `semester` of their own — those live
   on the cohort — while ALL_STUDENTS has already made that join. Re-joining it
   here would be a second place for the same fact to go wrong.

   SURNAME ORDER, because every one of the client's worksheets is in surname
   order and a secretary reading a paper list against this screen is reading
   the same sequence. */
export function rowsFor(cohort) {
  if (!cohort) return [];

  return ALL_STUDENTS.filter((s) => s.cohort?.id === cohort.id)
    .slice()
    .sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)))
    .map((student) => {
      /* THE COHORT'S CURRICULUM, NOT THE STUDENT'S `program` FIELD — see
         `curriculumProgram` above. A Mobility student carries `program: "RN"`
         and would otherwise be measured against fourteen courses their cohort
         does not run. */
      const record =
        gradeRecord({ ...student, program: curriculumProgram(cohort) }) ?? [];
      /* Keyed by course code so the row can be read in COLUMN order rather
         than in the order the record happens to be built in. A grid that
         trusts two arrays to stay parallel is a grid that will one day show
         Bennett's NUR 211 grade in Imogen's row. */
      const byCode = {};
      for (const block of record)
        for (const c of block.courses) byCode[c.code] = c;

      /* The six prerequisites, which `gradeRecord` does not produce because
         their document puts them outside the semesters. Recorded as `prior`:
         completed before this program, with no grade held here — Client Q8,
         "start fresh, nothing historical". The cell shows a dash, which says
         "met, elsewhere" rather than the blank that would say "not done".
         Still editable, like every other cell on this grid. */
      if (curriculumProgram(cohort) === "Transition")
        for (const code of TRANSITION_PREREQ)
          if (!byCode[code])
            byCode[code] = {
              code,
              ...COURSES[code],
              state: "prior",
              grade: null,
              passMark: isNursing(code) ? PASS_MARK.nursing : PASS_MARK.academic,
              prior: null,
            };

      return { student, byCode };
    });
}

/* ── ROW COLOUR ──────────────────────────────────────────────────────────
   "Only exceptions get colour" is a locked constraint off the client's own
   worksheet, and it is the single most important rule on this screen. In a
   cohort of thirty-six, thirty are fine. If those thirty carry a fill, the six
   that need attention are invisible — colour that is everywhere marks nothing.

   So `active` returns null and the row stays on plain white.

   MEMBERSHIP IS NOT A STATUS — see `rowTone` below for where the two meet. */
export const rowStatus = (student) =>
  student.status && student.status !== "active" && student.status !== "graduated"
    ? student.status
    : null;

/* ── WHAT COLOUR A ROW ACTUALLY TAKES ────────────────────────────────────
   Revised 2026-09-09, and it corrects a real mistake.

   Reinstated used to be marked with a bare `*` in the identity column, on the
   reasoning that membership is a fact about history rather than an exception
   happening now. Dinesh: "in table i see reinstated only *, that is not
   clear". He is right twice over.

   ⚠️ FIRST, THE ASTERISK IS THE CLIENT'S AND IT MEANS SOMETHING ELSE.
   Client Q2, verbatim: the asterisk marks MOBILITY / TRANSITION students —
   the ones "not required to take the first three semesters of nursing
   courses". Borrowing their symbol for reinstatement is worse than inventing
   one: it silently redefines a mark they already read fluently.

   (And in this grid a mobility cohort is a WHOLE cohort — 0525 RN Mobility,
   0527 Transition — so a per-row mobility mark would be an asterisk on every
   row. Their sheet needs it because mobility and traditional students share
   one roster; ours does not. So it goes entirely.)

   ⚠️ SECOND, REINSTATED IS ONE OF THEIR EIGHT COLOUR CODES. It is on their
   own COLOR CODES worksheet alongside the failures and the withdrawals, which
   means the college already colours these rows. "Only exceptions get colour"
   was never a rule against their palette — it is a rule against colouring
   students who are FINE, and a reinstated student is one the office genuinely
   needs to find: their completion belongs to a different cohort (Q16) and
   their remaining requirements are not the ones next to them.

   PRECEDENCE: a live exception beats a historical fact. A reinstated student
   who is mid-withdrawal is WITHDRAWING — that is what is happening to them
   now, and it is what someone scanning the roster has to act on. Their
   reinstatement still shows, in the Notes column, in words. */
export const rowTone = (student) =>
  rowStatus(student) ??
  (student.membership === "reinstated" ? "reinstated" : null);

/* ── THE ROW FILTERS ─────────────────────────────────────────────────────
   Dinesh, 2026-09-09, and it is a better idea than the thing it replaces.

   The eight status colours were a LEGEND at the foot of the card: a key you
   read to decode a fill you had already found. But the actual job is the other
   way round — a director opens a cohort of forty-two to find the five students
   who need something, and a legend cannot help with that. You still have to
   scroll the grid looking for coloured rows.

   So the same eight become FILTERS at the top. One click and the grid is those
   five rows.

   ⚠️ AN EARLIER VERSION OF THIS NOTE CLAIMED THE FILTER "carries its own
   status colour, so it is still the legend". It does not, and has not since
   this became a `Select`: the options are a label and a count on white. The
   sentence was left standing after the control changed shape, which is the
   ordinary way a comment turns into a lie. Checked and corrected 2026-09-12,
   while removing the foot strip — the one decision that sentence would have
   made look safe for the wrong reason.

   What actually keeps colour from being the only signal is the NOTES COLUMN,
   which prints the status as a word on every tinted row, on screen and on
   paper. That is the guarantee. Not this control.

   ── ALL EIGHT, ALWAYS, INCLUDING THE ZEROS ──────────────────────────────
   Revised 2026-09-09. The first build listed only the statuses present in the
   cohort, on the reasoning that a filter returning nothing is worse than no
   filter. Dinesh's correction, and it is right: the eight statuses are the
   client's own vocabulary off their COLOR CODES worksheet, and a list that
   changes its contents from cohort to cohort cannot be learned. A director
   opening 1226 RN should see the same eight options as on 0527 PN — with
   1226 RN's own counts against them.

   THE ZEROS ARE INFORMATION. "Withdrew — none" answers a question; a missing
   row leaves the reader to work out whether the status does not apply, or
   nobody has it, or the control is broken. And choosing one is not a dead end,
   because the grid says "no students with this status" in so many words.

   THE CLIENT'S OWN ORDER: the failures, then the leavings, then the two that
   are not exits. Sorting by count would put a different status first on every
   cohort and make the list unlearnable — which is the same argument, again.

   ⚠️ ROWS ONLY, NEVER COLUMNS. Filtering students is fine — they are a list.
   Filtering courses is forbidden: "show the program's full width, with the
   current semester emphasised rather than the rest hidden" is a locked
   constraint off the client's own sheet. */
export const ROW_STATUS_ORDER = [
  "nursing",
  "academic",
  "incomplete",
  "withdrawing",
  "withdrew",
  "optedtemp",
  "optedperm",
  "reinstated",
];


export function statusCounts(rows) {
  const counts = {};
  for (const { student } of rows) {
    /* `rowTone`, not `rowStatus` — the filter has to find what the grid
       COLOURED, or "Reinstated · 3" would list three students whose rows are
       not tinted and the control would look broken. */
    const key = rowTone(student);
    if (key) counts[key] = (counts[key] ?? 0) + 1;
  }
  return ROW_STATUS_ORDER.map((key) => ({ key, count: counts[key] ?? 0 }));
}

/* ── THE COHORT SELECTOR (TR2) ───────────────────────────────────────────
   In-flight first, then graduated. A graduated cohort's grid is a RECORD —
   openable, not editable — which is why `editable` is a property of the cohort
   and not a mode the user picks. Nobody should be able to type a grade into a
   term that closed eighteen months ago by forgetting which cohort they were
   looking at. */
export function trackerCohorts() {
  return ALL_COHORTS.map((c) => ({
    ...c,
    editable: c.status === "flight",
  }));
}

export const cohortLabel = (c) =>
  [c.code, c.program, c.track && c.track !== "Stand-Alone" ? c.track : null]
    .filter(Boolean)
    .join(" ");

export const cohortWhere = (c) =>
  [c.site, c.sitting].filter(Boolean).join(" · ");

/* ── PROGRESS THROUGH A COLUMN (TR4) ─────────────────────────────────────
   How many of a cohort have a value in one course, and how many are still
   expected to. The denominator EXCLUDES students who have left: a secretary
   working down NUR 211 at term end is not waiting on a grade for someone who
   withdrew in September, and counting them would make the column impossible to
   finish. That is the difference between a progress figure and a nag. */
export function columnProgress(rows, code, edits) {
  let expected = 0;
  let done = 0;

  for (const { student, byCode } of rows) {
    const cell = byCode[code];
    if (!cell) continue;
    if (["withdrew", "optedtemp", "optedperm"].includes(student.status)) continue;
    if (cell.state === "ahead" || cell.state === "prior") continue;

    expected += 1;
    const edited = edits[`${student.id}:${code}`];
    /* An exempt NUR 209 is done — there is nothing to enter. */
    if (edited || cell.grade || cell.state === "incomplete" || cell.state === "exempt") done += 1;
  }

  return { expected, done, left: expected - done };
}

/* Everything a cell needs to render, with any unsaved edit already applied.
   ONE function, so the grid, the bulk-mode counter and the save bar cannot
   disagree about what a cell currently says. */
export function cellValue(cell, edit) {
  if (edit !== undefined) return edit;
  if (cell?.grade) return cell.grade;
  if (cell?.state === "incomplete") return "I";
  return "";
}


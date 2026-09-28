import {
  COURSES,
  CURRICULUM,
  TRANSITION_PREREQ,
  TRANSITION_BRIDGE,
  firstSemester,
  isNursing,
  weeklyHours,
} from "../students/courses";
import { courseSortKey } from "../../components/course/CourseIdentity";

/* ============================================================================
   #47 COURSE CATALOGUE — the rows, and where each course is used
   ----------------------------------------------------------------------------
   No demo data in this file, and that is the point. The catalogue IS
   `COURSES`, transcribed from the client's own document and cross-checked in
   `docs/05-pages-explanation/Courses/COURSES.md` before a line of it was
   written. Every other list screen in this app had to invent its rows; this
   one is the first that does not.

   ── "USED IN" IS DERIVED, NEVER TYPED ───────────────────────────────────
   The column that makes this screen more than a spreadsheet: which program
   and which semester each course belongs to. It is read straight out of
   `CURRICULUM`, so it cannot disagree with #8's grid — the same array decides
   both. Type it in by hand and the catalogue would eventually claim a course
   sits in a semester the Tracker does not show it in.

   It is also the only place an ORPHAN becomes visible. A course added at #48
   and never assigned to a semester exists, costs a row, and teaches nobody
   anything — `usedIn` comes back empty and the row says so. Today none of the
   fifteen is an orphan, which is itself worth being able to see.
   ========================================================================= */

/* Mobility is filed under `Transition` in `CURRICULUM`, and the label follows
   the client's own shorthand on their worksheets. `pre` rather than a number
   because the six prerequisites are taken BEFORE the program starts — they
   are not its first semester, and calling them semester 1 would put them
   inside a length they are not part of. */
/* Keyed by `CURRICULUM` list. "RN" read as a program name until Betty's
   design review Q1 — the RN list is the ADN's. */
const PROGRAMME_LABEL = { RN: "ADN", PN: "PN", Transition: "TR" };

export function usedIn(code, curriculum = CURRICULUM) {
  const out = [];

  for (const [programme, semesters] of Object.entries(curriculum)) {
    /* 🔴 NOT `i + 1` — fixed 2026-09-16, and it was wrong on screen for a day.
       `FIRST_SEMESTER` arrived with Betty's bridge answer on 2026-09-15 and
       every OTHER reader of a curriculum array was taught to offset by it:
       #44's blocks, #43's strip, #46's index, #8's columns. This one was
       missed, so `NUR 211` read `RN 4 · TR 1` while the program page two
       clicks away titled the same semester "Semester 4".

       🔑 The lesson is not "remember the offset". It is that a curriculum
       array's INDEX is not a semester number, and anywhere the two are
       written as if they were the same thing is a place this will come back.
       `firstSemester()` is the only thing allowed to make one out of the
       other. */
    const first = firstSemester(programme);
    semesters.forEach((codes, i) => {
      if (codes.includes(code)) {
        const n = first + i;
        out.push({
          key: `${programme}-${n}`,
          programme: PROGRAMME_LABEL[programme] ?? programme,
          semester: String(n),
        });
      }
    });
  }

  if (TRANSITION_PREREQ.includes(code)) {
    out.push({ key: "TR-pre", programme: "TR", semester: "pre" });
  }

  /* 🔴 ADDED 2026-09-15, AND IT WAS A REAL DEFECT FOR ABOUT TEN MINUTES.
     NUR 209 left `CURRICULUM.Transition` that afternoon — Betty's answer put
     it outside the numbered semesters — and this function only looked at the
     curriculum and the prerequisites. So the one course the college teaches
     specifically to bridge students came back "used in nothing", and #47 drew
     it as an ORPHAN: a course taught by nobody, on the screen whose whole
     purpose is to make orphans visible.

     Caught by a check written for the old model, which failed for the right
     reason on the wrong assertion. The lesson is the one the header already
     states: "Used in" has to read every place a course can be REQUIRED, and
     the bridge is now one of them. */
  if (TRANSITION_BRIDGE.includes(code)) {
    out.push({ key: "TR-bridge", programme: "TR", semester: "bridge" });
  }

  return out;
}

/* One row per course, everything the table needs already resolved.

   ── NURSING FIRST, THEN ACADEMIC, ALPHABETICAL INSIDE EACH ──────────────
   Plain alphabetical was the first instinct and it reads badly here: BIO,
   ENG, HUM and MTH all sort ahead of NUR, so the seven courses that decide
   whether a student progresses end up below the eight that do not. On a
   fifteen-row table that is the whole screen upside down.

   Grouping costs nothing that alphabetical was buying. Ctrl-F is the
   browser's, not the table's; fifteen rows are visible in one look, so
   nobody is hunting a code by position; and the search box above is what
   a person with a specific course actually uses.

   It also matches two things that already exist: `COURSES` is DECLARED in
   this order in `courses.js`, nursing block then academic block, and the
   lens reads All · Nursing · Academic. Three orders agreeing is better than
   one of them being technically alphabetical. */
export function courseRows() {
  return Object.entries(COURSES)
    .map(([code, course]) => ({
      code,
      ...course,
      weekly: weeklyHours(course),
      usedIn: usedIn(code),
    }))
    .sort(
      (a, b) =>
        Number(isNursing(b.code)) - Number(isNursing(a.code)) ||
        courseSortKey(a.code).localeCompare(courseSortKey(b.code)),
    );
}

/* ⚠️ DEFINED BY THE `NUR` PREFIX, not by a stored flag — `isNursing` is the
   one rule, and the client's document is what made it a rule rather than a
   guess.

   ── TWO LENSES. "ALL" WAS REMOVED, 2026-09-11 — Dinesh's call ───────────
   The same deletion #15 made on 2026-09-08, and the same argument holds:
   these two PARTITION the catalogue — seven nursing and eight academic is
   all fifteen, with nothing in neither — so a third segment could only ever
   mean "stop filtering". That is not a lens, it is an escape hatch.

   ⚠️ IT COSTS SOMETHING HERE THAT IT DID NOT COST #15, and the cost is paid
   rather than ignored. 251 students in one list answers no question anybody
   arrives with; fifteen courses in one list answers a real one — "what does
   the college teach". So the screen gives that answer somewhere else: the
   rows stay sorted nursing-first, the two counts sit inside the segments,
   and the empty state offers the other lens by name when a search finds
   nothing on this side. Without that last part, searching "microbiology"
   from the Nursing lens would return nothing and look like a bug.

   Nursing leads and is the default: it is the half that decides whether a
   student progresses. */
export const COURSE_LENSES = [
  { key: "nursing", label: "Nursing" },
  { key: "academic", label: "Academic" },
];

export const OTHER_LENS = { nursing: "academic", academic: "nursing" };

export function matchesLens(row, lens) {
  return lens === "nursing" ? isNursing(row.code) : !isNursing(row.code);
}

/* Code AND title, because a person looking for "microbiology" does not know
   it is BIO 220, and a person holding their own worksheet knows only the
   code. Both are how this catalogue gets searched. */
export function matchesQuery(row, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    row.code.toLowerCase().includes(q) ||
    (row.name ?? "").toLowerCase().includes(q)
  );
}

import { ALL_COHORTS, rosterFor } from "../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../students/demoData";
import { PROGRAMME_TRACKS, semestersFor } from "../cohorts/terms";
import {
  CURRICULUM,
  TRANSITION_PREREQ,
  COURSES,
  SEMESTER_NOTE,
  isNursing,
  weeklyHours,
} from "../students/courses";

/* ============================================================================
   #43 PROGRAMS LIST — the rows, all of them derived
   ----------------------------------------------------------------------------
   Nothing here is typed. A programme's shape comes from `CURRICULUM`, its
   length from `terms.js`, and its cohorts and students from the modules that
   already hold them. The same rule #47 follows, for the same reason: a list
   that restates facts held elsewhere is a list that will one day disagree
   with them.

   ── WHAT A ROW IS ───────────────────────────────────────────────────────
   A programme AND a track, not a programme. The page list says so in its own
   example — "ADN Traditional, ADN Mobility, PN Stand-Alone" — and the client's
   taxonomy is why: ADN Mobility runs THREE semesters inside a five-semester
   programme, so "RN" on its own has no length, no curriculum and no denominator.

   ⚠️ The page list's example names three. There are FIVE, and the two it left
   out are real: PN Embedded (three cohorts) and Transition (one in progress).

   ── 🔴 AND FIVE ROWS CARRY FOUR PROGRAMMES ──────────────────────────────
   The finding this screen exists to make visible, and it could not be seen
   anywhere else in the product:

     RN / Mobility     0525 RN Mobility     → Transition curriculum, 11 columns
     Transition / —    0527 Transition      → Transition curriculum, 11 columns

   Identical length, identical curriculum, identical grid. Client Q2 already
   said why: "Transition and Mobility are the same thing — the terms are used
   interchangeably." So the college calls one thing by two names, and the data
   records it twice.

   That is not a bug to fix quietly. It is the client's own vocabulary, and
   #9's cohort list has been showing both for weeks without anywhere to notice
   it — a cohort list shows cohorts, not programmes. The row says so on screen
   instead, because the person who can decide which name wins is the Director,
   and this is the screen she opens.
   ========================================================================= */

/* Mobility is filed under `Transition` in `CURRICULUM` — `curriculumProgram()`
   in the Tracker makes the same jump, and for the same reason: `cohort.program`
   reads "RN" while only `track` says Mobility. One rule, stated twice, is one
   too many; this reads it from the same place the grid does. */
function curriculumKey(programme, track) {
  return track === "Mobility" ? "Transition" : programme;
}

/* Their own shorthand. `ADN` and `PN` are what the client writes on every
   worksheet; `RN` is what the data carries, and the two have to be shown
   together or the screen and the record stop matching. */
const FAMILY = { RN: "ADN", PN: "PN", Transition: "ADN" };

export function programmeRows() {
  const out = [];

  for (const [programme, tracks] of Object.entries(PROGRAMME_TRACKS)) {
    /* Transition has no tracks — Q2 again, since a track on it would be the
       programme repeated. It is still a row. */
    for (const track of tracks.length ? tracks : [null]) {
      const key = curriculumKey(programme, track);
      const semesters = CURRICULUM[key] ?? [];
      const courses = semesters.flat();
      const credits = courses.reduce(
        (a, code) => a + (COURSES[code]?.credits ?? 0),
        0,
      );

      /* Only Transition has them, and they are NOT a semester — the client's
         document puts them before the programme starts, which is why the
         Tracker draws them as a prefix block rather than as semester one. */
      const prereq = key === "Transition" ? TRANSITION_PREREQ : [];
      const prereqCredits = prereq.reduce(
        (a, code) => a + (COURSES[code]?.credits ?? 0),
        0,
      );

      const cohorts = ALL_COHORTS.filter(
        (c) => c.program === programme && (c.track ?? null) === track,
      );
      const inFlight = cohorts.filter((c) => c.status === "flight");

      out.push({
        id: `${programme}-${track ?? "none"}`.toLowerCase(),
        programme,
        track,
        family: FAMILY[programme] ?? programme,
        curriculumKey: key,

        /* `semestersFor` is the same function #11 derives a cohort code from,
           so a programme's length here and a cohort's expected graduation
           term there can never drift apart. */
        length: semestersFor(programme, track),
        semesters: semesters.map((codes) => codes.length),
        courses: courses.length,
        credits,
        prereq: prereq.length,
        prereqCredits,

        cohorts: cohorts.length,
        inFlight: inFlight.length,
        onRoll: inFlight.reduce((a, c) => a + rosterFor(c).length, 0),
        students: ALL_STUDENTS.filter(
          (s) =>
            matchesLens(s, "active") &&
            s.program === programme &&
            (s.track ?? null) === track,
        ).length,
      });
    }
  }

  /* Longest first, which puts ADN Traditional at the top — the programme with
     three quarters of the students, and the one every other row is described
     against ("PN is ADN semesters 1–3, course for course"). */
  return out.sort(
    (a, b) => b.length - a.length || b.students - a.students,
  );
}

/* Two rows that are the same programme wearing two names.

   🔴 SHARING A CURRICULUM IS NOT ENOUGH, and the first version of this got it
   wrong by stopping there. PN Embedded and PN Stand-Alone share the PN
   curriculum and its length exactly — and that is their DEFINITION, not a
   duplicate. They are one programme delivered two ways: embedded means the
   cohort sits inside the ADN classroom, stand-alone means it runs on its own.
   Flagging them would have told the Director to fix something correct.

   The real test is the PROGRAMME name. Same curriculum, same length, and two
   different programmes on the record means the college has filed one thing
   twice:

     RN     + Mobility   → Transition curriculum, 3 semesters
     Transition + none   → Transition curriculum, 3 semesters

   Returned as groups rather than as flags on rows, because "this one is a
   duplicate" is half a sentence without the other one. */
export function sameCurriculum(rows) {
  const groups = new Map();
  for (const r of rows) {
    const key = `${r.curriculumKey}-${r.length}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  }
  return [...groups.values()].filter(
    (g) => g.length > 1 && new Set(g.map((r) => r.programme)).size > 1,
  );
}

export const programmeName = (row) =>
  row.track ? `${row.family} ${row.track}` : `${row.family} ${row.programme}`;

export const programmeById = (id) =>
  programmeRows().find((r) => r.id === id) ?? null;

/* ============================================================================
   #44 PROGRAM DETAIL — the semester structure
   ========================================================================= */

const course = (code) => ({
  code,
  name: COURSES[code]?.name ?? code,
  credits: COURSES[code]?.credits ?? 0,
  theory: COURSES[code]?.theory ?? 0,
  lab: COURSES[code]?.lab ?? 0,
  clinical: COURSES[code]?.clinical ?? 0,
  weekly: weeklyHours(COURSES[code]),
  nursing: isNursing(code),
});

const totalsOf = (courses) => ({
  credits: courses.reduce((a, c) => a + c.credits, 0),
  theory: courses.reduce((a, c) => a + c.theory, 0),
  lab: courses.reduce((a, c) => a + c.lab, 0),
  clinical: courses.reduce((a, c) => a + c.clinical, 0),
  weekly: courses.reduce((a, c) => a + c.weekly, 0),
});

/* One block per semester, each carrying its own totals — which is where the
   client's own "Total" row belongs. #47 deliberately has none: the sum of
   every course in the college is carried by nobody, while a SEMESTER's load
   is carried by every student in it. This is that row, and it should
   reproduce their document line for line. */
export function semesterBlocks(row) {
  const notes = SEMESTER_NOTE[row.curriculumKey] ?? {};
  return (CURRICULUM[row.curriculumKey] ?? []).map((codes, i) => {
    const courses = codes.map(course);
    return {
      semester: i + 1,
      courses,
      totals: totalsOf(courses),
      /* Their document attaches these to particular semesters, and they are
         not decoration — a student eligible to apply to sit for the NCLEX-PN
         after semester three is at a decision point, not a footnote. */
      note: notes[i + 1] ?? null,
    };
  });
}

/* Only Transition and Mobility have them, and they are NOT semester zero —
   their document puts them before the programme starts. */
export function prereqBlock(row) {
  if (row.curriculumKey !== "Transition") return null;
  const courses = TRANSITION_PREREQ.map(course);
  return { courses, totals: totalsOf(courses) };
}

export const programmeTotals = (row) =>
  totalsOf(semesterBlocks(row).flatMap((b) => b.courses));

/* ── THE PN EXIT POINT, DERIVED ──────────────────────────────────────────
   🔑 The page list asks for a "PN exit point marker for 1plus1 programmes",
   and the temptation is to hard-code "after semester 3 of ADN". It does not
   need to be hard-coded, and deriving it is what makes it TRUE rather than
   remembered:

     a programme has an exit point at semester N when its first N semesters
     ARE, course for course, the whole of some other programme

   ADN semesters 1–3 are the entire PN curriculum — identical, not similar,
   which is what "Embedded" means and why an embedded PN cohort sits in the
   same room. So an ADN student who stops after semester three has finished a
   whole PN programme, and Q12 says they may sit NCLEX-PN and leave as an LPN.

   Derived, it survives a curriculum edit at #46. Hard-coded, it would keep
   claiming semester three long after somebody moved a course. */
export function exitPoint(row) {
  const mine = CURRICULUM[row.curriculumKey] ?? [];

  for (const [otherKey, otherSems] of Object.entries(CURRICULUM)) {
    if (otherKey === row.curriculumKey) continue;
    if (otherSems.length === 0 || otherSems.length >= mine.length) continue;

    const matches = otherSems.every(
      (codes, i) =>
        mine[i] &&
        codes.length === mine[i].length &&
        codes.every((c, j) => mine[i][j] === c),
    );
    if (!matches) continue;

    const courses = otherSems.flat().map(course);
    return {
      afterSemester: otherSems.length,
      programme: otherKey,
      credits: totalsOf(courses).credits,
      note: (SEMESTER_NOTE[row.curriculumKey] ?? {})[otherSems.length] ?? null,
    };
  }

  return null;
}

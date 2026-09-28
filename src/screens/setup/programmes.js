import { ALL_COHORTS, rosterFor } from "../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../students/demoData";
import { PROGRAMME_TRACKS, curriculumOf, semestersFor } from "../cohorts/terms";
import {
  CURRICULUM,
  TRANSITION_PREREQ,
  TRANSITION_BRIDGE,
  firstSemester,
  COURSES,
  SEMESTER_NOTE,
  isNursing,
  weeklyHours,
} from "../students/courses";

/* ============================================================================
   #43 PROGRAMS LIST — the rows, all of them derived
   ----------------------------------------------------------------------------
   Nothing here is typed. A program's shape comes from `CURRICULUM`, its
   length from `terms.js`, and its cohorts and students from the modules that
   already hold them. The same rule #47 follows, for the same reason: a list
   that restates facts held elsewhere is a list that will one day disagree
   with them.

   ── WHAT A ROW IS ───────────────────────────────────────────────────────
   A program AND a track, not a program. The page list says so in its own
   example — "ADN Traditional, ADN Mobility, PN Stand-Alone" — and the client's
   taxonomy is why: ADN Mobility runs THREE semesters inside a five-semester
   program, so "RN" on its own has no length, no curriculum and no denominator.

   ⚠️ The page list's example names three. There are FIVE, and the two it left
   out are real: PN Embedded (three cohorts) and Transition (one in progress).

   ── 🔴 AND FIVE ROWS CARRY FOUR PROGRAMS ──────────────────────────────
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
   it — a cohort list shows cohorts, not programs. The row says so on screen
   instead, because the person who can decide which name wins is the Director,
   and this is the screen she opens.
   ========================================================================= */

/* Which `CURRICULUM` list a program and track run — `curriculumOf` in
   terms.js, the one rule the Tracker and a student's grades read too. */
export const curriculumKey = curriculumOf;

/* Their own shorthand. `ADN` and `PN` are what the client writes on every
   worksheet; `RN` is what the data carries, and the two have to be shown
   together or the screen and the record stop matching. */
/* 🔴 The program IS the family now — ADN or PN (Betty, design review Q1).
   Until then "RN" and "Transition" had to be mapped onto ADN here. */
const FAMILY = { ADN: "ADN", PN: "PN", Example: "Example" };

/* The demo program with no courses — see `CURRICULUM.Example`. */
export const isExampleProgram = (row) => row?.programme === "Example";

export function programmeRows() {
  const out = [];

  for (const [programme, tracks] of Object.entries(PROGRAMME_TRACKS)) {
    /* Transition has no tracks — Q2 again, since a track on it would be the
       program repeated. It is still a row. */
    for (const track of tracks.length ? tracks : [null]) {
      const key = curriculumKey(programme, track);
      const semesters = CURRICULUM[key] ?? [];
      const courses = semesters.flat();
      const credits = courses.reduce(
        (a, code) => a + (COURSES[code]?.credits ?? 0),
        0,
      );

      /* Only Transition has them, and they are NOT a semester — the client's
         document puts them before the program starts, which is why the
         Tracker draws them as a prefix block rather than as semester one. */
      const prereq = key === "Transition" ? TRANSITION_PREREQ : [];
      const prereqCredits = prereq.reduce(
        (a, code) => a + (COURSES[code]?.credits ?? 0),
        0,
      );

      /* 🆕 NUR 209, outside the numbered run — Betty, 2026-09-15. Counted
         like the prerequisites and for the same reason: it is required, it
         costs credits, and it is not a semester. */
      const bridge = key === "Transition" ? TRANSITION_BRIDGE : [];
      const bridgeCredits = bridge.reduce(
        (a, code) => a + (COURSES[code]?.credits ?? 0),
        0,
      );

      const cohorts = ALL_COHORTS.filter(
        (c) => c.program === programme && (c.track ?? null) === track,
      );
      const inFlight = cohorts.filter((c) => c.status === "flight");

      out.push({
        /* "Mobility/Transition" has a slash, and an id is a URL segment. */
        id: `${programme}-${track ?? "none"}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        programme,
        track,
        family: FAMILY[programme] ?? programme,
        curriculumKey: key,

        /* `semestersFor` is the same function #11 derives a cohort code from,
           so a program's length here and a cohort's expected graduation
           term there can never drift apart. */
        length: semestersFor(programme, track),
        semesters: semesters.map((codes) => codes.length),
        courses: courses.length,
        credits,
        prereq: prereq.length,
        prereqCredits,
        bridge: bridge.length,
        bridgeCredits,
        bridgeCodes: bridge,
        /* Where this program's numbering starts — 1 everywhere but
           Transition, which begins at ADN's fourth. */
        firstSemester: firstSemester(key),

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

  /* Longest first, which puts ADN Traditional at the top — the program with
     three quarters of the students, and the one every other row is described
     against ("PN is ADN semesters 1–3, course for course"). */
  return out.sort(
    (a, b) => b.length - a.length || b.students - a.students,
  );
}

/* ⚠️ `sameCurriculum()` STOOD HERE UNTIL 2026-09-15, and the finding it
   computed is the one the header above sets out at length: ADN Mobility and
   Transition are one program filed under two names. It powered a warn Alert
   at the foot of #43, and that Alert is gone — Dinesh's call, because Q2 has
   already answered the question and a permanent warning under a working table
   makes a healthy screen look broken on every visit.

   🔑 The test it applied is worth keeping written down, because the first
   version of it was WRONG in an instructive way. Sharing a curriculum is not
   enough: PN Embedded and PN Stand-Alone share the PN curriculum exactly, and
   that is their DEFINITION rather than a duplicate — one program delivered
   two ways. Flagging them would have told the Director to fix something
   correct. The real test is the PROGRAM NAME: same curriculum, same length,
   and two different program names means the college has filed one thing
   twice.

   If this returns it belongs in a data-health view, not under a list. */

/* 🆕 2026-09-21, for ACEN. The same `FAMILY` map `programmeRows` already
   applies, exposed so a COHORT can be asked the question too — ACEN reports
   "by overall program type only", so every cohort has to land in ADN or PN.

   🔑 Exported rather than copied into the ACEN module, because the mapping
   has one tricky entry in each direction: Transition is ADN
   routes whose program name says otherwise, and getting either wrong moves
   students between two figures a regulator reads. One map, two callers. */
export const familyOf = (programme) => FAMILY[programme] ?? programme;

export const programmeName = (row) =>
  isExampleProgram(row)
    ? "Example program"
    : row.track
      ? `${row.family} ${row.track}`
      : `${row.family} ${row.programme}`;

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
export function semesterBlocks(row, curriculum = CURRICULUM) {
  const notes = SEMESTER_NOTE[row.curriculumKey] ?? {};
  const first = firstSemester(row.curriculumKey);

  return (curriculum[row.curriculumKey] ?? []).map((codes, i) => {
    const courses = codes.map(course);
    /* 🔴 NOT `i + 1`. Transition's two semesters are ADN's fourth and fifth —
       Betty, 2026-09-15 — so the number a reader sees is the number the
       college uses, not this array's index. Everything downstream reads
       `block.semester`, so the offset is applied once, here. */
    const semester = first + i;
    return {
      semester,
      courses,
      totals: totalsOf(courses),
      /* Their document attaches these to particular semesters, and they are
         not decoration — a student eligible to apply to sit for the NCLEX-PN
         after semester three is at a decision point, not a footnote. Keyed by
         the SHOWN number, so Transition's NCLEX-RN note sits on five. */
      note: notes[semester] ?? null,
    };
  });
}

/* Only Transition and Mobility have them, and they are NOT semester zero —
   their document puts them before the program starts. */
export function prereqBlock(row) {
  if (row.curriculumKey !== "Transition") return null;
  const courses = TRANSITION_PREREQ.map(course);
  return { courses, totals: totalsOf(courses) };
}

/* ── 🆕 THE BRIDGE — NUR 209, 2026-09-15 ─────────────────────────────────
   Betty: "This course does not count in with the five semesters, but is
   required for certain students… it's really a pre-mobility or bridge
   course." So it is drawn the way the prerequisites are — outside the
   numbered run — and NOT the way a semester is.

   ⚠️ IT IS NOT THE SAME THING AS THE PREREQUISITES, which is why it is a
   second block rather than six courses becoming seven. The prerequisites are
   an ADMISSION requirement, brought in from elsewhere and never taught here;
   the bridge is a course this college teaches, to these students, in a term
   they attend. One is what you arrive with, the other is what you do first. */
export function bridgeBlock(row) {
  if (row.curriculumKey !== "Transition") return null;
  const courses = TRANSITION_BRIDGE.map(course);
  return { courses, totals: totalsOf(courses) };
}

export const programmeTotals = (row, curriculum = CURRICULUM) =>
  totalsOf(semesterBlocks(row, curriculum).flatMap((b) => b.courses));

/* ── THE PN EXIT POINT, DERIVED ──────────────────────────────────────────
   🔑 The page list asks for a "PN exit point marker for 1plus1 programs",
   and the temptation is to hard-code "after semester 3 of ADN". It does not
   need to be hard-coded, and deriving it is what makes it TRUE rather than
   remembered:

     a program has an exit point at semester N when its first N semesters
     ARE, course for course, the whole of some other program

   ADN semesters 1–3 are the entire PN curriculum — identical, not similar,
   which is what "Embedded" means and why an embedded PN cohort sits in the
   same room. So an ADN student who stops after semester three has finished a
   whole PN program, and Q12 says they may sit NCLEX-PN and leave as an LPN.

   Derived, it survives a curriculum edit at #46. Hard-coded, it would keep
   claiming semester three long after somebody moved a course. */
export function exitPoint(row, curriculum = CURRICULUM) {
  return exitPointFor(row.curriculumKey, curriculum);
}

/* The same question asked of a KEY rather than of a row, because #46 has to
   ask it of every curriculum in the college at once — editing PN moves ADN's
   exit point, and nothing else in the product would say so. A row carries
   four other things this function never reads, and building five rows to
   answer one question would be building rows to throw away. */
export function exitPointFor(key, curriculum = CURRICULUM) {
  const mine = curriculum[key] ?? [];

  for (const [otherKey, otherSems] of Object.entries(curriculum)) {
    if (otherKey === key) continue;
    if (otherSems.length === 0 || otherSems.length >= mine.length) continue;

    /* ── 🔴 SET, NOT SEQUENCE — fixed 2026-09-15 at #46 ──────────────────
       The first version of this compared the two semesters POSITION BY
       POSITION, and nothing could show that it was wrong: no screen could
       reorder a semester, so no semester ever differed from another by order
       alone. #46 added reordering, and the defect surfaced in the first
       check written against it — moving BIO 201 up inside ADN semester one
       deleted the ADN exit point, while the courses taught were identical.

       The question this function asks is "does a student who stops after
       semester three leave having completed the whole PN program". A
       student takes every course in a semester AT THE SAME TIME, so the
       order two courses appear in a table cannot be part of that answer.

       ⚠️ ORDER STILL MATTERS — just not here. `CURRICULUM[key]` flattened is
       the column order of #8's grid, which is why #46 has reorder controls
       at all and why its impact panel reports a reorder as a real change.
       Two different questions: what is TAUGHT, and how it is SHOWN. This one
       is about what is taught. */
    const matches = otherSems.every((codes, i) => {
      const ours = mine[i];
      if (!ours || ours.length !== codes.length) return false;
      const a = [...codes].sort();
      const b = [...ours].sort();
      return a.every((c, j) => c === b[j]);
    });
    if (!matches) continue;

    const courses = otherSems.flat().map(course);
    return {
      afterSemester: otherSems.length,
      programme: otherKey,
      credits: totalsOf(courses).credits,
      note: (SEMESTER_NOTE[key] ?? {})[otherSems.length] ?? null,
    };
  }

  return null;
}

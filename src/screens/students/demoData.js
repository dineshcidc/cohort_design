import { sortKey } from "../../components/cohort/StudentIdentity";
import {
  addToRoster,
  allRosterStudents,
  EXITED_STUDENTS,
  UNASSIGNED_STUDENTS,
} from "../cohorts/demoData";

/* ============================================================================
   STUDENTS — DEMO DATA for #15

   ⚠️ DERIVED, NOT DECLARED. Every student here comes out of a cohort roster.
   There is no second list of people.

   That matters more than it sounds. #10 shows one cohort at a time, so a
   per-cohort roster was enough — and it hid a defect for three screens:
   the filler-name pool was shared across all ten cohorts, so "Ferdinand
   Achebe" existed NINE times and two different students shared the id
   `20274100`. #15 is the first screen that puts all 239 people in one list, and
   it surfaced immediately. Fixed in cohorts/demoData.js by making the whole
   system the unit of uniqueness rather than one cohort.

   The lesson is the rule: **a student list must be derived from the rosters.**
   A hand-written second list would drift from them within a day.

   ── THREE KINDS OF STUDENT, AND ALL THREE BELONG HERE ───────────────────
     IN A COHORT     239 people across ten cohorts — active, in an exception
                     state, or graduated
     NO COHORT       8 admitted students not yet placed. Client Q8 makes this
                     the go-live state for everyone: create the cohort, then
                     add students to it
     EXITED ELSEWHERE  4 people who left cohorts outside the demo set. They
                     have no current cohort but they are still student
                     records — and #18's Reinstate drawer offers them

   A withdrawn student stays on this list forever. That is the whole point of
   the product: the client's spreadsheets lose people, and this one does not.
   ========================================================================= */

/* `status` here is the student's CURRENT state, the same vocabulary as the
   roster: active · incomplete · nursing · academic · withdrawing · withdrew ·
   optedtemp · optedperm. Plus two that only exist at this level, because they
   describe a student's relationship to a COHORT rather than to a course:

     unassigned   admitted, no cohort yet
     graduated    finished — the cohort itself is graduated

   ⚠️ `graduated` is derived from the COHORT, not stored on the student. A
   student in a graduated cohort has graduated; there is no separate flag to
   fall out of sync. */
/* ── 🆕 PERSONAL EMAIL — Betty, ACEN question 17, 2026-09-25 ─────────────
   "Yes, let's store the student's personal email address." Six months after
   graduation the Director of Nursing Programs emails every graduate there to
   verify employment — the list is on the graduated cohort's page
   (`cohorts/survey.js`).

   🔑 PERSONAL, NOT COLLEGE. A college address stops working when the student
   leaves, which is exactly when this one is needed. So it is one field with
   one purpose, named for it.

   🔴 ASKED AT ADMISSION, NOT AT GRADUATION — Dinesh, 2026-09-25. The first
   version filled it only for graduates, on the idea that the pre-employment
   survey is where it comes from. That makes Betty type a whole class's
   addresses off paper on graduation week. Taken when the student is added,
   graduation only means correcting the one or two that changed.

   ⚠️ DEMO: every student in a cohort has one, and about one in twelve is left
   blank on purpose so the "not on record" state is something a reviewer can
   see. Built from the name so it reads as a real address and never changes
   between reloads. */
const EMAIL_DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "icloud.com"];

function demoPersonalEmail(student) {
  const n = Number(student.id);
  /* Mixed before testing — the demo's ids are issued in strides, so a plain
     `n % 7` skipped nobody in 79 graduates. */
  if (Number.isNaN(n) || Math.imul(n, 2654435761) >>> 0 < 0xffffffff / 12)
    return null;
  const local = student.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z\s]/g, "")
    .trim()
    .split(/\s+/)
    .join(".");
  return `${local}${n % 3 === 0 ? n % 100 : ""}@${EMAIL_DOMAINS[n % EMAIL_DOMAINS.length]}`;
}

function studentsFromRosters() {
  return allRosterStudents().map((s) => ({
    id: s.id,
    name: s.name,
    personalEmail: demoPersonalEmail(s),
    membership: s.membership,
    entrySemester: s.entrySemester,
    originalCohort: s.originalCohort,
    note: s.note,
    cohort: s.cohort,
    program: s.cohort.program,
    track: s.cohort.track,
    site: s.cohort.site,
    semester: s.cohort.status === "graduated" ? null : s.cohort.semester,
    status: s.cohort.status === "graduated" ? "graduated" : s.status,
  }));
}

function unassignedStudents() {
  return UNASSIGNED_STUDENTS.map((s) => ({
    id: s.id,
    name: s.name,
    /* Admitted, so asked for it — the same as anyone in a cohort. */
    personalEmail: demoPersonalEmail(s),
    membership: "original",
    entrySemester: null,
    note: `Admitted ${s.enteredTerm}`,
    cohort: null,
    program: null,
    track: null,
    site: null,
    semester: null,
    status: "unassigned",
  }));
}

/* Only the four whose cohorts are outside the demo set. Anyone who exited a
   cohort we DO have is already in `studentsFromRosters` with their real id —
   adding them again is how Marcus Teague ended up as two people. */
function exitedElsewhere() {
  const known = new Set(allRosterStudents().map((s) => s.id));
  return EXITED_STUDENTS.filter((e) => !known.has(e.id)).map((e) => ({
    id: e.id,
    name: e.name,
    personalEmail: null,
    membership: "original",
    entrySemester: null,
    note: `Left ${e.originalCohort} · Semester ${e.exitedFrom}`,
    cohort: null,
    program: e.originalCohort.split(" ")[1] ?? null,
    track: null,
    site: e.originalCohort.split("· ")[1] ?? null,
    semester: null,
    status: e.exitStatus,
  }));
}

/* Surname order, once, here. Every screen that lists students inherits it
   rather than sorting again — and it is the order the client's own worksheets
   are in, so a secretary looks where she already looks. */
export const ALL_STUDENTS = [
  ...studentsFromRosters(),
  ...unassignedStudents(),
  ...exitedElsewhere(),
].sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));

/* 🆕 2026-09-30, Dinesh — Add student (#17) now lands in the list.

     no cohort  → Not studying tab, status "Awaiting placement"
     a cohort   → Active tab, at the semester the cohort is in now, AND on
                  that cohort's Roster tab, as ORIGINAL INTAKE — so census
                  moves by one, the same as #14's Original intake door.

   2026-10-01: census did not move until today, which left a student labelled
   "Original intake" outside the denominator that label promises. Client Q8 is
   why +1 is right: on go-live they load existing students into cohorts
   already in semester 3, and those ARE original members.

   Session only: a reload brings back the demo set. The list stays in surname
   order, so the new row sits where a secretary would look for it. */
export function addStudent({ id, name, email, cohort, program }) {
  const row = {
    id,
    name,
    personalEmail: email || null,
    membership: "original",
    entrySemester: cohort ? cohort.semester : null,
    originalCohort: null,
    note: null,
    cohort: cohort ?? null,
    program: cohort?.program ?? (program || null),
    track: cohort?.track ?? null,
    site: cohort?.site ?? null,
    semester: cohort ? cohort.semester : null,
    status: cohort ? "active" : "unassigned",
  };
  ALL_STUDENTS.push(row);
  /* 🆕 2026-10-01 — no cohort yet, so they join the pool a cohort's Add
     students → Original intake picks from. Until today that pool was the
     fixed eight, and a student created here could never be placed. No
     admitted term: the form has no field for one, so the pool shows "—". */
  if (!cohort) UNASSIGNED_STUDENTS.push({ id, name, enteredTerm: null });
  ALL_STUDENTS.sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));
  if (cohort) {
    /* Both figures move: "Active students" because the roster grew, census
       because this student is original intake. */
    cohort.students = (cohort.students ?? 0) + 1;
    cohort.census = (cohort.census ?? 0) + 1;
    addToRoster(cohort.id, {
      id,
      name,
      membership: "original",
      entrySemester: cohort.semester,
      originalCohort: null,
      status: "active",
      note: null,
    });
  }
  return row;
}

/* ── THE LENSES ──────────────────────────────────────────────────────────
   Same pattern as #9's cohort lens, and for the same reason: 251 students is
   too many to open on, and the answer to "who needs attention today" is not
   "everyone". Default is Active.

   ⚠️ `In exception` is a LENS, not a status. It gathers the six states the
   client's colour key treats as problems — which is exactly the Dashboard's
   `In exception` figure, now clickable. */
export const EXCEPTION_STATUSES = [
  "nursing",
  "academic",
  "incomplete",
  "withdrawing",
];

/* ⚠️ FOUR LENSES, AND TOGETHER THEY MUST COVER EVERYONE.
   The first set had an explicit "Left" listing three exit statuses, and two
   students fell through every lens except All: Georgia Pemberton and Perpetua
   Nightingale left cohorts outside the demo set carrying course-failure
   statuses, so they matched neither "active" nor any named exit.

   A student reachable only by switching to All is a student the staff will
   never find. So `nocohort` is defined by SUBTRACTION — not active, not
   graduated — which cannot leave a gap however many statuses exist later.

   ── AND THAT IS WHY "ALL" COULD BE REMOVED, 2026-09-08 ────────────────
   A fifth lens, "All", used to sit at the end showing every one of the 251.
   It was the safety net for a gap that the subtraction rule had already made
   impossible: active + graduated + nocohort is everyone, with no student in
   none of them.

   So it was not a lens, it was an escape hatch — and an escape hatch that
   opens onto 251 rows is not an answer to any question a person arrives with.
   Every other lens says who it holds; "All" said only "give up filtering".
   Removing it also removes the one segment whose count could disagree with the
   sum of the others without anybody noticing.

   The fourth lens therefore holds two groups that are genuinely different: the
   eight admitted and awaiting placement, and the six who have gone. They are
   one lens rather than two because six segments do not fit at 1024, and the
   status column plus each row's own note tells them apart inside the list.

   ── AND THAT IS WHY THE LABEL IS "NOT STUDYING", 2026-09-11 ───────────
   It read `No cohort` until today, and an inspection found the label saying
   something the rule does not: FOURTEEN students sit here, but only twelve
   have no cohort. Marcus Teague (0527 RN) and Priya Nandan (0527 Transition)
   show a cohort in their own column while standing in a lens that denies they
   have one — they withdrew and opted out, and their roster history is kept on
   purpose, because deleting it would erase the cohort's own denominator.

   The rule was right and the name was wrong, so only the name changed.
   `Not studying` was chosen over `Left / unplaced` for the same reason the
   rule is a subtraction: an enumerated label goes stale the moment a third
   kind of person lands here, which is exactly how the original "Left" lens
   let Georgia and Perpetua fall through. "Not studying" cannot, because it
   says nothing about HOW they arrived — only that they are not in a running
   cohort and have not finished. The `nocohort` KEY is deliberately untouched —
   it is internal, `matchesLens` is its only reader, and churning it to match a
   label would put a rename through six files to change nothing on screen. */
export const STUDENT_LENSES = [
  { key: "active", label: "Active" },
  { key: "exception", label: "With exceptions" },
  { key: "graduated", label: "Graduated" },
  { key: "nocohort", label: "Not studying" },
];

export function matchesLens(student, lens) {
  switch (lens) {
    case "active":
      /* TWO CONDITIONS, and both are needed. Defining this by exclusion alone
         was wrong twice over:

           · it let in Georgia Pemberton and Perpetua Nightingale, who carry
             course-failure statuses but LEFT cohorts outside the demo set.
             The failure is why they left, not a state they are in.
           · and it counted Marcus Teague (withdrew) and Priya Nandan (opted
             out) as active, because their statuses were not in the exclusion
             list at the time it was written.

         Active means: on the roster of a cohort that is STILL RUNNING, and
         has not completed an exit. A student carrying an Incomplete or a
         course failure IS active — they are still in the cohort, which is why
         `exception` below is a subset of this rather than a sibling of it. */
      return (
        student.cohort?.status === "flight" &&
        !["withdrew", "optedtemp", "optedperm"].includes(student.status)
      );
    case "exception":
      /* ⚠️ EXCEPTION IS A SUBSET OF ACTIVE, and it has to be.
         The first version tested the status alone and returned 14 against the
         Dashboard's 12. The extra two were Georgia Pemberton and Perpetua
         Nightingale — both carry a course-failure status, but both LEFT
         cohorts outside the demo set. The failure is why they left; it is not
         a state they are currently in.

         The Dashboard counts "delayed, withdrawing or repeating" among ACTIVE
         students, so this lens must too, or the figure a person clicks and the
         list they land on disagree. */
      return matchesLens(student, "active") && EXCEPTION_STATUSES.includes(student.status);
    case "graduated":
      return student.status === "graduated";
    case "nocohort":
      /* Defined by subtraction so it cannot leave anyone unreachable — see the
         note on STUDENT_LENSES. Anyone neither still studying nor finished. */
      return !matchesLens(student, "active") && student.status !== "graduated";
    default:
      return true;
  }
}

/* Derived from the data, never typed twice — a hard-coded option list goes
   stale the moment a value appears that nobody added to it, and the failure is
   silent: the row simply cannot be filtered to. */
const uniq = (key) =>
  [...new Set(ALL_STUDENTS.map((s) => s[key]).filter(Boolean))].sort();

export const STUDENT_FILTERS = [
  { key: "program", label: "Program", options: uniq("program") },
  { key: "track", label: "Track", options: uniq("track") },
  { key: "site", label: "Site", options: uniq("site") },
];

/* Cohort is its own filter because its options are cohort IDENTITIES, not
   plain strings — and the label has to carry enough to be unique, since two
   cohorts can share a code. */
export function cohortFilterOptions() {
  const seen = new Map();
  for (const s of ALL_STUDENTS) {
    if (s.cohort && !seen.has(s.cohort.id)) {
      seen.set(s.cohort.id, {
        value: s.cohort.id,
        label: `${s.cohort.code} ${s.cohort.program}`,
        hint: [s.cohort.track, s.cohort.site, s.cohort.sitting]
          .filter(Boolean)
          .join(" · "),
      });
    }
  }
  return [...seen.values()];
}

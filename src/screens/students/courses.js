/* ============================================================================
   THE CURRICULUM — the client's own, transcribed from their course document

   Source: docs/03-client-docs/Client-Courses/nursing-program-information.md,
   received 2026-09-08. Read and cross-checked in
   docs/05-pages-explanation/Courses/COURSES.md before a line of this was
   written, which is what caught the four things we had wrong.

   ── FIFTEEN COURSES IN THE WHOLE COLLEGE ────────────────────────────────
   The page list guessed "40+ course columns" for #8. The real number is
   FOURTEEN for ADN, ten for PN, eleven for Mobility — and only fifteen
   distinct courses exist across all three programmes. That is the single
   biggest scope correction the document produced: fourteen columns is a table,
   forty is a problem.

   ── NURSING vs ACADEMIC IS THE `NUR` PREFIX ─────────────────────────────
   Not a guess any more, and it matters beyond this screen: #12 Advance already
   treats the two differently — a failed NURSING course repeats the semester, a
   failed ACADEMIC one does not, because academic courses are taken out of
   order — and until this document arrived that distinction had no source.

   ── AND THE PASS MARK IS NOT ONE NUMBER ─────────────────────────────────
   Their handbook: "a grade of C (75% or above) must be maintained in each
   nursing course and a grade of C (70% or above) in each general education
   course." So a C in BIO 201 and a C in NUR 112 are not the same achievement,
   and this file is where that difference lives.

   ⚠️ There is a third threshold with nowhere to live yet: "Courses with a
   dosage calculation component require an 85% grade in that component to pass
   the entire course." It is a pass/fail gate INSIDE a course, so it has no
   column — and we do not know which courses carry it. That is question 4 to
   Betty, sent 2026-09-08.
   ========================================================================= */

export const COURSES = {
  /* ── Nursing — 7 ─────────────────────────────────────────────────────── */
  "NUR 112": { name: "Fundamental Concepts of Nursing", credits: 7, nursing: true },
  "NUR 113": { name: "Nursing Concepts I", credits: 8, nursing: true },
  "NUR 114": { name: "Nursing Concepts II", credits: 8, nursing: true },
  "NUR 115": { name: "Evidence Based Clinical Reasoning", credits: 2, nursing: true },
  "NUR 209": { name: "Concepts for Healthcare Transition", credits: 10, nursing: true },
  "NUR 211": { name: "Advanced Nursing Concepts", credits: 7, nursing: true },
  "NUR 221": { name: "Advanced Evidence Based Clinical Reasoning", credits: 7, nursing: true },

  /* ── Academic — 8 ────────────────────────────────────────────────────── */
  "MTH 100": { name: "Intermediate Algebra or higher", credits: 3, nursing: false },
  "BIO 201": { name: "Anatomy & Physiology I", credits: 4, nursing: false },
  "BIO 202": { name: "Anatomy & Physiology II", credits: 4, nursing: false },
  "BIO 220": { name: "General Microbiology", credits: 4, nursing: false },
  "ENG 101": { name: "English Composition I", credits: 3, nursing: false },
  "PSY 210": { name: "Human Growth and Development", credits: 3, nursing: false },
  "SPH 106": { name: "Speech (SPH 106 or 107)", credits: 3, nursing: false },
  "HUM ELE": { name: "Humanity Elective (Ethics preferred)", credits: 3, nursing: false },
};

/* One array per semester, in the client's own order.

   ⚠️ PN IS ADN SEMESTERS 1–3, COURSE FOR COURSE. Identical, not similar —
   which is what "Embedded" means and why a PN-Embedded cohort sits in the same
   room as the ADN cohort. 45 credits = 14 + 18 + 13. The arithmetic closes.

   ⚠️ TRANSITION IS MODELLED AS THREE SEMESTERS HERE, and the client's document
   counts it as two. Both are right and Q12 already said so — "the length
   depends on the individual student": route A takes NUR 209 (three terms of
   attendance), route B is an LPN who skips it. `terms.js` hard-codes 3, which
   is route A, and COURSES.md §3.4 records that as an open correction. The
   academic courses Mobility students bring with them are `TRANSITION_PREREQ`
   rather than a semester, because that is where their document puts them. */
export const CURRICULUM = {
  RN: [
    ["NUR 112", "MTH 100", "BIO 201"],
    ["NUR 113", "ENG 101", "PSY 210", "BIO 202"],
    ["NUR 114", "NUR 115", "SPH 106"],
    ["NUR 211", "BIO 220"],
    ["NUR 221", "HUM ELE"],
  ],
  PN: [
    ["NUR 112", "MTH 100", "BIO 201"],
    ["NUR 113", "ENG 101", "PSY 210", "BIO 202"],
    ["NUR 114", "NUR 115", "SPH 106"],
  ],
  Transition: [["NUR 209"], ["NUR 211", "BIO 220"], ["NUR 221", "HUM ELE"]],
};

export const TRANSITION_PREREQ = [
  "MTH 100",
  "BIO 201",
  "BIO 202",
  "ENG 101",
  "PSY 210",
  "SPH 106",
];

/* The licensure notes their document attaches to particular semesters. Shown
   on the semester header because a student sitting NCLEX-PN after semester 3
   is a decision point, not a footnote — Client Q12: a student "may opt out of
   the ADN track at this point to work as an LPN". */
export const SEMESTER_NOTE = {
  RN: {
    1: "Eligible for the Nursing Assistant Certification Exam after this semester.",
    3: "Eligible to sit NCLEX-PN and leave as an LPN after this semester.",
    5: "Eligible to sit NCLEX-RN.",
  },
  PN: {
    1: "Eligible for the Nursing Assistant Certification Exam after this semester.",
    3: "Eligible to sit NCLEX-PN.",
  },
  Transition: { 3: "Eligible to sit NCLEX-RN." },
};

export const PASS_MARK = { nursing: 75, academic: 70 };

export const isNursing = (code) => COURSES[code]?.nursing === true;

export function semestersFor(program) {
  return CURRICULUM[program] ?? null;
}

/* ── GRADES ──────────────────────────────────────────────────────────────
   DERIVED, and this is a design decision rather than a shortcut.

   There is no grade data and there cannot be: Client Q8 is "start fresh,
   nothing historical", so on go-live every one of these cells is empty and
   fills in term by term. What the screen has to be right about is the SHAPE —
   which courses, in which semester, in what state — and a hand-written grade
   table for 251 students would drift from the rosters within a day. That is
   the failure that put one student in nine cohorts before #15 caught it.

   So a grade is a pure function of the student's id and the course code. The
   same student always shows the same grade, no grade is stored twice, and
   nothing here can disagree with the roster it came from. */
const PASS_LETTERS = ["A", "B", "B", "C", "A", "C", "B", "A"];

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 9973;
  return h;
}

const passLetter = (studentId, code) =>
  PASS_LETTERS[hash(studentId + code) % PASS_LETTERS.length];

/* The course a student's current exception is about, pulled out of the note
   the client writes — "Unsuccessful · NUR 211", "NUR 115 · due Oct 11". Their
   worksheets carry the course in that free text, and it is the only place the
   demo data says WHICH course a failure or an Incomplete belongs to. */
export function courseInNote(note) {
  const match = /\b(NUR|BIO|MTH|ENG|PSY|SPH)\s?(\d{3})\b/.exec(note ?? "");
  if (!match) return null;
  const code = `${match[1]} ${match[2]}`;
  return COURSES[code] ? code : null;
}

/* Deliberately small and hand-written. A repeat is not derivable — nothing in
   the roster says a student took a course twice — and Client Q3 is explicit
   that both attempts must stay visible: "we replace the old grade but want
   both attempts visible". So the shape is proven by real examples rather than
   left untested until a repeat happens in production. */
export const PRIOR_ATTEMPTS = {
  /* Reinstated students, repeating the course that ended their first run — so
     each one is a course in or before their entry semester, which is the only
     kind of repeat the roster can support.

     ⚠️ A fourth entry, `264220`, was here until the render pass: no student
     has that id. Dead demo data is worse than none, because the shape it was
     meant to prove goes untested while looking tested. Every id below is
     checked against ALL_STUDENTS by the render test. */
  274378: { "NUR 113": { grade: "D", term: "Fall 2025" } }, // Corinne Adebayo, RN
  255309: { "NUR 211": { grade: "F", term: "Spring 2024" } }, // Lucinda Ashcombe, RN
  264231: { "BIO 202": { grade: "D", term: "Spring 2026" } }, // Marguerite Pell, PN
};

/* ── THE STATE OF ONE CELL ───────────────────────────────────────────────
     passed      a letter at or above the mark for that KIND of course
     failed      a letter below it — Client Q1: "we enter the failing grade
                 and color the row red"
     incomplete  an `I` with a ~30-day deadline (Client Q14 = B: not counted
                 in Ended until it resolves)
     current     the term is running, no grade yet
     ahead       the cohort has not reached this semester
     exempt      a Mobility student's first three semesters — Client Q2: the
                 asterisk marks students "not required to take the first three
                 semesters of nursing courses" */
export function gradeRecord(student) {
  const program = student.program === "RN" ? "RN" : student.program;
  const semesters = semestersFor(program);
  if (!semesters) return null;

  const graduated = student.status === "graduated";
  const gone = ["withdrew", "optedtemp", "optedperm"].includes(student.status);
  const reached = graduated ? semesters.length : (student.semester ?? 1);
  const entryAt =
    student.membership === "reinstated" ? (student.entrySemester ?? 1) : 1;

  const exceptionCourse = courseInNote(student.note);
  const priors = PRIOR_ATTEMPTS[student.id] ?? {};

  return semesters.map((codes, i) => {
    const semester = i + 1;
    return {
      semester,
      note: SEMESTER_NOTE[program]?.[semester] ?? null,
      credits: codes.reduce((n, c) => n + (COURSES[c]?.credits ?? 0), 0),
      courses: codes.map((code) => {
        const nursing = isNursing(code);
        let state;
        let grade = null;

        if (semester > reached) state = "ahead";
        else if (semester < entryAt) {
          /* Client Q7: passing reinstatement testing means "those semesters
             count as completed". So a reinstated student's earlier terms are
             complete — just not with this cohort, and not with a grade this
             system holds. */
          state = "prior";
        } else if (semester === reached && exceptionCourse === code) {
          if (student.status === "incomplete") state = "incomplete";
          else if (student.status === "nursing" || student.status === "academic") {
            state = "failed";
            grade = nursing ? "D" : "D";
          } else state = "current";
        } else if (semester === reached && !graduated && !gone) {
          state = "current";
        } else {
          state = "passed";
          grade = passLetter(student.id, code);
        }

        return {
          code,
          ...COURSES[code],
          state,
          grade,
          passMark: nursing ? PASS_MARK.nursing : PASS_MARK.academic,
          prior: priors[code] ?? null,
        };
      }),
    };
  });
}

/* ============================================================================
   THE CURRICULUM — the client's own, transcribed from their course document

   Source: docs/03-client-docs/Client-Courses/nursing-program-information.md,
   received 2026-09-08. Read and cross-checked in
   docs/05-pages-explanation/Courses/COURSES.md before a line of this was
   written, which is what caught the four things we had wrong.

   ── FIFTEEN COURSES IN THE WHOLE COLLEGE ────────────────────────────────
   The page list guessed "40+ course columns" for #8. The real number is
   FOURTEEN for ADN, ten for PN, eleven for Mobility — and only fifteen
   distinct courses exist across all three programs. That is the single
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

   ⚠️ AND THE THIRD THRESHOLD DELIBERATELY HAS NO HOME. "Courses with a dosage
   calculation component require an 85% grade in that component to pass the
   entire course." It is a pass/fail gate INSIDE a course, so it never had a
   column; Q19 asked whether to record the component result beside the grade,
   and she answered B on 2026-09-09 — "the course grade on its own is enough.
   If they fail dosage they fail the course, and that is what gets recorded."

   So this file holds two pass marks, not three, and that is now her decision
   rather than a gap. It also means we never learn WHICH courses carry the
   component, which was the follow-up question — and do not need to, since the
   grade arrives with the rule already applied. #16's grades tab used to tell
   the reader "a passing grade alone does not always mean a pass"; under B that
   is false, and it has been corrected.
   ========================================================================= */

/* ── CONTACT HOURS, ADDED 2026-09-11 FOR #47 COURSE CATALOGUE ────────────
   `theory`, `lab` and `clinical` are weekly contact hours, transcribed from
   the same document as the rest of this file — the six curriculum tables in
   `nursing-program-information.md`, which carry them per course.

   NOT INVENTED, AND NOT OPTIONAL. The page list says #48's fields are
   "exactly ABN's mandated list — number, title, credit, theory hours, lab
   hours, description", so these are a regulator's fields before they are
   ours. Adding them here rather than in a Setup-only file keeps ONE course
   record: #8's grid, #16's grades tab and #47 all read the same object.

   ⚠️ THE WEEKLY TOTAL IS DERIVED, NOT STORED. Their tables print a "Total
   Weekly Contact Hours" column, and for all fifteen courses it equals
   theory + lab + clinical exactly. Storing a figure that is always the sum
   of three others beside it is how the four disagree later; `weeklyHours()`
   computes it. That the two agree on every row is also the check that the
   transcription is right.

   ⚠️ CLINICAL IS THEIRS, NOT ABN's. ABN asks for theory and lab; the
   client's own tables carry a third column, and it is the largest of the
   three for every nursing course — NUR 221 is 3 theory against 12 clinical.
   Dropping it to match the regulator's list exactly would throw away the
   number that actually describes a nursing course. */
export const COURSES = {
  /* ── Nursing — 7 ─────────────────────────────────────────────────────── */
  "NUR 112": { name: "Fundamental Concepts of Nursing", credits: 7, nursing: true, theory: 4, lab: 6, clinical: 3 },
  "NUR 113": { name: "Nursing Concepts I", credits: 8, nursing: true, theory: 4, lab: 3, clinical: 9 },
  "NUR 114": { name: "Nursing Concepts II", credits: 8, nursing: true, theory: 5, lab: 0, clinical: 9 },
  "NUR 115": { name: "Evidence Based Clinical Reasoning", credits: 2, nursing: true, theory: 1, lab: 0, clinical: 3 },
  "NUR 209": { name: "Concepts for Healthcare Transition", credits: 10, nursing: true, theory: 6, lab: 3, clinical: 9 },
  "NUR 211": { name: "Advanced Nursing Concepts", credits: 7, nursing: true, theory: 4, lab: 0, clinical: 9 },
  "NUR 221": { name: "Advanced Evidence Based Clinical Reasoning", credits: 7, nursing: true, theory: 3, lab: 0, clinical: 12 },

  /* ── Academic — 8 ────────────────────────────────────────────────────── */
  "MTH 100": { name: "Intermediate Algebra or higher", credits: 3, nursing: false, theory: 3, lab: 0, clinical: 0 },
  "BIO 201": { name: "Anatomy & Physiology I", credits: 4, nursing: false, theory: 3, lab: 2, clinical: 0 },
  "BIO 202": { name: "Anatomy & Physiology II", credits: 4, nursing: false, theory: 3, lab: 2, clinical: 0 },
  "BIO 220": { name: "General Microbiology", credits: 4, nursing: false, theory: 2, lab: 4, clinical: 0 },
  "ENG 101": { name: "English Composition I", credits: 3, nursing: false, theory: 3, lab: 0, clinical: 0 },
  "PSY 210": { name: "Human Growth and Development", credits: 3, nursing: false, theory: 3, lab: 0, clinical: 0 },
  "SPH 106": { name: "Speech (SPH 106 or 107)", credits: 3, nursing: false, theory: 3, lab: 0, clinical: 0 },
  "HUM ELE": { name: "Humanity Elective (Ethics preferred)", credits: 3, nursing: false, theory: 3, lab: 0, clinical: 0 },
};

/* ── 🆕 WEEKS IN A SEMESTER — 2026-09-28 ──────────────────────────────────
   The hours above are PER WEEK, as the college's course document gives them.
   ABN's form asks for TOTAL clock/contact hours for the course. The FY 2025
   reports Betty sent (docs/03-client-docs) settle the multiplier: every
   course's totals there are its weekly hours × 15 — NUR 112 theory 4 → 60,
   NUR 114 theory 5 → 75, NUR 209 theory 6 → 90 and lab 3 → 45, BIO 220
   theory 2 → 30 and lab 4 → 60, MTH 100 theory 3 → 45. */
export const SEMESTER_WEEKS = 15;
export const totalHours = (weekly) => (weekly ?? 0) * SEMESTER_WEEKS;

/* The client's own "Total Weekly Contact Hours". Derived — see the note above. */
export const weeklyHours = (course) =>
  (course?.theory ?? 0) + (course?.lab ?? 0) + (course?.clinical ?? 0);

/* One array per semester, in the client's own order.

   ⚠️ PN IS ADN SEMESTERS 1–3, COURSE FOR COURSE. Identical, not similar —
   which is what "Embedded" means and why a PN-Embedded cohort sits in the same
   room as the ADN cohort. 45 credits = 14 + 18 + 13. The arithmetic closes.

   ── 🔴 NUR 209 IS NOT A SEMESTER — Betty, 2026-09-15 ────────────────────
   🔑 The answer to the question that had been blocking since 2026-09-12. We
   asked whether the term a student spends on NUR 209 is semester three, or
   whether it has its own name with the numbering starting at four. Her reply,
   in full on the point:

     "This course does not count in with the five semesters, but is required
      for certain students. I'm not sure what to call this term. On the
      spreadsheet, it was recorded as TRANS. Could we list it as 209. I'm not
      sure how semester 00 would work. It's really a pre-mobility or bridge
      course. I'm open to suggestions."

   So it is OUTSIDE the numbered run, and the two semesters after it are ADN's
   own fourth and fifth — which is what `FIRST_SEMESTER` below encodes.

   ⚠️ WHAT DID NOT CHANGE: the LENGTH. A route-A student still attends three
   terms — the bridge, then four, then five — so `terms.js` still says 3 and
   every cohort code, graduation term and on-time judgement derived from it is
   untouched. Betty answered a question about NUMBERING, and reading it as a
   question about duration would have moved figures she did not ask about.

   ── AND THE NAME IS STILL OPEN ──────────────────────────────────────────
   She offered TRANS (her spreadsheet's word), "209", and "semester 00", and
   asked for suggestions. The product calls it `Bridge`:

     "209"        is the COURSE number. #8's grid already has a column headed
                  NUR 209; a term with the same name is one word meaning two
                  things on one screen
     "TRANS"      is her own word and the closest call — but "Transition" is
                  already a program name, and Q2 already has it colliding
                  with Mobility. A third use would not survive #43
     "semester 00" numbers a thing whose whole answer is that it is not
                  numbered. She doubted it herself
     "Bridge"     her own phrase — "it's really a pre-mobility or bridge
                  course" — and the one candidate no other part of the product
                  has claimed

   🔴 SUGGESTED, NOT SETTLED. If she prefers TRANS the change is this constant
   and the labels that read it. */
export const TRANSITION_BRIDGE = ["NUR 209"];

/* Which semester number the FIRST entry of `CURRICULUM[key]` carries. One for
   everything except Transition, whose two semesters are ADN's fourth and
   fifth — a Mobility student sits in the same room as the ADN cohort for
   both, and calling them "one" and "two" told two students in one classroom
   that they were in different semesters. */
export const FIRST_SEMESTER = { Transition: 4 };

export const firstSemester = (key) => FIRST_SEMESTER[key] ?? 1;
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
  /* ── 🆕 A PROGRAM WITH NO COURSES YET — 2026-09-15, Dinesh ─────────
     "Admin oru program create pani save pannum, name and semester all
      zero, then view page-la add pannanum — atha live UI-la irundha dev team
      and client-ku puriyum."

     🔑 He is right, and it was a gap. Every program in this demo arrived
     fully taught, so the ONE state a new installation actually starts in —
     created, numbered, and empty — existed nowhere anybody could look at it.
     A flow you can only describe is a flow that gets built wrong.

     Three empty semesters. #43 draws it as [0][0][0] with dashes across the
     row; #44 opens three blocks reading "No courses in this semester"; #46's
     pencil fills them. Add a course, save, and the dashes turn into numbers
     on the list behind you — which is the whole flow, visible, in four
     clicks.

     ⚠️ DEMO DATA. The college does not run this program. It is here to
     show an empty program, and the developer building against real data
     deletes these lines.

     🔴 RENAMED "ADN Paramedic" → "Example program" — Betty, design review
     Q6, 2026-09-28: "Under 'Programs', why is ADN Paramedic listed?" A
     plausible program name is exactly what made her ask: it read as ours
     having got her programs wrong. Dinesh kept the empty state (the dev
     team needs to see it) and asked for a name that cannot be mistaken for
     one they teach. A REAL name was the other option and is worse — "PN
     Embedded, 0 courses" beside the real one reads as her data lost. So it
     says what it is, and #43 and #44 say it is not a real program. */
  Example: [[], [], []],

  /* 🔴 NUR 209 LEFT THIS ARRAY on 2026-09-15 — it is `TRANSITION_BRIDGE`
     above. What remains is ADN's semesters four and five, which is what a
     Mobility student actually sits. */
  Transition: [["NUR 211", "BIO 220"], ["NUR 221", "HUM ELE"]],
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
    3: "Eligible to apply to sit for the NCLEX-PN and leave as an LPN after this semester.",
    5: "Eligible to apply to sit for the NCLEX-RN.",
  },
  PN: {
    1: "Eligible for the Nursing Assistant Certification Exam after this semester.",
    3: "Eligible to apply to sit for the NCLEX-PN.",
  },
  /* Keyed by the number shown on screen, so this moved from 3 to 5 with the
     numbering. It is the same semester it always was — the last one. */
  Transition: { 5: "Eligible to apply to sit for the NCLEX-RN." },
};

export const PASS_MARK = { nursing: 75, academic: 70 };

export const isNursing = (code) => COURSES[code]?.nursing === true;

export function semestersFor(program) {
  return CURRICULUM[program] ?? null;
}

/* ── 🆕 WHICH LIST A PROGRAM AND TRACK RUN — Betty, design review Q1 ─────
   Programs are ADN and PN now; Mobility/Transition is a track of ADN. The
   three lists above keep their names, and this is the one rule from a
   cohort (or a student) to its list — Setup, the Tracker and the grades tab
   all read it:

     ADN · Mobility/Transition   → Transition   NUR 209, then semesters 4–5
     ADN · any other track       → RN           the five-semester list
     PN                          → PN
     Example                     → Example      the empty demo program */
export const MOBILITY = "Mobility/Transition";

export const curriculumOf = (programme, track) =>
  track === MOBILITY ? "Transition" : programme === "ADN" ? "RN" : programme;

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

     ⚠️ A fourth entry, `20264220`, was here until the render pass: no student
     has that id. Dead demo data is worse than none, because the shape it was
     meant to prove goes untested while looking tested. Every id below is
     checked against ALL_STUDENTS by the render test. */
  20274378: { "NUR 113": { grade: "D", term: "Fall 2025" } }, // Corinne Adebayo, RN
  20255309: { "NUR 211": { grade: "F", term: "Spring 2024" } }, // Lucinda Ashcombe, RN
  20264231: { "BIO 202": { grade: "D", term: "Spring 2026" } }, // Marguerite Pell, PN
};

/* ── COURSE WITHDRAWALS, AND THE RULE THAT READS ACROSS THEM ─────────────
   Client Q20 = A, answered 2026-09-09: "warn us as soon as a student reaches a
   second course withdrawal in a different semester." From her handbook —

     "Withdrawing from a course in two separate semesters results in
      non-progression."

   ── THIS IS A COURSE WITHDRAWAL, NOT A PROGRAM ONE ────────────────────
   And that distinction is why the answer needed anything built at all. The
   twelve events in events.js model a student LEAVING: Start withdrawal, then
   Complete withdrawal, which is the client's pale-peach → yellow pair off
   their COLOR CODES worksheet. Dropping ONE course while staying in the
   program is a different act, it has no event, and until Q20 it had nowhere
   in this system to live. It belongs in the grid as a cell value — a `W`
   alongside the letter grades and the `I` that TR3 already accepts — which is
   also where the client records it today.

   ── WHY THE RULE IS EASY TO BUILD WRONG ─────────────────────────────────
   "Two separate semesters" is doing real work, and the obvious implementation
   — count the withdrawals, warn at two — is wrong. Two withdrawals in the SAME
   semester do not trigger it. Imogen Castellanos below is that case and she is
   in the demo data on purpose: she has two and must NOT warn, so a rule that
   counts rows instead of semesters fails visibly rather than quietly.

   Nobody would catch this by looking. It is the kind of rule that spans terms,
   which means the person recording the second withdrawal is looking at a
   different screen from the one showing the first — her own words for it were
   "it is easy to miss", and that is exactly why she asked for the warning.

   ── AND IT IS A WARNING, NOT A BAR ──────────────────────────────────────
   The handbook says non-progression RESULTS. This system says it has happened
   and leaves the decision where Q7 and Q21 already put it: with the Director
   of Nursing Programs and the Associate Dean. Consistent with the
   reinstatement bars, which warn for the same reason.

   ⚠️ #8 IS WHERE THIS FINALLY LANDS. The grid is where a `W` is typed, so the
   grid is where the warning has to appear at the moment it becomes true — a
   row flag, next to the row status colour. Reserved, not built: #8 has not
   been designed yet, and the flag is listed in its notes rather than guessed
   at here. */
/* ── 🆕 EXEMPT FROM NUR 209 — Betty, design review Q1, 2026-09-28 ────────
   "We list all students in the mobility cohort whether or not they are
   required to take NUR 209. For those who are not required, we put 'Exempt'
   in the NUR 209 course grade spot. I suppose we could put an 'E' to denote
   that they were exempt. Let me know your thoughts."

   🔑 Yes — an "E", in the NUR 209 cell and nowhere else. It is not a grade:
   it does not pass or fail anything, and it is not a blank waiting for one.
   The student is on the cohort's list with the others, as she wants, and the
   one cell says why there is no grade in it.

   ⚠️ DEMO — which students are exempt is invented. Two in 0527 Mobility/
   Transition (on the bridge now), three in 0525, which has graduated. */
export const NUR209_EXEMPT = new Set([
  "20274630", // Amara Falkenrath, 0527
  "20274658", // Eloise Whitlock, 0527
  "20255589", // Rosalind Ibori, 0525
  "20255617", // Verity Falkenrath, 0525
  "20255645", // Zora Whitlock, 0525
]);

export const COURSE_WITHDRAWALS = {
  /* TRIGGERS — two courses, two different semesters. */
  20274427: {
    name: "Bennett Reyes",
    courses: {
      "MTH 100": { semester: 1, term: "Fall 2025" },
      "PSY 210": { semester: 2, term: "Spring 2026" },
    },
  },
  /* TRIGGERS — the second program, so the Dashboard row is never a
     one-name row that only proves the singular case. */
  20264287: {
    name: "Lorne Yates",
    courses: {
      "MTH 100": { semester: 1, term: "Spring 2026" },
      "BIO 202": { semester: 2, term: "Summer 2026" },
    },
  },
  /* DOES NOT TRIGGER — two withdrawals, ONE semester. The handbook's rule is
     about separate semesters and she is the proof that this code reads it that
     way. Delete her and the rule still looks correct while being wrong. */
  20274476: {
    name: "Imogen Castellanos",
    courses: {
      "ENG 101": { semester: 2, term: "Spring 2026" },
      "PSY 210": { semester: 2, term: "Spring 2026" },
    },
  },
  /* DOES NOT TRIGGER — one withdrawal. The ordinary case, and the one that
     must stay silent: a single withdrawal is not a problem and warning about
     it would train everyone to ignore the warning that matters. */
  20274434: {
    name: "Carys Nakamura",
    courses: { "SPH 106": { semester: 3, term: "Summer 2026" } },
  },
};

/* Flat, and ordered by the semester it happened in — a list a person reads
   top to bottom as a sequence, which is what makes "two separate semesters"
   self-evident on screen instead of asserted. */
export function courseWithdrawals(student) {
  const row = COURSE_WITHDRAWALS[student?.id];
  if (!row) return [];
  return Object.entries(row.courses)
    .map(([code, w]) => ({ code, ...w, nursing: isNursing(code) }))
    .sort((a, b) => a.semester - b.semester);
}

/* Null when the handbook's bar has not been reached, which lets every caller
   ask without first counting anything. DISTINCT SEMESTERS is the test — see
   Imogen above. */
export function nonProgressionWatch(student) {
  const withdrawals = courseWithdrawals(student);
  const semesters = [...new Set(withdrawals.map((w) => w.semester))].sort();
  if (semesters.length < 2) return null;
  return { withdrawals, semesters };
}

/* The students the rule has fired for, from the data alone. The Dashboard
   needs this and cannot reach ALL_STUDENTS — `students/demoData.js` imports
   `cohorts/demoData.js`, which imports `dashboard/demoData.js` — so the name
   is carried in the record above rather than looked up. The render test checks
   each id and name against ALL_STUDENTS, which is the guard that stopped a
   dead id living in PRIOR_ATTEMPTS. */
export function nonProgressionStudents() {
  return Object.entries(COURSE_WITHDRAWALS)
    .filter(
      ([, row]) =>
        new Set(Object.values(row.courses).map((w) => w.semester)).size >= 2,
    )
    .map(([id, row]) => ({ id, name: row.name }));
}

/* ── THE STATE OF ONE CELL ───────────────────────────────────────────────
     passed      a letter at or above the mark for that KIND of course
     failed      a letter below it — Client Q1: "we enter the failing grade
                 and color the row red"
     incomplete  an `I` with a ~30-day deadline (Client Q14 = B: not counted
                 in Ended until it resolves)

   ⚠️ AN EXCEPTION IS NOT PINNED TO THE SEMESTER NOW RUNNING, and that changed
   on 2026-09-09 with Client Q18 = A. A ~30-day Incomplete deadline taken off
   an August term close lands in September, by which time the term has closed
   and the student is sitting in the next one. Their `I` belongs to the term
   they earned it in — that is the whole point of Q18, since it is THAT term's
   Ended which gets restated — so the state is set wherever the course sits, up
   to and including the semester they have reached. Before this the match also
   required `semester === reached`, and a closed-term Incomplete rendered as a
   PASS: a grade the student had not been given.
     withdrawn   a `W` — dropped the course, stayed in the program. Two of
                 these in separate semesters is non-progression (Client Q20)
     current     the term is running, no grade yet
     ahead       the cohort has not reached this semester
     exempt      "E" in NUR 209 — a Mobility/Transition student not
                 required to take the bridge (Betty, design review Q1)

   🔴 THE BRIDGE IS IN THE RECORD NOW — 2026-09-28. A Mobility/Transition
   record used to be only semesters 4 and 5, numbered 1 and 2, and NUR 209
   appeared nowhere: not on the student's grades tab, and blank for everyone
   on the Tracker. Worse, the cohort's position was read as a block — a
   cohort ON the bridge (position 1) showed NUR 211 as the course running.
   Betty's design review put 0527 on NUR 209, which made all three visible.

   So a Transition record is three blocks, in the order they are sat:

     position 1   the bridge, NUR 209        `semester: 0`, `bridge: true`
     position 2   semester 4                 `semester: 4`
     position 3   semester 5                 `semester: 5`

   `semester` is the college's number (what a heading prints) and
   `position` is where the run is (what `reached` and `entrySemester`
   compare against). Every other program has the two equal. */
export function gradeRecord(student) {
  /* The course list the student's program and TRACK run — a Mobility/
     Transition student is on the Transition list, not the full ADN one. */
  const program = curriculumOf(student.program, student.track);
  const list = semestersFor(program);
  if (!list) return null;

  const transition = program === "Transition";
  const semesters = transition ? [TRANSITION_BRIDGE, ...list] : list;
  const shownAt = (i) =>
    transition ? (i === 0 ? 0 : firstSemester(program) + i - 1) : i + 1;

  const graduated = student.status === "graduated";
  const gone = ["withdrew", "optedtemp", "optedperm"].includes(student.status);
  const reached = graduated ? semesters.length : (student.semester ?? 1);
  const entryAt =
    student.membership === "reinstated" ? (student.entrySemester ?? 1) : 1;

  const exceptionCourse = courseInNote(student.note);
  const priors = PRIOR_ATTEMPTS[student.id] ?? {};
  const withdrawn = COURSE_WITHDRAWALS[student.id]?.courses ?? {};

  return semesters.map((codes, i) => {
    /* The position in the run — what `reached` and `entryAt` are. */
    const position = i + 1;
    const semester = position;
    const bridge = transition && i === 0;
    /* ⚠️ THE BLOCK HAS TO CARRY THIS, NOT JUST ITS COURSES. Every course in
       here was already marked `prior`, and the tab still told the reader the
       opposite: its header counts PASSED courses, a prior course is not
       passed, so a semester this student finished announced "Not yet taken"
       — the same four words a semester they have not reached uses. Betty
       found it on 2026-09-12: "where are the grades from his previous two
       semesters? I didn’t see them." She was reading the header, and the
       header was wrong.

       The cohort travels with it because the answer to "where are they" is a
       PLACE, and the block is the only thing that knows the semester is
       behind the student rather than ahead of them. */
    const before = semester < entryAt;
    return {
      /* The college's number — 0 for the bridge — and the label a heading
         prints. `position` is kept beside it for anything that compares. */
      semester: shownAt(i),
      position,
      bridge,
      label: bridge ? "The bridge" : `Semester ${shownAt(i)}`,
      prior: before,
      priorCohort: before ? (student.originalCohort ?? null) : null,
      note: SEMESTER_NOTE[program]?.[shownAt(i)] ?? null,
      credits: codes.reduce((n, c) => n + (COURSES[c]?.credits ?? 0), 0),
      courses: codes.map((code) => {
        const nursing = isNursing(code);
        let state;
        let grade = null;

        if (bridge && NUR209_EXEMPT.has(student.id)) {
          /* "E" — not required to take NUR 209. Before `ahead`: it is true
             from the day they join the cohort, not once the term ends. */
          state = "exempt";
          grade = "E";
        } else if (semester > reached) state = "ahead";
        else if (semester < entryAt) {
          /* Client Q7: passing reinstatement testing means "those semesters
             count as completed". So a reinstated student's earlier terms are
             complete — just not with this cohort, and not with a grade this
             system holds. */
          state = "prior";
        } else if (withdrawn[code]) {
          /* BEFORE the exception branch, and ahead of `passed`, because a
             withdrawal is a recorded outcome for this course and the fallback
             would otherwise hand the student a letter grade for a course they
             did not finish. It sits after `ahead` and `prior` because those
             are about whether the cell exists at all. */
          state = "withdrawn";
          grade = "W";
        } else if (exceptionCourse === code && semester <= reached) {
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

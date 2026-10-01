import { gradeRecord, isNursing, courseInNote } from "./courses";
import { ALL_COHORTS } from "../cohorts/demoData";

const COHORTS = ALL_COHORTS.filter((c) => c.status === "flight");

/* ============================================================================
   THE TWELVE EVENTS — what can happen to a student, and what each one does

   #18 is one drawer, twelve events. This file is the part that makes that
   possible: every event declares what it needs, when it is even POSSIBLE, and
   what it will do to the student's timeline and their cohort's figures. The
   drawer renders it; it does not decide it.

   ── THE DESIGN IS THE AVAILABILITY RULES ────────────────────────────────
   A drawer offering all twelve to everybody is a drawer that will be used to
   resolve an Incomplete a student does not have, withdraw someone who already
   left, or graduate a student in semester 2. Those records cannot be undone —
   the client's world has no reversal, only a correcting event afterwards — so
   the cheapest place to stop them is before the form opens.

   So each event answers `available(student)`: `true`, or a SENTENCE saying why
   not. The drawer shows the impossible ones greyed WITH that sentence rather
   than hiding them, because a missing option teaches nothing and an explained
   one teaches the rule.

   ── AND THE IMPACT IS TWO HALVES, NOT ONE ───────────────────────────────
   The page list asks for "what this does to their timeline AND their cohort's
   numbers". They are genuinely different questions and the second is the one
   nobody can work out in their head — this is where the client's own answers
   land:

     Q14  an Incomplete comes OUT of the term's Ended until it resolves
     Q18  and goes BACK INTO IT when it does — the closed term is restated
     Q16  a reinstated student's completion belongs to their ORIGINAL cohort
     Q6   the handbook's three reinstatement bars
     Q7   passing reinstatement testing completes those semesters
     Q21  those bars WARN — the Director decides exceptions

   ✅ NOTHING IN THIS FILE IS WAITING ON BETTY ANY MORE. Two events were, and
   both were answered on 2026-09-09: Resolve Incomplete (Q18 = A, the closed
   term is restated) and Reinstate (Q21 = B, warn and let the Director
   through). Both now state what WILL happen rather than that we do not know.

   ⚠️ AND ANSWERING Q18 EXPOSED A DEFECT IN THE EVENT IT ANSWERED. Resolve
   Incomplete told the reader that a FAILING resolution left them "Still not
   counted" in Ended. It does not. `held` in termBoundary.js is the set whose
   rule carries `counts: false`, and only `incomplete` carries it — a student
   who resolves as `nursing` or `academic` is counted like anyone else, because
   they are still in the cohort and a repeat is not an exit. Both outcomes
   restate the term by exactly the same amount; what differs is whether they
   advance or retake. See the worked figures in termBoundary.js.
   ========================================================================= */

const GONE = ["withdrew", "optedtemp", "optedperm"];

const state = (student) => {
  const cohort = student.cohort ?? null;
  const graduated = student.status === "graduated";
  const gone = GONE.includes(student.status);
  return {
    cohort,
    graduated,
    gone,
    placed: Boolean(cohort),
    running: Boolean(cohort) && cohort.status === "flight" && !graduated && !gone,
    withdrawing: student.status === "withdrawing",
    incomplete: student.status === "incomplete",
    failed: student.status === "nursing" || student.status === "academic",
    finalSemester: Boolean(cohort) && cohort.semester === cohort.of,
  };
};

/* The courses a student could plausibly be marked against: the ones in the
   semester they are actually sitting in. Offering all fourteen would invite
   recording a semester-1 failure for a semester-4 student, which is the class
   of defect the course document already caught seven of. */
export function coursesThisSemester(student, { nursingOnly, academicOnly } = {}) {
  const record = gradeRecord(student);
  if (!record) return [];
  /* `current` FIRST, and the order matters since Q18. A student carrying an
     Incomplete from a term that has closed has an `incomplete` cell in an
     EARLIER block than the one they are sitting in — searching the three
     states together would find that older block and offer semester 2's courses
     to a student in semester 3. The semester now RUNNING is what a new event
     is recorded against; the closed one is history. */
  const block =
    record.find((b) => b.courses.some((c) => c.state === "current")) ??
    record.find((b) =>
      b.courses.some((c) => c.state === "incomplete" || c.state === "failed"),
    );
  const courses = (block ?? record[record.length - 1])?.courses ?? [];
  return courses
    .filter((c) => {
      if (nursingOnly) return isNursing(c.code);
      if (academicOnly) return !isNursing(c.code);
      return true;
    })
    .map((c) => ({ value: c.code, label: c.code, hint: c.name }));
}

/* A student's outstanding Incomplete, taken from the note the client writes —
   "NUR 211 · due Oct 9". It is the only place the demo data says WHICH course
   an Incomplete belongs to. */
export const openIncomplete = (student) =>
  student.status === "incomplete" ? courseInNote(student.note) : null;

/* ── WHICH TERM AN INCOMPLETE BELONGS TO ─────────────────────────────────
   Not necessarily the one the student is sitting in. A ~30-day deadline off an
   August term close falls in September, by which time that term has closed and
   they are in the next one — the ordinary case, and the whole reason Q18 was
   asked. The Incomplete belongs to the term the COURSE is in, because that is
   the term whose Ended is short.

   Returns null when there is no open Incomplete, so callers can ask without
   checking status first. */
export function incompleteTerm(student) {
  const code = openIncomplete(student);
  if (!code) return null;

  const record = gradeRecord(student);
  const block = record?.find((b) => b.courses.some((c) => c.code === code));
  if (!block) return null;

  const now = student.cohort?.semester ?? student.semester ?? block.position ?? block.semester;
  /* Positions, not the printed number — see `gradeRecord` (a Transition
     block carries both since 2026-09-28). */
  const at = block.position ?? block.semester;
  return { semester: at, course: code, closed: at < now };
}

/* ── REINSTATEMENT ELIGIBILITY — the handbook's three bars ────────────────
   From the client's own course document, read 2026-09-08:

     "must apply for reinstatement within one (1) year from the term of
      non-progression"
     "Students dismissed for disciplinary reasons and/or unsafe client care
      are ineligible for reinstatement"
     "Students who are unsuccessful in the FIRST semester must apply as a
      new student"

   ✅ THEY WARN, AND THAT IS NOW THE CLIENT'S ANSWER. Q21 asked whether the
   system should stop a reinstatement in these cases or only warn. She said B:
   "there may be exceptions the Director decides case by case" — which is Q7's
   answer seen from a different side, since Q7 already put the decision with
   the Director of Nursing Programs and the Associate Dean.

   So the holding position turns out to have been the right one, and nothing
   here changes. Recorded rather than left silent, because "we guessed and were
   lucky" and "the client confirmed it" are different states, and only one of
   them means a future reader can stop wondering. */
export function reinstatementBars(student) {
  const bars = [];
  const from = student.entrySemester ?? student.cohort?.semester ?? null;

  if (student.exitedFrom === 1 || from === 1) {
    bars.push(
      "They were unsuccessful in the first semester, so the handbook says they must apply as a new student rather than be reinstated.",
    );
  }
  if (student.status === "optedperm") {
    bars.push("They opted out permanently.");
  }
  return bars;
}

/* ── THE BEFORE-AND-AFTER HELPERS ────────────────────────────────────────
   Written in the reader's vocabulary, not the data's. "Opted out —
   temporarily" is the client's own wording off their COLOR CODES worksheet;
   `optedtemp` is ours, and nobody outside this repo has agreed to it. */
const STATUS_WORDS = {
  active: "Active",
  incomplete: "Incomplete",
  nursing: "Unsuccessful — nursing",
  academic: "Unsuccessful — academic",
  withdrawing: "Withdrawal in process",
  withdrew: "Withdrew",
  optedtemp: "Opted out — temporarily",
  optedperm: "Opted out — permanently",
  graduated: "Graduated",
  unassigned: "Not yet assigned",
};
const statusLabel = (key) => STATUS_WORDS[key] ?? "—";

const cohortLabel = (c) =>
  [`${c.code} ${c.program}`, c.track, c.site].filter(Boolean).join(" · ");

const cohortName = (id) => {
  const c = COHORTS.find((x) => x.id === id);
  return c ? cohortLabel(c) : "—";
};

/* Their worksheets write "Sep 5, 2026", so a date shown back to them should
   look the same rather than like the ISO value the input holds. */
const prettyish = (iso) => {
  if (!iso) return "—";
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return String(iso);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const EVENTS = [
  /* ── GRADES ──────────────────────────────────────────────────────────── */
  {
    key: "unsuccessful-nursing",
    landsOn: "grades",
    transition: (s, v) => [
      ["Status", statusLabel(s.status), "Unsuccessful — nursing"],
      ["Course", v.course ?? "—", "recorded as unsuccessful"],
      ["At the next term close", "Advances", "Repeats the semester"],
    ],
    group: "grade",
    label: "Mark unsuccessful — nursing course",
    hint: "Breaks the cohort sequence. They repeat the semester.",
    status: "nursing",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort, so there is no course to mark.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have left the cohort.";
      return true;
    },
    fields: [{ key: "course", label: "Nursing course", type: "course", nursingOnly: true, required: true }],
    impact: (s) => ({
      timeline: "Recorded as unsuccessful in a nursing course.",
      cohort: [
        ["With exceptions", "+1"],
        ["At term close", "REPEATS the semester — still counted in Ended"],
      ],
      note: "A nursing failure gates the sequence, so #12 Advance will default them to repeating rather than moving on.",
    }),
  },
  {
    key: "unsuccessful-academic",
    landsOn: "grades",
    transition: (s, v) => [
      ["Status", statusLabel(s.status), "Unsuccessful — academic"],
      ["Course", v.course ?? "—", "recorded as unsuccessful"],
      ["At the next term close", "Advances", "Still advances"],
    ],
    group: "grade",
    label: "Mark unsuccessful — academic course",
    hint: "Does not gate the nursing sequence. They still advance.",
    status: "academic",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort, so there is no course to mark.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have left the cohort.";
      return true;
    },
    fields: [{ key: "course", label: "Academic course", type: "course", academicOnly: true, required: true }],
    impact: () => ({
      timeline: "Recorded as unsuccessful in an academic course.",
      cohort: [
        ["With exceptions", "+1"],
        ["At term close", "ADVANCES — academic courses are taken out of order"],
      ],
      note: "Tracked separately from a nursing failure because the consequence differs — this one does not hold up the nursing sequence.",
    }),
  },
  {
    key: "record-incomplete",
    landsOn: "grades",
    transition: (s, v) => [
      ["Status", statusLabel(s.status), "Incomplete"],
      ["Course", v.course ?? "—", `I · due ${prettyish(v.deadline)}`],
      ["This term's Ended", "Counted", "Not counted until it resolves"],
    ],
    group: "grade",
    label: "Record Incomplete",
    hint: "Carries a resolution deadline, usually about 30 days.",
    status: "incomplete",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have left the cohort.";
      if (x.incomplete) return "They already have an unresolved Incomplete.";
      return true;
    },
    fields: [
      { key: "course", label: "Course", type: "course", required: true },
      { key: "deadline", label: "Resolution deadline", type: "date", required: true, hint: "The date the work is due." },
    ],
    impact: () => ({
      timeline: "An Incomplete is recorded, with its deadline.",
      cohort: [
        ["With exceptions", "+1"],
        ["This term's Ended", "−1 until it resolves"],
      ],
      note: "Client Q14: a student carrying an unresolved Incomplete is not counted in Ended until it is finished. They still advance — the figure is provisional, not the student. Q18 = A completes it: when the work is done they go back into THIS term's Ended, even if it has closed by then, and the term is restated.",
    }),
  },
  {
    key: "resolve-incomplete",
    landsOn: "grades",
    /* FOUR ROWS, AND THE THIRD ONE WAS WRONG. It read "Still not counted" on
       the failing branch, which conflated being counted with passing — see the
       defect note at the top of this file. Both outcomes are counted; the row
       that actually differs between them is the fourth, which is why it now
       exists. And under Q18 the term being restated may not be the one the
       student is sitting in, so the row names it. */
    transition: (s, v) => {
      const term = incompleteTerm(s);
      const nursing = isNursing(openIncomplete(s));
      const where = term?.closed
        ? `Semester ${term.semester}'s Ended`
        : "This term's Ended";
      return [
        ["Status", "Incomplete", v.outcome === "failed" ? "Unsuccessful" : "Active"],
        [
          "Course",
          openIncomplete(s) ?? "—",
          v.outcome === "failed" ? "recorded as unsuccessful" : "grade stands",
        ],
        [
          where,
          "Not counted",
          term?.closed ? "Counted — the term is restated" : "Counted again",
        ],
        [
          "At the next term close",
          "Advances",
          v.outcome === "failed" && nursing ? "Repeats the semester" : "Advances",
        ],
      ];
    },
    group: "grade",
    label: "Resolve Incomplete",
    hint: "The outstanding work has been finished.",
    status: null,
    available: (s) =>
      s.status === "incomplete"
        ? true
        : "They have no unresolved Incomplete to resolve.",
    fields: [
      {
        key: "outcome",
        label: "Outcome",
        type: "choice",
        required: true,
        options: [
          { value: "passed", label: "Passed", hint: "the grade stands" },
          { value: "failed", label: "Not passed", hint: "becomes unsuccessful" },
        ],
      },
    ],
    impact: (s, v) => {
      const term = incompleteTerm(s);
      const nursing = isNursing(openIncomplete(s));
      const failed = v.outcome === "failed";
      const closed = Boolean(term?.closed);
      const where = closed ? `Semester ${term.semester}'s Ended` : "This term's Ended";

      return {
        timeline: failed
          ? "The Incomplete resolves as unsuccessful."
          : "The Incomplete resolves and the grade stands.",
        /* `+1` ON BOTH BRANCHES. The old version moved Ended only when the
           student passed, and that was the defect: being counted is not the
           same as passing. What the outcome changes is the LAST row. */
        cohort: [
          ["With exceptions", failed ? "unchanged — it becomes a course failure" : "−1"],
          [where, "+1 — they are counted again"],
          ...(closed
            ? [["That term's progression %", "restated — it goes up"]]
            : []),
          [
            "At the next term close",
            failed && nursing ? "REPEATS the semester" : "advances",
          ],
        ],
        note: closed
          ? "Client Q18 = A: the student goes back into the term that has already closed, so that term's Ended and progression % are restated. It does not touch the next term's Started — they were in that classroom either way."
          : "Client Q14: they were held out of Ended while the Incomplete was open. Resolving it puts them back, whichever way it resolves.",
      };
    },
  },
  {
    key: "grade-appeal",
    landsOn: "grades",
    transition: (s, v) => [
      [
        "Status",
        statusLabel(s.status),
        v.outcome === "upheld" ? "Active" : statusLabel(s.status),
      ],
      [
        "The grade",
        "As recorded",
        v.outcome === "upheld" ? "Changed — both attempts stay visible" : "Unchanged",
      ],
    ],
    group: "grade",
    label: "Apply grade appeal outcome",
    hint: "The result of an appeal against a recorded grade.",
    status: null,
    available: (s) =>
      state(s).failed
        ? true
        : "There is no unsuccessful grade to appeal.",
    fields: [
      {
        key: "outcome",
        label: "Appeal outcome",
        type: "choice",
        required: true,
        options: [
          { value: "upheld", label: "Upheld", hint: "the grade is changed" },
          { value: "denied", label: "Denied", hint: "the grade stands" },
        ],
      },
    ],
    impact: (s, v) => ({
      timeline:
        v.outcome === "upheld"
          ? "The appeal is upheld and the grade is changed."
          : "The appeal is denied and the grade stands.",
      cohort:
        v.outcome === "upheld"
          ? [["With exceptions", "−1"]]
          : [["With exceptions", "unchanged"]],
      note: "Client Q3: the new grade replaces the old one, but both attempts stay visible on their record.",
    }),
  },

  /* ── LEAVING ─────────────────────────────────────────────────────────── */
  {
    key: "start-withdrawal",
    landsOn: "timeline",
    transition: (s) => [
      ["Status", statusLabel(s.status), "Withdrawal in process"],
      ["On the roster", "Yes", "Yes — until it completes"],
      ["At the next term close", "Advances", "Cannot advance"],
    ],
    group: "leaving",
    label: "Start withdrawal",
    hint: "Begins the process. They stay on the roster until it completes.",
    status: "withdrawing",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have already left.";
      if (x.withdrawing) return "A withdrawal is already in process.";
      return true;
    },
    fields: [],
    impact: () => ({
      timeline: "A withdrawal is started.",
      cohort: [
        ["With exceptions", "+1"],
        ["Active students", "unchanged — they are still on the roster"],
        ["At term close", "CANNOT advance until this is finished or cancelled"],
      ],
    }),
  },
  {
    key: "complete-withdrawal",
    landsOn: "timeline",
    transition: (s) => [
      ["Status", "Withdrawal in process", "Withdrew"],
      ["On the roster", "Yes", "Left — the record stays"],
      ["Cohort's active students", "Counted", "−1"],
    ],
    group: "leaving",
    label: "Complete withdrawal",
    hint: "Finishes a withdrawal that is already in process.",
    status: "withdrew",
    available: (s) =>
      s.status === "withdrawing"
        ? true
        : "No withdrawal is in process for this student.",
    fields: [],
    impact: (s) => ({
      timeline: "The withdrawal completes. They have left the cohort.",
      cohort: [
        ["Active students", "−1"],
        ["With exceptions", "−1"],
        ["This term's Ended", "−1"],
        ["Census denominator", "unchanged — it was frozen at the census date"],
      ],
      note: "They stay on the roster and in every history for good. Leaving changes their status, never their record.",
    }),
  },
  {
    key: "opt-out-temporary",
    landsOn: "timeline",
    transition: (s, v) => [
      ["Status", statusLabel(s.status), "Opted out — temporarily"],
      ["Intended return", "—", v.returnTerm ?? "—"],
      ["Cohort's active students", "Counted", "−1"],
    ],
    group: "leaving",
    label: "Opt out — temporary",
    hint: "They intend to return in a named term.",
    status: "optedtemp",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have already left.";
      if (x.withdrawing)
        return "A withdrawal is already in process. Finish or cancel it first.";
      return true;
    },
    fields: [
      { key: "returnTerm", label: "Intended return term", type: "term", required: true },
    ],
    impact: () => ({
      timeline: "They opt out, with the term they intend to return in.",
      cohort: [
        ["Active students", "−1"],
        ["This term's Ended", "−1"],
      ],
      note: "The intended return term is what makes them findable later. Without it a temporary opt-out is a permanent one nobody has admitted to.",
    }),
  },
  {
    key: "opt-out-permanent",
    landsOn: "timeline",
    transition: (s) => [
      ["Status", statusLabel(s.status), "Opted out — permanently"],
      ["Cohort's active students", "Counted", "−1"],
    ],
    group: "leaving",
    label: "Opt out — permanent",
    hint: "They are not returning.",
    status: "optedperm",
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have already left.";
      if (x.withdrawing)
        return "A withdrawal is already in process. Finish or cancel it first.";
      return true;
    },
    fields: [],
    impact: () => ({
      timeline: "They opt out permanently.",
      cohort: [
        ["Active students", "−1"],
        ["This term's Ended", "−1"],
      ],
    }),
  },

  /* ── MOVING ──────────────────────────────────────────────────────────── */
  {
    key: "reinstate",
    landsOn: "timeline",
    transition: (s, v) => [
      ["Cohort", s.cohort ? cohortLabel(s.cohort) : "None", cohortName(v.cohort)],
      ["Entering at", "—", v.entrySemester ? `Semester ${v.entrySemester}` : "—"],
      ["How they joined", "Original intake", "Reinstated"],
      [
        "Completion rate counts toward",
        s.originalCohort ?? (s.cohort ? cohortLabel(s.cohort) : "—"),
        "Unchanged — their original cohort",
      ],
    ],
    group: "moving",
    label: "Reinstate student",
    hint: "Back into their own cohort, or a later one.",
    status: "reinstated",
    available: (s) => {
      const x = state(s);
      if (x.graduated) return "They have graduated.";
      if (x.running) return "They are already active in a cohort.";
      if (s.status === "unassigned")
        return "They have never been in a cohort, so there is nothing to reinstate them to. Place them instead.";
      return true;
    },
    fields: [
      { key: "cohort", label: "Reinstate into", type: "cohort", required: true },
      { key: "entrySemester", label: "Entering at semester", type: "semester", required: true },
    ],
    impact: (s, v) => ({
      timeline: "They are reinstated, and the cohort they started in stays linked to them for good.",
      cohort: [
        ["New cohort — active students", "+1"],
        ["New cohort — completion rate", "NOT counted"],
        ["Original cohort — completion rate", "still theirs"],
      ],
      note: "Client Q16: a reinstated student's completion counts toward the cohort they originally started in, never the one they graduate with. That is why both cohorts stay on their record.",
    }),
  },
  {
    key: "transfer-cohort",
    landsOn: "timeline",
    transition: (s, v) => [
      ["Cohort", s.cohort ? cohortLabel(s.cohort) : "None", cohortName(v.cohort)],
      [
        "Completion rate counts toward",
        s.originalCohort ?? (s.cohort ? cohortLabel(s.cohort) : "—"),
        "Unchanged — the cohort they started in",
      ],
    ],
    group: "moving",
    label: "Transfer cohort",
    hint: "Move an active student to a different cohort.",
    status: null,
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort to transfer from.";
      if (x.graduated) return "They have graduated.";
      if (x.gone) return "They have left the cohort.";
      if (x.withdrawing)
        return "A withdrawal is already in process. Finish or cancel it first.";
      return true;
    },
    fields: [{ key: "cohort", label: "Transfer to", type: "cohort", required: true }],
    impact: () => ({
      timeline: "They move to another cohort, and both appear on their record.",
      cohort: [
        ["Old cohort — active students", "−1"],
        ["New cohort — active students", "+1"],
        ["Completion rate", "stays with the cohort they started in"],
      ],
    }),
  },
  {
    key: "graduate",
    landsOn: "timeline",
    transition: (s, v) => [
      ["Status", statusLabel(s.status), "Graduated"],
      ["Completion date", "—", prettyish(v.completionDate)],
      [
        "Finished",
        "—",
        v.timing === "late" ? "Beyond the advertised length" : "On time",
      ],
      [
        "Counts toward",
        "—",
        s.membership === "reinstated"
          ? "Their ORIGINAL cohort's completion rate"
          : "This cohort's completion rate",
      ],
    ],
    group: "moving",
    label: "Graduate student",
    hint: "Only from the final semester of their program.",
    status: null,
    available: (s) => {
      const x = state(s);
      if (!x.placed) return "They are not in a cohort.";
      if (x.graduated) return "They have already graduated.";
      if (x.gone) return "They have left the cohort.";
      if (!x.finalSemester)
        return `They are in semester ${x.cohort.semester} of ${x.cohort.of}. Graduating happens from the last one.`;
      return true;
    },
    fields: [
      { key: "completionDate", label: "Completion date", type: "date", required: true },
      {
        key: "timing",
        label: "Finished",
        type: "choice",
        required: true,
        options: [
          { value: "ontime", label: "On time", hint: "within the advertised length" },
          { value: "late", label: "Beyond the advertised length", hint: "counts as late" },
        ],
      },
    ],
    impact: (s) => ({
      timeline: "They graduate, and the cohort they finish with is recorded.",
      cohort:
        s.membership === "reinstated"
          ? [
              ["Graduates", "+1"],
              ["This cohort's completion rate", "NOT counted — they joined by reinstatement"],
              ["Original cohort's completion rate", "+1"],
            ]
          : [
              ["Graduates", "+1"],
              ["Completion rate", "+1 against the census intake"],
            ],
      note:
        s.membership === "reinstated"
          ? "Client Q16 again: they walk with this cohort, but the rate they count toward is their original one."
          : "On time versus late cannot be worked out afterwards — it depends on the program's advertised length when they started.",
    }),
  },
];

export const EVENT_GROUPS = [
  { key: "grade", label: "Grades and coursework" },
  { key: "leaving", label: "Leaving the program" },
  { key: "moving", label: "Moving between cohorts" },
];

export const ALL_EVENTS = EVENTS;

export const eventByKey = (key) => EVENTS.find((e) => e.key === key) ?? null;

/* Each event with its availability resolved for this student, so the drawer
   renders a decision rather than making one. */
export function eventsFor(student) {
  return EVENTS.map((e) => {
    const verdict = e.available(student);
    return { ...e, enabled: verdict === true, reason: verdict === true ? null : verdict };
  });
}

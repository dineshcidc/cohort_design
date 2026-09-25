import { ALL_COHORTS, COHORT_DETAIL } from "../../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../../students/demoData";
import { familyOf } from "../../setup/programmes";
/* ⚠️ DEMO FIXTURE — delete this import with the file it names. It supplies
   completion and graduate rows for a year that closed before the demo's own
   cohorts start, and only where the real count came back empty. */
import { acenDemoHistory } from "./acenDemoHistory";
import { acenSubmissionWindow } from "../../../config/acen";

/* ============================================================================
   ACEN — THE FIGURES THIS APP CAN COUNT
   ----------------------------------------------------------------------------
   Step A of screen 2, and deliberately only that: the three numbers the
   college's own records already answer. The NCLEX rate, the two survey
   figures and the faculty's targets are step B, and they are not counted
   anywhere — they are typed, and this file must not grow a place to put them.

   ── 🔴 THREE FIGURES, THREE DIFFERENT PERIODS ───────────────────────────
   🟢 Straight from ACEN's own worked example, for ONE annual report:

       program completion rate    July 1, 2024 – June 30, 2025   academic year
       enrollment                 as of October 13, 2025         one day
       licensure pass rate        calendar year 2024             calendar year

   ⚠️ NONE OF THEM IS THE SAME PERIOD, and that single fact decides the shape
   of the whole screen. A "reporting period" control at the top of the
   worksheet would drive three figures that do not share a period, so at most
   one of them would be answering it — and the other two would move, or fail
   to move, for reasons no reader could see.

   🔑 So there is NO DATE PICKER. Betty picks a YEAR, and every figure states
   the window it was drawn from, in words, beside itself.

   ── THE ARITHMETIC IS NOT NEW, AND THAT IS THE POINT ────────────────────
   Every definition here is already settled elsewhere in this product and is
   read from there rather than re-derived:

     the denominator is the CENSUS headcount, not the roster         (#11)
     `cohort.graduates` is already ON-TIME, ORIGINAL-INTAKE          (#13)
     a reinstated joiner belongs to the cohort they STARTED in       (Q15/Q16)
     "studying now" is the `active` lens, the same one #7 counts     (#32)

   A report that worked out its own completion rate would one day disagree
   with the cohort page it came from, and on an ACEN submission nobody would
   be able to say which was right.
   ========================================================================= */

/* ── THE TWO PERIODS STEP A NEEDS ────────────────────────────────────────
   `label` is what the screen prints under a figure. Written out in full —
   "July 1, 2025 – June 30, 2026", never "AY 25/26" — because the entire job
   of the line is to stop a reader assuming this period is the one above it,
   and an abbreviation gets read as agreeing with its neighbour.

   ⚠️ The licensure year is NOT here. It belongs to a figure this app cannot
   count, so it arrives with the field it labels at step B. A period constant
   sitting here unused would be an invitation to attach it to the wrong
   number. */
export function acenPeriods(year) {
  return {
    /* The academic year that ENDED in the report year. */
    completion: {
      kind: "Academic year",
      label: `July 1, ${year - 1} – June 30, ${year}`,
      from: `${year - 1}-07-01`,
      to: `${year}-06-30`,
      /* 🟢 Betty's own words for the same window — question 19, 2026-09-25:
         "I will report data for the Summer 2025, Fall 2025, and Spring 2026
         semesters." She thinks in semesters, the app stores semesters, and
         the July boundary puts an August graduation in Summer of the year
         before — so the two descriptions agree. */
      terms: [`Summer ${year - 1}`, `Fall ${year - 1}`, `Spring ${year}`],
    },

    /* 🔴 ONE DAY, AND WE CANNOT STAND ON IT. #32 found this first: the app
       stores a semester as "Summer 2026", not as a span of days, so given 13
       October there is no way to say which term it fell in or who was on a
       roster that morning.

       So the count is taken WHEN THE WORKSHEET OPENS and says so. A figure
       quietly labelled with a date it was not taken on is the worst thing
       this screen could produce, and it would be the easiest to miss.

       🔴 AND THE DAY IS NOT OURS TO PRINT — Betty, 2026-09-22. This label read
       "as of October 13, {year}" until now, because October 13 is the date
       ACEN's own worked example carries. Asked whether that day is fixed, she
       answered "No, it is every October for ACEN" — so the MONTH is the rule
       and the day is not.

       ⚠️ A screen printing "October 13" would be asserting a census date the
       college has never confirmed, beside a figure that was not taken on it
       either. So the label names the month and stops.

       🟡 The follow-up (question 15, 2026-09-25) came back with ACEN's
       SUBMISSION window — open October 12, due October 23 — not a census
       day. That window is `submission` below; this label still names the
       month, because no census day has been given. */
    enrolment: {
      kind: "Census date",
      label: `October ${year}`,
      countedToday: true,
    },

    /* ── 🆕 ADDED WITH STEP B, AND IT IS A YEAR BEHIND THE OTHERS ────────
       🔴 The clock that catches people. The 2026 report asks for calendar
       2025 results — a year behind the enrolment census and ending six
       months before it — because the Board's annual report on first-time
       results for a calendar year does not arrive until the following
       January. `licensure.js` already records that timing for the cohort
       screens.

       ⚠️ It was deliberately left out of step A: a period constant with no
       field to label is an invitation to attach it to the wrong number. It
       arrives now because the field it belongs to does. */
    licensure: {
      kind: "Calendar year",
      label: `January 1 – December 31, ${year - 1}`,
      from: `${year - 1}-01-01`,
      to: `${year - 1}-12-31`,
    },

    /* 🆕 WHEN ACEN'S FORM IS OPEN — question 15, 2026-09-25. Not a figure's
       period: it is the two weeks Betty has to type all of them in. `null`
       for a year `config/acen.js` has no entry for, and a screen then prints
       no deadline rather than a guessed one. */
    submission: submissionWindow(year),
  };
}

/* "October 12, 2026" — month first, the list page's convention. Read in UTC
   because a bare "2026-10-23" parses as UTC midnight, and a browser west of
   Greenwich would otherwise print the 22nd. */
const longDate = (iso, withYear = true) =>
  new Date(Date.parse(iso)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });

function submissionWindow(year) {
  const span = acenSubmissionWindow(year);
  if (!span) return null;

  /* 🔑 SIX MONTHS BEFORE THE DEADLINE — the last graduation day whose
     six-month survey can be back before the form closes. Question 19's gap,
     worked out rather than asked again: Spring graduates leave in May, the
     Director emails them in November, and ACEN's form shut in October. */
  const due = new Date(Date.parse(span.due));
  const cutoff = new Date(
    Date.UTC(due.getUTCFullYear(), due.getUTCMonth() - 6, due.getUTCDate()),
  );

  return {
    opens: longDate(span.opens, false),
    due: longDate(span.due),
    dueShort: longDate(span.due, false),
    dueTime: span.dueTime,
    surveyCutoff: longDate(cutoff.toISOString()),
  };
}

/* Which report year a graduation falls into — July starts the next one. Used
   to tell a reader where the cohorts just outside this window went, which is
   the first question an empty completion figure raises. */
export function reportYearOf(when) {
  const parsed = Date.parse(when);
  if (Number.isNaN(parsed)) return null;
  const date = new Date(parsed);
  return date.getUTCMonth() >= 6 ? date.getUTCFullYear() + 1 : date.getUTCFullYear();
}

/* ⚠️ Returns false, never throws, on a date it cannot read. A cohort with a
   malformed date has to drop OUT of a regulatory total loudly rather than
   default into one — `unplaced` below names it. */
function gradDateIn(when, period) {
  const parsed = Date.parse(when);
  if (Number.isNaN(parsed)) return false;
  const day = new Date(parsed).toISOString().slice(0, 10);
  return day >= period.from && day <= period.to;
}

/* #9's four-part identity, and it is the right one wherever somebody is
   choosing a cohort or checking which of two they are looking at. */
const label = (cohort) =>
  [cohort.code, cohort.program, cohort.track, cohort.site, cohort.sitting]
    .filter(Boolean)
    .join(" · ");

/* The short form, for the list that explains a window boundary. Site and
   sitting decide nothing about which report a cohort falls into, and four
   separators per line across several lines is most of why that block was hard
   to read. */
const shortLabel = (cohort) =>
  [cohort.code, cohort.program, cohort.track].filter(Boolean).join(" ");

export function acenFigures(year, typeCode) {
  const periods = acenPeriods(year);

  /* ⚠️ THE COHORT DECIDES THE PROGRAMME TYPE, NOT THE STUDENT. #32 found the
     trap: a Mobility student carries `program: "RN"` and only `track` says
     otherwise, so any grouping that reads one without the other files them
     under ADN Traditional. The cohort is the thing that HAS a programme. */
  const mine = ALL_COHORTS.filter((c) => familyOf(c.program) === typeCode);

  const graduated = mine.filter((c) => c.status === "graduated");
  const inWindow = graduated.filter((c) =>
    gradDateIn(c.when, periods.completion),
  );

  /* Named, not silently dropped. A cohort whose graduation date cannot be
     parsed is missing from a figure ACEN reads, and the screen has to be able
     to say which one. */
  const unplaced = graduated
    .filter((c) => reportYearOf(c.when) == null)
    .map(label);

  /* ── 1 · COMPLETION ────────────────────────────────────────────────────
     🔑 ACEN's definition, and it is NOT "graduates ÷ intake": the share who
     complete "in the advertised program length (i.e., on-time)".

     Summed first and divided ONCE. Averaging the cohorts' own percentages
     would give a 12-student cohort the same weight as a 54-student one:

       right   50 ÷ 70       = 71.43%      <- and the client's workbook agrees
       wrong   (67 + 88) ÷ 2 = 77.5%

     That agreement is the strongest evidence we have that this arithmetic is
     theirs rather than ours. */
  const census = inWindow.reduce((a, c) => a + c.census, 0);
  const onTime = inWindow.reduce((a, c) => a + c.graduates, 0);

  /* ── 2 · GRADUATES ─────────────────────────────────────────────────────
     ⚠️ A DIFFERENT NUMBER FROM `onTime`, ON PURPOSE, AND THEY SIT TOGETHER
     ON THE SCREEN SO THE DIFFERENCE IS VISIBLE. This is everybody who walked
     — including the reinstated joiners the completion rate excludes, because
     a joiner who graduates is a graduate of this college in the period, and
     ACEN's job-placement question is asked of "graduates during the reporting
     period" rather than of an intake.

     `outcomesReport.js` had to make the same distinction for the NCLEX
     denominator; the expression is copied from it deliberately. */
  const walked = inWindow.reduce(
    (a, c) => a + c.graduates + (COHORT_DETAIL[c.id]?.reinstated ?? 0),
    0,
  );

  /* ── 3 · STUDYING NOW ──────────────────────────────────────────────────
     In-flight cohorts only — a graduated cohort has nobody studying in it —
     and the `active` lens, which is literally the same function behind #7's
     "Active students", #15's default list and #32. Two screens disagreeing
     about the size of the college is not a rounding difference.

     ⚠️ Students in exception are IN. An Incomplete or a nursing failure is a
     student still on a roster and still being taught; leaving them out would
     report a college smaller than the one that has to be staffed. */
  const inFlight = mine.filter((c) => c.status === "flight");
  const running = new Set(inFlight.map((c) => c.id));
  const active = ALL_STUDENTS.filter(
    (s) => matchesLens(s, "active") && s.cohort && running.has(s.cohort.id),
  );
  const studying = active.length;

  /* ── 🆕 STEP C — THE WORKING, PER COHORT ───────────────────────────────
     🔑 What turns a figure a Director can CHECK into one she can PROVE. A
     number on its own can be sanity-tested; the number plus the rows it came
     from plus the rule that was applied is what answers ACEN three years
     later, when the person who filed it has forgotten the detail.

     ⚠️ Every one of these sums to the figure it sits under, and that is the
     whole contract. A breakdown whose total does not match the headline is
     worse than no breakdown at all — it turns one trustworthy number into two
     numbers nobody can choose between. They agree here because they are
     built from the same arrays a few lines above, not recounted. */
  const enrolmentRows = inFlight.map((cohort) => ({
    key: cohort.id,
    label: shortLabel(cohort),
    /* Where the cohort has got to, which is the first thing anybody checking
       a headcount wants beside it — a cohort in its last semester and one
       that started last month are not the same 20 students. */
    detail: `Semester ${cohort.semester} of ${cohort.of}`,
    value: active.filter((s) => s.cohort.id === cohort.id).length,
  }));

  const completionRows = inWindow.map((cohort) => ({
    key: cohort.id,
    label: shortLabel(cohort),
    detail: cohort.when,
    census: cohort.census,
    onTime: cohort.graduates,
  }));

  const graduateRows = inWindow.map((cohort) => ({
    key: cohort.id,
    label: shortLabel(cohort),
    detail: cohort.when,
    onTime: cohort.graduates,
    joined: COHORT_DETAIL[cohort.id]?.reinstated ?? 0,
  }));

  /* The students who make the two figures differ, counted once so the two
     cards can say the same thing about them without either recomputing it. */
  const joiners = graduateRows.reduce((a, r) => a + r.joined, 0);

  /* ── ⚠️ DEMO FIXTURE, AND ONLY WHERE THE COUNT FOUND NOTHING ───────────
     The demo's PN cohorts graduate in August, which puts them the far side of
     the July boundary from the 2025 report — so that report had a full ADN
     half and an empty PN one. `acenDemoHistory` stands in for the records a
     college would already have held for a year that closed before this
     product existed.

     🔑 THE GUARD IS THE WHOLE SAFETY OF IT: `inWindow.length === 0`. A
     fixture that could overwrite a counted figure would be a fixture nobody
     could trust a number on this page against. The moment a real cohort lands
     in the window, this goes quiet without anybody remembering to remove it.

     Delete `acenDemoHistory.js` and these lines together. */
  const demo = inWindow.length === 0 ? acenDemoHistory(year, typeCode) : null;

  if (demo) {
    return {
      year,
      typeCode,
      completion: { ...demo.completion, period: periods.completion },
      graduates: { ...demo.graduates, period: periods.completion },
      enrolment: {
        count: studying,
        cohorts: running.size,
        period: periods.enrolment,
        rows: enrolmentRows,
      },
      /* Nothing fell outside: the fixture IS this year's cohorts, so there is
         no neighbouring report to send the reader to. */
      elsewhere: [],
      unplaced,
    };
  }

  return {
    year,
    typeCode,

    completion: {
      census,
      onTime,
      /* `null`, never 0, when no cohort finished in the window. A zero here
         reads as "nobody completed", which is the opposite of "nobody was
         due to". The screen prints two different things for the two. */
      rate: census > 0 ? (onTime / census) * 100 : null,
      cohorts: inWindow.map(label),
      period: periods.completion,
      rows: completionRows,
      joiners,
    },

    graduates: {
      count: inWindow.length > 0 ? walked : null,
      period: periods.completion,
      rows: graduateRows,
      joiners,
    },

    enrolment: {
      count: studying,
      cohorts: running.size,
      period: periods.enrolment,
      rows: enrolmentRows,
    },

    /* ── WHAT FELL JUST OUTSIDE, AND WHERE IT WENT ──────────────────────
       🔑 The first question an empty completion figure raises is "but we had
       graduates" — and the answer is almost always that they belong to the
       neighbouring report. Naming them turns a blank into an explanation.

       ⚠️ This is also the demo's own quirk, recorded so nobody reads it as an
       ACEN rule: the seeded ADN cohorts graduated in May 2025 and the PN ones
       in August 2025, which puts them either side of the July boundary. In an
       ordinary year both programme types fall in the SAME report. */
    elsewhere: graduated
      .filter((c) => !inWindow.includes(c))
      .map((c) => ({
        label: shortLabel(c),
        when: c.when,
        year: reportYearOf(c.when),
      })),

    unplaced,
  };
}

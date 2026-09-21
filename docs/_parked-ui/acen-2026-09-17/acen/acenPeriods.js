/* ============================================================================
   THE THREE CLOCKS — why this report has no date picker
   ----------------------------------------------------------------------------
   The single most important structural finding in the ACEN material, and the
   one that decides the shape of screen #35. 🟢 From the source, for one annual
   report:

       program completion rate    July 1, 2024 - June 30, 2025   academic year
       enrollment                 as of October 13, 2025         one day
       licensure pass rate        calendar year 2024             calendar year

   ⚠️ THREE PERIODS, ON ONE FORM, NONE OF THEM THE SAME. An earlier research
   note had this as "Oct 1 to July", which turns out to be a garbled
   recollection of two of the three dates fused into a range that is neither.

   ── 🔑 SO THERE IS NO GLOBAL DATE PICKER, AND THAT IS A DESIGN DECISION ──
   Every other report in this menu has a filter bar. This one cannot. A single
   "reporting period" control at the top of the worksheet would drive three
   figures that do not share a period, so at most one of them would be
   answering it — and the other two would move, or not move, for reasons a
   reader could not see.

   What replaces it is a YEAR, and a per-field period label. The year picks
   which annual report you are filling in; each field then states the window
   its own figure is drawn from, in full, beside the figure. A reader who
   looks away and back can always see what they are looking at.

   ── HOW A YEAR MAPS ONTO THE THREE ──────────────────────────────────────
   Read straight off the worked dates above. For the annual report of year N:

       completion   Jul 1 (N-1)  ->  Jun 30 (N)      the academic year that
                                                     ENDED in N
       enrolment    Oct 13 (N)                       the census in the autumn
                                                     AFTER that year closed
       licensure    Jan 1 (N-1)  ->  Dec 31 (N-1)    the calendar year BEFORE

   ⚠️ The licensure year is the one that catches people. It is a year behind
   the enrolment census and ends six months before it, because the Board's
   annual report on first-time results for a calendar year does not arrive
   until the following January — `licensure.js` already records that clock in
   full. The 2026 report therefore asks for calendar 2025 results, not 2026.

   ── 🔴 THE OCTOBER CENSUS CANNOT BE COMPUTED, AND WE SAY SO ─────────────
   `enrolmentReport.js` found this first: the app stores a semester as "Summer
   2026", not as a span of days, so given 13 October there is no way to say
   which term it fell in or who was enrolled that morning. Screen #32 answered
   it by counting as at now and saying so.

   This report inherits both the limit and the answer. The enrolment field is
   a count taken when the worksheet opens, labelled with the census date it
   stands in for, and flagged — never silently presented as an October figure.
   A regulator's number that quietly means something other than its label is
   the worst thing this screen could produce.
   ========================================================================= */

/* ── WHICH YEARS EXIST ───────────────────────────────────────────────────
   Two. The 2025 report was filed; the 2026 one is open. Nothing here is
   derived from today's date on purpose — a report year is a thing the college
   opens and closes, not a thing a clock decides, and an app that invented a
   2027 worksheet on 1 January would be asserting a deadline ACEN has not set.

   ⚠️ The 2025 record is what `acenStore.js` seeds as submitted. It is the only
   complete worksheet in the demo, and it carries the client's own figure —
   50 of 70 on-time, 71.4%, which is the number their Program Data workbook
   prints for the same two cohorts. That agreement is the strongest evidence
   we have that the completion arithmetic here is theirs. */
export const REPORT_YEARS = [2026, 2025];

export const CURRENT_YEAR = REPORT_YEARS[0];

/* ── THE PERIODS, FOR ONE YEAR ───────────────────────────────────────────
   `label` is what the screen prints under a figure. Written out in full —
   "July 1, 2025 - June 30, 2026", not "AY 2025/26" — because the whole job of
   this line is to stop somebody assuming the period is the one above it, and
   an abbreviation is read as agreeing with its neighbour.

   `from` and `to` are ISO strings, used only to decide which cohorts fall in
   the completion window. The screen never prints them. */
export function periodsFor(year) {
  return {
    completion: {
      kind: "Academic year",
      label: `July 1, ${year - 1} – June 30, ${year}`,
      from: `${year - 1}-07-01`,
      to: `${year}-06-30`,
    },
    enrolment: {
      kind: "Census date",
      /* 🟢 October 13 is the date the source gives for the 2025 report. 🔴
         Whether ACEN fixes it each year or it moves is open question 7 in
         `UNDERSTANDING.md` §12 — so it is written here as one constant to
         change rather than as arithmetic pretending to know the rule. */
      label: `as of October 13, ${year}`,
      on: `${year}-10-13`,
    },
    licensure: {
      kind: "Calendar year",
      label: `January 1 – December 31, ${year - 1}`,
      from: `${year - 1}-01-01`,
      to: `${year - 1}-12-31`,
      /* Printed beside the field, because "first-time" is half the definition
         and the half people drop. 🟢 A graduate who fails and passes on a
         retake is a pass to the student and a FAIL to this figure. */
      qualifier: "first-time test takers",
    },
    /* 🔴 Job placement's period is an inference. 🟢 ACEN says graduates
       "typically within one (1) year of graduation" and ties the count to
       "the reporting period" without naming which one. `UNDERSTANDING.md`
       question 13 asks the client. Until it comes back this follows the
       completion year, which is the only reading under which "total number of
       graduates during the reporting period" and the completion denominator
       describe the same cohorts — and if they did not, the worksheet would
       print two different graduate counts with no way to tell them apart. */
    placement: {
      kind: "Academic year",
      label: `July 1, ${year - 1} – June 30, ${year}`,
      from: `${year - 1}-07-01`,
      to: `${year}-06-30`,
      assumed: true,
    },
  };
}

/* ── DOES A GRADUATION DATE FALL IN THE WINDOW? ──────────────────────────
   `cohort.when` is a display string — "May 9, 2025" — because it was written
   for a card, not for arithmetic. Parsed here rather than adding a second
   date field to the cohort record: one stored date with one reader is safer
   than two stored dates that can disagree, and this is the only reader.

   ⚠️ Returns false, never throws, on anything unparseable. A cohort with a
   malformed date must drop out of a regulatory total loudly — `acenReport.js`
   names it in `unplaced` — rather than defaulting into one. */
export function gradDateIn(when, period) {
  const parsed = Date.parse(when);
  if (Number.isNaN(parsed)) return false;
  const day = new Date(parsed).toISOString().slice(0, 10);
  return day >= period.from && day <= period.to;
}

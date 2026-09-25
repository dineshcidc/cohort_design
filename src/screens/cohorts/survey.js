import { ALL_STUDENTS } from "../students/demoData";
import { reportYearOf } from "../reports/acen/acenFigures";
import { acenSubmissionWindow } from "../../config/acen";
import { COHORT_DETAIL } from "./demoData";
import { parseTerm, addTerms, termLabel } from "./terms";

/* ============================================================================
   THE SIX-MONTH EMPLOYMENT SURVEY — WHO IT GOES TO, AND WHEN
   ----------------------------------------------------------------------------
   Betty, ACEN question 8: students give a personal email on the pre-employment
   survey, and SIX MONTHS after graduation the Director of Nursing Programs
   emails them to ask whether they are working in nursing. Question 17
   (2026-09-25): "Yes, let's store the student's personal email address."

   ── 🔴 IT LIVES ON THE COHORT, NOT IN ACEN — Dinesh, 2026-09-25 ─────────
   The first build put the list inside ACEN card 4. Laid out on a timeline it
   was the wrong place:

       Aug 8, 2025   cohort graduates
       Feb 8, 2026   Director emails them         <- the list is needed HERE
       Oct 12, 2026  ACEN form opens, Betty types the replies

   Nobody opens "ACEN Annual Report" in February to send an email. What the
   Director thinks is "the August PN class is due its survey", so the list is
   on that class's page. ACEN card 4 keeps what it is for — the two counts.

   🔑 The date is worked out from the cohort's graduation day, never typed, so
   every graduated cohort carries its own without anyone setting it.
   ========================================================================= */

const longDate = (date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/* "Aug 8, 2025" — the timeline's date column, where three dates stack and
   the arithmetic between them has to be readable at a glance. */
const shortDate = (date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export function surveyFor(cohort) {
  if (!cohort || cohort.status !== "graduated") return null;

  /* ⚠️ "Aug 8, 2025" parses as LOCAL midnight, so the day is read in local
     time and only then carried into UTC. Read straight in UTC, a browser east
     of Greenwich lands on August 7 and prints the survey date a day early. */
  const parsed = new Date(Date.parse(cohort.when));
  if (Number.isNaN(parsed.getTime())) return null;
  const due = new Date(
    Date.UTC(parsed.getFullYear(), parsed.getMonth() + 6, parsed.getDate()),
  );

  /* Everyone who graduated WITH this cohort, joiners included — a reinstated
     student who walked is a graduate the survey has to reach, even though
     their completion counts toward the cohort they started in. */
  const list = ALL_STUDENTS.filter(
    (s) => s.status === "graduated" && s.cohort?.id === cohort.id,
  ).map((s) => ({ id: s.id, name: s.name, email: s.personalEmail ?? null }));

  /* ── 🆕 THE TIMELINE — Dinesh, 2026-09-25 ─────────────────────────────
     "Due date nu text-aa solrom, but adhu epdi calculate aagudhu?" So the
     card draws the three steps, from THIS cohort's own dates: graduated → six
     months on → which ACEN report the replies go into.

     🔑 The report year uses ACEN's July boundary (`reportYearOf`), the same
     rule the worksheet counts graduates by, so the card cannot name a report
     the graduates are not in. The form window comes from `config/acen.js`
     and is `null` for a year with no entry — the step then names the report
     and stops, rather than guessing a date.

     ⚠️ `late` is question 19's gap made visible: a class whose six months end
     after ACEN's form closes cannot have its replies in that report. */
  const graduatedOn = new Date(
    Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()),
  );
  const reportYear = reportYearOf(graduatedOn.toISOString());
  const span = acenSubmissionWindow(reportYear);
  const closes = span ? new Date(Date.parse(span.due)) : null;

  /* ── 🆕 THE WHOLE RUN, NOT ONLY THE SIX MONTHS — Dinesh, 2026-09-25 ────
     "First cohort epo start aachu, then epo finish, graduation, 6 month gap,
     email, 3 months for responses, then ACEN." The survey only makes sense
     as the tail of the cohort's own story, so the timeline starts at intake.

     ⚠️ THE THREE MONTHS FOR REPLIES IS A WORKING ALLOWANCE, NOT A RULE.
     Nobody at the college or ACEN has set a reply deadline; it is here so the
     timeline shows that replies take time, and the card says "about". */
  const detail = COHORT_DETAIL[cohort.id] ?? null;
  const intake = parseTerm(detail?.intakeTerm);
  const repliesBy = new Date(
    Date.UTC(due.getUTCFullYear(), due.getUTCMonth() + 3, due.getUTCDate()),
  );

  return {
    intakeTerm: detail?.intakeTerm ?? null,
    censusDate: detail?.censusDate ?? null,
    census: cohort.census ?? null,
    finalTerm: intake ? termLabel(addTerms(intake, cohort.of - 1)) : null,
    semesters: cohort.of,
    repliesBy: shortDate(repliesBy),
    graduated: longDate(graduatedOn),
    due: longDate(due),
    reportYear,
    formWindow: span
      ? `${longDate(new Date(Date.parse(span.opens)))} – ${longDate(closes)}`
      : null,
    formCloses: closes ? longDate(closes) : null,
    short: {
      graduated: shortDate(graduatedOn),
      due: shortDate(due),
      opens: span ? shortDate(new Date(Date.parse(span.opens))) : null,
    },
    late: closes != null && due > closes,
    list,
    withEmail: list.filter((s) => s.email),
  };
}

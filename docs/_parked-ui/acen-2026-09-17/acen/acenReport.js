import { ALL_COHORTS, COHORT_DETAIL } from "../../cohorts/demoData";
import { LICENSURE, LICENSURE_LABEL } from "../../cohorts/licensure";
import { ALL_STUDENTS, matchesLens } from "../../students/demoData";
import { programmeName, programmeRows } from "../../setup/programmes";
import { cohortProgrammeKey, programmeRowKey } from "../reportFilters";
import { programTypeById } from "../../../config/acen";
import { gradDateIn, periodsFor } from "./acenPeriods";
import { elaFor, elaEdited, enteredFor } from "./acenStore";

/* ============================================================================
   #35 THE ACEN WORKSHEET — fourteen fields, four kinds of answer
   ----------------------------------------------------------------------------
   One function, one worksheet: a year and a program type in, a list of fields
   out. Nothing here knows anything about a screen, the same split the four
   Analytics reports use.

   ── 🔑 THE SHAPE OF THE TABLE IN §9 IS THE SHAPE OF THE SCREEN ──────────
   `UNDERSTANDING.md` ends its field-by-field specification with that
   sentence, and it is the design decision this file implements. Roughly half
   these figures we can compute and prove; the rest are a target, an external
   number, or survey data. So every field carries WHERE IT CAME FROM, and the
   screen prints it:

       🖥️ computed    counted from the college's own records
       ⚙️ configured   a target the faculty set
       🌐 external     the Alabama Board of Nursing's published figure
       ✍️ entered      typed by staff, because nothing can compute it

   ⚠️ That label is not decoration. A reader deciding whether to defend a
   number to an accreditor needs to know, at a glance, whether it came from
   the roster or from somebody's memory — and on a form that mixes the two
   freely, a screen that does not say is a screen that implies everything is
   the first kind.

   ── AND EVERY FIELD CARRIES ITS OWN PERIOD ──────────────────────────────
   `acenPeriods.js` holds the argument in full. Three clocks, no global date
   picker, each figure labelled with the window it is drawn from.

   ── WHAT A FIELD LOOKS LIKE ─────────────────────────────────────────────
       n         ACEN's own field number, so the worksheet and #37's
                 copy-ready sheet can be read against each other line by line
       state     answered · missing · blocked · notApplicable
       trace     the rows behind a computed figure, or null

   🔑 `state` has FOUR values and not two, because "we have not been told yet"
   and "this cannot be answered until something else is" are different things
   to a person working through a form. A licensure verdict with no rate is
   `blocked`, and the screen says which field is blocking it — a plain
   `missing` would send somebody looking for a field to fill in that does not
   exist.
   ========================================================================= */

/* ── WHICH PROGRAMMES BELONG TO WHICH ACEN PROGRAM TYPE ──────────────────
   🟢 ACEN takes data "by overall program type only" — Associate and
   Practical. Our six programme rows collapse into those two, and the mapping
   is `programmes.js`'s `FAMILY`: ADN for RN, Transition and Paramedic, PN for
   the two PN tracks.

   ⚠️ READ FROM `programmeRows()`, never re-listed here. A second copy of that
   map is a second answer waiting to disagree with the first — the mistake
   `institution.js` records about its old `sites` constant, where a white-label
   list nobody consulted sat beside the one the app actually used. */
function familyIndex() {
  const index = new Map();
  for (const row of programmeRows()) index.set(programmeRowKey(row), row);
  return index;
}

const familyOf = (index, cohort) =>
  index.get(cohortProgrammeKey(cohort))?.family ?? null;

/* The four-part identity #9 settled on, written flat because a report row
   cannot carry a component. */
const cohortLabel = (cohort) =>
  [cohort.code, cohort.program, cohort.track, cohort.site, cohort.sitting]
    .filter(Boolean)
    .join(" · ");

/* ── ACEN'S NUMBER FORMAT, APPLIED ───────────────────────────────────────
   🟢 "Do NOT try and enter the % symbol" · rates to two decimal places.

   ⚠️ TWO DECIMAL PLACES, NOT ROUNDED TO A WHOLE NUMBER. Every other report in
   this product rounds a rate to an integer, and that is right for a screen
   somebody reads. It is wrong here: this figure is typed into an accreditor's
   form beside an ELA it is being judged against, and 69.6 rounded to 70 is
   the difference between meeting a target and missing it. The precision is
   the point. */
const rate = (part, whole) =>
  whole > 0 ? Math.round((part / whole) * 10000) / 100 : null;

export const formatRate = (value) =>
  value === null || value === undefined ? null : value.toFixed(2);

/* Non-empty strings only. `Number("")` is 0, and a survey nobody ran must not
   report that nobody replied — the reason `acenStore.js` keeps these as
   strings in the first place. */
function counted(text) {
  if (typeof text !== "string" || text.trim() === "") return null;
  const n = Number(text);
  return Number.isInteger(n) && n >= 0 ? n : null;
}

/* ── THE VERDICT ─────────────────────────────────────────────────────────
   🟢 ACEN's repeating mechanic: enter the ELA, then answer Yes or No — was
   the actual rate AT OR ABOVE it for the reporting period.

   ⚠️ AT or above. `>=`, not `>`. A programme that hits its target exactly has
   met it, and a strict comparison here would report a miss to an accreditor
   on the one result the faculty set the bar for. */
function verdict(actual, target) {
  if (actual === null || target === null || target === undefined) return null;
  return actual >= target;
}

/* ============================================================================
   THE FOUR COMPUTED FIGURES
   ========================================================================= */

/* ── ENROLMENT ───────────────────────────────────────────────────────────
   🟢 "the total number of students enrolled in the nursing program(s) offered
   as of October 13 by unduplicated head count, inclusive of all program
   options, but NOT including pre-nursing students."

   Three rules, and this product satisfies two of them by construction:

   🔑 UNDUPLICATED IS FREE HERE, AND IT IS WORTH SAYING WHY. §4.1 warns that
   the count collides with the Embedded PN bucket — a student who is in an ADN
   programme and also earns the PN credential must be counted ONCE, and if
   that is being got wrong today the figure sent to ACEN is inflated. In this
   data model a student sits on exactly one cohort roster, and a cohort has
   exactly one programme, so there is no path by which one student reaches two
   buckets. The rule is satisfied by the shape of the data rather than by a
   deduplication step somebody has to remember to run.

   ⚠️ PRE-NURSING IS ALSO FREE, for a thinner reason: the product has no
   pre-nursing student to exclude. 🔴 §12 question 6 asks whether the client
   tracks them at all. If they do and they arrive later, this count grows a
   filter — and the note below is where a reader would have been told.

   ⚠️ AND THE CENSUS DATE IS NOT SATISFIED. See `acenPeriods.js`: the app has
   no term dates, so "as at 13 October" cannot be computed. This is a count as
   at now, flagged as such on every screen that prints it. */
function enrolment(family, index) {
  const running = ALL_COHORTS.filter(
    (c) => c.status === "flight" && familyOf(index, c) === family,
  );
  const ids = new Set(running.map((c) => c.id));

  const byProgramme = new Map();
  for (const cohort of running) {
    const key = cohortProgrammeKey(cohort);
    if (!byProgramme.has(key)) {
      const row = programmeRows().find((p) => programmeRowKey(p) === key);
      byProgramme.set(key, {
        programme: row ? programmeName(row) : cohortLabel(cohort),
        cohorts: 0,
        students: 0,
      });
    }
    byProgramme.get(key).cohorts += 1;
  }

  let total = 0;
  for (const student of ALL_STUDENTS) {
    /* The same `active` lens #7's stat, #15's default list, the Sites screen
       and #32 all use. Literally the same function, which is why all five
       agree. ⚠️ Students in exception are IN — an Incomplete is a student
       still on the roster and still being taught. */
    if (!matchesLens(student, "active")) continue;
    const cohort = student.cohort;
    if (!cohort || !ids.has(cohort.id)) continue;

    /* ⚠️ The COHORT's programme, not the student's. `trackerData` found this
       first: a Mobility student carries `program: "RN"` and only `track` says
       otherwise, so grouping on the student record quietly files them under
       ADN Traditional. */
    byProgramme.get(cohortProgrammeKey(cohort)).students += 1;
    total += 1;
  }

  const rows = [...byProgramme.values()].filter((r) => r.cohorts > 0);

  return {
    value: total,
    trace: {
      columns: [
        { key: "programme", label: "Programme", align: "left" },
        { key: "cohorts", label: "Cohorts running", align: "right" },
        { key: "students", label: "Students", align: "right" },
      ],
      rows,
      totals: {
        programme: `${rows.length} programme${rows.length === 1 ? "" : "s"}`,
        cohorts: rows.reduce((a, r) => a + r.cohorts, 0),
        students: total,
      },
      note: "One student sits on one cohort roster, so the head count is unduplicated by construction — no student can reach two programme buckets. Pre-nursing students are excluded because the product holds none.",
    },
  };
}

/* ── PROGRAM COMPLETION RATE ─────────────────────────────────────────────
   🟢 "the percentage of students who enter a program of study and complete
   the program of study in the advertised program length (i.e., on-time)",
   measured from the census date — the moment a 100% tuition refund lapses on
   the first nursing course.

   🔑 NONE OF THAT IS RECOMPUTED HERE, and that is the most important line in
   this file. All three consequences were settled elsewhere in the product,
   long before this screen existed:

       the denominator is the CENSUS headcount, not the roster        #11
       a student who takes seven terms to finish a five-term
         programme has completed but NOT completed on-time            #13
       a reinstated joiner belongs to the cohort they STARTED in,
         so they are excluded from this one's rate            Q15, Q16

   `cohort.graduates` is already the on-time, original-intake count, captured
   by #13 at the moment of graduation. A report that worked out its own
   completion rate would eventually disagree with the cohort page it came
   from, and nobody could say which was right — on the one screen in the
   product where that question reaches an accreditor.

   ⚠️ `outcomesReport.js` computes the same rate from the same two fields for
   the Analytics menu. The two agree because they read the same figures; that
   they agree is what says the stored field is right. */
function completion(family, index, period) {
  const graduated = ALL_COHORTS.filter(
    (c) => c.status === "graduated" && familyOf(index, c) === family,
  );

  const inWindow = graduated.filter((c) => gradDateIn(c.when, period));

  const rows = inWindow.map((cohort) => ({
    cohort: cohortLabel(cohort),
    graduated: cohort.when,
    census: cohort.census,
    onTime: cohort.graduates,
    rate: rate(cohort.graduates, cohort.census),
  }));

  const census = rows.reduce((a, r) => a + r.census, 0);
  const onTime = rows.reduce((a, r) => a + r.onTime, 0);

  /* ⚠️ Summed first, divided once. Averaging the per-cohort rates would give
     a 12-student cohort the same weight as a 54-student one — the rule every
     report in this menu keeps, and the one that matters most here: the
     client's own workbook sums 0525 Traditional and 0525 Mobility to 50 of
     70 and reports 71.4%. Averaging their rates gives 77.5%, and the college
     would be telling ACEN something its own spreadsheet does not say. */
  const joiners = inWindow.reduce(
    (a, c) => a + (COHORT_DETAIL[c.id]?.reinstated ?? 0),
    0,
  );

  return {
    value: rate(onTime, census),
    cohorts: inWindow,
    /* The graduated cohorts of this family that fall OUTSIDE the window, so
       an empty completion block can say which report they belong to rather
       than reading as missing data. */
    elsewhere: graduated.filter((c) => !gradDateIn(c.when, period)),
    trace:
      rows.length > 0
        ? {
            columns: [
              { key: "cohort", label: "Cohort", align: "left" },
              { key: "graduated", label: "Graduated", align: "left" },
              { key: "census", label: "At census", align: "right" },
              { key: "onTime", label: "On time", align: "right" },
              { key: "rate", label: "Rate", align: "right", percent: true },
            ],
            rows,
            totals: {
              cohort: `${rows.length} cohort${rows.length === 1 ? "" : "s"}`,
              graduated: "",
              census,
              onTime,
              rate: rate(onTime, census),
            },
            note:
              joiners > 0
                ? `${joiners} reinstated joiner${joiners === 1 ? "" : "s"} graduated alongside these students and ${joiners === 1 ? "is" : "are"} excluded — a joiner belongs to the completion rate of the cohort they started in, not the one they finished with. That is ACEN's on-time rule, and the client's own workbook already applies it.`
                : "Every graduate here was an original member of their cohort at census — no reinstated joiners to exclude.",
          }
        : null,
  };
}

/* ── LICENSURE — THE NUMBER THAT IS NOT OURS TO CALCULATE ────────────────
   🟢 "please report the pass rate for [the calendar year] as defined by your
   State Regulatory Agency for Nursing."

   🔑 §5.1 IS THE WHOLE DESIGN OF THIS FIELD: there are TWO pass-rate numbers
   and they are different.

       the college's own tracking    per graduating cohort, from the Board's
                                     monthly and January reports  `licensure.js`
       the ACEN-reportable figure    the Board's published rate for a calendar
                                     year, all first-time takers, per program
                                     type

   "Our design must hold both, and not confuse them." So the ACEN field is
   ENTERED — a figure somebody reads off the Board's publication and types in
   — and what this function returns is the college's own arithmetic, shown
   BESIDE it as a cross-check rather than in it.

   ⚠️ They will rarely match exactly, and a reader must not be surprised by
   that. Our figure covers the graduates of cohorts we hold; the Board's
   covers every first-time taker from this program in the calendar year,
   including graduates of cohorts that pre-date go-live. A gap is information,
   not an error — and a product that silently substituted one for the other
   would be inventing a regulatory number.

   ── WHICH COHORTS FALL IN A CALENDAR YEAR ───────────────────────────────
   Not their graduation date — their RESULTS date. `licensure.js`: the Board's
   January report "covers the previous calendar year", so calendar 2025's
   first-time results are the ones in the January 2026 report. The `report`
   field on each cohort names that publication, and it is what this reads. */
function licensureCheck(family, index, acenYear) {
  const publication = `January ${acenYear}`;

  const rows = [];
  let confirmed = 0;
  let passedFirst = 0;
  const awaiting = [];

  for (const cohort of ALL_COHORTS) {
    if (familyOf(index, cohort) !== family) continue;
    if (cohort.status !== "graduated") continue;

    const figures = LICENSURE[cohort.id];
    if (!figures) {
      awaiting.push(LICENSURE_LABEL[cohort.id] ?? cohortLabel(cohort));
      continue;
    }
    if (figures.report !== publication) continue;

    rows.push({
      cohort: LICENSURE_LABEL[cohort.id] ?? cohortLabel(cohort),
      sat: figures.sat,
      confirmed: figures.confirmed,
      passedFirst: figures.passedFirst,
      rate: rate(figures.passedFirst, figures.confirmed),
    });
    confirmed += figures.confirmed;
    passedFirst += figures.passedFirst;
  }

  return {
    ours: rate(passedFirst, confirmed),
    publication,
    awaiting,
    trace:
      rows.length > 0
        ? {
            columns: [
              { key: "cohort", label: "Cohort", align: "left" },
              { key: "sat", label: "Sat", align: "right" },
              { key: "confirmed", label: "Results in", align: "right" },
              { key: "passedFirst", label: "Passed first time", align: "right" },
              { key: "rate", label: "Rate", align: "right", percent: true },
            ],
            rows,
            totals: {
              cohort: `${rows.length} cohort${rows.length === 1 ? "" : "s"}`,
              sat: rows.reduce((a, r) => a + r.sat, 0),
              confirmed,
              passedFirst,
              rate: rate(passedFirst, confirmed),
            },
            note: `The college's own tracking, from the Board's ${publication} report. It is a cross-check, not the figure ACEN asks for — ACEN wants the rate the Board publishes for the program, which covers every first-time taker in the calendar year including graduates of cohorts that pre-date go-live.${awaiting.length > 0 ? ` ${awaiting.length} graduated cohort${awaiting.length === 1 ? " has" : "s have"} no NCLEX figures entered at all.` : ""}`,
          }
        : null,
  };
}

/* ── TOTAL GRADUATES ─────────────────────────────────────────────────────
   🟢 Job placement's first number: "Total number of graduates during the
   reporting period."

   ⚠️ THIS IS NOT THE COMPLETION NUMERATOR, AND THE DIFFERENCE IS THE TRAP ON
   THIS WORKSHEET. Completion counts on-time original members. This counts
   EVERYBODY WHO WALKED — a reinstated joiner who graduated is a graduate, and
   they were surveyed about their job like anyone else. `outcomesReport.js`
   makes the same note about the NCLEX denominator, and the expression is
   copied from it deliberately: `cohort.graduates + detail.reinstated`.

   Using the completion numerator here would shrink a denominator that reaches
   an accreditor, and it would do it invisibly — the two numbers look alike
   and sit four fields apart. */
function graduates(cohorts) {
  const rows = cohorts.map((cohort) => {
    const joiners = COHORT_DETAIL[cohort.id]?.reinstated ?? 0;
    return {
      cohort: cohortLabel(cohort),
      onTime: cohort.graduates,
      joiners,
      walked: cohort.graduates + joiners,
    };
  });

  const total = rows.reduce((a, r) => a + r.walked, 0);

  return {
    value: total,
    trace:
      rows.length > 0
        ? {
            columns: [
              { key: "cohort", label: "Cohort", align: "left" },
              { key: "onTime", label: "On-time members", align: "right" },
              { key: "joiners", label: "Reinstated joiners", align: "right" },
              { key: "walked", label: "Graduated", align: "right" },
            ],
            rows,
            totals: {
              cohort: `${rows.length} cohort${rows.length === 1 ? "" : "s"}`,
              onTime: rows.reduce((a, r) => a + r.onTime, 0),
              joiners: rows.reduce((a, r) => a + r.joiners, 0),
              walked: total,
            },
            note: "Everybody who walked, including reinstated joiners — which is why this can exceed the on-time count the completion rate is built from. A joiner is a graduate for the employment survey and is not one for the completion rate, and the two numbers sit four fields apart on this form.",
          }
        : null,
  };
}

/* ============================================================================
   THE WORKSHEET
   ========================================================================= */

/* A field, with the four things every one of them carries. Written as a
   helper rather than fourteen object literals so a new field cannot be added
   with its source or its period left off — the two properties this screen's
   whole argument rests on. */
const field = (n, label, source, props) => ({ n, label, source, ...props });

export function acenWorksheet(store, year, typeId) {
  const type = programTypeById(typeId);
  const periods = periodsFor(year);
  const index = familyIndex();
  const ela = elaFor(store, year, typeId);
  const typed = enteredFor(store, year, typeId);

  const heads = enrolment(type.family, index);
  const done = completion(type.family, index, periods.completion);
  const licence = licensureCheck(type.family, index, year);
  const grads = graduates(done.cohorts);

  /* The Board's rate, typed. Parsed once here so every reader — the verdict,
     the preview, the validation panel — works from the same number. */
  const boardRate =
    typeof typed.licensureRate === "string" && typed.licensureRate.trim() !== ""
      ? Number(typed.licensureRate)
      : null;

  const responded = counted(typed.responded);
  const employed = counted(typed.employed);
  const placement = rate(employed, responded);

  /* ── 🔑 NOTHING COMPLETED, SO SIX FIELDS ARE NOT APPLICABLE ────────────
     A program type with no cohort finishing inside the window has no
     completion rate, no graduates, and therefore no employment survey to run.

     ⚠️ Those six must read `notApplicable`, never `missing`. The distinction
     is the difference between a form that tells a Director she has work
     outstanding and one that tells her the truth: there is nothing to enter,
     and entering something would be wrong. A worksheet that listed "graduates
     who responded to contact" as an unanswered question, for a period in
     which nobody graduated, would have her chasing a survey that should never
     have been sent.

     🔴 And this is a REAL state in this college's data, not an edge case
     invented to be thorough. ADN graduates in May and PN in August, so ACEN's
     July-to-June year always puts the two program types in different annual
     reports — whichever year you open, one of the two worksheets looks like
     this. `emptyCompletionNote` is what says so on the field itself. */
  const noCompleters = done.cohorts.length === 0;

  /* ── 🟢 ACEN'S OWN CONTAINMENT RULE: ③ ≤ ② ≤ ① ─────────────────────────
     "must not exceed" — stated explicitly in the source, with a warning
     attached, "precisely because ACEN warns people get it wrong". Checked
     here rather than in the input, so the message can name both numbers. */
  const containment = [];
  if (responded !== null && responded > grads.value)
    containment.push(
      `More respondents (${responded}) than graduates (${grads.value}). ACEN counts respondents as a subset of graduates.`,
    );
  if (employed !== null && responded !== null && employed > responded)
    containment.push(
      `More employed (${employed}) than respondents (${responded}). ACEN states this field must not exceed the number who responded.`,
    );

  const fields = [
    /* ── 1. ENROLMENT ──────────────────────────────────────────────── */
    field(1, "Enrollment", "computed", {
      key: "enrolment",
      format: "count",
      period: periods.enrolment,
      value: heads.value,
      /* 🔴 `provisional`, not `answered`. There is a number and it is
         correct for today, and today is not the census date. The state is
         what lets the screen colour it apart from the figures it can stand
         behind — a distinction a note under the field would not survive
         being scrolled past. */
      state: heads.value > 0 ? "provisional" : "missing",
      note: "Counted as the worksheet opened, not as at the census date. The product stores a semester as a name rather than a span of days, so enrolment on a particular past morning cannot be reconstructed — the same limit screen #32 states. Unduplicated by construction; pre-nursing excluded.",
      trace: heads.trace,
    }),

    /* ── 2–5. PROGRAM COMPLETION ───────────────────────────────────── */
    field(2, "Program completion rate", "computed", {
      key: "completion",
      format: "percent",
      period: periods.completion,
      value: done.value,
      state: done.value === null ? "notApplicable" : "answered",
      note:
        done.value === null
          ? emptyCompletionNote(type, done, year)
          : "On-time completers from the original intake, over the headcount at census. Reinstated joiners are excluded — they belong to the completion rate of the cohort they started in.",
      trace: done.trace,
    }),
    field(3, "Completion ELA", "config", {
      key: "ela.completion",
      format: "percent",
      value: ela.completion ?? null,
      state: ela.completion === null ? "missing" : "answered",
      editable: { kind: "ela", outcome: "completion" },
      unconfirmed: !elaEdited(store, year, typeId, "completion"),
    }),
    field(4, "Completion at or above the ELA?", "computed", {
      key: "completion.verdict",
      format: "yesno",
      value: verdict(done.value, ela.completion),
      state: noCompleters
        ? "notApplicable"
        : verdict(done.value, ela.completion) === null
          ? "blocked"
          : "answered",
      blockedBy: done.value === null ? "the completion rate" : "the ELA",
    }),
    field(5, "Completion — follow-up", "entered", {
      key: "completionNote",
      format: "text",
      value: typed.completionNote ?? "",
      /* 🟢 ACEN asks "subsequent questions pertaining to that rate". 🔴 §12
         question 18 asks what they actually are; we do not have them. So this
         is one free-text box rather than an invented question list, and it is
         only REQUIRED when the verdict is No — which is the one reading of
         "subsequent questions" every accreditation form shares. */
      state: noCompleters
        ? "notApplicable"
        : verdict(done.value, ela.completion) === false &&
            !(typed.completionNote ?? "").trim()
          ? "missing"
          : "answered",
      requiredWhen: "below",
      editable: noCompleters ? null : { kind: "text", field: "completionNote" },
    }),

    /* ── 6–8. LICENSURE ────────────────────────────────────────────── */
    field(6, "Licensure examination pass rate", "external", {
      key: "licensureRate",
      format: "percent",
      period: periods.licensure,
      value: boardRate,
      state: boardRate === null ? "missing" : "answered",
      note: `The Alabama Board of Nursing's published rate for first-time test takers, entered rather than computed — ACEN asks for the figure as the State Regulatory Agency defines it.`,
      editable: { kind: "rate", field: "licensureRate" },
      /* The college's own arithmetic, shown beside the field. §5.1: hold
         both, and do not confuse them. */
      crossCheck: licence,
      trace: licence.trace,
    }),
    field(7, "Licensure ELA", "config", {
      key: "ela.licensure",
      format: "percent",
      value: ela.licensure ?? null,
      state: ela.licensure === null ? "missing" : "answered",
      editable: { kind: "ela", outcome: "licensure" },
      unconfirmed: !elaEdited(store, year, typeId, "licensure"),
      /* 🔴 ACEN's text spells out an ELA for completion and placement and not
         for licensure, yet lists all three outcomes as requiring assessment.
         §12 question 9 asks the client. Flagged on the field rather than
         dropped, because a missing field is a question nobody asks. */
      queried: "ACEN's text does not spell out an ELA for this outcome. Held because all three are listed as requiring assessment — open question 9.",
    }),
    field(8, "Licensure at or above the ELA?", "computed", {
      key: "licensure.verdict",
      format: "yesno",
      value: verdict(boardRate, ela.licensure),
      state: boardRate === null ? "blocked" : "answered",
      blockedBy: "the pass rate",
    }),

    /* ── 9–14. JOB PLACEMENT ───────────────────────────────────────── */
    field(9, "Total graduates in the period", "computed", {
      key: "graduates",
      format: "count",
      period: periods.placement,
      value: noCompleters ? null : grads.value,
      state: noCompleters ? "notApplicable" : "answered",
      note: "Everybody who graduated, including reinstated joiners — a larger number than the completion rate's numerator, and deliberately so.",
      trace: grads.trace,
    }),
    field(10, "Graduates who responded to contact", "entered", {
      key: "responded",
      format: "count",
      value: responded,
      state: noCompleters
        ? "notApplicable"
        : responded === null
          ? "missing"
          : "answered",
      editable: noCompleters ? null : { kind: "count", field: "responded" },
      max: grads.value,
    }),
    field(11, "Respondents employed in a nursing role", "entered", {
      key: "employed",
      format: "count",
      value: employed,
      state: noCompleters
        ? "notApplicable"
        : employed === null
          ? "missing"
          : "answered",
      editable: noCompleters ? null : { kind: "count", field: "employed" },
      max: responded,
    }),
    field(12, "Job placement rate", "computed", {
      key: "placement",
      format: "percent",
      period: periods.placement,
      value: placement,
      state: noCompleters
        ? "notApplicable"
        : placement === null
          ? "blocked"
          : "answered",
      blockedBy: "the survey counts",
      /* 🟢 "The rate is calculated as ③ ÷ ②" — employed over RESPONDENTS, not
         over graduates. ACEN's own worked example: 45 of 50 respondents is
         90%, from 100 graduates. Spelled out on the field because dividing by
         the graduate count is the obvious wrong answer and it produces a
         plausible-looking number. */
      note: "Employed over RESPONDENTS, not over graduates — ACEN's own worked example divides 45 by 50, from a cohort of 100.",
    }),
    field(13, "Job placement ELA", "config", {
      key: "ela.placement",
      format: "percent",
      value: ela.placement ?? null,
      state: ela.placement === null ? "missing" : "answered",
      editable: { kind: "ela", outcome: "placement" },
      unconfirmed: !elaEdited(store, year, typeId, "placement"),
    }),
    field(14, "Placement at or above the ELA?", "computed", {
      key: "placement.verdict",
      format: "yesno",
      value: verdict(placement, ela.placement),
      state: noCompleters
        ? "notApplicable"
        : placement === null
          ? "blocked"
          : "answered",
      blockedBy: "the placement rate",
    }),
  ];

  return {
    year,
    type,
    periods,
    fields,
    containment,
    /* 🔴 The survey itself. §6.1: "Nothing in any client material we have seen
       tracks this." Not a missing value — a missing PROCESS, and the
       difference is what a Director needs to be told. Raised once at the top
       of the placement block rather than three times on three empty fields. */
    surveyMissing: !noCompleters && responded === null && employed === null,
    noCompleters,
    summary: worksheetSummary(fields),
  };
}

/* When a program type has nobody completing in the window, the field says
   which report those cohorts belong to instead. 🔑 This is a real state in
   this college's data and not an edge case invented for a demo: ADN graduates
   in May and PN in August, and ACEN's July-to-June year puts them in
   DIFFERENT annual reports. Somebody who expected both on one form needs to
   be told that in the place they looked for it. */
function emptyCompletionNote(type, done, year) {
  if (done.elsewhere.length === 0)
    return `No ${type.family} cohort has graduated yet, so there is no completion rate to report.`;

  const names = done.elsewhere
    .map((c) => `${c.code} ${c.program}${c.track ? " " + c.track : ""} (${c.when})`)
    .join(", ");

  return `No ${type.family} cohort completed inside this academic year. The ${done.elsewhere.length === 1 ? "one that has" : "ones that have"} graduated — ${names} — ${done.elsewhere.length === 1 ? "falls" : "fall"} outside July 1, ${year - 1} to June 30, ${year} and belong${done.elsewhere.length === 1 ? "s" : ""} to another year's report.`;
}

/* ── HOW COMPLETE IS THIS WORKSHEET ──────────────────────────────────────
   Counted for #34's list and #37's readiness line. `notApplicable` counts as
   settled rather than outstanding: a completion rate for a program type with
   no completing cohort is not a gap somebody can close, and listing it as one
   would send a Director looking for work that does not exist. */
export function worksheetSummary(fields) {
  const outstanding = fields.filter(
    (f) => f.state === "missing" || f.state === "blocked",
  );
  return {
    total: fields.length,
    settled: fields.length - outstanding.length,
    outstanding: outstanding.length,
    /* Only the ones somebody can actually act on. A blocked verdict clears
       itself the moment the field it waits on is filled. */
    actionable: fields.filter((f) => f.state === "missing").length,
  };
}

/* Both worksheets for a year, for #34 and #37. */
export const acenYear = (store, year, types) =>
  types.map((type) => acenWorksheet(store, year, type.id));

import { ALL_COHORTS, COHORT_DETAIL } from "../../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../../students/demoData";
import { CURRICULUM, TRANSITION_BRIDGE } from "../../students/courses";
import { curriculumProgram } from "../../tracker/trackerData";
import { siteRows } from "../../setup/sites";
import { courseRows } from "../../setup/courseCatalogue";
import { abnReportById } from "../../../config/abn";
import { abnPeriod } from "./abnYears";
/* ⚠️ DEMO FIXTURE — delete this import with the file it names. */
import { abnDemoHistory } from "./abnDemoHistory";

/* ============================================================================
   ABN — THE FIGURES THIS APP CAN COUNT
   ----------------------------------------------------------------------------
   Three modules of seventeen are counted from the college's own rows:

     3   Institutional sites     students at each site
     9   Nursing students        students in NUR 100-level and 200-level courses
     13  Graduation rate         graduates from cohorts that finished in the year

   Module 14's rate is worked out here too, but from two numbers Betty types.

   ── 🔴 "AS OF THE FIRST DAY OF FALL" — AND WE CANNOT STAND ON A DAY ─────
   ABN counts enrolment on the first day of Fall classes. The same limit the
   ACEN worksheet records applies: a semester is stored as a term, not as a
   span of days, so the app counts who is on a roster NOW and says so. The
   worksheet prints that beside the figure rather than letting it borrow a
   date it was not taken on.

   ── THE DEFINITIONS ARE BORROWED, NOT NEW ───────────────────────────────
     "a nursing student"     the `active` lens — the same one #7, #15, #49 and
                             ACEN count, so every screen agrees on the size of
                             the college
     a student's NUR band    read off the courses in their cohort's current
                             term, from the same CURRICULUM the Tracker draws
     graduation              `cohort.graduates` over `cohort.census`, the
                             on-time, original-intake rule #13 and ACEN use.
                             ⚠️ STILL OURS for ABN. Question 3 asked Betty
                             for her method and came back blank (2026-09-28);
                             Dinesh: there is no second chance to ask, so
                             keep the rule every other screen already uses.
                             ABN lets the college state its own method, and
                             module 13's box is where she says this one.

   ── 🔴 EACH FIGURE IS FOR ONE OF THE THREE REPORTS — 2026-09-28 ─────────
   Betty, question 2: ADN (with the Embedded PN), PN Stand-Alone Martin and
   PN Stand-Alone Bibb each file their own report. `report.cohorts` in
   `config/abn.js` decides which cohorts a figure counts, so a student is
   counted in exactly one of the three.

   ⚠️ SO A SITE'S COUNT HERE IS NO LONGER #49's. #49 counts every nursing
   student at Bibb; the ADN report's Bibb row counts only the ADN ones, and
   the Bibb PN report counts the rest. Across the three reports the site
   rows still add up to #49's figure — that is the check.
   ========================================================================= */

const shortLabel = (cohort) =>
  [cohort.code, cohort.program, cohort.track].filter(Boolean).join(" ");

/* ── WHICH NUR BAND A COHORT IS IN THIS TERM ────────────────────────────
   Read from the courses, not the semester number. Semesters 1–3 happen to be
   NUR 1xx and 4–5 NUR 2xx for ADN, but a Mobility cohort's first term is
   NUR 209 — a 200-level course in a term the Tracker numbers before 4.
   Asking the course is the rule that stays true. */
export function nurBand(cohort) {
  const program = curriculumProgram(cohort);
  const position = cohort.semester ?? 0;

  const term =
    program === "Transition"
      ? position === 1
        ? TRANSITION_BRIDGE
        : CURRICULUM.Transition?.[position - 2]
      : CURRICULUM[program]?.[position - 1];

  const nursing = (term ?? []).find((code) => code.startsWith("NUR "));
  if (!nursing) return null;
  return Math.floor(Number(nursing.slice(4)) / 100) * 100;
}

export const BANDS = [100, 200, 300, 400];

function studentsCounted(report) {
  const running = ALL_COHORTS.filter((c) => c.status === "flight" && report.cohorts(c));
  return running.map((cohort) => ({
    cohort,
    band: nurBand(cohort),
    count: ALL_STUDENTS.filter(
      (s) => matchesLens(s, "active") && s.cohort?.id === cohort.id,
    ).length,
  }));
}

function inPeriod(when, period) {
  const parsed = Date.parse(when);
  if (Number.isNaN(parsed)) return false;
  const day = new Date(parsed).toISOString().slice(0, 10);
  return day >= period.from && day <= period.to;
}

export function abnFigures(year, reportId) {
  const period = abnPeriod(year);
  const report = abnReportById(reportId);

  const byCohort = studentsCounted(report);

  /* ── 3 · SITES ─────────────────────────────────────────────────────────
     The sites this report lists — every site for the ADN report, the one
     campus for a Stand-Alone PN. Name, address and coordinator are #49's;
     the count is this report's own cohorts at the site, summed from the
     rows under it, so "Show working" adds up to the figure it sits under. */
  /* No list in config means "wherever this report's cohorts are taught" —
     any status, so a site keeps its row in a year its last class graduated. */
  const taughtAt = new Set(ALL_COHORTS.filter((c) => report.cohorts(c)).map((c) => c.site));
  const sites = siteRows()
    .filter((site) => (report.sites ? report.sites.includes(site.name) : taughtAt.has(site.name)))
    .map((site) => {
      const rows = byCohort
        .filter((row) => row.cohort.site === site.name)
        .map((row) => ({
          key: row.cohort.id,
          label: shortLabel(row.cohort),
          detail: `Semester ${row.cohort.semester} of ${row.cohort.of}`,
          value: row.count,
        }));
      return {
        id: site.id,
        name: site.name,
        address: site.address,
        administrator: site.administrator,
        students: rows.reduce((a, r) => a + r.value, 0),
        rows,
      };
    });

  /* ── 9 · NUR BANDS ─────────────────────────────────────────────────── */
  const bands = BANDS.map((band) => ({
    band,
    count: byCohort
      .filter((row) => row.band === band)
      .reduce((a, row) => a + row.count, 0),
    rows: byCohort
      .filter((row) => row.band === band)
      .map((row) => ({
        key: row.cohort.id,
        label: shortLabel(row.cohort),
        detail: `Semester ${row.cohort.semester} of ${row.cohort.of} · ${row.cohort.site}`,
        value: row.count,
      })),
  }));
  const enrolled = bands.reduce((a, b) => a + b.count, 0);

  /* ── 13 · GRADUATION ───────────────────────────────────────────────── */
  const finished = ALL_COHORTS.filter(
    (c) => c.status === "graduated" && report.cohorts(c) && inPeriod(c.when, period),
  );

  let gradRows = finished.map((c) => ({
    key: c.id,
    label: shortLabel(c),
    detail: c.when,
    census: c.census,
    onTime: c.graduates,
    joined: COHORT_DETAIL[c.id]?.reinstated ?? 0,
  }));

  /* ⚠️ DEMO FIXTURE, and only when the real count found nothing. */
  let fromFixture = false;
  if (gradRows.length === 0) {
    const demo = abnDemoHistory(year, reportId);
    if (demo) {
      gradRows = demo;
      fromFixture = true;
    }
  }

  const census = gradRows.reduce((a, r) => a + r.census, 0);
  const onTime = gradRows.reduce((a, r) => a + r.onTime, 0);
  const joined = gradRows.reduce((a, r) => a + r.joined, 0);

  return {
    year,
    report,
    period,
    sites,
    bands,
    enrolled,
    graduation: {
      census,
      onTime,
      /* null, never 0, when nobody finished — "nobody was due to" is not
         "nobody made it". */
      rate: census > 0 ? Number(((onTime / census) * 100).toFixed(2)) : null,
      rows: gradRows,
      fromFixture,
    },
    /* Everybody who graduated in the year, including reinstated joiners the
       rate leaves out. Module 14's "all graduates" basis divides by this. */
    graduates: gradRows.length > 0 ? onTime + joined : null,
  };
}

/* ── 10 · CURRICULUM ────────────────────────────────────────────────────
   The courses a report lists, split the way ABN takes them: every taught
   course, then electives as ONE row. The ADN report lists the whole
   catalogue; a Stand-Alone PN lists only the courses in the PN curriculum —
   the one place the three reports' course tables differ. */
export function abnCourses(reportId) {
  const report = abnReportById(reportId);
  const inProgram = report?.curriculum
    ? new Set((CURRICULUM[report.curriculum] ?? []).flat())
    : null;
  const courses = courseRows().filter((c) => !inProgram || inProgram.has(c.code));
  return {
    taught: courses.filter((c) => c.code !== "HUM ELE"),
    elective: courses.find((c) => c.code === "HUM ELE") ?? null,
  };
}

/* ── 14 · JOB PLACEMENT ─────────────────────────────────────────────────
   Worked out from what Betty typed. ABN lets the college say whether the rate
   is over everybody who replied (a sample) or over every graduate — so the
   division follows her answer to that question, not ours. */
export function placementRate(values, graduates) {
  const employed = toNumber(values.employed);
  const replied = toNumber(values.replied);
  if (employed == null) return null;

  const over = values.basis === "total" ? graduates : replied;
  if (over == null || over === 0) return null;
  return {
    rate: Number(((employed / over) * 100).toFixed(2)),
    employed,
    over,
    overLabel: values.basis === "total" ? "graduates" : "who replied",
  };
}

export function toNumber(value) {
  if (value == null || value === "") return null;
  const n = Number(String(value).replace(/[,\s%]/g, ""));
  return Number.isFinite(n) ? n : null;
}

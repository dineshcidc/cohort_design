import { abnSheet } from "./abnSheet";
import {
  confirmModule,
  isolateYear,
  peekAbnState,
  sendReport,
  setField,
  submissionFor,
} from "./abnStore";

/* ============================================================================
   ⚠️ DEMO DATA — ONE COMPLETED YEAR, TO SHOW WHAT "DONE" LOOKS LIKE
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-24: "2025-nu oru card add pannalaam, adhula oru dummy last
   year … view page and copy sheet page UI kaattalaam, so dev team paatha
   innum konjam idea varum. Note: idhu thani flow."

   FY 2025, all THREE reports (`config/abn.js`, Betty 2026-09-28), every
   module answered and confirmed, marked sent in April 2026 — ABN's window,
   Betty's question 5; it read November until her answer. It gives the three
   screens a finished state to look at:

     the list        a "Sent" card under Older year reports
     the worksheet   every answer filled in, read-only — the year has gone
     the archive     the frozen sheet, exactly as it was sent

   🔑 "THANI FLOW" IS ENFORCED, NOT HOPED FOR. The year is `isolated`
   (`abnStore.js`), so its answers never become FY 2026's draft — FY 2026
   still opens empty, as it would on the college's real first April. That
   was the reason the first seed came out earlier the same day.

   Every value is invented. A real installation starts with none of it
   (client Q8). Delete this file and its imports.
   ========================================================================= */

const FY = 2025;

/* The ADN report's answers. The two Stand-Alone PN reports are built from
   them below — the college's facts are the same college's, and only what a
   PN program answers differently is changed. */
const ANSWERS = {
  institution: { accredited: "yes", organisation: "sacscoc", status: "full", lastVisit: "2019", nextVisit: "2029" },
  program: {
    accredited: "yes",
    organisation: "acen",
    status: "full",
    lastVisit: "2021",
    nextVisit: "2029",
    conceptBased: "yes",
    programType: "1plus1",
  },
  sites: {},
  oneplusone: { onlyPn: "3", onlyAdn: "6", both: "4" },
  budget: { total: "17", admin: "2", faculty: "9", clinical: "4", support: "2" },
  degrees: {
    counts: {
      doctorate: { clinical: "1", classroom: "1" },
      masters: { clinical: "7", classroom: "2" },
      bachelors: { clinical: "4", classroom: "0" },
      associate: { clinical: "0", classroom: "0" },
    },
  },
  ratios: {
    ratios: {
      didactic: { min: "10", max: "54" },
      skills: { min: "6", max: "10" },
      simulation: { min: "4", max: "8" },
      acute: { min: "6", max: "8" },
      ltc: { min: "8", max: "10" },
    },
  },
  vacancies: { faculty: "2", clinical: "1", barriers: ["salary", "applicants"] },
  students: { notAdmitted: "38", constraints: ["clinical", "faculty"] },
  curriculum: {},
  testing: {
    uses: "yes",
    products: ["ati"],
    use: ["remediation", "curriculum"],
    specialty: "every",
    predictor: "last",
    sole: "no",
  },
  outofstate: { any: "no" },
  graduation: {
    method:
      "Graduates who finished within the program's advertised length, divided by the students enrolled in those cohorts on the census date. Students who rejoined from another cohort count towards the cohort they started in.",
  },
  placement: {
    replied: "41",
    employed: "38",
    basis: "sample",
    /* 🔴 The graduation-day survey — Betty, question 9. */
    method:
      "Graduates complete a survey on graduation day. The rate is graduates with a job as an LPN or RN, out of the graduates who answered it — a sample, not all graduates.",
  },
  changes: { changes: ["contact"] },
  attestation: {
    preparerIsAdmin: "yes",
    adminName: "Betty Coleman",
    adminTitle: "Director of Nursing Programs",
    attested: true,
  },
};

/* A Stand-Alone PN: program type PN, no module 4, and its own counts. */
const { oneplusone: _adnOnly, ...SHARED } = ANSWERS;

const pn = (overrides) => ({
  ...SHARED,
  program: { ...ANSWERS.program, programType: "pn" },
  ...overrides,
});

const REPORTS = {
  adn: { answers: ANSWERS, sentOn: "2026-04-14T16:10:00.000Z" },
  "pn-martin": {
    answers: pn({
      budget: { total: "4", admin: "0.5", faculty: "2", clinical: "1", support: "0.5" },
      students: { notAdmitted: "11", constraints: ["clinical"] },
      placement: { ...ANSWERS.placement, replied: "11", employed: "11" },
    }),
    sentOn: "2026-04-15T15:20:00.000Z",
  },
  "pn-bibb": {
    answers: pn({
      budget: { total: "4", admin: "0.5", faculty: "2", clinical: "1", support: "0.5" },
      students: { notAdmitted: "9", constraints: ["faculty"] },
      placement: { ...ANSWERS.placement, replied: "12", employed: "12" },
    }),
    sentOn: "2026-04-15T17:05:00.000Z",
  },
};

let done = false;

export function seedAbn() {
  if (done) return;
  done = true;

  for (const [reportId, { answers, sentOn }] of Object.entries(REPORTS)) {
    if (submissionFor(peekAbnState(), FY, reportId)) continue;

    for (const [moduleId, values] of Object.entries(answers)) {
      for (const [fieldId, value] of Object.entries(values)) {
        setField(FY, reportId, moduleId, fieldId, value);
      }
      confirmModule(FY, reportId, moduleId, "2026-04-08T14:00:00.000Z");
    }
    isolateYear(FY, reportId);

    sendReport(FY, reportId, abnSheet(FY, reportId, peekAbnState()), "Betty Coleman", sentOn);
  }
}

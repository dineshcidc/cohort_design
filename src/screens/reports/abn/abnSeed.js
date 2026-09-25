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

   FY 2025, every module answered and confirmed, marked sent on November 3,
   2025. It gives the three screens a finished state to look at:

     the list        a "Sent" card under Older year reports
     the worksheet   every answer filled in, read-only — the year has gone
     the archive     the frozen sheet, exactly as it was sent

   🔑 "THANI FLOW" IS ENFORCED, NOT HOPED FOR. The year is `isolated`
   (`abnStore.js`), so its answers never become FY 2026's draft — FY 2026
   still opens empty, as it would on the college's real first October. That
   was the reason the first seed came out earlier the same day.

   Every value is invented. A real installation starts with none of it
   (client Q8). Delete this file and its imports.
   ========================================================================= */

const FY = 2025;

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
    method:
      "The Director of Nursing Programs emails every graduate six months after graduation. The rate is graduates working as an LPN or RN, out of the graduates who replied — a sample, not all graduates.",
  },
  changes: { changes: ["contact"] },
  attestation: {
    preparerIsAdmin: "yes",
    adminName: "Betty Coleman",
    adminTitle: "Director of Nursing Programs",
    attested: true,
  },
};

let done = false;

export function seedAbn() {
  if (done) return;
  done = true;
  if (submissionFor(peekAbnState(), FY)) return;

  for (const [moduleId, values] of Object.entries(ANSWERS)) {
    for (const [fieldId, value] of Object.entries(values)) {
      setField(FY, moduleId, fieldId, value);
    }
    confirmModule(FY, moduleId, "2025-10-28T14:00:00.000Z");
  }
  isolateYear(FY);

  sendReport(FY, abnSheet(FY, peekAbnState()), "Betty Coleman", "2025-11-03T16:10:00.000Z");
}

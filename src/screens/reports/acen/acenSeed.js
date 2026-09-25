import { EXPECTED_LEVELS } from "../../../config/acen";
import { acenSheet } from "./acenSheet";
import {
  peekAcenState,
  sendReport,
  submissionFor,
  updateWorksheet,
  setGeneralField,
  confirmGeneral,
  isolateYear,
} from "./acenStore";

/* ============================================================================
   THE DEMO'S ONE FILED YEAR — so the archive can be looked at
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-21: "add one last year card for history 2025 — just we show
   UI for now."

   🔑 The same call `reportSeed.js` records, and right for the same reason: a
   prototype that only ever shows the empty state teaches nobody what the full
   one looks like. Half of what screen 1 is FOR is Betty's question "2025-la
   enna sonnom?", and with nothing filed there is nothing on screen to answer
   it — and no frozen sheet to review at all.

   ⚠️ DEMO DATA. A real installation starts with none of it — client Q8, "start
   fresh, nothing historical", which is about an INSTALL. The developer wiring
   real storage deletes this file and the one import of it.

   ── 🔑 THE SHEET IS REAL, NOT INVENTED ──────────────────────────────────
   It is built by running `acenSheet` for 2025 exactly as screen 3 does, so the
   archive shows a submission that adds up — and its completion rate comes out
   at 50 / 70 = 71.43%, which is the figure the client's own Program Data
   workbook prints for the same two cohorts.

   ⚠️ THE STORE USED TO CARRY THIS AS A CONSTANT WITH `sheet: null`, and the
   frozen view was going to have to explain the hole. That is a demo artefact
   leaking into a screen. Seeding through the real `sendReport` instead means
   the archive has one kind of record to draw and no special case.

   🔴 OCTOBER, NOT NOVEMBER — 2026-09-25. This date was November 14 because
   Betty had said of the previous report "pona November-la anuppinom". Her
   answer to question 15 puts ACEN's deadline in October (open the 12th, due
   the 23rd, for 2026), so a demo filed in November would be a demo filed
   after the form had closed. October 20 sits inside a window of the same
   shape, a few days before the deadline.
   ========================================================================= */

const DEMO_YEAR = 2025;
const DEMO_SENT_ON = "2025-10-20T15:20:00.000Z";
const DEMO_BY = "Betty Coleman";

/* ── 🆕 WHAT BETTY TYPED IN 2025 — Dinesh, 2026-09-21 ────────────────────
   "For old 2025 i see still some all filed as — … so add some dummy count
   need to show right."

   🔑 He is right, and the first version was half a demo. It froze the figures
   the app COUNTS and left everything a person supplies blank, so the archive —
   the whole reason the seed exists — showed a column of dashes. A filed report
   with nothing in it teaches nobody what a filed report looks like.

   ⚠️ THE FIGURES ARE INVENTED, AND THAT IS ONLY ALLOWED HERE. A demo record of
   a past year is the same kind of thing as an invented cohort: clearly
   historical, clearly ours, and the only way to review the screen that draws
   it.

   🔴 THE TARGETS ARE NOT INVENTED ANY MORE — 2026-09-22. This block used to
   say the live worksheet "still opens with empty targets, because questions 3,
   4 and 5 to Betty ask what the faculty's expected levels actually are and the
   answers have not come back". They have come back, so the seed reads the same
   `config/acen.js` the live worksheet does.

   🔑 One source or the archive drifts. A 2025 sheet carrying a target the
   college never set, beside a 2026 worksheet carrying the one it did, is two
   answers to "what were we aiming at?" on the one screen whose whole job is to
   say what was filed.

   ── ONE OF THEM MISSES, ON PURPOSE ──────────────────────────────────────
   ADN's licensure rate comes in at 78.26 against a target of 80. It is the
   more interesting half of the design: the frozen sheet has to carry a "No"
   AND the explanation ACEN demands beside it, and a seed where everything
   passed would never show either.

   🔴 PN WAS MOSTLY BLANK UNTIL 2026-09-23. It had targets and nothing else,
   on the reasoning that no PN cohort finished inside the 2025 window so there
   were no graduates to survey. True about the cohorts, and the wrong thing to
   show: a filed report with one full section and one empty one reads as a
   product that half works, not as a year that half happened.

   🟢 So PN now carries the Board's pass rate and both survey counts here, and
   `acenDemoHistory.js` supplies the two figures the app COUNTS. Both halves
   of the 2025 report are complete, and they are complete on the worksheet and
   in the archive alike, because they come from the same place. */
const DEMO_WORKSHEETS = [
  {
    programme: "adn",
    nclexRate: 78.26,
    surveyReplies: 31,
    surveyEmployed: 27,
    /* Spread, never the object itself — a stored record the store then
       patches must not share a reference with the config every other worksheet
       starts from. */
    ela: { ...EXPECTED_LEVELS.adn },
    shortfall: {
      completion: "",
      licensure:
        "Two graduates sat in December after a delayed application. Review sessions have moved to the final term from the 2026 intake.",
      placement: "",
    },
  },
  {
    programme: "pn",
    /* ── 🆕 PN'S PASS RATE IS FILLED IN NOW — Dinesh, 2026-09-23 ─────────
       *"this page tab 2 la i see some lines as empty … all we need to show
       as dummy number thana bro"*.

       🔑 RIGHT FOR THIS ROW, AND THE REASON IS THE PERIOD. The licensure rate
       is the Board's, drawn from CALENDAR YEAR 2024 — it has nothing to do
       with whether a cohort of ours finished in the academic year. This
       college has taught PN for years; people sat the PN paper in 2024. A
       blank here was the seed being incomplete, not the year being empty.

       It clears its target of 80, deliberately: ADN's licensure MISSES and
       carries a plan, so a PN row that passes gives the archive both verdicts
       to look at on one screen.

       The survey counts below are the same demo history — 18 replied, 4 of
       them working in nursing. 4 of 18 clears PN's target of 20 and barely,
       which is the point of that target: most embedded PN graduates carry on
       into ADN rather than take a job. */
    nclexRate: 84.62,
    surveyReplies: 18,
    surveyEmployed: 4,
    /* 🔴 AND PN'S PLACEMENT TARGET IS 20, NOT 85. Betty's own reason: most
       embedded PN graduates carry on into the ADN programme rather than take
       a job. Reading it from config is what keeps the two sections of the
       archive honestly different instead of accidentally identical. */
    ela: { ...EXPECTED_LEVELS.pn },
    shortfall: { completion: "", licensure: "", placement: "" },
  },
];

/* ── 🔴 THE TWO COUNTED ROWS PN LACKED — MOVED OUT, 2026-09-23 ─────────
   This file briefly wrote a completion rate and a graduate count straight
   onto the frozen 2025 sheet, because `acenFigures` counts none for PN in
   that window — the demo PN cohorts graduate in August, the far side of the
   July boundary.

   🔑 IT FIXED THE ARCHIVE AND LEFT THE WORKSHEET BROKEN. Dinesh opened the
   2025 PN worksheet next and found the same two rows still blank, which is
   what a patch applied at the last step always does: the sheet is built FROM
   the figures, so anything corrected after the build corrects one reader and
   none of the others.

   The fixture now lives in `acenDemoHistory.js`, consulted by `acenFigures`
   itself. One source, every screen agrees, and one file to delete. */

const DEMO_GENERAL = {
  institution: {
    governingName: "Example Community College System",
    governingAddress: "135 South Union Street\nMontgomery, AL 36104",
    institutionType: "two-year",
    control: "public",
    singlePurpose: "no",
    specialFocus: "none",
    accreditor: "sacscoc",
    stateAgency: "abn",
  },
  people: {
    ceoFirst: "Marcus",
    ceoLast: "Holloway",
    ceoTitle: "EdD, President",
    ceoPhone: "(205) 555-0101",
    ceoEmail: "president@example.edu",
    ceoCorrect: "yes",
    adminFirst: "Yolanda",
    adminLast: "Prewitt",
    adminTitle: "DNP, RN, Director of Nursing Programs",
    adminPhone: "(205) 555-0148",
    adminEmail: "nursing.admin@example.edu",
    adminCorrect: "yes",
  },
  locations: {
    neuAddress: "1801 Campus Drive\nMartin, AL 35045",
    loc_bibb_name: "Bibb",
    loc_bibb_status: "active",
    loc_bibb_programs: ["practical"],
    loc_bibb_since: "2012",
    loc_bibb_address: "410 Cahaba Street\nCentreville, AL 35042",
    loc_bibb_distance: "38",
  },
  faculty: {
    facultyFullTime: "14",
    facultyPartTime: "6",
  },
};

let done = false;

export function seedAcen() {
  if (done) return;
  done = true;

  if (submissionFor(peekAcenState(), DEMO_YEAR)) return;

  /* The worksheets first, because the sheet is built from them — this is the
     same order the real thing happens in, which is why the seed can use the
     ordinary functions rather than a back door. */
  for (const { programme, ...fields } of DEMO_WORKSHEETS) {
    updateWorksheet(DEMO_YEAR, programme, fields);
  }

  /* Frozen at the moment the app starts, and never again — which is exactly
     what a submission is. If somebody corrects a cohort record later, this
     sheet keeps saying what was sent and the live figures move without it. */
  /* 🆕 SECTION 1 FOR 2025 — every card answered and checked, so the frozen
     sheet has a complete General information tab. Invented, like the rest of
     this file: names, phones and counts a real college replaces.

     ⚠️ ISOLATED, so 2026 does NOT open with these as its draft. A prototype's
     first screen is read as the product's first day (Dinesh's rule from ABN,
     2026-09-24); a 2026 page already full of somebody's CEO would read as the
     app knowing things it cannot. */
  for (const [sectionId, fields] of Object.entries(DEMO_GENERAL)) {
    for (const [fieldId, value] of Object.entries(fields)) {
      setGeneralField(DEMO_YEAR, sectionId, fieldId, value);
    }
  }
  for (const sectionId of Object.keys(DEMO_GENERAL)) {
    confirmGeneral(DEMO_YEAR, sectionId, {}, DEMO_SENT_ON);
  }
  isolateYear(DEMO_YEAR);

  sendReport(
    DEMO_YEAR,
    acenSheet(DEMO_YEAR, peekAcenState()),
    DEMO_BY,
    DEMO_SENT_ON,
  );
}

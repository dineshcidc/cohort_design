import { EXPECTED_LEVELS } from "../../../config/acen";
import { acenSheet } from "./acenSheet";
import {
  peekAcenState,
  sendReport,
  submissionFor,
  updateWorksheet,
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

   🟢 November is the client's own timing — `acen.md` §6 has Betty saying of
   the previous report, "pona November-la anuppinom".
   ========================================================================= */

const DEMO_YEAR = 2025;
const DEMO_SENT_ON = "2025-11-14T15:20:00.000Z";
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

   🔴 PN gets targets but no survey figures, and that is not an oversight — no
   PN cohort finished inside the 2025 window, so there were no graduates to
   survey. The section shows its own `blankNote` saying so, which is a state
   worth being able to look at too. */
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
    nclexRate: null,
    surveyReplies: null,
    surveyEmployed: null,
    /* 🔴 AND PN'S PLACEMENT TARGET IS 20, NOT 85. Betty's own reason: most
       embedded PN graduates carry on into the ADN programme rather than take
       a job. Reading it from config is what keeps the two sections of the
       archive honestly different instead of accidentally identical. */
    ela: { ...EXPECTED_LEVELS.pn },
    shortfall: { completion: "", licensure: "", placement: "" },
  },
];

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
  sendReport(
    DEMO_YEAR,
    acenSheet(DEMO_YEAR, peekAcenState()),
    DEMO_BY,
    DEMO_SENT_ON,
  );
}

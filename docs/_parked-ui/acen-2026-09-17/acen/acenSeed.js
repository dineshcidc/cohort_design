import { PROGRAM_TYPES } from "../../../config/acen";
import { acenWorksheet } from "./acenReport";
import { peekAcen, seedSubmission, setEntered } from "./acenStore";

/* ============================================================================
   DEMO STATE — one filed report, and a draft halfway through
   ----------------------------------------------------------------------------
   The same call `reportSeed.js` records Dinesh making on 2026-09-16: a
   prototype that only ever shows the empty state teaches nobody what the full
   one looks like. It matters more here than it did there. The ACEN archive is
   a feature whose entire value is that it accumulates — reviewed with nothing
   in it, screen #38 reads as a list nobody would ever use, and the
   target-vs-actual mechanic that is the whole shape of the form never fires,
   because every verdict is waiting on a rate somebody has to type.

   ⚠️ DEMO DATA. A real installation starts with none of it. Every empty state
   is still live: clear the session and #34 shows two untouched worksheets and
   an empty archive, exactly as a new college would.

   ── 🔑 THE FIGURES ARE REAL, ONLY THE TYPING IS INVENTED ────────────────
   The submitted 2025 record is built by running `acenWorksheet` for real, so
   the completion rate in the archive is computed from `demoData.js` the same
   way the live one is. Hand-written fields would be fourteen more numbers to
   keep in step, and the first to drift would appear on the screen whose whole
   promise is that a filed figure can be trusted.

   🔑 And the 2025 Associate completion rate is worth watching when this runs:
   50 on-time of 70 at census, 71.43%. The client's own Program Data workbook
   prints 71.4% for the same two cohorts. We did not seed that — it falls out
   of their data through ACEN's definition, and the agreement is the strongest
   evidence we have that the arithmetic on this worksheet is theirs.

   What IS invented is the four things nobody can compute:

       the Board's published pass rates          🌐 external
       the graduate survey's two counts          ✍️ entered
       the ELA targets                           ⚙️ 🔴 placeholders, Q22

   ── AND THE 2026 DRAFT IS DELIBERATELY UNEVEN ───────────────────────────
   Practical is nearly done; Associate has barely started. That is not
   laziness in the seed, it is the honest September state of a report whose
   parts arrive on three different clocks — and it lets one screen show both
   halves of the design at once: a worksheet where every verdict has fired,
   beside one where the missing-data flags are doing the work.
   ========================================================================= */

/* 🔴 PLACEHOLDER FIGURES. The Alabama Board of Nursing publishes a first-time
   pass rate per program per calendar year, and we have not seen one — the
   client has never sent a Board publication, only the cohort-level January
   report `licensure.js` is built from. These are plausible values so the
   verdict mechanic can be reviewed, and every screen marks the field
   `external` so nobody reads them as ours.

   ⚠️ Kept close to, and not equal to, the college's own cross-check. The two
   figures SHOULD differ slightly — the Board counts every first-time taker
   from the program in the calendar year, including graduates of cohorts that
   pre-date go-live — and a seed where they matched exactly would teach a
   reviewer to expect agreement and treat a gap as a fault. */
const FILED_2025 = {
  associate: {
    licensureRate: "89.47",
    responded: "34",
    employed: "31",
    completionNote:
      "Completion held above the ELA. The 0525 Traditional cohort at 66.67% is the outlier and is being reviewed — nine of the eighteen who did not finish on time left in semester 2, which the term progression report bears out.",
  },
  practical: {
    licensureRate: "84.62",
  },
};

/* The 2026 draft. Practical is the one with cohorts completing in this window
   — the two 0825 PN cohorts graduated 8 August 2025 — so it is the one with a
   survey to have run. Associate has nothing to enter yet and is left alone. */
const DRAFT_2026 = {
  practical: {
    licensureRate: "86.36",
    responded: "19",
    employed: "17",
  },
};

function enterAll(year, values) {
  for (const [typeId, fields] of Object.entries(values)) {
    for (const [field, value] of Object.entries(fields)) {
      setEntered(year, typeId, field, value);
    }
  }
}

/* ⚠️ Runs once, and only into an untouched store. The `peekAcen` check is the
   same guard `reportSeed.js` uses and it matters more here: without it, a
   hot reload while somebody is halfway through editing an ELA would restore
   the seeded values over their work. */
export function seedAcen() {
  const store = peekAcen();
  if (store.submitted.length > 0 || Object.keys(store.entered).length > 0) return;

  enterAll(2025, FILED_2025);
  enterAll(2026, DRAFT_2026);

  /* ── THE FILED RECORD ─────────────────────────────────────────────────
     Built AFTER the entered values land, from the live worksheet, then
     frozen. This is exactly what `submitYear` does when Betty presses the
     button on #37 — the seed takes the same path rather than writing a record
     by hand, so a submission made in the prototype and one that came with it
     are the same shape and cannot drift apart. */
  const worksheets = PROGRAM_TYPES.map((type) =>
    acenWorksheet(peekAcen(), 2025, type.id),
  );

  seedSubmission({
    id: "acen2025-seed",
    year: 2025,
    by: "Betty Wilson",
    /* Backdated to the autumn the 2025 report was actually due — after the 13
       October census and before the year turned. A filed record dated this
       minute reads as test data, which is the one thing an archive must not
       do. */
    at: "2025-11-03T15:24:00.000Z",
    worksheets,
  });
}

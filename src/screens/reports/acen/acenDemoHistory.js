/* ============================================================================
   THE DEMO'S OLDER PN COHORTS — so the 2025 report has a PN half
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-23, looking at the 2025 PN worksheet: *"How many students
   completed the program on time / How many graduates were there in total —
   still dash … inagyum namba dummy completed number add panaum thana bro"*.

   ── WHY THE FIGURES WERE BLANK, AND IT WAS NOT A BUG ────────────────────
   `acenFigures` counts completion and graduates from `cohorts/demoData`, and
   the demo's PN cohorts graduate on 8 August 2025. The 2025 report's
   completion window closes on 30 June 2025, so they land in the 2026 report
   instead — the July boundary, which `acenFigures` already records as the
   demo's own quirk rather than an ACEN rule.

   Nothing was wrong. There simply was no PN class of 2025 in the demo.

   ── WHY THE FIX IS HERE AND NOT IN `cohorts/demoData` ───────────────────
   The obvious move is to add a graduated PN cohort to the real cohort list.
   It was rejected, and the reason is the whole shape of this product:

     `ALL_COHORTS` is what the Dashboard, the Cohorts list, Students, the
     Progression Tracker and all five Analytics pages count from.

   One more row there to fill two cells on one ACEN worksheet would move
   figures on five other menus, and every one of those has been checked
   against the client's own workbook. A demo fixture must not be able to do
   that.

   🔑 SO THIS IS A FIXTURE FOR ONE REPORT, NOT A COHORT. It supplies what a
   college's own records would have held for a year that closed before this
   product existed — which is exactly what the first filed year always is.

   ── THE RULES IT PLAYS BY ───────────────────────────────────────────────
     · It applies to ONE year and ONE program type.
     · It is only consulted when the real count found NOTHING. It can never
       overwrite a figure the app actually worked out, so the day a real PN
       cohort lands in this window the fixture goes quiet on its own.
     · Its rows ADD UP to its totals, because "Show working" opens them and a
       breakdown that does not match its headline is worse than none.
     · Its graduation dates fall inside the window the screen prints, so the
       working reads as true when somebody checks it against the period.

   ⚠️ DEMO DATA. The developer wiring real storage deletes this file and the
   two imports of it — `acenFigures.js` and `acenSeed.js`. Nothing else knows
   it exists.
   ========================================================================= */

/* Two intakes finishing together, the same shape as the ADN pair the 2025
   report already carries. 13 + 10 on time out of 16 + 12, and one reinstated
   student walking with them — which is what makes the graduate count 24 while
   the completion count is 23, the distinction card 4 exists to show.

   ⚠️ TWO LABELS PER ROW, BECAUSE `acenFigures` PRINTS TWO. Its working tables
   use `shortLabel` — code, program, track — and its `cohorts` list uses
   `label`, which adds the site and the sitting with a middot between every
   part. A fixture that carried one of them would be visibly not-the-same-thing
   on whichever screen used the other. */
const PN_2025_ROWS = [
  {
    /* 🔴 WAS "0823 PN Embedded, Martin a.m." — Betty's design review Q1:
       embedded is an ADN track, and the college's two Stand-Alone PNs are
       the Martin and Bibb evening classes. Same figures. */
    key: "0823-pn-bibb",
    label: "0823 PN Stand-Alone",
    long: "0823 · PN · Stand-Alone · Bibb · p.m.",
    detail: "Aug 9, 2024",
    census: 16,
    onTime: 13,
    joined: 1,
  },
  {
    key: "0823-pn-pm",
    label: "0823 PN Stand-Alone",
    long: "0823 · PN · Stand-Alone · Martin · p.m.",
    detail: "Aug 9, 2024",
    census: 12,
    onTime: 10,
    joined: 0,
  },
];

const FIXTURES = {
  "2025:PN": PN_2025_ROWS,
};

/* ── WHAT `acenFigures` ASKS FOR ─────────────────────────────────────────
   The same two objects it builds itself, in the same shape, so the screens
   above it cannot tell the difference and do not have to. `period` stays the
   caller's — a fixture supplies rows, never the window they are read in. */
export function acenDemoHistory(year, typeCode) {
  const rows = FIXTURES[`${year}:${typeCode}`];
  if (!rows) return null;

  const census = rows.reduce((a, r) => a + r.census, 0);
  const onTime = rows.reduce((a, r) => a + r.onTime, 0);
  const joiners = rows.reduce((a, r) => a + r.joined, 0);

  return {
    completion: {
      census,
      onTime,
      rate: (onTime / census) * 100,
      cohorts: rows.map((r) => r.long),
      rows: rows.map(({ key, label, detail, census: c, onTime: o }) => ({
        key,
        label,
        detail,
        census: c,
        onTime: o,
      })),
      joiners,
    },

    graduates: {
      count: onTime + joiners,
      rows: rows.map(({ key, label, detail, onTime: o, joined }) => ({
        key,
        label,
        detail,
        onTime: o,
        joined,
      })),
      joiners,
    },
  };
}

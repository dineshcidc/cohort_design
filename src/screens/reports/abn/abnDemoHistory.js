/* ============================================================================
   ⚠️ DEMO FIXTURE — DELETE THIS FILE AND ITS ONE IMPORT
   ----------------------------------------------------------------------------
   The demo's graduated cohorts all finish in May and August 2025, which is
   inside FY 2025. Nothing graduates between October 2025 and September 2026,
   so the open year's graduation rate would be an empty dash — and the first
   screen a reviewer opens would look broken. That is exactly the ACEN
   worksheet's "Ⓐ" problem, and this is the fix the 2025 PN fixture there
   already uses (`acen/acenDemoHistory.js`).

   🔑 Consulted ONLY when the real count finds no cohort in the window. The
   moment a real cohort graduates inside FY 2026, this goes quiet on its own.

   🆕 ONE LIST PER REPORT — 2026-09-28. Three reports a year now
   (`config/abn.js`), so each gets the cohorts that would have finished
   inside it. The two Stand-Alone PN classes are evening cohorts at their own
   campus (Betty: "both are p.m.").

   These cohorts are invented. They do not appear on the Cohorts screen, and a
   real installation starts with none of them (client Q8).
   ========================================================================= */

const HISTORY = {
  /* FY 2025 has real graduated cohorts for ADN and PN Martin
     (`cohorts/demoData`), but none at Bibb — so the sent Bibb report would
     have gone with a blank graduation rate. */
  2025: {
    "pn-bibb": [
      { key: "0825-pn-bibb", label: "0825 PN Stand-Alone", detail: "Aug 8, 2025 · Bibb p.m.", census: 14, onTime: 12, joined: 0 },
    ],
  },
  2026: {
    adn: [
      { key: "0526-rn-trad", label: "0526 RN Traditional", detail: "May 8, 2026", census: 50, onTime: 37, joined: 2 },
      { key: "0526-rn-mob", label: "0526 RN Mobility", detail: "May 8, 2026", census: 14, onTime: 13, joined: 0 },
      { key: "0826-pn-emb", label: "0826 PN Embedded", detail: "Aug 7, 2026 · Martin a.m.", census: 18, onTime: 15, joined: 0 },
    ],
    "pn-martin": [
      { key: "0826-pn-martin", label: "0826 PN Stand-Alone", detail: "Aug 7, 2026 · Martin p.m.", census: 12, onTime: 10, joined: 0 },
    ],
    "pn-bibb": [
      { key: "0826-pn-bibb", label: "0826 PN Stand-Alone", detail: "Aug 7, 2026 · Bibb p.m.", census: 13, onTime: 11, joined: 0 },
    ],
  },
};

export const abnDemoHistory = (year, reportId) => HISTORY[year]?.[reportId] ?? null;

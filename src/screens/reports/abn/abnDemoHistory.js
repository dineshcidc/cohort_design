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

   These cohorts are invented. They do not appear on the Cohorts screen, and a
   real installation starts with none of them (client Q8).
   ========================================================================= */

const HISTORY = {
  2026: [
    { key: "0526-rn-trad", label: "0526 RN Traditional", detail: "May 8, 2026", census: 50, onTime: 37, joined: 2 },
    { key: "0526-rn-mob", label: "0526 RN Mobility", detail: "May 8, 2026", census: 14, onTime: 13, joined: 0 },
    { key: "0826-pn-bibb", label: "0826 PN Stand-Alone", detail: "Aug 7, 2026", census: 13, onTime: 11, joined: 0 },
  ],
};

export const abnDemoHistory = (year) => HISTORY[year] ?? null;

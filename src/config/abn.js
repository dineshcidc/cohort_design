/* ============================================================================
   ABN — THE COLLEGE'S OWN VALUES FOR THE BOARD OF NURSING REPORT
   ----------------------------------------------------------------------------
   The same job `config/acen.js` does for ACEN: every value that belongs to
   THIS college rather than to the Board's rules, in one file, so the next
   institution changes a file rather than a screen.

   🟢 ANSWERED BY BETTY, 2026-09-28 — `docs/04-client-questions/
   ABN-QUESTIONS-FOR-BETTY.md`, questions 2 and 5. Both used to be
   assumptions here.

   🗑️ THE NCLEX PROGRAM CODE STOOD HERE until 2026-09-24, as a `US78XXXXXX`
   placeholder printed on the list page. Dinesh: "namba inga katurom — but
   eppadi add panuvom, atha dev team-kku eppadi solradhu?" A value in a config
   file is invisible to both of them: Betty cannot fill it in, and a developer
   cannot tell it is meant to be hers. It is typed by Betty in a dialog
   (`AbnLoginDialog.jsx`) and held in `abnStore.js` — one code per report.
   ========================================================================= */

/* ── 🔴 THREE REPORTS A YEAR, NOT ONE — Betty, question 2 ────────────────
   "Because of the embedded PN, yes, the ADN (RN) is 1 plus 1, the Martin and
   Bibb PN Stand-alone programs require separate reports for a total of three
   reports."

   Until this answer the app prepared ONE report a year for ADN and PN
   together. Each of these is now its own report: its own NCLEX program code
   (so its own portal login), its own sixteen modules, its own progress, its
   own sheet, its own "sent".

   🔑 `cohorts` IS THE WHOLE DIFFERENCE between the three. It says which
   cohorts a report counts — for the site, enrolment and graduation figures —
   and nothing else in the module knows there are three. A cohort belongs to
   exactly one report:

     adn          RN (Traditional, Mobility), Transition, and the EMBEDDED PN —
                  ABN puts the embedded PN's questions inside the ADN report
     pn-martin    the Stand-Alone PN taught at Martin
     pn-bibb      the Stand-Alone PN taught at Bibb

   `sites` — the sites the report lists in module 3. A Stand-Alone PN is
   taught at one campus, so it names it. `null` (the ADN) means every site
   where one of the report's cohorts is taught — worked out, not typed, so a
   site in Setup that runs none of them is not listed with a 0. 🔴 Since
   Betty's design review Q1 that is Martin alone: Bibb runs only the
   evening PN.

   `curriculum` — which program's courses module 10 lists. `null` (the ADN
   report) is the whole catalogue, as it was; a Stand-Alone PN lists only
   the PN courses.

   `programType` — ABN's own "program type". Module 4 (one-plus-one) is asked
   only of a `1plus1` report, and Betty has now said which one that is, so it
   is read from here rather than from what is typed in module 2. */
export const ABN_REPORTS = [
  {
    id: "adn",
    code: "ADN",
    name: "ADN, with the Embedded PN",
    short: "ADN",
    /* Betty's tracks (design review Q1) — Embedded is an ADN track, and it is
       why this report is 1plus1: those students may leave with a PN. */
    detail: "ADN Traditional · Embedded · Mobility/Transition · Martin",
    programType: "1plus1",
    sites: null,
    curriculum: null,
    cohorts: (c) => c.program !== "PN" || c.track !== "Stand-Alone",
  },
  {
    id: "pn-martin",
    code: "PN",
    name: "PN Stand-Alone, Martin",
    short: "PN Martin",
    detail: "Evening PN · Martin campus",
    programType: "pn",
    sites: ["Martin"],
    curriculum: "PN",
    cohorts: (c) => c.program === "PN" && c.track === "Stand-Alone" && c.site === "Martin",
  },
  {
    id: "pn-bibb",
    code: "PN",
    name: "PN Stand-Alone, Bibb",
    short: "PN Bibb",
    detail: "Evening PN · Bibb campus",
    programType: "pn",
    sites: ["Bibb"],
    curriculum: "PN",
    cohorts: (c) => c.program === "PN" && c.track === "Stand-Alone" && c.site === "Bibb",
  },
];

export const abnReportById = (id) => ABN_REPORTS.find((r) => r.id === id) ?? null;

/* ── 🔴 WHEN THE REPORT IS DUE — Betty, question 5 ───────────────────────
   "No. The ABN report is due in April with a two-week time frame to complete
   and submit. The reporting period for the ABN is October 2025 – September
   2026."

   We had "ABN emails in October, 30 days to submit". Wrong on both counts.

   🔑 THE APRIL AFTER THE YEAR CLOSES. A report on October 2025 – September
   2026 cannot be filed in April 2026, halfway through the year it describes,
   so FY 2026 is due in April 2027. Worked out, not stored per year.

   ⚠️ NO DAY. Betty gave a month and a length, not dates — ACEN's window has
   exact dates because Betty sent ACEN's email; nobody has sent ABN's. So the
   app says "April 2027, two weeks" and never invents an April 14. When a
   real window is known it can be added the way `ACEN_SUBMISSION_WINDOWS` is. */
export const ABN_DUE = { month: "April", window: "two weeks" };

export const abnDueYear = (fiscalYear) => fiscalYear + 1;

/* 🟢 ABN's own rule: "Your password is your (full) NCLEX code with the fiscal
   year (no space)" — code US78000000, password US780000002023. So the
   password is never stored; it is worked out from the code for each year. */
export const abnPassword = (code, fiscalYear) => `${code}${fiscalYear}`;

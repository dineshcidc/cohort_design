/* ============================================================================
   ABN — THE COLLEGE'S OWN VALUES FOR THE BOARD OF NURSING REPORT
   ----------------------------------------------------------------------------
   The same job `config/acen.js` does for ACEN: every value that belongs to
   THIS college rather than to the Board's rules, in one file, so the next
   institution changes a file rather than a screen.

   ⚠️ AN ASSUMPTION, on the Betty question list
   (`docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md`, question 2).
   It is a single value, so an answer is a one-line change — Dinesh,
   2026-09-24: "betty kita irundhu answer vandhalum easy mathikura maari".

   🗑️ THE NCLEX PROGRAM CODE STOOD HERE until later the same day, as a
   `US78XXXXXX` placeholder printed on the list page. Dinesh: "namba inga
   katurom — but eppadi add panuvom, atha dev team-kku eppadi solradhu?" A
   value in a config file is invisible to both of them: Betty cannot fill it
   in, and a developer cannot tell it is meant to be hers. It is now typed by
   Betty in a dialog on the list page (`AbnLoginDialog.jsx`) and held in
   `abnStore.js` — which is also where a developer looks for what to persist.
   ========================================================================= */

export const ABN = {
  /* ── ONE REPORT FOR ADN AND PN ────────────────────────────────────────
     ABN: "If your program has both an active NCLEX-PN and NCLEX-RN program
     code and allows students the option to test for LPN after completion of
     the third semester, LOG IN WITH YOUR ADN NCLEX PROGRAM CODE and complete
     the areas in the report that prompt for PN information."

     That is this college's Embedded PN, so the ABN report is ONE submission a
     year — unlike ACEN, which takes a section per programme type.

     ⚠️ If Betty answers that the Stand-Alone PN has its own login, this
     becomes a list of two reports and each year grows a second worksheet,
     the way ACEN's did. Nothing else here assumes one. */
  programType: "1plus1",
};

/* 🟢 ABN's own rule: "Your password is your (full) NCLEX code with the fiscal
   year (no space)" — code US78000000, password US780000002023. So the
   password is never stored; it is worked out from the code for each year. */
export const abnPassword = (code, fiscalYear) => `${code}${fiscalYear}`;

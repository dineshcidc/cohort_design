/* ============================================================================
   ACEN — THE FACULTY'S EXPECTED LEVELS OF ACHIEVEMENT
   ----------------------------------------------------------------------------
   Three numbers per program type: the level the nursing faculty agreed each
   outcome should reach. ACEN does not set them — the college does, in its own
   systematic evaluation plan — and then reports every result against them.

   🔑 THEY LIVE IN `config/` FOR THE SAME REASON `institution.js` DOES.
   Requirement 19: "Nothing hard-coded to this college — white-label future."
   A target is the most college-specific number in this whole module; the next
   institution to install Easy Cohort will have its own three, and they must be
   changeable without opening a screen file.

   ── 🔴 THEY WERE EMPTY UNTIL 2026-09-22, ON PURPOSE ─────────────────────
   `acenStore.js` opened every worksheet with `ela: { null, null, null }` and
   said why at length: questions 3, 4 and 5 to Betty asked what the faculty's
   levels are, and inventing 70/80/85 would have put three numbers on a
   regulator's form that no faculty meeting ever agreed to.

   🟢 THE ANSWERS CAME BACK. Betty, 2026-09-22, verbatim:

       completion   "50 % or greater for all program options"
       licensure    "Yes, there is a required ELA for licensure. It is 80% or
                     greater for all first-time test takers."
       placement    "85% or greater of graduates will be employed within one
                     year (For Registered Nurses (RNs)) … For embedded PNs the
                     ELA is 20% or greater, because the majority of those
                     students continue in the ADN program (RN)"

   So they are real, they are the college's, and Betty no longer types the same
   three numbers into every worksheet every year.

   ── ⚠️ A DEFAULT, NOT A LOCK ────────────────────────────────────────────
   The worksheet field stays editable and stores what is typed. This file is
   where a fresh worksheet STARTS, so a faculty meeting that moves a target
   next year is one edit here rather than a support call — and Betty can still
   override a single year without touching config at all.

   ── 🔴 AND THE THIRD ONE IS NOT THE SAME FOR BOTH TYPES ─────────────────
   Completion and licensure are one number across the college. JOB PLACEMENT
   IS NOT: 85 for ADN, 20 for PN, and the gap is not a typo — an embedded PN
   graduate mostly does not go and get a job, she carries on into the ADN
   program. That is why this file is keyed by program type rather than
   holding three loose constants.

   🔑 The `id` keys are `acenYears.js`'s — `adn` and `pn`, the same strings the
   URL carries — so a worksheet can look its own levels up with the segment it
   was routed by, and a type this map has no entry for gets empty fields rather
   than another type's targets.
   ========================================================================= */

export const EXPECTED_LEVELS = {
  adn: { completion: 50, licensure: 80, placement: 85 },
  pn: { completion: 50, licensure: 80, placement: 20 },
};

/* The shape a worksheet needs when the program type is unknown — every
   field null, which `acenStore.js` already reads as "nobody has said".

   ⚠️ A FRESH OBJECT EVERY CALL, never a shared constant. These values are
   spread into a stored record that the store then replaces field by field, and
   a caller mutating a module-level object would change the defaults for every
   other worksheet in the session. */
export const expectedLevelsFor = (programme) => ({
  completion: null,
  licensure: null,
  placement: null,
  ...(EXPECTED_LEVELS[programme] ?? {}),
});

/* ============================================================================
   WHY A TARGET IS THE NUMBER IT IS
   ----------------------------------------------------------------------------
   🔴 ONE ENTRY TODAY, AND IT EXISTS FOR A NUMBER SOMEBODY WILL TRY TO FIX.
   PN's job placement target is 20 where ADN's is 85. Read cold, beside a
   placement rate that may well come in at 30, that looks like a typo — and the
   helpful thing to do with a typo on a regulator's form is correct it.

   🟢 It is not a typo. Betty, question 5: "For embedded PNs the ELA is 20% or
   greater, because the majority of those students continue in the ADN program
   (RN)." An embedded PN graduate mostly does not go and look for a job; she
   carries on into the ADN program. A low target is the honest one.

   🔑 SO THE REASON TRAVELS WITH THE NUMBER, IN THE SAME FILE. A target whose
   justification lives in a screen file, a doc, or somebody's memory is a target
   that gets "corrected" the first time the Director changes. This map is keyed
   exactly like `EXPECTED_LEVELS`, so the pair cannot drift apart, and a value
   moved without its reason is visibly a value with no reason.

   ⚠️ NOT EVERY TARGET NEEDS ONE, and most never will. 50 and 80 are ordinary
   numbers that raise no question, and a sentence under each of them would be
   the page explaining what it has not been asked. Absence is the default.
   ========================================================================= */

export const EXPECTED_LEVEL_REASONS = {
  pn: {
    placement:
      /* "embedded" came out 2026-09-28: the PN section is the Stand-Alone PN
         now (Betty, design review Q1). Her own words on the FY 2025 ABN
         report: "Most of the PN graduates were continuing in the ADN
         program." */
      "Lower than the ADN target on purpose: most PN graduates continue into the ADN program rather than take a nursing job.",
  },
};

export const expectedLevelReason = (programme, outcome) =>
  EXPECTED_LEVEL_REASONS[programme]?.[outcome] ?? null;

/* ============================================================================
   WHEN ACEN'S FORM IS OPEN — ONE ENTRY A YEAR, FROM ACEN'S EMAIL
   ----------------------------------------------------------------------------
   🟢 Betty, 2026-09-25, question 15: "This year, the report will launch
   October 12, 2026. We have two weeks to complete the report. The report must
   be completed and submitted by 11:59 EST on October 23, 2026."

   🔴 IT REPLACES AN ASSUMPTION THAT WAS WRONG. The module was built believing
   the report went in NOVEMBER — Betty had said of the last one "pona
   November-la anuppinom". ACEN's deadline is in October, so the demo's sent
   date moved with this answer (`acenSeed.js`).

   🔑 KEYED BY YEAR, NEVER WORKED OUT. ACEN sets the window in the email that
   opens the report, and the days move from year to year. A rule such as "the
   second Monday of October" would be the app asserting a deadline ACEN has not
   announced — the same reason `acenYears.js` refuses to invent a report year
   from the calendar. A year with no entry simply shows no deadline.

   ⚠️ `dueTime` is the words Betty used, kept as words. The form closes on
   ACEN's clock, not the browser's, and turning it into a timestamp would let a
   laptop in another time zone print a different day. */
export const ACEN_SUBMISSION_WINDOWS = {
  2026: { opens: "2026-10-12", due: "2026-10-23", dueTime: "11:59 pm ET" },
};

export const acenSubmissionWindow = (year) =>
  ACEN_SUBMISSION_WINDOWS[year] ?? null;

/* ============================================================================
   SECTION 1: GENERAL INFORMATION — THE THREE ANSWERS BETTY GAVE
   ----------------------------------------------------------------------------
   Betty sent the list of what ACEN's Section 1 asks (2026-09-25,
   `docs/06-Dinesh-Explantion/Reports/acengenerelinfo.md`) with three answers
   filled in:

       #8   institutional accreditor   "Southern Association of Colleges and
                                         Schools Commission on Colleges"
       #9   state regulatory agency    "Alabama Board of Nursing"
       #13  programs at the
            additional location        "Practical"

   🔴 NOT PREFILLED — Dinesh, 2026-09-25: a fresh year opens empty. These
   are shown as hints under their fields ("Betty's answer: …") and Betty
   picks them herself. Kept here as the record of what she said; the hints in
   `acenGeneral.js` spell them out. */
export const ACEN_GENERAL_DEFAULTS = {
  accreditor: "sacscoc",
  stateAgency: "abn",
  locationPrograms: ["practical"],
};

/* ============================================================================
   ACEN — THE FACULTY'S EXPECTED LEVELS OF ACHIEVEMENT
   ----------------------------------------------------------------------------
   Three numbers per programme type: the level the nursing faculty agreed each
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
   programme. That is why this file is keyed by programme type rather than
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

/* The shape a worksheet needs when the programme type is unknown — every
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
   carries on into the ADN programme. A low target is the honest one.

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
      "Lower than the ADN target on purpose: most embedded PN graduates continue into the ADN programme rather than take a nursing job.",
  },
};

export const expectedLevelReason = (programme, outcome) =>
  EXPECTED_LEVEL_REASONS[programme]?.[outcome] ?? null;

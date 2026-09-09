/* ============================================================================
   NCLEX LICENSURE — the figures the Alabama Board of Nursing sends back

   Client Q13, asked 2026-09-04 and answered 2026-09-09: YES, Easy Cohort holds
   these. Her Program Data workbook leaves three lines blank under every
   graduating cohort — tested, passed, pass rate — and those blanks were the
   reason to build this rather than evidence it was out of scope.

   ── HER ANSWER SAID MORE THAN THE QUESTION ASKED, AND IT CHANGED THE SHAPE ──
   The question offered "two numbers per graduating cohort, tested and passed,
   and we calculate the pass rate for you". What came back, verbatim:

     "We receive a monthly report from the Alabama Board of Nursing listing the
      students who tested during that month. In addition, each January the
      Board provides an annual report identifying all students who tested
      during the previous calendar year; this report also indicates whether
      each student passed the NCLEX ON THE FIRST ATTEMPT.

      These reports are reviewed by the program director to track FIRST-TIME
      pass rates against the expected level of achievement for our annual
      accreditation report to ACEN."

   Three things follow, and all three would have been got wrong by building the
   question instead of the answer:

     1  THE RATE IS FIRST-TIME, NOT OVERALL. A graduate who fails and passes on
        a retake is a pass to the student and a FAIL to this figure. ACEN asks
        for the first-time rate and it is the only one the Board reports, so
        `passedFirst` is the field and there is no "passed" field to confuse it
        with. Storing an overall rate would have produced a number that looks
        like the regulatory one and is not.

     2  THE FIGURES ARRIVE TWICE, ON DIFFERENT CLOCKS. The monthly report says
        who SAT. Only the January report says who passed first time. So between
        a graduate sitting the exam and the following January, this system
        knows they tested and cannot know the outcome — a real state, not an
        empty one, and the card has to be able to say so.

     3  THE DENOMINATOR IS A CALENDAR YEAR, NOT A COHORT. The January report
        covers "the previous calendar year", so a graduate who sits in March
        2026 is confirmed in January 2027 — while their cohortmate who sat in
        November 2025 was confirmed in January 2026. One cohort, two reports.
        A rate computed over everyone who has SAT would therefore move every
        January for reasons that have nothing to do with the students. It is
        computed over `confirmed` instead: the ones an annual report has
        actually spoken about.

   ── SO THREE STORED FIGURES, NOT TWO ────────────────────────────────────

       sat          have taken the exam            (monthly reports)
       confirmed    of those, the ones an annual   (January report)
                    report has reported on
       passedFirst  of THOSE, passed first time    (January report)

       first-time pass rate  =  passedFirst / confirmed

   `sat - confirmed` is the wait. `walked - sat` is the graduates who have not
   sat yet, which is a different gap and reads differently to a director: one
   is the Board being slow, the other is a graduate who has not booked.

   ── ⚠️ WHAT IS STILL OPEN: THE THRESHOLD ────────────────────────────────
   "Against the expected level of achievement" means there IS a benchmark, and
   she did not say what it is. So the rate is printed plain, with no colour and
   no verdict — the same rule #10 applies to progression, where the college has
   no published threshold either. Colouring 86% red or green on a number we
   picked ourselves would be inventing an accreditation judgement. It is the
   one new question this batch produced.

   ── AND WHY THIS IS ITS OWN MODULE ──────────────────────────────────────
   #11's cohort Overview draws the card; #7's Dashboard counts the cohorts
   still missing figures. `cohorts/demoData.js` already imports from
   `dashboard/demoData.js`, so putting this in either one would have made the
   other import backwards. It imports nothing, which is what lets both have it
   — the same reason `termBoundary.js` was extracted.
   ========================================================================= */

/* EVERY graduated cohort has a key, and an unentered one holds `null` rather
   than being absent. "Missing" is then a value this file states, not a
   subtraction someone else has to remember to perform against a cohort list
   that lives in another module. */
export const LICENSURE = {
  /* Graduated May 2025, 38 walked. Two sat in 2026 and are waiting on the
     January 2027 report, which is the case the whole `confirmed` field exists
     for: the rate is 31/36, NOT 31/38. */
  "0525-rn-trad": { sat: 38, confirmed: 36, passedFirst: 31, report: "January 2026" },

  /* Settled. Everyone sat, everyone is confirmed — what a finished cohort
     looks like, and the only one of the four that reads as a plain figure. */
  "0525-rn-mob": { sat: 14, confirmed: 14, passedFirst: 13, report: "January 2026" },

  /* Both gaps at once: one graduate of the fourteen has not sat at all, and
     one of the thirteen who did sat this year and is not yet confirmed. The
     two gaps mean different things and the card names them separately. */
  "0825-pn-am": { sat: 13, confirmed: 12, passedFirst: 11, report: "January 2026" },

  /* Nothing entered. Client Q8 is "start fresh, nothing historical", so on day
     one EVERY graduated cohort looks like this — which makes the empty state
     the common case rather than the rare one, and the reason the Dashboard
     carries a queue row for it. */
  "0825-pn-pm": null,
};

/* How each cohort reads in a sentence. It sits here rather than being derived
   from an id or looked up in `ALL_COHORTS`, because the Dashboard's queue row
   needs it and `cohorts/demoData.js` already imports from
   `dashboard/demoData.js` — a lookup would close that loop. Four hand-written
   strings against a cycle is the cheaper trade, and the render test checks
   every key here has a cohort. */
export const LICENSURE_LABEL = {
  "0525-rn-trad": "0525 RN · Traditional",
  "0525-rn-mob": "0525 RN · Mobility",
  "0825-pn-am": "0825 PN · a.m.",
  "0825-pn-pm": "0825 PN · p.m.",
};

export const missingLicensure = () =>
  Object.entries(LICENSURE)
    .filter(([, v]) => !v)
    .map(([id]) => id);

/* `walked` is passed in rather than looked up — everyone who graduated, which
   is the original-intake graduates PLUS reinstated joiners who finished
   alongside them. It is NOT `cohort.graduates`: that field is the completion
   rate's numerator and deliberately excludes joiners (Client Q16). A joiner
   who graduates still sits NCLEX, so using it here would quietly shrink the
   denominator of a regulatory figure. */
export function licensureFor(cohortId, walked) {
  const row = LICENSURE[cohortId];
  if (!row) return { entered: false, walked };

  return {
    entered: true,
    walked,
    ...row,
    notSat: Math.max(0, walked - row.sat),
    awaiting: Math.max(0, row.sat - row.confirmed),
    rate: row.confirmed > 0 ? Math.round((row.passedFirst / row.confirmed) * 100) : null,
  };
}

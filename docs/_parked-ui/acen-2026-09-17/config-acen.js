/* ============================================================================
   ACEN CONFIGURATION — the two things the report needs and the college sets

   ⚠️ THIS FILE EXISTS BECAUSE SCREEN #61 DOES NOT. Settings was cut on
   2026-09-15, and `navigation.js` records the whole argument: five of its six
   screens were describing a home that no longer existed, but two of them —
   #59 Institution Profile and #61 ELA Targets — carried DATA the regulators
   need. The decision was that neither needs a screen; both need values, held
   in config, "configured once, reused annually" in the client's own words.

   The NCLEX program code went to `institution.js`. The ELA targets are here.

   ── 🔑 AND THE ELA HALF OF THAT DECISION WAS REVISED — 2026-09-17, Dinesh ──
   Holding an ELA in a config file is not the same trade as holding an NCLEX
   code there, and `REPORTS.md` §9 had already said so before either was
   built:

       NCLEX code    entered once, never changes      -> config is right
       ELA target    FACULTY-SET, revised after an    -> config means a
                     accreditation review                DEVELOPER for every
                                                         revision

   ACEN's own definition is what makes the difference: an ELA is "a measurable
   index identified by the faculty" that should be "high enough as to be
   genuine and encourage continuous improvement" — a number whose whole
   purpose is to be argued about and moved. A value the faculty are expected
   to revise cannot live somewhere only a developer can reach.

   So the values below are DEFAULTS, and the ACEN report builder (#35) edits
   them in place. This file is where a fresh install starts and where the
   product's answer lives if nobody ever touches one.

   ── 🔴 THE NUMBERS BELOW ARE PLACEHOLDERS, AND MUST BE SHOWN AS SUCH ────
   Client question Q22 — the ACEN threshold — is still open. Nothing Betty has
   sent names a target for any of the three outcomes, so these are starting
   points chosen to be plausible, not figures she has given. Every screen that
   prints one says `not yet confirmed` beside it until she does.

   ⚠️ A placeholder convincing enough to look real is the kind that survives
   into a client demo — the same caution `institution.js` states about the
   college's name, and the reason that field is still empty. The difference
   here is that a blank ELA makes the whole target-vs-actual mechanic
   undrawable, so these carry a value AND carry the warning with it.
   ========================================================================= */

/* ── THE TWO PROGRAM TYPES ACEN REPORTS ON ───────────────────────────────
   🟢 ACEN: data is required "by overall program type only", and "if your NEU
   has multiple programs you will be required to fill out the requested
   information for each individual program."

   Our six programme rows collapse into these two. `programmes.js` already
   carries the mapping as `FAMILY` — ADN for RN, Transition and Paramedic, PN
   for the two PN tracks — so the grouping is read from there rather than
   listed again here. `acenReport.js` does the join; this file only names the
   two buckets and what ACEN calls them.

   ⚠️ CERTIFICATION EXAMINATION PASS RATE IS NOT HERE, on purpose. 🟢 It
   applies only to post-licensure graduate and APRN programs — Direct Entry
   Master's, Generic Master's, Clinical Doctorate. This college runs two
   pre-licensure undergraduate programs and neither is in scope, so there is
   no fourth outcome and no screen should offer one. */
export const PROGRAM_TYPES = [
  {
    id: "associate",
    /* ACEN's word, which is what the form asks for. */
    acen: "Associate",
    /* The college's word, which is what Betty reads. Both are printed —
       `programmes.js` makes the same point about `ADN` and `RN`: "the two
       have to be shown together or the screen and the record stop matching". */
    family: "ADN",
    label: "ADN · Associate Degree Nursing",
  },
  {
    id: "practical",
    acen: "Practical",
    family: "PN",
    label: "PN · Practical Nursing",
  },
];

export const programTypeById = (id) =>
  PROGRAM_TYPES.find((t) => t.id === id) ?? null;

/* ── EXPECTED LEVEL OF ACHIEVEMENT — the defaults ────────────────────────
   One per outcome per program type. 🔴 Placeholders pending Q22.

   🔴 AND A FOURTH ROW IS DELIBERATELY ABSENT. ACEN's text gives explicit ELA
   instructions for program completion and job placement, and does NOT spell
   one out for licensure — yet "Program Outcomes" lists all three as requiring
   assessment. `UNDERSTANDING.md` §7 flags this as an open question. We hold a
   licensure ELA because the balance of the document says one is wanted, and
   the builder marks it `unconfirmed` for a second reason beyond Q22: we are
   not certain ACEN asks for it at all. */
export const ELA_DEFAULTS = {
  associate: { completion: 70, licensure: 80, placement: 85 },
  practical: { completion: 70, licensure: 80, placement: 85 },
};

/* 🟢 "the lower bound of the box is 2" — ACEN's own constraint on the field,
   quoted verbatim in the source. Not a sanity check we invented. */
export const ELA_MIN = 2;
export const ELA_MAX = 100;

/* ── 🟢 ACEN'S NUMBER FORMAT RULES, AS DATA ──────────────────────────────
   Stated explicitly in the source and worth honouring exactly, because a
   field that formats itself as `92.00` and refuses `0.92` prevents a real,
   easy-to-make submission error — somebody entering a rate the way a
   spreadsheet stores one.

       accepted    XX · X.XX · XX.XX · XX.X      92 · 9.20 · 92.00 · 92.0
       rejected    0.XX · XX%

   ⚠️ `0.92` is not "a typo for 92". It is what you get when a rate is copied
   out of Excel, and it is the single most likely wrong value to reach this
   form — which is why it is called out separately rather than being caught by
   the general range check. A silent coercion to 92 would be worse than a
   rejection: it would be this product guessing at a regulatory figure. */
export const RATE_FORMAT = {
  hint: "Up to two decimal places. No % symbol.",
  /* Digits, optionally a decimal point and one or two digits. Nothing else —
     a leading `+`, a space or a stray `%` all fail rather than being
     stripped. */
  pattern: /^\d{1,3}(\.\d{1,2})?$/,
};

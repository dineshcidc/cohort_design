/* ============================================================================
   ACADEMIC TERMS — and how a cohort code is derived from one

   ⚠️ NOT INVENTED. Every rule below was reverse-engineered from the client's
   own Program Data workbook and then checked against four separate blocks of
   their real data. It matters that this is right: the cohort CODE is the
   client's identifier for a cohort, and #11 derives it from the expected
   graduation term rather than letting anyone type it. A wrong model here
   renames every cohort in the system.

   ── THREE TERMS A YEAR: SPRING → SUMMER → FALL ──────────────────────────
   A cohort advances exactly one semester per term. The first pass assumed
   Fall/Spring only and it failed on their data immediately; adding Summer
   makes all four of their worked examples come out exact:

     "Original SPR 23-start 54"  ADN, 5 semesters, graduates 0824
        Spring23 · Summer23 · Fall23 · Spring24 · SUMMER24   → Aug 2024 ✓

     "Original start SU 2023-34"  ADN, 5 semesters, graduates 1224
        Summer23 · Fall23 · Spring24 · Summer24 · FALL24     → Dec 2024 ✓

     "Original start SP 24- 21"  PN, 3 semesters, graduates 1224
        Spring24 · Summer24 · FALL24                         → Dec 2024 ✓

     "Original 12 started"  PN A p.m., 3 semesters, graduates 0824
        Fall23 · Spring24 · SUMMER24                         → Aug 2024 ✓

   Four for four. This is the model.

   ── THE CODE IS MMYY OF THE FINAL TERM'S GRADUATION MONTH ───────────────
   Their graduations happen three times a year — May, August and December —
   which the page list states independently and which maps one-to-one onto the
   three terms:

     Spring → 05 (May)      Summer → 08 (August)      Fall → 12 (December)

   Checked against every cohort code in the demo set: 1226 is Fall 2026, 0527
   is Spring 2027, 0825 is Summer 2025.

   ⚠️ THERE IS NO TERMS TABLE IN THE PM'S SCHEMA. #51/#52 Academic Terms were
   deferred to Phase 2 and the two fields that had to survive — first day of
   classes and the census date — moved onto the cohort semester at #46. So
   these term options are generated rather than read, and `census_date` remains
   the oldest outstanding PM item (COHORTS.md §10.1).
   ========================================================================= */

export const SEASONS = ["Spring", "Summer", "Fall"];

/* Graduation month per season, as the client's codes encode it. */
const SEASON_MONTH = { Spring: "05", Summer: "08", Fall: "12" };

/* Program length in SEMESTERS, which is the same as length in terms.

   ⚠️ Transition is 3 here and Client Q12 is why it cannot simply be 3:

     "The length depends on the individual student."
      A) from another health field — NUR 209 (Fall only), then NUR 211,
         then NUR 221 → THREE semesters
      B) an LPN with the ACCS concept-based curriculum who passed NCLEX-PN
         within a year → TWO semesters

   So different students inside ONE Transition cohort finish in different
   numbers of terms. 3 is the route-A default used to SUGGEST a graduation
   term; it is never enforced, and #13 captures on-time vs late per student
   precisely because this number cannot decide it. */
/* ── 🔴 TWO PROGRAMS: ADN AND PN — Betty, design review Q1, 2026-09-28 ──
   "Instead of RN (that is the students title once they successfully pass
   boards), please change to ADN." And her cohort table names every program
   as ADN, ADN (embedded), Mobility/Transition or PN.

   So the program is ADN or PN, and everything else is a TRACK of it. Until
   this answer the data said "RN", and "Transition" stood as a program of
   its own beside an RN "Mobility" track — two names for one route (Client
   Q2: "the terms are used interchangeably"), now one: Mobility/Transition.

   ⚠️ THE CURRICULUM KEYS DID NOT CHANGE. `CURRICULUM` still files the three
   course lists as RN, PN and Transition; `curriculumOf` below is the one
   rule from a cohort's program and track to its list. */
export const PROGRAMME_SEMESTERS = {
  ADN: 5,
  PN: 3,
  /* 🆕 The empty demo program — see `CURRICULUM.Example`. Three
     semesters, none of them taught yet. */
  Example: 3,
};

/* ⚠️ LENGTH IS NOT A PROPERTY OF THE PROGRAM ALONE. The TRACK overrides it,
   and missing this produced a wrong cohort code on the first pass: 0525 RN
   Mobility came out as 1225, because the RN program's five semesters were
   applied to a Mobility cohort that runs three.

   Client Q2 and Q12 together are why. A Mobility student already holds a
   credential in another health field, so they skip the first three semesters
   of nursing courses — that is what the asterisk in their tracker means — and
   instead take NUR 209, then join the fourth-semester class (NUR 211) and
   finish with the fifth (NUR 221). Three terms, inside a five-semester
   program.

   It is the same reason the two cohorts sit as separate rows on #9: they share
   a classroom in semesters 4 and 5 and they do NOT share a length, an intake
   or a denominator.

     Traditional          5    the full program
     Embedded             5    the full program, with a PN exit after 3
     Mobility/Transition  3    NUR 209 → NUR 211 → NUR 221   (Q12 route A)

   Q12 route B — an LPN with the ACCS concept-based curriculum who passed
   NCLEX-PN within a year — runs TWO. It is not in this map on purpose: route B
   is a property of the individual student, not of the cohort, so it cannot
   decide a cohort's expected graduation term. It is exactly why #13 captures
   on-time versus late per student rather than deriving it. */
import { MOBILITY } from "../students/courses";
export { MOBILITY };

const TRACK_SEMESTERS = { [MOBILITY]: 3 };

export function semestersFor(programme, track) {
  return TRACK_SEMESTERS[track] ?? PROGRAMME_SEMESTERS[programme] ?? null;
}

/* Tracks per program — Betty's own labels, design review Q1:

     ADN   Traditional · Embedded · Mobility/Transition
     PN    Stand-Alone

   🔴 EMBEDDED IS ADN, NOT PN. We had "PN Embedded". Betty writes "ADN
   (embedded)": an ADN student who may leave with a PN after semester 3 —
   which is what "embedded" meant all along, the PN inside the ADN. The only
   PN program the college runs on its own is the Stand-Alone one, at Martin
   and at Bibb, both evenings. */
export const PROGRAMME_TRACKS = {
  ADN: ["Traditional", "Embedded", MOBILITY],
  PN: ["Stand-Alone"],
  /* No track — it is one example, not two. */
  Example: [],
};

/* 🔴 WAS `["Martin", "Bibb"]`, DECLARED HERE — until #49 landed on
   2026-09-15 and made sites real data. Two lists of the same two strings is
   how a college adds a third campus and finds it missing from the cohort
   form, so this now re-exports the one in `setup/sites.js`.

   Kept as an export rather than changing #11's import: the site select is a
   TERM-adjacent concern from that screen's point of view, and a re-export
   costs one line where a rename would touch a signed-off form. */
export { SITE_NAMES as SITES } from "../setup/sites";

/* Which course list a program and track run — defined beside `CURRICULUM`
   in students/courses.js, which imports nothing, so every screen can reach
   it without a cycle. */
export { curriculumOf } from "../students/courses";
export const SITTINGS = ["a.m.", "p.m."];

/* One integer per term, so "how many terms apart" is subtraction. */
function toIndex(term) {
  return term.year * 3 + SEASONS.indexOf(term.season);
}

function fromIndex(index) {
  return {
    year: Math.floor(index / 3),
    season: SEASONS[((index % 3) + 3) % 3],
  };
}

export function addTerms(term, count) {
  return fromIndex(toIndex(term) + count);
}

export function termsBetween(from, to) {
  return toIndex(to) - toIndex(from);
}

export function termLabel(term) {
  return `${term.season} ${term.year}`;
}

export function parseTerm(label) {
  if (!label) return null;
  const [season, year] = label.split(" ");
  if (!SEASONS.includes(season)) return null;
  return { season, year: Number(year) };
}

/* THE COHORT CODE. Derived, never typed — see the header. */
export function codeForTerm(term) {
  if (!term) return null;
  return `${SEASON_MONTH[term.season]}${String(term.year).slice(-2)}`;
}

/* The graduation term a program of this length reaches from this intake.
   Offered as a SUGGESTION in #11, not a constraint: a cohort held back a term
   is a real thing, and Transition's length genuinely varies per student. */
export function suggestGraduation(intake, programme, track) {
  const length = semestersFor(programme, track);
  if (!intake || !length) return null;
  return addTerms(intake, length - 1);
}

/* Options for the two term selects. Wide enough to cover a cohort being
   entered retrospectively at go-live — Client Q8 means every currently live
   cohort gets created by hand, and the oldest of those started years ago. */
export function termOptions(fromYear = 2023, toYear = 2031) {
  const out = [];
  for (let year = fromYear; year <= toYear; year += 1) {
    for (const season of SEASONS) out.push({ season, year });
  }
  return out;
}

/* Census day per season, used to prefill. It is the college's own calendar
   rather than a rule we are imposing: Fall starts late August, Spring in early
   January, Summer in early June, and the census falls a few days after the
   first day of classes. Editable, always — this is a prefill, not a lock. */
export function suggestCensusDate(term) {
  if (!term) return "";
  const day = { Spring: "01-08", Summer: "06-03", Fall: "08-28" }[term.season];
  return `${term.year}-${day}`;
}

/* "2026-08-28" → "Aug 28, 2026". Month first, per the correction made at #7:
   the college is in Alabama and files with ABN and ACEN. */
export function formatDate(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

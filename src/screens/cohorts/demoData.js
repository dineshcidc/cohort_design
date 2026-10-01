import { COHORTS_IN_FLIGHT } from "../dashboard/demoData";

/* ============================================================================
   COHORTS — DEMO DATA for #9

   ⚠️ The six in-flight cohorts are IMPORTED, not redeclared. They live in
   dashboard/demoData.js because the Dashboard's figures are derived from them,
   and a second set here would drift out of agreement with the stat cards
   within a day. Decision D2: reuse, never fork. #9's extra fields (track,
   sitting, census, progression) were added to that file rather than layered on
   top of it here.

   This file adds the one thing #9 needs and #7 does not: GRADUATED cohorts.
   The Dashboard shows only what is moving; #9 has a status filter precisely
   because it is the full record.

   ── THE FIGURES BELOW ARE THE CLIENT'S OWN ──────────────────────────────
   Unusually for this project, these are not invented. The completion rates,
   headcounts and cohort shapes come straight out of the client's Program Data
   workbook, because four of its blocks are the exact cases #9 has to render:

     0525 RN Traditional   "Original SPR 23-start 54, Grad 36, completion
                            rate 66.6%"                          → 36/54
     0525 RN Mobility      "Original SPR 23 - start 16, Grad 14,
                            completion rate 87.5%"                → 14/16
     0825 PN Martin p.m.   "Original 12 started, 1 failed. 11 Grad,
                            completion rate 91.6%"                → 11/12

   Using their real numbers is deliberate. Betty will recognise these rows on
   sight, which is the fastest way to establish that the screen understands her
   data — and it means the arithmetic on screen is arithmetic she has already
   checked herself.

   ── TWO STRUCTURAL CASES THESE ROWS EXIST TO PROVE ──────────────────────

   1. 🔴 THIS PAIR NO LONGER PROVES WHAT IT WAS BUILT TO PROVE — 2026-09-12.
      It read: "SITTING IS THE ONLY DISCRIMINATOR. 0825 PN Martin a.m. and
      0825 PN Martin p.m. are the same code, program, track AND site."

      Betty, on the prototype: "There are two PN Stand-alone programs. One at
      Bibb and one at Martin, both are p.m. (evening programs)."

      Bibb p.m. we had right. Martin p.m. is THIS cohort — the one whose
      figures are hers — and we had filed it as Embedded. So its track is now
      Stand-Alone, and the a.m. row beside it stays Embedded: an evening PN
      runs on its own, a daytime one sits in the ADN room.

      ⚠️ WHAT THAT COSTS. The a.m./p.m. pair now differ by TRACK as well as
      sitting, so the identity chip's fourth part is no longer exercised by
      any two rows in this data. The chip is unchanged and still correct; it is
      the DEMONSTRATION that has gone. Worth restoring with a pair that is
      genuinely the client's, not by keeping one of her cohorts mislabelled to
      make a point about our own component.

      The a.m. row remains ours, invented — only the three blocks quoted above
      are hers, and Martin p.m. is one of them.

   2. MOBILITY IS ITS OWN COHORT.  0525 RN Traditional and 0525 RN Mobility
      graduate the same month from the same site, and their students sit in the
      same semester 4 and 5 classes — Client Q12: mobility students "join the
      Spring, 4th semester class - NUR 211". But they are two rows because a
      cohort's job is to hold a denominator, and theirs differ: 54 against 16.
      The client's own workbook reports them as separate blocks and then sums
      them (50/70 = 71.4%) for ACEN, which wants both the disaggregated and
      the aggregate view. Recorded in COHORTS.md §12.2, and Q17 asks the
      client to confirm it.

   ── COMPLETION vs PROGRESSION ───────────────────────────────────────────
   `completion` appears ONLY on graduated cohorts and `progression` ONLY on
   in-flight ones. That is not a gap in the data, it is the rule from
   COHORTS.md §5 enforced by the shape of the record:

     progression %  =  Ended / Started, within one term
     completion  %  =  graduates from the ORIGINAL intake / census headcount

   The client calls both of these "completion rate" in places, and conflating
   them produces wrong regulatory numbers. An in-flight cohort has no
   completion rate because nobody has graduated; a graduated cohort's
   final-term progression is not the figure anyone asks for. So each row
   carries exactly one, and #9 swaps the column heading with the status lens
   rather than putting two meanings under one label.

   `graduatedFrom` is the census intake and `graduates` the number who
   finished FROM THAT INTAKE — reinstated joiners who graduated alongside them
   are excluded, which is why 0825 PN p.m. reads 11 of 12 while THIRTEEN
   students actually walked. That exclusion is the client's own rule, and it is
   the reason the data model must remember both a student's original and their
   graduating cohort forever.

   ⚠️ It said fourteen until 2026-09-11. `TERM_HISTORY["0825-pn-pm"]` says
   thirteen — 12 at census, 1 withdrew in semester 1, 2 reinstated joiners in
   semester 2 — and so does the worked example this cohort exists to carry.
   Corrected in the numbers pass. The figure is worth stating carefully rather
   than dropping, because it is the one sentence that explains a 92% completion
   rate printed above a graduation list of thirteen.
   ========================================================================= */

export const COHORTS_GRADUATED = [
  /* 🔴 WAS "0825 PN Embedded, Martin a.m." — ours, invented, and a program
     the college does not run (Betty, design review Q1: embedded is ADN).
     It is the Bibb evening PN now, the other Stand-Alone she named, with the
     same figures. */
  {
    id: "0825-pn-bibb", code: "0825", program: "PN", track: "Stand-Alone",
    site: "Bibb", sitting: "p.m.", semester: 3, of: 3,
    students: 0, census: 16, exceptions: 0,
    graduates: 14, completion: 88,
    milestone: "Graduated", when: "Aug 8, 2025",
  },
  {
    id: "0825-pn-pm", code: "0825", program: "PN", track: "Stand-Alone",
    site: "Martin", sitting: "p.m.", semester: 3, of: 3,
    students: 0, census: 12, exceptions: 0,
    graduates: 11, completion: 92,
    milestone: "Graduated", when: "Aug 8, 2025",
  },
  {
    id: "0525-rn-trad", code: "0525", program: "ADN", track: "Traditional",
    site: "Martin", sitting: "a.m.", semester: 5, of: 5,
    students: 0, census: 54, exceptions: 0,
    graduates: 36, completion: 67,
    milestone: "Graduated", when: "May 9, 2025",
  },
  {
    id: "0525-rn-mob", code: "0525", program: "ADN", track: "Mobility/Transition",
    site: "Martin", sitting: "a.m.", semester: 3, of: 3,
    students: 0, census: 16, exceptions: 0,
    graduates: 14, completion: 88,
    milestone: "Graduated", when: "May 9, 2025",
  },
];

/* In-flight first. A list of cohorts sorted by anything other than "what is
   moving now" would bury the six rows the staff open this screen to see. */
export const ALL_COHORTS = [
  ...COHORTS_IN_FLIGHT.map((c) => ({ ...c, status: "flight" })),
  ...COHORTS_GRADUATED.map((c) => ({ ...c, status: "graduated" })),
];

export function cohortById(id) {
  return ALL_COHORTS.find((c) => c.id === id) ?? null;
}

/* ============================================================================
   #10 COHORT DETAIL — the per-cohort data
   ============================================================================

   ── MEMBERSHIP AND STATUS ARE TWO DIFFERENT THINGS ──────────────────────
   `reinstated` counts JOINERS — students who entered this cohort
   mid-program. `exceptions` counts academic and exit STATES. They are
   deliberately separate numbers and neither is a subset of the other, because
   they answer different questions and one of them is permanent:

     a reinstated joiner is excluded from this cohort's completion-rate
     denominator FOREVER, whatever happens to them afterwards

     an exception is where a student is today, and it changes

   A student can be both. So the roster carries two columns rather than one
   mixed "flag" column, and the arithmetic below keeps them apart:

     students          = original members still active + reinstated joiners
     census            = the ORIGINAL intake only — the ACEN denominator
     exceptionBreakdown sums to `exceptions`, and does NOT include the
                        client's grey "reinstated" fill, because that fill
                        marks membership rather than an exception. Counting it
                        in both places is how a cohort ends up reporting more
                        exceptions than it has students in trouble.

   ⚠️ The breakdowns sum to 3+2+4+2+0+1 = 12, which is the Dashboard's
   `In exception` stat. Same discipline as the 160.

   ── THE NAMED STUDENTS ARE THE DASHBOARD'S ──────────────────────────────
   Six students appear by name in the Dashboard's Recent Changes feed, each
   with a cohort and a status attached. They are seeded into the matching
   rosters here rather than invented again, so that clicking from #7's feed
   into #10 finds the same person in the same state. A demo where Marcus
   Teague withdrew from 0527 RN on the Dashboard and does not appear in 0527
   RN's roster is a demo that gets audited instead of reviewed.
   ========================================================================= */

/* ⚠️ `originalCohort` ON A REINSTATED STUDENT IS NOT DECORATION.

   Client Q16, answered 2026-09-08: a reinstated student's completion counts
   toward the cohort they ORIGINALLY started in, never the one they graduate
   with. Betty's own words on why it is missing everywhere today:

     "Students who reinstate are typically lost in the count because no one
      really goes back to see where they started."

   So this field is the completion rate's denominator seen from the student's
   side, and #16's Timeline is the screen that finally shows it. Before
   2026-09-08 the data had `entrySemester` — where they re-entered — but not
   where they began, which is exactly the half that matters.

   The values are demo cohorts, chosen to be POSSIBLE rather than invented:
   same program, same site, and running earlier than the term the student
   re-entered at. ⚠️ The PM's schema has no `original_cohort_id` yet — see
   STUDENTS.md §7. */
/* ⚠️ SEVEN COURSE NAMES IN THESE NOTES WERE WRONG UNTIL 2026-09-08.

   The client's course document arrived that day and #16's grade tab was the
   first screen to put a student's note NEXT TO the curriculum it refers to.
   The notes had been written months earlier, before we had a course list, so
   they were plausible-looking inventions:

     NUR 203 · NUR 204 · NUR 210   DO NOT EXIST. There are fifteen courses in
                                   the whole college and none of them is these.
     BIO 201 for a semester-3 PN   real course, wrong semester
     NUR 209 for a semester-2 TR   real course, wrong semester
     NUR 114 for a semester-2 RN   real course, wrong semester

   Each is now a course that exists AND belongs to the semester that student is
   sitting in — checked by a script rather than by eye, because seven of ten
   were wrong and the three that were right looked exactly the same.

   The lesson is the one this project keeps relearning: a screen that shows two
   things TOGETHER for the first time is the screen that finds the defect. #15
   found the duplicate students, #10's Progress tab found the census mismatch,
   and #16's grade tab found these. */
export const COHORT_DETAIL = {
  "1226-rn": {
    reinstated: 2,
    exceptionBreakdown: { nursing: 1, incomplete: 1, withdrawing: 1 },
    censusDate: "Jun 4, 2025",
    intakeTerm: "Summer 2025",
    seeded: [
      { name: "Reuben Ortiz", status: "nursing", note: "Unsuccessful · NUR 221" },
      { name: "Talia Brennan", status: "incomplete", note: "NUR 221 · due Oct 4" },
      { name: "Iris Kovacs", status: "withdrawing", note: "Started Sep 1" },
      { name: "Dwayne Ferris", membership: "reinstated", entrySemester: 3, originalCohort: "0526 ADN · Martin" },
      { name: "Nadia Sowell", membership: "reinstated", entrySemester: 4, originalCohort: "1225 ADN · Martin" },
    ],
  },
  "1226-pn": {
    reinstated: 1,
    exceptionBreakdown: { academic: 1, incomplete: 1 },
    censusDate: "Jan 8, 2026",
    intakeTerm: "Spring 2026",
    seeded: [
      { name: "Errol Mbeki", status: "academic", note: "Unsuccessful · SPH 106" },
      /* Q18's case, and the reason it is NUR 113 rather than NUR 115: 113 is
         a SEMESTER 2 course and semester 2 has closed. Her `I` is the one
         holding that term's Ended at 17. NUR 115 would have put it in the
         running term, which is the case #10 could already draw. */
      { name: "Sunni Aldridge", status: "incomplete", note: "NUR 113 · due Sep 18" },
      { name: "Marguerite Pell", membership: "reinstated", entrySemester: 2, originalCohort: "0526 PN · Bibb" },
    ],
  },
  "0527-rn": {
    reinstated: 3,
    exceptionBreakdown: { nursing: 2, incomplete: 1, withdrawing: 1 },
    censusDate: "Aug 29, 2025",
    intakeTerm: "Fall 2025",
    seeded: [
      { name: "Marcus Teague", status: "withdrew", note: "Withdrew Sep 5" },
      { name: "Cole Bassett", status: "withdrawing", note: "Started Sep 4" },
      { name: "Ashley Rowe", status: "incomplete", note: "NUR 211 · due Oct 2" },
      { name: "Odalys Vergara", status: "nursing", note: "Unsuccessful · NUR 211" },
      { name: "Beckett Lyle", status: "nursing", note: "Unsuccessful · NUR 211" },
      { name: "Corinne Adebayo", membership: "reinstated", entrySemester: 2, originalCohort: "0526 ADN · Martin" },
      { name: "Silas Whitcomb", membership: "reinstated", entrySemester: 2, originalCohort: "1225 ADN · Martin" },
      { name: "Fenella Drake", membership: "reinstated", entrySemester: 3, originalCohort: "0526 ADN · Martin" },
    ],
    /* Reinstated students joining when this cohort advances. Name, where
       they came from and the semester they enter — no testing badge
       (removed 2026-09-29, Dinesh: nothing records testing). Enter at 5,
       because that is the semester 0527 moves INTO; this said 3 until
       2026-09-29, a semester the cohort left long ago. */
    planned: [
      { name: "Jonah Pruitt", from: "0526 ADN · Martin", entrySemester: 5 },
      { name: "Maribel Ocasio", from: "0526 ADN · Martin", entrySemester: 5 },
    ],
  },
  /* ⚠️ WAS `{ incomplete: 1, withdrew: 1 }`, corrected 2026-09-07 while
     building #12. Two problems in one entry, both found by cross-checking the
     breakdown against the roster it is supposed to summarise:

       · it claimed a `withdrew` that no student in this roster has — Priya
         Nandan is `optedtemp`. The Overview tab would have shown "Withdrew 1"
         above a Roster showing "Opted out — temporarily".
       · and `withdrew` should not have been counted at all. An EXIT is not an
         active exception: the student has left, so they are neither delayed,
         withdrawing nor repeating, which is what the Dashboard's figure says
         it counts. 0527 RN already followed that rule — its Marcus Teague
         (withdrew) is deliberately outside its breakdown of 4.

     So the rule, now applied consistently across all six in-flight cohorts:
     `exceptionBreakdown` counts students CURRENTLY IN an exception state among
     the active cohort. Exits are excluded and appear only on the roster.

     A nursing failure replaces the phantom withdrawal, which keeps this cohort
     at 2 and therefore keeps the Dashboard's `In exception` total at 12. */
  "0527-tr": {
    reinstated: 0,
    exceptionBreakdown: { incomplete: 1, nursing: 1 },
    /* Fall 2026 — Betty, design review Q1: it is on NUR 209 now, the
       bridge, which is the term a Mobility/Transition cohort starts in. */
    censusDate: "Sep 2, 2026",
    intakeTerm: "Fall 2026",
    seeded: [
      { name: "Priya Nandan", status: "optedtemp", note: "Returning Fall 2027" },
      /* NUR 209, not 211 — Betty, design review Q1: 0527 Mobility/
         Transition is sitting NUR 209, the bridge, this fall. */
      { name: "Hollis Barnwell", status: "incomplete", note: "NUR 209 · due Oct 9" },
      { name: "Garrick Oyelaran", status: "nursing", note: "Unsuccessful · NUR 209" },
    ],
  },
  /* ── 🆕 BETTY'S FOUR, design review Q1 ───────────────────────────────
     0827 ADN takes the roster 1227 RN (Bibb) had, and 0827 ADN (embedded)
     the one 0527 PN Embedded had — see ID_ORDER. Both are in semester 3 and
     entered Easy Cohort part-way through, so neither has term history. */
  "0827-adn": {
    reinstated: 1,
    exceptionBreakdown: { incomplete: 1 },
    censusDate: "Jan 8, 2026",
    intakeTerm: "Spring 2026",
    seeded: [
      { name: "Dana Whitfield", membership: "reinstated", entrySemester: 2, originalCohort: "0527 ADN · Martin" },
      { name: "Wren Halloway", status: "incomplete", note: "NUR 114 · due Oct 16" },
    ],
    planned: [
      { name: "Tobias Renner", from: "0527 ADN · Martin", entrySemester: 4 },
    ],
  },
  "0827-adn-emb": {
    reinstated: 0,
    exceptionBreakdown: {},
    censusDate: "Jan 8, 2026",
    intakeTerm: "Spring 2026",
    seeded: [],
  },
  /* In their first term — nothing has closed yet, which is why there is no
     history, not a go-live gap. */
  "0827-pn": {
    reinstated: 0,
    exceptionBreakdown: {},
    censusDate: "Sep 2, 2026",
    intakeTerm: "Fall 2026",
    seeded: [],
  },
  "0528-adn-emb": {
    reinstated: 0,
    exceptionBreakdown: {},
    censusDate: "Sep 2, 2026",
    intakeTerm: "Fall 2026",
    seeded: [],
  },

  /* ── GRADUATED COHORTS ─────────────────────────────────────────────────
     Added the moment #10 existed, because #9's Graduated lens makes these
     rows clickable — and a list whose rows lead to "not found" is worse than
     a list that does not link at all.

     No `exceptionBreakdown`: nobody in a finished cohort is in an exception
     state today, so the figure is `—` rather than 0. The reasons these
     cohorts shrank are history, and history is the Progress-by-semester
     tab's job, not Overview's.

     `reinstated` still matters here and matters MOST here, because this is
     where the completion rate is actually read. 0825 PN p.m. is the client's
     own worked example: census intake 12, of whom 11 graduated, plus 2 who
     joined by reinstatement and graduated alongside them. Thirteen people on
     the roster, and the rate is 11/12 = 92% — the two joiners count toward
     the cohort they originally started in. */
  "0825-pn-bibb": {
    reinstated: 0,
    exceptionBreakdown: {},
    censusDate: "Aug 28, 2024",
    intakeTerm: "Fall 2024",
    seeded: [],
  },
  "0825-pn-pm": {
    reinstated: 2,
    exceptionBreakdown: {},
    censusDate: "Aug 28, 2024",
    intakeTerm: "Fall 2024",
    seeded: [
      { name: "Rosalie Ferncliffe", membership: "reinstated", entrySemester: 2, originalCohort: "0824 PN · Martin" },
      { name: "Emeka Balogun", membership: "reinstated", entrySemester: 2, originalCohort: "0824 PN · Martin" },
    ],
  },
  "0525-rn-trad": {
    reinstated: 2,
    exceptionBreakdown: {},
    censusDate: "Aug 30, 2023",
    intakeTerm: "Fall 2023",
    seeded: [
      { name: "Lucinda Ashcombe", membership: "reinstated", entrySemester: 3, originalCohort: "0524 ADN · Martin" },
      { name: "Rafferty Nwachukwu", membership: "reinstated", entrySemester: 4, originalCohort: "0524 ADN · Martin" },
    ],
  },
  "0525-rn-mob": {
    reinstated: 0,
    exceptionBreakdown: {},
    censusDate: "Jun 3, 2024",
    intakeTerm: "Summer 2024",
    seeded: [],
  },
};

/* ── ROSTER ──────────────────────────────────────────────────────────────
   Seeded students first, then filler to reach the cohort's real headcount.

   The filler is GENERATED, and that is a deliberate limit rather than a
   shortcut: 0527 RN has 36 students and no design question on this screen is
   answered by hand-writing 36 names. What the roster has to prove is that the
   table renders the states that matter — an exception, a reinstated joiner, a
   plain active student, and enough rows to make the scroll and the sort real.
   The seeded rows carry the states; the filler carries the volume.

   Deterministic on purpose. `Math.random` would reshuffle every name on every
   render, so two people reviewing the same screen would be looking at
   different data, and a screenshot would never match the live page again. */

/* ⚠️ REWRITTEN 2026-09-07 while starting #15 Students List — the old version
   produced DUPLICATE PEOPLE across the system.

   It held one flat list of 60 full names and indexed it per cohort:
   `FILLER_NAMES[i % 60]`. Inside any single cohort that was fine, and #10 only
   ever shows one cohort — so it passed every review. #15 lists all 239
   students at once and the problem was immediate:

     · "Ferdinand Achebe" appeared in NINE different cohorts
     · IDs were `<code prefix> + index`, so `Marcus Teague` in 0527 RN and
       `Amara Whitlock` in 0527 PN were BOTH `20274100` — same id, two people
     · and the same name in two cohorts sharing a code got the same id too

   Two fixes, both about making the whole SYSTEM the unit of uniqueness rather
   than one cohort:

   1. NAMES ARE COMBINED, NOT LISTED. A first-name pool and a surname pool,
      indexed by a GLOBAL student counter. The two pool lengths are COPRIME
      (30 and 31), which is what guarantees the pair never repeats before
      30 × 31 = 930 students — and, because neither index is a multiple of the
      other, both halves of the name change on every step. Picking 30 and 60
      would have given 60 people called Amara.

   2. IDS COME FROM THE GLOBAL COUNTER. Every student in the system gets one
      number, allocated in a fixed cohort order. Eight digits, still opening with
      the intake year so an id carries a hint of when the student started —
      which is how the client's own sheets are ordered.

   Seeded students keep their hand-written names. They are referenced by name
   in the Dashboard feed and in the teaching notes, so they must not move. */

const FIRST_NAMES = [
  "Amara", "Bennett", "Carys", "Dashiell", "Eloise", "Ferdinand",
  "Georgina", "Hector", "Imogen", "Jarrah", "Kestrel", "Lorne",
  "Maeve", "Nial", "Ottoline", "Percival", "Quilla", "Rosalind",
  "Soren", "Tamsin", "Ulric", "Verity", "Wendell", "Xiomara",
  "Yannick", "Zora", "Aurelio", "Briony", "Caspian", "Delphine",
];

/* 47 surnames against 30 first names — coprime, so 1410 unique pairs.
   ⚠️ THE COUNT IS A LEGIBILITY DECISION, not just a uniqueness one. The first
   version held 31 surnames, which spread 239 students at ~8 people per
   surname — and #15 is sorted by surname, so the top of the list read
   "Achebe, Ferdinand · Achebe, Georgina · Achebe, Hector…" six rows deep. Not
   wrong, and real rosters do repeat surnames, but it reads as generated.
   47 brings it to ~5 and the clusters stop dominating. */
const SURNAMES = [
  "Whitlock", "Roscoe", "Emmerson", "Vance", "Tran", "Achebe",
  "Mapp", "Salcido", "Brackley", "Nkemelu", "Amado", "Bevilacqua",
  "Ostrowski", "Fontaine", "Reyes", "Nakamura", "Marchetti", "Ibekwe",
  "Delacroix", "Okereke", "Hanniford", "Castellanos", "Anahera", "Pettibone",
  "Osei-Bonsu", "Lindqvist", "Kingsbury", "Sandoval", "Ravel", "Aturu",
  "Caldicott", "Montrose", "Sasaki", "Beauregard", "Ferraby", "Nwosu",
  "Villanueva", "Achterberg", "Quintero", "Ibori", "Brambleton", "Yates",
  "Okonjo", "Falkenrath", "Duquette", "Kettlewell", "Moreau",
];

/* Coprime pool lengths — see the note above. Asserted rather than assumed,
   because someone adding a 31st first name would silently reintroduce
   duplicates. */
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
if (gcd(FIRST_NAMES.length, SURNAMES.length) !== 1) {
  throw new Error(
    "FIRST_NAMES and SURNAMES lengths must be coprime, or generated names repeat",
  );
}

function generatedName(globalIndex) {
  return `${FIRST_NAMES[globalIndex % FIRST_NAMES.length]} ${
    SURNAMES[globalIndex % SURNAMES.length]
  }`;
}

/* How many rows a cohort's roster holds. Declared separately from `rosterFor`
   because the global id offsets have to be worked out for every cohort BEFORE
   any single roster can be built. */
function rosterSize(cohort) {
  const detail = COHORT_DETAIL[cohort.id];
  if (!detail) return 0;
  /* A graduated cohort's roster is everyone who graduated — and `graduates`
     counts ONLY those from the original intake, because that is the numerator
     of the completion rate. Reinstated joiners graduated too; they are simply
     not in that fraction. So the roster is the sum of both, and the Roster
     tab's arithmetic comes out as the client's own:

         11 original graduated + 2 reinstated joiners = 13 on this roster
         census intake 12  ·  completion rate 11/12 = 92%

     Filling to `students` instead would produce an empty table, since a
     finished cohort has no active students. */
  return cohort.status === "graduated"
    ? cohort.graduates + detail.reinstated
    : cohort.students;
}

/* Where each cohort's block of ids and names begins. Fixed cohort order, so
   the same student keeps the same id across reloads and screenshots.

   🔴 THE ORDER IS ITS OWN LIST SINCE 2026-09-28 (Betty, design review Q1).
   Her real cohorts replaced two of ours and added two, and the screen order
   put the new ones in the middle. Allocating in screen order would have
   given two hundred students new ids — and ids are what the grades, the
   withdrawals and the NCLEX results are keyed on. So the two that took the
   place of ours take their slots (same roster size), and the two new ones
   are allocated LAST. */
const ID_ORDER = [
  "1226-rn", "1226-pn", "0527-rn", "0527-tr",
  "0827-adn-emb", /* the slot 0527 PN Embedded held, 22 */
  "0827-adn",     /* the slot 1227 RN Bibb held, 42 */
  "0825-pn-bibb", "0825-pn-pm", "0525-rn-trad", "0525-rn-mob",
  "0827-pn", "0528-adn-emb",
];

const ID_OFFSETS = (() => {
  const out = {};
  let next = 0;
  const ordered = ID_ORDER.map((id) => ALL_COHORTS.find((c) => c.id === id)).filter(Boolean);
  const rest = ALL_COHORTS.filter((c) => !ID_ORDER.includes(c.id));
  for (const cohort of [...ordered, ...rest]) {
    out[cohort.id] = next;
    next += rosterSize(cohort);
  }
  return out;
})();

/* Eight digits: four-digit intake year, then a stride of 7 off a 4000 base so consecutive
   students are not consecutive numbers — real student numbers never are, and
   a reviewer reading 20264101, 20264102, 20264103 starts wondering if they are row
   indices rather than identifiers. */
function studentId(cohort, globalIndex) {
  const year = cohort.code.slice(2);
  return `20${year}${String(4000 + globalIndex * 7).padStart(4, "0")}`;
}

/* ============================================================================
   TERM HISTORY — the client's Program Data workbook, per cohort (#10 Progress)

   One entry per CLOSED semester. The term the cohort is sitting in right now
   is NOT here: it has a Started but no Ended, because closing it is what #12
   Advance does. That absence is the point — this table records what happened,
   and the current term has not finished happening.

   ── WHAT EACH ROW HAS TO RECONCILE WITH ─────────────────────────────────
   These numbers are not free. Five constraints hold them in place, and
   `checkTermHistory()` below asserts every one of them:

     1  semester 1's `started` IS the census headcount — the denominator every
        completion rate in the system is measured against
     2  the chain: started(n) = ended(n-1) + joined(n)          [Client Q15]
     3  the last closed `ended` + joiners = today's roster size
     4  `joined` across all terms = the cohort's reinstated count, and the
        semesters match the roster's own `entrySemester` values
     5  started - ended = every exit, itemised. Nothing unexplained.

   Get one wrong and a figure on this tab contradicts the header three feet
   above it. That is the exact failure this project keeps catching, so it is
   checked rather than trusted.

   ── WHY `exits` AND NOT "DROPS" ─────────────────────────────────────────
   A student who fails a nursing course REPEATS the semester. They are still in
   the cohort, so they are still in `ended` — a repeat is not a loss. Only a
   student who has actually gone reduces the figure, which is why this field
   names exits and nothing else. Client Q6: "We really only used the Withdrew
   option", so `withdrew` dominates and the rest are rare by design.

   ── `held` IS NEW, AND IT IS CLIENT Q14 ─────────────────────────────────
   Q14 came back B on 2026-09-08: a student carrying an unresolved Incomplete
   is NOT counted in Ended until it is finished. They have not left — they
   advance — they are simply not yet in the number. So:

       started - ended  =  exits + held

   ── AND Q18 = A MEANS A CLOSED `ended` CAN STILL MOVE ───────────────────
   Answered 2026-09-09: when that Incomplete finishes, the student goes BACK
   into the term that already closed. So `ended` is not frozen at the boundary,
   and this table now carries both halves of that on 1226 PN:

     semester 1   RESTATED.  Closed at 18 (90%); an `I` resolved on Jun 12 and
                  it is now 19 (95%). `restated` carries what it was, so the
                  change is visible rather than silent.
     semester 2   STILL HOLDING.  Sunni Aldridge's `I` in NUR 113 outlived the
                  term — a ~30-day deadline off an August close lands in
                  September, which is the ordinary case, not an edge one. Ended
                  is 17 (85%) and will be restated to 18 (90%) when she
                  finishes. The cohort record's `progression: 85` is that
                  unrestated figure, which is what a director sees today.

   The chain arithmetic changes with it, and this is the part that is easy to
   get wrong:

       next started  =  ended  +  held  +  joined

   A held student ADVANCES (Q14) — they are simply not in the number yet. So
   1226 PN semester 2 reads 17 + 1 + 0 = 18, and 18 is the roster today.

   ── TWO COHORTS HAVE NO HISTORY AT ALL, AND THAT IS THE GO-LIVE CASE ────
   0527 PN and 1227 RN are absent from this table on purpose. Client Q8: "start
   fresh, nothing historical" — so a cohort already part-way through its
   program when Easy Cohort goes live has terms nobody recorded. On day one
   EVERY cohort looks like this, so the tab has to render the gap honestly
   rather than invent a row. Their `progression: null` on the cohort record is
   the same fact seen from the header.
   ========================================================================= */
export const TERM_HISTORY = {
  /* Graduating in December. Its semester 4 figure (31/33 = 94%) is the one the
     header shows, which is how you can check this table from outside it. */
  "1226-rn": [
    { semester: 1, joined: 0, started: 34, exits: {}, held: 0, ended: 34 },
    { semester: 2, joined: 0, started: 34, exits: { withdrew: 1 }, held: 0, ended: 33 },
    { semester: 3, joined: 1, started: 34, exits: { withdrew: 2 }, held: 0, ended: 32 },
    { semester: 4, joined: 1, started: 33, exits: { withdrew: 1, optedperm: 1 }, held: 0, ended: 31 },
  ],

  /* The Q18 cohort. Semester 1 has been restated; semester 2 is still owed a
     correction. Both cases on one tab, one above the other, which is the only
     way to see that they are different states of the same thing. */
  "1226-pn": [
    {
      semester: 1, joined: 0, started: 20, exits: { withdrew: 1 }, held: 0, ended: 19,
      restated: { from: 18, to: 19, n: 1, on: "Jun 12, 2026", fromPct: 90, toPct: 95 },
    },
    { semester: 2, joined: 1, started: 20, exits: { withdrew: 2 }, held: 1, ended: 17 },
  ],

  /* The heaviest term in the demo set: semester 3 loses five. That is the row
     a director opens this tab to find, and it is why the exit breakdown sits
     on the row itself rather than behind a click. */
  "0527-rn": [
    { semester: 1, joined: 0, started: 41, exits: { withdrew: 1 }, held: 0, ended: 40 },
    { semester: 2, joined: 2, started: 42, exits: { withdrew: 2 }, held: 0, ended: 40 },
    { semester: 3, joined: 1, started: 41, exits: { withdrew: 3, optedtemp: 1, optedperm: 1 }, held: 0, ended: 36 },
  ],

  /* 🗑️ 0527 Transition's closed first term stood here. Betty (design
     review Q1) has the cohort on NUR 209 now — its first term, still
     running — so there is nothing closed to record. */

  /* ── GRADUATED ──────────────────────────────────────────────────────── */

  /* The client's own block, verbatim: "Original 12 started, 1 failed. 11 Grad,
     completion rate 91.6%". Thirteen students walked; eleven of them started
     here. The two who joined in semester 2 belong to their original cohort's
     rate, not this one — Client Q16 = A, confirmed 2026-09-08. */
  "0825-pn-pm": [
    { semester: 1, joined: 0, started: 12, exits: { withdrew: 1 }, held: 0, ended: 11 },
    { semester: 2, joined: 2, started: 13, exits: {}, held: 0, ended: 13 },
    { semester: 3, joined: 0, started: 13, exits: {}, held: 0, ended: 13 },
  ],

  "0825-pn-bibb": [
    { semester: 1, joined: 0, started: 16, exits: { withdrew: 1 }, held: 0, ended: 15 },
    { semester: 2, joined: 0, started: 15, exits: { withdrew: 1 }, held: 0, ended: 14 },
    { semester: 3, joined: 0, started: 14, exits: {}, held: 0, ended: 14 },
  ],

  /* "Original SPR 23 - start 54, Grad 36, completion rate 66.6%" — the client's
     own worst cohort, and the reason the ACEN figure matters to them. Eighteen
     students leave across five terms; two join. The table makes the shape of
     that loss legible, which a single 67% cannot. */
  "0525-rn-trad": [
    { semester: 1, joined: 0, started: 54, exits: { withdrew: 5, optedperm: 1 }, held: 0, ended: 48 },
    { semester: 2, joined: 0, started: 48, exits: { withdrew: 4, optedtemp: 1 }, held: 0, ended: 43 },
    { semester: 3, joined: 1, started: 44, exits: { withdrew: 4 }, held: 0, ended: 40 },
    { semester: 4, joined: 1, started: 41, exits: { withdrew: 2, optedperm: 1 }, held: 0, ended: 38 },
    { semester: 5, joined: 0, started: 38, exits: {}, held: 0, ended: 38 },
  ],

  "0525-rn-mob": [
    { semester: 1, joined: 0, started: 16, exits: { withdrew: 1 }, held: 0, ended: 15 },
    { semester: 2, joined: 0, started: 15, exits: { withdrew: 1 }, held: 0, ended: 14 },
    { semester: 3, joined: 0, started: 14, exits: {}, held: 0, ended: 14 },
  ],
};

/* Cohorts deliberately absent from TERM_HISTORY, with the reason a reader
   needs. Rendering "no data" without saying why reads as a bug; saying it came
   in mid-program at go-live reads as a fact. */
export const NO_HISTORY_REASON = {
  "0827-adn": "entered Easy Cohort part-way through semester 3",
  "0827-adn-emb": "entered Easy Cohort part-way through semester 3",
};


/* 🆕 2026-09-30 — students added from #17 (Add student) with a cohort, for
   this session only. `rosterFor` appends them, so the cohort's Roster tab
   shows them. A reload clears it: the prototype has no database. */
const ADDED_TO_ROSTER = {};

export function addToRoster(cohortId, row) {
  (ADDED_TO_ROSTER[cohortId] ??= []).push(row);
}

export function rosterFor(cohort) {
  const detail = COHORT_DETAIL[cohort.id];
  if (!detail) return [];

  /* Added students are already inside `cohort.students` (addStudent bumps
     it), so the generated part is that much smaller — otherwise each one
     would be counted twice. */
  const added = ADDED_TO_ROSTER[cohort.id] ?? [];
  const size = rosterSize(cohort) - added.length;
  const offset = ID_OFFSETS[cohort.id] ?? 0;

  const rows = [];
  for (let i = 0; i < size; i += 1) {
    const globalIndex = offset + i;
    const seed = detail.seeded[i];
    rows.push({
      id: studentId(cohort, globalIndex),
      /* Seeded students keep their hand-written name; everyone else gets a
         generated one. Both draw their id from the same global sequence, so
         there is exactly one numbering scheme in the system. */
      name: seed ? seed.name : generatedName(globalIndex),
      membership: seed?.membership ?? "original",
      entrySemester: seed?.entrySemester ?? 1,
      /* Only a reinstated student has one. An original member started here,
         so their original cohort IS this cohort — storing it twice would be
         two places for one fact to go wrong. */
      originalCohort: seed?.originalCohort ?? null,
      status: seed?.status ?? "active",
      note: seed?.note ?? null,
    });
  }
  rows.push(...added);

  /* Surname order, which is how every one of the client's worksheets is
     sorted — so a secretary looking for a student looks where she already
     looks. Seeded and generated rows interleave as a result, which is correct:
     an exception is not a category of student to be grouped away from the
     others, it is a state 30–50% of their rows are in. */
  return rows.sort((a, b) =>
    a.name.split(" ").at(-1).localeCompare(b.name.split(" ").at(-1)),
  );
}

/* Every student in the system, with the cohort they belong to. #15 needs this;
   #10 only ever needed one cohort at a time, which is why it did not exist
   before and why the duplicate-name bug survived so long. */
export function allRosterStudents() {
  return ALL_COHORTS.flatMap((cohort) =>
    rosterFor(cohort).map((student) => ({ ...student, cohort })),
  );
}


/* ============================================================================
   #14 ADD STUDENTS — the two candidate pools

   The pools are the reason the door matters. A mode toggle that only changes
   a label is decoration; one that changes WHO YOU CAN PICK is the actual
   difference between the two acts:

     ORIGINAL INTAKE    students not yet in any cohort. New admissions, and —
                        because Client Q8 settled that the system starts fresh
                        with nothing historical — the backlog of existing
                        students being loaded in at go-live.

     REINSTATED JOINER  students who EXITED a cohort. You cannot be reinstated
                        into a program you were never in, so this list is
                        built from exits, and each candidate carries where they
                        came from and why they left. Picking the right person
                        depends on that history being visible.

   ── EXIT REASON IS NOT DECORATION HERE ──────────────────────────────────
   Client Q7 settled that reinstatement is a real process: a separate exam per
   semester, eligibility decided by the Director of Nursing Programs and the
   Associate Dean of Health Services, and passing means those semesters COUNT
   AS COMPLETED. So `testedThrough` records how far a candidate has already
   tested — which decides the semester they can re-enter at, and is therefore
   the field this drawer's entry-semester default is read from.

   `originalCohort` is kept forever and is the whole point. When this student
   graduates with a NEW cohort, their completion counts toward the cohort in
   this field, not the one they finish with. That is the client's own rule from
   their Program Data workbook, and losing this field is losing the rule.

   ⚠️ Client Q6: "We really only used the Withdrew option. The others are just
   listed there. I have not seen them used in my three years there." So most
   exits here are withdrawals and course failures rather than the opt-out
   states, which matches what their sheets actually contain. */

export const UNASSIGNED_STUDENTS = [
  { id: "20264117", name: "Adaeze Okonkwo", enteredTerm: "Fall 2026" },
  { id: "20264124", name: "Bram Sutcliffe", enteredTerm: "Fall 2026" },
  { id: "20264131", name: "Clementine Roux", enteredTerm: "Fall 2026" },
  { id: "20264138", name: "Desmond Ilunga", enteredTerm: "Fall 2026" },
  { id: "20264145", name: "Etienne Salvatore", enteredTerm: "Fall 2026" },
  { id: "20264152", name: "Freya Lindengard", enteredTerm: "Spring 2027" },
  { id: "20264159", name: "Gaspard Mwangi", enteredTerm: "Spring 2027" },
  { id: "20264166", name: "Hermione Vasquez", enteredTerm: "Spring 2027" },
];

/* ⚠️ MARCUS TEAGUE IS DERIVED, NOT LISTED — corrected 2026-09-07.

   He was hand-written here with id `20244103` while ALSO appearing in 0527 RN's
   roster with a generated id. One person, two ids, two records. #10 never
   showed it (the drawer and the roster are different screens) but #15 lists
   every student in the system, and he would have appeared twice.

   So anyone who exited a cohort that EXISTS in the demo set is read out of
   that cohort's roster, keeping their real id. The four below are different:
   they exited cohorts outside the demo set (0526 PN, 0526 RN, 1226 PN Bibb),
   so there is no roster to read them from and they are the system's only
   record of those people. Their ids sit in a 249xxx band that the generated
   sequence never reaches. */
/* ⚠️ `withdrawing` IS NOT IN THIS SET, deliberately. A withdrawal in process
   is not an exit — the student has not left yet, and #12 refuses to advance
   them for exactly the same reason ("finish or cancel it first"). Offering
   them as a reinstatement candidate would mean reinstating someone who is
   still enrolled. Only COMPLETED exits belong here. */
const EXIT_STATUSES = new Set(["withdrew", "optedtemp", "optedperm"]);

/* Reinstatement facts that cannot be derived from a roster row: how far the
   student has already tested through (Client Q7), and which semester they
   left from. Keyed by name because the roster is the source of the id. */
const REINSTATEMENT_META = {
  "Marcus Teague": { exitedFrom: 3, exitedOn: "Sep 5, 2026", testedThrough: 2 },
};

const EXITED_ELSEWHERE = [
  {
    id: "20249110", name: "Georgia Pemberton",
    originalCohort: "1226 ADN · Martin", exitStatus: "nursing",
    exitedFrom: 4, exitedOn: "May 15, 2026",
    testedThrough: 3,
  },
  {
    id: "20249117", name: "Anwar Bendjelloul",
    originalCohort: "0526 PN · Bibb", exitStatus: "withdrew",
    exitedFrom: 2, exitedOn: "Jan 20, 2026",
    testedThrough: 1,
  },
  {
    id: "20249124", name: "Perpetua Nightingale",
    originalCohort: "0826 PN · Bibb", exitStatus: "academic",
    exitedFrom: 2, exitedOn: "Dec 18, 2025",
    testedThrough: null,
  },
  {
    id: "20249131", name: "Rufus Oyelowo",
    originalCohort: "0527 ADN · Martin", exitStatus: "optedtemp",
    exitedFrom: 2, exitedOn: "Aug 30, 2026",
    testedThrough: 1,
  },
];

/* The #14 candidate pool: everyone who has exited, from the rosters, plus the
   four whose cohorts are outside the demo set. One record per person. */
export const EXITED_STUDENTS = [
  ...allRosterStudents()
    .filter((s) => EXIT_STATUSES.has(s.status))
    .map((s) => ({
      id: s.id,
      name: s.name,
      originalCohort: `${s.cohort.code} ${s.cohort.program} · ${s.cohort.site}`,
      exitStatus: s.status,
      exitedFrom: REINSTATEMENT_META[s.name]?.exitedFrom ?? s.cohort.semester,
      exitedOn: REINSTATEMENT_META[s.name]?.exitedOn ?? null,
      testedThrough: REINSTATEMENT_META[s.name]?.testedThrough ?? null,
    })),
  ...EXITED_ELSEWHERE,
];

/* ── FILTER VOCABULARY ───────────────────────────────────────────────────
   Derived from the data, not typed out a second time. A hard-coded option list
   goes stale the moment a cohort is added with a value nobody added to the
   list — and the failure is silent: the row simply cannot be filtered to.

   ⛔ `status` is the exception and is declared by hand, because its values are
   OURS and not the client's. The PM's schema types `cohort_status` as an enum
   but the ER diagram does not show the allowed values, and that question has
   been outstanding since Day 3. These three lenses are a placeholder that
   matches how the client talks about cohorts; they may need renaming when the
   enum lands. Tracked in COHORTS.md §10.2. */
const uniq = (key) =>
  [...new Set(ALL_COHORTS.map((c) => c[key]).filter(Boolean))].sort();

export const FILTERS = [
  { key: "program", label: "Program", options: uniq("program") },
  { key: "track", label: "Track", options: uniq("track") },
  { key: "site", label: "Site", options: uniq("site") },
  { key: "sitting", label: "Sitting", options: uniq("sitting") },
];

/* ── TWO LENSES, AND "ALL" WAS REMOVED 2026-09-09 ────────────────────────
   The same call #15 made on 2026-09-08, for the same reason, and it lands
   harder here because the two remaining lenses are EXHAUSTIVE: every cohort in
   the system is either in progress or graduated. There is no third state, so
   "All" could never reach a cohort the other two miss.

   That is what made it not a lens. Every other lens says WHO IT HOLDS —
   "In flight", "Graduated" — while "All" said only "stop filtering". It was an
   escape hatch for a gap that does not exist, and a control offering to undo a
   choice the reader has just made teaches them the choice was not worth
   making.

   ⚠️ It is not a shortcut to seeing all ten. Ten rows across two clicks is not
   a problem worth a permanent third segment on every visit — and the segment
   cost more than it looks, because a person scanning three options has to
   read and reject one of them every time. */
/* 🔴 THE LABEL READ "In flight" UNTIL 2026-09-16 — the third and last miss
   from Betty's point 1, which the 2026-09-12 pass reported as "seventeen
   places changed".

   It missed three, and this was the worst of them: the segmented control at
   the top of #9 Cohorts, and the DEFAULT lens — so it is the first word that
   screen renders, on the screen her feedback was mostly about. The other two
   turned up on 2026-09-15: #43's column header and #8's own filter.

   ⚠️ WHY THREE COULD BE MISSED AT ONCE. The phrase lives in four different
   shapes — this label, a column header, a filter option, and the internal key
   `flight`, which deliberately did NOT change. A find-and-replace on the word
   would have renamed the key too and broken every filter; skipping the key by
   eye is exactly how three labels got skipped along with it.

   🔑 The key stays `flight`. It is internal, nothing renders it, and churning
   it to match a label would put a rename through six files to change nothing
   on screen — the same rule `STUDENT_LENSES` states for `nocohort`. */
export const STATUS_LENSES = [
  { key: "flight", label: "In progress" },
  { key: "graduated", label: "Graduated" },
];

import { missingLicensure, LICENSURE_LABEL } from "../cohorts/licensure";
import { nonProgressionStudents } from "../students/courses";

/* ============================================================================
   DASHBOARD — DEMO DATA
   ----------------------------------------------------------------------------
   ⚠️ EVERY FIGURE ON THIS SCREEN IS INVENTED. #7 was designed out of order —
   it sits at position 7 in the navigation but its whole job is showing numbers
   that drill into screens 9–33, none of which exist yet. The agreed fix was to
   design the STRUCTURE now and return for a numbers pass at #33, when every
   figure has a real destination. So the shapes are the deliverable; the metric
   set and the values are not.

   The numbers are at least internally consistent, because a reviewer who spots
   that the columns don't add up starts auditing arithmetic instead of looking
   at the design:

     175 enrolled at census · 160 active · 12 in an exception state
     12 exceptions = 3 + 2 + 4 + 2 + 0 + 1 across the six cohorts in flight
     160 active    = 31 + 18 + 36 + 11 + 22 + 42
     175 at census = 34 + 20 + 41 + 12 + 24 + 44

   ⚠️ The census line WAS 172, and became wrong the moment #9 gave every cohort
   a real `census` field (decision D2). Six per-cohort figures that sum to 175
   sat under a stat card claiming 172, and nothing on #7 showed the arithmetic —
   #10 does, on every cohort. Corrected 2026-09-07.

   Names, cohort codes (1226 = expected graduation Dec 2026), programmes
   (RN · PN · Transition) and sites (Martin · Bibb) follow the client's own
   vocabulary, per Betty's answers of 2026-09-02.
   ========================================================================= */

/* Q13 CAME BACK A ON 2026-09-09 — yes, hold the NCLEX figures — so the flag
   that gated this row is gone rather than left standing at `true`. A gate
   nobody can close is a gate that only costs the next reader time.

   The row it gated is now DERIVED from `licensure.js`, which is also new: the
   headline used to hard-code "4 graduated cohorts", and the moment one of them
   was filled in that sentence became a lie nothing would catch. */

/* ── the four stats ──────────────────────────────────────────────────────
   FOUR, not eight. The first pass carried seven figures and it was the exact
   thing this screen must not be: a wall of counts nobody decides anything
   from. These four are the only ones that survive the question "what does the
   Director do differently depending on this number?"

     Active students      the size of the programme right now
     Cohorts in flight    how many groups are moving, and what is imminent
     In exception         the count that IS the client's daily problem
     On-time completion   the single figure both regulators actually judge

   What came out, and why none of it is missed: Reinstated (a subset of
   exceptions, and visible in the queue where it is actionable), Graduated this
   year (a lagging number nobody acts on in September), and Progression rate
   (it and completion move together — showing both says the same thing twice).

   Every stat carries a SECOND LINE, because a bare 160 is unreadable and
   "160, of 172 at census" is a fact. And every stat is a LINK: the page list
   is explicit that a dashboard figure nobody can verify is a figure nobody
   trusts, and these end up inside regulatory submissions. */
export const STATS = [
  {
    id: "active",
    icon: "students",
    label: "Active students",
    /* 158, NOT 160 — corrected 2026-09-07 while building #15.
       160 is the sum of the six `students` fields, which is ROSTER SIZE. A
       roster keeps a student after they leave: Marcus Teague withdrew and
       Priya Nandan opted out, and both are still rows in their cohorts —
       correctly, because losing them is the failure this product exists to
       prevent. But neither is ACTIVE, and this card says active.

       Inert until #15 existed, because nothing else listed students. #15's
       Active lens applies the real rule — on an in-flight roster, no
       completed exit — and returns 158. A stat card that says 160 above a
       list of 158 is the Needs Attention problem again. */
    value: "158",
    /* 175, not 172 — the six per-cohort census figures added at D2 sum to 175
       (34+20+41+12+24+44) and this note was left at the older invented total.
       #10 prints each cohort against its own census figure, so the two were one
       click apart. */
    note: "of 175 at census",
    href: "#/students",
  },
  {
    id: "cohorts",
    icon: "cohorts",
    label: "Cohorts in flight",
    value: "6",
    /* WAS "3 graduate in December" — corrected 2026-09-07 while building #9.
       Only TWO rows in COHORTS_IN_FLIGHT carry the Graduate milestone (1226 RN
       and 1226 PN); the third was never there. Inert while this figure and
       that table were the only two places cohorts appeared, because nobody
       counts six rows to check a stat note. #9 ends that: it lists the same
       cohorts on a full page and derives its own summary line from the same
       array, so the Dashboard would have said three and the next screen would
       have shown two. Exactly the arithmetic-auditing this file's header
       comment exists to prevent. */
    note: "2 graduate in December",
    href: "#/cohorts",
  },
  {
    id: "exceptions",
    icon: "alert",
    label: "In exception",
    value: "12",
    note: "delayed, withdrawing or repeating",
    href: "#/students",
    /* The ONE tinted card. The Tracker's own rule — only exceptions are
       tinted — applied a screen early, so the warm square means the same
       thing here that it will mean in the grid. */
    tone: "attention",
  },
  {
    id: "completion",
    icon: "trend",
    label: "On-time completion",
    value: "78%",
    note: "ACEN definition · 2025 cohorts",
    href: "#/reports",
  },
];

/* ── the Needs Attention queue ───────────────────────────────────────────
   Scope comes straight from the page list: unresolved Incompletes approaching
   their deadline, withdrawals in process, planned reinstatements for next
   term, graduated cohorts missing licensure data.

   Ordered by urgency, not grouped by type: a queue sorted by category makes
   you read all of it to find the thing that is due on Friday. */
/* ⚠️ RECONCILED AGAINST THE COHORT ROSTERS, 2026-09-07 — and four of these
   five rows were wrong.

   These rows were written at #7, before any roster existed, so their names and
   counts were invented. Building #10 gave every in-flight cohort a real roster
   with real statuses, and the two sets promptly contradicted each other. The
   queue is the ONLY internal alerting channel this product has and every row
   links into the Cohorts module, so a person clicking "Marcus Teague, Incomplete"
   and landing on a student who WITHDREW is the one failure this screen cannot
   afford.

   What was wrong, and what the rosters actually say:

     · "4 Incomplete grades … within 7 days" — there are FIVE, and none is
       within 7 days: the earliest deadline is Oct 2 against today's Sep 7.
       Three of the four names given were not Incompletes at all (Marcus Teague
       withdrew, Dana Whitfield is active, Reuben Ortiz failed a nursing course).
     · Withdrawals in process — the count of 2 was right, but Priya Nandan is an
       opt-out, not a withdrawal. It is Iris Kovacs and Cole Bassett.
     · The academic failure named "Jordan Kessler … 0527 PN". No such student
       exists in any roster, and 0527 PN has zero exceptions. It is Errol Mbeki,
       BIO 201, in 1226 PN.
     · Licensure — FOUR graduated cohorts are missing figures, not two, and
       there is no "0825 RN". It is 0825 PN twice (a.m. and p.m.) and 0525 RN
       twice (Traditional and Mobility).

   Only the planned-reinstatement row was already correct.

   👉 The rosters are now the source of truth for who is in what state. Anything
   added here has to be checked against `rosterFor()` in cohorts/demoData.js. */
export const NEEDS_ATTENTION = [
  {
    id: "incompletes",
    status: "incomplete",
    headline: "5 Incomplete grades are still unresolved",
    detail: "Ashley Rowe · Talia Brennan · Hollis Barnwell · +2 more",
    due: "earliest Oct 2",
    urgent: true,
    href: "#/tracker",
  },
  {
    id: "withdrawing",
    status: "withdrawing",
    headline: "2 withdrawals in process are awaiting a final status",
    detail: "Iris Kovacs · Cole Bassett",
    due: "opened Sep 1",
    urgent: true,
    href: "#/students",
  },
  {
    id: "reinstatements",
    status: "reinstated",
    headline: "3 planned reinstatements for Spring 2027 need a decision",
    detail: "Each must test through the semesters already passed",
    due: "before Jan 5",
    href: "#/students",
  },
  {
    id: "academic",
    status: "academic",
    headline: "1 student was unsuccessful in a required academic course",
    detail: "Errol Mbeki · BIO 201 · 1226 PN",
    href: "#/tracker",
  },
];

/* THE LICENSURE ROW, BUILT FROM THE DATA. Not in the array above because it is
   the only entry whose existence is conditional — when every graduated cohort
   has its figures there is nothing to chase, and a row reading "0 cohorts are
   missing" is worse than no row.

   Client Q8 is "start fresh, nothing historical", so on day one this row names
   every graduated cohort in the system. It empties itself as the Board's
   reports are entered, which is the only queue item here that ever finishes on
   its own. */
/* CLIENT Q20 = A — "warn us as soon as a student reaches a second course
   withdrawal in a different semester."

   AS SOON AS is what puts it here. The rule spans two terms, so the person
   typing the second `W` is looking at a different screen from the one that
   showed the first, and she said herself it is easy to miss. A warning that
   only appears once somebody thinks to open that student's record is not a
   warning — it is a record. This queue is the product's only internal alerting
   channel, which makes it the only place "as soon as" can mean anything.

   #16's grades tab carries the same warning in full, with both withdrawals and
   their terms. This row is the part that finds the reader; that one is the
   part that explains it. */
function nonProgressionItem() {
  const students = nonProgressionStudents();
  if (students.length === 0) return null;

  return {
    id: "nonprogression",
    status: "withdrew",
    headline: `${students.length} ${students.length === 1 ? "student has" : "students have"} withdrawn from a course in two separate semesters`,
    detail: `${students.map((x) => x.name).join(" · ")} — the handbook calls this non-progression`,
    /* Straight to the tab that shows both withdrawals when there is one
       student to go to. With several, the list is the only honest target. */
    href:
      students.length === 1
        ? `#/students/${students[0].id}/grades`
        : "#/students",
  };
}

function licensureItem() {
  const missing = missingLicensure();
  if (missing.length === 0) return null;

  return {
    id: "licensure",
    status: "reinstated",
    headline: `${missing.length} graduated ${missing.length === 1 ? "cohort is" : "cohorts are"} missing ${missing.length === 1 ? "its" : "their"} NCLEX licensure figures`,
    detail: missing.map((id) => LICENSURE_LABEL[id] ?? id).join(" · "),
    href: "#/cohorts",
  };
}

/* One place decides what is actually in the queue, because the welcome card
   quotes the count and the panel renders the rows. Two components counting the
   same list separately is how a greeting ends up saying 5 above a list of 4. */
export function openAttentionItems() {
  /* The two derived rows go last, and both can be absent. Order is
     deliberate: everything in NEEDS_ATTENTION is about a student in flight
     this week, non-progression is about a rule that has just been crossed, and
     licensure is administrative catch-up on cohorts that already left. */
  return [...NEEDS_ATTENTION, nonProgressionItem(), licensureItem()].filter(
    Boolean,
  );
}

/* ── cohorts in flight ───────────────────────────────────────────────────
   The client's whole workbook is one worksheet per cohort. This table is that
   workbook's index page, which is why it gets the full width.

   Two rows share the code 1226 — an RN and a PN cohort both graduating in
   December. That is how their codes really work, and it is exactly why
   Programme cannot be dropped from the table to save a column. */
/* ── EXTENDED 2026-09-07 for #9 Cohorts List (decision D2) ───────────────
   Four fields were added rather than a second cohort dataset being written
   beside this one. #9's filters ask for track, sitting and status, and #10's
   Overview asks for the census headcount; forking would have produced two sets
   of cohorts that disagree, and the Dashboard's figures are derived from these
   rows. So this stays the single source and #9 imports it.

     track    ADN splits Traditional / Mobility, PN splits Embedded /
              Stand-Alone. `null` where the programme has no tracks.
     sitting  a.m. / p.m. — SEPARATE from site. Client Q5 confirmed
              "PN A"/"PN B" are the Martin and Bibb campuses, so the A/B
              suffix was never a sitting; their own tab name
              "Semester 1- PN -A p.m." carries both tokens at once.
     census   the frozen census-date headcount. THE ACEN DENOMINATOR.
              Always >= students; the gap is the attrition.
     progression  Ended / Started for the CURRENT semester, as a percent.
              `null` while a term is still running and nobody has ended yet —
              which is the honest state for a semester-1 cohort in September,
              and #9 has to render it rather than print a fake 100%.

   ⚠️ `students` must keep summing to 160 (31+18+36+11+22+42). It is the
   Dashboard's `Active students` stat, and the header comment above is a
   promise that the columns add up.

   ⚠️ `program: "Transition"` is left alone deliberately. Client Q2 and Q12
   establish that Transition, Mobility and Health Transition are one thing —
   "the terms are used interchangeably", their words — and that it is a track
   of the RN programme rather than a programme of its own. Reconciling that
   vocabulary changes a label on #7, which is still awaiting sign-off, so it
   waits. Recorded in COHORTS.md D2. */
export const COHORTS_IN_FLIGHT = [
  {
    id: "1226-rn", code: "1226", program: "RN", track: "Traditional",
    site: "Martin", sitting: "a.m.", semester: 5, of: 5,
    students: 31, census: 34, exceptions: 3, progression: 94,
    milestone: "Graduate", when: "Dec 12",
  },
  {
    /* `progression` is 85, not 90, and Q18 is why: semester 2 closed holding
       one unresolved Incomplete, so its Ended is 17 of 20. When Sunni
       Aldridge finishes NUR 113 that term is RESTATED to 18 of 20 and this
       figure becomes 90. A director seeing 85 today is seeing the truth as
       recorded, and #10 says on the row that a correction is outstanding. */
    id: "1226-pn", code: "1226", program: "PN", track: "Stand-Alone",
    site: "Bibb", sitting: "p.m.", semester: 3, of: 3,
    students: 18, census: 20, exceptions: 2, progression: 85,
    milestone: "Graduate", when: "Dec 12",
  },
  {
    id: "0527-rn", code: "0527", program: "RN", track: "Traditional",
    site: "Martin", sitting: "a.m.", semester: 4, of: 5,
    students: 36, census: 41, exceptions: 4, progression: 88,
    milestone: "Advance to Sem 5", when: "Jan 5",
  },
  {
    id: "0527-tr", code: "0527", program: "Transition", track: null,
    site: "Martin", sitting: null, semester: 2, of: 3,
    students: 11, census: 12, exceptions: 2, progression: 92,
    milestone: "Advance to Sem 3", when: "Jan 5",
  },
  {
    id: "0527-pn", code: "0527", program: "PN", track: "Embedded",
    site: "Martin", sitting: "a.m.", semester: 2, of: 3,
    students: 22, census: 24, exceptions: 0, progression: null,
    milestone: "Advance to Sem 3", when: "Jan 5",
  },
  {
    id: "1227-rn", code: "1227", program: "RN", track: "Traditional",
    site: "Bibb", sitting: "a.m.", semester: 2, of: 5,
    students: 42, census: 44, exceptions: 1, progression: null,
    milestone: "Advance to Sem 3", when: "Jan 5",
  },
];

/* ── recent changes ──────────────────────────────────────────────────────
   Six entries, not a scrolling history. Four people share one dataset, so the
   question this answers is "what did someone else change while I was not
   looking" — and that question is about this week, not about the year.

   #65 Audit Log was deferred out of Phase 1, so there is no "view all" to link
   to. Each row goes to that student's own timeline (#16) instead, which is
   where the deferral said the history users actually need would live. */
/* ⚠️ `status` HERE MEANS THE EVENT, NOT THE STUDENT'S CURRENT STATE — and the
   two are genuinely different things that unfortunately share a field name.

   Dana Whitfield is the case that shows it. This feed carries
   `status: "reinstated"`, because the EVENT was a reinstatement and that is
   which of the client's eight colours the dot should be. Her roster row in
   #10, correctly, reads `membership: "reinstated"` and `status: "active"` —
   she came in through the reinstatement door and she is fine now.

   A consistency check written on 2026-09-07 flagged this as a mismatch, and it
   was the check that was wrong. Recorded here so nobody "fixes" the feed to
   agree with a roster it was never describing:

     RECENT_CHANGES.status   what happened      (picks the colour)
     roster.status           where they are now (changes over time)
     roster.membership       which door they came through (permanent)

   This is the same conflation the Roster tab keeps apart with two columns
   instead of one flag, and for the same reason. */
export const RECENT_CHANGES = [
  { id: "c1", status: "withdrew",    student: "Marcus Teague",  event: "Withdrew",                   context: "0527 RN · Semester 4", by: "Betty Wilson", when: "2h ago" },
  { id: "c2", status: "reinstated",  student: "Dana Whitfield", event: "Reinstated into Semester 2", context: "1227 RN",              by: "Betty Wilson", when: "Yesterday" },
  { id: "c3", status: "withdrawing", student: "Cole Bassett",   event: "Withdrawal started",         context: "0527 RN · Semester 4", by: "Anita Cross",  when: "Yesterday" },
  { id: "c4", status: "optedtemp",   student: "Priya Nandan",   event: "Opted out temporarily",      context: "returning Fall 2027",  by: "Anita Cross",  when: "Sep 2" },
  { id: "c5", status: "incomplete",  student: "Ashley Rowe",    event: "Incomplete recorded",        context: "NUR 204",              by: "Anita Cross",  when: "Sep 2" },
  { id: "c6", status: "nursing",     student: "Reuben Ortiz",   event: "Unsuccessful · NUR 210",     context: "1226 RN · Semester 5", by: "Betty Wilson", when: "Sep 1" },
];

/* One place maps a status key onto its three tokens, so no component has to
   build a class name out of a string and hope Tailwind emitted it. It would
   not have: v4 scans source TEXT, and a template-literal class name never
   appears in the source as text. */
/* ⚠️ EVERY CLASS HERE IS WRITTEN OUT IN FULL, and it must stay that way.
   Tailwind v4 scans source TEXT, so a class name assembled at runtime — a
   template literal, or `edge.replace("bg-", "border-")` — never appears in the
   source for the scanner to find, and the utility is silently not emitted. No
   error, no warning: the element just renders unstyled.

   Caught for the second time on 2026-09-07 while building #10's roster, where
   `token.edge.replace("bg-", "border-")` looked like a tidy way to reuse the
   edge colour as a border. It would have shipped colourless status chips.

   ── FIVE CLASSES PER STATUS, extended from three at #10 ──────────────────
     edge    the saturated colour as a BACKGROUND — for stripes and dots
     border  the same colour as a BORDER — for a chip's left stripe
     fill    the pale row/chip background
     text    the dark label text, AA on its own fill
     ring    the pale colour as a focus/avatar ring

   All five exist because colour is never the only signal in this system and a
   status has to survive being printed in greyscale: fill carries it on screen,
   border carries it in print via the `[data-status]` rule in index.css, and
   `label` is the written word that carries it when both are gone. */
export const STATUS_TOKENS = {
  nursing: {
    edge: "bg-st-nursing-edge", border: "border-st-nursing-edge",
    fill: "bg-st-nursing-fill", text: "text-st-nursing-text",
    ring: "ring-st-nursing-fill", label: "Unsuccessful — nursing",
  },
  academic: {
    edge: "bg-st-academic-edge", border: "border-st-academic-edge",
    fill: "bg-st-academic-fill", text: "text-st-academic-text",
    ring: "ring-st-academic-fill", label: "Unsuccessful — academic",
  },
  withdrew: {
    edge: "bg-st-withdrew-edge", border: "border-st-withdrew-edge",
    fill: "bg-st-withdrew-fill", text: "text-st-withdrew-text",
    ring: "ring-st-withdrew-fill", label: "Withdrew",
  },
  withdrawing: {
    edge: "bg-st-withdrawing-edge", border: "border-st-withdrawing-edge",
    fill: "bg-st-withdrawing-fill", text: "text-st-withdrawing-text",
    ring: "ring-st-withdrawing-fill", label: "Withdrawal in process",
  },
  incomplete: {
    edge: "bg-st-incomplete-edge", border: "border-st-incomplete-edge",
    fill: "bg-st-incomplete-fill", text: "text-st-incomplete-text",
    ring: "ring-st-incomplete-fill", label: "Incomplete",
  },
  reinstated: {
    edge: "bg-st-reinstated-edge", border: "border-st-reinstated-edge",
    fill: "bg-st-reinstated-fill", text: "text-st-reinstated-text",
    ring: "ring-st-reinstated-fill", label: "Reinstated",
  },
  optedtemp: {
    edge: "bg-st-optedtemp-edge", border: "border-st-optedtemp-edge",
    fill: "bg-st-optedtemp-fill", text: "text-st-optedtemp-text",
    ring: "ring-st-optedtemp-fill", label: "Opted out — temporarily",
  },
  optedperm: {
    edge: "bg-st-optedperm-edge", border: "border-st-optedperm-edge",
    fill: "bg-st-optedperm-fill", text: "text-st-optedperm-text",
    ring: "ring-st-optedperm-fill", label: "Opted out — permanently",
  },
};

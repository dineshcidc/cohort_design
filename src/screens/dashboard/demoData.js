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

     172 enrolled at census · 160 active · 12 in an exception state
     12 exceptions = 3 + 2 + 4 + 2 + 0 + 1 across the six cohorts in flight
     160 active    = 31 + 18 + 36 + 11 + 22 + 42

   Names, cohort codes (1226 = expected graduation Dec 2026), programmes
   (RN · PN · Transition) and sites (Martin · Bibb) follow the client's own
   vocabulary, per Betty's answers of 2026-09-02.
   ========================================================================= */

/* Q13 went to the client on 2026-09-04: do they want NCLEX licensure counts
   per graduating cohort? The queue row is built either way — if the answer is
   no, flip this to false and it leaves without touching anything else. */
export const PENDING_Q13_LICENSURE = true;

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
    value: "160",
    note: "of 172 at census",
    href: "#/students",
  },
  {
    id: "cohorts",
    icon: "cohorts",
    label: "Cohorts in flight",
    value: "6",
    note: "3 graduate in December",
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
export const NEEDS_ATTENTION = [
  {
    id: "incompletes",
    status: "incomplete",
    headline: "4 Incomplete grades reach their deadline within 7 days",
    detail: "Ashley Rowe · Marcus Teague · Dana Whitfield · Reuben Ortiz",
    due: "6 days",
    urgent: true,
    href: "#/tracker",
  },
  {
    id: "withdrawing",
    status: "withdrawing",
    headline: "2 withdrawals in process are awaiting a final status",
    detail: "Priya Nandan · Cole Bassett",
    due: "11 days open",
    urgent: true,
    href: "#/students",
  },
  {
    id: "reinstatements",
    status: "reinstated",
    headline: "3 planned reinstatements for Spring 2027 need a decision",
    detail: "Each must test through the semesters already passed",
    due: "before 5 Jan",
    href: "#/students",
  },
  {
    id: "academic",
    status: "academic",
    headline: "1 student was unsuccessful in a required academic course",
    detail: "Jordan Kessler · BIO 201 · 0527 PN",
    href: "#/tracker",
  },
  /* Conditional on client Q13 — see the flag at the top of this file. */
  {
    id: "licensure",
    status: "reinstated",
    headline: "2 graduated cohorts are missing their NCLEX licensure figures",
    detail: "0825 RN · 0825 PN",
    href: "#/cohorts",
    requiresQ13: true,
  },
];

/* One place decides what is actually in the queue, because the welcome card
   quotes the count and the panel renders the rows. Two components counting the
   same list separately is how a greeting ends up saying 5 above a list of 4. */
export function openAttentionItems() {
  return NEEDS_ATTENTION.filter((i) => !i.requiresQ13 || PENDING_Q13_LICENSURE);
}

/* ── cohorts in flight ───────────────────────────────────────────────────
   The client's whole workbook is one worksheet per cohort. This table is that
   workbook's index page, which is why it gets the full width.

   Two rows share the code 1226 — an RN and a PN cohort both graduating in
   December. That is how their codes really work, and it is exactly why
   Programme cannot be dropped from the table to save a column. */
export const COHORTS_IN_FLIGHT = [
  { id: "1226-rn", code: "1226", program: "RN",         site: "Martin", semester: 5, of: 5, students: 31, exceptions: 3, milestone: "Graduate",         when: "12 Dec" },
  { id: "1226-pn", code: "1226", program: "PN",         site: "Bibb",   semester: 3, of: 3, students: 18, exceptions: 2, milestone: "Graduate",         when: "12 Dec" },
  { id: "0527-rn", code: "0527", program: "RN",         site: "Martin", semester: 3, of: 5, students: 36, exceptions: 4, milestone: "Advance to Sem 4", when: "5 Jan" },
  { id: "0527-tr", code: "0527", program: "Transition", site: "Martin", semester: 2, of: 3, students: 11, exceptions: 2, milestone: "Advance to Sem 3", when: "5 Jan" },
  { id: "0527-pn", code: "0527", program: "PN",         site: "Martin", semester: 1, of: 3, students: 22, exceptions: 0, milestone: "Advance to Sem 2", when: "5 Jan" },
  { id: "1227-rn", code: "1227", program: "RN",         site: "Bibb",   semester: 1, of: 5, students: 42, exceptions: 1, milestone: "Advance to Sem 2", when: "5 Jan" },
];

/* ── recent changes ──────────────────────────────────────────────────────
   Six entries, not a scrolling history. Four people share one dataset, so the
   question this answers is "what did someone else change while I was not
   looking" — and that question is about this week, not about the year.

   #65 Audit Log was deferred out of Phase 1, so there is no "view all" to link
   to. Each row goes to that student's own timeline (#16) instead, which is
   where the deferral said the history users actually need would live. */
export const RECENT_CHANGES = [
  { id: "c1", status: "withdrew",    student: "Marcus Teague",  event: "Withdrew",                   context: "0527 RN · Semester 3", by: "Betty Wilson", when: "2h ago" },
  { id: "c2", status: "reinstated",  student: "Dana Whitfield", event: "Reinstated into Semester 2", context: "1227 RN",              by: "Betty Wilson", when: "Yesterday" },
  { id: "c3", status: "withdrawing", student: "Cole Bassett",   event: "Withdrawal started",         context: "0527 RN · Semester 3", by: "Anita Cross",  when: "Yesterday" },
  { id: "c4", status: "optedtemp",   student: "Priya Nandan",   event: "Opted out temporarily",      context: "returning Fall 2027",  by: "Anita Cross",  when: "2 Sep" },
  { id: "c5", status: "incomplete",  student: "Ashley Rowe",    event: "Incomplete recorded",        context: "NUR 204",              by: "Anita Cross",  when: "2 Sep" },
  { id: "c6", status: "nursing",     student: "Reuben Ortiz",   event: "Unsuccessful · NUR 210",     context: "1226 RN · Semester 5", by: "Betty Wilson", when: "1 Sep" },
];

/* One place maps a status key onto its three tokens, so no component has to
   build a class name out of a string and hope Tailwind emitted it. It would
   not have: v4 scans source TEXT, and a template-literal class name never
   appears in the source as text. */
export const STATUS_TOKENS = {
  nursing:     { edge: "bg-st-nursing-edge",     ring: "ring-st-nursing-fill",     label: "Unsuccessful — nursing" },
  academic:    { edge: "bg-st-academic-edge",    ring: "ring-st-academic-fill",    label: "Unsuccessful — academic" },
  withdrew:    { edge: "bg-st-withdrew-edge",    ring: "ring-st-withdrew-fill",    label: "Withdrew" },
  withdrawing: { edge: "bg-st-withdrawing-edge", ring: "ring-st-withdrawing-fill", label: "Withdrawal in process" },
  incomplete:  { edge: "bg-st-incomplete-edge",  ring: "ring-st-incomplete-fill",  label: "Incomplete" },
  reinstated:  { edge: "bg-st-reinstated-edge",  ring: "ring-st-reinstated-fill",  label: "Reinstated" },
  optedtemp:   { edge: "bg-st-optedtemp-edge",   ring: "ring-st-optedtemp-fill",   label: "Opted out — temporarily" },
  optedperm:   { edge: "bg-st-optedperm-edge",   ring: "ring-st-optedperm-fill",   label: "Opted out — permanently" },
};

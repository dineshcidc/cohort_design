import { TERM_HISTORY } from "../cohorts/demoData";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { semesterAt } from "../tracker/trackerData";
import { cohortsMatching } from "./reportFilters";

/* ============================================================================
   #31 ATTRITION & EXITS — who left, when in the program, and by what route
   ----------------------------------------------------------------------------
   ── 🔑 WHY THIS IS NOT TERM PROGRESSION AGAIN ───────────────────────────
   #27 has an "Exits" column, so the obvious objection is that this report is
   that column with extra steps. It is the opposite view, and the shape says
   so:

     #27   one row per COHORT per term     did they carry on?
     #31   one row per SEMESTER POSITION   where do we lose people, and why?

   #27 answers "how is 0527 RN doing". #31 answers "we lose more students in
   semester two than anywhere else, and most of them withdraw rather than opt
   out" — which is a question about the PROGRAM, not about a cohort, and
   cannot be seen by reading eight cohort rows one at a time.

   So the rows are semesters, aggregated across every cohort the filters
   allow, and the exit column is broken open into the three routes the college
   actually records.

   ── ⚠️ A COURSE FAILURE IS NOT AN EXIT, AND THE REPORT SAYS SO ──────────
   The rule most likely to be misread on this page. A student who fails a
   nursing course REPEATS the semester; one who fails an academic course
   carries on, because academic courses are taken out of sequence. Neither has
   left the program, so neither is here.

   That is not a gap to apologise for — it is the college's own definition,
   settled at #12 and drawn at #10.

   ⚠️ IT IS NOT ON THE SCREEN, and that was Dinesh's call on 2026-09-16. The
   scope note said it for a while and he cut it: the note answers "are any
   rows missing from what I am about to generate", and a course failure was
   never a row here. The rule lives in this header, where the person building
   the query needs it, and on #10 and #12, where the decision is actually
   made.

   ── AND THE ROUTES ARE THE CLIENT'S OWN THREE ───────────────────────────
   Withdrew · opted out temporarily · opted out permanently. Their labels, read
   from `STATUS_TOKENS` rather than retyped, so this report cannot start
   calling a status something the rest of the product does not.

   🔴 There is no free-text reason anywhere in the data — no "financial",
   "family", "health". A report that offered those columns would be inventing
   them, so it offers the three that exist and says that is all there is.
   ========================================================================= */

/* The three ways the records say somebody left a term. Keyed exactly as
   `TERM_HISTORY[].exits` keys them, so a route that appears in the data and
   not here would be a loud missing column rather than a silent undercount —
   see the guard in the loop below. */
const ROUTES = ["withdrew", "optedtemp", "optedperm"];

const routeLabel = (key) => STATUS_TOKENS[key]?.label ?? key;

export const ATTRITION_COLUMNS = [
  { key: "semester", label: "Semester", align: "left" },
  { key: "started", label: "Started", align: "right" },
  ...ROUTES.map((key) => ({
    key,
    label: routeLabel(key),
    align: "right",
    /* ── 🔴 "LEFT, BY ROUTE" — RENAMED 2026-09-16, Dinesh ──────────────
       He read the banner and could not tell what it meant, which is the
       whole answer: in a TABLE HEADER, "Left" is a direction. I meant the
       past tense of leave; a reader meets "left" centred above three columns
       and sees the left-hand side.

       🔑 "Exits" cannot be misread, and it is the word the rest of this menu
       already uses — #27's own column is called Exits and counts the same
       forty people. One vocabulary for one fact.

       The banner still earns its place: it says these three add up to the
       column after them, which five sibling headings would not. Centred over
       its columns, the same idiom the course catalogue uses for "Contact
       hours per week". */
    group: "Exits, by route",
  })),
  { key: "exits", label: "Exits", align: "right" },
  { key: "rate", label: "Exit rate", align: "right", percent: true },
];

/* Semesters sort by the number the college prints, with the bridge first —
   it is the term a Transition student sits BEFORE the numbered run, so it
   belongs at the top of a table read as "how far in did they get". */
const order = (label) => (label === "Bridge" ? 0 : Number(label.replace(/\D/g, "")) || 99);

export function attritionReport(values) {
  const cohorts = cohortsMatching(values);

  /* Keyed by the semester LABEL rather than by a number, because "Bridge" is a
     real term with no number and Transition's own semesters are ADN's fourth
     and fifth. `semesterAt` is the one rule that converts a position in a run
     into what the college calls it. */
  const bySemester = new Map();
  const omitted = [];

  for (const cohort of cohorts) {
    const history = TERM_HISTORY[cohort.id];
    if (!history || history.length === 0) {
      omitted.push(cohort.id);
      continue;
    }

    for (const term of history) {
      const shown = semesterAt(cohort, term.semester);
      const label = shown === null ? "Bridge" : `Semester ${shown}`;

      if (!bySemester.has(label)) {
        bySemester.set(label, {
          semester: label,
          started: 0,
          withdrew: 0,
          optedtemp: 0,
          optedperm: 0,
        });
      }

      const row = bySemester.get(label);
      row.started += term.started;
      for (const [key, count] of Object.entries(term.exits ?? {})) {
        /* ⚠️ A route in the data that this file does not know about would
           otherwise vanish from "Exits, by route" while still counting in
           "Exits" — three columns that no longer add up to the fourth. Counted
           into the total either way, and the mismatch becomes visible rather
           than silent. */
        if (key in row) row[key] += count;
        else row.other = (row.other ?? 0) + count;
      }
    }
  }

  const rows = [...bySemester.values()]
    .sort((a, b) => order(a.semester) - order(b.semester))
    .map((row) => {
      const exits = ROUTES.reduce((a, k) => a + row[k], 0) + (row.other ?? 0);
      return {
        ...row,
        exits,
        /* `null`, not 0, where a semester started nobody — division by zero is
           no answer rather than a perfect retention. */
        rate: row.started > 0 ? Math.round((exits / row.started) * 100) : null,
      };
    });

  /* ── THE TOTAL ROW ─────────────────────────────────────────────────────
     The exit rate is summed first and divided once, the same rule every
     report in this menu keeps. An average of the per-semester rates would
     give a semester that started 12 students the same weight as one that
     started 54. */
  const sum = (key) => rows.reduce((a, r) => a + (r[key] ?? 0), 0);
  const started = sum("started");
  const exits = sum("exits");

  const totals =
    rows.length > 0
      ? {
          /* 🔴 "Total", NOT "2 semesters" — Betty, design review Q4,
             2026-09-28: "for the Bibb campus I see semester 1, semester 2,
             then 2 semesters. Why is that there instead of semester 3?" A
             count of rows, printed in the Semester column, reads as one more
             semester. The column's last cell names what the row IS. */
          semester: "Total",
          started,
          withdrew: sum("withdrew"),
          optedtemp: sum("optedtemp"),
          optedperm: sum("optedperm"),
          exits,
          rate: started > 0 ? Math.round((exits / started) * 100) : null,
        }
      : null;

  /* Cohorts still in a term — their current semester has no row yet. */
  const running = cohorts.filter((c) => c.status === "flight" && TERM_HISTORY[c.id]?.length);

  return { columns: ATTRITION_COLUMNS, rows, totals, omitted, exits, running };
}

export function attritionScope(values) {
  const { rows, omitted, exits, running } = attritionReport(values);

  /* ── 🆕 THE RUNNING SEMESTER, SAID — Betty, design review Q4 ───────────
     The other half of her question: Bibb's semester 3 was missing because
     its PN cohort is IN semester 3, and exits are counted only once a term
     has closed. That is the right rule — a term's exits are not final until
     it ends — but nothing on screen said it, so an absent row read as a
     lost one. One sentence, only when a running cohort is in the filters. */
  const notes = [
    running.length > 0 &&
      "Finished semesters only — a semester still running gets its row when it ends.",
    omitted.length > 0 &&
      `${omitted.length} cohort${omitted.length === 1 ? " started" : "s started"} before go-live and ${omitted.length === 1 ? "carries" : "carry"} no term history — not included.`,
  ].filter(Boolean);

  /* ── 🗑️ THE FAILURE RULE CAME OUT OF THIS NOTE — Dinesh, 2026-09-16 ──
     It read "Not counted: … course failures are not exits — a failed nursing
     course repeats the semester and the student stays in the program."

     🔑 The rule is true and it is in the header above, where a developer
     needs it. It was in the wrong place on the screen because it is not a
     COVERAGE statement. This note answers one question — "are any rows
     missing from what I am about to generate?" — and a course failure was
     never a row here. Explaining what a failure IS, on a report about exits,
     answers a question the reader has not asked and pushes the one that
     matters down the line.

     ⚠️ What stays is the go-live gap, which genuinely is rows missing: two
     cohorts have no term history at all, so they contribute no exits. Same
     shape as #27's note, which is right — one sentence, one kind of fact. */
  return {
    ready: rows.length > 0,
    summary:
      rows.length === 0
        ? "No exits match these filters"
        : `${exits} exit${exits === 1 ? "" : "s"} · ${rows.length} semester${rows.length === 1 ? "" : "s"}`,
    note: notes.length > 0 ? notes.join(" ") : null,
  };
}

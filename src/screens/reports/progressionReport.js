import { ALL_COHORTS, COHORT_DETAIL, TERM_HISTORY } from "../cohorts/demoData";
import { semesterAt } from "../tracker/trackerData";
import { cohortsMatching } from "./reportFilters";

/* ============================================================================
   #27 TERM PROGRESSION — the rows
   ----------------------------------------------------------------------------
   The first real report, and the shape the other three follow: a function that
   takes a filter set and returns columns, rows and a total. Nothing here knows
   anything about a screen.

   ── 🔑 IT IS #10's PROGRESS TAB, FOR EVERY COHORT AT ONCE ───────────────
   One cohort's term history is already drawn at #10. What no screen can show
   is the eight of them side by side — which is the only way to answer the
   question this report exists for: *is Mobility losing more students than
   Traditional, and at which semester?*

   Same source, same arithmetic, deliberately. A report that recomputed
   progression its own way would eventually disagree with the cohort page it
   came from, and a Director looking at both would have no way to tell which
   one to believe.

   ── ⚠️ TWO COHORTS HAVE NO HISTORY, AND THE REPORT SAYS SO ──────────────
   Client Q8 — "start fresh, nothing historical" — so the two cohorts that
   began before go-live carry no term rows at all. They are not dropped
   silently: `omitted` names them, and the screen prints the sentence. A report
   that quietly covers eight of ten cohorts is a report somebody will read as
   the whole college.

   ── AND A FAILED NURSING COURSE IS NOT AN EXIT ──────────────────────────
   The single rule most likely to be got wrong here. A student who fails a
   nursing course REPEATS the semester — they are still in the program, so
   they are counted in `ended`, not in `exits`. `termBoundary.js` settled this
   for #12 and #10; this report reads the same stored rows rather than
   re-deriving it, which is how it cannot drift.
   ========================================================================= */

export const PROGRESSION_COLUMNS = [
  { key: "cohort", label: "Cohort", align: "left" },
  { key: "semester", label: "Semester", align: "left" },
  { key: "started", label: "Started", align: "right" },
  /* ── 🔴 "JOINED" UNTIL 2026-09-21, AND IT CONFUSED THE DEV TEAM ───────
     Dinesh, relaying them: "started and joined have the same meaning so dev
     team has got confused". They are right — "Started" and "Joined" are two
     past-tense verbs for arriving, sitting side by side, and nothing in
     either word says one is part of the other.

     🔑 The fix is not a cleverer word, it is THE WORD THIS PRODUCT ALREADY
     USES. #10's roster, #14's second door and #13's on-time defaults all call
     these students REINSTATED JOINERS — a student who left an earlier cohort
     and has come back with this one. A third name for one thing is how a dev
     team ends up believing there are two things.

     ⚠️ AND THE COLUMN IS A BREAKDOWN OF THE ONE BESIDE IT, not an addition.
     `started` already contains them; this says how many of it they are. The
     note under the table says so in words, because a header cannot. */
  { key: "joined", label: "Reinstated", align: "right" },
  { key: "exits", label: "Exits", align: "right" },
  { key: "held", label: "Held", align: "right" },
  { key: "ended", label: "Ended", align: "right" },
  { key: "rate", label: "Progression", align: "right", percent: true },
];

/* How a cohort reads in the first column. Code, program and the two things
   that tell two cohorts of one program apart — site and sitting. The same
   four-part identity #9 settled on, written flat because a report row cannot
   carry a component. */
function cohortLabel(cohort) {
  return [cohort.code, cohort.program, cohort.track, cohort.site, cohort.sitting]
    .filter(Boolean)
    .join(" · ");
}

/* The semester number the college prints, not the position in the run.
   Transition's two terms are ADN's fourth and fifth, and `null` is the bridge
   — a real term with no number, which the report writes out as a word rather
   than leaving blank. */
function semesterLabel(cohort, position) {
  const shown = semesterAt(cohort, position);
  return shown === null ? "Bridge" : `Semester ${shown}`;
}

export function progressionReport(values) {
  const cohorts = cohortsMatching(values);

  const rows = [];
  const omitted = [];

  for (const cohort of cohorts) {
    const history = TERM_HISTORY[cohort.id];
    if (!history || history.length === 0) {
      omitted.push(cohortLabel(cohort));
      continue;
    }

    for (const term of history) {
      const exits = Object.values(term.exits ?? {}).reduce((a, n) => a + n, 0);
      rows.push({
        cohort: cohortLabel(cohort),
        semester: semesterLabel(cohort, term.semester),
        started: term.started,
        joined: term.joined,
        exits,
        held: term.held,
        ended: term.ended,
        /* Rounded once, here, so the table and the CSV cannot round
           differently. `null` where a term has not started anybody — division
           by zero is not 0%, it is no answer. */
        rate: term.started > 0 ? Math.round((term.ended / term.started) * 100) : null,
      });
    }
  }

  /* ── THE TOTAL ROW ─────────────────────────────────────────────────────
     ⚠️ The rate is NOT the average of the rates. Averaging percentages gives
     a 12-student cohort the same weight as a 54-student one, which is how a
     report ends up claiming a college retains 91% while it is losing a
     quarter of its largest intake. Summed first, divided once. */
  const sum = (key) => rows.reduce((a, r) => a + (r[key] ?? 0), 0);
  const started = sum("started");
  const ended = sum("ended");

  const totals =
    rows.length > 0
      ? {
          /* "Total", as on every report — Betty, design review Q4. */
          cohort: "Total",
          semester: "",
          started,
          joined: sum("joined"),
          exits: sum("exits"),
          held: sum("held"),
          ended,
          rate: started > 0 ? Math.round((ended / started) * 100) : null,
        }
      : null;

  return { columns: PROGRESSION_COLUMNS, rows, totals, omitted };
}

/* ── WHAT THE GENERATE PANEL SHOWS BEFORE YOU PRESS IT ───────────────────
   The same computation, thrown away except for its size. Cheap at this scale —
   ten cohorts — and it is what lets the panel say "8 cohorts · 24 terms" while
   a person is still choosing, rather than letting them generate an empty
   report and find out afterwards. */
export function progressionScope(values) {
  const { rows, omitted } = progressionReport(values);
  const cohorts = new Set(rows.map((r) => r.cohort)).size;

  return {
    ready: rows.length > 0,
    summary:
      rows.length === 0
        ? "No terms match these filters"
        : `${cohorts} cohort${cohorts === 1 ? "" : "s"} · ${rows.length} term${rows.length === 1 ? "" : "s"}`,
    /* This report's own limit, in its own words — Client Q8 means the cohorts
       that began before go-live carry no term rows at all. */
    /* ── 🆕 THE COLUMNS THAT NEED A SENTENCE — 2026-09-21 ───────────────
       Three of these six figures are read wrongly without one, and all three
       misreadings produce a number a Director would act on:

         Reinstated is INSIDE Started, so adding them double-counts
         Started − Ended is exits AND held, not exits alone
         a failed nursing course is a REPEAT, so it is in Ended, never Exits

       🔑 It rides with the report rather than living on the screen, because a
       saved report is opened a year later by somebody who was not here for
       this conversation — `reportStore.js` freezes `note` with the rows for
       exactly that reason. */
    note: [
      "Reinstated is part of Started, not added to it — it is how many of that term's students came back from an earlier cohort.",
      "Started minus Ended is Exits plus Held. A failed nursing course is a repeat, not an exit, so those students stay in Ended.",
      omitted.length > 0
        ? `${omitted.length} cohort${omitted.length === 1 ? " started" : "s started"} before go-live and ${omitted.length === 1 ? "carries" : "carry"} no term history — not included.`
        : null,
    ]
      .filter(Boolean)
      .join(" "),
  };
}

/* Every cohort this report can ever cover, for the empty-state sentence. Read
   from the same place the rows are, so it cannot claim a cohort the report
   would not include. */
export const TOTAL_COHORTS = ALL_COHORTS.length;
export const COHORTS_WITH_HISTORY = ALL_COHORTS.filter(
  (c) => (TERM_HISTORY[c.id] ?? []).length > 0,
).length;

/* Kept for the report heading: an intake term is the one fact about a cohort
   that is not in its label, and a Director filtering by intake wants to see it
   confirmed on what she generated. */
export const intakeOf = (cohortId) => COHORT_DETAIL[cohortId]?.intakeTerm ?? null;

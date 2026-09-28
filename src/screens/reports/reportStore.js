import { useSyncExternalStore } from "react";

/* ============================================================================
   GENERATED REPORTS — the only frozen data in this product
   ----------------------------------------------------------------------------
   Asked for by Dinesh, 2026-09-16: a report screen where Betty picks her
   filters, generates a report, and sees the ones she generated before with an
   eye and a bin beside each.

   ── 🔑 A GENERATED REPORT IS A SNAPSHOT, AND THAT IS THE WHOLE POINT ────
   Every other figure in this app is computed when a page opens, from the rows
   as they stand. That is right for a screen you read, and it is exactly wrong
   for a report you FILED.

     Betty generates term progression in June          0527 RN, semester 3, 32 of 34
     a student withdraws in July
     Betty opens the same report in September          0527 RN, semester 3, 31 of 34

   Both numbers are correct. Only one of them is what she sent. Re-running the
   report on open would quietly rewrite history, and the question a Director
   actually needs answered a year later is "what did we report?", not "what
   would we report today?".

   So `rows` is STORED, not recomputed. Opening a saved report shows the
   figures as they were, with the date they were taken. Wanting today's numbers
   means generating a new one — which is a second row in the list, not an edit
   to the first.

   ⚠️ This is the one place in the product where stored data is the correct
   answer, and it is worth saying so out loud, because every other file here
   argues the opposite. The difference is that those hold FACTS, which change,
   and this holds a RECORD OF A STATEMENT, which must not.

   ── SESSION-SCOPED, LIKE THE CURRICULUM STORE ───────────────────────────
   `sessionStorage`, same shape as `curriculumStore.js` and for the same
   reason: there is no persistence layer, and a prototype that loses a saved
   report on refresh teaches the wrong thing about a feature whose entire
   value is that it remembers. The developer swaps this module for a table.

   ── NEWEST FIRST, AND NO EDITING ────────────────────────────────────────
   A generated report has no edit. Its filters produced its rows; changing one
   without the other would make a record that lies about itself, and changing
   both is generating a new report. The only two verbs are open and delete.
   ========================================================================= */

/* ── 🔴 THE KEY CARRIES A VERSION — 2026-09-21 ───────────────────────────
   A saved report freezes its own `columns` with its rows, deliberately: a
   report opened next year must draw the report that was TAKEN, not the one
   this product would produce today. That rule is right and it is not changing.

   ⚠️ It has one consequence nobody expects the first time. Term progression's
   `Joined` column became `Reinstated` today, and the reports already sitting
   in a reviewer's `sessionStorage` kept the old header — correctly, by that
   rule, but they are DEMO SEEDS rather than history, and a prototype showing
   two names for one column across two cards teaches the confusion the rename
   was fixing.

   🔑 So the key is versioned. Bumping it retires the old seeds and
   `reportSeed.js` writes fresh ones; a genuine installation would migrate
   instead, which is the developer's call and not a prototype's.

   ⚠️ BUMP THIS whenever a column key or label changes in any of the four
   report modules. If it is not bumped, the old cards are not wrong — they are
   just older than the vocabulary, which on a demo is worse. */
/* v3 — 2026-09-28, Betty's design review Q1: "RN" became ADN and the
   cohorts became hers, so every seeded report's rows were in the old names. */
const KEY = "easycohort.reports.v3";

/* Wrapped, because storage throws rather than returning null in a private
   window and in some embedded webviews — and a saved-reports list is not a
   good reason for the app to fail to boot. */
function readSaved() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return [];
    const saved = JSON.parse(raw);
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeSaved(value) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Full or blocked. The in-memory list still works for this page view,
       which is the part the screens depend on. */
  }
}

/* ⚠️ `generatedAt` is an ISO STRING here and never a `Date`. Dates do not
   survive `JSON.parse`, and `curriculumStore` had to learn that the hard way
   — a reviewer who saved and refreshed hit `toLocaleDateString is not a
   function`. Keeping it a string means the shape is identical before and
   after a refresh, and every reader formats it the same way. */
let state = readSaved();

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

/* ⚠️ REPLACED, never mutated. `getSnapshot` must return a stable reference or
   React re-renders forever. */
function commit(next) {
  state = next;
  writeSaved(next);
  for (const listener of listeners) listener();
}

/* Read the list WITHOUT subscribing — for the seed, which runs once before
   anything is mounted and must not pretend to be a component. */
export const peekReports = () => state;

export function useSavedReports() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* Newest first. A list of generated reports is read the way a history is —
   what did I do last — and the one Betty just made has to be at the top or she
   will think the button did nothing. */
export const reportsFor = (store, reportId) =>
  store.filter((r) => r.reportId === reportId);

export const savedReportById = (store, id) =>
  store.find((r) => r.id === id) ?? null;

/* An id that sorts by time and reads as one in the address bar. `Date.now()`
   alone collides when two are generated in the same millisecond — rare, but a
   duplicate key here would show one report under two names in the list. */
let counter = 0;
const nextId = () => `r${Date.now().toString(36)}${(counter++).toString(36)}`;

/* ── SAVING ONE ──────────────────────────────────────────────────────────
   Everything the report will ever need is passed in and frozen: the rows, the
   columns they belong under, the totals, the filters that produced them, and
   who took it. Nothing is looked up again on the way out.

   🔑 `columns` is stored WITH the rows, not imported by the view. A report
   generated today and opened after the product grows a column must still draw
   the report that was taken — a view that imports today's column list would
   quietly add an empty one to last year's record. */
export function saveReport({ reportId, title, label, detail, filters, summary, note, columns, rows, totals, by, generatedAt }) {
  const record = {
    id: nextId(),
    reportId,
    title,
    /* The filter set in words, frozen with everything else. ⚠️ NOT re-derived
       when the list draws it: if a program is renamed at #45 tomorrow, a
       report taken today must still say what it said today. Deriving the label
       on read would silently relabel a record that was already filed. */
    label,
    /* The four filter lines in full, frozen for the same reason `columns` is:
       a report opened next year must print the filters it was taken with, in
       the words they had then. Re-deriving on read would relabel a filed
       record the day a program is renamed. */
    detail,
    filters,
    summary,
    /* What this report could NOT cover, in the report's own words — frozen
       like everything else, because it describes the run that was taken. Two
       cohorts had no term history on the day; whether they have one now is a
       different report's business. */
    note,
    columns,
    rows,
    totals: totals ?? null,
    by,
    /* Passed in only by the demo seed, which needs dates in the past so the
       list reads as a history rather than as four reports taken this minute.
       Everything real takes now. */
    generatedAt: generatedAt ?? new Date().toISOString(),
  };
  commit([record, ...state]);
  return record;
}

export function deleteReport(id) {
  commit(state.filter((r) => r.id !== id));
}

/* ── HOW A GENERATED DATE READS ──────────────────────────────────────────
   Absolute, never "3 days ago". A relative date is friendlier on a feed and
   wrong here: the whole value of this list is that each row is a statement
   made on a particular day, and "last week" is not a day anybody can quote
   back to a regulator. The time is included because two reports generated on
   one afternoon are otherwise indistinguishable. */
export function prettyGenerated(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return (
    date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
    " · " +
    date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  );
}

/* The filename a download takes, and it carries the date for the same reason
   the heading does — a CSV called `term-progression.csv` sitting in a folder
   beside three others is four files nobody can tell apart. */
export function downloadName(reportId, iso) {
  const day = new Date(iso).toISOString().slice(0, 10);
  return `${reportId}-${day}.csv`;
}

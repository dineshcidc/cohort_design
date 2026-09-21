import { useSyncExternalStore } from "react";
import { ELA_DEFAULTS } from "../../../config/acen";

/* ============================================================================
   THE ACEN WORKSHEET STORE — three kinds of thing, and only one is a snapshot
   ----------------------------------------------------------------------------
   `reportStore.js` holds one thing: a generated Analytics report, frozen. This
   file holds three, and they behave differently enough that merging them would
   have been the bug:

       ela          a TARGET the faculty set and revise        live, editable
       entered      figures nobody can compute — the Board's
                    official rate, and the graduate survey     live, editable
       submitted    what was actually filed, per year          FROZEN

   ⚠️ Only the third is a snapshot, and it is one for the reason
   `reportStore.js` sets out at length: a filed report answers "what did we
   report?", not "what would we report today?". Re-deriving a submitted
   worksheet on open would quietly rewrite an accreditation submission.

   The first two are the opposite. An ELA the faculty revised last month must
   show the new value everywhere the moment it changes, including on the draft
   that was open when they changed it. Freezing those would produce a worksheet
   that disagrees with the configuration it claims to read.

   ── 🔑 WHICH IS WHY SUBMITTING COPIES, RATHER THAN REFERRING ────────────
   `submitYear` takes the fully-rendered field list and stores it. It does not
   store "year 2025, program type associate" and look the figures up again on
   open. The whole distinction above collapses if it does — the ELA moves, the
   Board revises a rate, a cohort's graduation date is corrected, and a filed
   record silently restates itself.

   ── SESSION-SCOPED, LIKE THE OTHER TWO STORES ───────────────────────────
   `sessionStorage`, same shape as `reportStore.js` and `curriculumStore.js`,
   same reason: there is no persistence layer, and a prototype that loses an
   edited ELA on refresh teaches the wrong thing about a field whose entire
   point is that it is remembered between annual reports. The developer swaps
   this module for three tables.
   ========================================================================= */

const KEY = "easycohort.acen";

const EMPTY = { ela: {}, entered: {}, submitted: [] };

/* Wrapped, because storage throws rather than returning null in a private
   window and in some embedded webviews — and an ELA target is not a good
   reason for the app to fail to boot. */
function read() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const saved = JSON.parse(raw);
    /* Shape-checked field by field rather than trusted wholesale. A half-
       written value from an older build of this file would otherwise reach
       `Object.entries` as `undefined` on the first render. */
    return {
      ela: saved?.ela ?? {},
      entered: saved?.entered ?? {},
      submitted: Array.isArray(saved?.submitted) ? saved.submitted : [],
    };
  } catch {
    return EMPTY;
  }
}

function write(value) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Full or blocked. The in-memory state still works for this page view,
       which is the part the screens depend on. */
  }
}

let state = read();

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

/* ⚠️ REPLACED, never mutated. `getSnapshot` must return a stable reference or
   React re-renders forever — the lesson `reportStore.js` records. */
function commit(next) {
  state = next;
  write(next);
  for (const listener of listeners) listener();
}

/* Read WITHOUT subscribing — for the seed, which runs once before anything is
   mounted and must not pretend to be a component. */
export const peekAcen = () => state;

export function useAcen() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* One worksheet is a year and a program type. A flat string key, because the
   alternative is two levels of nesting that every writer has to create
   defensively before it can set one field. */
const slot = (year, typeId) => `${year}:${typeId}`;

/* ── ELA TARGETS ─────────────────────────────────────────────────────────
   Defaults from config, overridden per worksheet. 🔑 Keyed by YEAR as well as
   program type, and that is deliberate rather than tidy: an ELA is revised
   after an accreditation review, so the target the 2025 report was judged
   against is not necessarily the one in force for 2026. A single current value
   would retroactively re-judge a filed report the day faculty raised the bar —
   which is exactly the failure this product exists to stop. */
export function elaFor(store, year, typeId) {
  return { ...ELA_DEFAULTS[typeId], ...(store.ela[slot(year, typeId)] ?? {}) };
}

/* `null` clears the override and the default comes back — the honest undo for
   a field that has a value even when nobody has touched it. */
export function setEla(year, typeId, outcome, value) {
  const key = slot(year, typeId);
  const current = { ...(state.ela[key] ?? {}) };
  if (value === null) delete current[outcome];
  else current[outcome] = value;

  commit({ ...state, ela: { ...state.ela, [key]: current } });
}

/* Has this target been moved off the config default? The builder marks an
   edited ELA differently from an untouched one, because 🔴 Q22 means the
   defaults are placeholders and a faculty-entered figure is not. */
export const elaEdited = (store, year, typeId, outcome) =>
  Object.hasOwn(store.ela[slot(year, typeId)] ?? {}, outcome);

/* ── ENTERED FIGURES ─────────────────────────────────────────────────────
   The four the product cannot compute:

       licensureRate    🌐 the Alabama Board's published figure for the
                        calendar year. NOT ours to calculate — ACEN wants the
                        rate "as defined by your State Regulatory Agency", and
                        `UNDERSTANDING.md` §5.1 is explicit that this and our
                        own cohort tracking are two different numbers
       responded        ✍️ graduates who answered the follow-up
       employed         ✍️ of those, employed in a nursing role
       notes            ✍️ the narrative ACEN asks for under each outcome

   ⚠️ `responded` and `employed` are stored as STRINGS, not numbers. An empty
   field and a zero are different answers here — "we have not run the survey"
   against "nobody replied" — and `Number("")` is 0, which is how a product
   quietly reports a zero response rate it was never told. The report layer
   converts once, and only when the string is non-empty. */
export const enteredFor = (store, year, typeId) =>
  store.entered[slot(year, typeId)] ?? {};

export function setEntered(year, typeId, field, value) {
  const key = slot(year, typeId);
  commit({
    ...state,
    entered: {
      ...state.entered,
      [key]: { ...(state.entered[key] ?? {}), [field]: value },
    },
  });
}

/* ── THE SUBMITTED ARCHIVE ───────────────────────────────────────────────
   One record per submission, holding both worksheets as they stood. Newest
   first, the way a history is read.

   🔑 There is no edit and no delete. `reportStore.js` allows a delete because
   a generated Analytics report is a working document somebody may have
   produced by mistake. This is a record of what was sent to an accreditor:
   deleting it would leave the college unable to answer the one question the
   archive exists for. A correction is a NEW submission for the same year,
   which is a second row rather than an overwrite. */
export function submitYear({ year, by, worksheets }) {
  const record = {
    id: `acen${year}-${Date.now().toString(36)}`,
    year,
    by,
    at: new Date().toISOString(),
    worksheets,
  };
  commit({ ...state, submitted: [record, ...state.submitted] });
  return record;
}

/* Seeded submissions arrive with their own date and author, the same way
   `reportSeed.js` backdates its three: a filed record dated this minute reads
   as test data, and the point of an archive is that it does not. */
export function seedSubmission(record) {
  commit({ ...state, submitted: [...state.submitted, record] });
}

/* The most recent submission for a year, or null. Most recent rather than the
   only one, because a resubmission is allowed and the latest is what stands. */
export const submissionFor = (store, year) =>
  store.submitted.find((s) => s.year === year) ?? null;

export const submissionById = (store, id) =>
  store.submitted.find((s) => s.id === id) ?? null;

/* ── HOW A SUBMISSION DATE READS ─────────────────────────────────────────
   Absolute, never "3 days ago" — `reportStore.js` gives the reason in full and
   it is stronger here: this is the date a college told an accreditor
   something, and "last month" is not a date anybody can quote back. */
export function prettyWhen(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return (
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }) +
    " · " +
    date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  );
}

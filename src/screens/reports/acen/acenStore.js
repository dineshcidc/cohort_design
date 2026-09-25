import { useSyncExternalStore } from "react";
import { expectedLevelsFor } from "../../../config/acen";

/* ============================================================================
   ACEN — THE TWO THINGS THIS MODULE REMEMBERS
   ----------------------------------------------------------------------------
     WORKSHEETS    one per year AND programme type. What somebody typed: the
                   Board's pass rate, the two survey counts, the faculty's
                   targets, and the explanation ACEN demands when a target is
                   missed. Edited over weeks, never frozen.

     SUBMISSIONS   one per YEAR. What was sent, frozen at the moment it was
                   sent, and never edited again.

   ── 🔴 SENDING IS A YEAR-LEVEL ACT, AND THAT WAS CORRECTED ON 2026-09-21 ─
   Until step 5 this store carried `sentOn` on each worksheet, so a year could
   be half-sent. It cannot: ACEN receives ONE annual report from a college,
   with a section per programme type, filled in at one sitting in their portal.
   Betty does not send ADN in September and PN in November — she types both
   into one form and submits once.

   🔑 The model has to say that, because screen 1 reads it. A per-programme
   `sentOn` puts two send dates on a card for one submission, and the day they
   differ the screen is describing something that never happened.

   ── NOTHING COUNTED IS STORED IN A WORKSHEET ────────────────────────────
   Enrolment, completion and the graduate count are worked out from the
   college's own rows every time a page opens — `acenFigures.js` — and a copy
   in the record would be two answers to one question with no way to say which
   was right.

   ⚠️ A SUBMISSION IS THE EXACT OPPOSITE, and it is the one place in this
   module where stored figures are correct. `acen.md` §🅔:

       Betty sent 71.43% in 2025
       somebody later corrected a graduation date
       the same sum today gives 70.98%

       Both are right. Only the first is what she sent.

   So a submission freezes the sheet as rendered. Recomputing it on open would
   quietly rewrite what the college told a regulator.

   ── AND A SUBMISSION CANNOT BE DELETED ──────────────────────────────────
   There is no `deleteSubmission`, deliberately. `acen.md` again: if a figure
   was wrong the college SENDS AGAIN, and that is a second record. Removing
   the first leaves "what did we say?" — the only question this archive exists
   to answer — with no answer at all.

   ── SESSION-SCOPED, LIKE EVERY OTHER STORE HERE ─────────────────────────
   Same shape as `reportStore.js` and `curriculumStore.js`. The developer
   swaps this module for two tables.
   ========================================================================= */

/* ── 🔴 IN MEMORY ONLY — Dinesh, 2026-09-21 ──────────────────────────────
   This store used to write `sessionStorage`, the way `reportStore.js` and
   `curriculumStore.js` both do. It no longer does, and the difference is what
   the two kinds of data are FOR.

   Those stores hold work somebody did on purpose — a report they generated, a
   curriculum they edited — and losing it on refresh would teach the wrong
   thing about a feature whose value is that it remembers.

   A worksheet in this prototype is neither. It is a reviewer typing 80 into a
   box to see what the verdict line does. Dinesh: "this just example so i
   refresh again make that betty filled as empty."

   🔑 And the stronger reason is that every reviewer should open the prototype
   on the SAME screen. Betty, the development team and Dinesh each see the
   2025 archive and an untouched 2026, rather than whatever the last person
   left in the boxes — which is the difference between reviewing a design and
   reviewing somebody's leftovers.

   ⚠️ SO THERE IS NO SAVE BUTTON AND NOTHING TO SAVE. The developer wiring
   real storage adds persistence here, and at that point the worksheet keeps
   what is typed between sessions, which is what a real Director needs. This
   is a prototype decision, not a product one. */

/* 🗑️ A `DEMO_SUBMISSIONS` CONSTANT STOOD HERE — one 2025 record with
   `sheet: null`, merged in as a floor under whatever was stored. It is gone,
   and `acenSeed.js` does the job instead by calling `sendReport` for real.

   🔑 The constant could not carry a frozen sheet, because building one needs
   `acenSheet`, and `acenSheet` reads this module — a cycle. So the archive
   screen would have had to draw a submission with no rows and explain the
   hole, which is a demo artefact leaking into a regulatory screen. Seeding
   through the ordinary path means there is ONE kind of submission and no
   special case anywhere.

   ⚠️ The seed runs on every load now that nothing is persisted, which is
   simpler than it was: there is no stored record to check against, so the
   archive is the same on every refresh. The seed is still removed by deleting
   one file and one import. */

let state = { worksheets: [], submissions: [], general: [], isolated: [] };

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
  for (const listener of listeners) listener();
}

/* Read without subscribing — for `acenYears.js`, which is called from a render
   but has no business pretending to be a hook of its own. */
export const peekAcenState = () => state;

export function useAcenState() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export const acenRecord = (state, year, programme) =>
  state.worksheets.find((r) => r.year === year && r.programme === programme) ??
  null;

export const submissionFor = (state, year) =>
  state.submissions.find((s) => s.year === year) ?? null;

/* ── THE EMPTY WORKSHEET ─────────────────────────────────────────────────
   Every typed figure is `null`, and null is doing real work: it means NOBODY
   HAS SAID. A zero in any of these fields is a statement — "no graduate
   replied to the survey", "nobody passed" — and the screen has to be able to
   print those without them being confused with an unanswered field.

   🔴 `ela` IS THE ONE EXCEPTION, AND IT ONLY BECAME ONE ON 2026-09-22. This
   note used to read "`ela` holds no defaults … inventing 70/80/85 here would
   put three numbers on a regulator's form that no faculty meeting ever agreed
   to", and it was right for as long as it stood: questions 3, 4 and 5 asked
   Betty what the faculty's levels are, and nobody had answered.

   🟢 She has. So the targets now come from `config/acen.js` — the college's
   own numbers, kept where an institution-specific value belongs, and a
   different three per programme type because job placement is 85 for ADN and
   20 for PN.

   ⚠️ STILL A DEFAULT AND NOT A LOCK. The field is editable, clearing it writes
   `null`, and `null` goes on meaning "nobody has said" — which is what the
   sheet's gap list and every verdict line read. A worksheet whose target was
   deliberately emptied behaves exactly as one that was never filled. */
export function emptyWorksheet(year, programme) {
  return {
    year,
    programme,
    nclexRate: null,
    surveyReplies: null,
    surveyEmployed: null,
    ela: expectedLevelsFor(programme),
    /* ACEN asks for an explanation whenever a target is missed, so the note
       belongs to the outcome rather than to the worksheet. */
    shortfall: { completion: "", licensure: "", placement: "" },
  };
}

/* ── THE SHAPE A SCREEN CAN RELY ON ──────────────────────────────────────
   ⚠️ Deep on the two nested groups, not a spread. `{ ...empty, ...record }`
   would replace the whole `ela` object with `undefined` the moment a record
   carried none, which is the bug this function exists to prevent and the one
   a shallow merge looks like it has fixed. */
export function worksheetFor(state, year, programme) {
  const empty = emptyWorksheet(year, programme);
  const record = acenRecord(state, year, programme);
  if (!record) return empty;

  return {
    ...empty,
    ...record,
    ela: { ...empty.ela, ...(record.ela ?? {}) },
    shortfall: { ...empty.shortfall, ...(record.shortfall ?? {}) },
  };
}

/* ── SAVING ONE FIELD ────────────────────────────────────────────────────
   A patch, not a form submit. This worksheet is checked over days rather than
   filled in one sitting — Betty enters the Board's rate in January and the
   survey figures when they arrive — so every field commits as it is typed and
   there is no Save button to forget. */
export function updateWorksheet(year, programme, patch) {
  const existing = acenRecord(state, year, programme);
  const base = existing ?? emptyWorksheet(year, programme);
  const next = { ...base, ...patch };

  commit({
    ...state,
    worksheets: existing
      ? state.worksheets.map((r) => (r === existing ? next : r))
      : [...state.worksheets, next],
  });
  return next;
}

/* Nested one level, and worth its own function so no caller has to remember
   to spread the object it is replacing. */
export function updateNested(year, programme, group, key, value) {
  const base =
    acenRecord(state, year, programme) ?? emptyWorksheet(year, programme);
  return updateWorksheet(year, programme, {
    [group]: { ...base[group], [key]: value },
  });
}

/* ── SENDING ─────────────────────────────────────────────────────────────
   The whole sheet, exactly as it was on screen, frozen with the day it went.

   🔑 THE ROWS ARE PASSED IN, NOT LOOKED UP. Screen 3 has already built them
   and Betty has already read them; rebuilding here would let the record and
   the page she copied from differ by whatever changed in between — which, on
   the one artefact whose entire value is that it does not change, is the only
   bug that really matters.

   ⚠️ Sending again REPLACES the year's record rather than adding a second.
   `acen.md` allows a resend and calls it a second entry; a list of two
   submissions for one year is a step-6 design and not a shape to invent from
   here. What this does keep is `supersededOn`, so the fact that an earlier
   sheet existed is not silently lost.

   `sentOn` is an ISO STRING and never a `Date`. Dates do not survive
   `JSON.parse`, and `curriculumStore` learned that the hard way — a reviewer
   who saved and refreshed hit "toLocaleDateString is not a function". */
export function sendReport(year, sheet, by, sentOn) {
  const previous = submissionFor(state, year);

  const record = {
    year,
    /* `sentOn` is passed in only by the demo seed, which needs a date in the
       past so the archive reads as a history rather than as a submission made
       this minute. Everything real takes now. */
    sentOn: sentOn ?? new Date().toISOString(),
    by,
    sheet,
    supersededOn: previous?.sentOn ?? null,
  };

  commit({
    ...state,
    submissions: [
      ...state.submissions.filter((s) => s.year !== year),
      record,
    ],
  });
  return record;
}

/* ============================================================================
   🆕 SECTION 1: GENERAL INFORMATION — ONE RECORD PER YEAR, 2026-09-25
   ----------------------------------------------------------------------------
   The college's facts — who runs it, where it is, who accredits it, how many
   faculty. ONE per year, never per programme type: ACEN asks it once, before
   the ADN and PN sections.

       values      what has been typed, by field id
       confirmed   { [sectionId]: ISO date } — "I have checked this card"

   🔑 CONFIRM IS NOT SAVE, the ABN rule. Every keystroke is kept; Confirm means
   somebody has looked at the whole card. Editing a field takes its card's
   tick away, because a checked card that has since changed has not been
   checked.

   🔑 LAST YEAR IS READ, NOT COPIED (`acenGeneral.js`). A fresh year shows the
   year before's answers as a draft, and only an edit writes them into this
   year's record — so a report nobody has opened never claims to hold figures.

   ⚠️ `isolated` — a year whose answers must not carry into the next. The 2025
   demo is one: a prototype's first screen is read as the product's first
   day, so 2026 has to open the way a real first year would (Dinesh's rule
   from ABN, 2026-09-24). */
export const generalRecord = (s, year) =>
  (s.general ?? []).find((r) => r.year === year) ?? null;

export const isIsolated = (s, year) => (s.isolated ?? []).includes(year);

function putGeneral(year, next) {
  commit({
    ...state,
    general: [...(state.general ?? []).filter((r) => r.year !== year), next],
  });
}

/* `carried` is the full set of values on screen — last year's draft plus
   anything typed — so the first edit to a fresh year writes the draft in with
   it. Without that, one typed field would leave every carried field empty. */
export function setGeneralField(year, sectionId, fieldId, value, carried = {}) {
  const existing = generalRecord(state, year);
  const values = { ...(existing?.values ?? carried), [fieldId]: value };
  const confirmed = { ...(existing?.confirmed ?? {}) };
  delete confirmed[sectionId];
  putGeneral(year, { year, values, confirmed });
}

export function confirmGeneral(year, sectionId, carried = {}, on = new Date().toISOString()) {
  const existing = generalRecord(state, year);
  putGeneral(year, {
    year,
    values: existing?.values ?? carried,
    confirmed: { ...(existing?.confirmed ?? {}), [sectionId]: on },
  });
}

export function isolateYear(year) {
  if (isIsolated(state, year)) return;
  commit({ ...state, isolated: [...(state.isolated ?? []), year] });
}

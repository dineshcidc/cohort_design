import { useSyncExternalStore } from "react";
import { WORK_MODULES, moduleApplies, moduleById } from "./abnModules";

/* ============================================================================
   ABN — WHAT THIS MODULE REMEMBERS
   ----------------------------------------------------------------------------
     REPORTS       one per fiscal year. The answers Betty typed or confirmed,
                   module by module, and which modules she has checked.

     SUBMISSIONS   one per year. The sheet exactly as it was when she marked
                   it sent. Never edited, never deleted — `acenStore.js` holds
                   the full argument and it is the same one.

   ── 🔑 CARRY-FORWARD IS A READ, NOT A COPY ──────────────────────────────
   `docs/06-Dinesh-Explantion/Reports/abn.md` §4: the FY 2026 worksheet opens
   with FY 2025's answers as a draft. Nothing is copied when a year opens —
   `moduleValues` looks back to the latest year that answered a module and
   hands those values up, marked as carried.

   The copy happens when Betty ACTS: the first edit, or Confirm. From then on
   the module belongs to this year, and a later change to last year cannot
   reach it.

   ⚠️ Fields marked `carry: false` never come forward — survey replies and
   applicants turned away are counts of one year.

   ── 🔴 THE DEMO STARTS FRESH — NO FY 2025 — Dinesh, 2026-09-24 ──────────
   Until this review an `abnSeed.js` filed a complete FY 2025 report, so FY
   2026 opened with fifteen modules already drafted. Dinesh: "ippave namba
   all section filled in 2025 apdilam kaata vendaam — dev confuse varum …
   app first time use pannum podhu vara feel namba tharanum."

   🔑 He is right about what a first screen teaches. A developer opening the
   prototype and finding answers already in the boxes has no way to tell a
   seeded demo from a feature that fills them in, and Betty's real first
   October starts with nothing (client Q8). So there is no seed, and every
   module opens empty.

   ⚠️ CARRY-FORWARD IS STILL HERE, UNCHANGED — it simply has nothing to read
   in year one. It starts working the first time a year is marked sent and
   the next one opens. Worth saying out loud to the development team, since
   nothing on screen shows it until then.

   ── 🔑 CONFIRM IS ABN's "SAVE & CONTINUE" ───────────────────────────────
   The portal makes Betty save each module. Here she confirms each one, and
   that is what "how far along" counts. A counted module needs it too: a
   figure the app worked out still has to be looked at by somebody before it
   goes to a regulator.

   An edit after confirming takes the tick away. A tick that survives a
   change is a tick on something nobody checked.

   ── IN MEMORY ONLY — the same prototype call `acenStore.js` records ─────
   A refresh returns every reviewer to the same demo. The developer adds
   persistence here.
   ========================================================================= */

let state = { reports: {}, submissions: [], login: null };

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

function commit(next) {
  state = next;
  for (const listener of listeners) listener();
}

export const peekAbnState = () => state;

export function useAbnState() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

const emptyReport = () => ({ answers: {}, confirmed: {} });

export const reportFor = (s, year) => s.reports[year] ?? emptyReport();

export const submissionFor = (s, year) =>
  s.submissions.find((x) => x.year === year) ?? null;

/* ── THE VALUES A MODULE SHOWS ───────────────────────────────────────────
   Returns `{ values, carriedFrom }`. `carriedFrom` is the year the draft came
   from, or null when the values are this year's own (or there are none). */
export function moduleValues(s, year, moduleId) {
  const own = reportFor(s, year).answers[moduleId];
  if (own) return { values: own, carriedFrom: null };

  const module = moduleById(moduleId);
  const earlier = Object.keys(s.reports)
    .map(Number)
    /* An `isolated` year is never read forward — see `isolateYear`. */
    .filter((y) => y < year && !s.reports[y].isolated && s.reports[y].answers[moduleId])
    .sort((a, b) => b - a)[0];

  if (earlier == null) return { values: {}, carriedFrom: null };

  const carried = {};
  for (const field of module?.fields ?? []) {
    if (field.carry === false) continue;
    const value = s.reports[earlier].answers[moduleId][field.id];
    if (value !== undefined) carried[field.id] = value;
  }
  return {
    values: carried,
    carriedFrom: Object.keys(carried).length > 0 ? earlier : null,
  };
}

function writeReport(year, patch) {
  const current = reportFor(state, year);
  commit({
    ...state,
    reports: { ...state.reports, [year]: { ...current, ...patch(current) } },
  });
}

/* One field. The first edit takes the carried draft with it, so changing one
   box does not quietly empty the other four. */
export function setField(year, moduleId, fieldId, value) {
  const { values } = moduleValues(state, year, moduleId);
  writeReport(year, (report) => {
    const { [moduleId]: _dropped, ...stillConfirmed } = report.confirmed;
    return {
      answers: {
        ...report.answers,
        [moduleId]: { ...values, [fieldId]: value },
      },
      confirmed: stillConfirmed,
    };
  });
}

export function confirmModule(year, moduleId, on = new Date().toISOString()) {
  const { values } = moduleValues(state, year, moduleId);
  writeReport(year, (report) => ({
    answers: { ...report.answers, [moduleId]: { ...values } },
    confirmed: { ...report.confirmed, [moduleId]: on },
  }));
}

/* ── WHERE A MODULE STANDS ───────────────────────────────────────────────
     done     confirmed for this year
     todo     not confirmed yet — whatever is in the boxes
     skip     does not apply (module 4 for a program that is not 1plus1)

   🔴 A THIRD STATE, `review` ("To check"), STOOD HERE until Dinesh's review,
   2026-09-24: "ipo to check thevaiyaa? namba thaan data add panni, app-la
   irundhu andha section-ku data kaattinom — only not started and confirmed
   thaan varum." It marked the five counted modules, and any module with a
   typed answer, as different from an empty one.

   🔑 The difference it drew was not one Betty acts on. Every module asks the
   same thing of her — look, then confirm — whether the app filled the page
   or she did. Two states say that; a third made her wonder what "to check"
   asked of her that "not started" did not. The draft chip on the module
   card still says when last year's answers are waiting. */
export function moduleState(s, year, module) {
  const programType = moduleValues(s, year, "program").values.programType;
  if (!moduleApplies(module, programType)) return "skip";
  return reportFor(s, year).confirmed[module.id] ? "done" : "todo";
}

export function hasValue(value) {
  if (value == null || value === "") return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.values(value).some(hasValue);
  return true;
}

/* "11 of 16 checked" — the sixteen that apply, never module 17. */
export function progressFor(s, year) {
  const states = WORK_MODULES.map((m) => moduleState(s, year, m)).filter(
    (st) => st !== "skip",
  );
  return {
    done: states.filter((st) => st === "done").length,
    total: states.length,
  };
}

/* ── ⚠️ DEMO ONLY: A YEAR THAT NEVER CARRIES FORWARD ─────────────────────
   Dinesh, 2026-09-24: a sent FY 2025 card "just to see a completed one" —
   "idhu thani flow", separate from FY 2026, which must still open empty.

   🔑 Without this flag the FY 2025 answers would become FY 2026's draft,
   which is exactly the first-time confusion the fresh start removed. So the
   demo year is marked `isolated`, and `moduleValues` skips it. A real
   installation never calls this — every real year carries forward. */
export function isolateYear(year) {
  writeReport(year, () => ({ isolated: true }));
}

/* ── THE ABN PORTAL LOGIN — Dinesh, 2026-09-24 ───────────────────────────
   Betty types her NCLEX program code once, in the dialog on the list page,
   and the app shows it back — with that year's password — every October.

   🔑 ONLY THE CODE IS KEPT. ABN's password is the code followed by the
   fiscal year, so it is worked out on screen (`abnPassword`) and never
   stored. There is no secret here to protect beyond the code itself.

   ⚠️ FOR THE DEVELOPER: this is a college-level setting, not a per-year one,
   and it outlives every report. It needs its own row when persistence is
   added — not a field on a report record. Starts empty on purpose: the
   first state a college sees is the button that asks for it. */
export const loginFor = (s) => s.login;

export function saveLogin(code) {
  commit({ ...state, login: { code, savedOn: new Date().toISOString() } });
}

/* ── SENDING ─────────────────────────────────────────────────────────────
   The sheet is passed in exactly as it was on screen — see `acenStore.js`
   for why it is never rebuilt here. */
export function sendReport(year, sheet, by, sentOn) {
  const previous = submissionFor(state, year);
  const record = {
    year,
    sentOn: sentOn ?? new Date().toISOString(),
    by,
    sheet,
    supersededOn: previous?.sentOn ?? null,
  };
  commit({
    ...state,
    submissions: [...state.submissions.filter((x) => x.year !== year), record],
  });
  return record;
}

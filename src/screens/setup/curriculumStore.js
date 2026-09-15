import { useSyncExternalStore } from "react";
import { CURRICULUM } from "../students/courses";

/* ============================================================================
   THE CURRICULUM, AS LIVE STATE
   ----------------------------------------------------------------------------
   Added 2026-09-15 when #46 became its own page, and it exists for exactly the
   reason `config/profile.js` exists — the same shape, one module later.

   While #46 was an edit mode INSIDE #44, the draft could live in that page's
   React state: the screen that changed the curriculum was the screen that
   displayed it. Dinesh moved the editor onto its own page, and the moment a
   save happens on `#/setup/rn-traditional/semester/3` and the reader is sent
   back to `#/setup/rn-traditional`, those are two components with no parent
   between them. State in either one is state the other cannot see.

   So the curriculum becomes a tiny store, and `courses.js` stays what it is —
   the SEED. One file still says what the college teaches; this one says what
   has changed about it since the tab opened.

   ── 🔑 KEYED BY CURRICULUM, NOT BY PROGRAMME ────────────────────────────
   The decision worth keeping, and it is a correctness one rather than a
   convenience. `CURRICULUM` has three entries — RN, PN, Transition — while
   #43 lists FIVE programmes, because PN Embedded and PN Stand-Alone are one
   programme delivered two ways and ADN Mobility and Transition are one
   programme under two names.

   Key this by programme id and editing PN Stand-Alone's semester three would
   leave PN Embedded teaching the old one. They are not two curricula that
   happen to match; they are the same curriculum, which is the whole meaning
   of "embedded" and the reason an embedded PN cohort sits in the ADN
   classroom. Keyed by `curriculumKey`, an edit on either reaches both, and so
   does the version history — which is correct, and is also what a Director
   would expect after being told for weeks that these share a curriculum.

   ── WHY `useSyncExternalStore` AND NOT CONTEXT ──────────────────────────
   React's own answer to this exact shape — one external value, many readers,
   no provider — and built in, so it adds no dependency to a repo whose router
   was hand-written to avoid adding one. `profile.js` argues this at length.

   ⚠️ `getSnapshot` MUST return a stable reference, so `state` is REPLACED on
   write and never mutated. A fresh object per call re-renders forever.
   ========================================================================= */

const KEY = "easycohort.curriculum";

/* Wrapped, because storage throws rather than returning null in a private
   window and in some embedded webviews — and a curriculum store is not a good
   reason for the whole app to fail to boot. `profile.js` took the same care
   for the same reason. */
function readSaved() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    return saved && typeof saved === "object" ? saved : null;
  } catch {
    return null;
  }
}

function writeSaved(value) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Storage full, or blocked. The in-memory store still works for this page
       view, which is the part the screens depend on. */
  }
}

/* ⚠️ DATES DO NOT SURVIVE `JSON.parse`. A version's `at` is a `Date` in
   memory and a string once it has been through storage, and the tab renders
   it with `toLocaleDateString` — so a reviewer who saved a change and then
   refreshed would have hit "at.toLocaleDateString is not a function" on the
   Version history tab. Revived on the way in rather than guarded at every
   read: one place to be careful, instead of every consumer having to know. */
function reviveDates(saved) {
  const out = {};
  for (const [key, entry] of Object.entries(saved ?? {})) {
    out[key] = {
      ...entry,
      versions: (entry.versions ?? []).map((v) => ({
        ...v,
        at: v.at ? new Date(v.at) : null,
      })),
    };
  }
  return out;
}

/* `{ [curriculumKey]: { curriculum, versions } }` — only the keys that have
   been edited. Everything else is answered by `CURRICULUM` itself, so an
   untouched install carries no copy of the shipped data at all. */
let state = reviveDates(readSaved());

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

/* The three curricula as they stand right now — shipped, with this session's
   saves laid over the top. This is what every derivation in the module should
   be asked against: `semesterBlocks`, `exitPointFor`, `usedIn`, `impactOf`.

   ⚠️ A NEW OBJECT EVERY CALL, so it must never be handed to `getSnapshot`.
   Components read the store through `useCurriculumStore` (stable) and build
   this from it during render, which is a derivation and not a subscription. */
export function liveCurriculumFrom(store) {
  const out = { ...CURRICULUM };
  for (const [key, entry] of Object.entries(store)) {
    if (entry?.curriculum) out[key] = entry.curriculum;
  }
  return out;
}

export function savedVersionsFrom(store, curriculumKey) {
  return store[curriculumKey]?.versions ?? null;
}

/* One write per save, and it carries BOTH halves — the new curriculum and the
   version that records how it got there. Splitting them would allow a moment
   where the curriculum has moved and its history has not, which is the one
   state the Version history tab exists to make impossible. */
export function saveCurriculum(curriculumKey, curriculum, versions) {
  state = {
    ...state,
    [curriculumKey]: {
      curriculum: curriculum.map((codes) => [...codes]),
      versions,
    },
  };
  writeSaved(state);
  for (const listener of listeners) listener();
}

/* Back to what `courses.js` ships. Not wired to a control — it exists so a
   reviewer can clear an experiment from the console without hunting for the
   storage key, the same service `resetProfile` provides. */
export function resetCurricula() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
  state = {};
  for (const listener of listeners) listener();
}

/* For components. `getSnapshot` twice is deliberate: the third argument is the
   server snapshot, and this app has no server render, so the same value is the
   correct answer to both questions. */
export function useCurriculumStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* For the handful of places that read once outside a render. */
export function getCurriculumStore() {
  return state;
}

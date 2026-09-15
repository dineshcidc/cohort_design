import { useSyncExternalStore } from "react";
import { currentUser } from "./session";

/* ============================================================================
   THE SIGNED-IN PERSON, AS LIVE STATE
   ----------------------------------------------------------------------------
   Added at #57 My Profile, 2026-09-11, and the reason is a bug that would
   otherwise be the first thing anybody notices on that screen.

   `session.js` exports `currentUser` as a module constant. Every consumer —
   the header chip, `ProfilePhoto`, the account menu — reads it directly, which
   was exactly right while nothing could change it. #57 is the screen that can.
   Saved a new photo against a constant and the page would show the new one
   while the header eight pixels above it kept the old: not a small blemish, a
   demo that looks broken at the moment it is being demonstrated.

   So the profile becomes a tiny store, and `session.js` stays what it is — the
   SEED. One file still says who Betty is; this one says what has changed
   about her since the tab opened.

   ── WHY `useSyncExternalStore` AND NOT CONTEXT ──────────────────────────
   It is React's own answer to this exact shape — one external value, many
   readers, no provider — and it is built in, so it adds no dependency to a
   repo whose router was hand-written to avoid adding one. A context would
   have meant a provider wrapped around `App`, a hook, and the same amount of
   code, in exchange for a tree the shell does not otherwise need.

   ⚠️ `getSnapshot` MUST return a stable reference. Returning a fresh object
   (`{ ...state }`) re-renders forever, because React compares snapshots by
   identity to decide whether anything changed. `state` is therefore REPLACED
   on write and never mutated, so the identity changes exactly when the value
   does.

   ── WHY sessionStorage ──────────────────────────────────────────────────
   The same channel #12/#13/#14 already use, and for the same reason: a
   reviewer who changes their photo and hits refresh should not find it gone.
   Session rather than local, so closing the tab resets the demo to Betty —
   nobody inherits the last reviewer's uploaded picture.

   🔴 AND A REAL DEFECT THIS INHERITS THE FIX FOR. #14's note records that
   `<StrictMode>` double-invokes state initialisers, so a read-and-clear
   written inside `useState` runs twice and loses its value in dev. Nothing
   here is read-and-clear — this read is PURE and happens at module load, once
   per tab, outside React entirely — which is the shape that was safe all
   along.
   ========================================================================= */

const KEY = "easycohort.profile";

/* Everything is wrapped, because storage throws rather than returning null in
   a private window and in some embedded webviews — and a profile store is not
   a good reason for the whole app to fail to boot. */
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
    /* Storage full, or blocked. The in-memory store still works for this
       page view, which is the part the screen depends on. */
  }
}

/* Initials are DERIVED, never carried as a field somebody has to remember to
   update alongside the name.

   ⚠️ Nothing renders them TODAY — `Avatar` is an illustration, not a monogram,
   so the no-photo fallback draws a figure rather than letters. They are on
   `currentUser` all the same, which means they are part of the shape #53–56
   will read when Users & Access lands. A stored field that no screen shows is
   exactly the field that goes stale unnoticed and then appears, wrong, on the
   first screen that finally uses it. Deriving costs one function and removes
   that possibility.

   Two letters, first and last word — "Betty Wilson" → BW, "Anita" → A, and a
   middle name is ignored rather than producing three letters in a 28px
   circle. */
/* 🆕 EXPORTED 2026-09-15, when #53 Users & Access became the screen this
   note predicted. The initials had no renderer for four days; now four of
   them sit down the left edge of that table, and they are derived in ONE
   place rather than a second copy living in `users.js`. */
export function initialsFor(name) {
  const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

let state = { ...currentUser, ...(readSaved() ?? {}) };
state = { ...state, initials: initialsFor(state.name) };

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

/* `patch`, not a whole profile. #57 saves details and changes a password in
   two independent commits, and a full-object write would let the second one
   silently revert whatever the first one wrote. */
export function updateProfile(patch) {
  const next = { ...state, ...patch };
  if ("name" in patch) next.initials = initialsFor(next.name);

  /* No listener is woken for a write that changes nothing — pressing Save on
     an untouched form should not re-render the header. */
  const changed = Object.keys(next).some((k) => next[k] !== state[k]);
  if (!changed) return;

  state = next;
  writeSaved(state);
  for (const listener of listeners) listener();
}

/* Back to whatever `session.js` seeds. Not wired to a control — it exists so
   a reviewer can clear an experiment from the console without hunting for the
   storage key. */
export function resetProfile() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
  state = { ...currentUser, initials: initialsFor(currentUser.name) };
  for (const listener of listeners) listener();
}

/* For components. `getSnapshot` twice is deliberate: the third argument is
   the server snapshot, and this app has no server render, so the same value
   is the correct answer to both questions. */
export function useProfile() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* For the handful of places that read once outside a render — an event
   handler comparing against the current value, for instance. */
export function getProfile() {
  return state;
}

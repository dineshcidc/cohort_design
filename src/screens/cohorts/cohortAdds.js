/* ============================================================================
   WHAT #14 HAS ADDED TO A COHORT — the one place that key is spelled

   #14 stopped being a drawer on 2026-09-10 and became its own page. That one
   change breaks a thing the drawer got for free: it lived INSIDE #10, so a
   committed add was just a `setState` on the page that was about to re-render.

   A page cannot do that. Committing navigates away from #14 and back to #10,
   which REMOUNTS #10 — and a remounted component has no memory of what the
   screen before it wrote. So the add has to be handed over, the same way #12
   Advance and #13 Graduate already hand over their result.

   ── WHY THIS IS A MODULE AND NOT TWO STRING LITERALS ────────────────────
   Two screens now read and write the same two keys. A key that is typed twice
   is a key that will one day be typed differently in one of the two places,
   and the failure is silent: the add commits, the roster does not grow, and
   nothing anywhere throws. One module, two functions, one spelling.

   ── TWO KEYS, BECAUSE THEY HAVE DIFFERENT LIFETIMES ─────────────────────
     easycohort:cohortAdds:<id>   THE ROWS. Kept for the whole session, so the
                                  roster still shows them after a tab change,
                                  a Back, or a visit to another cohort.
     easycohort:lastAdd           THE MESSAGE. Read once and cleared, because
                                  a reload should not re-announce an add that
                                  happened before it. Same rule as #12's
                                  `easycohort:lastTransition`.

   ⚠️ `sessionStorage`, not a store. There is no persistence layer in this
   prototype and this is not the beginning of one — it is the minimum needed to
   make the flow real end to end across a navigation. It resets when the tab
   closes, and that is the honest limit of a design file.
   ========================================================================= */

const ADDS_KEY = (cohortId) => `easycohort:cohortAdds:${cohortId}`;
const LAST_ADD_KEY = "easycohort:lastAdd";

/* Private browsing refuses `sessionStorage` outright, and a design prototype
   that white-screens in a client's incognito window is a design prototype that
   did not get reviewed. Every read falls back to "nothing added yet". */
export function readAdds(cohortId) {
  try {
    const raw = sessionStorage.getItem(ADDS_KEY(cohortId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/* Appends, and demotes everything already there.

   `justAdded` is what marks a row New on the Roster, and it has to mean THIS
   commit — not "added at some point this session". Adding two students, going
   back, and adding two more should leave two rows marked, not four. */
export function commitAdds(cohortId, students, door) {
  try {
    const kept = readAdds(cohortId).map((s) => ({ ...s, justAdded: false }));
    sessionStorage.setItem(
      ADDS_KEY(cohortId),
      JSON.stringify([...kept, ...students]),
    );
    sessionStorage.setItem(
      LAST_ADD_KEY,
      JSON.stringify({ cohortId, count: students.length, door }),
    );
  } catch {
    /* Losing the confirmation message is survivable. Failing the commit over
       it is not — the navigation below happens either way. */
  }
}

/* ── READ AND CLEAR ARE TWO FUNCTIONS, AND THAT IS NOT TIDINESS ──────────
   The obvious shape is one `takeLastAdd()` that reads and removes in the same
   breath, called from a `useState` initializer. It is also broken, and only in
   development, which is the worst place for it to be broken because
   development is where this app gets reviewed.

   `<StrictMode>` DOUBLE-INVOKES state initializers on mount — deliberately,
   to surface impure ones. A read-and-clear initializer is exactly that: the
   first call returns the message and deletes it, the second returns null, and
   React keeps the second. The confirmation Alert never appears in `npm run
   dev` and appears perfectly in a production build.

   So the read is pure and repeatable, and the clearing happens in an effect,
   where running twice costs nothing.

   ⚠️ The cohort id is CHECKED, not assumed. Arriving at a different cohort
   must not show a message about this one. */
export function peekLastAdd(cohortId) {
  try {
    const raw = sessionStorage.getItem(LAST_ADD_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.cohortId === cohortId ? parsed : null;
  } catch {
    return null;
  }
}

/* Called from an effect, so a reload does not re-announce an add that happened
   before it. */
export function clearLastAdd() {
  try {
    sessionStorage.removeItem(LAST_ADD_KEY);
  } catch {
    /* Nothing to recover from — the key simply stays, and the worst case is a
       message shown once more than it should be. */
  }
}

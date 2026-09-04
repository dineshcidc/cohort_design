/* ============================================================================
   SESSION — placeholder for whoever is signed in
   ----------------------------------------------------------------------------
   ⚠️ PLACEHOLDER. There is no auth backend; this stands in so the header can
   be designed against a real shape rather than a hardcoded string. Roles are
   the four real ones from the project understanding.

   ⏳ The permission model is client question Q9 and is still open, which is
   why `role` is display-only here — nothing in the shell branches on it yet.
   The one place it will matter first is the LANDING page: the closed review
   checklist agreed a role-based landing, where secretaries arrive on the
   Tracker and the Director/Dean arrive on the Dashboard.
   ========================================================================= */

export const currentUser = {
  name: "Betty Wilson",
  initials: "BW",
  email: "betty@example.edu",
  role: "Director of Nursing Programs",

  /* ⚠️ Hotlinked dummy photo — see the notes in ui/ProfilePhoto.jsx. Set to
     null and the header falls back to the illustrated avatar. Replaced by a
     real upload at screen #57. */
  photoUrl:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=faces&q=80",
};

/* ============================================================================
   ACADEMIC TERMS
   ----------------------------------------------------------------------------
   The header's term context. Not decoration: the client has no dates anywhere
   in their workbook — time exists only as term codes in free-text notes — so
   "which term is the app as of" is how these staff already think, and every
   figure in the app is answered against it.

   ⏳ Real terms come from screen #51. `censusDate` and the first day of
   classes are what make the two regulators' numbers computable at all, so
   they live on the term rather than being derived.
   ========================================================================= */

/* ⚠️ NO CALLER AS OF 2026-09-03. The header term chip and Academic Terms
   (#51-52) were both deferred out of Phase 1 once the PM's schema showed there
   is no institution-wide terms table. Left in place because the REQUIREMENT
   did not go away: the census date and first day of classes still have to be
   stored, and they now belong on the cohort semester (#46). This is the shape
   they should take when they land. */
export const academicTerms = [
  { id: "2026-fa", label: "Fall 2026", state: "current" },
  { id: "2026-su", label: "Summer 2026", state: "closed" },
  { id: "2026-sp", label: "Spring 2026", state: "closed" },
  { id: "2025-fa", label: "Fall 2025", state: "closed" },
];

export const currentTermId = "2026-fa";

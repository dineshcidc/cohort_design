/* ============================================================================
   SESSION — placeholder for whoever is signed in
   ----------------------------------------------------------------------------
   ⚠️ PLACEHOLDER. There is no auth backend; this stands in so the header can
   be designed against a real shape rather than a hardcoded string. Roles are
   the four real ones from the project understanding.

   ✅ `role` IS DISPLAY-ONLY, AND NOW PERMANENTLY SO. Q9a: all four staff have
   the SAME level of access, so there is nothing for the shell to branch on.

   ⚠️ AND THE ROLE-BASED LANDING IS CANCELLED. The closed review checklist had
   agreed one — secretaries onto the Tracker, Director and Dean onto the
   Dashboard. Q9b was the half of Q9 she left blank, and it came back on
   2026-09-09: A, the Dashboard, for everyone.

   That is a deletion rather than a decision to implement, which is the better
   kind. One landing means one screen to design, no rule about who sees what,
   and no way for a shared login to arrive somewhere unexpected — and with
   equal access across all four staff there was never a basis for the split
   anyway. #7 already lands everyone on the Dashboard, so nothing changes in
   the code; what changes is that the checklist item is closed rather than
   waiting.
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

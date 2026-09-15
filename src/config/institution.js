/* ============================================================================
   INSTITUTION IDENTITY
   ----------------------------------------------------------------------------
   Requirement 19 of the project understanding: "Nothing hard-coded to this
   college — white-label future." So every institution-specific string the
   product shows lives here, and nowhere else.

   ⚠️ PLACEHOLDER VALUES. The client's real institution name, sites and
   administrator contact are not yet known. Screen #59 (Institution Profile)
   is where staff will edit these; until then this file stands in for it.
   ========================================================================= */

export const institution = {
  /* Shown under the sign-in card and in the app header.

     ⚠️ `name` is EMPTY ON PURPOSE. The college's real name is in none of the
     client material — the ABN files confirm only that it is an Alabama
     community college (the portal login is a `US78…` NCLEX code) with sites
     at Martin and Bibb. It previously read "Riverside Community College",
     which was invented; a placeholder convincing enough to look real is the
     kind that survives into a client demo.

     Empty is the safer default. Anything that reads `institution.name` must
     tolerate it being blank — the sign-in hero drops the separator and shows
     `unit` alone until a real name is filled in here or on screen #59
     (Institution Profile). */
  name: "",
  unit: "Nursing Programs",

  /* 🗑️ `sites` STOOD HERE UNTIL 2026-09-15. Its own note said "they become
     editable data on screen #49 (Sites List); this is the stand-in until
     then" — and #49 is built, so the stand-in is over.

     ⚠️ It had NO READERS, which is the part worth recording. A white-label
     constant nobody consults is not protection against hard-coding, it is a
     second answer waiting to disagree with the first: `terms.js` carried its
     own copy and that was the one #11's site select actually used. The single
     list now lives at `screens/setup/sites.js`, alongside the address,
     administrator and derived headcount the Board of Nursing asks for. */

  /* Who a locked-out or deactivated user should contact. There is no IT
     department here — it is one of the four staff. */
  administrator: {
    name: "Program Administrator",
    email: "nursing.admin@example.edu",
    phone: "(205) 555-0148",
  },
};

export const product = {
  name: "Easy Cohort",
};

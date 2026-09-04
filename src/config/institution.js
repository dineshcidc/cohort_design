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

  /* The programme's two delivery sites. These ARE real — the client's own
     model carries them, and ABN requires a name, address, administrator and
     student count per site. They become editable data on screen #49 (Sites
     List); this is the stand-in until then. */
  sites: ["Martin", "Bibb"],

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

import { ALL_COHORTS } from "../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../students/demoData";

/* ============================================================================
   #49 SITES — the rows, and the count ABN actually asks for
   ----------------------------------------------------------------------------
   The last screen in Setup, and the shortest brief in the page list:

     Name, address, administrator / coordinator
     Current nursing student count per site

   Those four come straight out of the Alabama Board of Nursing's own annual
   report instructions, verbatim, under INFORMATION ABOUT INSTITUTIONAL SITES:

     EACH Institutional Site Name
     EACH Institutional Site Address
     The Nursing Program Administrator (or site Coordinator) at EACH
       Institutional Site location
     Total number of nursing students for EACH Institutional Site location

   Four fields, once a year, for two sites. That is the whole screen — and it
   is worth saying that the smallness is the point: this is a list nobody
   opens except in the weeks before a submission, so what it must do is be
   instantly obviously complete, or instantly obviously not.

   ── 🔑 THREE ARE TYPED AND THE FOURTH IS COMPUTED ───────────────────────
   The decision this file exists to make. `COMPLETE-PAGE-LIST` says it in one
   clause about the ABN report's own Institutional Sites module (AB4): "each
   site's name, address, administrator and student count — THE COUNT COMPUTED
   BY US."

   A typed headcount is a headcount that is right on the day somebody typed
   it. The whole reason this college is buying software is that their student
   counts live in a workbook and disagree with each other; a Sites screen with
   a "students" input would put that same problem inside the new system, on
   the one figure a regulator reads.

   So the count is derived from the cohorts taught at each site, the same way
   #43's figures are derived from the curriculum, and there is no control that
   could make it disagree with #9, #15 or #8.

   ── ⚠️ AND HALF OF EACH ROW IS OURS, NOT THEIRS ─────────────────────────
   🔴 Martin and Bibb are REAL. Client Q confirmed it directly — asked whether
   "PN a" and "PN b" meant the two campuses, Betty answered "yes, they stand
   for the Martin campus and the Bibb campus". So the names are theirs.

   Their ADDRESSES and their per-site administrators are not. Nothing in the
   client material carries either. They were left empty until 2026-09-15 and
   now carry demo values so the populated row is visible — the full argument,
   including why that is survivable here and was not for the college's own
   name, sits on `SITES` below.

   🔑 The screen is still built to SHOW an empty field rather than hide one.
   That is the most useful thing #49 can do: it is the one page that answers
   "can we file the ABN report yet", and a blank address has to read as owed
   rather than as nothing to say.

   ── AND THIS IS NOW THE ONLY LIST OF SITES ──────────────────────────────
   There were two before this file, and neither was the source:

     `institution.js`  `sites: ["Martin", "Bibb"]`, with NO readers at all —
                       its own note said "they become editable data on screen
                       #49; this is the stand-in until then"
     `terms.js`        `SITES`, read once, by #11's site select

   Two lists of the same two strings is how a college adds a third campus and
   finds it missing from the cohort form. This one is the list; both of those
   now point at it.
   ========================================================================= */

/* One record per institutional site.

   ── 🆕 THE TWO ABN FIELDS CARRY DEMO VALUES — 2026-09-15, Dinesh ────────
   They were empty strings, and the table read "Not set / Not set" twice.
   Dinesh: "for now add dummy text so developer can understand." Same call he
   made about the Version history tab, and right for the same reason: a
   prototype that only ever shows the empty state teaches nobody what the
   full one looks like, and #49's whole job is a row of four facts.

   ⚠️ SO THESE ARE INVENTED, AND MUST BE REPLACED BEFORE GO-LIVE. Nothing in
   the client material carries either field. `institution.js` records what
   that can cost — it held a made-up "Riverside Community College" until
   2026-09-04, and the note left behind is the rule: "a placeholder
   convincing enough to look real is the kind that survives into a client
   demo."

   🔑 The reason it is survivable HERE and was not there: the college's own
   name was a fact a reviewer could not check, so a plausible one passed
   unnoticed. A campus address is a fact the college knows better than we do —
   nobody files their own address off a prototype. The names Martin and Bibb
   are the real half and came from Betty directly ("they stand for the Martin
   campus and the Bibb campus"); everything below them is scaffolding, in the
   same spirit as every invented student name in `demoData.js`.

   ⚠️ AND THE EMPTY PATH IS STILL LIVE. #49 still renders "Not set" for a
   field that is blank, and a site added at #50 arrives with both blank — so
   the honest state is one new site away, rather than deleted from the
   product to make a demo look finished.

   ✅ WHO REPLACES THEM — Dinesh, 2026-09-15: "site address for now we use
   dummy, development team can add original." So these two rows are a
   HANDOVER ITEM, not a question still open with the client. The developer
   building this against real data types Martin's and Bibb's own address and
   administrator in here, and nothing else in the product has to change —
   which is the whole reason the four ABN fields live in one file. */
export const SITES = [
  {
    id: "martin",
    name: "Martin",
    /* Multi-line on purpose: the address is stored as typed, and #49 renders
       it with `whitespace-pre-line`, so this is also the check that a real
       postal address survives the round trip. */
    address: "1801 Campus Drive\nMartin, AL 35045",
    administrator: "Dr. Yolanda Prewitt",
  },
  {
    id: "bibb",
    name: "Bibb",
    address: "410 Cahaba Street\nCentreville, AL 35042",
    administrator: "Annette Kirkland",
  },
];

/* For the controls that only need the names — #11's site select, and any
   filter that offers a site. Derived, so a site added at #50 appears in the
   cohort form without anybody remembering to add it twice. */
export const SITE_NAMES = SITES.map((s) => s.name);

export const siteById = (id) => SITES.find((s) => s.id === id) ?? null;

/* The two ABN fields a person has to supply. Returned as a list rather than a
   boolean because the row and the form both want to name what is missing, and
   "incomplete" on its own sends somebody hunting through a form to find out
   which half of it is blank. */
export function missingFor(site) {
  const out = [];
  if (!site.address.trim()) out.push("address");
  if (!site.administrator.trim()) out.push("administrator");
  return out;
}

/* One row per site, everything the table needs already resolved.

   ── WHICH STUDENTS COUNT ────────────────────────────────────────────────
   ⚠️ `active`, which is the same lens #43 uses for its own Students figure,
   and the same one #15 opens on. It means: on the roster of a cohort that is
   still running, and has not completed an exit.

   That is a deliberate reading of ABN's "total number of nursing students",
   and it is worth being explicit that the Board asks the question at a
   MOMENT — its enrolment figures are counted as at a date. We have no term
   dates yet (`#51-52` were deferred and their fields have not landed), so the
   honest answer this screen can give is "on roster now", and the report
   screens that need an as-at-date figure are where that gets solved — #R7
   Enrolment As-At-Date exists in the page list for exactly this reason.

   Counting graduates or unplaced students here would inflate the figure ABN
   reads, which is the one direction an error must not go. */
export function siteRows() {
  return SITES.map((site) => ({
    ...site,
    missing: missingFor(site),

    students: ALL_STUDENTS.filter(
      (s) => matchesLens(s, "active") && s.site === site.name,
    ).length,

    /* Not shown on the list — see `SitesListPage`, which keeps to ABN's four
       fields — but the form prints it, because somebody filling in an
       administrator's name benefits from seeing what runs there. */
    cohorts: ALL_COHORTS.filter(
      (c) => c.site === site.name && c.status === "flight",
    ).length,
  }));
}

export const siteRowById = (id) => siteRows().find((r) => r.id === id) ?? null;

/* Two sites filed under one name would be submitted to ABN as one site with
   the wrong headcount, so the form checks it. Compared case-insensitively and
   trimmed: "Martin" and "martin " are the same campus to everybody except a
   string comparison. */
export function nameTaken(name, exceptId = null) {
  const wanted = name.trim().toLowerCase();
  if (!wanted) return false;
  return SITES.some(
    (s) => s.id !== exceptId && s.name.trim().toLowerCase() === wanted,
  );
}

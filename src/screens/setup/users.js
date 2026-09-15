import { currentUser } from "../../config/session";
import { initialsFor } from "../../config/profile";

/* ============================================================================
   #53–56 USERS & ACCESS — the four people, and what a role actually means
   ----------------------------------------------------------------------------
   The whole module is four rows, and it stays four rows. The project
   understanding is unusually specific about that: "Around 4 internal staff.
   Nobody else." A Director, an Associate Dean, and two Administrative
   Secretaries who do the typing.

   ── 🔴 THE ONE THING THESE SCREENS MUST NOT PRETEND ─────────────────────
   🔑 A ROLE GRANTS NOTHING. Client Q9a, in Betty's own words:

     "Should all four staff members have the same level of access, or should
      certain actions be limited to specific people?" — SAME LEVEL OF ACCESS

   `session.js` already records the consequence — "`role` IS DISPLAY-ONLY, AND
   NOW PERMANENTLY SO" — and the role-based landing screen was cancelled on the
   same answer.

   That makes this module dangerous in a quiet way, and it is the reason these
   four screens needed thinking about at all. A list with a ROLE column and a
   form with a ROLE dropdown looks exactly like every access-control screen
   anybody has ever used. A Director would set a secretary to "Administrative
   Secretary" believing she had limited what that person can reach — and she
   would not have. She would have written down their job title.

   A permission system that does not exist is worse than no permission system,
   because somebody relies on it. So the screens say what a role is, once,
   where it is chosen and where it is listed. They do not apologise for it and
   they do not bury it in a hint: it is the truest thing on the screen.

   ── DEACTIVATE, NEVER DELETE ────────────────────────────────────────────
   The page list asks for "Deactivate User — confirm; history retained in the
   audit trail", and the retention is the whole point. A secretary who entered
   two years of grades is named on every one of those changes; removing the
   account would either orphan that history or rewrite it. Deactivation takes
   away the sign-in and leaves the person.

   ⚠️ AND THE OTHER END OF IT IS ALREADY BUILT. #1 Login has carried a
   deactivated-account state since Auth was designed — a warn alert reading
   "This account has been deactivated · Your password is not the problem",
   pointing at `institution.administrator`. So #56 is not describing a
   hypothetical: it is the switch that sends a real colleague to a screen that
   already exists, and it can quote what they will see.
   ========================================================================= */

/* The three job titles in the client's own table. Not a permission ladder —
   see the header — and deliberately not ordered as one: they are listed the
   way the understanding doc lists them, which is by what the person does.

   ── 🔑 ONE STRING BECAME TWO FIELDS — 2026-09-15, over three passes ──────
   Worth recording whole, because each pass was right and only the third one
   put the writing where a reader would meet it.

   1 · IT WAS one `hint`: "Oversight — reads dashboards, signs off the
       regulatory reports", printed by a legend under #53's table as

         Director of Nursing Programs — Oversight — reads dashboards, …

       Two em-dashes in one line doing two different jobs — the first
       separating a term from its definition, the second a category from a
       duty. A DATA problem wearing a layout problem's clothes, so it split
       into `area` and `does`.

   2 · THE LEGEND WENT. Dinesh on the redrawn version: "this looks very
       worst." Right, and unfixable by styling — three paragraphs in three
       boxes are three paragraphs. `area` moved onto the Role cell; `does`
       was deleted for having no renderer left.

   3 · 🔴 AND DELETING IT WAS THE WRONG HALF. Dinesh: "not visible anywhere,
       that role do work — list row." He is right, and the mistake is worth
       naming: the legend was the wrong PLACE for that sentence, and I read
       that as the sentence being unnecessary. What a role actually covers is
       the only thing on this screen that tells a reader what a title means,
       and with `role` granting no access it is the ONLY content the column
       has. So it came back — into the row, with a column of its own.

   ⚠️ AND IT HAD TO GET SHORTER TO GO THERE. "Reads dashboards, reviews cohort
   performance, signs off the regulatory reports" is a legend sentence; in a
   220px cell it is four lines and a row 90px tall. Each one is now one clause
   under fifty characters, which is what a table cell can hold without the
   row growing to fit it.

   `area` keeps its place at #54's dropdown, where even this is too long. */
export const ROLES = [
  {
    value: "Director of Nursing Programs",
    label: "Director of Nursing Programs",
    area: "Oversight",
    /* "the" dropped to land under fifty — it was exactly 50, and the check
       written for this caught it. Fifty is not a magic number; it is where a
       clause starts needing a third line in a 220px cell, and a third line
       takes the whole row with it. */
    does: "Reads dashboards, signs off regulatory reports",
  },
  {
    value: "Associate Dean",
    label: "Associate Dean",
    area: "Program administration",
    does: "Monitors progression, handles the exceptions",
  },
  {
    value: "Administrative Secretary",
    label: "Administrative Secretary",
    area: "Daily data entry",
    does: "Enters students, grades and statuses",
  },
];

/* ⚠️ THE SIGNED-IN PERSON IS NOT COPIED HERE. Her row is built from
   `session.js` at read time and overlaid with `profile.js`, so changing your
   own name at #57 moves this list too. A second Betty written out in this
   file is a second Betty to keep in step, and the two would disagree within a
   day — which is the same mistake `institution.sites` was making until #49.

   The other three are demo data, like every roster in `demoData.js`. */
const OTHERS = [
  {
    id: "u2",
    name: "Marcus Okonjo",
    email: "m.okonjo@example.edu",
    role: "Associate Dean",
    active: true,
    lastSignIn: "2026-09-15T08:12:00",
  },
  {
    id: "u3",
    name: "Rhonda Bassett",
    email: "r.bassett@example.edu",
    role: "Administrative Secretary",
    active: true,
    lastSignIn: "2026-09-15T07:41:00",
  },
  {
    id: "u4",
    name: "Tyrell Vance",
    email: "t.vance@example.edu",
    role: "Administrative Secretary",
    active: false,
    /* Deactivated, and the date is the last time they COULD sign in. A
       deactivated account with a recent sign-in is not a contradiction — it
       is what a leaver looks like on the day after they leave. */
    lastSignIn: "2026-08-29T16:03:00",
  },
];

export const SIGNED_IN_ID = "u1";

/* `profile` is `useProfile()`'s snapshot, passed in rather than imported, so
   this module stays a pure function of what it is given and the page decides
   when to re-render. */
export function userRows(profile = currentUser) {
  const withInitials = (u) => ({ ...u, initials: initialsFor(u.name) });

  return [
    withInitials({
      id: SIGNED_IN_ID,
      name: profile.name,
      email: profile.email,
      role: profile.role,
      active: true,
      /* The person reading this screen is signed in BY DEFINITION. Printing a
         timestamp for them would be printing "now" in a column everybody else
         reads as history. */
      lastSignIn: null,
      you: true,
    }),
    ...OTHERS.map((u) => withInitials({ ...u, you: false })),
  ];
}

export const userById = (id, profile) =>
  userRows(profile).find((u) => u.id === id) ?? null;

/* Two accounts on one address is two people who cannot both sign in, and the
   second one finds out by being unable to. Trimmed and case-insensitive,
   because nobody thinks `B.Wilson@` and `b.wilson@` are two mailboxes. */
export function emailTaken(email, exceptId = null, profile = currentUser) {
  const wanted = email.trim().toLowerCase();
  if (!wanted) return false;
  return userRows(profile).some(
    (u) => u.id !== exceptId && u.email.trim().toLowerCase() === wanted,
  );
}

/* ⚠️ SHAPE ONLY, not a validity rule. A real address this rejects would be a
   person locked out of an account nobody can see is wrong, so it stays loose:
   something, an @, something with a dot in it. The screen that truly checks an
   address is the one that sends to it. */
export const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* "2026-09-15T08:12:00" → "Today, 8:12 AM" / "Sep 14, 4:03 PM".

   Relative for the last two days and absolute before that, because "3 weeks
   ago" is the wrong precision for a question like "has Tyrell been in since he
   left?" — that wants a date. Today and yesterday are the two a reader checks
   against their own memory, and those are the two worth naming. */
export function prettySignIn(iso, now = new Date()) {
  if (!iso) return null;
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return null;

  const time = at.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.round((day(now) - day(at)) / 86400000);

  if (days === 0) return `Today, ${time}`;
  if (days === 1) return `Yesterday, ${time}`;

  return `${at.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(at.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  })}, ${time}`;
}

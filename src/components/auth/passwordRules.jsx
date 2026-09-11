/* ----------------------------------------------------------------------------
   PASSWORD POLICY — one copy, two screens

   Extracted from `ResetPasswordPage` on 2026-09-11, when #57 My Profile needed
   the same checklist. Nothing about the policy changed in the move; what
   changed is that there is now one place to change it.

   The reason is this file's own rule, the one `topics.js` states for the
   developer guide and `demoData.js` states for the attention queue: written
   twice, they drift. A password policy that drifts is worse than most — the
   reset screen would accept a password the profile screen rejects, and the
   person hitting that has no way to tell which screen is lying.

   ⏳ MIN_LENGTH is 6, Dinesh's call for the prototype, so a reviewer is not
   inventing a strong password on every pass. The client has not been asked
   what their real policy is; they may already have an IT policy we inherit.
   When it lands, only `MIN_LENGTH` and `BASE_RULES` change — every screen
   renders whatever is in them.

   ── WHY RULES ARE A LIST A SCREEN CAN ADD TO ────────────────────────────
   #3 Reset and #57 My Profile do NOT have the same checklist, and that is
   correct rather than an inconsistency:

     #3   arrives from an email link. There is no old password in the room —
          the whole point of the link is that the person cannot supply one.
     #57  is signed in and typing their current password two fields above.
          "Different from your current password" is checkable there and is a
          real rule, so it has to be visible in the same list as the others.

   So the shared part is `BASE_RULES` and the component takes whatever list
   the screen hands it. A screen never re-implements the tick and the circle.
   -------------------------------------------------------------------------- */

export const MIN_LENGTH = 6;

/* A token stands in for the real list, which belongs on the server — a client
   bundle is the wrong place to ship 100k passwords, and the check has to
   happen server-side anyway to be worth anything. */
const OBVIOUS = [
  "password",
  "passw0rd",
  "12345678",
  "qwertyuiop",
  "easycohort",
  "letmein",
  "nursing",
];

/* Proportion, not substring. A plain `includes` rejected "my nursing career
   started 2019" — a 30-character passphrase — for containing "nursing", which
   punishes precisely the passwords a length-first policy is trying to
   encourage. Rejecting only when the weak token IS most of the password
   catches "password123456" (8 of 14) and leaves the passphrase alone. */
export function looksObvious(value) {
  const v = value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!v) return false;
  return OBVIOUS.some(
    (bad) => v === bad || (v.includes(bad) && bad.length * 2 >= v.length),
  );
}

/* `test` receives everything any rule might need. A rule reads the fields it
   cares about and ignores the rest, so adding a field later does not touch
   the rules that were already here. */
export const BASE_RULES = [
  {
    id: "length",
    label: "At least " + MIN_LENGTH + " characters",
    test: ({ pw }) => pw.length >= MIN_LENGTH,
  },
  {
    id: "obvious",
    label: "Not an obviously guessable password",
    test: ({ pw }) => pw.length > 0 && !looksObvious(pw),
  },
  {
    id: "match",
    label: "Both entries match",
    test: ({ pw, confirm }) => pw.length > 0 && pw === confirm,
  },
];

/* #57 only. See the note at the top of this file for why it is not in
   `BASE_RULES`. */
export const DIFFERENT_RULE = {
  id: "different",
  label: "Different from your current password",
  /* `current.length > 0` so the rule sits PENDING rather than MET while the
     current-password field is still empty. Without it a blank current and a
     typed new password "differ", and the checklist would tick a rule it has
     not actually checked. */
  test: ({ pw, current }) => pw.length > 0 && current.length > 0 && pw !== current,
};

/* One place turns values into a met/unmet map, so no screen writes the reduce
   and gets the shape subtly wrong. */
export function evaluate(rules, values) {
  const results = {};
  for (const r of rules) results[r.id] = Boolean(r.test(values));
  return { results, allMet: rules.every((r) => results[r.id]) };
}

function TickIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path
        d="M5 8.25 7 10.2l4-4.4"
        stroke="var(--color-slate-0)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* A checklist answers the only question that matters — will this be accepted,
   and if not, what is still wrong — while the person is still typing, rather
   than after a submit that throws the work away. */
export default function Requirements({ rules = BASE_RULES, results }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {rules.map((r) => {
        const met = results[r.id];
        return (
          <li key={r.id} className="flex items-center gap-2">
            <span className={met ? "text-action" : "text-ink-faint"}>
              {met ? <TickIcon /> : <PendingIcon />}
            </span>
            <span className={met ? "text-sm text-ink-2" : "text-sm text-ink-muted"}>
              {r.label}
            </span>
            {/* The icon and the wording carry the state for anyone who cannot
                see the colour, and this carries it for anyone who cannot see
                the icon either. */}
            <span className="sr-only">{met ? " — met" : " — not yet met"}</span>
          </li>
        );
      })}
    </ul>
  );
}

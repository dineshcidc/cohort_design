import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import { useProfile } from "../../config/profile";
import { EMAIL_SHAPE, ROLES, emailTaken, userById } from "./users";

/* ============================================================================
   SCREEN #54 — ADD USER   ·   SCREEN #55 — EDIT USER & ROLE
   ----------------------------------------------------------------------------
   One dialog, because they are one form. #55's brief is "details and role" and
   #54's is "name, email, role" — the same three fields, seeded or blank. A
   second component would be these fields transcribed, and the two would drift
   the first time a field is added.

   ── 🔴 THE ROLE FIELD IS THE WHOLE SCREEN ───────────────────────────────
   🔑 A role grants nothing. Client Q9a, in Betty's own words: "same level of
   access." `session.js` has carried the consequence since the shell was
   built — "`role` IS DISPLAY-ONLY, AND NOW PERMANENTLY SO" — and the
   role-based landing screen was cancelled on the same answer.

   Which makes this dropdown the most misleading control in the product if it
   is left to speak for itself. It looks like every permission picker anybody
   has used. A Director choosing "Administrative Secretary" would believe she
   had limited what that person can reach, and she would not have: she would
   have written down their job title.

   ⚠️ A PERMISSION SYSTEM THAT DOES NOT EXIST IS WORSE THAN NONE, because
   somebody relies on it. So the field says so — in the hint, in nine words,
   because that is where a reader looks for what a field means.

   🔑 It said so in a boxed paragraph until Dinesh cut it on 2026-09-15
   ("keep only small info text"), and he was right about the LENGTH without
   the fact changing: three lines were arguing a case nobody had disputed,
   and a form that explains itself at that volume teaches people to skip its
   prose — including the sentence that matters. The long version lives once,
   on #53, under the title where somebody arriving at the module reads it.

   The field is still worth asking. The role is on #53's list, it is in the
   header under the signed-in person's name, and it is how these four staff
   describe each other. A label is a real thing to store; it is just not a
   lock.

   ── 🔄 IT DOES SEND AN INVITATION — reinstated 2026-09-15, Dinesh ───────
   This reverses a decision from 2026-09-03, so both halves are recorded.

   WAS: screen #4 Set Password was removed, and the page list's note said
   "newly invited staff reach a password through 2 → 3 instead: the admin
   creates the account in #54, the person uses Forgot password." Built that
   way, this dialog told the Director to go and tell the new secretary the
   account existed.

   NOW: Dinesh — "invitation is needed to be sent to that person so that
   person can get email." He is right, and the old version's cost is obvious
   once it is written down: it made a system event into a human errand. Betty
   adds Rhonda on Friday, forgets to mention it, and Rhonda arrives on Monday
   to a product she cannot open and no reason to think she has an account at
   all. Every other account anybody has ever been given announced itself.

   ── ⚠️ A LINK, NOT A PASSWORD ───────────────────────────────────────────
   🔑 The one place this does NOT follow the request literally. "Email with
   credential" would mean a password sitting in a mailbox, in plain text,
   forever — forwardable, searchable, and still valid months later. It is the
   single most common way a small organisation's accounts leak, and it is
   avoidable here at no cost.

   The invitation carries a one-time link instead, and the screen that
   receives it ALREADY EXISTS: #3 Reset Password takes a `?token=` and is
   built around "choose a new password", with an expired-link state written
   for it. So the flow is #54 → email → `#/reset-password?token=…` → sign in,
   and nothing new had to be designed to get there — which is also why
   removing #4 Set Password back in September cost us nothing to undo.

   What the person doing the adding needs from this dialog is one line saying
   that will happen. Not the mechanism, not the reasoning — those are here.

   ── WHAT THIS DOES NOT DO ───────────────────────────────────────────────
   It does not save. `CohortFormPage` set that precedent and stated it
   plainly: "no persistence layer yet — the flow, the derivation and the
   validation are the deliverable at this stage."

   It does not deactivate either — that is #56, reached from the list, for the
   same reason #49 keeps its bin out of #50: a destructive control at the foot
   of an edit form is the one somebody reaches on the way to Cancel.
   ========================================================================= */

const LATENCY_MS = 420;

const BLANK = { name: "", email: "", role: ROLES[2].value };

export default function UserFormDialog({ open, userId, onClose }) {
  const profile = useProfile();
  const editing = !!userId;
  const row = editing ? userById(userId, profile) : null;

  const [form, setForm] = useState(BLANK);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const timer = useRef(null);

  /* Seeded when the dialog OPENS, not on every render, or typing would be
     overwritten by the record it was seeded from. */
  useEffect(() => {
    if (!open) return;
    setForm(
      row ? { name: row.name, email: row.email, role: row.role } : BLANK,
    );
    setTouched(false);
    setSaving(false);
  }, [open, userId]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const name = form.name.trim();
  const email = form.email.trim();

  const error = !name
    ? "A person needs a name — it is what every other screen will call them."
    : !email
      ? "An email address is how they sign in."
      : !EMAIL_SHAPE.test(email)
        ? "That does not look like an email address."
        : emailTaken(email, userId, profile)
          ? "Somebody already signs in with this address. Two accounts on one mailbox means the second person cannot get in."
          : null;

  function handleSubmit(event) {
    event?.preventDefault();
    setTouched(true);
    if (error) return;

    setSaving(true);
    timer.current = setTimeout(() => {
      setSaving(false);
      onClose();
    }, LATENCY_MS);
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editing ? `Edit ${row?.name ?? "person"}` : "Add a person"}
      showClose={false}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="create" icon={null} onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="action"
            icon={null}
            loading={saving}
            loadingLabel={editing ? "Saving…" : "Adding…"}
            onClick={handleSubmit}
          >
            {editing ? "Save changes" : "Add person"}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {touched && error && (
          <Alert tone="danger" title="That cannot be saved yet">
            {error}
          </Alert>
        )}

        <Field label="Full name" htmlFor="user-name" required>
          <input
            id="user-name"
            type="text"
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="Rhonda Bassett"
            className={fieldClass({
              filled: name !== "",
              invalid: touched && !name,
            })}
          />
        </Field>

        <Field
          label="Email address"
          htmlFor="user-email"
          required
          /* The one hint on this form that says something the label cannot:
             this address is not a contact detail, it is the credential. */
          hint={editing ? "This is what they sign in with." : undefined}
        >
          <input
            id="user-email"
            type="email"
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            placeholder="r.bassett@example.edu"
            className={fieldClass({
              filled: email !== "",
              invalid: touched && !!error && !!name,
            })}
          />
        </Field>

        {/* ── THE ROLE ─────────────────────────────────────────────────────
            🗑️ A boxed three-line paragraph stood under this until
            2026-09-15 — Dinesh: "keep only small info text for admin."

            🔑 The FACT stays, because it is the one thing on this form that
            can be believed wrongly: a role grants nothing. What goes is the
            explaining. Nine words in the hint slot say it, and the hint slot
            is where a reader looks for what a field means — the paragraph was
            arguing a case nobody had disputed. #53 carries the longer version
            once, under its own title. */}
        <Field
          label="Role"
          htmlFor="user-role"
          hint="A job title, not a permission — all staff reach every screen."
        >
          <Select
            id="user-role"
            value={form.role}
            onChange={set("role")}
            /* `area` alone — "Oversight", "Daily data entry". The duties
               line belongs on #53's cards, where there is room to read it;
               in a dropdown row it would wrap and push the next option off
               the fold. `users.js` splits the two for exactly this. */
            options={ROLES.map((r) => ({
              value: r.value,
              label: r.label,
              hint: r.area,
            }))}
            showHint
          />
        </Field>

        {/* ── HOW THEY GET IN ──────────────────────────────────────────────
            Only when ADDING. On an edit it would be noise; on an add it is
            what the person doing the adding needs to know will happen. */}
        {!editing && (
          <p className="text-data text-ink-muted">
            An invitation goes to this address, with a link to set their own
            password.
          </p>
        )}

        {/* Submits on Enter without a second visible button beside the
            footer's. */}
        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
          {editing ? "Save changes" : "Add person"}
        </button>
      </form>
    </Dialog>
  );
}

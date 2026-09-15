import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import { nameTaken, siteRowById } from "./sites";

/* ============================================================================
   SCREEN #50 — ADD / EDIT SITE
   ----------------------------------------------------------------------------
   Three fields, and all three are the Board of Nursing's words rather than
   ours. Their annual report instructions, under INFORMATION ABOUT
   INSTITUTIONAL SITES:

     EACH Institutional Site Name
     EACH Institutional Site Address
     The Nursing Program Administrator (or site Coordinator) at EACH
       Institutional Site location
     Total number of nursing students for EACH Institutional Site location

   The fourth is on the form too, and it is the reason this dialog is worth
   more than a three-field modal: it is SHOWN, not asked. A person filling in
   an administrator's name can see the figure that will be filed beside it,
   which is the only place those two facts ever appear together before they
   appear together on a submission.

   ── A DIALOG, AND IT PASSES THE TEST THIS TIME ──────────────────────────
   `Dialog.jsx` carries the rule the codebase settled on after deleting
   `Modal.jsx` and then `Drawer.jsx`: a modal earns its interruption when the
   thing inside is short and consequential, and work that is long becomes a
   page. #46 became a page on exactly that argument three screens ago.

   This is the other side of it. Three fields, no derivation to watch, no
   impact reaching another screen, nothing that scrolls. #45 and #48 are
   dialogs for the same reason, and Setup's three forms being one shape is
   worth something on its own — a Director who has added a course knows what
   adding a site will feel like.

   ── ⚠️ NO STRUCTURED ADDRESS ────────────────────────────────────────────
   🔑 The decision worth recording, because street / city / state / ZIP is the
   obvious build and it is wrong here.

   ABN asks for "EACH Institutional Site Address" and files it as text. Four
   inputs would be us inventing a schema the client has not asked for, on data
   we have never seen — and the first Alabama address that does not fit it
   (a campus with a building name, a PO box for mail) becomes a field somebody
   crams a second line into. One field, typed the way it is posted, with the
   line breaks preserved on #49.

   If a report ever needs the parts separately, splitting a stored string is a
   smaller problem than un-splitting four fields people have filled in badly.

   ── DELETING IS #49's, NOT THIS FORM'S ──────────────────────────────────
   The bin sits in the list's action column rather than at the foot of this
   dialog, and that is deliberate: deletion is a decision about a ROW AMONG
   OTHERS — whether the college still teaches at this campus — while this
   form is about the contents of one record. A destructive control at the
   bottom of an edit form is also the one somebody reaches on the way to
   Cancel.

   ⚠️ And #49 usually refuses it. Removing Martin would leave 98 students
   attached to a campus that no longer exists, and four cohorts in progress
   naming one, so the dialog there says what would have to happen first. Same
   shape as #48's note about a course used in three semesters.

   ── WHAT THIS DOES NOT DO ───────────────────────────────────────────────
   It does not save. `CohortFormPage` set that precedent and stated it
   plainly: "no persistence layer yet — the flow, the derivation and the
   validation are the deliverable at this stage."
   ========================================================================= */

const LATENCY_MS = 420;

const BLANK = { name: "", address: "", administrator: "" };

/* What a read-only control looks like. Sunk ground and a softer border, so it
   reads as a RECORD rather than as a field somebody forgot to enable — and no
   focus ring change, because it is still focusable and still copyable. */
const READ_ONLY = "cursor-default bg-surface-sunk text-ink-2 hover:border-line-soft focus:border-line focus:shadow-none";

/* ── 🆕 ONE COMPONENT, TWO MODES — 2026-09-15 ────────────────────────────
   #49's action column added an eye beside the pencil, and the read-only view
   it opens is this form with its controls disabled rather than a second
   component drawing the same four facts.

   🔑 Not laziness — it is the same argument `SemesterTable` settles for #44
   and #46. A separate "view site" panel would be these fields transcribed,
   and the two would drift: a field added here for next year's ABN form would
   silently not appear over there, on the screen people READ. Disabled inputs
   cannot fall out of step with the inputs they are.

   ⚠️ And the view offers a way INTO the form, because the commonest reason to
   look at a record is to notice something is wrong with it. */
export default function SiteFormDialog({
  open,
  mode = "edit",
  siteId,
  onClose,
  onEdit,
}) {
  const viewing = mode === "view";
  const editing = !!siteId;
  const row = editing ? siteRowById(siteId) : null;

  const [form, setForm] = useState(BLANK);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const timer = useRef(null);

  /* Seeded when the dialog OPENS, not on every render, or typing in a field
     would be overwritten by the record it was seeded from. `open` in the
     dependency list rather than `row` for the same reason: `siteRowById`
     returns a fresh object each call, so `row` changes identity constantly. */
  useEffect(() => {
    if (!open) return;
    setForm(row ? { name: row.name, address: row.address, administrator: row.administrator } : BLANK);
    setTouched(false);
    setSaving(false);
  }, [open, siteId]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const name = form.name.trim();
  const duplicate = nameTaken(form.name, siteId);
  const error = !name
    ? "A site needs a name — it is the first thing the Board asks for."
    : duplicate
      ? "Another site already has this name. Two sites filed under one name are submitted as one."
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
    /* ── 🗑️ NO GLYPH AND NO SUBTITLE — 2026-09-15, Dinesh ────────────────
       "Lots of subtext info below." Both went, and both were wrong before
       they were long:

         the glyph  `Dialog` says in its own props what the badge is for —
                    "not every dialog is an outcome, but when it IS one, the
                    badge says which kind before the words are read". This is
                    a form. A tick over a form you have not submitted yet is
                    a 48px circle announcing nothing, and it cost 64px of the
                    height that was getting cut off.

         the subtitle  "Everything the Board of Nursing asks about an
                    institutional site" — a sentence about the SCREEN, above
                    a screen you are already looking at. "Edit Martin" is the
                    whole of what a reader needs from a dialog header. */
    <Dialog
      open={open}
      onClose={onClose}
      title={
        viewing
          ? (row?.name ?? "Site")
          : editing
            ? `Edit ${row?.name ?? "site"}`
            : "New site"
      }
      showClose={false}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="create" icon={null} onClick={onClose}>
            {viewing ? "Close" : "Cancel"}
          </Button>
          {viewing ? (
            /* The way in. See the note on the component — somebody reading a
               record is usually reading it because they suspect something in
               it is wrong. */
            <Button variant="action" icon={null} onClick={onEdit}>
              Edit site
            </Button>
          ) : (
            <Button
              variant="action"
              icon={null}
              loading={saving}
              loadingLabel={editing ? "Saving…" : "Adding…"}
              onClick={handleSubmit}
            >
              {editing ? "Save site" : "Add site"}
            </Button>
          )}
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {!viewing && touched && error && (
          <Alert tone="danger" title="That cannot be saved yet">
            {error}
          </Alert>
        )}

        {/* ── 🗑️ THE THREE HINTS ARE GONE — 2026-09-15, Dinesh ───────────
            A line of guidance under every field, and together they were most
            of the height that was overflowing.

            🔑 Each one restated its own label. "Site name — what the college
            calls this campus." "Full address — as it should be posted." A
            hint earns its line when it says something the label cannot, the
            way #48's description field does ("the Alabama Board of Nursing
            asks for this on every course") — it does not earn one by saying
            the label again in a longer sentence.

            The ONE fact worth keeping was that the Board accepts a Site
            Coordinator where a campus has no Administrator, and that moved
            into the label below, where it is read by everybody rather than
            by whoever looks down. */}
        <Field label="Site name" htmlFor="site-name" required={!viewing}>
          <input
            id="site-name"
            type="text"
            /* ⚠️ `readOnly`, NOT `disabled`. A disabled input is skipped by
               the keyboard and read as unavailable; this one is available and
               simply cannot be changed — a person viewing a record still has
               to be able to tab through it, select the address and copy it. */
            readOnly={viewing}
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="Martin"
            className={[
              fieldClass({
                filled: name !== "",
                invalid: !viewing && touched && !!error,
              }),
              viewing ? READ_ONLY : "",
            ].join(" ")}
          />
        </Field>

        <Field label="Full address" htmlFor="site-address">
          <textarea
            id="site-address"
            rows={3}
            readOnly={viewing}
            value={form.address}
            onChange={(e) => set("address")(e.target.value)}
            placeholder={"Street\nCity, AL  ZIP"}
            className={[
              fieldClass({ filled: form.address.trim() !== "" }),
              /* `fieldClass` fixes a 44px height for controls filled in on one
                 line. An address is the one field here that must grow, so the
                 height is unset rather than a second class being invented —
                 the same treatment #48 gives a course description. */
              "h-auto min-h-[84px] resize-y py-2.5 leading-relaxed",
              viewing ? READ_ONLY : "",
            ].join(" ")}
          />
        </Field>

        {/* The label carries both titles because the Board does: "The Nursing
            Program Administrator (or site Coordinator) at EACH Institutional
            Site location". One label instead of a label and a hint. */}
        <Field
          label="Nursing Program Administrator or Site Coordinator"
          htmlFor="site-administrator"
        >
          <input
            id="site-administrator"
            type="text"
            readOnly={viewing}
            value={form.administrator}
            onChange={(e) => set("administrator")(e.target.value)}
            placeholder="Full name"
            className={[
              fieldClass({ filled: form.administrator.trim() !== "" }),
              viewing ? READ_ONLY : "",
            ].join(" ")}
          />
        </Field>

        {/* ── THE FOURTH FIELD, SHOWN RATHER THAN ASKED ────────────────────
            🔑 The part of this form that is a design decision rather than a
            layout. ABN asks for a student count per site, and there is no
            input for it, because a typed headcount is right on the day it was
            typed and wrong every day after — which is the exact problem the
            college is replacing a workbook to escape.

            So it is stated, with where it comes from, in the one place a
            person would otherwise go looking for the missing field. */}
        {/* ⚠️ ONE LINE NOW, not three. It still has to say that the figure is
            COUNTED rather than typed — that is the whole reason there is no
            fourth input, and without it the form reads as though it forgot to
            ask — but "counted from the cohorts in progress here" says it. The
            sentence it replaced went on to explain what could not disagree
            with what, which is an argument for the build notes. */}
        {editing && row && (
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-field border border-line bg-surface-sunk px-3.5 py-3">
            <p className="text-label text-ink-2">
              Nursing students{" "}
              <span className="text-ink-muted">
                · counted from {row.cohorts} cohort
                {row.cohorts === 1 ? "" : "s"} here
              </span>
            </p>
            <p className="font-mono text-h3 tabular-nums text-ink">
              {row.students}
            </p>
          </div>
        )}

        {/* 🗑️ "Saved like this, the annual report would still be missing the
            address and administrator for this site." Removed 2026-09-15.

            It was telling a person filling in a form that the form was not
            filled in yet — visible from the two empty fields directly above
            it. The place that fact is worth stating is #49, where a site is
            one row among others and its blanks are easy to walk past; here it
            was a paragraph restating the screen. */}

        {/* Submits on Enter without a second visible button beside the
            footer's. */}
        {!viewing && (
          <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
            {editing ? "Save site" : "Add site"}
          </button>
        )}
      </form>
    </Dialog>
  );
}

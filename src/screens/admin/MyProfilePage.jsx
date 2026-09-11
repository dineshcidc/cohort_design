import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Field, { fieldClass } from "../../components/ui/Field";
import ChangePasswordDialog from "./ChangePasswordDialog";
import { CheckCircleIcon, KeyIcon } from "../../components/icons";
import { useProfile, updateProfile } from "../../config/profile";

/* ============================================================================
   SCREEN #57 — MY PROFILE
   ----------------------------------------------------------------------------
   The page list gives this screen two lines — "Own details · Change password".

   🔴 FOUR VERSIONS IN ONE DAY, 2026-09-11. Recorded because the three
   rejections were each a different failure and the middle one was mine
   ignoring this app's own written rule.

     v1  Two stacked cards in a 720px column, each with its own Save.
         Dinesh: the cards said the two were peers when they are not the
         same errand, and 720px in a 1440 window read as unlaid-out.
     v2  ONE full-width card with everything inside it, divided by
         hairlines: a tinted band, a field region, a role box, a password
         row, a footer. Dinesh: "very worst layout and wireframe feel."
         He was right, and the diagnosis is in `AppShell`'s own note:

           "The single white content sheet was removed. It wrapped every
            page in one card, so every screen became a BOX OF BOXES with no
            room left to say which part mattered."

         v2 rebuilt exactly that at page scale — five grey-and-white
         rectangles of identical weight, each with its own paragraph of
         explanation. A wireframe is a drawing where nothing is more
         important than anything else, and that is what it was.
     v3  Three separate panels: details and password left, identity aside
         right. Read as designed, but Dinesh: "lots of border border
         border… keep no gap, join, less border type design" — three outer
         borders and 24px of ground between two short sections.

   ── WHAT v4 IS ─────────────────────────────────────────────────────────

       ┌─ 360px, sticky ──┐  ┌─ minmax(0,1fr) ─────────────┐
       │  ░ gradient ░    │  │  Your details               │
       │     104px        │  │  Name           Email       │
       │   name · role    │  │  Role  (chip)               │
       │   photo actions  │  │  ·························  │
       │  ─────────────   │  │  Password       [ Change ]  │
       │   Save / Discard │  └─────────────────────────────┘
       └──────────────────┘

   TWO borders on the page, not five. The right column is one card with a
   single rule in it; the identity card keeps one rule, above the commit.

   ── IDENTITY FIRST, AND IT PREVIEWS THE DRAFT ───────────────────────────
   Left, which is the opposite of #11 and #17. Those asides preview a record
   you are assembling, so they follow it. This one is not a preview of the
   work — it is the SUBJECT of the page, and on a profile the subject reads
   first.

   It still previews: type a new name on the right and the card changes with
   it. And it carries the commit, because the photo, the name and the email
   are one transaction — putting the photo controls above Save says so.

   ── WHAT IS NOT EDITABLE, AND WHY ───────────────────────────────────────
   Role is shown and cannot be changed here. Dinesh's question — "we never
   collect a role anywhere, so where does it come from?" — has an honest
   answer: from three screens that do not exist yet. #66 First-run seeds the
   FIRST account, because nobody invited that person; #54 Invite assigns one
   to everybody after that; #55 edits it. `session.js` stands in until then.

   Q9a also settled that role carries no access — all four staff have the
   same — so it is a job title, and the line under it says so. Someone
   reading "Director" beside no explanation would reasonably assume it
   granted something.

   ── NO BREADCRUMBS ──────────────────────────────────────────────────────
   Breadcrumbs describe the path you came down, and you did not come down
   one: this is reached from the account menu, from anywhere in the app. The
   honest parent is Administration, whose page does not exist — so the trail
   would be a link to a blank placeholder.

   ── DEMO ────────────────────────────────────────────────────────────────
     #/admin/profile                    the page
     #/admin/profile?section=password   same page, the dialog already open
   ========================================================================= */

/* ⚠️ 1 MB, and the number is not arbitrary. The picture is held as a data URL
   in `sessionStorage` (see `config/profile.js`), base64 inflates a file by
   about a third, and the origin's quota is around 5 MB. A 4 MB phone photo
   would encode to ~5.4 MB, fail the write, and survive only until the next
   refresh — a change that appears to work and then quietly undoes itself.

   The message names the actual size, because "too large" without a number is
   a dead end. Real uploads go to a server and this limit goes with them. */
const MAX_PHOTO_BYTES = 1024 * 1024;

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function MyProfilePage({ section }) {
  const profile = useProfile();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl);
  const [photoError, setPhotoError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  /* Opened by the button, and by `?section=password` — where the account
     menu's own Change password line lands, so that line reaches the dialog
     in one step instead of dropping someone on a page to find it. */
  const [passwordOpen, setPasswordOpen] = useState(section === "password");
  const [passwordChanged, setPasswordChanged] = useState(false);

  const fileRef = useRef(null);
  const nameRef = useRef(null);

  const dirty =
    name !== profile.name ||
    email !== profile.email ||
    photoUrl !== profile.photoUrl;

  const nameError = !name.trim() ? "Your name cannot be empty." : null;
  const emailError = !email.trim()
    ? "You need an email address to sign in."
    : !EMAIL_SHAPE.test(email.trim())
      ? "That does not look like an email address."
      : null;
  const invalid = nameError ?? emailError;

  /* The confirmation clears the moment you start editing again. A "Saved"
     line beside a form you have since changed is a lie told quietly. */
  useEffect(() => {
    if (dirty) setSaved(false);
  }, [dirty]);

  function pickPhoto(event) {
    const file = event.target.files?.[0];
    /* Reset unconditionally, so choosing the SAME file twice still fires
       `change`. Without it, remove-then-reselect does nothing and looks
       broken. */
    event.target.value = "";
    if (!file) return;

    setPhotoError(null);

    if (!file.type.startsWith("image/")) {
      setPhotoError("That file is not an image.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError(
        `That image is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is 1 MB.`,
      );
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => setPhotoError("That file could not be read.");
    reader.onload = () => setPhotoUrl(String(reader.result));
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (invalid) {
      nameRef.current?.focus();
      return;
    }

    const clean = { name: name.trim(), email: email.trim(), photoUrl };
    updateProfile(clean);

    /* The fields take the TRIMMED values back. Without this a trailing space
       typed into a name leaves the form permanently "dirty" against a store
       that has already trimmed it — Save stays enabled and the confirmation
       clears itself the instant it appears. */
    setName(clean.name);
    setEmail(clean.email);
    setSubmitted(false);
    setSaved(true);
  }

  function discard() {
    setName(profile.name);
    setEmail(profile.email);
    setPhotoUrl(profile.photoUrl);
    setPhotoError(null);
    setSubmitted(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-shell">
        {/* Title on open ground, no surface of its own — the resolution #7's
            page header took six passes to reach. Above a blue rail and a
            white header, a card here is one surface too many. */}
        <div>
          <h1 className="text-h1 font-bold text-ink">My profile</h1>
          <p className="mt-1 text-label text-ink-muted">
            Your own account. Nothing here touches a student record.
          </p>
        </div>

        {/* ⚠️ IDENTITY FIRST, RECORD SECOND — reversed 2026-09-11 on Dinesh's
            call, and it is the opposite of #11 and #17 where the aside sits
            right. Those asides PREVIEW a record you are assembling, so they
            follow it. This one is not a preview of the work; it is the
            subject of the page, and on a profile the subject reads first. */}
        <div className="grid grid-cols-1 gap-shell xl:grid-cols-[360px_minmax(0,1fr)]">
          {/* ── WHO YOU ARE ─────────────────────────────────────────────── */}
          <div className="min-w-0">
            <div className="xl:sticky xl:top-shell">
              <section className="overflow-hidden rounded-lg border border-line bg-surface">
                {/* `identity-surface` — an azure bloom over a wash that ends
                    on the card's own white. No hairline under it on purpose:
                    the gradient arrives at the body's colour, so the seam
                    closes itself. The recipe is in `index.css`, beside the
                    two it is modelled on. */}
                <div className="identity-surface flex flex-col items-center px-6 pb-6 pt-8">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt=""
                      width={104}
                      height={104}
                      referrerPolicy="no-referrer"
                      style={{ width: 104, height: 104 }}
                      className="rounded-full object-cover shadow-overlay ring-4 ring-surface"
                    />
                  ) : (
                    <Avatar
                      size={104}
                      className="rounded-full shadow-overlay ring-4 ring-surface"
                    />
                  )}

                  {/* The DRAFT, not the saved record — type in the field on
                      the right and this changes with it. The fallback keeps
                      the card from collapsing mid-keystroke. */}
                  <p className="mt-4 max-w-full truncate text-h2 font-semibold text-ink">
                    {name.trim() || "Unnamed"}
                  </p>

                  <span className="mt-2 inline-flex max-w-full items-center truncate rounded-full bg-surface px-3 py-1 text-sm font-medium text-action ring-1 ring-action-edge ring-inset">
                    {profile.role || "—"}
                  </span>

                  <p className="mt-2.5 max-w-full truncate text-data text-ink-muted">
                    {email.trim() || "No email"}
                  </p>
                </div>

                {/* No rule above these either — the gradient has already
                    faded to white, so a line here would separate two
                    identical surfaces. */}
                <div className="flex flex-col items-center gap-2.5 px-5 pb-5">
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="outline"
                      icon={null}
                      onClick={() => fileRef.current?.click()}
                    >
                      {photoUrl ? "Replace photo" : "Upload a photo"}
                    </Button>
                    {photoUrl && (
                      <Button
                        variant="quiet"
                        icon={null}
                        onClick={() => {
                          setPhotoUrl(null);
                          setPhotoError(null);
                        }}
                      >
                        Remove
                      </Button>
                    )}
                  </div>

                  <p
                    className={[
                      "text-center text-data",
                      photoError ? "text-danger-600" : "text-ink-muted",
                    ].join(" ")}
                  >
                    {photoError ?? "Square images look best. Up to 1 MB."}
                  </p>

                  {/* Hidden and driven by the button above: a raw file input
                      is the one control no design system can style and every
                      browser draws differently. */}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={pickPhoto}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                </div>

                {/* The ONE hairline this card keeps. A commit has to sit on
                    its own ground, or it reads as part of the thing above. */}
                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-surface-sunk px-5 py-3.5">
                  {saved && (
                    <p
                      role="status"
                      className="mr-auto flex items-center gap-1.5 text-sm text-ink-2"
                    >
                      {/* ⚠️ Azure, not green — the rule #7's empty state set.
                          The status palette's green means "opted out
                          permanently", so borrowing it for "all clear" puts
                          a student's state on a screen-level message. */}
                      <span className="text-action" aria-hidden="true">
                        <CheckCircleIcon size={16} />
                      </span>
                      Saved
                    </p>
                  )}

                  {dirty && (
                    <Button variant="quiet" icon={null} onClick={discard}>
                      Discard
                    </Button>
                  )}

                  <Button
                    type="submit"
                    variant="action"
                    icon={null}
                    disabled={!dirty}
                  >
                    Save changes
                  </Button>
                </div>
              </section>
            </div>
          </div>

          {/* ── THE RECORD ──────────────────────────────────────────────────
              🔴 ONE CARD, NOT TWO — joined 2026-09-11: "lots of border border
              border… less border type design".

              Details and Password were two panels with 24px of ground between
              them: two outer borders, two headers and two hairlines, for two
              short sections. Joined, the whole right column is ONE border
              with a single rule inside it.

              Nothing was merged that does not belong together — both of these
              are your account — and Password stays a ROW rather than becoming
              a second section, because everything about changing one happens
              in the dialog it opens. */}
          <div className="min-w-0">
            <section className="overflow-hidden rounded-lg border border-line bg-surface">
              <header className="flex h-14 shrink-0 items-center border-b border-line-soft px-6">
                <h2 className="text-h3 text-ink">Your details</h2>
              </header>

              <div className="px-6 py-6">
                {submitted && invalid && (
                  <Alert tone="danger" title="Not saved" className="mb-5">
                    {invalid}
                  </Alert>
                )}

                {/* `Field` + `fieldClass`, not `TextField`. That is the split
                    the app already keeps: TextField is the PASSWORD control
                    (Login, Forgot, Reset, and this page's dialog) because it
                    carries the reveal toggle; `fieldClass` is every record
                    form — #11, #13, #17, #18 and the Select trigger. Its
                    filled state takes the light ground, which is why an
                    answered form reads as a column of filled controls rather
                    than a column of empty outlines. */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    htmlFor="profile-name"
                    required
                    error={submitted && nameError ? nameError : undefined}
                  >
                    <input
                      ref={nameRef}
                      id="profile-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={fieldClass({
                        filled: !!name.trim(),
                        invalid: Boolean(submitted && nameError),
                      })}
                    />
                  </Field>

                  <Field
                    label="Email"
                    htmlFor="profile-email"
                    required
                    error={submitted && emailError ? emailError : undefined}
                  >
                    <input
                      id="profile-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={fieldClass({
                        filled: !!email.trim(),
                        invalid: Boolean(submitted && emailError),
                      })}
                    />
                  </Field>
                </div>

                {/* Role: spacing, not a box. A bordered rectangle inside a
                    bordered card is what made the second version read as a
                    wireframe. */}
                <div className="mt-6">
                  <p className="text-label text-ink-2">Role</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="inline-flex items-center rounded-full bg-action-wash px-3 py-1 text-sm font-medium text-action ring-1 ring-action-edge ring-inset">
                      {profile.role || "—"}
                    </span>
                    <span className="text-data text-ink-muted">
                      Assigned in Users &amp; Access. A job title, not a
                      permission — all four staff have the same access.
                    </span>
                  </div>
                </div>
              </div>

              {/* ── PASSWORD — a row inside the same card ──────────────── */}
              <div className="flex flex-wrap items-center gap-4 border-t border-line-soft px-6 py-5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-action-wash text-action"
                >
                  <KeyIcon size={18} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">Password</p>
                  <p className="mt-0.5 text-data text-ink-muted">
                    {passwordChanged
                      ? "Changed a moment ago."
                      : "You will need your current password to set a new one."}
                  </p>
                </div>

                <Button
                  variant="outline"
                  icon={null}
                  onClick={() => setPasswordOpen(true)}
                >
                  Change password
                </Button>
              </div>
            </section>
          </div>
        </div>
      </form>

      <ChangePasswordDialog
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
        onChanged={() => setPasswordChanged(true)}
      />
    </>
  );
}

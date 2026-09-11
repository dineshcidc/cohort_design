import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import TextField from "../../components/ui/TextField";
import RevealButton from "../../components/ui/RevealButton";
import Requirements, {
  BASE_RULES,
  DIFFERENT_RULE,
  evaluate,
} from "../../components/auth/passwordRules";
import { CheckCircleIcon, KeyIcon } from "../../components/icons";
import { institution } from "../../config/institution";

/* ============================================================================
   CHANGE PASSWORD — a dialog, from #57

   ── WHY THIS IS NOT ON THE PROFILE PAGE ─────────────────────────────────
   It was, for about an hour on 2026-09-11, as a second card under Your
   details. Dinesh's call took it out, and the reason is the one the first
   version got wrong: THEY ARE NOT THE SAME ERRAND.

   Editing your name and changing your password happen on different days for
   different reasons. Stacked as two cards they share a page, a scroll and a
   visual weight they have no relationship to justify — and the page then
   needs two Save buttons to keep them apart, which is a layout apologising
   for its own grouping. Split, each gets the shape it actually wants: the
   profile is a record you edit, and this is a short transaction you complete
   and leave.

   ── AND WHY A DIALOG IS ALLOWED TO HOLD IT ──────────────────────────────
   ⚠️ Worth reading against `Dialog.jsx`, which says it holds an OUTCOME
   rather than WORK, because every modal in this app that held work became a
   page. This is the first exception, and it does not reopen that argument.

   What made #11, #12, #13, #14 and #18 into pages was LENGTH: a decision
   whose beginning scrolled out of sight before its consequence arrived, with
   an impact preview carrying figures that reach ACEN. This has three fields
   and a four-line checklist. It fits in 448px with nothing hidden, it affects
   exactly one person, and it changes no student record — the dialog's own
   test, "short and consequential", is met on both halves.

   The rule stands as written. This is what it looks like when something
   actually passes it.

   ── TWO SCREENS, THEN ───────────────────────────────────────────────────
   Form, then outcome, in the same panel. The outcome is not a toast on the
   page behind: a password change is the one event in this product a person
   should be made to read a sentence about, and a message that fades after
   four seconds is the opposite of that.
   ========================================================================= */

const LATENCY_MS = 850;

/* The same switch Login carries, for the same reason and with the same
   warning. On, any current password is accepted so a reviewer reaches the
   success state without being told a secret first. Off, the demo account's
   password is the one Login documents.

   ⚠️ Must be false before anything is wired to a real endpoint. The
   wrong-password state is BUILT — only its trigger is gated. */
const DEMO_ALWAYS_SUCCEEDS = true;
const DEMO_PASSWORD = "cohort2026";

export default function ChangePasswordDialog({ open, onClose, onChanged }) {
  const [current, setCurrent] = useState("");
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [working, setWorking] = useState(false);
  const [wrongCurrent, setWrongCurrent] = useState(false);
  const [done, setDone] = useState(false);

  const currentRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  /* Every field is wiped when the dialog opens, not when it closes. Clearing
     on close would run while the panel is still fading out, so the last frame
     a person sees is their own form emptying itself — which reads as the work
     being thrown away rather than finished. */
  useEffect(() => {
    if (!open) return;
    setCurrent("");
    setPw("");
    setConfirm("");
    setRevealed(false);
    setCapsOn(false);
    setSubmitted(false);
    setWorking(false);
    setWrongCurrent(false);
    setDone(false);
  }, [open]);

  const rules = [...BASE_RULES, DIFFERENT_RULE];
  const { results, allMet } = evaluate(rules, { pw, confirm, current });
  const noCurrent = current.length === 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (working) return;

    setSubmitted(true);
    setWrongCurrent(false);

    if (noCurrent) {
      currentRef.current?.focus();
      return;
    }
    if (!allMet) return;

    setWorking(true);
    timerRef.current = setTimeout(() => {
      setWorking(false);

      if (!DEMO_ALWAYS_SUCCEEDS && current !== DEMO_PASSWORD) {
        setWrongCurrent(true);
        /* Focus returns to the field that was wrong, and ONLY that field is
           cleared. Wiping the new password too would punish a typo in one
           field by making them compose the other again. */
        setCurrent("");
        currentRef.current?.focus();
        return;
      }

      setDone(true);
      onChanged?.();
    }, LATENCY_MS);
  }

  /* ── the outcome ───────────────────────────────────────────────────── */
  if (done) {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        icon={CheckCircleIcon}
        title="Password changed"
        subtitle="Use the new one next time you sign in."
        showClose={false}
        footer={
          <Button variant="action" icon={null} onClick={onClose}>
            Done
          </Button>
        }
      >
        <Alert tone="info" title="Nothing was emailed to you" live={false}>
          A real system should send a message every time this succeeds. A
          password change you did not make is the first sign of a stolen
          account, and silence is what lets it go unnoticed. If this was not
          you, contact {institution.administrator.name} on{" "}
          {institution.administrator.phone}.
        </Alert>
      </Dialog>
    );
  }

  /* ── the form ──────────────────────────────────────────────────────── */
  return (
    <Dialog
      open={open}
      onClose={onClose}
      icon={KeyIcon}
      title="Change password"
      subtitle="You need your current one before you can set a new one."
      showClose={false}
      footer={
        <>
          <Button
            variant="create"
            icon={null}
            disabled={working}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="action"
            icon={null}
            loading={working}
            loadingLabel="Changing…"
            onClick={handleSubmit}
          >
            Change password
          </Button>
        </>
      }
    >
      {/* `onSubmit` so Enter works from any field — the footer buttons live
          outside this element, which is why the primary calls the same
          handler directly rather than being a submit button. */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {wrongCurrent && (
          <Alert tone="danger" title="That is not your current password">
            Nothing has changed. If you cannot remember it, sign out and use{" "}
            <span className="font-medium">Forgot password</span> — that route
            proves who you are by email instead.
          </Alert>
        )}

        {submitted && noCurrent && !working && (
          <Alert tone="danger" title="Current password required">
            Changing a password without proving you know the old one is how an
            unattended laptop becomes someone else&rsquo;s account.
          </Alert>
        )}

        <TextField
          ref={currentRef}
          id="current-password"
          label="Current password"
          type={revealed ? "text" : "password"}
          name="current-password"
          autoComplete="current-password"
          autoFocus
          value={current}
          disabled={working}
          onChange={(e) => {
            setCurrent(e.target.value);
            setWrongCurrent(false);
          }}
          error={
            wrongCurrent
              ? "Not your current password."
              : submitted && noCurrent
                ? "Required."
                : undefined
          }
        />

        <div className="border-t border-line-soft pt-4">
          <TextField
            id="profile-new-password"
            label="New password"
            type={revealed ? "text" : "password"}
            name="new-password"
            autoComplete="new-password"
            value={pw}
            disabled={working}
            hint={capsOn ? "Caps Lock is on." : undefined}
            onKeyUp={(e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false)}
            onChange={(e) => setPw(e.target.value)}
            /* One toggle for all three fields, on the first of the new pair —
               the rule #3 keeps. Independent toggles invite the state where
               one field is masked and one is not, which is the exact moment
               someone decides they disagree when they do not. */
            trailing={
              <RevealButton
                shown={revealed}
                onToggle={() => setRevealed((v) => !v)}
                controls="current-password profile-new-password profile-confirm-password"
              />
            }
          />
        </div>

        <TextField
          id="profile-confirm-password"
          label="Confirm new password"
          type={revealed ? "text" : "password"}
          name="confirm-password"
          autoComplete="new-password"
          value={confirm}
          disabled={working}
          onChange={(e) => setConfirm(e.target.value)}
          error={
            submitted && !results.match && confirm.length > 0
              ? "The two entries do not match."
              : undefined
          }
        />

        <div className="rounded-field bg-surface-sunk px-4 py-3.5">
          <Requirements rules={rules} results={results} />
        </div>

        {/* Submits the form on Enter without putting a second visible button
            beside the footer's. */}
        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
          Change password
        </button>
      </form>
    </Dialog>
  );
}

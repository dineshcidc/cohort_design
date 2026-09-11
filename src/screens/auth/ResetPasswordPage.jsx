import { useEffect, useRef, useState } from "react";
import AuthLayout from "./AuthLayout";
import BackToSignIn from "./BackToSignIn";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import RevealButton from "../../components/ui/RevealButton";
import TextField from "../../components/ui/TextField";
import Requirements, {
  BASE_RULES,
  evaluate,
} from "../../components/auth/passwordRules";
import { institution } from "../../config/institution";

/* ============================================================================
   SCREEN #3 — RESET PASSWORD
   ----------------------------------------------------------------------------
   Reached from the link in the email, so the screen's first job is to decide
   whether the link is still good. Three states:

     · valid link   — the form, with live requirements
     · expired or invalid link — a dead end with one way out
     · done         — password changed, sign in

   ⏳ PASSWORD POLICY IS UNSETTLED. Nothing in any client file states one.
   MIN_LENGTH is 6 — Dinesh's call for the prototype, so a reviewer is not
   fighting the form. Recorded plainly because it will need revisiting before
   this ships: 6 characters is inside brute-force range, and the earlier
   proposal was 12, length-first per NIST SP 800-63B with no composition rules
   (composition rules push people towards Password1! and a sticky note).

   Either way this belongs on the client question list — the college may
   already have an IT policy we must inherit. When it lands, only MIN_LENGTH
   and the rule list change — both now live in
   `components/auth/passwordRules.jsx` — and the checklist renders whatever
   is in them.

   WHY A CHECKLIST AND NOT A STRENGTH METER. A meter answers a question nobody
   asked ("how strong is this, on a scale?") and its verdict is unfalsifiable.
   A checklist answers the only question that matters — will this be accepted,
   and if not, what exactly is missing. Each item also carries its own icon, so
   met and unmet are never distinguished by colour alone.

   ── DEMO ─────────────────────────────────────────────────────────────────
     #/reset-password?token=demo   -> the form
     #/reset-password              -> invalid link (no token)
     #/reset-password?token=expired-> expired link
   ========================================================================= */

/* ⚠️ MIN_LENGTH, the guessable-password check and the three rules moved to
   `components/auth/passwordRules.jsx` on 2026-09-11, when #57 My Profile
   needed the same checklist. Behaviour here is unchanged — the rules, the
   wording, the icons and the reduce are the same ones, in one place instead
   of two. That file carries the policy note and the reason #57's list has a
   fourth rule this screen cannot have. */
const LATENCY_MS = 850;

export default function ResetPasswordPage({ token }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const passwordRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const linkState = !token ? "invalid" : token === "expired" ? "expired" : "valid";

  const { results, allMet } = evaluate(BASE_RULES, { pw: password, confirm });

  function handleSubmit(event) {
    event.preventDefault();
    if (submitting || !allMet) {
      setSubmitted(true);
      passwordRef.current?.focus();
      return;
    }
    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, LATENCY_MS);
  }

  /* ---- dead link ---- */
  if (linkState !== "valid") {
    const expired = linkState === "expired";
    return (
      <AuthLayout
        title={expired ? "This link has expired" : "This link isn't valid"}
        subtitle={
          expired
            ? "Reset links last 30 minutes. Nothing has changed on your account."
            : "The link may have been broken by your email client, or already used. Nothing has changed on your account."
        }
        footer={
          <div className="flex flex-col gap-3">
            <BackToSignIn />
            <p className="text-sm text-ink-muted">
              Still stuck? Contact {institution.administrator.name} on{" "}
              {institution.administrator.phone}.
            </p>
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          {/* Warn, not danger. The user did nothing wrong and retyping
              nothing will help — the same reasoning as a deactivated
              account on Login. */}
          <Alert tone="warn" title="Ask for a new link">
            {expired
              ? "Links are short-lived on purpose: a reset link sitting in an inbox for a week is a spare key to the account."
              : "If you clicked the newest email and still landed here, the link was probably wrapped or split across lines in transit."}
          </Alert>

          <Button onClick={() => (window.location.hash = "#/forgot-password")} fullWidth>
            Send a new reset link
          </Button>
        </div>
      </AuthLayout>
    );
  }

  /* ---- done ---- */
  if (done) {
    return (
      <AuthLayout
        title="Password updated"
        subtitle="You can sign in with your new password now."
        footer={<BackToSignIn label="Go to sign in" />}
      >
        <div className="flex flex-col gap-5">
          <Alert tone="info" title="The reset link is now dead">
            It stopped working the moment the password changed, so the copy in
            your inbox is harmless. If you did not make this change, contact{" "}
            {institution.administrator.name} straight away.
          </Alert>

          <Button onClick={() => (window.location.hash = "#/")} fullWidth>
            Sign in
          </Button>
        </div>
      </AuthLayout>
    );
  }

  /* ---- the form ---- */
  const mismatch = submitted && !results.match && confirm.length > 0;

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose something you don't use anywhere else. You won't need to remember the old one."
      footer={<BackToSignIn />}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* The button stays enabled and this announces the refusal, rather
            than a disabled button that gives no feedback when clicked and
            that some screen readers skip past entirely. */}
        {submitted && !allMet && (
          <Alert tone="danger" title="Not saved yet">
            One of the requirements below is still unmet.
          </Alert>
        )}

        <TextField
          ref={passwordRef}
          id="new-password"
          label="New password"
          type={revealed ? "text" : "password"}
          name="new-password"
          autoComplete="new-password"
          autoFocus
          value={password}
          disabled={submitting}
          hint={capsOn ? "Caps Lock is on." : undefined}
          /* One toggle for both fields. Two independent toggles invite the
             state where one is masked and one is not, which is the exact
             moment someone decides the fields disagree when they do not. */
          trailing={
            password || confirm ? (
              <RevealButton
                shown={revealed}
                onToggle={() => setRevealed((v) => !v)}
                controls="new-password confirm-password"
              />
            ) : null
          }
          onChange={(e) => setPassword(e.target.value)}
          onKeyUp={(e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false)}
          onBlur={() => setCapsOn(false)}
        />

        <TextField
          id="confirm-password"
          label="Confirm new password"
          type={revealed ? "text" : "password"}
          name="confirm-password"
          autoComplete="new-password"
          value={confirm}
          disabled={submitting}
          error={mismatch ? "These two don't match yet." : undefined}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {/* Live, not on submit. The requirements are the whole point of the
            screen, so they are visible from the first keystroke rather than
            appearing as errors after a failed attempt. */}
        <div className="rounded-field border border-line bg-surface-sunk p-3.5">
          <p className="mb-2 text-micro uppercase text-ink-muted">
            Requirements
          </p>
          <Requirements rules={BASE_RULES} results={results} />
        </div>

        <Button
          type="submit"
          fullWidth
          loading={submitting}
          loadingLabel="Saving…"
          className="mt-1"
        >
          Save new password
        </Button>
      </form>
    </AuthLayout>
  );
}

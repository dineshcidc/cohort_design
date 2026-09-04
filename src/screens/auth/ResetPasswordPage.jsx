import { useEffect, useRef, useState } from "react";
import AuthLayout from "./AuthLayout";
import BackToSignIn from "./BackToSignIn";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import RevealButton from "../../components/ui/RevealButton";
import TextField from "../../components/ui/TextField";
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
   and REQUIREMENTS below change; the checklist renders whatever is in it.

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

const MIN_LENGTH = 6;
const LATENCY_MS = 850;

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
function looksObvious(value) {
  const v = value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!v) return false;
  return OBVIOUS.some(
    (bad) => v === bad || (v.includes(bad) && bad.length * 2 >= v.length),
  );
}

const REQUIREMENTS = [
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

function Requirements({ results }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {REQUIREMENTS.map((r) => {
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

  const results = REQUIREMENTS.reduce((acc, r) => {
    acc[r.id] = r.test({ pw: password, confirm });
    return acc;
  }, {});
  const allMet = REQUIREMENTS.every((r) => results[r.id]);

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
          <Requirements results={results} />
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

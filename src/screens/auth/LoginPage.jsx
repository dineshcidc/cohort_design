import { useEffect, useRef, useState } from "react";
import AuthLayout from "./AuthLayout";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import RevealButton from "../../components/ui/RevealButton";
import TextField from "../../components/ui/TextField";
import { institution } from "../../config/institution";

/* ============================================================================
   SCREEN #1 — LOGIN
   ----------------------------------------------------------------------------
   Four internal staff. Two of them sign in here every working morning, and at
   the end of a semester they sign in to do hours of grade entry.

   Every state this screen can be in is reachable by using the form, not by a
   state picker bolted onto the page:

     · idle                  — as loaded
     · field validation      — submit empty, or an email with no @
     · submitting            — any valid submit
     · wrong credentials     — a bad password, warning as the lockout nears
     · account deactivated   — sign in as the deactivated account below
     · locked out            — five wrong passwords in a row

   The three failure states are deliberately not interchangeable:

     wrong credentials   -> danger. Your fault, fixable now, retry here.
     account deactivated -> warn.   Nothing you type will help. Contact a person.
     locked out          -> warn.   Nothing you type will help YET. Here is when.

   A deactivated account dressed in the same red "incorrect password" treatment
   is the specific mistake this screen exists to avoid — the user would retype
   their password ten times before suspecting anything else.

   On success the screen navigates to #/dashboard. It used to render a "there
   is nowhere to go yet" note instead, which was honest while the shell did not
   exist; #6 App Shell is now that somewhere.

   ── CURRENTLY IN DESIGN-REVIEW MODE ───────────────────────────────────────
   DEMO_ALWAYS_SUCCEEDS is on, so ANY submit signs in and none of the failure
   states above can be reached by using the form. They are still built; only
   their triggers are gated. With the switch off, the accounts are:

     betty@example.edu        / cohort2026   -> signs in
     deactivated@example.edu  / cohort2026   -> deactivated account
     anything else, or a wrong password      -> incorrect credentials
   ========================================================================= */

const ACCOUNTS = {
  "betty@example.edu": { password: "cohort2026", active: true },
  "deactivated@example.edu": { password: "cohort2026", active: false },
};

/* ⚠️ DESIGN-REVIEW SWITCH — Dinesh's call while #1 is being reviewed.
   While this is true, any submit signs in: no field validation, no wrong
   credentials, no lockout, no deactivated account.

   The states themselves are NOT deleted. Every one of them is still built
   below and still styled; only the paths that TRIGGER them are gated. That
   matters because the roadmap's definition of done requires a screen's states
   to be designed, and because the reasoning behind them (danger vs warn,
   focus returning to the password field, the pre-lockout warning) is the most
   considered part of this screen. Flip this to false and it all comes back.

   It must be false before anything is wired to a real endpoint. */
const DEMO_ALWAYS_SUCCEEDS = true;

const MAX_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 15 * 60;
const LATENCY_MS = 850;

/* Deliberately loose. Real validation is the server's job; this only catches
   the honest typo — a missing @ or a trailing comma — before a round trip. */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatCountdown(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return m + ":" + String(s).padStart(2, "0");
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [stayed, setStayed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [capsOn, setCapsOn] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [failure, setFailure] = useState(null); // credentials | deactivated | locked
  const [attempts, setAttempts] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [lockRemaining, setLockRemaining] = useState(0);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const timerRef = useRef(null);

  /* The lockout counts down for real. Telling someone "try again later"
     without saying when is what makes them keep hammering the form. */
  useEffect(() => {
    if (failure !== "locked") return undefined;
    const id = setInterval(() => {
      setLockRemaining((s) => {
        if (s <= 1) {
          clearInterval(id);
          setFailure(null);
          setAttempts(0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [failure]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const lockedOut = failure === "locked";
  const deactivated = failure === "deactivated";
  const frozen = lockedOut || deactivated;

  function validate() {
    const next = {};
    if (!email.trim()) next.email = "Enter your work email address.";
    else if (!EMAIL_SHAPE.test(email.trim()))
      next.email = "That does not look like an email address.";
    if (!password) next.password = "Enter your password.";
    return next;
  }

  function failWrongPassword() {
    const used = attempts + 1;
    setAttempts(used);
    if (used >= MAX_ATTEMPTS) {
      setLockRemaining(LOCKOUT_SECONDS);
      setFailure("locked");
      return;
    }
    setFailure("credentials");
    /* Send them straight back to the field they need to retype, with the old
       value selected so typing simply replaces it. */
    requestAnimationFrame(() => {
      passwordRef.current?.focus();
      passwordRef.current?.select();
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (frozen || submitting) return;

    setFailure(null);

    if (!DEMO_ALWAYS_SUCCEEDS) {
      const errors = validate();
      setFieldErrors(errors);
      if (errors.email) {
        emailRef.current?.focus();
        return;
      }
      if (errors.password) {
        passwordRef.current?.focus();
        return;
      }
    }

    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      if (DEMO_ALWAYS_SUCCEEDS) {
        /* `submitting` is deliberately left true. Clearing it would flash the
           idle form for one frame between the spinner and the dashboard. */
        window.location.hash = "#/dashboard";
        return;
      }

      setSubmitting(false);

      const account = ACCOUNTS[email.trim().toLowerCase()];

      if (!account || account.password !== password) {
        failWrongPassword();
        return;
      }

      /* Deactivation is only revealed once the password checks out, so the
         screen never confirms which accounts exist to someone guessing. */
      if (!account.active) {
        setFailure("deactivated");
        return;
      }

      window.location.hash = "#/dashboard";
    }, LATENCY_MS);
  }

  const attemptsLeft = MAX_ATTEMPTS - attempts;

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Staff access only — students don't have accounts."
      footer={
        <p className="text-sm text-ink-muted">
          Trouble signing in? Contact {institution.administrator.name} at{" "}
          <a
            href={"mailto:" + institution.administrator.email}
            className="rounded-xs text-action underline decoration-action-edge underline-offset-2 transition-colors duration-instant hover:text-action-hover hover:decoration-action"
          >
            {institution.administrator.email}
          </a>
          .
        </p>
      }
    >
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {failure === "credentials" && (
            <Alert tone="danger" title="Email or password is incorrect">
              {attemptsLeft <= 2 ? (
                <>
                  {attemptsLeft} {attemptsLeft === 1 ? "attempt" : "attempts"}{" "}
                  left before this account is locked for 15 minutes.
                </>
              ) : (
                <>Check for a stray space, and that Caps Lock is off.</>
              )}
            </Alert>
          )}

          {deactivated && (
            <Alert tone="warn" title="This account has been deactivated">
              Your password is not the problem. Someone with administrator
              access has to reactivate the account — contact{" "}
              {institution.administrator.name} on{" "}
              {institution.administrator.phone}.
            </Alert>
          )}

          {lockedOut && (
            <Alert tone="warn" title="Account locked for 15 minutes">
              Too many incorrect attempts. You can try again in{" "}
              <span className="font-mono text-data font-medium">
                {formatCountdown(lockRemaining)}
              </span>
              . If you need in sooner, {institution.administrator.name} can
              reset your password.
            </Alert>
          )}

          <TextField
            ref={emailRef}
            label="Work email"
            type="email"
            name="email"
            autoComplete="username"
            autoFocus
            spellCheck={false}
            autoCapitalize="off"
            placeholder="you@example.edu"
            value={email}
            disabled={frozen || submitting}
            error={fieldErrors.email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email)
                setFieldErrors((f) => ({ ...f, email: undefined }));
            }}
          />

          <TextField
            ref={passwordRef}
            label="Password"
            type={revealed ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            disabled={frozen || submitting}
            error={fieldErrors.password}
            /* Caps Lock is the commonest cause of a "my password stopped
               working" call. It costs one line to rule out. */
            hint={capsOn && !fieldErrors.password ? "Caps Lock is on." : undefined}
            labelExtra={
              <a
                href="#/forgot-password"
                className="rounded-xs text-label text-action transition-colors duration-instant hover:text-action-hover hover:underline"
              >
                Forgot password?
              </a>
            }
            trailing={
              password ? (
                <RevealButton
                  shown={revealed}
                  onToggle={() => setRevealed((v) => !v)}
                />
              ) : null
            }
            onChange={(e) => {
              setPassword(e.target.value);
              if (fieldErrors.password)
                setFieldErrors((f) => ({ ...f, password: undefined }));
            }}
            onKeyUp={(e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false)}
            onBlur={() => setCapsOn(false)}
          />

          <Checkbox
            label="Stay signed in on this computer"
            checked={stayed}
            disabled={frozen || submitting}
            onChange={(e) => setStayed(e.target.checked)}
          />

          <Button
            type="submit"
            fullWidth
            loading={submitting}
            loadingLabel="Signing in…"
            disabled={frozen}
            className="mt-1"
          >
            Sign in
          </Button>
        </form>
    </AuthLayout>
  );
}

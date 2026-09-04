import { useEffect, useRef, useState } from "react";
import AuthLayout from "./AuthLayout";
import BackToSignIn from "./BackToSignIn";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import TextField from "../../components/ui/TextField";

/* ============================================================================
   SCREEN #2 — FORGOT PASSWORD
   ----------------------------------------------------------------------------
   Two states: the request, and the confirmation. Both reuse the auth frame.

   THE ONE DECISION THAT MATTERS HERE — this screen must never reveal whether
   an email address has an account. Submit anything correctly formed and you
   get the same confirmation, worded so it is true either way: "If <address>
   belongs to an account, a link is on its way." No "no account found", ever.

   That is deliberately INCONSISTENT with Login, which does disclose that an
   account is deactivated — and the inconsistency is the point. Login discloses
   only AFTER the password has checked out, so the person already proved they
   own the account. This screen has no such proof: anyone can type any address.
   Enumeration is cheap here and impossible there.

   The cost is a real usability trap: someone who mistypes their address gets a
   confirmation and then waits for mail that will never arrive. So the
   confirmation shows the address back in full, and putting it right is one
   click away rather than a browser Back button.
   ========================================================================= */

const RESEND_SECONDS = 60;
const LATENCY_MS = 850;
const LINK_LIFETIME = "30 minutes";

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Buttons that read as links. Real <button>s, because these act on this page
   rather than navigating — the underline is what keeps that legible. */
const LINK =
  "rounded-xs text-action underline decoration-action-edge underline-offset-2 transition-colors duration-instant hover:text-action-hover hover:decoration-action";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [resendCount, setResendCount] = useState(0);

  const emailRef = useRef(null);
  const timerRef = useRef(null);

  /* A live countdown rather than a button that silently does nothing. Without
     it, someone who gets no mail in ten seconds hammers the button and
     generates five links, four of which are then dead on arrival. */
  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const id = setInterval(() => setResendIn((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [resendIn]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function send(isResend) {
    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setResendIn(RESEND_SECONDS);
      if (isResend) setResendCount((n) => n + 1);
    }, LATENCY_MS);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Enter your work email address.");
      emailRef.current?.focus();
      return;
    }
    if (!EMAIL_SHAPE.test(trimmed)) {
      setError("That does not look like an email address.");
      emailRef.current?.focus();
      return;
    }

    setError(null);
    send(false);
  }

  function startOver() {
    setSent(false);
    setResendIn(0);
    setResendCount(0);
    requestAnimationFrame(() => emailRef.current?.focus());
  }

  /* ---- confirmation ---- */
  if (sent) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={
          "If " +
          email.trim() +
          " belongs to an account, a link to set a new password is on its way."
        }
        footer={<BackToSignIn />}
      >
        <div className="flex flex-col gap-5">
          <Alert tone="info" title={"The link expires in " + LINK_LIFETIME}>
            Nothing changes until you use it. If the mail has not arrived in a
            few minutes, check the junk folder before asking for another.
          </Alert>

          {/* ⚠️ This button does not exist in production — the link arrives by
              email and is clicked there. It stands in for that click so the
              flow is walkable without a mail server, and it is the screen's
              primary action only because there is nothing else to do here.
              Delete it when the mailer is real. */}
          <Button
            onClick={() => {
              window.location.hash = "#/reset-password?token=demo";
            }}
            fullWidth
          >
            Open reset link
          </Button>

          {/* Resend is small text, not a second button. Two full-width buttons
              stacked make the screen look like it is asking you to choose, and
              resending is a fallback, not a choice. */}
          <div className="flex flex-col items-center gap-1.5 text-center">
            <p className="text-sm text-ink-muted">
              {submitting ? (
                "Sending another link…"
              ) : resendIn > 0 ? (
                <>
                  Didn&rsquo;t arrive? You can send another in{" "}
                  <span className="font-mono text-data tabular-nums">
                    {resendIn}s
                  </span>
                  .
                </>
              ) : (
                <>
                  Didn&rsquo;t arrive?{" "}
                  <button type="button" onClick={() => send(true)} className={LINK}>
                    Send another link
                  </button>
                </>
              )}
            </p>

            {resendCount > 0 && !submitting && (
              <p className="text-sm text-ink-muted">
                Only the newest link works — the earlier ones are dead.
              </p>
            )}

            <button
              type="button"
              onClick={startOver}
              className={LINK + " text-sm"}
            >
              Use a different email address
            </button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  /* ---- the request ---- */
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your work email and we'll send you a link to set a new one."
      footer={<BackToSignIn />}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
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
          disabled={submitting}
          error={error}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
        />

        <Button
          type="submit"
          fullWidth
          loading={submitting}
          loadingLabel="Sending…"
          className="mt-1"
        >
          Send reset link
        </Button>
      </form>
    </AuthLayout>
  );
}

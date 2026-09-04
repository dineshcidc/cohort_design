/* ----------------------------------------------------------------------------
   Alert

   The app's own voice — never a student's state. That is why it is built from
   the dark, saturated SYSTEM colours and never from the pale status fills.
   A banner must not be readable as "this student withdrew".

   Tone is a real distinction here, not decoration:
     danger  — you did something wrong and can fix it now  (wrong password)
     warn    — nothing you type will help                  (deactivated, locked)
     info    — neutral context

   Colour is never the only signal: each tone carries its own icon, and the
   title states the problem in words.
   -------------------------------------------------------------------------- */

const TONES = {
  danger: {
    box: "bg-danger-50 border-danger-500/25",
    icon: "text-danger-600",
    title: "text-danger-700",
    body: "text-danger-700/85",
  },
  warn: {
    box: "bg-warn-50 border-warn-500/25",
    icon: "text-warn-600",
    title: "text-warn-600",
    body: "text-warn-600/90",
  },
  info: {
    box: "bg-info-50 border-info-500/25",
    icon: "text-info-500",
    title: "text-info-500",
    body: "text-ink-2",
  },
};

function ToneIcon({ tone }) {
  const common = {
    viewBox: "0 0 20 20",
    fill: "none",
    className: "size-[18px] shrink-0",
    "aria-hidden": "true",
  };

  if (tone === "warn") {
    /* Padlock — "this account is closed to you", not "you mistyped". */
    return (
      <svg {...common}>
        <rect x="4" y="8.5" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 8.5V6.5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (tone === "info") {
    return (
      <svg {...common}>
        <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 9v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10" cy="6.6" r="1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6.2v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="13.6" r="1" fill="currentColor" />
    </svg>
  );
}

export default function Alert({
  tone = "danger",
  title,
  children,
  className = "",
  /* Errors that arrive after an action must be announced, not just drawn.
     Errors present on first render must not hijack a screen reader. */
  live = true,
}) {
  const t = TONES[tone] ?? TONES.danger;

  return (
    <div
      role={live ? "alert" : undefined}
      className={[
        "flex items-start gap-2.5 rounded-field border p-3.5",
        t.box,
        className,
      ].join(" ")}
    >
      <span className={`mt-px ${t.icon}`}>
        <ToneIcon tone={tone} />
      </span>
      <div className="min-w-0 flex-1">
        {title && <p className={`text-sm font-semibold ${t.title}`}>{title}</p>}
        {children && (
          <div className={`text-sm ${title ? "mt-0.5" : ""} ${t.body}`}>{children}</div>
        )}
      </div>
    </div>
  );
}

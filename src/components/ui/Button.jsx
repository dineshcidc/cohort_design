/* ----------------------------------------------------------------------------
   Button

   44px, 8px radius, matched to the fields above it. Only the PRIMARY variant
   exists so far, because Login is the only screen designed and it needs
   exactly one button. Variants get added when a screen asks for one — Day 2
   removed a component kit built ahead of the screens, and that is not a
   mistake worth repeating.
   -------------------------------------------------------------------------- */

function Spinner() {
  return (
    <svg className="size-4 animate-spin" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <path
        d="M14.5 8A6.5 6.5 0 0 0 8 1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Button({
  children,
  type = "button",
  loading = false,
  loadingLabel = "Working…",
  disabled = false,
  fullWidth = false,
  className = "",
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex h-11 items-center justify-center gap-2 rounded-field px-5",
        "text-body font-medium",
        "bg-action text-ink-invert shadow-action",
        "transition-[background-color,box-shadow,opacity] duration-quick ease-out-soft",
        "hover:bg-action-hover active:bg-action-press",
        "disabled:cursor-not-allowed",
        /* Loading keeps full colour — the work IS happening, the button is
           not unavailable. Genuine disable is what fades. */
        loading ? "opacity-100" : "disabled:opacity-45 disabled:shadow-none",
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {loading && <Spinner />}
      <span>{loading ? loadingLabel : children}</span>
    </button>
  );
}

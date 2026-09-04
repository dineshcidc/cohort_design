/* ----------------------------------------------------------------------------
   RevealButton — the show/hide control that sits inside a password field.

   Lived inside LoginPage until Reset Password needed it too. Moved here then,
   not before: Day 2 removed a component kit built ahead of the screens.

   A word, not an eye icon. The two eye states (open / struck-through) are
   genuinely ambiguous — half of users read the open eye as "it is currently
   visible" and half as "click to make it visible". "Show" and "Hide" say which
   is which, and at 12px they cost about the same width as the icon would.
   -------------------------------------------------------------------------- */

export default function RevealButton({ shown, onToggle, controls }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={shown}
      aria-controls={controls}
      aria-label={shown ? "Hide password" : "Show password"}
      className={[
        "flex h-8 items-center rounded-md px-2",
        "text-label text-ink-muted",
        "transition-colors duration-instant ease-out-soft",
        "hover:bg-surface-alt hover:text-ink-2",
      ].join(" ")}
    >
      {shown ? "Hide" : "Show"}
    </button>
  );
}

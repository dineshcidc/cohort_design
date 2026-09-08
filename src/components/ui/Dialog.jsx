import { useEffect, useId, useRef } from "react";

/* ----------------------------------------------------------------------------
   Dialog — a centred, modal panel

   `Modal.jsx` was deleted on 2026-09-07 when #11, #12 and #13 all became pages
   and it had no consumers left. This is not that file coming back: those were
   modals holding WORK, and the reason they became pages still stands. This
   holds an OUTCOME — short, read once, dismissed.

   ── WHEN A DIALOG IS RIGHT ──────────────────────────────────────────────
   The rule this codebase follows is that a modal earns its interruption when
   the thing inside is short and consequential. "This student now exists, here
   is their number" is exactly that: two lines, no scrolling, and the reader's
   next move is a choice between two paths rather than more form-filling.

   ── SAME FOCUS DISCIPLINE AS `Drawer` ───────────────────────────────────
   Declaring `role="dialog"` and `aria-modal` is a promise that the rest of the
   page is inert, and a promise a keyboard can break in one Tab is worse than
   not making it. So:

     · focus moves to the first real control, not the panel — landing on the
       panel puts "leave" ahead of "do the thing"
     · Tab wraps inside, re-queried each time rather than cached
     · Escape closes
     · focus returns to whatever opened it, remembered BEFORE focus moves
     · body scroll is locked, because a page that scrolls behind a fixed
       backdrop reads as broken
   -------------------------------------------------------------------------- */

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function Dialog({
  open,
  onClose,
  title,
  /* One line under the title. Kept as a prop rather than left to the caller's
     children so every dialog in the app puts its summary in the same place. */
  subtitle,
  /* A tinted glyph above the title. Optional, because not every dialog is an
     outcome — but when it is one, the badge says which kind before the words
     are read. */
  icon: Glyph,
  tone = "action",
  children,
  footer,
  labelledBy,
  /* ── WHEN TO TURN THE CORNER ✕ OFF ──────────────────────────────────────
     On by default, because most dialogs want a way out that is not a decision.

     Off when the footer already carries one — a confirm dialog whose buttons
     read "Add student" and "Cancel" has TWO cancels the moment a ✕ appears in
     the corner, and a reader has to work out whether they differ. They do not.
     Escape and the backdrop still close it either way, so nothing is lost but
     the duplicate. */
  showClose = true,
}) {
  const panelRef = useRef(null);
  const returnFocusRef = useRef(null);
  const autoId = useId();
  const titleId = labelledBy ?? `${autoId}-title`;

  useEffect(() => {
    if (!open) return undefined;

    returnFocusRef.current = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const first = panelRef.current?.querySelector(FOCUSABLE);
    (first ?? panelRef.current)?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;

      const items = [...(panelRef.current?.querySelectorAll(FOCUSABLE) ?? [])];
      if (items.length === 0) return;

      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (e.shiftKey && document.activeElement === firstItem) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && document.activeElement === lastItem) {
        e.preventDefault();
        firstItem.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = overflow;
      returnFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      {/* `aria-hidden` because `aria-modal` already makes everything outside
          the panel inert — announcing a clickable backdrop would give a screen
          reader a control the visual reader does not have. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-ink/25"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={[
          "relative w-full max-w-md overflow-hidden rounded-lg border border-line bg-surface",
          "shadow-overlay focus-visible:outline-none",
        ].join(" ")}
      >
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            className={[
              "absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-md",
              "text-ink-muted transition-colors duration-quick ease-out-soft",
              "hover:bg-surface-alt hover:text-ink",
            ].join(" ")}
          >
            <span className="sr-only">Close</span>
            <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
              <path
                d="M3.5 3.5l8 8M11.5 3.5l-8 8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        <div className="px-6 pb-5 pt-6">
          {Glyph && (
            <span
              aria-hidden="true"
              className={[
                "mb-4 inline-flex size-12 items-center justify-center rounded-full",
                tone === "action"
                  ? "bg-action-wash text-action ring-1 ring-action-edge ring-inset"
                  : "bg-surface-alt text-ink-2 ring-1 ring-line ring-inset",
              ].join(" ")}
            >
              <Glyph size={24} />
            </span>
          )}

          <h2 id={titleId} className="pr-8 text-h2 font-semibold text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>
          )}
          {children && <div className="mt-4">{children}</div>}
        </div>

        {/* RIGHT-ALIGNED, PRIMARY LAST. The earlier note here argued the
            opposite — primary first, "the first thing the hand reaches" — and
            that reasoning only holds while the row is left-aligned. Aligned
            right, the last button is the one nearest the corner the eye
            finishes on, so the primary has to be there or the emphasis sits on
            Cancel. Changed on Dinesh's call, 2026-09-08. */}
        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-surface-sunk px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useId, useRef } from "react";

/* ----------------------------------------------------------------------------
   Drawer — a right-side sheet

   Built at #14, and built properly the first time because it is about to carry
   most of the product's write operations. Flow 9 alone is TWELVE drawers —
   Mark Unsuccessful (nursing), Mark Unsuccessful (academic), Record Incomplete,
   Resolve Incomplete, Apply Grade Appeal, Start Withdrawal, Complete
   Withdrawal, Opt Out Temporary, Opt Out Permanent, Reinstate Student,
   Transfer Cohort — and the page list is explicit that every one of them shares
   one skeleton: who · what · effective date · reason · impact preview.

   ── WHY A DRAWER RATHER THAN A MODAL ────────────────────────────────────
   Not decoration: these forms are filled in WHILE READING the list behind
   them. Choosing which exited student to reinstate means checking the roster;
   recording an Incomplete means seeing the grid. A centred modal covers the
   middle of the screen, which is exactly where that context is. A right sheet
   leaves the left two-thirds legible.

   ⚠️ #11, #12 and #13 are MODALS by the page list, and that is the right
   split rather than an inconsistency. Those three act on the whole cohort and
   demand the reader's full attention — Advance rewrites every student record
   in one commit. A modal's job is to say "stop and read this"; a drawer's job
   is to say "carry on looking, and fill this in".

   ── THE FOUR THINGS A DIALOG HAS TO DO ──────────────────────────────────
   Declaring `role="dialog"` is a promise, and the same one #9's status lens
   and #10's tabs had to keep for their roles:

     · FOCUS MOVES IN on open, and back to the trigger on close. Without the
       return, a keyboard user is dumped at the top of the document — which
       for this app means the sidebar, three sections away from the roster
       they were reading.
     · FOCUS IS TRAPPED while open. Tab from the last control goes to the
       first, not to the page behind, which is unreachable by definition.
     · ESCAPE CLOSES. Every time, from anywhere inside.
     · THE PAGE BEHIND DOES NOT SCROLL. A sheet that slides while its
        backdrop scrolls reads as broken.

   `aria-modal` plus `role="dialog"` tells assistive tech the rest of the page
   is inert; the trap is what makes that true for a keyboard.

   ── THE FOOTER IS PINNED, THE BODY SCROLLS ──────────────────────────────
   `grid-rows-[auto_1fr_auto]`. #14's candidate list is long and Flow 9's
   drawers carry impact previews of unknown height, so the confirm action can
   never be allowed to scroll out of reach — a write form whose commit button
   is below the fold is a form people abandon halfway.
   -------------------------------------------------------------------------- */

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/* TWO WIDTHS, and the choice is about what the drawer holds rather than taste.

     md    520px. The Flow 9 default — those twelve drawers are one subject and
           five fields, and a wide sheet for a short form leaves a column of
           empty white beside the inputs.
     half  half the viewport. For drawers that CHOOSE from a list rather than
           fill in a form: #14 puts two decision cards side by side and shows
           each candidate's origin cohort, exit reason and testing state on one
           line. At 520px those wrapped to three lines each and the two cards
           had to stack, which turned one comparison into two.

   Half rather than a fixed wide number so it scales with the window, and it
   still leaves the roster behind it legible — which is the reason this is a
   drawer and not a modal. */
const WIDTHS = {
  md: "sm:max-w-[520px]",
  half: "sm:w-1/2 sm:min-w-[560px]",
};

export default function Drawer({
  open,
  onClose,
  title,
  subtitle,
  footer,
  children,
  labelledBy,
  size = "md",
}) {
  const panelRef = useRef(null);
  const returnFocusRef = useRef(null);
  const autoId = useId();
  const titleId = labelledBy ?? `${autoId}-title`;

  useEffect(() => {
    if (!open) return undefined;

    /* Remembered BEFORE focus moves, so closing returns to the button that
       opened this — not to whatever happens to be focused at the time. */
    returnFocusRef.current = document.activeElement;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    /* The first real control, not the panel. Landing on the panel means the
       reader's first Tab goes to the close button rather than to the form,
       which puts "leave" ahead of "do the thing". */
    const first = panelRef.current?.querySelector(FOCUSABLE);
    (first ?? panelRef.current)?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      /* Re-queried on every Tab rather than cached on open. #14's list of
         candidates changes as you switch door and type into the search box,
         so a snapshot taken at open time would trap focus on controls that
         no longer exist. */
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
      /* Guarded: if the trigger was inside the drawer's own owner and has since
         unmounted, focusing it throws. */
      if (document.body.contains(returnFocusRef.current)) {
        returnFocusRef.current?.focus?.();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* The scrim is ink at 40%, not black. Pure black over a cool ground
          reads as a hole; the app's own darkest neutral reads as the page
          dimming. `aria-hidden` because `aria-modal` already makes everything
          outside the panel inert — announcing a clickable backdrop would give
          a screen-reader user a control that does nothing they need. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        /* Full width below sm, because any constrained sheet on a 640px screen
           is a modal pretending to be a drawer. Above it, see WIDTHS. */
        className={[
          "relative grid h-full w-full grid-rows-[auto_1fr_auto]",
          WIDTHS[size] ?? WIDTHS.md,
          "border-l border-line bg-surface shadow-overlay",
        ].join(" ")}
      >
        <header className="flex items-start gap-4 border-b border-line px-5 py-4">
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-h2 text-ink">
              {title}
            </h2>
            {subtitle && (
              <div className="mt-1 text-sm text-ink-muted">{subtitle}</div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={[
              "-mr-1.5 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-field",
              "text-ink-muted transition-colors duration-quick ease-out-soft",
              "hover:bg-surface-alt hover:text-ink",
            ].join(" ")}
          >
            {/* Drawn inline: a cross is a control affordance, not a subject,
                and the icon family's 1.6 stroke is tuned for 20px glyphs on a
                navigation rail. */}
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto">{children}</div>

        {footer && (
          <footer className="border-t border-line bg-surface-sunk px-5 py-4">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

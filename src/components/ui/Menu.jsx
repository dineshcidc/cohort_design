import { useEffect, useId, useRef, useState } from "react";

/* ----------------------------------------------------------------------------
   Menu — a click-triggered popover

   Two screens' worth of header controls need one (term switcher, profile), so
   it is factored out now rather than written twice.

   It does the four things a menu has to do or it is not a menu:

     · closes on outside pointerdown — pointerdown rather than click, so a
       drag that starts outside does not leave it hanging open
     · closes on Escape, and returns focus to the trigger, so a keyboard user
       is not dumped at the top of the document
     · closes when a menu item is chosen
     · reports its state to assistive tech via aria-expanded / aria-haspopup

   Elevation is the one place this system allows a shadow: a menu genuinely
   floats over content, unlike the cards and panels which use borders.
   -------------------------------------------------------------------------- */

export default function Menu({
  trigger,
  children,
  align = "right",
  width = "w-60",
  label,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      {trigger({
        ref: triggerRef,
        onClick: () => setOpen((v) => !v),
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? id : undefined,
      })}

      {open && (
        <div
          id={id}
          role="menu"
          aria-label={label}
          onClick={() => setOpen(false)}
          className={[
            "absolute top-[calc(100%+8px)] z-50",
            align === "right" ? "right-0" : "left-0",
            width,
            "rounded-lg border border-line bg-surface p-1.5 shadow-dropdown",
          ].join(" ")}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/* One row of a menu. Renders as an anchor when given an href so navigation
   stays real navigation — middle-click and copy-link keep working. */
export function MenuItem({ icon: Icon, children, href, onClick, hint, danger }) {
  const As = href ? "a" : "button";
  return (
    <As
      href={href}
      onClick={onClick}
      type={href ? undefined : "button"}
      role="menuitem"
      className={[
        "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left",
        "text-sm transition-colors duration-instant ease-out-soft",
        danger
          ? "text-danger-600 hover:bg-danger-50"
          : "text-ink-2 hover:bg-surface-alt hover:text-ink",
      ].join(" ")}
    >
      {Icon && (
        <span className={danger ? "text-danger-500" : "text-ink-muted"}>
          <Icon size={16} />
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {hint && <span className="text-micro uppercase text-ink-muted">{hint}</span>}
    </As>
  );
}

export function MenuLabel({ children }) {
  return (
    <p className="px-2.5 pb-1.5 pt-2 text-micro uppercase text-ink-muted">
      {children}
    </p>
  );
}

export function MenuSeparator() {
  return <div className="my-1.5 h-px bg-line" role="separator" />;
}

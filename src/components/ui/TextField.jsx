import { forwardRef, useId } from "react";

/* ----------------------------------------------------------------------------
   TextField

   44px tall, 8px radius. Label above, input, then ONE line beneath — either
   the hint or the error, never both stacked. Stacked messages make a form
   jump as you fill it in, and this form is filled in every morning.

   Focus replaces the global 2px offset outline with an azure border plus a soft
   halo. The offset ring is correct on a grid cell, where it must not bleed
   into the neighbouring cell; on a 44px field it floats away from the edge
   and looks like a mistake. The border carries the contrast, the halo carries
   the area.

   `trailing` takes a control that sits inside the field (the password reveal).
   -------------------------------------------------------------------------- */

const TextField = forwardRef(function TextField(
  { label, hint, error, trailing, id: idProp, className = "", labelExtra, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-label text-ink-2">
          {label}
        </label>
        {labelExtra}
      </div>

      <div className="relative">
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            "block h-11 w-full rounded-field px-3.5",
            "bg-surface text-body text-ink shadow-field",
            "border transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
            /* Lightened with `fieldClass`, 2026-09-11 — line-strong → line,
               and the hover down one with it. The two have to move together:
               #57 opens its Change password dialog on top of a page whose
               fields use `fieldClass`, so a heavier outline here would read
               as two different input styles on one screen. The measurement
               and the trade are recorded once, in `Field.jsx`. */
            error
              ? "border-danger-500 hover:border-danger-600"
              : "border-line hover:border-line-strong",
            "focus-visible:outline-none focus-visible:border-action focus-visible:shadow-focus-ring",
            error && "focus-visible:border-danger-500",
            "disabled:cursor-not-allowed disabled:bg-surface-sunk disabled:text-ink-faint disabled:shadow-none",
            trailing ? "pr-14" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

        {trailing && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {trailing}
          </div>
        )}
      </div>

      {message && (
        <p
          id={messageId}
          className={[
            "mt-1.5 text-sm",
            error ? "text-danger-600" : "text-ink-muted",
          ].join(" ")}
        >
          {message}
        </p>
      )}
    </div>
  );
});

export default TextField;

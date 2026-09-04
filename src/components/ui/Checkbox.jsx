import { useId } from "react";

/* ----------------------------------------------------------------------------
   Checkbox

   A real <input type="checkbox">, styled with accent-color rather than the
   usual hidden-input-plus-fake-box. Native keeps the indeterminate state,
   the platform focus behaviour and the form semantics for free — and this
   product will need indeterminate the moment the Tracker has row selection.
   -------------------------------------------------------------------------- */

export default function Checkbox({
  label,
  description,
  id: idProp,
  className = "",
  ...rest
}) {
  const autoId = useId();
  const id = idProp ?? autoId;

  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      <input
        type="checkbox"
        id={id}
        className={[
          "mt-0.5 size-4 shrink-0 rounded-sm",
          "accent-azure-600",
          "border border-line-strong",
          "cursor-pointer disabled:cursor-not-allowed disabled:opacity-45",
        ].join(" ")}
        {...rest}
      />
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm text-ink-2 cursor-pointer select-none">
          {label}
        </label>
        {description && (
          <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
        )}
      </div>
    </div>
  );
}

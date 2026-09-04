import { product } from "../../config/institution";

/* ----------------------------------------------------------------------------
   Wordmark

   ⚠️ PLACEHOLDER MARK. Branding is its own deliverable (roadmap #63, deferred
   post-v1) and the client asked us to propose it. This stands in until then.

   The mark is three ascending steps — a cohort moving up through semesters,
   which is the one idea the whole product is about. Deliberately geometric
   and small: it appears at 20px in the sidebar far more often than it appears
   at sign-in, so it has to survive being tiny.

   `onDark` is a real variant, not a tint. On the azure hero panel an azure-600
   tile disappears into the background, so the tile becomes a translucent
   white plate and the bars go solid white.

   `sub` takes the institution line. It belongs here, in the lockup, rather
   than adrift somewhere else on the page: it identifies whose install this
   is, which is the same job the mark does. Nesting it also means the mark
   optically centres against both lines with no magic offset.
   -------------------------------------------------------------------------- */

export function Mark({ size = 28, onDark = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="28"
        height="28"
        rx="7"
        fill={onDark ? "rgb(255 255 255 / 0.14)" : "var(--color-azure-600)"}
        stroke={onDark ? "rgb(255 255 255 / 0.20)" : "transparent"}
      />
      <g fill={onDark ? "#FFFFFF" : "var(--color-azure-100)"}>
        <rect x="7" y="16" width="4" height="5" rx="1" />
        <rect x="12" y="12" width="4" height="9" rx="1" />
        <rect x="17" y="7" width="4" height="14" rx="1" />
      </g>
    </svg>
  );
}

export default function Wordmark({
  onDark = false,
  size = 28,
  sub,
  className = "",
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Mark size={size} onDark={onDark} />
      <div className="min-w-0">
        <p className={`text-h2 ${onDark ? "text-slate-0" : "text-ink"}`}>
          {product.name}
        </p>
        {sub && (
          <p className={`text-label ${onDark ? "text-azure-200" : "text-ink-muted"}`}>
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

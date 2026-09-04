/* ----------------------------------------------------------------------------
   Panel — one content section

   Since the App Shell stopped wrapping pages in a single white sheet, THIS is
   the white card. A page is a stack of these on the slate ground, and that
   makes this component the thing that stops twenty screens drifting apart on
   padding — a job the shell used to do.

   So the measurements are the point, and they are deliberate:

     56px header, 20px side padding, hairline under it. The first pass ran
     44/16 and every panel felt like a widget. 56 is the smallest header that
     reads as the top of a SECTION rather than the top of a box, and it lines
     the title up optically with the 64px header card above it.

     Borders, never shadows. The design system's elevation rule, and it is
     load-bearing here: these cards already sit on the ground with 32px of
     ground around them, so they are separated by SPACE. Adding shadow on top
     of that is the look of a template that does not trust its own layout.

   `flush` exists for the one case where the body must run edge to edge — a
   table, or a list of rows that take their own padding so the hover state
   covers the full width of the card.
   -------------------------------------------------------------------------- */

export default function Panel({
  title,
  count,
  action,
  flush = false,
  className = "",
  bodyClassName = "",
  children,
}) {
  return (
    <section
      className={[
        "flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-surface",
        className,
      ].join(" ")}
    >
      {title && (
        <header className="flex h-14 shrink-0 items-center gap-2.5 border-b border-line-soft px-5">
          <h2 className="text-h3 text-ink">{title}</h2>

          {/* The count belongs to the title, not to a badge. A pill here would
              read as a notification, and this product has decided it has
              none — the queue below is the only alerting it does. */}
          {count != null && (
            <span className="rounded-full bg-surface-alt px-2 py-0.5 font-mono text-data text-ink-2">
              {count}
            </span>
          )}

          {action && <div className="ml-auto flex items-center">{action}</div>}
        </header>
      )}

      {/* `min-h-0` is load-bearing, not defensive. A flex child's default
          min-height is `auto`, which means it refuses to shrink below its
          content — so a body with `overflow-y-auto` inside it would grow the
          card instead of scrolling, and the scroll would silently never
          happen. This is what lets a panel be given a height by its grid row
          and scroll its own contents. */}
      <div
        className={["min-h-0 min-w-0 flex-1", flush ? "" : "p-5", bodyClassName].join(" ")}
      >
        {children}
      </div>
    </section>
  );
}

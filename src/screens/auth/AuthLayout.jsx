import AuthHero from "./AuthHero";

/* ----------------------------------------------------------------------------
   AuthLayout — the frame shared by the auth screens (#1–3)

   62px of page frame at the sides, 32px top and bottom, then a 12-column grid
   split 6/6. The frame is asymmetric because vertical space is the scarce one
   — the hero panel and the form column both compete for it — while horizontal
   space is what a 52px inset made look cramped at the sides.

   ── HEIGHT: content decides it, not the viewport ──────────────────────────
   This is a MIN-height layout, not a fixed one, and the distinction is the
   whole point.

   An earlier pass clamped the frame to `h-screen` with `overflow-hidden` so
   the page could never scroll. That did not stop the content being too tall
   for a short screen — it only moved the overflow somewhere nobody could see
   it. On a 1366x768 laptop the hero silently lost its bottom edge, which is
   exactly the "congested" look that clamping was supposed to prevent.

   So the mechanics now are:

     · the grid carries `min-height: 100vh - 2 * frame-y`, so on a roomy
       screen it fills the viewport exactly and the page does NOT scroll
     · grid rows are auto-sized and grid items keep `min-height: auto`, so if
       either column's content needs more room than that, the row GROWS
     · nothing clips, nothing shrinks, and the page scrolls when it has to

   The two rules that make it hold, both easy to break by accident:

     1  No `h-full` on the hero. `h-full` resolves to the row height, so its
        content would overflow a row that never grew to fit it — which is how
        the clipping happened. The hero is a grid item and `align-items:
        stretch` already gives it the full row; it needs no height of its own.

     2  No `min-h-0` inside the hero's centring block. That was there to let
        the panel yield under pressure. Yielding is the thing we no longer
        want: its automatic minimum must stay its content size, because that
        is what forces the row to grow.

   ── the fold ──────────────────────────────────────────────────────────────
   Scrollbars are hidden app-wide, so page-level scrolling has no visible
   affordance. That is survivable HERE for one specific reason worth writing
   down: the form column is ~500px tall and centred in the row, so on a short
   screen it still lands inside the first viewport. What falls below the fold
   is the tail of the hero panel — the pull-quote — which is decorative. If a
   future auth screen ever grows a form taller than that, the Sign in button
   goes below an invisible fold, and this page needs `scrollbar-visible`.

   Below lg the split stacks. The hero stays first, and is the only place the
   wordmark lives, so brand is still the first thing on the page.
   -------------------------------------------------------------------------- */

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-app-bg px-frame-x py-frame-y">
      <div className="grid grid-cols-1 gap-6 lg:min-h-[calc(100vh_-_2*var(--spacing-frame-y))] lg:grid-cols-12">
        <AuthHero className="lg:col-span-6" />

        <main className="flex items-center justify-center lg:col-span-6">
          <div className="w-full max-w-sm py-6">
            <h1 className="text-display text-ink">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-body text-ink-muted">{subtitle}</p>
            )}

            <div className="mt-7">{children}</div>

            {/* The footer band is centred on every auth screen, so the back
                pill sits under the middle of the form rather than hanging off
                its left edge — and the screens all read as the same flow. Only
                this region centres; the form above it stays left-aligned,
                because centred labels over a stack of fields lose the shared
                left edge the inputs depend on. */}
            {footer && (
              <div className="mt-7 border-t border-line pt-5 text-center">
                {footer}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

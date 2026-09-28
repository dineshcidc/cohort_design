import Wordmark from "../../components/ui/Wordmark";
import { institution } from "../../config/institution";

/* ----------------------------------------------------------------------------
   AuthHero — the left panel of the auth split (screens #1–4)

   Three anchors, top to bottom: the brand lockup, the centred message, a
   pull-quote. Each carries real weight, which is the whole point.

   WHY THE BOTTOM IS A QUOTE. Three earlier passes failed here. A single 12px
   identity line read as orphaned — not because of spacing, but because this
   panel's middle is HEAVY (four bordered cards) while its top was light, so a
   text-only footer sat between two weights and belonged to neither. Nudging
   margins was never going to fix that. Two icon-plus-label columns fixed the
   weight but added a fourth block of the same KIND of content, so the panel
   read as a list all the way down.

   A centred italic pull-quote is a different kind of object from everything
   above it, which is what finally makes the bottom feel like an ending rather
   than one more row. It is the only centred type on the panel, and the only
   italic — both deliberate, both doing the same job.

   One thing that was simply in the wrong place also moved: the institution
   line was adrift down here. It identifies whose install this is — the same
   job the mark does — so it went INTO the wordmark lockup, which is also what
   gave the top the weight it was missing.

   ── the rest of the panel ─────────────────────────────────────────────────
   The statistics are product-true, not filler: three programs, two
   regulators with genuinely different definitions, one record that never
   drops history, and the client's own eight status colours carried over
   untouched. Set in DM Mono because the design system reserves mono for
   figures, and a hero panel is not an exception to that.

   The cards are RECESSED, not lifted glass. Lifting them with white/8 put the
   figure at 6.47:1 and the note at 2.41:1 over the panel's lit region — washy,
   and in the note's case below AA. Darkening instead puts the figure at
   10.19:1, and a dark inset card with a hairline edge reads crisper on an azure
   panel than a glowing one does.

   Every tinted colour here is a solid token with no opacity modifier. Fading
   text over a gradient is exactly what made the first pass fail its contrast
   audit: the panel's lightest point and its darkest are five stops apart, so
   any /70 that works at one end fails at the other.

   HEIGHT. This panel does NOT shrink and does NOT clip. It is a grid item,
   so `align-items: stretch` gives it the full row on a roomy screen and its
   internal flex-1 centres the message in the slack. On a short screen the
   opposite happens: the centring block keeps its automatic minimum (there is
   deliberately no `min-h-0` on it), the grid row grows to fit, and the page
   scrolls.

   Do not add `h-full` back. It resolves to the row height, so content would
   overflow a row that never grew to fit it — which is precisely how this
   panel used to lose its pull-quote on a 1366x768 laptop.
   -------------------------------------------------------------------------- */

const STATS = [
  /* 🔴 Two programs, ADN and PN — Betty, design review Q1, 2026-09-28. It
     read "3 · RN · PN · Transition": RN is the licence, not the program, and
     Transition is a track of ADN. */
  { value: "2", label: "Programs", note: "ADN · PN" },
  { value: "2", label: "Regulators", note: "ACEN · ABN" },
  { value: "0", label: "Records lost", note: "Ever" },
];

const WIDE_STAT = {
  value: "8",
  label: "Status codes",
  note: "Carried over, unchanged",
};

const CARD = "rounded-lg border border-white/18 bg-black/20";

/* Three across, equal width from grid-cols-3 and equal height from the grid
   row's default stretch. "RN · PN · Transition" takes two lines in the note
   at every width we design for; the other two take one, and the reserved
   space under them is 13px. Not worth shortening the client's own vocabulary
   to avoid. */
function StatCard({ value, label, note }) {
  return (
    <div className={`${CARD} px-3.5 py-3`}>
      <p className="font-mono text-h1 font-medium tabular-nums text-slate-0">
        {value}
      </p>
      <p className="mt-1.5 text-label text-azure-100">{label}</p>
      <p className="mt-0.5 text-micro uppercase text-azure-200">{note}</p>
    </div>
  );
}

/* The full-width card lays out horizontally rather than repeating the stacked
   anatomy at four times the width. Its figure sits in the same 28px mono
   column as the cards above, so all four figures share one left edge. */
function WideStatCard({ value, label, note }) {
  return (
    <div className={`${CARD} flex items-center gap-3.5 px-3.5 py-3`}>
      <p className="w-7 shrink-0 font-mono text-h1 font-medium tabular-nums text-slate-0">
        {value}
      </p>
      <div className="min-w-0">
        <p className="text-label text-azure-100">{label}</p>
        <p className="mt-0.5 text-micro uppercase text-azure-200">{note}</p>
      </div>
    </div>
  );
}

export default function AuthHero({ className = "" }) {
  /* filter(Boolean) so a blank institution name leaves no dangling " · ".
     It is blank today by design — see config/institution.js. */
  const identity = [institution.name, institution.unit]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className={
        "hero-surface relative flex flex-col overflow-hidden rounded-xl p-10 shadow-hero xl:p-12 2xl:p-14 " +
        className
      }
    >
      {/* Texture layer, masked to the top-left and bottom-right corners. */}
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative shrink-0">
        <Wordmark onDark sub={identity} />
      </div>

      {/* flex-1 + justify-center centres the message between the lockup above
          and the quote below, rather than against the panel's raw edges. Text
          inside stays left-aligned: centred type over four stacked elements
          loses the shared left edge the cards depend on. The quote is centred
          precisely BECAUSE this block is not. */}
      <div className="relative flex flex-1 flex-col justify-center py-5 xl:py-6">
        <div className="w-full max-w-lg">
          <p className="mt-6 text-micro uppercase text-azure-200">
            Nursing program management
          </p>

          {/* Break is explicit, not left to the wrap. It falls after the
              imperative so the verb lands on its own beat and the object
              stays whole — breaking after "a" would leave a hanging article
              at the end of a 40px line, which is the one place it shows. */}
          <h2 className="mt-4 text-display text-slate-0 xl:text-hero">
            Never lose
            <br />
            a student&rsquo;s history.
          </h2>

          {/* Two lines, not three. This only has to state the span of the
              journey, and the ~23px saved is what pays for the quote's
              height at the bottom of the panel. */}
          <p className="mt-4 text-body text-azure-100">
            Admission through to licensure, across every semester, failure,
            re-entry and transfer.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="mt-3">
            <WideStatCard {...WIDE_STAT} />
          </div>
        </div>
      </div>

      {/* A pull-quote, centred and italic — the one place on this panel where
          type is centred, which is what lets it read as an aside rather than
          as another row of content. The break is explicit so it stays two
          lines instead of breaking wherever the measure happens to land.

          It is set in real DM Sans italic, not a browser-sheared roman: the
          font request in index.html carries the ital axis specifically for
          this. Faux italic on a display-weight line is very visible.

          mt-5 sits on this wrapper, so the 20px lands ABOVE the rule and
          pushes it clear of the cards. The quote keeps pt-5 off the rule. */}
      <div className="relative mt-6  shrink-0 border-t border-white/12 pt-4">
        <blockquote className="text-center text-body italic text-azure-100">
          &ldquo;Every semester, every setback, every return &mdash;
          <br />
          all of it kept, none of it overwritten.&rdquo;
        </blockquote>
      </div>
    </div>
  );
}

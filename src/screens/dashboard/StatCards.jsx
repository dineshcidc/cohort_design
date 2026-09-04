import {
  StudentsIcon,
  CohortsIcon,
  AlertIcon,
  TrendIcon,
  ChevronRightIcon,
} from "../../components/icons";
import { STATS } from "./demoData";

/* ============================================================================
   STAT CARDS

   Four cards, and the restraint is the design. The version of this row that
   ships on every admin template carries six or eight, because a wider row
   looks like a more capable product — and the cost is that nothing in it is
   worth reading. Four figures that each change a decision beat eight that do
   not; the reasoning for which four is in demoData.js.

   ANATOMY, top to bottom: label, then the tinted icon square on the same line,
   then the figure, then the second line. Label above value rather than below
   it because the eye lands on the biggest thing first and needs to already
   know what it is looking at — a 30px number read before its label is read
   twice.

   THE FIGURES ARE MONO at 500, not the display token's 700. DM Mono is only
   loaded at 400 and 500 (see index.html), so a 700 here would be a browser-
   synthesised fake bold — smeared stems, wrong sidebearings, visible at 30px.
   The one deliberate override of a type token on this screen.

   ONE CARD IS TINTED. "In exception" carries the warm academic fill on its
   icon square, and the other three are azure. That is the Progression Tracker's
   own rule arriving a screen early — only exceptions are tinted — so the warm
   square means the same thing here that it will mean in the grid. Four
   different accent colours would be the template again: decoration wearing the
   costume of meaning.

   EVERY CARD IS A LINK. A dashboard figure nobody can verify is a figure
   nobody trusts, and these end up inside ACEN and ABN submissions.
   ========================================================================= */

const ICONS = {
  students: StudentsIcon,
  cohorts: CohortsIcon,
  alert: AlertIcon,
  trend: TrendIcon,
};

function StatCard({ stat }) {
  const Glyph = ICONS[stat.icon];
  const attention = stat.tone === "attention";

  return (
    <a
      href={stat.href}
      className={[
        "group flex min-w-0 flex-col rounded-lg border border-line bg-surface p-5",
        /* Border AND a very light fill on hover, added on Dinesh's review.
           The header's search field takes border-only hover for a real
           contrast reason — darkening a fill under static muted text is what
           pushed its placeholder below AA. That constraint does not bite here:
           surface-sunk is slate-25 (#FCFBF8), two points off white, and the
           second line stays at 6.09:1. Checked rather than assumed, because
           the same move on a heavier fill is exactly the bug we already fixed
           once. */
        "transition-colors duration-quick ease-out-soft",
        "hover:border-line-strong hover:bg-surface-sunk",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="min-w-0 pt-1.5 text-label text-ink-muted">
          {stat.label}
        </span>

        <span
          aria-hidden="true"
          className={[
            "inline-flex size-9 shrink-0 items-center justify-center rounded-md",
            attention
              ? "bg-st-academic-fill text-st-academic-text"
              : "bg-action-wash text-action",
          ].join(" ")}
        >
          <Glyph size={18} />
        </span>
      </div>

      <span
        className={[
          "mt-3.5 font-mono text-display font-medium tabular-nums",
          attention ? "text-st-academic-text" : "text-ink",
        ].join(" ")}
      >
        {stat.value}
      </span>

      <span className="mt-1.5 flex items-center gap-1 text-label text-ink-muted">
        <span className="truncate">{stat.note}</span>

        {/* The drill-through affordance arrives on hover and focus only. Four
            permanent chevrons in a row of four cards is four pieces of chrome
            saying the same thing. */}
        <ChevronRightIcon
          size={12}
          className={[
            "shrink-0 opacity-0 transition-opacity duration-instant",
            "group-hover:opacity-100 group-focus-visible:opacity-100",
          ].join(" ")}
        />
      </span>
    </a>
  );
}

export default function StatCards() {
  return (
    /* Two-up below 1280 rather than four-up squeezed: at 1280 the rail, the
       gaps and 5 different paddings leave each card about 250px, and the
       second lines start wrapping to three rows. */
    <div className="grid grid-cols-2 gap-shell xl:grid-cols-4">
      {STATS.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </div>
  );
}

import { DashboardIcon } from "../../components/icons";

/* ============================================================================
   DASHBOARD HEADER — the page's title row

   NO SURFACE, and that was the hard-won part. Five passes went into a coloured
   band here — teal gradient, bare text, light sweep, flat teal-50, flat
   slate-100 — and the conclusion the failures were pointing at all along is
   that above an azure rail and a white header card, a sixth surface is one too
   many whatever colour it wears. The colour was never going to be right
   because the CARD was the problem. Full history in DESIGN-ROADMAP.md, kept
   because the temperature lesson inside it applies to every screen after this
   one.

   So: heading left, one line under it, one mark right, on the open ground.

   THE TITLE IS "DASHBOARD", NOT A GREETING. A greeting is read once and
   ignored forever after; these two people open this screen every working
   morning. The page title is what orients, and it is what a screen reader
   announces first.

   SIZE — 24px at 700. The type scale's 30px display step was too much for a
   band that is chrome, not content: it competed with the four figures below
   it, which are the things the eye is meant to reach. Bold at 24 keeps the
   authority without the size. The date drops to 12px for the same reason —
   it is orientation, not a statement, and a smaller line under a bold one is
   what makes the pair read as a heading rather than as two facts.

   THE DATE IS THE ONE PIECE OF ORIENTATION THIS SCREEN LOST. The header's
   academic-term chip was removed when the PM's schema turned out to have no
   institution-wide terms table, so nothing on the app frame says WHEN any
   more. Every figure below is answered against a moment. When a real terms
   table lands, "Fall 2026 · week 3" belongs on this exact line.

   THE MARK IS A WHITE TILE with a slate hairline and an azure glyph. Four fills
   were tried on this 48px square and three of them failed for reasons that
   are worth keeping, because each one is a different mistake:

     azure-50   dissolved. Re-measured 2026-09-04 and the verdict got
                STRONGER, not weaker: #F2F7FF against the cool #F6F7F9 ground
                is 1.00:1 — the same value, now in the same temperature too.
                Under teal it was #F1F9F8 on #F7F5F0, which at least differed
                in warmth. This is the welcome card's whole problem again at
                1/500th the size.
     azure-600  read as a BUTTON. Solid primary at 48px next to a heading is
                the shape of something you press, and there is nothing here
                to press.
     dark
     gradient   read as a LOGO. It was the best-looking of the four in
                isolation and the worst in place: a lit dark square at the
                top-right of a page is where a product mark goes, and this is
                not one — the wordmark already lives in the rail.

   White works because it is the only light value on this screen that owes
   nothing to temperature. It separated on VALUE alone against warm sand and
   does so again against cool slate — which is exactly why it survived a
   palette change that broke other choices on this page: there was never a
   warm/cool argument for it to lose. And it is the same material as
   every panel below — white with a slate-200 hairline — so the mark reads as
   part of the page rather than as a badge stuck on top of it. The accent
   stays exactly where an accent belongs: the glyph.
   ========================================================================= */

/* Live, not hard-coded. A stale date on the screen someone opens every single
   morning is the fastest way to make a prototype look dead.

   en-US, corrected 2026-09-04. It was en-GB, which renders "4 September 2026"
   — day first. The college is in Alabama and files with ABN and ACEN, so the
   convention is month first: "September 4, 2026". The same correction went
   through demoData.js, where every short date was day-first too ("12 Dec" →
   "Dec 12"). Fixed here rather than at #9 because this is the first dated
   screen and every screen after it copies whatever this one does. */
function today() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function DashboardHeader() {
  return (
    <header className="flex items-center justify-between gap-6">
      <div className="min-w-0">
        <h1 className="text-h1 font-bold text-ink">Dashboard</h1>
        <p className="mt-1 text-label text-ink-muted">{today()}</p>
      </div>

      {/* 16px corners on a 48px square — a third of the width, the proportion
          a launcher icon uses. It reads as a mark; at 8px it would read as a
          small panel, which is the one thing this band must not add. */}
      <span
        aria-hidden="true"
        className={[
          "hidden size-12 shrink-0 items-center justify-center rounded-xl sm:inline-flex",
          "border border-line bg-surface text-action",
        ].join(" ")}
      >
        <DashboardIcon size={24} />
      </span>
    </header>
  );
}

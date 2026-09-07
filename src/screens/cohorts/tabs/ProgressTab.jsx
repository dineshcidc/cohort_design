/* ============================================================================
   PROGRESS BY SEMESTER — deliberately last, and this is the designed state

   ⚠️ This is NOT a placeholder. The rule this codebase follows is that a
   placeholder card is a card nobody designed and everybody reviews — so the
   tab exists, the structure it will hold is stated, and the two reasons it is
   not built yet are named. A reviewer should be able to read this screen and
   know it is waiting rather than wonder if it is broken.

   ── WHY IT IS SEVENTH IN THE DESIGN ORDER ───────────────────────────────
   This tab REPORTS ON the transitions that #12 Advance and #13 Graduate
   produce. Started, Ended and the reason a cohort shrank between two terms
   are all outputs of those two modals — so designing the report before the
   thing it reports on means guessing at the shape, then rebuilding it. The
   agreed order is #10 Overview and Roster, then #14, #11, #12, #13, and this
   tab last.

   ── AND WHY IT CANNOT BE BUILT ON A GUESS ───────────────────────────────
   Three definitions in the client's own arithmetic are genuinely ambiguous,
   and every number in this table depends on all three. They went out as
   Q14–Q16 on 2026-09-07:

     Q14  Does an unresolved Incomplete count in "Ended"?
     Q15  Are reinstated joiners counted in "Started"?
     Q16  Whose completion rate does a reinstated student belong to?

   These are not cosmetic. Their own workbook records `Semester 3 - PN A p.m.
   (0824)` as Started 14, Ended 14, and then states the completion rate as
   11/12 — a table built before we know why would encode the wrong rule into
   a figure that goes to ACEN.

   The one thing already settled is the CHAINING, verified against their own
   sheet (50 ended + 10 reinstated = 60 started):

       next term's Started  =  this term's Ended  +  reinstated joiners

   ── WHAT IT WILL BE ─────────────────────────────────────────────────────
   Their Program Data workbook, per cohort. Its own understanding document is
   explicit: "Per cohort, per term: Started / Ended / Progression % — this is
   the core report table. Build it exactly in this shape; it's what they
   already read." So this tab absorbs an artefact they maintain by hand, and
   the shape is not ours to improve.
   ========================================================================= */

const PLANNED = [
  {
    title: "One row per semester the cohort has passed through",
    body: "Started, Ended and progression % for each — the exact shape of their Program Data workbook, which they read every term.",
  },
  {
    title: "The reason breakdown for every drop",
    body: "Where the difference between Started and Ended went, split by the client's own eight statuses. Today that explanation lives in a free-text note.",
  },
  {
    title: "The chaining made visible",
    body: "Each term's Started equals the previous term's Ended plus reinstated joiners. Showing the link is what makes the arithmetic auditable rather than asserted.",
  },
];

export default function ProgressTab() {
  return (
    <div className="p-5">
      <div className="rounded-lg border border-line bg-surface">
        <div className="border-b border-line-soft px-5 py-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-h3 text-ink">Progress by semester</h3>
            {/* No internal question numbers in the UI — see OverviewTab. */}
            <span className="rounded-sm bg-warn-50 px-2 py-0.5 text-label text-warn-600">
              Not yet available
            </span>
          </div>
          <p className="mt-1.5 max-w-[68ch] text-sm text-ink-muted">
            This table reports on the transitions that Advance and Graduate
            produce, so it is built after them. Every figure in it also depends
            on three definitions of how the college counts a term, which are
            still being confirmed.
          </p>
        </div>

        <ul className="divide-y divide-line-soft">
          {PLANNED.map((item) => (
            <li key={item.title} className="px-5 py-3.5">
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="mt-0.5 max-w-[68ch] text-sm text-ink-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ul>

        {/* The one rule already settled, shown as arithmetic. It is verified
            against the client's own sheet, so it is the part of this tab that
            is not waiting on anything. */}
        <div className="border-t border-line-soft px-5 py-4">
          <p className="text-micro uppercase text-ink-muted">Already settled</p>
          <p className="mt-2 font-mono text-data text-ink-2">
            next term&rsquo;s Started = this term&rsquo;s Ended + reinstated
            joiners
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Verified against their Spring 2024 sheet: 50 ended + 10 reinstated =
            60 started.
          </p>
        </div>
      </div>
    </div>
  );
}

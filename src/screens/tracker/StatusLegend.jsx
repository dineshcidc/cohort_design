import { STATUS_TOKENS } from "../dashboard/demoData";
import { ROW_STATUS_ORDER } from "./trackerData";

/* ============================================================================
   TR6 · THE COLOUR KEY — the client's COLOR CODES worksheet

   Their workbook has a whole tab for this, which is the client telling us that
   eight pale fills are not self-explanatory.

   ── IT WAS REMOVED ON 2026-09-09 AND PUT BACK THE SAME DAY ──────────────
   Recorded rather than quietly restored, because the argument for removing it
   was wrong in a way worth remembering.

   When the eight statuses became a filter at the top of the card, this strip
   looked redundant: the same eight words were now in the dropdown. So it went.

   ⚠️ THE DROPDOWN CARRIES THE WORDS AND NOT THE COLOURS. That is the whole
   gap. A director scanning thirty-six rows is reading FILLS — that is what the
   colour is for — and the question a fill raises is "what does yellow mean?".
   The dropdown cannot answer it: it is a list of labels on a white ground. The
   grid cannot answer it either, except one row at a time in the Notes column.

   So the two halves are genuinely different jobs and both are needed:

       dropdown   name → rows      "show me the withdrawals"
       this strip colour → name    "what is that yellow row?"

   A key earns its place when it decodes something with no other explanation on
   screen. Colour had none. Dinesh caught it.

   ── WHAT IS NOT HERE ────────────────────────────────────────────────────
   The cell values — `I`, `W`, `✓`, `–` — and the two pass marks were on this
   strip too, and they stay gone. Every one of them is explained where it
   appears: the pass marks under each column code, `–` beneath a banner reading
   "Prereq", and `✓` in the bulk bar's key hint at the moment someone is
   typing. `I` and `W` are universal registrar notation and their full words
   are in the status list above.

   ── AND IT PRINTS ───────────────────────────────────────────────────────
   Their sheets get printed and emailed. On paper there is no dropdown and no
   hover, so this strip is the ONLY place a colour is explained — which is why
   `index.css` gives every `[data-status]` a left stripe in `currentColor` when
   printing. The chip keeps its stripe; the word beside it keeps its meaning.
   ========================================================================= */

export default function StatusLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-line bg-surface-sunk px-4 py-2.5">
      {/* ACTIVE IS ON THE LIST AND HAS NO COLOUR, deliberately. "Only
          exceptions get colour" is the rule the whole screen rests on, and
          stating it is what stops a reader assuming the white rows are ones
          nobody has got to yet. */}
      <span className="inline-flex items-center gap-1.5 rounded-sm border-l-2 border-line-strong bg-surface py-0.5 pl-1.5 pr-2">
        <span className="text-label text-ink-muted">
          Active &mdash; no colour
        </span>
      </span>

      {/* THE CLIENT'S OWN ORDER, off their worksheet: the failures first, then
          the leavings, then the two that are not exits at all. It is the same
          array the filter list uses, so the two can never disagree. */}
      {ROW_STATUS_ORDER.map((key) => {
        const t = STATUS_TOKENS[key];
        return (
          <span
            key={key}
            data-status={key}
            className={[
              "inline-flex items-center gap-1.5 rounded-sm border-l-2 py-0.5 pl-1.5 pr-2",
              t.fill,
              t.border,
            ].join(" ")}
          >
            <span className={["text-label", t.text].join(" ")}>{t.label}</span>
          </span>
        );
      })}
    </div>
  );
}

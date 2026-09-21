import { formatRate } from "./acenReport";

/* ============================================================================
   SCREEN #36 — FIELD SOURCE & TRACE
   ----------------------------------------------------------------------------
   Click a computed figure, see the rows it is made of. `UNDERSTANDING.md` §11:
   "Computed fields must be traceable — click the completion rate, see the
   cohorts and students behind it. This is what makes the report defensible."

   ── 🔴 IT IS NOT A DRAWER, AND THE PAGE LIST SAYS IT SHOULD BE ──────────
   `Drawer.jsx` was deleted on 2026-09-11 and the roadmap entry predates that.
   So the container was an open decision, settled by Dinesh on 2026-09-17:
   INLINE, inside the worksheet, under the field it explains.

   🔑 The reason is what somebody is actually doing when they open one. They
   are not inspecting a figure in isolation — they are working down fourteen
   fields deciding whether each can be defended, and they will open three or
   four on the way. A drawer or a page makes each of those a departure and a
   return; inline, the worksheet keeps its place and the trace appears where
   the eye already is.

   ⚠️ And there is a second reason, specific to this form. The completion
   trace and the graduate-count trace disagree on purpose — 50 against 52 for
   the 2025 Associate report, because reinstated joiners are graduates and are
   not completers. Read inline, four fields apart, that difference is visible.
   Read in a modal that covers the form, it is two numbers seen one at a time,
   which is how somebody concludes one of them is wrong.

   ── SO WHAT IS THIS FILE ────────────────────────────────────────────────
   The trace TABLE, and nothing about when it opens. #35 owns the disclosure —
   the button, the expanded state, the chevron — because that is worksheet
   behaviour. This draws rows, a footer and the sentence underneath, the same
   split every report in this menu keeps between what counts and what shows.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2 text-micro font-medium uppercase text-ink-muted";

const align = (col) => (col.align === "right" ? "text-right" : "text-left");

/* 🔑 `null` prints an em dash, and that is the load-bearing half — the rule
   `ReportResultPage` states in full. A cohort with no NCLEX figures must not
   print 0: zero passed and nobody has told us are opposite facts, and on a
   table feeding ACEN the difference is the whole report.

   ⚠️ A percentage here takes TWO DECIMAL PLACES, unlike the Analytics tables
   which round to a whole number. The trace has to add up to the figure above
   it — a column of 67% and 88% under a total of 71.43% is a table that looks
   like it has been rounded into disagreement with itself. */
function display(col, value) {
  if (value === null || value === undefined || value === "") {
    return col.align === "right" ? "—" : "";
  }
  return col.percent ? `${formatRate(value)}%` : value;
}

export default function FieldTrace({ trace, label }) {
  if (!trace) return null;

  return (
    <div
      className={[
        /* Sunk, and inset from the field above it. The worksheet is a stack of
           white rows on a white sheet; a trace that shared their ground would
           read as three more fields rather than as the inside of one.

           ⚠️ The left border is what carries the relationship. Without it the
           block is a table that happens to be below a figure; with it, it is
           visibly hanging off the row it belongs to — the same device #10's
           progress tab uses for the exits itemised under a term. */
        "mt-4 overflow-hidden rounded-md border border-line-soft border-l-2 border-l-action-edge",
        "bg-surface-sunk",
      ].join(" ")}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{label} — the rows behind this figure</caption>

          <thead>
            <tr>
              {trace.columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={[HEAD, align(col), "border-b border-line-soft"].join(" ")}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {trace.rows.map((row, i) => (
              <tr key={i}>
                {trace.columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      "border-b border-line-soft px-4 py-2.5",
                      align(col),
                      /* Figures in mono with `tabular-nums` so a column lines
                         up on the digit; the label column stays in the text
                         face. The same rule every table in this product
                         keeps. */
                      col.align === "right"
                        ? "font-mono text-data tabular-nums text-ink-2"
                        : "text-data text-ink",
                    ].join(" ")}
                  >
                    {display(col, row[col.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          {trace.totals && (
            /* A `<tfoot>`, not a last row — a screen reader announces a footer
               as the summary of the table rather than as one more cohort. And
               this footer is the POINT of the trace: it is the figure on the
               worksheet, arrived at in public. */
            <tfoot>
              <tr>
                {trace.columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      "px-4 py-2.5 font-medium",
                      align(col),
                      col.align === "right"
                        ? "font-mono text-data tabular-nums text-ink"
                        : "text-data text-ink",
                    ].join(" ")}
                  >
                    {display(col, trace.totals[col.key])}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* ── THE SENTENCE UNDER THE TABLE ───────────────────────────────
          Every trace carries one, and it is not a caption. It states the rule
          the rows were selected by — who is excluded, and why. A table of
          cohorts with a total does not tell anybody that reinstated joiners
          were left out of it, and that exclusion is the single thing an
          accreditor would ask about.

          🔑 This is where "defensible" actually lives. The rows show the
          arithmetic; the sentence shows the definition. A figure with only the
          first can be checked and cannot be defended. */}
      {trace.note && (
        <p className="border-t border-line-soft px-4 py-3 text-data leading-relaxed text-ink-muted">
          {trace.note}
        </p>
      )}
    </div>
  );
}

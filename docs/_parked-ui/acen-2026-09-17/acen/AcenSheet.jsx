import { useState } from "react";
import { CheckIcon } from "../../../components/icons";
import { formatRate } from "./acenReport";
import { PeriodLine, SourceBadge } from "./acenPieces";

/* ============================================================================
   THE READ-ONLY SHEET — fourteen fields, in ACEN's order, nothing else
   ----------------------------------------------------------------------------
   Shared by #37 (preview, before filing) and #38 (archive, after). One
   component, because the two are the same document at two moments and the one
   thing that must never differ between them is what the fourteen fields say.

   ⚠️ If the preview and the archive drew their own sheets, the first time a
   label was reworded the college would have a filed record that no longer
   matched the screen it was checked on — on the one pair of screens whose
   entire purpose is that those two agree.

   ── 🔑 THE VALUES CARRY NO PERCENT SIGN HERE ────────────────────────────
   #35 draws a faint `%` beside a rate, because a form where you cannot tell a
   rate from a count is unreadable. This sheet does the opposite, and the
   reason is 🟢 ACEN's own instruction: "Do NOT try and enter the % symbol."

   §12 question 20 asks how the report is actually submitted. If it is a web
   portal — as the Board of Nursing's is — then the most valuable thing this
   product can be is a clean, field-by-field sheet somebody types off with two
   windows open. A `%` in the value is a character that has to be noticed and
   deleted fourteen times, and the one that gets missed is a rejected entry.

   So the unit moves to the LABEL COLUMN — "rate, percent" — where it informs
   without travelling with the figure.

   ── AND EACH VALUE COPIES ON A CLICK ────────────────────────────────────
   The other half of the same argument. Typing 71.43 is easy; typing it
   correctly fourteen times into a portal that will not let you go back is
   not. 🟢 ABN's own form "cannot be edited after submission", and while
   ACEN's mechanism is unknown, the cost of being wrong points one way.

   ⚠️ Copy is offered on #37 and NOT on #38. An archived figure is a record of
   what was said, not a value to reuse — and the moment somebody copies last
   year's completion rate into this year's portal, the archive has caused the
   error it exists to prevent.
   ========================================================================= */

/* The bare string ACEN's form wants. No symbol, no thousands separator, and a
   rate always to two decimal places — 🟢 `92.00`, not `92`. */
function plain(field) {
  const { value, format } = field;
  if (value === null || value === undefined || value === "") return null;
  if (format === "percent") return formatRate(value);
  if (format === "yesno") return value ? "Yes" : "No";
  return String(value);
}

/* What goes in the label column under the field name — the unit, since it has
   left the value. */
const UNIT = {
  percent: "percent, two decimal places",
  count: "whole number",
  yesno: "yes or no",
  text: "narrative",
};

function CopyButton({ text }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        } catch {
          /* Blocked, or an insecure origin. The value is selectable text on
             the page either way, which is the state this button is a shortcut
             for rather than a replacement of. */
        }
      }}
      className={[
        "inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-data",
        "transition-colors duration-quick ease-out-soft",
        done
          ? "text-step-done-text"
          : "text-ink-faint hover:bg-surface-alt hover:text-action",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        /* Never printed. A "Copy" affordance on paper is ink spent on
           something nobody can press. */
        "print:hidden",
      ].join(" ")}
      aria-label={done ? "Copied" : `Copy ${text}`}
    >
      {done ? (
        <>
          <CheckIcon size={12} />
          Copied
        </>
      ) : (
        "Copy"
      )}
    </button>
  );
}

function SheetRow({ field, copy }) {
  const text = plain(field);

  return (
    <tr className="border-t border-line-soft align-top">
      {/* ACEN's field number. The only vocabulary this screen and their form
          share, and what makes the two readable line for line. */}
      <td className="w-10 px-4 py-3 text-data tabular-nums text-ink-faint">
        {field.n}
      </td>

      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-sm text-ink">{field.label}</span>
          <SourceBadge source={field.source} />
        </div>
        <PeriodLine period={field.period} />
        <span className="mt-1 block text-data text-ink-faint">
          {UNIT[field.format]}
        </span>
      </td>

      <td className="whitespace-nowrap px-4 py-3 text-right">
        {text === null ? (
          <span className="text-data text-ink-faint">
            {field.state === "notApplicable" ? "Not applicable" : "Not entered"}
          </span>
        ) : (
          <div className="inline-flex items-center gap-2">
            {copy && field.format !== "text" && <CopyButton text={text} />}
            <span
              className={[
                "font-mono tabular-nums",
                field.format === "text"
                  ? "max-w-80 whitespace-normal text-left font-sans text-data text-ink-2"
                  : "text-h3 text-ink",
              ].join(" ")}
            >
              {text}
            </span>
          </div>
        )}
      </td>
    </tr>
  );
}

export default function AcenSheet({ worksheet, copy = false }) {
  const { type, fields, summary } = worksheet;

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line bg-surface-sunk px-5 py-4">
        <h2 className="text-h3 text-ink">
          {type.acen} program
          <span className="ml-2 text-data font-normal text-ink-muted">
            {type.label}
          </span>
        </h2>
        <span className="text-data text-ink-muted">
          {summary.settled} of {summary.total} settled
        </span>
      </header>

      <table className="w-full border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          {type.acen} program — the fourteen fields ACEN asks for, in order
        </caption>
        <tbody>
          {fields.map((field) => (
            <SheetRow key={field.key} field={field} copy={copy} />
          ))}
        </tbody>
      </table>
    </section>
  );
}

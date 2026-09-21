import { formatRate } from "./acenReport";

/* ============================================================================
   THE WORKSHEET'S VOCABULARY — five small pieces, used on three screens
   ----------------------------------------------------------------------------
   #35 fills the worksheet in, #37 prints it for copying, #38 shows what was
   filed. All three draw the same fourteen fields, so all three have to say
   "computed" and "as of October 13" and "Yes" in exactly the same words and
   exactly the same shapes.

   🔑 Three spellings of one badge is how a reader stops trusting the badge. If
   the draft says 🖥️ Computed and the archive says "calculated", somebody has
   to work out whether those are the same claim — on the screens whose whole
   job is to say where a number came from.

   `pieces.jsx` in `screens/dev` makes the same argument for the developer
   guide, and this file is the same idea one menu over.
   ========================================================================= */

/* ── WHERE A FIGURE CAME FROM ────────────────────────────────────────────
   Four sources, and the badge is the most load-bearing thing on the
   worksheet. `UNDERSTANDING.md` §11: "Label every field by source — computed
   / configured / external / entered. This is what makes the report
   trustworthy and auditable."

   ⚠️ COLOUR CARRIES NOTHING ON ITS OWN. Each badge is a word plus a glyph,
   and they stay legible printed in grey — #37 exists to be printed, and a
   status told only in colour is a status a printed page does not have.

   🔑 And the four are NOT four colours. Computed is the only one drawn in the
   action wash, because it is the only one the product can defend: everything
   else is somebody's typing, a target, or another organisation's figure. Four
   equally coloured badges would say the four kinds of answer are equally
   sound, which is the one thing this screen must not say. */
const SOURCES = {
  computed: {
    glyph: "🖥️",
    label: "Computed",
    hint: "Counted from the college's own records",
    className: "border-action-edge bg-action-wash text-action",
  },
  config: {
    glyph: "⚙️",
    label: "Target",
    hint: "Set by the faculty, reused each year",
    className: "border-line bg-surface-sunk text-ink-2",
  },
  external: {
    glyph: "🌐",
    label: "External",
    hint: "Published by the Alabama Board of Nursing",
    className: "border-line bg-surface-sunk text-ink-2",
  },
  entered: {
    glyph: "✍️",
    label: "Entered",
    hint: "Typed by staff — nothing computes this",
    className: "border-line bg-surface-sunk text-ink-2",
  },
};

export function SourceBadge({ source }) {
  const spec = SOURCES[source];
  if (!spec) return null;

  return (
    <span
      title={spec.hint}
      className={[
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5",
        "text-micro uppercase",
        spec.className,
      ].join(" ")}
    >
      <span aria-hidden="true" className="text-[10px] leading-none">
        {spec.glyph}
      </span>
      {spec.label}
    </span>
  );
}

export const sourceHint = (source) => SOURCES[source]?.hint ?? "";

/* ── WHICH CLOCK THIS FIGURE IS ON ───────────────────────────────────────
   The line that replaces the date picker this report cannot have. Kind and
   window, printed under the label, on every field that has a period.

   ⚠️ Fields 3, 4, 7, 10, 11, 13 and 14 have NO period and print nothing here.
   That is correct and it is not an omission: an ELA is not drawn from a
   window, and a Yes/No verdict inherits the period of the rate it judges. A
   line reading "—" on half the form would teach a reader to stop reading the
   ones that say something. */
export function PeriodLine({ period }) {
  if (!period) return null;

  return (
    <span className="mt-1 block text-data text-ink-muted">
      <span className="text-ink-faint">{period.kind}</span>
      {" · "}
      {period.label}
      {period.qualifier ? `, ${period.qualifier}` : ""}
      {period.assumed ? (
        <span
          title="ACEN does not name this period. It follows the completion year — open question 13."
          className="ml-1.5 text-warn-500"
        >
          assumed
        </span>
      ) : null}
    </span>
  );
}

/* ── A VALUE, IN ACEN'S OWN FORMAT ───────────────────────────────────────
   🟢 Rates to two decimal places, no percent symbol. Counts as whole numbers.

   ⚠️ THE % SIGN IS DRAWN OUTSIDE THE FIGURE, in faint ink, and it is not part
   of what gets copied. ACEN's form rejects the symbol — "Do NOT try and enter
   the % symbol" — so a reader copying `92.00%` off this screen into their
   portal would have the entry bounced. But a bare `92.00` beside a bare `28`
   is unreadable, and a form where you cannot tell a rate from a count is
   worse than one that needs a character deleted.

   So the symbol is there to be read and marked `aria-hidden`, and #37 — the
   screen built for copying — drops it entirely. */
export function FieldValue({ field, size = "normal" }) {
  const { value, format, state } = field;

  const type =
    size === "large" ? "text-h1 font-bold" : "text-h3 tabular-nums";

  if (value === null || value === undefined || value === "") {
    return (
      <span className={[type, "text-ink-faint"].join(" ")}>
        {state === "notApplicable" ? "Not applicable" : "—"}
      </span>
    );
  }

  if (format === "yesno") {
    return <VerdictPill met={value} />;
  }

  if (format === "text") {
    return <span className="text-sm text-ink">{value}</span>;
  }

  if (format === "percent") {
    return (
      <span className={[type, "text-ink"].join(" ")}>
        {formatRate(value)}
        <span aria-hidden="true" className="ml-0.5 text-sm text-ink-faint">
          %
        </span>
      </span>
    );
  }

  return <span className={[type, "text-ink"].join(" ")}>{value}</span>;
}

/* ── THE YES/NO VERDICT ──────────────────────────────────────────────────
   🟢 ACEN's repeating mechanic: "Answer Yes / No: was the actual rate at or
   above the ELA for the reporting period?"

   🔑 A MISS IS NOT AN ERROR, and the colour has to say so. The obvious build
   paints No in the danger red this product reserves for a withdrawal or a
   failed course. It is wrong: a programme below its ELA has a result to
   explain and an action plan to write, which is exactly what ACEN's follow-up
   questions are for. Red would make the form read as though the college had
   done something wrong by reporting honestly, and the pressure that puts on a
   figure somebody is about to type is the last thing this screen should add.

   So No is drawn in the warn amber the product uses for "this needs
   attention" — the same register as an Incomplete grade. */
export function VerdictPill({ met }) {
  if (met === null || met === undefined) {
    return <span className="text-h3 text-ink-faint">—</span>;
  }

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
        "text-data font-medium",
        met
          ? "border-step-done-edge/40 bg-step-done-fill text-step-done-text"
          : "border-warn-500/40 bg-warn-50 text-warn-600",
      ].join(" ")}
    >
      <span aria-hidden="true">{met ? "✓" : "!"}</span>
      {met ? "Yes — at or above" : "No — below the target"}
    </span>
  );
}

/* ── WHAT IS STILL OUTSTANDING ───────────────────────────────────────────
   Two states with one shape, and the distinction is the whole reason both
   exist. `acenReport.js`:

       missing    nobody has told us. Somebody can fix this now
       blocked    cannot be answered until another field is. Nobody can fix
                  this directly, and it clears itself

   ⚠️ A blocked field shown as missing sends a Director looking for a box to
   type in that is not there. So blocked says WHICH field it waits on, and it
   is drawn quieter than missing — it is not work, it is a consequence. */
export function StateNote({ field }) {
  if (field.state === "missing") {
    return (
      <span className="inline-flex items-center gap-1.5 text-data text-warn-600">
        <span aria-hidden="true">●</span>
        Not yet entered
      </span>
    );
  }

  if (field.state === "blocked") {
    return (
      <span className="text-data text-ink-faint">
        Waiting on {field.blockedBy}
      </span>
    );
  }

  if (field.state === "provisional") {
    return (
      <span className="inline-flex items-center gap-1.5 text-data text-warn-600">
        <span aria-hidden="true">●</span>
        Provisional — see the note
      </span>
    );
  }

  return null;
}

/* ── THE SIX GLYPHS THE WORKSHEET COUNTS BY ──────────────────────────────
   Used on #34's list rows and #37's readiness line: how much of a worksheet
   is settled, in one bar, without printing fourteen states.

   ⚠️ NOT A PERCENTAGE. "57% complete" on an accreditation form invites
   somebody to submit at 90 and reads as progress on a task rather than as a
   count of unanswered questions. A fraction — "9 of 14 settled" — cannot be
   rounded up in the reader's head. */
export function SettledBar({ summary }) {
  const { total, settled } = summary;

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-1.5 w-24 overflow-hidden rounded-full bg-surface-alt"
      >
        <span
          className="h-full rounded-full bg-action transition-[width] duration-panel ease-out-soft"
          style={{ width: `${(settled / total) * 100}%` }}
        />
      </span>
      <span className="text-data tabular-nums text-ink-2">
        {settled} of {total} settled
      </span>
    </span>
  );
}

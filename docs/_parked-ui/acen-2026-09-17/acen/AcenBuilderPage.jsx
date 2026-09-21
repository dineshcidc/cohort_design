import { useState } from "react";
import Alert from "../../../components/ui/Alert";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { fieldClass } from "../../../components/ui/Field";
import { ChevronDownIcon, ChevronRightIcon } from "../../../components/icons";
import { ELA_MAX, ELA_MIN, PROGRAM_TYPES, RATE_FORMAT, programTypeById } from "../../../config/acen";
import { REPORT_YEARS } from "./acenPeriods";
import { acenWorksheet, formatRate } from "./acenReport";
import { FieldValue, PeriodLine, SettledBar, SourceBadge, StateNote } from "./acenPieces";
import FieldTrace from "./FieldTrace";
import { setEla, setEntered, submissionFor, useAcen } from "./acenStore";
import { seedAcen } from "./acenSeed";

seedAcen();

/* ============================================================================
   SCREEN #35 — ACEN REPORT BUILDER
   ----------------------------------------------------------------------------
   The screen this menu exists for. Fourteen fields for one program type in one
   year, each labelled with its own period and its own source, each traceable
   where it can be, and each validated against ACEN's own rules.

   ── 🔑 IT IS A WORKSHEET, NOT A FORM ────────────────────────────────────
   The distinction decides almost everything below it. A form is a set of
   questions you answer. This is mostly a set of answers you CHECK — eight of
   the fourteen the product computes or holds, and the reader's job on those is
   to satisfy themselves the figure can be defended, not to supply it.

   So the computed fields are as prominent as the entered ones and not less so,
   they carry a trace, and they carry the definition they were counted under.
   A build that drew only the six inputs and summarised the rest would be
   asking a Director to sign her name to numbers she was shown in a summary.

   ── FOUR SECTIONS, AND THEY ARE ACEN'S OWN ──────────────────────────────
   Enrolment, then the three outcomes in the order the source lists them:
   completion, licensure, job placement. #37 prints the same fourteen in the
   same order, so a reader can hold the two side by side. 🔴 §12 question 20
   asks whether ACEN's submission is a portal; if it is, that ordering is the
   single most valuable property either screen has.

   ── ⚠️ EVERY EDITABLE FIELD IS AN OPEN INPUT, NOT A CLICK-TO-EDIT ───────
   Considered and rejected. An ELA shown as text until clicked reads as a
   figure the product owns, and it is the opposite — it is the faculty's
   number, revised after review, and the whole reason it moved off
   `config/acen.js` on 2026-09-17. A field that looks read-only teaches people
   it cannot be changed, which is exactly the belief the Settings decision
   accidentally created and this screen exists to undo.

   The computed fields are text, because they genuinely cannot be typed into.
   That contrast — boxes you can fill, figures you cannot — is doing the same
   work as the source badge, one channel over.

   ── THE PROGRAM TYPE IS IN THE URL ──────────────────────────────────────
   `#/reports/acen/2026/practical`, not a tab in state. #10 settled this for
   the cohort tabs and the reason is the same: it survives a refresh and it can
   be linked, which is what somebody comparing the two halves of a report
   actually needs. `Tabs.jsx` is not used here because it is `onChange`-driven
   and these are links — a segmented control of anchors, styled to match.
   ========================================================================= */

/* ── ACEN'S NUMBER FORMAT, ENFORCED AT THE INPUT ─────────────────────────
   🟢 Accepted: `XX` · `X.XX` · `XX.XX` · `XX.X`. Rejected: `0.XX` and `XX%`.

   🔑 `0.92` GETS ITS OWN MESSAGE, and this is the validation that earns the
   whole panel. It is not a typo — it is what you get when a rate is copied out
   of a spreadsheet, and it is the single most likely wrong value to reach this
   form. A generic "out of range" would send somebody looking for a bigger
   number without telling them the one they have is right and the format is
   wrong.

   ⚠️ And it is REJECTED, never corrected. A product that quietly read 0.92 as
   92 would be guessing at a figure destined for an accreditor — `config/acen.js`
   states the same rule and this is where it bites. */
function rateError(text, { min = 0, label = "rate" } = {}) {
  const value = text.trim();
  if (value === "") return null;

  if (value.includes("%")) return "No % symbol — ACEN's form rejects it.";

  if (!RATE_FORMAT.pattern.test(value))
    return "Digits only, up to two decimal places.";

  const n = Number(value);

  if (n > 0 && n < 1)
    return `That looks like a decimal fraction. ACEN wants ${(n * 100).toFixed(0)}, not ${value}.`;

  if (n > 100) return "A rate cannot exceed 100.";
  if (n < min) return `ACEN's lower bound for this field is ${min}.`;

  return null;
}

function countError(text, { max, maxLabel } = {}) {
  const value = text.trim();
  if (value === "") return null;

  if (!/^\d+$/.test(value)) return "Whole numbers only.";
  /* Containment is checked on the worksheet rather than here as well, so the
     message can name both figures — but the input catches it first, while the
     cursor is still in the box. */
  if (max !== null && max !== undefined && Number(value) > max)
    return `Cannot exceed ${maxLabel} (${max}).`;

  return null;
}

/* ── ONE INPUT ───────────────────────────────────────────────────────────
   Narrow, right-aligned, monospaced. A rate and a count are both figures read
   against other figures in a column, and `tabular-nums` is what lets 8 and 88
   line up on the digit — the rule every table in this product keeps, applied
   to the boxes that feed them. */
function ValueInput({ value, onChange, error, suffix, width = "w-28", ...rest }) {
  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          className={[
            fieldClass({ filled: value !== "", invalid: Boolean(error), mono: true }),
            width,
            "text-right tabular-nums",
          ].join(" ")}
          {...rest}
        />
        {suffix && (
          <span aria-hidden="true" className="text-sm text-ink-faint">
            {suffix}
          </span>
        )}
      </div>

      {error && (
        <p className="max-w-64 text-right text-data text-danger-600">{error}</p>
      )}
    </div>
  );
}

/* ── ONE FIELD ───────────────────────────────────────────────────────────
   Left: what ACEN is asking, which clock it is on, and what the figure means.
   Right: the answer, or the box to put one in.

   ⚠️ The ACEN field number is printed and it is not decoration. A reader
   working between this screen and ACEN's own form needs the two to be
   line-for-line referenceable, and "field 11" is the only vocabulary the two
   share — our label is our wording of their question. */
function FieldRow({ field, year, typeId, submitted }) {
  const [open, setOpen] = useState(false);

  const editable = !submitted && field.editable;

  return (
    <div className="border-t border-line-soft px-5 py-5 first:border-t-0">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        {/* ── WHAT IS BEING ASKED ──────────────────────────────────── */}
        <div className="min-w-0 flex-1 basis-80">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span
              aria-hidden="true"
              className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-surface-alt text-micro tabular-nums text-ink-muted"
            >
              {field.n}
            </span>
            <span className="text-sm font-medium text-ink">{field.label}</span>
            <SourceBadge source={field.source} />
          </div>

          <PeriodLine period={field.period} />

          {/* 🔴 An open client question, carried on the field it affects
              rather than collected on a page nobody opens. #44 does the same
              with its version-history tab: the caveat belongs where the work
              is. */}
          {field.queried && (
            <p className="mt-2 max-w-prose text-data leading-relaxed text-warn-600">
              {field.queried}
            </p>
          )}

          {field.note && (
            <p className="mt-2 max-w-prose text-data leading-relaxed text-ink-muted">
              {field.note}
            </p>
          )}

          {/* ── THE COLLEGE'S OWN NUMBER, BESIDE THE BOARD'S ───────────
              §5.1: hold both, and do not confuse them. Drawn as a quiet line
              under the field rather than as a second figure beside it —
              putting two rates at the same size would be inviting somebody to
              copy whichever one is closer to the cursor. */}
          {field.crossCheck && field.crossCheck.ours !== null && (
            <p className="mt-2 text-data text-ink-muted">
              The college’s own tracking, from the Board’s{" "}
              {field.crossCheck.publication} report, gives{" "}
              <span className="font-mono tabular-nums text-ink-2">
                {formatRate(field.crossCheck.ours)}%
              </span>
              . A cross-check, not the figure ACEN asks for.
            </p>
          )}

          {/* ── 🔑 THE TRACE TOGGLE — SCREEN #36 ───────────────────────
              Only on a field with rows behind it. A computed figure that
              cannot be opened would be a claim with no evidence, which is the
              one thing "defensible" cannot survive.

              ⚠️ The label says what will appear, not what the control does.
              "Show how this was counted" tells somebody who has never pressed
              it what they will get; "Details" tells them nothing and "Trace"
              is our word for it, not theirs. */}
          {field.trace && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={[
                "mt-3 inline-flex items-center gap-1.5 rounded-sm text-data font-medium",
                "text-action transition-colors duration-quick ease-out-soft hover:text-action-hover",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              ].join(" ")}
            >
              <span aria-hidden="true">
                {open ? <ChevronDownIcon size={14} /> : <ChevronRightIcon size={14} />}
              </span>
              {open ? "Hide the working" : "Show how this was counted"}
            </button>
          )}
        </div>

        {/* ── THE ANSWER ───────────────────────────────────────────── */}
        <div className="flex shrink-0 flex-col items-end gap-2">
          {editable ? (
            <Editor field={field} year={year} typeId={typeId} />
          ) : (
            <FieldValue field={field} />
          )}

          <StateNote field={field} />

          {/* An ELA still sitting on its config default is not a figure the
              faculty have given. 🔴 Q22 is open, and until it comes back every
              untouched target has to say so — a placeholder convincing enough
              to look real is the kind that survives into a submission. */}
          {field.unconfirmed && (
            <span
              title="Placeholder from configuration. The faculty have not confirmed a target — client question 22."
              className="text-data text-warn-600"
            >
              Not confirmed by faculty
            </span>
          )}
        </div>
      </div>

      {open && <FieldTrace trace={field.trace} label={field.label} />}
    </div>
  );
}

/* ── THE EDITOR FOR ONE FIELD ────────────────────────────────────────── */
function Editor({ field, year, typeId }) {
  const spec = field.editable;

  if (spec.kind === "ela") {
    const text = field.value === null ? "" : String(field.value);
    const error = rateError(text, { min: ELA_MIN });

    return (
      <ValueInput
        value={text}
        suffix="%"
        aria-label={`${field.label}, percent`}
        error={error}
        max={ELA_MAX}
        onChange={(next) => {
          /* Stored as a NUMBER once it is valid, and cleared to the config
             default when the box is emptied — `setEla(…, null)` is the honest
             undo for a field that has a value even when nobody has touched
             it. An invalid keystroke is left in the box and not committed, so
             the verdict above does not flicker while somebody types. */
          if (next.trim() === "") return setEla(year, typeId, spec.outcome, null);
          if (rateError(next, { min: ELA_MIN })) return;
          setEla(year, typeId, spec.outcome, Number(next));
        }}
      />
    );
  }

  if (spec.kind === "rate") {
    const text = field.value === null ? "" : String(field.value);

    return (
      <ValueInput
        value={text}
        suffix="%"
        aria-label={`${field.label}, percent`}
        error={rateError(text)}
        onChange={(next) => setEntered(year, typeId, spec.field, next)}
      />
    );
  }

  if (spec.kind === "count") {
    const text = field.value === null ? "" : String(field.value);
    const maxLabel =
      spec.field === "employed" ? "the number who responded" : "the graduate count";

    return (
      <ValueInput
        value={text}
        width="w-24"
        aria-label={field.label}
        inputMode="numeric"
        error={countError(text, { max: field.max, maxLabel })}
        onChange={(next) => setEntered(year, typeId, spec.field, next)}
      />
    );
  }

  /* Free text — the follow-up narrative. Full width under the label rather
     than in the right column: a paragraph squeezed into the space a
     percentage occupies is a box nobody writes in. */
  return (
    <textarea
      rows={3}
      value={field.value}
      aria-label={field.label}
      placeholder={
        field.state === "missing"
          ? "Required — the rate is below the target."
          : "Optional."
      }
      onChange={(e) => setEntered(year, typeId, spec.field, e.target.value)}
      className={[
        fieldClass({ filled: field.value !== "" }),
        "h-auto w-80 max-w-full py-2.5 leading-relaxed",
      ].join(" ")}
    />
  );
}

/* ── ONE OUTCOME ─────────────────────────────────────────────────────────
   A heading, an optional warning, and its fields. The three outcomes have the
   same internal shape — rate, target, verdict, follow-up — which is 🟢 ACEN's
   own repeating structure and the thing that makes a fourteen-field form
   learnable after the first block. */
function Block({ title, blurb, fields, warning, year, typeId, submitted }) {
  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="border-b border-line bg-surface-sunk px-5 py-4">
        <h2 className="text-h3 text-ink">{title}</h2>
        {blurb && <p className="mt-1 max-w-3xl text-data text-ink-muted">{blurb}</p>}
      </header>

      {warning && <div className="px-5 pt-5">{warning}</div>}

      {fields.map((field) => (
        <FieldRow
          key={field.key}
          field={field}
          year={year}
          typeId={typeId}
          submitted={submitted}
        />
      ))}
    </section>
  );
}

export default function AcenBuilderPage({ year, typeId }) {
  const store = useAcen();

  const numericYear = Number(year);
  const type = programTypeById(typeId);

  /* An address somebody typed, or a link from a year we no longer hold. Says
     which years exist rather than only that this one does not — the same
     courtesy #14's not-found state extends. */
  if (!type || !REPORT_YEARS.includes(numericYear)) {
    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: "ACEN", href: "#/reports/acen" },
            { label: "Not found" },
          ]}
        />
        <Alert tone="warn" title="No such worksheet" live={false}>
          The ACEN report covers {REPORT_YEARS.join(" and ")}, for the Associate
          and Practical programs.{" "}
          <a href="#/reports/acen" className="font-medium underline">
            Back to the report list
          </a>
          .
        </Alert>
      </>
    );
  }

  const worksheet = acenWorksheet(store, numericYear, typeId);
  const submission = submissionFor(store, numericYear);
  const submitted = Boolean(submission);

  const at = (n) => worksheet.fields.find((f) => f.n === n);
  const between = (from, to) =>
    worksheet.fields.filter((f) => f.n >= from && f.n <= to);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Reports", href: "#/reports" },
          { label: "ACEN Annual Report", href: "#/reports/acen" },
          { label: `${numericYear} · ${type.acen}` },
        ]}
      />

      {/* ── THE HEAD ───────────────────────────────────────────────────── */}
      <header className="rounded-lg border border-line bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <h1 className="text-h1 font-bold text-ink">
              {numericYear} ACEN Annual Report
            </h1>
            <p className="mt-1 text-sm text-ink-2">
              {type.acen} program · {type.label}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2.5">
            <SettledBar summary={worksheet.summary} />
            {!submitted && (
              <a
                href={`#/reports/acen/${numericYear}/preview`}
                className="text-sm font-medium text-action hover:text-action-hover hover:underline"
              >
                Review and submit →
              </a>
            )}
          </div>
        </div>

        {/* ── THE OTHER PROGRAM TYPE ───────────────────────────────────
            🔑 A segmented control of LINKS, because the program type is in the
            address. Both are always shown, including the one you are on —
            ACEN takes both halves in one submission, and a reader who cannot
            see that there is a second half will file one.

            ⚠️ Not `Tabs.jsx`. That component is `onChange`-driven and these
            are anchors; wiring a hash assignment into its callback would give
            us a control that looks like a link, is not one, and cannot be
            middle-clicked. */}
        <nav
          aria-label="Program type"
          className="mt-5 inline-flex rounded-field border border-line p-0.5"
        >
          {PROGRAM_TYPES.map((other) => {
            const current = other.id === typeId;
            return (
              <a
                key={other.id}
                href={`#/reports/acen/${numericYear}/${other.id}`}
                aria-current={current ? "page" : undefined}
                className={[
                  "rounded-[6px] px-3.5 py-1.5 text-sm transition-colors duration-quick ease-out-soft",
                  current
                    ? "bg-action text-ink-invert"
                    : "text-ink-2 hover:bg-surface-sunk hover:text-ink",
                ].join(" ")}
              >
                {other.acen}
              </a>
            );
          })}
        </nav>
      </header>

      {/* ── A FILED YEAR IS READ-ONLY, AND IT SAYS WHY ─────────────────
          Not hidden and not redirected. Somebody arriving here from a link in
          an email wants to see the 2025 worksheet; what they must not be able
          to do is change a figure that has already gone to an accreditor. The
          inputs are gone rather than disabled — a greyed box implies the state
          is temporary. */}
      {submitted && (
        <Alert tone="info" title="This report has been submitted" live={false}>
          Filed {new Date(submission.at).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}{" "}
          by {submission.by}. The figures below are live and may have moved
          since.{" "}
          <a
            href={`#/reports/acen/archive/${submission.id}`}
            className="font-medium underline"
          >
            See exactly what was filed
          </a>
          .
        </Alert>
      )}

      {/* ── 🟢 ACEN'S CONTAINMENT RULE, WHERE IT CAN BE EXPLAINED ──────
          ③ ≤ ② ≤ ①, stated in the source with a warning attached. Raised at
          the top of the page as well as caught at the input, because a reader
          who has scrolled past the placement block needs to know there is
          something wrong down there — and because the message here can name
          both figures, which an error under a box cannot. */}
      {worksheet.containment.length > 0 && (
        <Alert tone="danger" title="These counts cannot all be right">
          <ul className="list-disc space-y-1 pl-4">
            {worksheet.containment.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Alert>
      )}

      {/* ── 1 · ENROLMENT ───────────────────────────────────────────── */}
      <Block
        title="Enrollment"
        blurb="An unduplicated head count of everybody studying in this program, taken on one day."
        fields={[at(1)]}
        year={numericYear}
        typeId={typeId}
        submitted={submitted}
      />

      {/* ── 2 · PROGRAM COMPLETION ──────────────────────────────────── */}
      <Block
        title="Program completion rate"
        blurb="The share of students who finished inside the advertised program length — on time — measured against the headcount at census."
        fields={between(2, 5)}
        year={numericYear}
        typeId={typeId}
        submitted={submitted}
      />

      {/* ── 3 · LICENSURE ───────────────────────────────────────────── */}
      <Block
        title="Licensure examination pass rate"
        blurb="First-time NCLEX takers in the calendar year, as the Alabama Board of Nursing publishes it."
        fields={between(6, 8)}
        year={numericYear}
        typeId={typeId}
        submitted={submitted}
      />

      {/* ── 4 · JOB PLACEMENT ───────────────────────────────────────── */}
      <Block
        title="Job placement rate"
        blurb="Three counts, nested: graduates, then the ones who answered, then the ones who reported a nursing role. The rate divides the third by the second."
        fields={between(9, 14)}
        year={numericYear}
        typeId={typeId}
        submitted={submitted}
        /* ── 🔴 THE ONE GENUINELY MISSING PROCESS ───────────────────
            §6.1: "Nothing in any client material we have seen tracks this."
            Not a missing value — a missing PROCESS, and the difference is what
            a Director needs to hear. Raised once, at the top of the block,
            rather than three times on three empty fields: three identical
            warnings read as a rendering fault, and the thing being said is one
            thing.

            ⚠️ It says what would have to happen, not just that something is
            absent. A warning that names no action is a warning somebody
            dismisses. */
        warning={
          worksheet.surveyMissing ? (
            <Alert tone="warn" title="No graduate follow-up has been recorded" live={false}>
              These two counts come from contacting graduates after they leave —
              a process nothing in the college’s current records supports. ACEN
              needs both before the rate can be reported, and the rate divides
              by the second, so a low response makes the figure easier to meet
              rather than harder.
            </Alert>
          ) : null
        }
      />
    </>
  );
}

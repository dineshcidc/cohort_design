import { useState } from "react";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import {
  AlertIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  EyeIcon,
} from "../../../components/icons";
import { expectedLevelReason } from "../../../config/acen";
import { acenProgrammeTypes, acenYearRows } from "./acenYears";
import { acenFigures, acenPeriods } from "./acenFigures";
import AcenGeneralPage from "./AcenGeneralPage";
import {
  useAcenState,
  worksheetFor,
  updateWorksheet,
  updateNested,
} from "./acenStore";

/* ============================================================================
   ACEN SCREEN 2 — THE WORKSHEET · COMPLETE
   ----------------------------------------------------------------------------
   `#/reports/acen/2026/adn`. The page this whole menu exists for.

     ✅ A  the figures THIS APP COUNTS      enrolment · completion · graduates
     ✅ B  the figures BETTY TYPES          the Board's pass rate, two survey
                                           counts, the faculty's targets, and
                                           the verdict under each
     ✅ C  click a figure, the working opens underneath it

   ── 🔴 STEP B RESTRUCTURED THE PAGE, AND IT HAD TO ──────────────────────
   Step A put its three counted figures in one panel headed "Counted from the
   college's own records", which separated them from everything else by SOURCE.
   That was the wrong axis, and step B is where it breaks: the completion rate
   is counted, the target it is judged against is set by faculty, and the
   verdict is neither — and the whole point of ACEN's form is that those three
   are read TOGETHER.

   `acen.md` §3 has the shape and it is the same for every outcome:

       target  →  what actually happened  →  did we meet it  →  if not, why

   Split by source, Betty cannot answer "did we hit 70%?" without reading two
   panels. So the page is now FOUR CARDS, one per thing ACEN asks about, and
   the source is marked on each figure instead — which is what §4 asked for in
   the first place:

       Counted here          the app worked it out, and can show the working
       From the Board        the Alabama Board of Nursing published it
       From your faculty     the nursing faculty agreed it at a meeting
       From your graduates   somebody has to contact them and ask

   ⚠️ Without that marking, Betty reads fourteen numbers as "the app said so",
   and when ACEN asks her to stand behind one she cannot. `acen.md` §4 calls
   this the single most important thing this menu does.

   ── 🔴 AND THE TAGS SAY WHERE, NEVER WHO TYPES — Dinesh, 2026-09-21 ─────
   Two of them used to read "You enter" and "Set by faculty", and Dinesh caught
   what that does: "betty avanga kitta answer vangi than enter panuvanga la" —
   BETTY TYPES ALL OF THEM. She opens the faculty's file and types 70; she
   opens the Board's email and types 78.26. "You enter" marked one field as
   hers when every typed field is hers, so the tag was answering a question
   nobody asked and getting it wrong.

   🔑 What she actually needs to know is WHICH DRAWER TO OPEN. So every tag now
   names a source and nothing else, and the set reads as one sentence:

       where does this number come from?

   ⚠️ "From your graduates" used to carry a second payload — it was "the only
   one naming a source that does not exist yet". That is no longer true, and
   the tag is better for it: all four now name a source that really exists, so
   the set reads as one question with four honest answers rather than three
   answers and an apology.

   ── 🔴 JOB PLACEMENT — WE HAD THIS BACKWARDS UNTIL 2026-09-22 ───────────
   This block read: "Job placement is not a blank field. It is a JOB NOBODY
   DOES — the college does not survey its graduates, and Betty's workbook has
   no column for it." Card 4 said so on screen, in a warn band, at length.

   🟢 IT WAS WRONG, AND BETTY'S ANSWER TO QUESTION 8 IS THE WHOLE STORY:
   students complete a pre-employment survey at graduation and give their
   personal email addresses on it, and SIX MONTHS LATER the Director of Nursing
   Programs emails them to verify employment. There is a process. It has an
   owner and a schedule. We had told her there was nothing.

   🔴 SO THE REAL RISK MOVED, AND IT IS SHARPER THAN THE OLD ONE. There are
   TWO surveys, and only the second one answers ACEN. The first is taken on
   graduation day and 98% of students have a contingent offer by then — a
   number that is high, close to hand, and the wrong one. Typing it here would
   put a placement rate on a regulator's form drawn from job OFFERS rather than
   verified employment, and nothing downstream could tell.

   🔑 So card 4 still opens with a line, and it still says something the fields
   cannot. It just says which survey, instead of saying there isn't one.

   ── 🔴 THE TARGETS ARE FILLED IN NOW — BETTY ANSWERED, 2026-09-22 ───────
   This block used to say they were empty on purpose: "the design sketch had
   70, 80 and 85 … nobody has told us what they are … three invented numbers on
   a regulator's form that no faculty meeting agreed to is not a placeholder,
   it is a fabrication." That held for exactly as long as the questions were
   open.

   🟢 Questions 3, 4 and 5 came back, and the sketch was wrong on two of the
   three: completion is 50, not 70, and job placement is 85 for ADN but 20 for
   PN. Guessing would have shipped two wrong targets on a regulator's form —
   which is the case for having left them blank, arriving a week late.

   🔑 They come from `config/acen.js`, not from this file. A target is the most
   college-specific number in the module, the next institution has its own, and
   the field stays editable so a faculty meeting that moves one does not need a
   developer. Clearing a box still writes `null`, and `null` still means
   "nobody has said" everywhere that reads it.
   ========================================================================= */

/* ── WHERE A FIGURE CAME FROM ────────────────────────────────────────────
   Two treatments, not four. `counted` takes the primary because it is the
   app's own voice — the one kind of figure this product can prove — and the
   other three are neutral, with the WORD carrying which is which.

   🔑 Four tinted variants would have meant inventing three colours whose only
   job is to be told apart, on a page that already warns against colour
   carrying meaning alone. The distinction that matters is binary: did this
   app work it out, or did a person or another body provide it. */
const SOURCES = {
  counted: { label: "Counted here", tone: "action" },
  board: { label: "From the Board", tone: "neutral" },
  faculty: { label: "From your faculty", tone: "neutral" },
  graduates: { label: "From your graduates", tone: "neutral" },

  /* 🔴 THE PLACEMENT RATE IS NOT "COUNTED HERE", AND IT WORE THAT TAG FOR
     ten minutes. The app does the division, so the instinct is to mark it the
     same as completion — but completion rests on the college's own records
     and this rests on two numbers somebody typed. Wearing the primary-tinted
     tag would let the weakest figure on the page borrow the authority of the
     strongest, on the page built to keep exactly that from happening. */
  derived: { label: "Worked out above", tone: "neutral" },
};

function SourceTag({ kind }) {
  const source = SOURCES[kind];
  if (!source) return null;

  return (
    <span
      className={[
        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-micro font-medium uppercase",
        source.tone === "action"
          ? "bg-action-wash text-action ring-1 ring-action-edge ring-inset"
          : "bg-surface-alt text-ink-muted",
      ].join(" ")}
    >
      {source.label}
    </span>
  );
}

/* ── THE VALUE COLUMN IS ONE WIDTH, COUNTED OR TYPED ─────────────────────
   🔑 The strongest thing on this page. Every figure — the ones the app worked
   out and the ones Betty types — hangs from the same column on the right, so
   her eye runs down ONE line instead of hunting for each value at a different
   indent. It is also what makes the two kinds comparable at a glance: an
   input sitting exactly where a counted figure sits reads as the same kind of
   fact, filled in a different way.

   ⚠️ 128px until the "Show working" badge arrived under the counted figures
   and needed about 120 of them. Widened here rather than letting that one
   badge set its own width — the column is the alignment, and a control
   hanging past it would break the thing it exists for. */
const VALUE_COL = "w-36 shrink-0";

/* ── SMALL TEXT IS 13.5/1.5, NOT 13/1.3 — 2026-09-21 ─────────────────────
   Dinesh: "looks very congested… some eye pain for Betty". The cause was
   `text-data`, which `index.css` defines for "grade cells, IDs, figures" — a
   number face at line-height 1.3. Stacked sentences in it close the gap
   between lines to less than the height of the letters. Every explanatory
   line on this page is `text-sm`. */
const NOTE = "text-sm text-ink-2";

/* ── 🆕 TWO MEASURES IN THE LEFT COLUMN, NOT ONE — 2026-09-23 ────────────
   Everything in the left block used to share one 30rem cap, and the Board's
   hint landed on three lines inside it. Dinesh: *"this text comes 3 lines so
   add max-width little big"*.

   🔑 THE FIX IS TWO MEASURES, BECAUSE THERE ARE TWO KINDS OF TEXT HERE.

     ASK_W   the question. Prose, read straight through, and 30rem is the
             measure that keeps it comfortable. Unchanged.

     SAY_W   the supporting lines — hint, note, reason. These are CHECKED,
             not read through: Betty is confirming one fact, usually "whose
             figure is this". A wider line costs her nothing, and the third
             line it removes costs her a whole extra sweep of the eye.

   ⚠️ NOT "JUST MAKE EVERYTHING WIDER". Widening the question too would make
   the card read as a wall of full-width sentences, and the question is the
   one line on the row that is genuinely prose.

   ⚠️ 42rem IS SIZED AGAINST THE ROW, NOT PICKED FOR LOOKS. 42rem of text plus
   the row's 40px gap plus the 144px value column has to fit inside the card
   on the narrowest desktop this is used on. Widen it further and the value
   column starts wrapping underneath on smaller laptops, which breaks the
   single strongest thing about this page — every figure hanging from one
   column. */
const ASK_W = "max-w-[30rem]";
const SAY_W = "max-w-[42rem]";

function Row({ children, className = "" }) {
  return (
    <div
      /* 🆕 `items-center` — Dinesh, 2026-09-21: "lots of item-start, make
         us item-center align". The left block runs to three lines on some
         rows and one on others, and top-aligned the figure drifted away from
         the question it answers. Centred, the two halves sit on the row's own
         axis whatever the label does — the same correction the sheet's value
         column needed. */
      className={[
        "flex flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-5",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

/* ── ✅ STEP C — THE WORKING, UNDER THE FIGURE ───────────────────────────
   The rows a counted figure was built from, its total, and the arithmetic
   written out. `acen.md` §🅒 is the brief, and its last line is the reason
   this exists at all:

     "Number mattum irundhaa, sodhikka mudiyum. Number + antha vidhi
      irundhaa, NIRUPIKKA mudiyum."

   🔑 A figure a Director can check is not the same as a figure she can
   defend. ACEN may ask in three years where 89.29% came from, and by then the
   person who filed it has forgotten which cohorts were in the window. The
   rows, the total and the rule are the answer.

   ── ⚠️ AND IT OPENS HERE RATHER THAN ON A PAGE OF ITS OWN ───────────────
   `acen.md` again: Betty goes DOWN this worksheet checking fourteen figures
   and opens the working three or four times on the way. A separate screen
   each time means finding her place again each time — and the position she
   loses is the whole reason this is one page. */
const HEAD =
  "whitespace-nowrap px-3 py-2 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-3 py-2.5 align-top";
const NUM = "px-3 py-2.5 text-right font-mono text-sm tabular-nums align-top";

function Working({ columns, rows, totals, equation, note }) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={HEAD}>
                Cohort
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={[HEAD, "text-right"].join(" ")}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-line-soft">
                <td className={CELL}>
                  <span className="block font-mono text-sm text-ink">
                    {row.label}
                  </span>
                  {row.detail && (
                    <span className="mt-0.5 block text-sm text-ink-muted">
                      {row.detail}
                    </span>
                  )}
                </td>
                {columns.map((column) => (
                  <td key={column.key} className={[NUM, "text-ink"].join(" ")}>
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          {/* A real `tfoot`, and the totals are summed from the rows above
              rather than passed down from the headline figure. If the two ever
              disagreed, this table is where it would be visible — which is
              the only place it is any use. */}
          <tfoot>
            <tr>
              <td className={CELL}>
                <span className="text-sm font-medium text-ink">Total</span>
              </td>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={[NUM, "font-bold text-ink"].join(" ")}
                >
                  {totals[column.key]}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* 🔑 THE ARITHMETIC IN ONE LINE. The table shows the rows; this shows
          the RULE applied to them. It is what somebody copies into an email
          when ACEN asks, and it is why the sum is written out rather than
          left for a reader to do from the total row. */}
      {equation && (
        <p className="mt-4 font-mono text-body tabular-nums text-ink">
          {equation}
        </p>
      )}

      {note && (
        <p className="mt-3 flex items-start gap-2 text-sm leading-[1.65] text-ink-2">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint">
            <AlertIcon size={14} />
          </span>
          <span>{note}</span>
        </p>
      )}
    </div>
  );
}

/* ── A FIGURE THIS APP COUNTED ───────────────────────────────────────────
   Question, period, source, the number, and — when there is one — the working
   folded underneath it. The period is part of the figure rather than a
   caption: three numbers on one page drawn from three different windows is the
   trap this module is built around, and a reader who looks away must be able
   to see what each one covers. */
function CountedFigure({ question, period, source = "counted", value, unit, working, note, noteNoWrap, tone, details, detailsId }) {
  const [open, setOpen] = useState(false);
  const expandable = details != null && value != null;

  return (
    <div>
    <Row>
      {/* The cap moved off this wrapper and onto its parts on 2026-09-23 —
          `ASK_W` for the question, `SAY_W` for the note. `min-w-0` went with
          it, so a `noteNoWrap` line makes the row wrap rather than sliding
          out of the card. `TypedField` carries the full reasoning. */}
      <div>
        <p className={[ASK_W, "text-body font-medium text-ink"].join(" ")}>{question}</p>

        <div className={["mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2", ASK_W].join(" ")}>
          <p className="text-sm text-ink-muted">
            <span className="font-medium text-ink-2">{period.kind}</span>
            {" · "}
            {period.label}
          </p>
          <SourceTag kind={source} />
        </div>

        {note && (
          <p
            className={[
              /* 🆕 `leading-[1.65]` — Dinesh, 2026-09-23. See `TypedField`
                 for the reasoning; the two have to match or one card's notes
                 sit tighter than the next card's. */
              "mt-2.5 flex items-start gap-2 text-sm leading-[1.65]",
              /* ── 🆕 ONE LINE — Dinesh, 2026-09-21 ────────────────────────
                 Opt-in, and only the census warning uses it. That note sits
                 under a figure rather than beside prose, and broken across
                 two lines it read as a second paragraph rather than as a
                 caveat on the number.

                 ⚠️ The copy was SHORTENED to fit before the class was added.
                 `whitespace-nowrap` on a sentence that does not fit does not
                 make it fit — it makes it leave the card. */
              noteNoWrap ? "whitespace-nowrap" : SAY_W,
              tone === "warn" ? "text-warn-600" : "text-ink-2",
            ].join(" ")}
          >
            {tone === "warn" && (
              <span aria-hidden="true" className="mt-0.5 shrink-0">
                <AlertIcon size={14} />
              </span>
            )}
            <span>{note}</span>
          </p>
        )}
      </div>

      <div className={[VALUE_COL, "text-right"].join(" ")}>
        {value == null ? (
          /* ── 🔑 AN EM DASH, NEVER A ZERO ────────────────────────────────
             "Nobody was due to finish in this window" and "nobody finished"
             are different statements, and printing 0 for the first is how a
             college reports a catastrophe it did not have.

             ⚠️ And it is never a button. There is no working behind a figure
             that does not exist, and a control that opens an empty drawer is
             worse than no control. */
          <span className="font-mono text-display font-bold text-ink-faint">
            —
          </span>
        ) : expandable ? (
          /* ── THE NUMBER IS THE CONTROL, AND IT SAYS SO IN WORDS ─────────
             `acen.md` §🅒 describes the gesture: Betty sees 71.43%, wonders,
             and clicks the number. So the whole right-hand block is the
             button — a small mark beside a 30px numeral is a hard thing to
             hit, and the figure is what she is pointing at anyway.

             ── 🔴 A CHEVRON ALONE WAS NOT ENOUGH — Dinesh, 2026-09-21 ─────
             The first pass marked this with a 16px chevron: "Betty ku athu
             miss ana vaipu unnu". He is right, and the reason is that a
             chevron is a DIRECTION, not an invitation. It tells somebody who
             already knows there is something to open which way it will go.

             ⚠️ And the cost of missing it is the whole feature. This is the
             one control on the page that turns a figure she can check into a
             figure she can defend to ACEN — if it goes unnoticed, the
             worksheet quietly becomes the spreadsheet it was built to
             replace. So it is a labelled badge with an eye on it, it is
             visible at rest, and it fills with the primary on hover.

             `aria-expanded` and `aria-controls` tell a screen reader the same
             thing the badge tells the eye. */
          <button
            type="button"
            onClick={() => setOpen((was) => !was)}
            aria-expanded={open}
            aria-controls={detailsId}
            className={[
              "group -m-1 block w-full rounded-md p-1 text-right",
              "transition-colors duration-quick ease-out-soft",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            ].join(" ")}
          >
            <span className="block font-mono text-display font-bold tabular-nums text-ink transition-colors duration-quick ease-out-soft group-hover:text-action">
              {value}
              {unit && <span className="text-h2 text-ink-muted">{unit}</span>}
            </span>

            {working && (
              <span className="mt-1 block font-mono text-sm tabular-nums text-ink-muted">
                {working}
              </span>
            )}

            <span
              className={[
                "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
                "text-label font-medium ring-1 ring-inset",
                "transition-colors duration-quick ease-out-soft",
                open
                  ? "bg-action text-ink-invert ring-action"
                  : "bg-action-wash text-action ring-action-edge group-hover:bg-action group-hover:text-ink-invert group-hover:ring-action",
              ].join(" ")}
            >
              <EyeIcon size={13} />
              {open ? "Hide working" : "Show working"}
            </span>
          </button>
        ) : (
          <p className="font-mono text-display font-bold tabular-nums text-ink">
            {value}
            {unit && <span className="text-h2 text-ink-muted">{unit}</span>}
          </p>
        )}

        {working && !expandable && (
          <p className="mt-1.5 font-mono text-sm tabular-nums text-ink-muted">
            {working}
          </p>
        )}
      </div>
    </Row>

    {expandable && open && (
      <div
        id={detailsId}
        className="border-t border-line-soft bg-surface-sunk px-5 py-5"
      >
        {details}
      </div>
    )}
    </div>
  );
}

/* ── A FIGURE SOMEBODY TYPES ─────────────────────────────────────────────
   Same row, same value column, an input where the figure would be.

   ── 🔑 IT SAVES AS IT IS TYPED, AND THERE IS NO SAVE BUTTON ─────────────
   This worksheet is not filled in at one sitting. The Board publishes in
   January, the survey figures arrive whenever they arrive, and the faculty
   agrees its targets at a meeting. Betty comes back to this page over weeks,
   so a Save button is a thing to forget — and losing an hour's checking to a
   closed tab is exactly the Excel misery this menu exists to end.

   ── AND THE % SIGN IS PRINTED, NOT TYPED ────────────────────────────────
   🟢 ACEN's own instructions: "Do NOT try and ENTER the % symbol". So the
   unit sits outside the box, and a pasted "89%" has the sign stripped rather
   than rejected — refusing a paste that is obviously correct teaches people
   the field is fussy, not that it is careful. */
/* ── 🆕 THE MEASURE CAP MOVED OFF THE BLOCK AND ONTO ITS PARTS — 09-23 ───
   It used to sit on the wrapper, so every line in the left column was capped
   at the same 30rem. That is right for the QUESTION, which is prose somebody
   reads, and it is what forced the target hint onto two lines with a stub on
   the second.

   🔑 A HINT IS A REFERENCE LINE, NOT PROSE. Betty is not reading it through —
   she is checking one fact: whose figure is this, and may I change it. Broken
   across two lines that check costs a second glance, and the orphan reads as
   a separate remark. So the question keeps its measure and a hint that is
   asked to stay on one line is allowed to be wider than it.

   ⚠️ NO `min-w-0` ON THE WRAPPER ANY MORE, and that is what keeps a nowrap
   hint safe. `min-w-0` lets a flex item shrink below its content, so on a
   narrow card the line would have slid out of the card instead of wrapping.
   Left at `auto`, the row wraps the value column underneath instead — which
   is what `Row`'s `flex-wrap` is already there for. */
function TypedField({ question, period, source, value, unit, onChange, hint, hintNoWrap, reason, error, max, id }) {
  return (
    <Row>
      <div>
        <label htmlFor={id} className={["block text-body font-medium text-ink", ASK_W].join(" ")}>
          {question}
        </label>

        <div className={["mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2", ASK_W].join(" ")}>
          {period && (
            <p className="text-sm text-ink-muted">
              <span className="font-medium text-ink-2">{period.kind}</span>
              {" · "}
              {period.label}
            </p>
          )}
          <SourceTag kind={source} />
        </div>

        {(error || hint) && (
          <p
            className={[
              /* 🆕 `leading-[1.65]`, not the 1.5 of `text-sm` — Dinesh,
                 2026-09-23. The Board's hint runs to three lines inside the
                 measure, and three lines at 1.5 is the same congestion the
                 09-21 pass fixed one size up. Every supporting line on this
                 page got it, not only the long one: two paragraphs set at
                 different line-heights in one card is worse than either. */
              "mt-2.5 flex items-start gap-2 text-sm leading-[1.65]",
              /* An error always wraps. It is written to be read, and an error
                 that leaves the card is an error nobody can read at all. */
              hintNoWrap && !error ? "whitespace-nowrap" : SAY_W,
              error ? "text-danger-500" : "text-ink-2",
            ].join(" ")}
          >
            {error && (
              <span aria-hidden="true" className="mt-0.5 shrink-0">
                <AlertIcon size={14} />
              </span>
            )}
            <span>{error ?? hint}</span>
          </p>
        )}

        {/* ── 🆕 WHY THIS TARGET IS THIS NUMBER — 2026-09-22 ──────────────
            🔴 BUILT FOR ONE FIELD, AND THAT FIELD IS PN'S JOB PLACEMENT. Its
            target is 20 where ADN's is 85, and Betty's reason is a real one:
            most embedded PN graduates carry on into the ADN programme instead
            of taking a job. Without the reason on screen, 20 reads as a typo —
            and the helpful thing to do with a typo is correct it. This line
            exists to stop somebody helpfully putting 85 on a regulator's form.

            🔑 THE ICON IS THE POINT, NOT THE WORDS. A second grey paragraph
            under a grey hint is a paragraph nobody reads, and Dinesh made
            exactly this correction on 09-21 about the chevron: "betty ku athu
            miss ana vaipu unnu". The icon is what survives a skim, and it is
            the same `AlertIcon` at `ink-faint` the working notes already use —
            this page's established mark for "a fact worth stopping on",
            distinct from the danger tone an error takes.

            ⚠️ AND IT IS NOT A WARNING. Nothing is wrong with a target of 20;
            it is the honest one. So no warn band, no colour — the treatment
            says "read this", not "fix this".

            ⚠️ WORKSHEET ONLY, NEVER THE SHEET. Screen 3 is a transcription
            list, one flat run in ACEN's order, and prose in it competes with
            the figure beside the box it belongs in. The reason is needed where
            the number is UNDERSTOOD, which is here; on the sheet it is already
            settled. */}
        {reason && !error && (
          <p className={["mt-2 flex items-start gap-2 text-sm leading-[1.65] text-ink-2", SAY_W].join(" ")}>
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint">
              <AlertIcon size={14} />
            </span>
            <span>{reason}</span>
          </p>
        )}
      </div>

      <div className={VALUE_COL}>
        <div className="relative">
          <input
            id={id}
            type="text"
            inputMode="decimal"
            value={value}
            max={max}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error ? true : undefined}
            placeholder="—"
            className={[
              /* 44px and the filled/empty treatment `Field.jsx` settled:
                 a page of empty boxes stays white and takes a light fill as
                 it gets answered, so what is left to do is legible from
                 across a desk without reading a label. */
              "block h-11 w-full rounded-field border px-3 text-right",
              "font-mono text-body tabular-nums",
              "transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
              unit ? "pr-8" : "",
              error
                ? "border-danger-500 bg-surface text-ink hover:border-danger-600"
                : value
                  ? "border-line bg-surface-sunk font-medium text-ink hover:border-line-strong"
                  : "border-line-soft bg-surface text-ink placeholder:text-ink-faint hover:border-line",
              "focus:border-action focus:bg-surface focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
          {unit && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-body text-ink-muted"
            >
              {unit}
            </span>
          )}
        </div>
      </div>
    </Row>
  );
}

/* ── DID WE MEET OUR OWN TARGET? ─────────────────────────────────────────
   The line ACEN's form turns on, and the one Betty is really here for.

   🔑 THREE STATES, AND "NOT KNOWN YET" IS THE COMMON ONE. A verdict needs
   both numbers, and on the day the report opens it usually has neither — so
   the unanswered state has to say WHICH figure is missing rather than sit
   blank. A grey dash with no explanation is how somebody concludes the
   feature is broken.

   ⚠️ MISSED IS NOT AN ERROR. It is a fact about a year, and ACEN expects it
   to happen — what it asks for is the explanation. So the tone is warn rather
   than danger: danger is for something the user did wrong, and a cohort that
   came in under target is not a mistake in a form. */
function Verdict({ actual, target, unit = "%", note, onNote, id }) {
  const known = actual != null && target != null;
  const met = known && actual >= target;

  return (
    <div className="bg-surface-sunk px-5 py-5">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <p className="text-body font-medium text-ink">
          Did you meet your expected level?
        </p>

        {!known ? (
          /* The FIGURE is asked for first, and the order matters. With both
             missing, "enter your expected level" sends Betty to set a target
             for a result that does not exist yet — the target is the easy
             half and the figure is the one she has to go and get. */
          <p className="text-sm text-ink-muted">
            {actual == null
              ? "Waiting on the figure above."
              : "Enter your expected level to see this."}
          </p>
        ) : met ? (
          <p className="flex items-center gap-2 text-sm font-medium text-action">
            <CheckCircleIcon size={16} />
            Met — {actual}
            {unit} against {target}
            {unit}
          </p>
        ) : (
          <p className="flex items-center gap-2 text-sm font-medium text-warn-600">
            <AlertIcon size={16} />
            Not met — {actual}
            {unit} against {target}
            {unit}
          </p>
        )}
      </div>

      {/* ── 🟢 ACEN ASKS FOR THE REASON, SO THE BOX APPEARS WITH THE MISS ──
          "Illaataa 'yen?' nu ezhudhanum" — `acen.md` §3, from ACEN's own
          form. It appears only on a miss, because a permanently visible
          explanation box under a met target is a question nobody asked.

          ⚠️ And it appears IMMEDIATELY, not on the sheet at the end. The
          reason is easiest to write on the day the shortfall is understood,
          next to the figure that caused it — a month later, on a copy sheet,
          it is a blank box with no context. */}
      {known && !met && (
        <div className="mt-4">
          {/* 🔴 "A PLAN FOR IMPROVEMENT" — Betty, 2026-09-22, and the words are
              hers. Question 7 asked what ACEN does when a rate comes in under
              target: "The nursing program will have to submit a plan for
              improvement."

              ⚠️ So this is not a note. It is a named document ACEN requires,
              and the field said "what is being done about it?" — which reads
              as a comment box somebody can leave blank. Calling it what ACEN
              calls it is the difference between a box skipped and a box
              answered. */}
          <label htmlFor={id} className="text-label text-ink-2">
            Your plan for improvement
          </label>
          <textarea
            id={id}
            rows={3}
            value={note}
            onChange={(e) => onNote(e.target.value)}
            placeholder="ACEN requires a plan for improvement whenever a result comes in under your expected level. What happened, and what is being done about it?"
            className={[
              "mt-2 block w-full rounded-field border px-3 py-2.5 text-sm",
              "transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
              note
                ? "border-line bg-surface text-ink"
                : "border-line-soft bg-surface text-ink placeholder:text-ink-faint",
              "hover:border-line focus:border-action focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
        </div>
      )}
    </div>
  );
}

function Card({ index, title, children }) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="flex items-baseline gap-3 border-b border-line bg-surface-sunk px-5 py-4">
        {/* The number is ACEN's, not ours — its form asks these in this
            order, and a Director working from their email should be able to
            match one to the other without translating. */}
        <span className="font-mono text-sm tabular-nums text-ink-faint">
          {index}
        </span>
        <h2 className="text-h3 text-ink">{title}</h2>
      </header>
      <div className="divide-y divide-line-soft">{children}</div>
    </article>
  );
}

/* ── WHERE THE COHORTS JUST OUTSIDE THE WINDOW WENT ──────────────────────
   🔑 The first thing a Director thinks when completion comes back empty is
   "but we had graduates" — and she is right, they are in the neighbouring
   report. Naming them turns a blank figure into an explanation. */
function Elsewhere({ rows }) {
  if (rows.length === 0) return null;

  return (
    <div className="bg-surface-sunk px-5 py-5">
      <p className={NOTE}>
        These finished outside the window, so they are in another report:
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm"
          >
            <span className="min-w-[13rem] font-mono text-ink-2">
              {row.label}
            </span>
            <span className="min-w-[8rem] text-ink-muted">{row.when}</span>
            {row.year && (
              <span className="text-ink-muted">
                <span className="font-medium text-ink-2">{row.year}</span>{" "}
                report
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── READING WHAT WAS TYPED ──────────────────────────────────────────────
   Returns `undefined` for "not a number I can use", which the caller turns
   into an error, and `null` for an empty box, which is not an error at all.

   🔑 The three outcomes are different, and collapsing them is how a form ends
   up shouting at somebody who has simply not got to that field yet. */
function parse(text, { max = 100, integer = false } = {}) {
  const cleaned = text.replace(/[%\s,]/g, "");
  if (cleaned === "") return null;
  if (!/^\d*\.?\d*$/.test(cleaned)) return undefined;

  const value = Number(cleaned);
  if (!Number.isFinite(value)) return undefined;
  if (value < 0 || value > max) return undefined;
  if (integer && !Number.isInteger(value)) return undefined;
  return value;
}

const show = (value) => (value == null ? "" : String(value));

export default function AcenWorksheetPage({ year, programme }) {
  /* 🆕 Belt and braces for Section 1 — 2026-09-25. `App.jsx` routes
     `/:year/general` to its own page first; if a stale route table ever sends
     it here instead, "general" is still not a programme type, so hand over
     rather than print "no worksheet at this address". */
  if (programme === "general") return <AcenGeneralPage year={year} />;

  const reportYear = Number(year);
  const type = acenProgrammeTypes().find((t) => t.id === programme);
  const known = acenYearRows().some((row) => row.year === reportYear);

  const store = useAcenState();

  /* ── RAW TEXT LOCALLY, PARSED VALUES IN THE STORE ───────────────────────
     A half-typed "8" on the way to "89.5" is not a number the worksheet
     should hold, and a controlled input fed from a parsed value cannot be
     typed into — "8." would round-trip to "8" and delete the keystroke. So
     the box holds text and the record holds numbers, and the two meet at
     `parse`. */
  const [raw, setRaw] = useState(null);

  if (!type || !known || Number.isNaN(reportYear)) {
    return (
      <div className="rounded-lg border border-line bg-surface px-5 py-8">
        <p className="text-sm text-ink-2">
          There is no ACEN worksheet at this address.
        </p>
        <a
          href="#/reports/acen"
          className="mt-2 inline-block text-sm text-action underline-offset-2 hover:underline"
        >
          Back to the ACEN report list
        </a>
      </div>
    );
  }

  const figures = acenFigures(reportYear, type.code);
  const { completion, graduates, enrolment } = figures;
  const periods = acenPeriods(reportYear);

  const record = worksheetFor(store, reportYear, programme);

  /* Seeded on first render from whatever is stored, so a page reopened days
     later shows what was typed last time. */
  const text =
    raw ?? {
      nclexRate: show(record.nclexRate),
      surveyReplies: show(record.surveyReplies),
      surveyEmployed: show(record.surveyEmployed),
      elaCompletion: show(record.ela.completion),
      elaLicensure: show(record.ela.licensure),
      elaPlacement: show(record.ela.placement),
    };

  const set = (key, value) => setRaw({ ...text, [key]: value });

  const write = (key, value, options) => {
    set(key, value);
    const parsed = parse(value, options);
    if (parsed !== undefined) updateWorksheet(reportYear, programme, { [key]: parsed });
  };

  const writeEla = (key, textKey, value) => {
    set(textKey, value);
    const parsed = parse(value);
    if (parsed !== undefined)
      updateNested(reportYear, programme, "ela", key, parsed);
  };

  /* 🔑 Asked per OUTCOME, not per field, and asked for all three even though
     only one has an answer today. A lookup that existed solely where a reason
     is currently known would have to be found and widened by whoever adds the
     second one — config decides which targets need explaining, and the page
     simply offers the slot. */
  const reasonFor = (outcome) => expectedLevelReason(programme, outcome);

  /* "Summer 2025, Fall 2025 and Spring 2026" — Betty's own phrasing of the
     window, question 19. */
  const terms = periods.completion.terms;
  const termList = `${terms.slice(0, -1).join(", ")} and ${terms.at(-1)}`;

  const rateError = (value) =>
    parse(value) === undefined
      ? "Enter a number between 0 and 100. Leave the % sign out."
      : null;

  /* ── CROSS-FIELD CHECKS, AND THEY ARE THE USEFUL ONES ──────────────────
     A rate outside 0–100 is caught by `parse`. These two are the errors that
     actually reach a regulator, because each one is individually plausible:

       more replies than graduates      the survey went to the wrong list
       more employed than replied       somebody counted graduates, not replies

     ⚠️ Checked against the COUNTED graduate figure, which is why card 4 puts
     that number at the top of the same card rather than leaving it in a panel
     of its own. */
  const replies = parse(text.surveyReplies, { integer: true });
  const employed = parse(text.surveyEmployed, { integer: true });

  const repliesError =
    replies === undefined
      ? "Enter a whole number."
      : replies != null && graduates.count != null && replies > graduates.count
        ? `There were only ${graduates.count} graduates in this period.`
        : null;

  const employedError =
    employed === undefined
      ? "Enter a whole number."
      : employed != null && replies != null && employed > replies
        ? `Only ${replies} replied, so this cannot be higher.`
        : null;

  /* 🟢 Employed divided by REPLIED, not by graduates — ACEN's own three
     numbers, and question 8 to Betty states them in that order: how many
     graduated, how many of them replied, how many of those are working in
     nursing. A rate over all graduates would count everybody who never
     answered the phone as unemployed.

     ✅ AND THE TARGET IS MEASURED THE SAME WAY — Betty, question 16,
     2026-09-25: the faculty's 85% is "85% of the graduates who replied". So
     the verdict below compares like with like, and no screen change came of
     it. */
  const placementRate =
    employed != null && replies != null && replies > 0
      ? Number(((employed / replies) * 100).toFixed(2))
      : null;

  const completionRate =
    completion.rate == null ? null : Number(completion.rate.toFixed(2));

  const extra =
    graduates.count != null ? graduates.count - completion.onTime : 0;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Breadcrumbs
          items={[
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: `${reportYear} · ${type.name}` },
          ]}
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">
          {reportYear} Annual Report
        </h1>

        <p className="mt-1.5 text-sm text-ink-2">
          <span className="font-medium text-ink">{type.name}</span>
          <span className="text-ink-muted">
            {" — "}
            {type.rolls.join(" · ")}
          </span>
        </p>

        {/* ── 🗑️ AN INTRO PARAGRAPH STOOD HERE UNTIL 2026-09-21 ───────────
            "Some figures are counted from your own records; the rest have to
            be entered. Everything saves as you type — nothing is sent from
            this page." Dinesh asked whether it was needed. It was not, and by
            the end of the same pass half of it was false:

              clause 1   the source tags on every figure say this, beside the
                         figure, which is where it is actually useful
              clause 2   nothing saves any more — the store is in memory, so
                         a refresh clears the boxes on purpose
              clause 3   true, and answered by the absence of a send control

            🔑 A line that repeats what the page already shows costs a reader
            on every visit and pays once. The tags do the work. */}
      </div>

      <div className="flex flex-col gap-shell">
        <Card index="1" title="Enrolment">
          <CountedFigure
            question="How many students are enrolled in the programme?"
            period={enrolment.period}
            value={enrolment.count}
            working={
              enrolment.cohorts > 0
                ? `across ${enrolment.cohorts} cohort${enrolment.cohorts === 1 ? "" : "s"}`
                : null
            }
            detailsId="working-enrolment"
            details={
              <Working
                columns={[{ key: "value", label: "Studying" }]}
                rows={enrolment.rows}
                totals={{ value: enrolment.count }}
                /* No equation. A sum of five numbers is not a rule anybody
                   needs written out, and "40 = 40" would be the page
                   explaining addition. The completion rate gets one because
                   its arithmetic is the part people get wrong. */
                /* ── 🔴 THE CENSUS CAVEAT LIVES HERE NOW — 2026-09-21 ────
                   It was a warn line on the row itself, and Dinesh cut it:
                   "no need this text we can remove". The line was noisy and
                   it was the longest thing in the card.

                   ⚠️ BUT THE FACT CANNOT JUST GO. #32 established that this
                   app cannot count a headcount on a past date — a semester is
                   stored as "Summer 2026", not as a span of days — so this
                   figure is taken when the page opens and only STANDS IN for
                   ACEN's October census. A number quietly carrying a label it
                   was not measured against is the one failure this screen
                   cannot survive.

                   🔑 So it moved rather than went. The working is where
                   somebody goes to check a figure, which is exactly where a
                   caveat about how it was measured belongs — and the row
                   above is left clean, which was the point. */
                note="Counted today, not on ACEN's October census date — the app stores a term, not the days in it. Everyone on the roster of a cohort still running who has not completed an exit is in, including anyone in an Incomplete or a course failure, because they are still being taught."
              />
            }
          />
        </Card>

        <Card index="2" title="Program completion">
          <CountedFigure
            question="How many students completed the programme on time?"
            period={completion.period}
            value={completionRate}
            unit={completionRate == null ? null : "%"}
            working={
              completionRate == null
                ? null
                : `${completion.onTime} of ${completion.census}`
            }
            note={
              completionRate == null
                ? "No cohort finished inside this window."
                : `Finished within the advertised length, from the census intake of ${completion.cohorts.length} cohort${completion.cohorts.length === 1 ? "" : "s"}.`
            }
            detailsId="working-completion"
            details={
              <Working
                columns={[
                  { key: "census", label: "Started" },
                  { key: "onTime", label: "On time" },
                ]}
                rows={completion.rows}
                totals={{
                  census: completion.census,
                  onTime: completion.onTime,
                }}
                /* 🔑 THE ONE PIECE OF ARITHMETIC ON THIS PAGE PEOPLE GET
                   WRONG. Summed first and divided once — averaging the two
                   cohorts' own percentages would give a 12-student cohort the
                   same weight as a 54-student one. Writing it out is what
                   lets a reader see WHICH sum was done. */
                equation={`${completion.onTime} ÷ ${completion.census} = ${completionRate}%`}
                /* 🟢 Client Q15/Q16. A student who rejoined a later cohort and
                   graduated with it counts towards the completion rate of the
                   cohort they STARTED in — so they are excluded here and the
                   two figures on this page differ by exactly them. Saying so
                   next to the table is what stops 25 and 27 looking like an
                   error. */
                note={
                  completion.joiners > 0
                    ? `${completion.joiners} more graduated alongside these cohorts after rejoining from another one. They count towards the cohort they started in, not this rate — which is why card 4 shows ${graduates.count} graduates.`
                    : null
                }
              />
            }
          />

          {completionRate == null && <Elsewhere rows={figures.elsewhere} />}

          <TypedField
            id="ela-completion"
            reason={reasonFor("completion")}
            question="Your expected level of achievement"
            source="faculty"
            value={text.elaCompletion}
            unit="%"
            onChange={(v) => writeEla("completion", "elaCompletion", v)}
            error={rateError(text.elaCompletion)}
            hintNoWrap
            hint="From your faculty's evaluation plan, not set by ACEN. Change it here if it has moved."
          />

          <Verdict
            id="why-completion"
            actual={completionRate}
            target={record.ela.completion}
            note={record.shortfall.completion}
            onNote={(v) =>
              updateNested(reportYear, programme, "shortfall", "completion", v)
            }
          />
        </Card>

        {/* 🔴 THE EXAM NAME IS THE PROGRAMME TYPE'S — 2026-09-22. This title
            was hard-coded "NCLEX-RN", so opening the PN worksheet asked Betty
            for a pass rate on a paper her PN students do not sit. A wrong
            label over a right box is worse than an empty card: she would have
            typed the RN figure into the PN section and the sheet would have
            carried it to ACEN looking correct. */}
        <Card index="3" title={`${type.exam} first-time pass rate`}>
          <TypedField
            id="nclex-rate"
            question="What share of your graduates passed at the first attempt?"
            period={periods.licensure}
            source="board"
            value={text.nclexRate}
            unit="%"
            onChange={(v) => write("nclexRate", v)}
            error={rateError(text.nclexRate)}
            /* 🟢 "First-time" is half the definition and the half people drop:
               a graduate who fails and passes on a retake is a pass to the
               student and a FAIL to this figure. `licensure.js` records the
               same rule for the cohort screens. */
            /* 🟢 WHEN IT ARRIVES, NOT JUST THAT IT EXISTS — Betty, 2026-09-22.
               Question 10 asked how she gets the official rate: "An annual
               report is sent to the Director of Nursing Programs in January.
               The ABN also publishes annual pass rates for all nursing
               programs on their website."

               🔑 The whole job of the "From the Board" tag is to say WHICH
               DRAWER TO OPEN, and a month is most of that answer — it tells
               her whether this box is waiting on the Board or on her. Both
               routes are named because the email is the one that arrives and
               the website is the one she can go and check. */
            hint="The Board emails this to the Director of Nursing Programs each January, and publishes it on their website. A graduate who passed on a retake does not count here."
          />

          <TypedField
            id="ela-licensure"
            reason={reasonFor("licensure")}
            question="Your expected level of achievement"
            source="faculty"
            value={text.elaLicensure}
            unit="%"
            onChange={(v) => writeEla("licensure", "elaLicensure", v)}
            error={rateError(text.elaLicensure)}
            /* 🔴 THIS READ "Question 6 to Betty asks whether ACEN wants a
               target on this one at all." It was an open question printed on
               a working screen, and it is answered: "Yes, there is a required
               ELA for licensure. It is 80% or greater for all first-time test
               takers."

               ⚠️ Required is the word that matters, and it is the only one of
               the three ACEN itself demands rather than merely collects. The
               hint says so, because a Director who reads "your faculty agreed
               this" might reasonably think it is hers to drop. */
            hint="ACEN requires a target on this one. Your faculty has set it at 80% for all first-time test takers — change it here if that has moved."
          />

          <Verdict
            id="why-licensure"
            actual={parse(text.nclexRate) ?? null}
            target={record.ela.licensure}
            note={record.shortfall.licensure}
            onNote={(v) =>
              updateNested(reportYear, programme, "shortfall", "licensure", v)
            }
          />
        </Card>

        <Card index="4" title="Job placement">
          {/* ── 🔴 WHICH SURVEY — REWRITTEN 2026-09-22, AND THE TONE CHANGED
              WITH IT. This band was `bg-warn-50` and said the college does not
              contact its graduates, so there was nowhere for these two figures
              to come from. Betty's answer to question 8 says otherwise: the
              Director of Nursing Programs emails every graduate six months
              after they leave, using the personal address collected at
              graduation. The process exists.

              🔑 NOTHING IS WRONG, SO THE WARN GROUND HAD TO GO. Warn is for a
              state somebody has to act on, and `index.css` is firm that it is
              spent carelessly at exactly this kind of moment — a permanent
              yellow band under a healthy card teaches a reader to stop seeing
              yellow. The same correction Dinesh made on 09-21 turning the
              worksheet's yellow panel into one plain line.

              🔴 BUT THE LINE STAYS, BECAUSE THE TRAP IS REAL AND IT IS NEW.
              There are TWO surveys. The pre-employment one at graduation is
              the one everybody remembers — Betty's own figure for it is 98% —
              and it measures job OFFERS, not employment. It is the closest
              number to hand and the wrong one, and once it is typed here
              nothing downstream can tell. Naming the right survey is the only
              place this page can stop that.

              ⚠️ Still said ONCE, at the top of the card. It is a fact about
              the outcome, not about either field, and the two questions below
              name the six-month survey themselves so the band is not load-
              bearing on its own. */}
          <div className="flex items-start gap-2.5 bg-surface-sunk px-5 py-4">
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint">
              <AlertIcon size={15} />
            </span>
            {/* 🆕 `leading-[1.65]` — 2026-09-23. The longest paragraph on the
                worksheet, and it was the one place still set at 1.5 after the
                hints and notes moved. A card whose opening band sits tighter
                than every line under it reads as a different kind of text. */}
            <p className="text-sm leading-[1.65] text-ink-2">
              Both figures come from the survey the Director of Nursing
              Programs emails graduates six months after they leave — not the
              pre-employment survey they fill in on graduation day, which
              records job offers rather than employment.
            </p>
          </div>

          <CountedFigure
            question="How many graduates were there in total?"
            period={graduates.period}
            value={graduates.count}
            note={
              graduates.count == null
                ? "Nobody graduated inside this window."
                : extra > 0
                  ? `Everyone who graduated — ${completion.onTime} on time, plus ${extra} who joined from another cohort.`
                  : "Everyone who graduated, which is a wider count than the on-time figure above."
            }
            detailsId="working-graduates"
            details={
              <Working
                columns={[
                  { key: "onTime", label: "On time" },
                  { key: "joined", label: "Joined later" },
                ]}
                rows={graduates.rows}
                totals={{ onTime: completion.onTime, joined: graduates.joiners }}
                equation={`${completion.onTime} + ${graduates.joiners} = ${graduates.count} graduates`}
                /* The mirror of the note on card 2, said from this side. Both
                   are needed: a reader arriving at either figure has the same
                   question about the other, and neither card can assume she
                   opened the one before it. */
                note="The joiners are in this count because they graduated in this period, and out of the completion rate because they belong to the cohort they started in."
              />
            }
          />

          <TypedField
            id="survey-replies"
            /* 🔑 "the six-month survey", not "when you contacted them". The
               old wording was ACEN's, and ACEN does not know this college has
               two surveys — the question has to be answerable without reading
               the band above it. */
            question="How many replied to the six-month survey?"
            source="graduates"
            /* ── 🆕 WHO IS IN IT, AND WHO CANNOT BE YET — questions 15 + 19,
               2026-09-25. Betty names the window by semester, so the hint
               does too. And the two answers together leave a gap nobody
               asked about: Spring graduates leave in May, the six-month email
               goes in November, and ACEN's form closed in October.

               🔑 SAID, NOT FIXED. The rate is replied-based (question 16), so
               a graduate not surveyed yet does not drag it down — Betty types
               the replies she has. What goes wrong is somebody waiting for
               replies that cannot arrive in time; the line stops that, with
               the date worked out from the deadline rather than guessed. */
            hint={
              periods.submission
                ? `Graduates of ${termList}. Anyone who graduated after ${periods.submission.surveyCutoff} is not six months out by ${periods.submission.dueShort} — count the replies you have when you file.`
                : `Graduates of ${termList}.`
            }
            value={text.surveyReplies}
            onChange={(v) => write("surveyReplies", v, { max: 9999, integer: true })}
            error={repliesError}
          />

          <TypedField
            id="survey-employed"
            question="How many of those said they are working in nursing?"
            source="graduates"
            value={text.surveyEmployed}
            onChange={(v) => write("surveyEmployed", v, { max: 9999, integer: true })}
            error={employedError}
          />

          {/* Not an input. It is the two figures above divided, and a box
              here would let the three disagree — which on a regulator's form
              is the one arithmetic nobody can afford to have two answers
              for. */}
          <CountedFigure
            question="Job placement rate"
            period={graduates.period}
            source="derived"
            value={placementRate}
            unit={placementRate == null ? null : "%"}
            working={
              placementRate == null ? null : `${employed} of ${replies}`
            }
            note={
              placementRate == null
                ? "Worked out from the two figures above, once both are in."
                : "Of the graduates who replied — not of all graduates."
            }
          />

          <TypedField
            id="ela-placement"
            reason={reasonFor("placement")}
            question="Your expected level of achievement"
            source="faculty"
            value={text.elaPlacement}
            unit="%"
            onChange={(v) => writeEla("placement", "elaPlacement", v)}
            error={rateError(text.elaPlacement)}
            hintNoWrap
            hint="From your faculty's evaluation plan, not set by ACEN. Change it here if it has moved."
          />

          <Verdict
            id="why-placement"
            actual={placementRate}
            target={record.ela.placement}
            note={record.shortfall.placement}
            onNote={(v) =>
              updateNested(reportYear, programme, "shortfall", "placement", v)
            }
          />
        </Card>
      </div>

      {/* ── WHERE THIS GOES NEXT ─────────────────────────────────────────
          🔑 The sheet is reachable from screen 1 too, and it needs to be
          reachable from HERE — this is where the work actually finishes, and
          sending somebody back to a list to find the next step is the kind of
          gap that gets papered over with a bookmark.

          ⚠️ It is a link at the foot, not a button in the header. Nothing on
          this page is submitted; the next step is a different page, and
          dressing it as an action would suggest pressing it does something to
          the figures above. */}
      <div className="rounded-lg border border-line bg-surface px-5 py-4">
        <a
          href={`#/reports/acen/${reportYear}/preview`}
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          Both programmes on one sheet, ready to copy into ACEN’s form
          <span
            aria-hidden="true"
            className="transition-transform duration-quick ease-out-soft group-hover:translate-x-0.5"
          >
            <ChevronRightIcon size={14} />
          </span>
        </a>
      </div>
    </div>
  );
}

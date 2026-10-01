import { useState } from "react";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import Tabs, { TabPanel } from "../../../components/ui/Tabs";
import {
  AlertIcon,
  CheckIcon,
  CheckCircleIcon,
} from "../../../components/icons";
import { acenYearRows } from "./acenYears";
import { acenSheet, sheetGaps } from "./acenSheet";
import { acenPeriods } from "./acenFigures";
import { useAcenState, submissionFor, sendReport } from "./acenStore";
import { getProfile } from "../../../config/profile";
import DownloadPdfButton from "../DownloadPdfButton";
import { downloadAcenPdf } from "../reportPdf";

/* ============================================================================
   ACEN SCREEN 3 — THE SHEET, LIVE
   ----------------------------------------------------------------------------
   `#/reports/acen/2026/preview`. The last thing Betty opens, and the one that
   ends the two weeks this menu exists to end.

   ── 🔑 IT IS A COPY SHEET, NOT A PDF, AND THAT IS THE WHOLE DESIGN ──────
   What actually happens next: she puts two windows side by side — this on the
   left, ACEN's portal on the right — and copies one figure at a time.

   🟢 The evidence that it is a portal: ACEN's own material says `box`,
   `field`, `enter`, `input`, `Section 1: General Information`. The words
   `download`, `upload`, `file` and `template` do not appear once. The Board's
   material beside it says `LOG-IN`, `SAVE & CONTINUE`, `NEXT`.

   ⚠️ A PDF would be actively worse than nothing. Betty would print it, put it
   beside the keyboard, and type from paper — which is the transcription this
   screen was built to remove, with an extra step in front of it.

   🆕 2026-10-01 — Betty asked for a PDF too: to keep, print or pass on, not
   to type from. It was one button, as promised below — Download PDF beside the
   title, built from these same rows (`reportPdf.js`).

   🔑 AND IT IS CHEAP TO BE WRONG ABOUT. If question 1 comes back "we send a
   file", every figure here is already in ACEN's order and an export is one
   button. Nothing about this layout has to change.

   ── 🔴 NO PER CENT SIGNS ────────────────────────────────────────────────
   🟢 ACEN, verbatim: "Do NOT try and ENTER the % symbol". Screen 2 prints the
   sign because she is READING a rate there; here she is transcribing one, so
   the value is exactly the characters that belong in their box.

   ── WHAT IS MISSING GOES AT THE TOP ─────────────────────────────────────
   `acen.md` §🅓, and the reason is plain: at the bottom she would reach it
   having already read the whole sheet, which is the moment it stops being
   useful.
   ========================================================================= */

/* ── ONE ROW OF THE SHEET ────────────────────────────────────────────────
   Label, value, and a copy button. The value is set in mono at reading size
   rather than as a display figure: this is not a number to be impressed by,
   it is one to be transcribed accurately, and a column of 30px numerals is
   harder to track a finger down than a column of 15px ones.

   🔑 COPY PER ROW, NOT ONE "COPY ALL". Her target is a single box in someone
   else's form, and a blob of fourteen values on the clipboard cannot be
   pasted into it. The per-row button is the only shape that matches what she
   is actually doing. */
function SheetRow({ row, copied, onCopy }) {
  const missing = row.value == null;

  return (
    <tr className="border-b border-line-soft last:border-b-0">
      <td className={["px-5 py-3", row.indent ? "pl-10" : ""].join(" ")}>
        <span
          className={[
            "block text-sm",
            row.indent ? "text-ink-2" : "font-medium text-ink",
          ].join(" ")}
        >
          {row.label}
        </span>

        {/* The window this figure covers, on the rows that have one. Three of
            them are drawn from three different periods, and a flat list is
            exactly where that gets forgotten. */}
        {row.period && (
          <span className="mt-0.5 block text-sm text-ink-muted">
            {row.period.kind} · {row.period.label}
          </span>
        )}

        {/* 🟢 ACEN asks for the explanation in the same breath as the "No",
            so it travels with it rather than waiting in a box further down. */}
        {row.note && (
          <span className="mt-1.5 block max-w-xl text-sm leading-[1.65] text-ink-2">
            “{row.note}”
          </span>
        )}

        {/* ── 🔑 A BLANK THAT IS NOT A JOB SAYS SO ON ITS OWN ROW ────────
            A counted figure comes back empty when no cohort finished inside
            the window. That is a fact about the year, not something anybody
            forgot — so it is NOT in the list at the top, and it explains
            itself here instead. Without the line, a dash on a regulator's
            sheet reads as a missing answer. */}
        {missing && row.blankNote && (
          <span className="mt-1.5 block max-w-xl text-sm leading-[1.65] text-ink-muted">
            {row.blankNote}
          </span>
        )}
      </td>

      {/* 🆕 `align-middle` — Dinesh, 2026-09-21. The label cell runs to three
          or four lines on the rows that carry a period and a note, and with
          the value pinned to the top the number floated away from the row it
          belonged to. Centred, the figure and its Copy sit on the row's own
          axis whatever the label does. */}
      <td className="px-5 py-3 text-right align-middle">
        <span
          className={[
            "font-mono text-body tabular-nums",
            missing ? "text-ink-faint" : "font-medium text-ink",
          ].join(" ")}
        >
          {row.value ?? "—"}
        </span>
      </td>

      <td className="w-24 px-5 py-3 text-right align-middle">
        {/* ⚠️ NO BUTTON ON A BLANK ROW. Copying an em dash into a regulator's
            form is a worse outcome than having to notice the gap, and a
            control that produces nothing useful still teaches somebody it
            worked. */}
        {!missing && (
          <button
            type="button"
            onClick={() => onCopy(row)}
            className={[
              "inline-flex h-8 items-center gap-1.5 rounded-field border px-2.5 text-label font-medium",
              "transition-colors duration-quick ease-out-soft",
              copied
                ? "border-action bg-action-wash text-action"
                : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            ].join(" ")}
          >
            {copied ? <CheckIcon size={13} /> : null}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </td>
    </tr>
  );
}

/* ── 🆕 ONE PROGRAM TYPE AT A TIME — Dinesh, 2026-09-21 ────────────────
   The two sections were stacked, which made this the longest page in the
   product: twenty-six rows, and the PN heading somewhere past the fold.

   🔑 TABS ARE RIGHT HERE BECAUSE THEY MATCH WHAT IS HAPPENING IN THE OTHER
   WINDOW. Betty is not reading this sheet, she is working through ACEN's form
   — and their form takes one program type at a time. She fills in ADN, then
   PN. A tab per program puts the app in step with the thing she is actually
   looking at, and the twenty-six rows she has to keep her place in become
   thirteen.

   ⚠️ AND NOTHING IS HIDDEN BY IT. The list of what is still blank stays ABOVE
   the tabs, covering both program types, because a gap on the tab you are
   not looking at is exactly the gap that gets filed empty. The tab is a place
   to work; the summary is about the whole submission.

   The section heading is gone from inside the card — the tab says it, and a
   card whose first row repeats its own tab is the strip claiming to be
   decoration. */
function SheetTable({ section, copiedKey, onCopy }) {
  return (
    <table className="w-full border-collapse text-left">
      <tbody>
        {section.rows.map((row) => (
          <SheetRow
            key={row.key}
            row={row}
            copied={copiedKey === `${section.id}:${row.key}`}
            onCopy={() => onCopy(section.id, row)}
          />
        ))}
      </tbody>
    </table>
  );
}

export default function AcenSheetPage({ year }) {
  const reportYear = Number(year);
  const known = acenYearRows().some((row) => row.year === reportYear);
  const { submission } = acenPeriods(reportYear);

  const state = useAcenState();
  const [copiedKey, setCopiedKey] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [tab, setTab] = useState(null);

  if (!known || Number.isNaN(reportYear)) {
    return (
      <div className="rounded-lg border border-line bg-surface px-5 py-8">
        <p className="text-sm text-ink-2">
          There is no ACEN sheet at this address.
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

  const sections = acenSheet(reportYear, state);
  const gaps = sheetGaps(sections);
  const sent = submissionFor(state, reportYear);

  /* Defaulted rather than initialised, because the program types are read
     from Setup — a college with no PN program gets one tab, and hard-coding
     "adn" as the opening state would have picked a section that may not
     exist. */
  const activeSection =
    sections.find((section) => section.id === tab) ?? sections[0];

  function copy(sectionId, row) {
    const key = `${sectionId}:${row.key}`;
    /* Wrapped, because the clipboard API rejects on an insecure origin and in
       a window that has lost focus — and a prototype opened from the
       filesystem is exactly that. Selecting the text by hand still works,
       which is why a failure here is silent rather than an error banner over
       a page whose figures are all perfectly readable. */
    try {
      navigator.clipboard?.writeText(row.value);
    } catch {
      /* ignored — see above */
    }
    setCopiedKey(key);
  }

  function send() {
    sendReport(reportYear, sections, getProfile().name);
    setConfirming(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Breadcrumbs
          items={[
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: `${reportYear} · Sheet to send` },
          ]}
        />

        {/* 🆕 DOWNLOAD PDF — Betty, 2026-10-01. The sheet stays a copy
            sheet; the PDF is the record of it, same rows, same order. */}
        {/* 🆕 TITLE BLOCK LEFT, DOWNLOAD RIGHT — Dinesh, 2026-10-01. The
            line under the title ran the full width (since 2026-09-21) and,
            with the button beside the title, it ran under the button too. It
            is capped at `max-w-3xl` now, so it breaks into two lines and the
            button keeps its own column. */}
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div className="min-w-0 max-w-3xl">
            <h1 className="text-h1 font-bold text-ink">
              {reportYear} Annual Report — the sheet to send
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Every figure ACEN asks for, in the order their form asks for it. Copy
              them across one at a time — the per cent signs are left off on
              purpose, because ACEN’s form does not want them.
            </p>
          </div>
          <DownloadPdfButton
            className="shrink-0"
            build={() =>
              downloadAcenPdf({ year: reportYear, sections, submission: sent })
            }
          />
        </div>

      </div>

      {/* ── ALREADY SENT ───────────────────────────────────────────────────
          The live sheet stays reachable after a submission, because a figure
          can be corrected and sent again — `acen.md` calls a resend a second
          record rather than an edit. What it must not do is look identical to
          the sheet that has not gone yet. */}
      {sent && (
        <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
            <CheckCircleIcon size={16} />
          </span>
          <div>
            <p className="text-sm font-medium text-action">
              {reportYear} was marked as sent on{" "}
              {new Date(sent.sentOn).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              .
            </p>
            {/* ── 🔴 THE SECOND LINE WAS CUT — Dinesh, 2026-09-23 ─────────
                It read: "What went is held exactly as it was. These figures
                are today's — if something has been corrected since, sending
                again records a second submission rather than changing the
                first."

                It was explaining a difference between two screens to somebody
                looking at one of them, and it explained it before they had
                any reason to wonder. The date above is the whole message this
                band owes a reader: this year has gone. */}
          </div>
        </div>
      )}

      {/* ── 🔴 WHAT IS STILL BLANK — ONE LINE — Dinesh, 2026-09-21 ────────
          This was a warn panel listing every blank field by name, grouped by
          program. Dinesh: "no need this section… ivlo periya yellow big
          info venam — just oru small one line text… all field name one by one
          list pana venam."

          🔑 He is right, and the reason is what the list was doing to the
          page. Twelve field names in a yellow block ABOVE the sheet is a
          second document to read before the first one, and it repeated
          something the sheet already shows: every one of those rows is
          sitting there with a dash against it, in context, a few centimetres
          below. The panel was answering "what is missing" twice.

          ⚠️ What it has to keep is the part the sheet CANNOT say — that the
          blanks are fixed somewhere else. So the line names the worksheet and
          links to it, and the dashes do the rest.

          It stays above the sheet rather than under it, which is the one
          thing `acen.md` §🅓 is firm about: at the foot she would reach it
          having already read everything, which is the moment it stops being
          useful. */}
      {/* A BOX, not loose text — Dinesh, 2026-09-21. Plain type sitting
          between the heading and the sheet read as a third paragraph of the
          introduction, which is exactly what it must not be: it is a state,
          and a state needs a surface to sit on. Light, one line, and the same
          warn ground the product uses everywhere else. */}
      {/* ── 🔴 AND NOTHING AT ALL WHEN THERE ARE NO GAPS — Dinesh, 09-23 ──
          The other half of this used to be a card reading "Every figure is
          filled in." It was a ✅ announcing the absence of a problem, on a
          page where the absence is already visible: the sheet below has a
          value on every line.

          🔑 A STATE BOX EARNS ITS PLACE BY SAYING SOMETHING THE PAGE CANNOT.
          The warn line does — the blanks are fixed on a different screen, and
          it links there. "Everything is fine" says nothing the reader cannot
          see, and a box that appears on the good day as well as the bad one
          stops being read on either. */}
      {gaps.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-warn-500/20 bg-warn-50 px-4 py-3 text-sm text-warn-600">
          <span aria-hidden="true" className="shrink-0">
            <AlertIcon size={15} />
          </span>
          <span>
            Some figures are still blank — they are filled in on the worksheet.
          </span>
          <a
            href={`#/reports/acen/${reportYear}/${activeSection.id}`}
            className="font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Open the {activeSection.name} worksheet
          </a>
        </div>
      )}

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <Tabs
          tabs={sections.map((section) => ({
            key: section.id,
            label: section.name,
          }))}
          active={activeSection.id}
          onChange={setTab}
          idPrefix="acen-sheet"
        />

        <TabPanel idPrefix="acen-sheet" tabKey={activeSection.id}>
          <SheetTable
            section={activeSection}
            copiedKey={copiedKey}
            onCopy={copy}
          />
        </TabPanel>
      </section>

      {/* ── SENDING — AND ONLY ON A YEAR THAT HAS NOT GONE ────────────────
          🔑 THIS APP DOES NOT SEND ANYTHING, AND THE BUTTON SAYS SO. Betty
          types into ACEN's portal; what happens here is that the college
          records what it told them, on the day it told them. A button reading
          "Submit to ACEN" would be claiming an integration that does not
          exist — and the first time a Director believed it, a report would go
          unfiled. So the verb is "mark as sent", and the panel states the
          order of events before the press rather than after it.

          ── 🔴 IT WENT AND CAME BACK THE SAME DAY — 2026-09-23 ────────────
          Cut in the morning on *"remove this card … button no need"*, and
          asked for again in the afternoon with the condition that makes it
          right: *"only in 2026 — not need 2025 inside"*.

          🔑 `{!sent && …}` IS THE WHOLE CORRECTION, and it is a better screen
          than either version. The panel is an INSTRUCTION — go to ACEN's site,
          then come back and press this. On a year that has already gone, that
          instruction is describing something the reader finished weeks ago,
          and the band at the top of this page has already told them so. One
          screen was carrying a "sent on 20 October" band and a "once you have
          submitted, press this" panel at the same time.

          ⚠️ SO THERE IS NO RESEND FROM THIS SCREEN ANY MORE. The button used
          to change its own label to "Record a new submission" on a sent year,
          which is how a corrected figure was filed again. `sendReport` still
          takes a second submission and the archive still shows one — nothing
          downstream changed — but nothing in the UI reaches it. Worth knowing
          before somebody looks for it.

          ⚠️ AND THE COPY IS SHORTER THAN IT WAS. The old paragraph ran four
          lines and explained the freeze as well; the freeze now lives in the
          confirm dialog, which is where somebody is actually weighing it. The
          panel answers WHERE and WHEN, the dialog answers WHAT IT COSTS. */}
      {!sent && (
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="text-h3 text-ink">
            After you have submitted this year to ACEN
          </h2>
          {/* Full width — Dinesh, 2026-09-25. Capped at 42rem it broke onto
              three short lines inside a full-width panel, and the panel read
              as mostly empty. Two sentences of instruction, read once. */}
          <p className="mt-1.5 text-sm leading-[1.65] text-ink-2">
            This app does not send anything to ACEN — you type these figures
            into their own form. Once you have done that, come back and mark{" "}
            {reportYear} as sent here.
          </p>

          {/* 🆕 THE "WHEN" — question 15, 2026-09-25. This panel answers WHERE
              and WHEN, and until today it could only answer where. Its own
              line, so the date is the thing the eye lands on. */}
          {submission && (
            <p className="mt-2 text-sm text-ink-2">
              ACEN’s form closes at{" "}
              <span className="font-medium text-ink">
                {submission.dueTime} on {submission.due}
              </span>
              .
            </p>
          )}

          <div className="mt-4">
            <Button variant="primary" onClick={() => setConfirming(true)}>
              Mark {reportYear} as sent
            </Button>
          </div>
        </section>
      )}

      {/* ── THE CONFIRM ────────────────────────────────────────────────────
          A dialog rather than a straight press, because this is the one
          action in the module that MAKES A RECORD — and it states the two
          things somebody needs to weigh: what is still blank, and that the
          record cannot be deleted afterwards.

          🟢 `acen.md`: a wrong figure is corrected by sending again, which is
          a second record. There is no delete, so the dialog does not offer
          one as a way out.

          It sits outside the `!sent` block on purpose. Pressing the button
          files the report, which flips `sent` — and a dialog mounted inside
          that block would be torn out from under its own confirm press. */}
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title={`Mark ${reportYear} as sent?`}
        subtitle="This records what the college told ACEN, on today’s date."
        icon={CheckCircleIcon}
        showClose={false}
        footer={
          <>
            <Button variant="quiet" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={send}>
              Mark as sent
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-3 text-sm leading-[1.65] text-ink-2">
          <p>
            The figures on this page are frozen as they stand. Correcting one
            later means sending again, which is recorded as a second
            submission — a sent report is never edited or deleted.
          </p>

          {gaps.length > 0 && (
            <p className="rounded-md bg-warn-50 px-3 py-2.5 text-warn-600">
              {gaps.length} figure{gaps.length === 1 ? "" : "s"} will be
              recorded blank.
            </p>
          )}
        </div>
      </Dialog>
    </div>
  );
}

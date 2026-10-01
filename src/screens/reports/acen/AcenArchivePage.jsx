import { useState } from "react";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Tabs, { TabPanel } from "../../../components/ui/Tabs";
import { AlertIcon, CheckCircleIcon } from "../../../components/icons";
import { acenSheet } from "./acenSheet";
import { useAcenState, submissionFor } from "./acenStore";
import DownloadPdfButton from "../DownloadPdfButton";
import { downloadAcenPdf } from "../reportPdf";

/* ============================================================================
   ACEN SCREEN 3 — THE SHEET, FROZEN
   ----------------------------------------------------------------------------
   `#/reports/acen/archive/2025`. The last of ACEN's six steps, and the
   shortest: it shows what the college told a regulator, and it does not
   change.

   ── 🔑 IT READS THE STORED SHEET. IT DOES NOT RECOMPUTE ANYTHING ────────
   The entire point, and `acen.md` §🅔 puts the case better than a paraphrase:

       Betty sent 71.43% in 2025
       somebody later corrected a graduation date
       the same sum today gives 70.98%

       Both are right. Only the first is what she sent.

   Every other figure in this product is worked out when a page opens, and
   that is correct for a screen you READ. It is exactly wrong for a record you
   FILED. So this page draws `submission.sheet` — the rows as they were — and
   the live figures are somewhere else entirely.

   ── ⚠️ AND IT IS THE SAME DESIGN AS THE LIVE SHEET, NOT A NEW ONE ───────
   Same order, same rows, same words. `acen.md` §7 cut a separate "archive
   record" screen for this reason: a filed report that looks different from
   the one that was sent invites the question of whether it IS the one that
   was sent. The differences are the ones that have to be there — no copy
   buttons, no send panel, and a band across the top saying what this is.

   ⚠️ WHICH IS WHY THE TABS CAME HERE TOO — Dinesh, 2026-09-21. The live sheet
   got one tab per program type and this page kept its two stacked sections,
   so the pair immediately stopped matching. On any other two screens that is
   a tidiness problem; on these two it undermines the claim the whole page
   rests on, which is that this IS the sheet that went.

   ── THERE IS NO DELETE, AND THERE IS NO EDIT ────────────────────────────
   🟢 `acen.md`: a wrong figure is corrected by SENDING AGAIN, which is a
   second record. A control that removed this one would leave "what did we
   say?" — the only question this page exists to answer — with no answer.

   ── 🔑 WHAT IT DOES SHOW IS WHERE TODAY DISAGREES ───────────────────────
   Underneath a frozen figure, when the same sum today gives something else,
   the page says so. That is the one thing this screen can add that nothing
   else in the product can: it makes the divergence visible instead of leaving
   two numbers in two places for somebody to trip over in three years.
   ========================================================================= */

const CELL = "px-5 py-3 align-top";

function ArchiveRow({ row, today }) {
  const missing = row.value == null;

  /* Only when both exist and differ. A figure that was blank then and has a
     value now is not a disagreement — it is work that happened afterwards,
     and calling it a change would suggest the record was wrong. */
  const drifted =
    !missing && today?.value != null && today.value !== row.value;

  return (
    <tr className="border-b border-line-soft last:border-b-0">
      <td className={[CELL, row.indent ? "pl-10" : ""].join(" ")}>
        <span
          className={[
            "block text-sm",
            row.indent ? "text-ink-2" : "font-medium text-ink",
          ].join(" ")}
        >
          {row.label}
        </span>

        {row.period && (
          <span className="mt-0.5 block text-sm text-ink-muted">
            {row.period.kind} · {row.period.label}
          </span>
        )}

        {row.note && (
          <span className="mt-1.5 block max-w-xl text-sm leading-[1.65] text-ink-2">
            “{row.note}”
          </span>
        )}

        {missing && row.blankNote && (
          <span className="mt-1.5 block max-w-xl text-sm leading-[1.65] text-ink-muted">
            {row.blankNote}
          </span>
        )}

        {/* ── 🔑 THE DIVERGENCE, STATED PLAINLY ─────────────────────────
            ⚠️ The wording matters more than it looks. "Now 70.98" would read
            as a correction to the figure above it; the record is not wrong
            and must not be shown as if it were. What changed is the college's
            data, afterwards — so the line says what the same sum gives TODAY
            and leaves the sent figure standing. */}
        {drifted && (
          <span className="mt-1.5 flex max-w-xl items-start gap-2 text-sm text-warn-600">
            <span aria-hidden="true" className="mt-0.5 shrink-0">
              <AlertIcon size={14} />
            </span>
            <span>
              The same figure worked out today is{" "}
              <span className="font-mono font-medium">{today.value}</span> —
              the records behind it have changed since this was sent.
            </span>
          </span>
        )}
      </td>

      {/* Centred with the live sheet's value column — same table, same rule.
          See `AcenSheetPage`. */}
      <td className={[CELL, "text-right align-middle"].join(" ")}>
        <span
          className={[
            "font-mono text-body tabular-nums",
            missing ? "text-ink-faint" : "font-medium text-ink",
          ].join(" ")}
        >
          {row.value ?? "—"}
        </span>
      </td>
    </tr>
  );
}

function ArchiveTable({ section, live }) {
  return (
    <table className="w-full border-collapse text-left">
      <tbody>
        {section.rows.map((row) => (
          <ArchiveRow
            key={row.key}
            row={row}
            today={live?.rows.find((r) => r.key === row.key)}
          />
        ))}
      </tbody>
    </table>
  );
}

const longDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default function AcenArchivePage({ year }) {
  const reportYear = Number(year);
  const state = useAcenState();
  const submission = submissionFor(state, reportYear);
  const [tab, setTab] = useState(null);

  if (!submission || Number.isNaN(reportYear)) {
    return (
      <div className="rounded-lg border border-line bg-surface px-5 py-8">
        <p className="text-sm text-ink-2">
          Nothing has been sent to ACEN for {year}.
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

  /* Today's version of the same sheet, used ONLY to spot where the two have
     drifted apart. Nothing from it is ever printed as the record. */
  const live = acenSheet(reportYear, state);

  /* ⚠️ THE TABS COME FROM THE STORED SHEET, NOT FROM `acenProgrammeTypes()`.
     They are the sections that were SENT. If the college adds a program
     type next year, a filed report must not grow a tab for something it never
     reported on — the tab strip is part of the record, like everything else
     on this page. */
  const sections = submission.sheet ?? [];
  const activeSection =
    sections.find((section) => section.id === tab) ?? sections[0];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Breadcrumbs
          items={[
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: `${reportYear} · What was sent` },
          ]}
        />

        {/* 🆕 DOWNLOAD PDF — Betty, 2026-10-01. What was sent, frozen. */}
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <h1 className="text-h1 font-bold text-ink">
            {reportYear} Annual Report — what was sent
          </h1>
          <DownloadPdfButton
            build={() =>
              downloadAcenPdf({
                year: reportYear,
                sections,
                submission,
                frozen: true,
              })
            }
          />
        </div>
      </div>

      {/* ── THE BAND THAT SAYS WHAT THIS PAGE IS ──────────────────────────
          At the top, and not skippable, because this screen is a near-twin of
          the live sheet and the difference between them is the whole point.
          Somebody who lands here from a bookmark has to know in one line that
          these figures are history rather than today's. */}
      <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
          <CheckCircleIcon size={16} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-action">
            Sent {longDate(submission.sentOn)}
            {submission.by ? ` by ${submission.by}` : ""}.
          </p>
          {/* ── 🔴 THE EXPLANATORY SENTENCE WAS CUT — Dinesh, 2026-09-23 ──
              It read: "These are the figures as they went. They do not change,
              even if the records behind them are corrected later — which is
              what makes them an answer to 'what did we tell ACEN?'."

              It was written on the argument that somebody arriving from a
              bookmark needs telling that this screen is history rather than
              today. That argument is answered ABOVE IT, twice already: the
              page title ends "— what was sent", and this band's own first line
              gives the date it was sent and the person who sent it.

              🔑 A BAND THAT STATES A FACT AND THEN EXPLAINS WHY THE FACT
              MATTERS IS TWO BANDS. The date is the fact, and it is the one
              thing anybody landing here is looking for; the paragraph under it
              pushed that date up into a heading for itself and turned a
              one-glance band into something to read.

              ⚠️ WHAT THE SENTENCE SAID IS STILL TRUE AND STILL MATTERS — a
              frozen submission is the point of the whole screen. It belongs
              where somebody is asking the question, which is the developer
              guide at `#/dev/reports-acen` and `acenfull.md` §🅓, not on the
              page they already opened knowing the answer.

              A resend leaves the earlier date behind rather than losing it.
              Two submissions for one year is a real thing to be able to see,
              and silently overwriting the first would be this screen doing
              exactly what it exists to prevent. */}
          {submission.supersededOn && (
            <p className="mt-1.5 text-sm text-ink-2">
              This replaced an earlier submission sent{" "}
              {longDate(submission.supersededOn)}.
            </p>
          )}
        </div>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <Tabs
          tabs={sections.map((section) => ({
            key: section.id,
            label: section.name,
          }))}
          active={activeSection.id}
          onChange={setTab}
          idPrefix="acen-archive"
        />

        <TabPanel idPrefix="acen-archive" tabKey={activeSection.id}>
          <ArchiveTable
            section={activeSection}
            live={live.find((s) => s.id === activeSection.id)}
          />
        </TabPanel>
      </section>

      {/* ── 🗑️ AN "IF ONE OF THESE WAS WRONG" CARD STOOD HERE ────────────
          Removed 2026-09-21, Dinesh's call. It explained that a sent report is
          never edited or deleted and linked to the live sheet for a resend.

          🔑 Every word of it was true and none of it was being asked. Somebody
          on this page is answering "what did we tell ACEN?" — they are reading
          a record, not preparing to correct one. A standing panel about
          correction turns every visit into a page that ends by raising a
          problem, which is #26's scope-foot mistake in a different costume: it
          answered a question nobody had yet.

          ⚠️ THE RULE IT DESCRIBED IS UNCHANGED — there is still no edit and no
          delete, and `acenStore.js` records why at length. And nothing is
          stranded: the route to a resend is screen 1 → the program's
          worksheet → the sheet, which is the same way anybody reaches it for
          a year that has not gone yet. */}
    </div>
  );
}

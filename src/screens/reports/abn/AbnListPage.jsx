import {
  CheckCircleIcon,
  ChevronRightIcon,
} from "../../../components/icons";
import { abnYearRows } from "./abnYears";
import { WORK_MODULES } from "./abnModules";
import { moduleState, peekAbnState, submissionFor, useAbnState } from "./abnStore";
/* ⚠️ Demo — the one completed year. `abnSeed.js` says how it is removed. */
import { seedAbn } from "./abnSeed";
import { abnSheet } from "./abnSheet";
import { abnPeriod } from "./abnYears";
import { abnReportById } from "../../../config/abn";
import DownloadPdfButton from "../DownloadPdfButton";
import { downloadAbnYearPdf } from "../reportPdf";

/* 🆕 Betty, 2026-10-01 — one Download PDF per year card, the ACEN list's
   button (Dinesh: same style on both reports). The year's three reports go
   into one file; a sent report gives what WENT, an unsent one today's sheet
   marked Draft. Read at the click, like the ACEN list. */
function downloadYear(row) {
  const state = peekAbnState();
  return downloadAbnYearPdf({
    year: row.year,
    period: abnPeriod(row.year).label,
    entries: row.reports.map((r) => {
      const submission = submissionFor(state, row.year, r.id);
      return {
        report: abnReportById(r.id),
        sections: submission ? submission.sheet ?? [] : abnSheet(row.year, r.id, state),
        submission,
        frozen: Boolean(submission),
      };
    }),
  });
}

/* ============================================================================
   ABN SCREEN 1 — THE YEAR LIST
   ----------------------------------------------------------------------------
   `#/reports/abn`. Roadmap #39, and the ACEN list's twin on purpose: Betty
   learned that screen, so this one asks her to learn nothing new. Same year
   card, same chip, same "open report" eyebrow, same older-years section.

   ── 🔴 THREE REPORT ROWS PER YEAR — Betty, 2026-09-28, question 2 ───────
   "The Martin and Bibb PN Stand-alone programs require separate reports for
   a total of three reports." Until her answer this card held ONE progress
   bar for "ADN and PN together". It now holds a row per report — the ACEN
   card's shape, where a year holds a worksheet per program type:

     ADN   ADN, with the Embedded PN      the 1plus1 report
     PN    PN Stand-Alone, Martin
     PN    PN Stand-Alone, Bibb

   Each row says how far that report has got and opens its own worksheet. A
   sent report's row opens what was sent instead — its worksheet is only a
   record by then.

   ── 🗑️ THE PORTAL LOGIN WAS HERE, 2026-09-24 → 09-28 ─────────────────────
   An "Add login" button on each row opened a dialog that kept the report's
   NCLEX program code and showed the portal password. Dinesh, 2026-09-28:
   Betty never asked for it — we added it — and three codes, a dialog and a
   store for something she already has is complication for nothing. Gone,
   with the dialog and the store behind it.

   ── 🔴 THE DEADLINE, SAID ONCE — Betty, question 5 ──────────────────────
   "The ABN report is due in April with a two-week time frame." The card
   said "ABN emails in October, due 30 days after" until her answer. It now
   says the April after the year closes, and the two weeks — no day, because
   nobody has given one (`config/abn.js`).

   ── NO FIGURE ON THIS PAGE ──────────────────────────────────────────────
   The ACEN list's rule, kept: a rate printed on a menu is a rate with no
   period beside it.
   ========================================================================= */

const longDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

function YearChip({ row }) {
  if (row.state === "sent") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-action-edge bg-action-wash px-3 py-1 text-label text-action">
        <CheckCircleIcon size={14} />
        Sent {longDate(row.sentOn)}
      </span>
    );
  }
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-label",
        row.state === "progress"
          ? "border-line-strong bg-surface-alt text-ink-2"
          : "border-line-strong bg-surface text-ink-muted",
      ].join(" ")}
    >
      {row.state === "progress" ? "In progress" : "Not started"}
    </span>
  );
}

/* The first module still to check — where the row takes her. */
function nextModule(year, reportId) {
  const s = peekAbnState();
  return (
    WORK_MODULES.find((m) => {
      const st = moduleState(s, year, reportId, m);
      return st !== "done" && st !== "skip";
    }) ?? WORK_MODULES[0]
  );
}

/* Written words, not a colour — the ACEN row's rule. */
function statusLabel(report) {
  if (report.state === "sent") return `Sent ${shortDate(report.sentOn)}`;
  if (report.state === "none") return "Not started";
  return `${report.progress.done} of ${report.progress.total} checked`;
}

/* ── ONE REPORT ──────────────────────────────────────────────────────────
   The ACEN program row: a code box, the name and what it covers, where it
   stands, a chevron. */
function ReportRow({ year, report }) {
  const sent = report.state === "sent";
  const next = nextModule(year, report.id);
  const href = sent
    ? `#/reports/abn/archive/${year}/${report.id}`
    : `#/reports/abn/${year}/${report.id}/${next.id}`;

  return (
    <li className="flex items-center border-b border-line-soft last:border-b-0">
      <a
        href={href}
        aria-label={`${report.name}, ${statusLabel(report)}`}
        className={[
          "group flex min-w-0 flex-1 items-center gap-4 px-5 py-4",
          "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="inline-flex h-8 min-w-11 shrink-0 items-center justify-center rounded-[6px] bg-action-wash px-2 font-mono text-sm text-action ring-1 ring-action-edge ring-inset"
        >
          {report.code}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">{report.name}</span>
          <span className="mt-0.5 block text-data text-ink-muted">{report.detail}</span>
        </span>

        <span
          className={[
            "shrink-0 text-sm",
            sent ? "text-action" : report.state === "none" ? "text-ink-faint" : "text-ink-2",
          ].join(" ")}
        >
          {statusLabel(report)}
        </span>

        <span
          aria-hidden="true"
          className="shrink-0 text-ink-faint transition-[color,transform] duration-quick ease-out-soft group-hover:translate-x-0.5 group-hover:text-action"
        >
          <ChevronRightIcon size={16} />
        </span>
      </a>
    </li>
  );
}

const LINK =
  "group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

function YearCard({ row }) {
  const unsent = row.reports.filter((r) => r.state !== "sent");

  return (
    <article
      aria-label={`FY ${row.year} annual reports`}
      className="overflow-hidden rounded-lg border border-line bg-surface"
    >
      <header className="flex items-center gap-4 border-b border-line bg-surface-sunk px-5 py-4">
        <div className="min-w-0">
          <span className="block text-micro font-medium uppercase text-ink-muted">
            {row.isOpen ? "Open report year" : "Report year"}
          </span>
          <span className="mt-0.5 block font-mono text-h1 tabular-nums text-ink">
            FY {row.year}
          </span>
          {/* 🗑️ 2026-09-30, Dinesh — the period line ("October 1, 2025 –
              September 30, 2026") and the due line ("Due in April 2027 · ABN
              gives two weeks…") were removed from the card: "no need". */}
        </div>
        <span className="ml-auto shrink-0">
          <YearChip row={row} />
        </span>
      </header>

      <ul>
        {row.reports.map((report) => (
          <ReportRow
            key={report.id}
            year={row.year}
            report={report}
          />
        ))}
      </ul>

      {/* ── THE SHEETS — ONE PER REPORT STILL TO SEND ───────────────────────
          The rows are the worksheets; these are what Betty keeps open beside
          ABN's portal. A sent report's row already opens what was sent, so
          it has no link here. */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft bg-surface-sunk px-5 py-3">
        {unsent.length > 0 && (
          <>
          <span className="text-sm text-ink-muted">Sheet to copy into ABN’s form</span>
          {unsent.map((report) => (
            <a key={report.id} href={`#/reports/abn/${row.year}/${report.id}/preview`} className={LINK}>
              {report.short}
              <span
                aria-hidden="true"
                className="transition-transform duration-quick ease-out-soft group-hover:translate-x-0.5"
              >
                <ChevronRightIcon size={14} />
              </span>
            </a>
          ))}
          </>
        )}
        <DownloadPdfButton className="ml-auto" build={() => downloadYear(row)} />
      </div>
    </article>
  );
}

export default function AbnListPage() {
  seedAbn();
  /* Subscribed so the rows follow the store. */
  useAbnState();

  const rows = abnYearRows();
  const open = rows.filter((row) => row.isOpen);
  const older = rows.filter((row) => !row.isOpen);

  return (
    <>
      <header className="min-w-0">
        <h1 className="text-h1 font-bold text-ink">ABN Annual Report</h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          Three reports a year to the Alabama Board of Nursing — the ADN
          (1plus1, because its Embedded track can leave with a PN) and one for
          each Stand-Alone PN. The answers are typed into ABN’s own website,
          module by module.
        </p>
      </header>

      <section className="flex flex-col gap-shell">
        {open.map((row) => (
          <YearCard key={row.year} row={row} />
        ))}
      </section>

      {/* ── OLDER YEARS ─────────────────────────────────────────────────
          The same section ACEN has, without its search and year filter —
          those were built for year six, and a copy of them here would be
          the third copy of one control. When the archive is long enough to
          need them, they move into `components/ui` and both lists use it. */}
      {older.length > 0 && (
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="text-h3 text-ink">Older year reports</h2>
          <p className="mt-1 text-sm text-ink-muted">
            What the college has already sent. These are held as they went and
            cannot be edited.
          </p>
          <div className="mt-5 flex flex-col gap-shell">
            {older.map((row) => (
              <YearCard key={row.year} row={row} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

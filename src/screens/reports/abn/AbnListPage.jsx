import { useState } from "react";
import {
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  KeyIcon,
} from "../../../components/icons";
import { ABN_DUE } from "../../../config/abn";
import { abnYearRows } from "./abnYears";
import { WORK_MODULES } from "./abnModules";
import { loginFor, moduleState, peekAbnState, useAbnState } from "./abnStore";
import AbnLoginDialog from "./AbnLoginDialog";
/* ⚠️ Demo — the one completed year. `abnSeed.js` says how it is removed. */
import { seedAbn } from "./abnSeed";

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

   ── THE PORTAL LOGIN, ON EACH ROW ───────────────────────────────────────
   🟢 ABN: log in with the NCLEX program code; the password is the code
   followed by the fiscal year. Three reports are three codes, so the one
   button that sat beside the page title (Dinesh, 2026-09-24) moved onto each
   row: "Add login" until she has typed that report's code, "Login" after.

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
   stands, a chevron. The login button sits OUTSIDE the link, beside it — a
   button inside a link is two targets in one, and the key opens a dialog
   rather than going anywhere. */
function ReportRow({ year, report, isOpen, onLogin, hasLogin }) {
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

      {/* Only where there is still work — a sent report needs no login. */}
      {isOpen && !sent && (
        <span className="shrink-0 pr-5">
          <button
            type="button"
            onClick={onLogin}
            className={[
              "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-field border px-2.5 text-label font-medium",
              "transition-colors duration-quick ease-out-soft",
              "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            ].join(" ")}
          >
            <KeyIcon size={13} />
            {hasLogin ? "Login" : "Add login"}
          </button>
        </span>
      )}
    </li>
  );
}

const LINK =
  "group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

function YearCard({ row, store, onLogin }) {
  const sent = row.state === "sent";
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
          {/* Both ends of the year, always. "FY 2026" alone reads as the
              calendar year to anybody who has just come from ACEN. */}
          <span className="mt-0.5 block text-sm text-ink-muted">
            {row.period.label}
          </span>
          {/* ── WHEN IT IS DUE — only while there is work left ─────────────
              A sent year's chip already carries its date, and a deadline
              beside "Sent" is a deadline that no longer applies. */}
          {!sent && (
            <span className="mt-1.5 flex items-center gap-1.5 text-data text-ink-2">
              <span aria-hidden="true" className="shrink-0 text-ink-faint">
                <ClockIcon size={13} />
              </span>
              Due in {row.period.due} · ABN gives {ABN_DUE.window} to complete and submit
            </span>
          )}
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
            isOpen={row.isOpen}
            hasLogin={loginFor(store, report.id) != null}
            onLogin={() => onLogin(report)}
          />
        ))}
      </ul>

      {/* ── THE SHEETS — ONE PER REPORT STILL TO SEND ───────────────────────
          The rows are the worksheets; these are what Betty keeps open beside
          ABN's portal. A sent report's row already opens what was sent, so
          it has no link here. */}
      {unsent.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft bg-surface-sunk px-5 py-3.5">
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
        </div>
      )}
    </article>
  );
}

export default function AbnListPage() {
  seedAbn();
  /* Subscribed so the rows and the login buttons follow the store. */
  const store = useAbnState();
  const [loginReport, setLoginReport] = useState(null);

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

      <AbnLoginDialog
        open={loginReport != null}
        onClose={() => setLoginReport(null)}
        year={open[0]?.year}
        report={loginReport}
      />

      <section className="flex flex-col gap-shell">
        {open.map((row) => (
          <YearCard key={row.year} row={row} store={store} onLogin={setLoginReport} />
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
              <YearCard key={row.year} row={row} store={store} onLogin={setLoginReport} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

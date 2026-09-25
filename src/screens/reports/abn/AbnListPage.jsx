import { useState } from "react";
import Button from "../../../components/ui/Button";
import {
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  KeyIcon,
} from "../../../components/icons";
import { CURRENT_ABN_YEAR, abnYearRows } from "./abnYears";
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

   ── WHAT IS DIFFERENT, AND WHY ──────────────────────────────────────────
     ONE ROW OF PROGRESS, NOT TWO WORKSHEETS
       ABN takes one report for ADN and PN together (`config/abn.js`). ACEN's
       card lists a worksheet per programme type; this card has a single
       "how far along" — sixteen modules, and how many are checked.

     THE PORTAL LOGIN IS ONE BUTTON AWAY
       🟢 ABN: log in with the NCLEX program code; the password is the code
       followed by the fiscal year. It is the first thing Betty needs on the
       morning ABN's email arrives, and the thing she is least likely to
       remember from a year ago.

       🔴 It was printed on the year card as a placeholder until Dinesh's
       review, 2026-09-24: nobody could tell who puts it there. It is now a
       button beside the page title — "Add your ABN login" until she has,
       "ABN login" after — opening `AbnLoginDialog`. It belongs to the page,
       not to a year: the code is the college's and outlives every report.

     THE DEADLINE IS SAID ONCE
       🟢 "You will have 30 days to submit the report." The period closing
       and the 30 days are the two dates that decide when the work happens,
       so the open card says both.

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

/* ── HOW FAR ALONG ───────────────────────────────────────────────────────
   A bar AND the words. The bar is what reads across a desk; the words are
   what a screen reader and a printout keep. Colour alone never carries it. */
function Progress({ done, total }) {
  const share = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-ink-2">
          <span className="font-mono font-medium tabular-nums text-ink">
            {done}
          </span>{" "}
          of{" "}
          <span className="font-mono tabular-nums">{total}</span> modules
          checked
        </p>
        <p className="font-mono text-sm tabular-nums text-ink-muted">
          {share}%
        </p>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label="Modules checked"
        className="mt-2 h-2 overflow-hidden rounded-full bg-surface-alt"
      >
        <div
          className="h-full rounded-full bg-action transition-[width] duration-quick ease-out-soft"
          style={{ width: `${share}%` }}
        />
      </div>
    </div>
  );
}

/* The first module still to check — where "Continue" takes her. */
function nextModule(year) {
  const s = peekAbnState();
  return (
    WORK_MODULES.find((m) => {
      const st = moduleState(s, year, m);
      return st !== "done" && st !== "skip";
    }) ?? WORK_MODULES[0]
  );
}

const LINK =
  "group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-quick ease-out-soft group-hover:translate-x-0.5"
    >
      <ChevronRightIcon size={14} />
    </span>
  );
}

function YearCard({ row }) {
  const sent = row.state === "sent";
  const next = nextModule(row.year);
  const allDone = row.progress.done === row.progress.total;

  return (
    <article
      aria-label={`FY ${row.year} annual report`}
      className="overflow-hidden rounded-lg border border-line bg-surface"
    >
      <header className="flex items-center gap-4 border-b border-line bg-surface-sunk px-5 py-4">
        <div className="min-w-0">
          <span className="block text-micro font-medium uppercase text-ink-muted">
            {row.isOpen ? "Open report" : "Report year"}
          </span>
          <span className="mt-0.5 block font-mono text-h1 tabular-nums text-ink">
            FY {row.year}
          </span>
          {/* Both ends of the year, always. "FY 2026" alone reads as the
              calendar year to anybody who has just come from ACEN. */}
          <span className="mt-0.5 block text-sm text-ink-muted">
            {row.period.label}
          </span>
        </div>
        <span className="ml-auto shrink-0">
          <YearChip row={row} />
        </span>
      </header>

      {!sent && (
        <div className="flex flex-col gap-5 px-5 py-5">
          <Progress {...row.progress} />

          {/* ── WHEN THE WORK HAPPENS ─────────────────────────────────────
              Only on the open year. On a sent year it describes a month
              that is over. */}
          {row.isOpen && (
            <p className="flex items-start gap-2 text-sm leading-[1.65] text-ink-2">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint">
                <ClockIcon size={14} />
              </span>
              <span>
                The year closes on September 30, {row.year}. ABN emails in
                October, and the report is due 30 days after that.
              </span>
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-soft bg-surface-sunk px-5 py-3.5">
        {sent ? (
          <>
            <a href={`#/reports/abn/archive/${row.year}`} className={LINK}>
              See what was sent for FY {row.year}
              <Arrow />
            </a>
            <a
              href={`#/reports/abn/${row.year}/${WORK_MODULES[0].id}`}
              className="rounded-sm text-sm text-ink-2 underline-offset-2 hover:text-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Open the worksheet
            </a>
          </>
        ) : (
          <>
            <a href={`#/reports/abn/${row.year}/${next.id}`} className={LINK}>
              {allDone
                ? "Open the worksheet"
                : row.state === "none"
                  ? "Start with module 1"
                  : `Continue — module ${next.n}, ${next.title}`}
              <Arrow />
            </a>
            <a
              href={`#/reports/abn/${row.year}/preview`}
              className="rounded-sm text-sm text-ink-2 underline-offset-2 hover:text-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Sheet to copy into ABN’s form
            </a>
          </>
        )}
      </div>
    </article>
  );
}

export default function AbnListPage() {
  seedAbn();
  /* Subscribed so the progress bar and the login button follow the store. */
  const store = useAbnState();
  const [loginOpen, setLoginOpen] = useState(false);
  const hasLogin = loginFor(store) != null;

  const rows = abnYearRows();
  const open = rows.filter((row) => row.isOpen);
  const older = rows.filter((row) => !row.isOpen);

  return (
    <>
      {/* `items-center` — Dinesh, 2026-09-24. Top-aligned, the button sat
          level with the title and floated above the two-line block it
          belongs to; centred, it sits on the header's own axis. */}
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">ABN Annual Report</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            One report a year to the Alabama Board of Nursing, for ADN and PN
            together. The answers are typed into ABN’s own website, module by
            module.
          </p>
        </div>

        {/* ── THE LOGIN, BESIDE THE TITLE ─────────────────────────────────
            The label changes with the state, so the button says what
            pressing it does: ADD when there is nothing, and simply the name
            of the thing once it is there. Outline, not primary — the primary
            on this page is the work itself, "Continue" on the open year. */}
        <Button
          variant="outline"
          icon={KeyIcon}
          onClick={() => setLoginOpen(true)}
        >
          {hasLogin ? "ABN login" : "Add your ABN login"}
        </Button>
      </header>

      <AbnLoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        year={CURRENT_ABN_YEAR}
      />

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

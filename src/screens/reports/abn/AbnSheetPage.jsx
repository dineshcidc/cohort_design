import { useState } from "react";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import {
  AlertIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronRightIcon,
} from "../../../components/icons";
import { getProfile } from "../../../config/profile";
import { abnReportById } from "../../../config/abn";
import { WORK_MODULES, moduleNumber } from "./abnModules";
import { abnPeriod, abnYearKnown } from "./abnYears";
import { abnSheet, sheetBlanks } from "./abnSheet";
import {
  moduleState,
  progressFor,
  sendReport,
  submissionFor,
  useAbnState,
} from "./abnStore";
/* ⚠️ Demo — the one completed year. `abnSeed.js` says how it is removed. */
import { seedAbn } from "./abnSeed";
import DownloadPdfButton from "../DownloadPdfButton";
import { downloadAbnPdf } from "../reportPdf";

/* ============================================================================
   ABN SCREEN 3 — THE SHEET TO COPY INTO ABN'S FORM
   ----------------------------------------------------------------------------
   `#/reports/abn/2026/adn/preview`. Roadmap #42, first half. One sheet per
   report since Betty's answer to question 2 (2026-09-28) — the ADN and each
   Stand-Alone PN go into ABN's portal under their own login. The last thing Betty
   opens before she logs in to ABN — and the thing that stays open, on the
   left of her screen, while she types into their portal on the right.

   ── 🔑 A COPY SHEET, NOT A PDF — the ACEN sheet's argument, stronger here ─
   ABN's report IS a web form. Nothing is uploaded, nothing is attached. So
   the useful output is every answer, in the portal's order, with a Copy
   button beside each box's worth — never a document to print and retype.

   🆕 2026-10-01 — Betty asked for a download anyway, for the record. The
   sheet is unchanged; Download PDF beside "Back" writes every module to one
   file (`reportPdf.js`). Copying is still how the portal gets filled.

   ── 🔴 ONE MODULE AT A TIME — Dinesh, 2026-09-24 ────────────────────────
   The first version stacked all sixteen modules down the right, with the
   left list jumping between them. Dinesh: "all card show in open state —
   athellaam venaam, same form page maadhiri-ye, endha card click panromo
   adha mattum right side kaattinaa podhum, left side selected state colour."

   🔑 He is right, and the portal is the reason. ABN shows ONE module per
   page; Betty types module 5, saves, and moves to 6. A sheet showing all
   sixteen made her find her place in a page ten screens long every time she
   looked back from the other window. One module on the right, the same list
   and the same selected state as the worksheet on the left, and a
   Previous / Next at the foot — the two windows now step together.

   ── ENTRIES, WHERE THE PORTAL TAKES THEM ONE AT A TIME ──────────────────
   🟢 ABN: "Some modules have multiple site/curriculum entries. YOU MUST SAVE
   AFTER EVERY ENTRY then use the NEXT button to go forward." So a site and
   a course are each a small block — "Entry 1 of 2" — and that warning sits
   at the top of those two modules. It moved here from the worksheet: this
   is the page open while she types into the portal.

   ── NO PER CENT SIGNS ───────────────────────────────────────────────────
   A value is exactly the characters for the box.
   ========================================================================= */

const SEND = "send";

function CopyButton({ copied, onCopy }) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className={[
        "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-field border px-2.5 text-label font-medium",
        "transition-colors duration-quick ease-out-soft",
        copied
          ? "border-action bg-action-wash text-action"
          : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
      ].join(" ")}
    >
      {copied && <CheckIcon size={13} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/* Label, value, Copy. A blank row gets no button — copying a dash into a
   regulator's form is worse than noticing the gap.

   🔴 EVERY VALUE STARTS ON ONE LINE — Dinesh, 2026-09-24. Values used to be
   right-aligned, except long ones (an address) which were left-aligned in a
   capped block — so the address sat in the middle of the card and the site
   name and student count sat at the right edge. The label column now has a
   fixed width (the colgroup's first column) and every value starts at the
   same x, short or long. The eye runs down one line; the Copy buttons run
   down another. */
function Row({ row, copied, onCopy, frozen = false }) {
  const missing = row.value == null;
  /* Already on ABN's form from last year — a course description Setup does
     not hold (Betty, ABN question 1). Not a blank, and nothing to copy. */
  const kept = missing && row.kept;
  return (
    <tr className="border-b border-line-soft last:border-b-0">
      <td className="px-5 py-3 align-middle">
        <span className="block text-sm text-ink-2">{row.label}</span>
        {row.hint && <span className="mt-0.5 block text-data text-ink-muted">{row.hint}</span>}
      </td>
      <td className="px-5 py-3 text-left align-middle">
        <span
          className={[
            "block break-words font-mono tabular-nums",
            row.long ? "max-w-[32rem] whitespace-pre-line text-sm leading-[1.65]" : "text-body",
            missing ? "text-ink-faint" : "font-medium text-ink",
          ].join(" ")}
        >
          {kept ? (
            <span className="font-sans text-sm font-normal text-ink-muted">Kept on ABN’s form from last year</span>
          ) : (
            row.value ?? "—"
          )}
        </span>
      </td>
      <td className="w-24 px-5 py-3 text-right align-middle">
        {!missing && !frozen && <CopyButton copied={copied} onCopy={onCopy} />}
      </td>
    </tr>
  );
}

/* A 36px step button with the chevron inside an inline-flex — `Button`
   puts children in a plain span, and a block svg beside text wraps. */
function StepButton({ onClick, back = false, children, primary = false }) {
  return (
    <Button variant={primary ? "action" : "outline"} className="whitespace-nowrap" onClick={onClick}>
      <span className="inline-flex items-center gap-1.5">
        {back && <ChevronRightIcon size={14} className="rotate-180" />}
        {children}
        {!back && <ChevronRightIcon size={14} />}
      </span>
    </Button>
  );
}

function Card({ n, of, title, action, children, foot }) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-surface-sunk px-5 py-4">
        <div className="min-w-0">
          <p className="text-micro font-medium uppercase text-ink-muted">Module {n} of {of}</p>
          <h2 className="mt-1 text-h3 text-ink">{title}</h2>
        </div>
        {action && <span className="ml-auto shrink-0">{action}</span>}
      </header>
      {children}
      {foot && (
        <footer className="flex flex-wrap items-center gap-3 border-t border-line bg-surface-sunk px-5 py-3.5">
          {foot}
        </footer>
      )}
    </article>
  );
}

/* `frozen` — the archive. No Copy buttons, because nothing is being typed
   anywhere; the page is a record to read. The ACEN archive's rule. */
function SectionBody({ section, copiedKey, onCopy, frozen = false }) {
  const many = section.groups.length > 1;

  return (
    <>
      {/* What the portal does on this module. Warn tone only for the one
          that loses data — the modules taken one entry at a time. */}
      {section.portalNote && (
        <div
          className={[
            "flex items-start gap-2.5 border-b px-5 py-3",
            many ? "border-warn-500/20 bg-warn-50 text-warn-600" : "border-line-soft bg-surface-sunk text-ink-2",
          ].join(" ")}
        >
          <span aria-hidden="true" className={["mt-0.5 shrink-0", many ? "" : "text-ink-faint"].join(" ")}>
            <AlertIcon size={15} />
          </span>
          <p className="text-sm leading-[1.65]">{section.portalNote}</p>
        </div>
      )}

      {section.groups.map((group, i) => (
        <div key={group.key} className={i > 0 ? "border-t border-line" : ""}>
          {many && (
            <p className="px-5 pt-4 pb-1 text-micro font-medium uppercase text-ink-muted">
              Entry {i + 1} of {section.groups.length}
              {group.title ? ` · ${group.title}` : ""}
            </p>
          )}
          {group.rows.length > 0 ? (
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[40%]" />
                <col />
                <col className="w-28" />
              </colgroup>
              <tbody>
                {group.rows.map((row) => {
                  const key = `${section.id}:${group.key}:${row.key}`;
                  return (
                    <Row key={key} row={row} copied={copiedKey === key} onCopy={() => onCopy(key, row.value)} frozen={frozen} />
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="px-5 py-3 text-sm text-ink-muted">Nothing to enter.</p>
          )}
        </div>
      ))}
    </>
  );
}

/* ── THE LEFT LIST ───────────────────────────────────────────────────────
   The worksheet's list, drawn the same way — number, title, state, and the
   bar and wash for the selected module — so moving between the two screens
   changes nothing but the right-hand side. Buttons, not links: choosing a
   module here changes what is shown, not where the page is. */
function ModulePicker({ sections, current, onPick, store, year, reportId }) {
  const items = [
    /* Numbered by place in THIS report — a PN report has no module 4, so
       it runs 1–16 (see `modulesFor`). Stored archives carry the portal
       position in `n`; it is not what is printed. */
    ...sections.map((s, i) => ({ id: s.id, n: i + 1, title: s.title })),
    { id: SEND, n: sections.length + 1, title: "Preview & submit" },
  ];

  return (
    <nav aria-label="ABN report modules" className="overflow-hidden rounded-lg border border-line bg-surface">
      <p className="border-b border-line bg-surface-sunk px-4 py-4 text-micro font-medium uppercase text-ink-muted">
        Modules, in ABN’s order
      </p>
      <ol className="flex flex-col gap-0.5 py-3">
        {items.map((item) => {
          const here = item.id === current;
          const module = WORK_MODULES.find((m) => m.id === item.id);
          const done = module && moduleState(store, year, reportId, module) === "done";
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onPick(item.id)}
                aria-current={here ? "true" : undefined}
                className={[
                  "relative flex w-full items-center gap-3 px-4 py-2.5 text-left",
                  "transition-colors duration-quick ease-out-soft",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
                  here ? "bg-action-wash" : "hover:bg-surface-sunk",
                ].join(" ")}
              >
                {here && <span aria-hidden="true" className="absolute inset-y-1 left-0 w-[3px] rounded-r-full bg-action" />}
                <span className="w-5 shrink-0 text-right font-mono text-sm tabular-nums text-ink-faint">{item.n}</span>
                <span className={["min-w-0 flex-1 text-sm leading-snug", here ? "font-medium text-action" : "text-ink-2"].join(" ")}>
                  {item.title}
                </span>
                <span aria-hidden="true" className="flex w-4 shrink-0 justify-center">
                  {!module ? (
                    <ChevronRightIcon size={14} className="text-ink-faint" />
                  ) : done ? (
                    <span className="text-action"><CheckCircleIcon size={16} /></span>
                  ) : (
                    <span className="block size-3.5 rounded-full border-2 border-line-strong" />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const longDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/* ── ONE READINESS FIGURE ────────────────────────────────────────────────
   A number and a line under it. Ready is said in the primary with a tick,
   not-ready in warn with the way to fix it — a word and a shape as well as a
   colour, so neither state leans on colour alone. */
function ReadyTile({ label, value, ok, okText, notText, link }) {
  return (
    <div className="rounded-lg border border-line bg-surface px-4 py-4">
      <p className="text-micro font-medium uppercase text-ink-muted">{label}</p>
      <p className="mt-1.5 font-mono text-h1 font-bold tabular-nums text-ink">{value}</p>
      <p className={["mt-1.5 flex items-center gap-1.5 text-sm", ok ? "text-action" : "text-warn-600"].join(" ")}>
        <span aria-hidden="true">{ok ? <CheckCircleIcon size={14} /> : <AlertIcon size={14} />}</span>
        {ok ? okText : notText}
      </p>
      {!ok && link}
    </div>
  );
}

/* ── ONE STEP ────────────────────────────────────────────────────────────
   A numbered circle, a line down to the next, a title and one sentence. The
   last step carries the button, so the action sits at the end of the story
   that explains it rather than floating under a paragraph. */
function Step({ n, title, children, last = false, state = "todo" }) {
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!last && <span aria-hidden="true" className="absolute top-9 bottom-1 left-[17px] w-px bg-line" />}
      <span
        aria-hidden="true"
        className={[
          "flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-sm tabular-nums",
          state === "done"
            ? "border-action bg-action text-ink-invert"
            : state === "here"
              ? "border-action bg-action-wash font-medium text-action"
              : "border-line-strong bg-surface text-ink-2",
        ].join(" ")}
      >
        {state === "done" ? <CheckIcon size={15} /> : n}
      </span>
      <div className="min-w-0 pt-1.5">
        <p className="text-body font-medium text-ink">{title}</p>
        <div className="mt-1 text-sm leading-[1.65] text-ink-2">{children}</div>
      </div>
    </li>
  );
}

/* ── 17 · PREVIEW & SUBMIT ───────────────────────────────────────────────
   🔴 REDESIGNED — Dinesh, 2026-09-24: "module 17 not looks good, try better
   design". It was two paragraphs and a button, which read as small print
   under the real work.

   🔑 It now answers the two questions somebody arriving here actually has,
   in order:

     "Am I ready?"      two tiles — modules confirmed, answers blank — each
                        with the way to fix it when it is not
     "What now?"        three steps. Two happen on ABN's site; the third is
                        the button here. Numbered, because the order is the
                        whole point: SUBMIT on ABN first, THEN mark it sent.

   ⚠️ THIS APP SENDS NOTHING, AND STEP 3 SAYS SO. "Mark as sent" records the
   date and freezes this sheet; ABN's own SUBMIT is what files the report. */
function SubmitCard({ year, report, progress, blanks, sent, firstOpen, foot, onMark, archive = false, n }) {
  const allConfirmed = progress.done === progress.total;

  return (
    <Card n={n} of={n} title="Preview & submit" foot={foot}>
      {!sent && (
        <div className="grid gap-3 border-b border-line-soft bg-surface-sunk px-5 py-5 sm:grid-cols-2">
          <ReadyTile
            label="Modules confirmed"
            value={`${progress.done} / ${progress.total}`}
            ok={allConfirmed}
            okText="Every module is confirmed"
            notText={`${progress.total - progress.done} still to confirm`}
            link={
              firstOpen && (
                <a
                  href={`#/reports/abn/${year}/${report.id}/${firstOpen.id}`}
                  className="mt-1 inline-block text-sm font-medium text-action underline-offset-2 hover:underline"
                >
                  Continue with module {moduleNumber(firstOpen, report)}
                </a>
              )
            }
          />
          <ReadyTile
            label="Blank answers"
            value={blanks}
            ok={blanks === 0}
            okText="Nothing is blank"
            notText={`${blanks === 1 ? "It" : "They"} will go to ABN empty`}
          />
        </div>
      )}

      <ol className="px-5 py-6">
        <Step n={1} title="Press PREVIEW on ABN’s form" state={sent ? "done" : "todo"}>
          Check it against this sheet, one module at a time.
        </Step>
        <Step n={2} title="Press SUBMIT on ABN’s form" state={sent ? "done" : "todo"}>
          ABN locks the report. After this it can only be viewed or printed.
        </Step>
        <Step n={3} title={sent ? "Marked as sent" : "Mark it as sent here"} last state={sent ? "done" : "here"}>
          {sent ? (
            <>
              On {longDate(sent.sentOn)}
              {sent.by ? ` by ${sent.by}` : ""}.{" "}
              {/* Not on the archive itself — it would link to this page. */}
              {!archive && (
                <a
                  href={`#/reports/abn/archive/${year}/${report.id}`}
                  className="font-medium text-action underline-offset-2 hover:underline"
                >
                  See what was sent
                </a>
              )}
            </>
          ) : (
            <>
              <p>
                This app does not send anything to ABN. Once you have submitted
                there, record it here — today’s date is kept, with an exact copy
                of this sheet.
              </p>
              <div className="mt-4">
                <Button variant="action" icon={CheckIcon} onClick={onMark}>
                  Mark this report as sent
                </Button>
              </div>
            </>
          )}
        </Step>
      </ol>
    </Card>
  );
}

export default function AbnSheetPage({ year, reportId, archive = false }) {
  seedAbn();
  const store = useAbnState();
  const reportYear = Number(year);
  const report = abnReportById(reportId);
  const [copiedKey, setCopiedKey] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [picked, setPicked] = useState(null);

  const sent = Number.isNaN(reportYear) ? null : submissionFor(store, reportYear, reportId);

  if (!report || Number.isNaN(reportYear) || !abnYearKnown(reportYear) || (archive && !sent)) {
    return (
      <Page>
        <div className="rounded-lg border border-line bg-surface px-5 py-8">
          <p className="text-sm text-ink-2">
            {archive && report ? `Nothing has been sent to ABN for FY ${year}, ${report.name}.` : "There is no ABN sheet at this address."}
          </p>
          <a href="#/reports/abn" className="mt-2 inline-block text-sm text-action underline-offset-2 hover:underline">
            Back to the ABN report list
          </a>
        </div>
      </Page>
    );
  }

  /* 🔑 The archive draws the STORED sheet — the rows exactly as they were
     sent — and never recomputes. `acenStore.js` has the whole argument. */
  const sections = archive ? sent.sheet : abnSheet(reportYear, reportId, store);
  const blanks = sheetBlanks(sections);
  const progress = progressFor(store, reportYear, reportId);
  const unconfirmed = progress.total - progress.done;
  const period = abnPeriod(reportYear);

  const order = [...sections.map((s) => s.id), SEND];
  /* Defaulted, not initialised — the sections come from the program type,
     and module 4 can drop out of the list. */
  const current = order.includes(picked) ? picked : order[0];
  const at = order.indexOf(current);
  const prevId = order[at - 1];
  const nextId = order[at + 1];
  const section = sections.find((s) => s.id === current);
  const numberOf = (id) => order.indexOf(id) + 1;
  const nameOf = (id) => (id === SEND ? "Preview & submit" : `Module ${numberOf(id)}`);

  const firstOpen = WORK_MODULES.find((m) => {
    const st = moduleState(store, reportYear, reportId, m);
    return st !== "done" && st !== "skip";
  });

  function pick(id) {
    setPicked(id);
    setCopiedKey(null);
    window.scrollTo({ top: 0 });
  }

  function copy(key, value) {
    /* The clipboard rejects on an insecure origin; the value is on screen,
       so a failure is not worth a banner. */
    try {
      navigator.clipboard?.writeText(value);
    } catch {
      /* ignored */
    }
    setCopiedKey(key);
  }

  function send() {
    sendReport(reportYear, reportId, sections, getProfile().name);
    setConfirming(false);
  }

  const foot = (
    <>
      {prevId ? (
        <StepButton back onClick={() => pick(prevId)}>{nameOf(prevId)}</StepButton>
      ) : (
        <span />
      )}
      {nextId && (
        <span className="ml-auto">
          <StepButton primary onClick={() => pick(nextId)}>{nameOf(nextId)}</StepButton>
        </span>
      )}
    </>
  );

  return (
    <Page>
      <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
        <div className="min-w-0 max-w-3xl">
          <h1 className="text-h2 font-bold text-ink">
            {archive ? `FY ${reportYear} · ${report.name} — what was sent` : `FY ${reportYear} · ${report.name} — the sheet to copy`}
          </h1>
          <p className="mt-0.5 text-sm text-ink-2">
            <span className="font-medium text-ink">{period.label}</span>
            <span className="text-ink-muted">
              {archive ? " — exactly as it went to ABN" : " — every answer in the order ABN’s form asks for it"}
            </span>
          </p>
        </div>
        <div className="ml-auto flex shrink-0 flex-wrap items-center gap-3">
          {/* 🆕 DOWNLOAD PDF — Betty, 2026-10-01. Every module in one file,
              not just the one on screen: the PDF is the whole report. */}
          <DownloadPdfButton
            build={() =>
              downloadAbnPdf({
                year: reportYear,
                report,
                period: period.label,
                sections,
                submission: sent,
                frozen: archive,
              })
            }
          />
          <a
            href={archive ? "#/reports/abn" : `#/reports/abn/${reportYear}/${reportId}/${firstOpen?.id ?? WORK_MODULES[0].id}`}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-field border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink-2 transition-colors duration-quick ease-out-soft hover:border-ink-faint hover:bg-surface-sunk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <ChevronRightIcon size={14} className="rotate-180" />
            {archive ? "Back to ABN reports" : "Back to the worksheet"}
          </a>
        </div>
      </div>


      {/* ── THE ARCHIVE SAYS WHAT IT IS, ONCE ────────────────────────────
          The ACEN archive's band: the date and who sent it, and nothing
          more. The title already says "what was sent". */}
      {archive && (
        <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
            <CheckCircleIcon size={16} />
          </span>
          <p className="text-sm font-medium text-action">
            Sent {longDate(sent.sentOn)}
            {sent.by ? ` by ${sent.by}` : ""}.
          </p>
        </div>
      )}

      {!archive && sent && (
        <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
            <CheckCircleIcon size={16} />
          </span>
          <p className="text-sm font-medium text-action">
            This report was marked as sent on {longDate(sent.sentOn)}.{" "}
            <a href={`#/reports/abn/archive/${reportYear}/${reportId}`} className="underline underline-offset-2">
              See what was sent
            </a>
          </p>
        </div>
      )}

      {/* What is not ready — one light line, and nothing at all on the day
          there is nothing to say. The ACEN sheet's rule. */}
      {!sent && (unconfirmed > 0 || blanks > 0) && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-warn-500/20 bg-warn-50 px-4 py-3 text-sm text-warn-600">
          <span aria-hidden="true" className="shrink-0"><AlertIcon size={15} /></span>
          <span>
            {unconfirmed > 0
              ? `${unconfirmed} of ${progress.total} modules are not confirmed yet`
              : "Every module is confirmed"}
            {blanks > 0 ? `, and ${blanks} answer${blanks === 1 ? " is" : "s are"} blank.` : "."}
          </span>
          {firstOpen && (
            <a href={`#/reports/abn/${reportYear}/${reportId}/${firstOpen.id}`} className="font-medium text-action underline-offset-2 hover:underline">
              Continue with module {moduleNumber(firstOpen, report)}
            </a>
          )}
        </div>
      )}

      <div className="grid items-start gap-shell lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-6">
          <ModulePicker sections={sections} current={current} onPick={pick} store={store} year={reportYear} reportId={reportId} />
        </div>

        {current === SEND ? (
          <SubmitCard
            year={reportYear}
            report={report}
            progress={progress}
            blanks={blanks}
            sent={sent}
            firstOpen={firstOpen}
            foot={foot}
            onMark={() => setConfirming(true)}
            archive={archive}
            n={order.length}
          />
        ) : (
          <Card
            n={numberOf(section.id)}
            of={order.length}
            title={section.title}
            foot={foot}
            action={
              /* Nothing to edit once the year has gone. */
              !sent && (
                <a
                  href={`#/reports/abn/${reportYear}/${reportId}/${section.id}`}
                  className="whitespace-nowrap rounded-sm text-sm text-ink-2 underline-offset-2 hover:text-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  Edit in the worksheet
                </a>
              )
            }
          >
            <SectionBody section={section} copiedKey={copiedKey} onCopy={copy} frozen={archive} />
          </Card>
        )}
      </div>

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title={`Mark FY ${reportYear} ${report.name} as sent?`}
        subtitle="This records what the college told ABN, on today’s date."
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
            The answers on this page are kept exactly as they stand. A sent
            report is never edited or deleted — ABN does not allow it either.
          </p>
          {(unconfirmed > 0 || blanks > 0) && (
            <p className="rounded-md bg-warn-50 px-3 py-2.5 text-warn-600">
              {unconfirmed > 0 && `${unconfirmed} module${unconfirmed === 1 ? " is" : "s are"} not confirmed. `}
              {blanks > 0 && `${blanks} answer${blanks === 1 ? "" : "s"} will be recorded blank.`}
            </p>
          )}
        </div>
      </Dialog>
    </Page>
  );
}

/* A `bare` route gets no ground or inset from the shell — the worksheet's
   `Page`, repeated rather than shared while there are only two. */
function Page({ children }) {
  return (
    <div className="min-h-screen bg-app-bg p-shell">
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

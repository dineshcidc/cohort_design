import Button from "../../../components/ui/Button";
import {
  CheckCircleIcon,
  CheckIcon,
  ChevronRightIcon,
} from "../../../components/icons";
import { abnReportById } from "../../../config/abn";
import { fieldShown, moduleById, moduleNumber, modulesFor } from "./abnModules";
import { abnYearKnown, abnPeriod } from "./abnYears";
import {
  confirmModule,
  hasValue,
  moduleState,
  moduleValues,
  progressFor,
  reportFor,
  setField,
  submissionFor,
  useAbnState,
} from "./abnStore";
import AbnFields, { fieldProblem } from "./AbnFields";
import AbnCounted, { countedProblem } from "./AbnCounted";
/* ⚠️ Demo — the one completed year. `abnSeed.js` says how it is removed. */
import { seedAbn } from "./abnSeed";

/* ============================================================================
   ABN SCREEN 2 — THE WORKSHEET
   ----------------------------------------------------------------------------
   `#/reports/abn/2026/adn/institution`. Roadmap #40 and #41 on one page.

   🔴 ONE WORKSHEET PER REPORT — Betty, 2026-09-28: three reports a year
   (ADN, PN Martin, PN Bibb; `config/abn.js`). The address carries the
   report, the title names it, and everything below reads that report only.
   The page itself did not change shape.

   ── 🔑 THE NAVIGATOR IS THE LEFT COLUMN, NOT A SCREEN OF ITS OWN ────────
   #40 was scoped as a separate "module navigator" page. A page of its own
   means going back to it after each of sixteen modules — sixteen extra
   round trips, and her place lost each time. ACEN folded its field-trace
   drawer into the worksheet for the same reason. So the seventeen modules
   are a list down the left, always visible, each with its state, and the
   module she is on fills the right.

   ── 🔑 ONE MODULE AT A TIME, IN THE PORTAL'S ORDER ──────────────────────
   Betty has ABN's portal open beside this. The portal shows one module per
   page and moves with Next; this moves with "Confirm and continue". The two
   windows walk forward together, and the module number on the left is the
   module number on theirs.

   ── WHAT A MODULE CARD SAYS, TOP TO BOTTOM ──────────────────────────────
     number · title · where the answers come from · where it stands
     what ABN's form does here     only where it bites — "save after each"
     "Filled in from FY 2025"       when the answers are last year's draft
     the questions
     Confirm and continue

   ⚠️ CONFIRM IS NOT SAVE. Every answer is kept as it is typed. Confirm
   means "I have checked this for this year" — it is what "how far along"
   counts, and an edit afterwards takes it away (`abnStore.js`).
   ========================================================================= */

const SOURCE = {
  counted: { label: "Counted here", tone: "action" },
  setup: { label: "From Setup", tone: "neutral" },
  facts: { label: "From the college", tone: "neutral" },
  written: { label: "From the college", tone: "neutral" },
};

function SourceTag({ kind }) {
  const source = SOURCE[kind];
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

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric" });

/* ── THE MARK BESIDE EACH MODULE ─────────────────────────────────────────
   Each state a different SHAPE as well as a colour, so the list reads
   in greyscale: a filled tick, an empty ring, and a dash for "does not
   apply". A half-filled ring for "to check" was cut on 2026-09-24 — see
   `moduleState`. */
function StateMark({ state }) {
  if (state === "done") {
    return (
      <span className="text-action">
        <CheckCircleIcon size={16} />
      </span>
    );
  }
  if (state === "skip") {
    return <span className="block h-0.5 w-3 rounded-full bg-line-strong" />;
  }
  return (
    <span
      className={[
        "block size-3.5 rounded-full border-2",
        "border-line-strong",
      ].join(" ")}
    />
  );
}

const STATE_WORD = {
  done: "Confirmed",
  todo: "Not started",
  skip: "Does not apply",
};

function ModuleList({ year, reportId, current, store }) {
  const progress = progressFor(store, year, reportId);

  return (
    <nav aria-label="ABN report modules" className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="border-b border-line bg-surface-sunk px-4 py-4">
        <p className="text-micro font-medium uppercase text-ink-muted">
          Modules, in ABN’s order
        </p>
        <p className="mt-2 text-sm text-ink-2">
          <span className="font-mono font-medium tabular-nums text-ink">{progress.done}</span> of{" "}
          <span className="font-mono tabular-nums">{progress.total}</span> confirmed
        </p>
      </div>

      <ol className="flex flex-col gap-0.5 py-3">
        {modulesFor(abnReportById(reportId)).map((module) => {
          const state = module.kind === "submit" ? null : moduleState(store, year, reportId, module);
          const here = module.id === current;
          const href = hrefFor(year, reportId, module);

          return (
            <li key={module.id}>
              <a
                href={href}
                aria-current={here ? "page" : undefined}
                aria-label={`Module ${moduleNumber(module, abnReportById(reportId))}, ${module.title}${state ? `, ${STATE_WORD[state]}` : ""}`}
                className={[
                  "relative flex items-center gap-3 px-4 py-2.5",
                  "transition-colors duration-quick ease-out-soft",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
                  here ? "bg-action-wash" : "hover:bg-surface-sunk",
                ].join(" ")}
              >
                {/* The bar marks the current module the way the rail marks the
                    current section — one idiom for "you are here". */}
                {here && <span aria-hidden="true" className="absolute inset-y-1 left-0 w-[3px] rounded-r-full bg-action" />}

                <span className="w-5 shrink-0 text-right font-mono text-sm tabular-nums text-ink-faint">
                  {moduleNumber(module, abnReportById(reportId))}
                </span>
                <span
                  className={[
                    "min-w-0 flex-1 text-sm leading-snug",
                    here ? "font-medium text-action" : state === "skip" ? "text-ink-faint" : "text-ink-2",
                  ].join(" ")}
                >
                  {module.title}
                </span>
                <span aria-hidden="true" className="flex w-4 shrink-0 justify-center">
                  {state ? (
                    <StateMark state={state} />
                  ) : (
                    <ChevronRightIcon size={14} className="text-ink-faint" />
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ol>

      {/* The key, once, at the foot — two shapes nobody should have to
          guess at. */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line-soft px-4 py-3 text-label text-ink-muted">
        <span className="flex items-center gap-1.5"><StateMark state="done" /> Confirmed</span>
        <span className="flex items-center gap-1.5"><StateMark state="todo" /> Not started</span>
      </div>
    </nav>
  );
}

function StateChip({ state, carriedFrom, confirmedOn }) {
  if (state === "done") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-action-edge bg-action-wash px-3 py-1 text-label text-action">
        <CheckCircleIcon size={14} />
        Confirmed {shortDate(confirmedOn)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-line-strong bg-surface-alt px-3 py-1 text-label text-ink-2">
      {state === "todo" && carriedFrom ? `Draft from FY ${carriedFrom}` : STATE_WORD[state]}
    </span>
  );
}

/* A thin band with an icon — the one shape every note on this card takes, so
   none of them reads as a paragraph of the form. */
function Band({ icon, tone = "neutral", children }) {
  return (
    <div
      className={[
        "flex items-start gap-2.5 px-5 py-3.5",
        tone === "info" ? "bg-action-wash" : "bg-surface-sunk",
      ].join(" ")}
    >
      <span aria-hidden="true" className={["mt-0.5 shrink-0", tone === "info" ? "text-action" : "text-ink-faint"].join(" ")}>
        {icon}
      </span>
      <p className="text-sm leading-[1.65] text-ink-2">{children}</p>
    </div>
  );
}

function blanksIn(module, values) {
  let blanks = 0;
  for (const field of module.fields ?? []) {
    if (!fieldShown(field, values) || field.type === "checkbox") continue;
    if (field.type === "grid") {
      for (const row of field.rows)
        for (const col of field.cols) if (!hasValue(values[field.id]?.[row.id]?.[col.id])) blanks += 1;
    } else if (field.type !== "checklist" && !hasValue(values[field.id])) {
      blanks += 1;
    }
  }
  return blanks;
}

/* The next and previous module IN THIS REPORT — a PN report has no module 4
   to step through. */
function nextApplicable(store, year, reportId, module) {
  const list = modulesFor(abnReportById(reportId));
  return list[list.findIndex((m) => m.id === module.id) + 1];
}

function previousApplicable(store, year, reportId, module) {
  const list = modulesFor(abnReportById(reportId));
  const at = list.findIndex((m) => m.id === module.id);
  return at > 0 ? list[at - 1] : undefined;
}

const hrefFor = (year, reportId, module) =>
  module.kind === "submit"
    ? `#/reports/abn/${year}/${reportId}/preview`
    : `#/reports/abn/${year}/${reportId}/${module.id}`;

export default function AbnWorksheetPage({ year, reportId, moduleId }) {
  seedAbn();
  const store = useAbnState();
  const reportYear = Number(year);
  const report = abnReportById(reportId);
  const module = moduleById(moduleId);

  /* A module this report does not have — module 4 on a PN report — is not
     a page at all, the same as a module that does not exist. */
  if (!report || !module || module.kind === "submit" || !modulesFor(report).some((m) => m.id === module.id) || Number.isNaN(reportYear) || !abnYearKnown(reportYear)) {
    return (
      <Page>
        <div className="rounded-lg border border-line bg-surface px-5 py-8">
          <p className="text-sm text-ink-2">There is no ABN worksheet at this address.</p>
          <a href="#/reports/abn" className="mt-2 inline-block text-sm text-action underline-offset-2 hover:underline">
            Back to the ABN report list
          </a>
        </div>
      </Page>
    );
  }

  const period = abnPeriod(reportYear);
  const state = moduleState(store, reportYear, reportId, module);
  const { values, carriedFrom } = moduleValues(store, reportYear, reportId, module.id);
  const confirmedOn = reportFor(store, reportYear, reportId).confirmed[module.id];
  const sent = submissionFor(store, reportYear, reportId);

  const next = nextApplicable(store, reportYear, reportId, module);
  const previous = previousApplicable(store, reportYear, reportId, module);

  const typed = module.kind === "facts" || module.kind === "written";
  const problems =
    (module.fields ?? []).filter((f) => fieldShown(f, values) && fieldProblem(f, values[f.id])).length +
    countedProblem(module, values);
  const blanks = blanksIn(module, values);
  const onChange = (fieldId, value) => setField(reportYear, reportId, module.id, fieldId, value);
  const go = (target) => (window.location.hash = hrefFor(reportYear, reportId, target).slice(1));

  function confirmAndContinue() {
    confirmModule(reportYear, reportId, module.id);
    if (next) go(next);
  }

  return (
    <Page>
      {/* ── 🆕 ITS OWN TOP BAR — NO RAIL, NO APP HEADER — Dinesh, 2026-09-24 ─
          "Page open time no need to show sidebar and header — new page-aa
          kaattanum." The worksheet is where Betty spends an afternoon with
          ABN's portal in the other window, and the rail and header cost her
          width she needs for two windows side by side — #8's full-view
          argument, and the reason the route is `bare`.

          🔑 A page without the app's navigation must draw its own way out,
          which is the condition `App.jsx` sets for any screen that hides the
          shell. So the first thing on the page is the way back. */}
      {/* 🆕 The way back sits at the right-hand end — Dinesh, 2026-09-24.
          On the left it came before the title and pushed the one thing the
          page is ABOUT out of the first place the eye lands. The Tracker's
          "Close view" sits at the same end for the same reason. */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-h2 font-bold text-ink">FY {reportYear} · {report.name}</h1>
          <p className="mt-0.5 text-sm text-ink-2">
            <span className="font-medium text-ink">{period.label}</span>
            {/* 🔴 Was "— ADN and PN in one report" until Betty's answer to
                question 2. Now each of the three says what it holds. */}
            <span className="text-ink-muted"> — {report.detail}</span>
          </p>
        </div>
        <a
          href="#/reports/abn"
          className="ml-auto inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-field border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink-2 transition-colors duration-quick ease-out-soft hover:border-ink-faint hover:bg-surface-sunk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <ChevronRightIcon size={14} className="rotate-180" />
          Back to ABN reports
        </a>
      </div>

      {/* A sent year stays readable, and says so once at the top — the ACEN
          sheet's band, for the same reason. */}
      {sent && (
        <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
            <CheckCircleIcon size={16} />
          </span>
          <p className="text-sm font-medium text-action">
            FY {reportYear} {report.name} was sent to ABN on{" "}
            {new Date(sent.sentOn).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.{" "}
            <a href={`#/reports/abn/archive/${reportYear}/${reportId}`} className="underline underline-offset-2">
              See what was sent
            </a>
            {/* Said once, here, so a read-only form is never mistaken for a
                broken one. ABN locks a submitted report; so does this. */}
            <span className="mt-0.5 block font-normal text-ink-2">
              The answers are kept as a record and can no longer be changed.
            </span>
          </p>
        </div>
      )}

      <div className="grid items-start gap-shell lg:grid-cols-[18rem_minmax(0,1fr)]">
        {/* Sticky, so the list stays in reach on a long module — module 11
            runs to six questions. */}
        <div className="lg:sticky lg:top-6">
          <ModuleList year={reportYear} reportId={reportId} current={module.id} store={store} />
        </div>

        <article className="overflow-hidden rounded-lg border border-line bg-surface">
          <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-surface-sunk px-5 py-4">
            <div className="min-w-0">
              <p className="text-micro font-medium uppercase text-ink-muted">
                Module {moduleNumber(module, report)} of {modulesFor(report).length}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h2 className="text-h3 text-ink">{module.title}</h2>
                <SourceTag kind={module.kind} />
              </div>
            </div>
            <span className="ml-auto shrink-0">
              <StateChip state={state} carriedFrom={carriedFrom} confirmedOn={confirmedOn} />
            </span>
          </header>

          {state === "skip" ? (
            <div className="px-5 py-8">
              <p className="text-sm leading-[1.65] text-ink-2">
                ABN asks this only of a 1plus1 program. That is the ADN report —
                a Stand-Alone PN reports on its own and skips this module.
              </p>
            </div>
          ) : (
            <>
              {/* ── 🔑 THE DRAFT, SAID ONCE ───────────────────────────────
                  The whole idea of holding the full report, on the screen
                  where it happens. Worded as an instruction, because the
                  danger with a prefilled form is confirming it unread.

                  🗑️ TWO MORE BANDS STOOD HERE until Dinesh's review,
                  2026-09-24 — "lots of warning icon, etho text katura, adhu
                  edhukku?":

                    "On ABN's form: …"          what the portal does on this
                                                module. The one that matters
                                                — save after every site and
                                                course — moves to the SHEET,
                                                which is open while she types
                                                into the portal. Here it was
                                                advice for a different window.
                    "The choices here are our   a note to the design team, not
                     reading of ABN's form…"    to Betty. `assumed: true` in
                                                `abnModules.js` still marks
                                                them, for whoever matches the
                                                lists to the real form.

                  🔑 A card carrying three bands teaches a reader to skip
                  bands, and then the one that matters goes unread too. */}
              {carriedFrom && state !== "done" && (
                <div className="border-b border-line-soft">
                  <Band icon={<CheckCircleIcon size={15} />} tone="info">
                    <span className="font-medium text-ink">Filled in from FY {carriedFrom}. </span>
                    Check each answer against this year, change anything that has
                    moved, then confirm.
                  </Band>
                </div>
              )}

              {typed ? (
                <AbnFields module={module} values={values} onChange={onChange} readOnly={!!sent} />
              ) : (
                <AbnCounted module={module} year={reportYear} reportId={reportId} values={values} onChange={onChange} readOnly={!!sent} />
              )}
            </>
          )}

          {/* ── THE FOOT: BACK, AND CONFIRM AND CONTINUE ─────────────────
              ABN's own verbs are PREVIOUS and SAVE & CONTINUE; these mirror
              them so the two windows move in step.

              🆕 36px, not 44 — Dinesh, 2026-09-24: "confirm and continue
              button size keep small". `action` is the solid 36px button the
              design system keeps for a consequential action that does not
              complete a form, and that is what this is: it moves on to the
              next module, it does not submit anything.

              🆕 `whitespace-nowrap` on both — the "Module 15 ›" button broke
              onto two lines with the chevron alone on the second. */}
          <footer className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line bg-surface-sunk px-5 py-3.5">
            {previous ? (
              <a
                href={hrefFor(reportYear, reportId, previous)}
                className="whitespace-nowrap rounded-sm text-sm text-ink-2 underline-offset-2 hover:text-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                ‹ Module {moduleNumber(previous, report)}
              </a>
            ) : (
              <span />
            )}

            <div className="ml-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
              {!sent && state !== "skip" && state !== "done" && (problems > 0 || blanks > 0) && (
                <span className={["text-sm", problems > 0 ? "text-danger-500" : "text-ink-muted"].join(" ")}>
                  {problems > 0
                    ? "Fix the answer marked in red first."
                    : `${blanks} left blank`}
                </span>
              )}

              {sent || state === "done" || state === "skip" ? (
                next && (
                  <Button
                    variant={state === "skip" ? "outline" : "action"}
                    className="min-w-32 justify-center whitespace-nowrap"
                    onClick={() => go(next)}
                  >
                    {/* ⚠️ The chevron shares an inline-flex with the words.
                        `Button` wraps its children in a plain span, and
                        Tailwind makes every svg `display: block` — so a
                        chevron dropped in beside the text always took a line
                        of its own, whatever `nowrap` said. */}
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      {next.kind === "submit" ? "Preview the sheet" : `Module ${moduleNumber(next, report)}`}
                      <ChevronRightIcon size={14} />
                    </span>
                  </Button>
                )
              ) : (
                <Button
                  variant="action"
                  icon={CheckIcon}
                  className="whitespace-nowrap"
                  disabled={problems > 0}
                  onClick={confirmAndContinue}
                >
                  {next?.kind === "submit" ? "Confirm" : "Confirm and continue"}
                </Button>
              )}
            </div>
          </footer>
        </article>
      </div>
    </Page>
  );
}

/* The window's own ground and inset, since a `bare` route gets neither from
   the shell. The same 24px the shell uses, so the step from the list into
   the worksheet does not shift anything but the chrome. */
function Page({ children }) {
  return (
    <div className="min-h-screen bg-app-bg p-shell">
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

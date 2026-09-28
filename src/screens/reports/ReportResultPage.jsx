import Alert from "../../components/ui/Alert";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import { ReportsIcon } from "../../components/icons";
import { reportCards } from "./reportsIndex";
import {
  downloadName,
  prettyGenerated,
  savedReportById,
  useSavedReports,
} from "./reportStore";

/* ============================================================================
   A GENERATED REPORT, AS IT WAS TAKEN
   ----------------------------------------------------------------------------
   One view for all four reports, because a generated report already carries
   its own columns — `reportStore.js` freezes them with the rows for exactly
   this reason. Nothing on this page knows what a term or a cohort is.

   ── 🔑 IT DOES NOT RECOMPUTE ANYTHING ───────────────────────────────────
   Every figure here comes out of the record. That is the whole feature: this
   is what the college looked like on the day the report was taken, and
   re-running it on open would quietly replace a filed statement with today's
   answer. The heading says the date loudly for the same reason.

   ── THE PROVENANCE BLOCK IS NOT DECORATION ──────────────────────────────
   Four facts sit above the table: what was asked for, when, by whom, and how
   much it covered. A report separated from those four is a page of numbers
   nobody can defend — and these numbers end up in front of ACEN and the Board
   of Nursing.

   ── DOWNLOAD AND PRINT LIVE HERE, NOT ON THE WORKSPACE ──────────────────
   The rule this menu keeps: those controls act on a TABLE, and the workspace
   has none. Here there is one.

   ⚠️ AND BOTH CARRY THE FILTERS. A CSV that opens as bare columns is a file
   somebody will read as the whole college — so it opens with the report's
   name, its provenance, and ALL FOUR filter lines, above the header row. The
   page prints the same four from the same frozen record, so the file and the
   screen cannot disagree.
   ========================================================================= */

/* ── THE CSV ─────────────────────────────────────────────────────────────
   Hand-built, and it is eight lines rather than a dependency. A CSV writer
   library would bring its own opinions about quoting and its own version to
   keep current, for a file whose entire grammar is: quote it, double the
   quotes inside it.

   ⚠️ EVERY FIELD IS QUOTED, not only the ones that look like they need it. A
   cohort label is "0527 · RN · Traditional · Martin" — the separator this
   product uses everywhere — and one unquoted comma in a future label would
   silently shift every column after it. */
const cell = (value) => {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

/* ── 🔴 THE TOTAL ROW SAYS "Total", ON EVERY SAVED REPORT — 2026-09-28 ──
   Betty, design review Q4: Attrition's last row read "2 semesters" and she
   took it for one more semester. New reports now store "Total"; this puts
   the same word on reports generated BEFORE the fix, which stored the row
   count ("2 semesters", "5 terms", "4 cohorts").

   ⚠️ A LABEL, NOT A FIGURE. A saved report is never recomputed — every
   number stays exactly as it was taken. Only the first cell of the footer,
   which names the row rather than measuring anything, is redrawn. Bumping
   the store key would have deleted the reviewer's own reports to fix one
   word. */
const totalsOf = (record) =>
  record.totals && { ...record.totals, [record.columns[0].key]: "Total" };

function toCsv(record) {
  const lines = [
    [cell(record.title)],
    [cell(`Generated ${prettyGenerated(record.generatedAt)} by ${record.by}`)],
    [cell(`Covers ${record.summary}`)],
    ...(record.note ? [[cell(record.note)]] : []),
    [],
    /* 🆕 EVERY FILTER, ONE PER LINE — the same four the page prints, and for
       the same reason: a file that says only "Martin" leaves a reader to
       assume what happened to the program filter. Two columns so a
       spreadsheet shows them as a small table above the data. */
    ...(record.detail ?? []).map((d) => [cell(d.label), cell(d.value)]),
    /* A blank line between the caption block and the data, so a spreadsheet
       shows context and then a table rather than one block with a header
       buried in it. */
    [],
    /* The banner row, where there is one, so a spreadsheet shows the same
       two groups the screen does. Skipped entirely when no column is grouped
       rather than written as a row of empty strings. */
    ...(record.columns.some((c) => c.group)
      ? [record.columns.map((c) => cell(c.group ?? ""))]
      : []),
    record.columns.map((c) => cell(c.label)),
    ...record.rows.map((row) => record.columns.map((c) => cell(row[c.key]))),
  ];
  if (record.totals) lines.push(record.columns.map((c) => cell(totalsOf(record)[c.key])));
  return lines.map((l) => l.join(",")).join("\r\n");
}

/* `\r\n` above and a BOM here, both for Excel. Without the BOM, Excel on
   Windows opens a UTF-8 CSV in the system codepage and turns the middle dot
   in every cohort label into mojibake — on the one file whose whole purpose
   is to be opened in Excel. */
function download(record) {
  const blob = new Blob(["﻿" + toCsv(record)], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = downloadName(record.reportId, record.generatedAt);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const HEAD =
  "whitespace-nowrap px-4 py-2.5 text-micro font-medium uppercase text-ink-muted";

/* ── ONE RULE FOR TURNING A STORED VALUE INTO A CELL ─────────────────────
   Was a special case on `col.key === "rate"`, which only ever worked because
   Term progression happened to call its percentage "rate". Cohort outcomes
   has TWO percentages, so the column declares what it is instead.

   🔑 `null` prints an em dash, and that is the load-bearing half. A cohort
   with no NCLEX figures yet must not print 0 — zero passed and nobody has
   told us are opposite facts, and on a page that feeds ACEN the difference
   is the whole report. */
function display(col, value) {
  if (value === null || value === undefined || value === "") {
    return col.align === "right" ? "—" : "";
  }
  return col.percent ? `${value}%` : value;
}

/* Consecutive columns under one banner. Returns `null` when no column is
   grouped, so a report that does not need banners does not draw an empty row
   above its header. */
function groupSpans(columns) {
  if (!columns.some((c) => c.group)) return null;

  const out = [];
  for (const col of columns) {
    const last = out[out.length - 1];
    if (last && last.label === (col.group ?? null)) last.span += 1;
    else out.push({ label: col.group ?? null, span: 1 });
  }
  return out;
}

export default function ReportResultPage({ reportId, savedId }) {
  const store = useSavedReports();
  const record = savedReportById(store, savedId);
  const definition = reportCards().find((c) => c.id === reportId);
  const home = `#/reports/${reportId}`;

  if (!record || record.reportId !== reportId) {
    return (
      <>
        <div>
          <Breadcrumbs
            items={[
              { label: "Reports", href: "#/reports" },
              { label: definition?.title ?? "Report", href: home },
              { label: "Not found" },
            ]}
          />
        </div>
        {/* ⚠️ The likely cause is named rather than left to be guessed. Saved
            reports live for the session, so the ordinary way to reach this
            screen is a bookmark from yesterday — not a broken link. */}
        <Alert tone="warn" title="That report is not here">
          It was deleted, or it was generated in an earlier session — saved
          reports do not survive a browser restart yet. Generating it again
          takes a moment, though the figures will be today’s.
        </Alert>
      </>
    );
  }

  const align = (col) => (col.align === "right" ? "text-right" : "text-left");
  const groups = groupSpans(record.columns);

  return (
    <>
      {/* ── 🆕 ONE CARD FOR THE WHOLE HEADER — 2026-09-16, Dinesh ────────
          "top keep breadcrumb, that below white card inside keep the
          program name, all that filter detail with by, generated, covers,
          all as one white card, with print and csv button also."

          🔑 It was three things stacked — a title block on open ground, then a
          separate tinted provenance strip, then the table. That is the shape
          for a page whose heading is CHROME and whose panels are content. Here
          the heading IS content: a filed report is its figures plus the
          statement of what they are, and separating the two lets somebody
          screenshot the table without the sentence that makes it true.

          So: one card. Everything a reader needs to defend this page is inside
          one border, above the numbers it describes. */}
      {/* 🗑️ `mb-5` REMOVED — Dinesh, 2026-09-16. It was stacking: the trail
          and the card below it are two children of `AppShell`'s `<main>`,
          which already puts `gap-section` between them, so a margin on top of
          that gave 52px. The gap is the shell's to set here. */}
      <div className="print:hidden">
        <Breadcrumbs
          items={[
            { label: "Reports", href: "#/reports" },
            { label: record.title, href: home },
            { label: record.label ?? "Report" },
          ]}
        />
      </div>

      <section className="rounded-lg border border-line bg-surface">
        {/* ── 1 · WHAT IT IS, AND WHAT YOU CAN DO WITH IT ──────────────── */}
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 p-6">
          <div className="flex min-w-0 items-start gap-4">
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-action-wash text-action"
            >
              <ReportsIcon size={21} />
            </span>
            <div className="min-w-0">
              <h1 className="text-h1 font-bold text-ink">{record.title}</h1>
              {/* The filter set in the short form it is listed under, so the
                  page and the archive row call the report the same thing. The
                  long form is the grid below. */}
              <p className="mt-1 text-sm text-ink-2">
                {record.label ?? "Everything"}
              </p>
            </div>
          </div>

          {/* 🖨️ Print calls the browser's own dialog — which is also how a PDF
              gets made. A PDF library would be a dependency for something
              Ctrl+P already does, and #8's print view set that precedent. */}
          <div className="flex shrink-0 flex-wrap items-center gap-2 print:hidden">
            <Button variant="create" icon={null} onClick={() => window.print()}>
              Print
            </Button>
            <Button variant="action" icon={null} onClick={() => download(record)}>
              Download CSV
            </Button>
          </div>
        </div>

        {/* ── 2 · EVERY FILTER, INCLUDING THE ONES THAT DID NOTHING ──────
            🔑 This is the part that makes the report defensible. "Martin"
            alone leaves a reader to assume what happened to the program
            filter, and assuming wrong is how a campus figure gets read as a
            college figure. All four lines are printed, and the two states are
            told apart by INK rather than by a badge: a filter that narrowed
            takes `text-ink`, one that did not stays muted.

            ⚠️ Read from the record, never re-derived. A report opened next
            year must print the filters it was taken with, in the words they
            had then. */}
        {record.detail?.length > 0 && (
          <div className="border-t border-line-soft bg-surface-sunk px-6 py-5">
            <p className="text-micro font-medium uppercase text-ink-muted">
              Filters
            </p>
            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
              {record.detail.map((item) => (
                <div key={item.key} className="min-w-0">
                  <dt className="text-data text-ink-muted">{item.label}</dt>
                  <dd
                    className={[
                      "mt-0.5 truncate text-sm",
                      item.narrowed ? "font-medium text-ink" : "text-ink-muted",
                    ].join(" ")}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* ── 3 · WHO TOOK IT, WHEN, AND HOW MUCH IT COVERED ─────────────
            The provenance, on the card's own foot. Three facts, and a report
            separated from them is a page of numbers nobody can defend — these
            end up in front of ACEN and the Board of Nursing. */}
        <div className="border-t border-line-soft px-6 py-5">
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {[
              { label: "Generated", value: prettyGenerated(record.generatedAt), mono: true },
              { label: "By", value: record.by },
              { label: "Covers", value: record.summary },
            ].map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-micro uppercase text-ink-muted">
                  {item.label}
                </dt>
                <dd
                  className={[
                    "mt-0.5 text-sm text-ink",
                    item.mono ? "font-mono tabular-nums" : "",
                  ].join(" ")}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* ── 🆕 WHAT THIS RUN COULD NOT COVER — 2026-09-16, Dinesh ────
              It sat on the New report form until today, unchanged on every
              visit and every filter set — which is the sticky impact bar #46
              deleted, rebuilt somewhere else. Dinesh asked whether it was
              needed; it is, but here.

              🔑 Directly under "Covers 8 cohorts · 24 terms", because that is
              the figure that prompts the question, and this is the artefact
              somebody opens a year later and reads as the whole college. It
              is in the CSV for the same reason.

              ⚠️ From the RECORD, so it describes the run that was taken. Two
              cohorts had no term history that day; whether they have one now
              is a different report's business.

              🗑️ It replaces a caveat that used to be here — "these are the
              figures as they stood" — cut because "Generated · Sep 16, 2026"
              two inches to the left already says it. That one explained a
              date to somebody who had just read one; this one answers a
              question the numbers actually raise. */}
          {record.note && (
            <p className="mt-3 max-w-2xl text-data text-ink-muted">
              {record.note}
            </p>
          )}
        </div>
      </section>

      {/* ── THE TABLE ──────────────────────────────────────────────────
          In its own overflow container, never `table-fixed`. Eight columns of
          which six are two or three characters wide — a fixed table gives
          "Held" the same room as "Cohort", which is the one column that
          carries a sentence. */}
      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-0 text-left">
            <thead>
              {/* ── THE BANNER ROW ─────────────────────────────────────
                  Only where a report groups its columns. Cohort outcomes puts
                  three columns under "Completion" and four under "NCLEX",
                  which is the only thing that stops two adjacent columns both
                  called Rate from being read as one measure.

                  The same idiom the course catalogue uses for "Contact hours
                  per week" and #8 uses for its semester banners — a spanning
                  header over the columns it owns, hairline beneath. */}
              {groups && (
                <tr className="bg-surface-sunk">
                  {groups.map((g, i) => (
                    <th
                      key={i}
                      scope={g.label ? "colgroup" : undefined}
                      colSpan={g.span}
                      className={[
                        HEAD,
                        "border-b border-line-soft",
                        /* A hairline between banners so two groups do not run
                           together; none before the first. */
                        i > 0 && g.label ? "border-l border-line-soft" : "",
                        g.label ? "text-center text-ink-2" : "",
                      ].join(" ")}
                    >
                      {g.label ?? ""}
                    </th>
                  ))}
                </tr>
              )}

              <tr className="bg-surface-sunk">
                {record.columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={[HEAD, align(col), "border-b border-line"].join(" ")}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {record.rows.map((row, i) => (
                <tr
                  key={i}
                  className="transition-colors duration-instant ease-out-soft hover:bg-surface-sunk"
                >
                  {record.columns.map((col) => (
                    <td
                      key={col.key}
                      className={[
                        "border-b border-line-soft px-4 py-3",
                        align(col),
                        /* Figures in mono with `tabular-nums` so a column of
                           them lines up on the digit; the label column stays
                           in the text face. */
                        col.align === "right"
                          ? "font-mono text-data tabular-nums text-ink-2"
                          : "text-sm text-ink",
                      ].join(" ")}
                    >
                      {display(col, row[col.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>

            {record.totals && (
              /* A `<tfoot>`, not a last row. Their own curriculum tables end
                 with a bold Total and a screen reader announces a footer as
                 the summary of the table rather than as one more row. */
              <tfoot>
                <tr className="bg-surface-sunk">
                  {record.columns.map((col) => (
                    <td
                      key={col.key}
                      className={[
                        "px-4 py-3 font-medium",
                        align(col),
                        col.align === "right"
                          ? "font-mono text-data tabular-nums text-ink"
                          : "text-sm text-ink",
                      ].join(" ")}
                    >
                      {display(col, totalsOf(record)[col.key])}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </>
  );
}

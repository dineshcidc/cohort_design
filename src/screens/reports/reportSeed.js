import { BLANK_FILTERS, describeFilters, filterDetail } from "./reportFilters";
import { progressionReport, progressionScope } from "./progressionReport";
import { peekReports, saveReport } from "./reportStore";

/* ============================================================================
   DEMO GENERATED REPORTS — so the populated state is visible
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-16: "generate report show dummy card with view and delete
   icon keep."

   🔑 The same call he made about the Version history tab and the Sites
   addresses, and right for the same reason each time: a prototype that only
   ever shows the empty state teaches nobody what the full one looks like. An
   archive of generated reports is a feature whose entire value is that it
   accumulates — reviewed empty, it reads as a list nobody would ever use.

   ⚠️ DEMO DATA. A real installation starts with none of these, and the empty
   state is still live — delete all three and the screen says "Nothing
   generated yet" exactly as a new college would see it. The developer wiring
   real storage deletes this file and the one import of it.

   ── 🔑 THE ROWS ARE REAL, NOT INVENTED ──────────────────────────────────
   Each seeded report is built by running the actual report function with
   actual filters, so opening one shows a table that adds up. Hand-written rows
   would be four more numbers to keep in step with `demoData.js`, and the first
   one to drift would appear on the screen whose whole promise is that a
   generated figure can be trusted.

   What IS invented is the date and the person — a report generated "just now"
   by one name three times over reads as test data, and the point of the seed
   is that it does not.
   ========================================================================= */

/* Backdated, and spaced the way a term's worth of work actually falls: one at
   the close of the summer term, one when the Director was preparing an ACEN
   submission, one last week. `Date` arithmetic rather than literals so the
   list still reads as recent whenever the prototype is opened. */
function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(9 + (days % 7), (days * 7) % 60, 0, 0);
  return d.toISOString();
}

const DEMO = [
  { filters: { ...BLANK_FILTERS }, by: "Betty Wilson", days: 5 },
  { filters: { ...BLANK_FILTERS, site: "Martin" }, by: "Betty Wilson", days: 34 },
  {
    filters: { ...BLANK_FILTERS, status: "graduated" },
    by: "Marcus Okonjo",
    days: 61,
  },
];

let done = false;

/* ⚠️ GUARDED TWICE. `done` stops a second call inside one page view; the
   `peekReports` check stops the seed landing on top of a session where
   somebody has already generated — or deliberately deleted — reports. Without
   the second guard, deleting all three and refreshing would bring them back,
   which would read as a bug rather than as demo data. */
export function seedReports() {
  if (done) return;
  done = true;
  if (peekReports().length > 0) return;

  /* Oldest first, because `saveReport` puts each new record at the top — so
     the list ends up newest first, which is the order the screen wants. */
  for (const entry of [...DEMO].reverse()) {
    const { columns, rows, totals } = progressionReport(entry.filters);
    if (rows.length === 0) continue;

    saveReport({
      reportId: "progression",
      title: "Term progression",
      label: describeFilters(entry.filters),
      detail: filterDetail(entry.filters),
      filters: entry.filters,
      summary: progressionScope(entry.filters).summary,
      note: progressionScope(entry.filters).note,
      columns,
      rows,
      totals,
      by: entry.by,
      generatedAt: daysAgo(entry.days),
    });
  }
}

import { ALL_COHORTS } from "../cohorts/demoData";
import { ALL_STUDENTS, matchesLens } from "../students/demoData";
import { programmeName, programmeRows } from "../setup/programmes";
import {
  cohortProgrammeKey,
  cohortsMatching,
  programmeRowKey,
} from "./reportFilters";

/* ============================================================================
   #32 ENROLMENT SNAPSHOT — who is studying today, and where
   ----------------------------------------------------------------------------
   The one report in this menu that is not about a period. The other three read
   history — terms that closed, cohorts that finished, students who left. This
   one counts heads, now.

   ── 🔴 IT IS NOT #32 AS THE ROADMAP DESCRIBES IT ────────────────────────
   The page list asks for "headcount on ANY past date", and that cannot be
   built: the app has no term dates. A semester is "Summer 2026", not a span
   of days, so given 13 October 2025 there is no way to say which term it fell
   in or who was enrolled that morning. A date picker here would invite a
   question the data cannot answer, and the answer it gave would be a guess
   with a regulator's name on it.

   So this is the honest version — a count as at now — and the as-at-date
   report becomes possible the day term dates land. `ANALYTICS-PAGES.md`
   records the swap.

   ── A CROSS-TAB, NOT A LIST ─────────────────────────────────────────────
   🔑 Programme down, site across. The question is "which programme and at
   which site", and that is two dimensions — flattened into one row per
   programme-and-site pair it takes eleven rows to say what a grid says in
   five, and the comparison a Director actually makes (Martin against Bibb)
   stops being a glance.

   Sites become COLUMNS, derived from the cohorts in the filter set rather
   than from the site list: filtering to Martin gives a one-column table, not
   a Bibb column of dashes.

   ── ⚠️ COUNTED FROM THE COHORT, NOT FROM THE STUDENT ────────────────────
   A student row carries `program` and `track` of its own, and using them
   would be the obvious build. It is wrong for the reason `trackerData` found
   first: a Mobility student carries `program: "RN"` and only `track` says
   otherwise, so any grouping that reads one without the other quietly files
   them under ADN Traditional.

   Reading the COHORT settles it — the cohort is the thing that has a
   programme, a site and a sitting, and it is what every other report in this
   menu starts from. One join, one answer, and the filters apply to the same
   object.

   ── WHO COUNTS AS STUDYING ──────────────────────────────────────────────
   The `active` lens: on the roster of a cohort still running, and has not
   completed an exit. The same lens #7's "Active students" stat, #15's default
   list and the Sites screen all use — 158 today, and it agrees with all three
   because it is literally the same function.

   ⚠️ Students in exception are IN. An Incomplete or a nursing failure is a
   student still on the roster and still being taught; excluding them would
   report a college smaller than the one that has to be staffed.
   ========================================================================= */

export function enrolmentReport(values) {
  /* In-flight only. A graduated cohort has no one studying in it, which is
     also why `CohortOutcomesPage`'s sibling filter is not offered here. */
  const running = ALL_COHORTS.filter((c) => c.status === "flight");
  const cohorts = cohortsMatching(values, running);
  const ids = new Set(cohorts.map((c) => c.id));

  /* Columns follow the data: the sites these cohorts actually run at, in the
     order the sites list declares them, so two reports never disagree about
     which campus comes first. */
  const siteOrder = [...new Set(running.map((c) => c.site))];
  const sites = siteOrder.filter((site) => cohorts.some((c) => c.site === site));

  /* One bucket per programme that has a cohort running. A programme with
     nobody studying is an absence rather than a row of zeros — and #43 is
     where somebody goes to see that it exists at all. */
  const buckets = new Map();
  for (const cohort of cohorts) {
    const key = cohortProgrammeKey(cohort);
    if (!buckets.has(key)) {
      const row = programmeRows().find((p) => programmeRowKey(p) === key);
      buckets.set(key, {
        key,
        programme: row ? programmeName(row) : `${cohort.program} ${cohort.track ?? ""}`.trim(),
        cohorts: 0,
        total: 0,
        /* ── 🔑 `null` UNTIL A COHORT RUNS THERE ─────────────────────────
           Started at 0 for every site, and that printed "PN Embedded · Bibb ·
           0" — which is true and says the wrong thing. PN Embedded is not
           taught at Bibb at all; a zero claims it is taught there and nobody
           turned up.

           The two are worth telling apart, and the difference is not
           cosmetic: a REAL zero — a cohort running at a site with nobody
           active left in it — is the single most alarming cell this table
           could produce, and it must not sit in a grid of decorative zeros
           where nobody would notice it.

           So a site gets a number only once a cohort of this programme runs
           there. `null` everywhere else, which the result view prints as an
           em dash — the same rule #43 keeps for a programme with no cohorts. */
        bySite: Object.fromEntries(sites.map((s) => [s, null])),
      });
    }
    const bucket = buckets.get(key);
    bucket.cohorts += 1;
    /* The cohort exists here, so this cell is now a count — starting at zero
       rather than staying blank. */
    bucket.bySite[cohort.site] ??= 0;
  }

  for (const student of ALL_STUDENTS) {
    if (!matchesLens(student, "active")) continue;
    const cohort = student.cohort;
    if (!cohort || !ids.has(cohort.id)) continue;

    const bucket = buckets.get(cohortProgrammeKey(cohort));
    if (!bucket) continue;
    /* ⚠️ The COHORT's site, not the student's. They agree today, and if they
       ever stop agreeing the cohort is the one that decides where teaching
       happens — a student record with a stale campus should not move a
       headcount a regulator reads. */
    bucket.bySite[cohort.site] = (bucket.bySite[cohort.site] ?? 0) + 1;
    bucket.total += 1;
  }

  /* Longest programme first, the order #43 sorts its own list in, so the two
     screens read the same way down the page. */
  const order = programmeRows().map(programmeRowKey);
  const rows = [...buckets.values()]
    .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key))
    .map(({ key, bySite, ...rest }) => ({ ...rest, ...bySite }));

  /* ── THE COLUMNS ───────────────────────────────────────────────────────
     Built per run and frozen with the report, which is what lets the site
     columns follow the filters. A third campus needs no change here.

     🔑 The banner appears only where there is more than one site. With one,
     the site column and the total are the same number and a "Students, by
     site" heading over a single column would be a label explaining itself. */
  const columns = [
    { key: "programme", label: "Programme", align: "left" },
    { key: "cohorts", label: "Cohorts", align: "right" },
    ...sites.map((site) => ({
      key: site,
      label: site,
      align: "right",
      ...(sites.length > 1 ? { group: "Students, by site" } : {}),
    })),
    { key: "total", label: "Students", align: "right" },
  ];

  const sum = (key) => rows.reduce((a, r) => a + (r[key] ?? 0), 0);

  const totals =
    rows.length > 0
      ? {
          programme: `${rows.length} programme${rows.length === 1 ? "" : "s"}`,
          cohorts: sum("cohorts"),
          ...Object.fromEntries(sites.map((s) => [s, sum(s)])),
          total: sum("total"),
        }
      : null;

  return { columns, rows, totals, sites };
}

export function enrolmentScope(values) {
  const { rows, totals, sites } = enrolmentReport(values);

  return {
    ready: rows.length > 0,
    summary:
      rows.length === 0
        ? "No students match these filters"
        : `${totals.total} student${totals.total === 1 ? "" : "s"} · ${rows.length} programme${rows.length === 1 ? "" : "s"} · ${sites.length} site${sites.length === 1 ? "" : "s"}`,
    /* ── NO NOTE, AND THAT IS CORRECT ─────────────────────────────────────
       Nothing is omitted from this report. It does not read term history, so
       the go-live gap that limits #27 and #31 does not reach it, and every
       active student has a cohort and a site.

       ⚠️ A sentence about this being a MOMENT rather than a period was
       drafted here and cut, for the reason Dinesh gave twice on 2026-09-16:
       the generated report already prints "Generated · Sep 16, 2026 ·
       4:04 PM" beside the figures, and explaining a date to somebody who has
       just read one is the caveat that teaches people to skip caveats. */
    note: null,
  };
}

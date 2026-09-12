import { useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Tabs, { TabPanel } from "../../components/ui/Tabs";
import CourseIdentity from "../../components/course/CourseIdentity";
import ProgramFormDialog from "./ProgramFormDialog";
import { ChevronRightIcon, TermIcon } from "../../components/icons";
import {
  programmeById,
  programmeName,
  semesterBlocks,
  prereqBlock,
  programmeTotals,
  exitPoint,
} from "./programmes";

/* ============================================================================
   SCREEN #44 — PROGRAM DETAIL
   ----------------------------------------------------------------------------
   🔥 The heart of the Setup module, and the screen the rest of the product is
   measured against. #8's grid is this page's semester blocks turned sideways;
   #11 derives a cohort's graduation term from this page's length; #13 decides
   on-time against it; ACEN's completion rate is a fraction of it.

   The page list asks for four things and each one turned out to be a design
   decision rather than a layout:

     semester structure with courses per semester   → their own table, redrawn
     PN exit point marker for 1plus1 programmes     → DERIVED, not hard-coded
     advertised program length                      → semesters, and why
     tab: curriculum version history                → honest, and empty

   ── THE SEMESTER BLOCK IS THEIR DOCUMENT ────────────────────────────────
   Every curriculum table in `nursing-program-information.md` is one semester,
   its courses, and a bold Total row. This page is those tables, in order,
   with the totals computed rather than transcribed — which is also the check
   that we read them right. Semester one of ADN must come out at
   `14 credits · 10 theory · 8 lab · 3 clinical · 21 weekly`, and it does.

   ⚠️ THIS is where the totals row belongs, and #47 says so in its own note:
   a semester's load is carried by every student in it, while the sum of all
   fifteen courses in the college is carried by nobody.

   ── 🔑 THE EXIT POINT IS DERIVED ────────────────────────────────────────
   The page list says "PN exit point marker for 1plus1 programmes", and the
   obvious build is a hard-coded marker after ADN semester three. It is not
   hard-coded. `exitPoint()` asks a question instead:

     are this programme's first N semesters, course for course, the WHOLE of
     some other programme?

   ADN's first three ARE the entire PN curriculum — identical, which is what
   "Embedded" means. So the marker appears because the curriculum says so, and
   it will move on its own if somebody edits a semester at #46. A hard-coded
   marker would go on claiming semester three after the thing that made
   semester three special had moved.

   ── PREREQUISITES ARE NOT SEMESTER ZERO ─────────────────────────────────
   Mobility and Transition open with six courses their document places BEFORE
   the programme. Drawn as a block outside the numbered run, dashed, exactly
   as #43's strip and #8's prefix columns draw them. Numbering them would put
   them inside a length they are not part of — and that length is what ACEN
   measures on-time completion against.

   ── AND THE VERSION TAB IS EMPTY ON PURPOSE ─────────────────────────────
   There is one version of every curriculum and no history to show, because
   nothing has edited one yet. The tab exists with a state that says what it
   will hold rather than being left out — the same choice #10 made for its two
   cohorts with no term history. A tab added later is a tab nobody expected;
   an empty one explains itself.
   ========================================================================= */

const TABS = ["curriculum", "history"];

const HEAD =
  "whitespace-nowrap px-4 py-2 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-2.5 align-middle";

function Num({ value, strong = false }) {
  return (
    <span
      className={[
        "font-mono text-sm tabular-nums",
        value === 0 ? "text-ink-faint" : strong ? "text-ink" : "text-ink-2",
      ].join(" ")}
    >
      {value}
    </span>
  );
}

/* One semester, or the prerequisite block. Same table either way — the only
   difference is what the header says and whether it is numbered. */
function Block({ title, eyebrow, courses, totals, note, dashed = false, open = false }) {
  return (
    /* ── AN ACCORDION — Dinesh, 2026-09-11 ────────────────────────────────
       Five semesters stacked open is a page nobody scrolls to the end of, and
       it loses the thing that matters most: that these five are ONE
       PROGRAMME, in an order, and the order is a student's three years.

       Collapsed, the five summaries ARE the programme — courses, credits and
       weekly hours per semester, readable in five lines before anything is
       opened. Then you open the one you are checking.

       `<details>` rather than React state, the same choice the developer
       guide made and for the same reason: the browser's own Ctrl+F opens a
       closed section to reveal a match. A Director looking for BIO 220 in a
       collapsed curriculum finds it without knowing which semester it is in,
       and no code of ours makes that work. */
    <details
      /* ONLY THE FIRST OPENS — Dinesh, 2026-09-11. All five open was the
         stacked page this accordion existed to avoid; all five closed opens
         on a wall of summaries with nothing shown. One open is the reading
         order a person actually wants: semester one, in full, and the rest
         of the programme legible above and below it in one line each. */
      open={open}
      className={[
        "group overflow-hidden rounded-lg border bg-surface",
        dashed ? "border-dashed border-line-strong" : "border-line",
      ].join(" ")}
    >
      {/* `items-center`, not `items-baseline`. The left side is two lines
          (eyebrow over title) and the right side is one, so a baseline pinned
          the figures to the eyebrow's line and left them floating at the top
          of a taller row. Centred, the two sides read as one bar. */}
      <summary
        className={[
          "flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3",
          "[&::-webkit-details-marker]:hidden",
          "bg-surface-sunk transition-colors duration-quick ease-out-soft hover:bg-surface-alt",
          "group-open:border-b group-open:border-line-soft",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="shrink-0 text-ink-faint transition-transform duration-quick ease-out-soft group-open:rotate-90"
        >
          <ChevronRightIcon size={14} />
        </span>

        <span className="min-w-0 flex-1">
          {eyebrow && (
            <span className="block text-micro font-medium uppercase text-ink-muted">
              {eyebrow}
            </span>
          )}
          <span className="block text-h3 text-ink">{title}</span>
        </span>

        {/* The summary has to be worth reading CLOSED, so it carries the
            three figures somebody opens the section for. */}
        <span className="font-mono text-data tabular-nums text-ink-2">
          {courses.length} courses · {totals.credits} credits ·{" "}
          {totals.weekly} hours a week
        </span>
      </summary>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-soft">
              <th scope="col" className={HEAD}>
                Course
              </th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                Credits
              </th>
              <th
                scope="col"
                className={[HEAD, "border-l border-line-soft text-right"].join(" ")}
              >
                Theory
              </th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                Lab
              </th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                Clinical
              </th>
              <th
                scope="col"
                className={[HEAD, "border-r border-line-soft text-right"].join(" ")}
              >
                Weekly
              </th>
            </tr>
          </thead>

          <tbody>
            {courses.map((c) => (
              <tr key={c.code} className="border-b border-line-soft last:border-b-0">
                <td className={[CELL, "min-w-[240px]"].join(" ")}>
                  <CourseIdentity code={c.code} name={c.name} />
                </td>
                <td className={[CELL, "text-right"].join(" ")}>
                  <Num value={c.credits} strong />
                </td>
                <td
                  className={[CELL, "border-l border-line-soft text-right"].join(" ")}
                >
                  <Num value={c.theory} />
                </td>
                <td className={[CELL, "text-right"].join(" ")}>
                  <Num value={c.lab} />
                </td>
                <td className={[CELL, "text-right"].join(" ")}>
                  <Num value={c.clinical} />
                </td>
                <td
                  className={[CELL, "border-r border-line-soft text-right"].join(" ")}
                >
                  <Num value={c.weekly} strong />
                </td>
              </tr>
            ))}
          </tbody>

          {/* THEIR OWN TOTAL ROW. Computed from the courses above it, so the
              table cannot print a total that its own rows do not add up to. */}
          <tfoot>
            <tr className="border-t border-line bg-surface-sunk">
              <td className={[CELL, "text-micro font-medium uppercase text-ink-muted"].join(" ")}>
                Total
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={totals.credits} strong />
              </td>
              <td className={[CELL, "border-l border-line-soft text-right"].join(" ")}>
                <Num value={totals.theory} strong />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={totals.lab} strong />
              </td>
              <td className={[CELL, "text-right"].join(" ")}>
                <Num value={totals.clinical} strong />
              </td>
              <td className={[CELL, "border-r border-line-soft text-right"].join(" ")}>
                <Num value={totals.weekly} strong />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {note && (
        <p className="flex items-start gap-2 border-t border-line-soft px-4 py-3 text-data text-ink-2">
          <span aria-hidden="true" className="mt-px shrink-0 text-ink-muted">
            <TermIcon size={15} />
          </span>
          {note}
        </p>
      )}
    </details>
  );
}

function Figure({ label, value, note }) {
  return (
    <div className="min-w-[128px] flex-1 rounded-lg border border-line bg-surface px-4 py-3.5">
      <p className="text-micro font-medium uppercase text-ink-muted">{label}</p>
      <p className="mt-1.5 font-mono text-h2 font-medium tabular-nums text-ink">
        {value}
      </p>
      {note && <p className="mt-0.5 text-data text-ink-muted">{note}</p>}
    </div>
  );
}

export default function ProgramDetailPage({ programmeId, tab }) {
  const row = programmeById(programmeId);
  const [fallback, setFallback] = useState("curriculum");
  const [editing, setEditing] = useState(false);
  const active = TABS.includes(tab) ? tab : fallback;

  if (!row) {
    return (
      <div className="flex flex-col gap-shell">
        <a
          href="#/setup"
          className="-ml-1.5 inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-1 text-label text-ink-muted hover:bg-surface-alt hover:text-ink"
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          All programs
        </a>
        <Alert tone="warn" title="That programme could not be found">
          The address names a programme the college does not teach. Every
          programme it does is on the list.
        </Alert>
      </div>
    );
  }

  const blocks = semesterBlocks(row);
  const prereq = prereqBlock(row);
  const totals = programmeTotals(row);
  const exit = exitPoint(row);

  const goTo = (key) => {
    setFallback(key);
    window.location.hash = `#/setup/${row.id}/${key}`;
  };

  return (
    <div className="flex flex-col gap-shell">
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <div>
        <a
          href="#/setup"
          className={[
            "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          All programs
        </a>

        {/* 🔴 THE COURSE CATALOGUE BUTTON WAS HERE, AND IT WAS WRONG.
            Removed 2026-09-11 — Dinesh: "every view page-la Course catalogue
            irukku, anga en catalogue varudhu?" Exactly the right question.

            The catalogue is ONE college-wide list of fifteen courses. It is a
            SIBLING of the programmes list, not a child of a programme. A
            button on every programme's page said the opposite — that this
            programme has a catalogue — and since the button went to the same
            place from all five pages, it also made five different screens
            look like they shared a component they had no business sharing.

            A programme does not OWN courses. It points at them: BIO 201 is in
            ADN, in PN, and in Mobility's prerequisites. One course, three
            programmes — which is what #47's "Used in" column shows from the
            other side.

            So the link lives once, on #43, where the catalogue really is a
            sibling. What belongs on THIS page is which courses this programme
            requires, and that is the accordion below. */}
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h1 className="text-h1 font-bold text-ink">{programmeName(row)}</h1>
            <p className="mt-1 font-mono text-sm text-ink-muted">
              {row.programme}
              {row.track ? ` · ${row.track}` : ""}
            </p>
          </div>

          {/* Edit opens #45 on THIS programme. It belongs here rather than on
              the list for the reason the catalogue button did not: it acts on
              the one record the page is about. #10's header does the same. */}
          <Button variant="create" icon={null} onClick={() => setEditing(true)}>
            Edit programme
          </Button>
        </div>
      </div>

      {/* ── THE FOUR FIGURES ────────────────────────────────────────────
          Above the tabs and outside them, the shape #10 settled: these belong
          to the PROGRAMME, not to a view of it, so switching tabs must not
          move them.

          "Advertised length" is the page list's phrase and SEMESTERS is the
          honest answer to it. A figure in months would be invented — their
          document states a programme in semesters, `terms.js` derives a
          cohort's graduation term from the same number, and #13 decides
          on-time against that. One number, four screens. */}
      <div className="flex flex-wrap gap-shell">
        <Figure
          label="Advertised length"
          value={row.length}
          note={
            prereq
              ? `semesters, after ${prereq.courses.length} prerequisites`
              : "semesters"
          }
        />
        <Figure label="Courses" value={row.courses} note="in the programme" />
        <Figure
          label="Credits"
          value={totals.credits}
          note={prereq ? `+ ${row.prereqCredits} before it starts` : "to graduate"}
        />
        <Figure
          label="Students"
          value={row.students}
          note={
            row.inFlight === 0
              ? "no cohort in progress"
              : `across ${row.inFlight} cohort${row.inFlight === 1 ? "" : "s"}`
          }
        />
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <Tabs
          tabs={[
            { key: "curriculum", label: "Curriculum", count: row.courses },
            { key: "history", label: "Version history" },
          ]}
          active={active}
          onChange={goTo}
          idPrefix={`programme-${row.id}`}
        />

        <TabPanel idPrefix={`programme-${row.id}`} tabKey={active}>
          {active === "curriculum" ? (
            <div className="flex flex-col gap-shell p-5">
              {prereq && (
                <Block
                  dashed
                  open
                  eyebrow="Before the programme"
                  title="Prerequisites"
                  courses={prereq.courses}
                  totals={prereq.totals}
                  note="Taken before admission, and outside the advertised length — which is why this programme is three semesters inside a five-semester one."
                />
              )}

              {blocks.map((block) => (
                <div key={block.semester} className="flex flex-col gap-shell">
                  <Block
                    /* Semester one is the one that opens — see the note on
                       Block. Where a prerequisite block sits above it, that
                       one opens instead: it is what comes first in the
                       student's own order. */
                    open={prereq ? false : block.semester === 1}
                    eyebrow={`Semester ${block.semester} of ${row.length}`}
                    title={`Semester ${block.semester}`}
                    courses={block.courses}
                    totals={block.totals}
                    note={block.note}
                  />

                  {/* 🔑 THE EXIT POINT. Between two semesters, because that is
                      literally where it is — a fork in the run, not a property
                      of the semester above or below it. Drawn as a full-width
                      band so the eye cannot read past it while scanning a
                      column of near-identical tables. */}
                  {exit && exit.afterSemester === block.semester && (
                    <div className="rounded-lg bg-action-wash px-5 py-4 ring-1 ring-action-edge ring-inset">
                      <p className="text-micro font-medium uppercase text-action">
                        Exit point
                      </p>
                      <p className="mt-1.5 text-body font-medium text-ink">
                        A student may stop here and leave as an LPN.
                      </p>
                      <p className="mt-1 max-w-[76ch] text-data text-ink-2">
                        These {exit.afterSemester} semesters are the{" "}
                        <span className="font-medium">whole {exit.programme}</span>{" "}
                        programme, course for course —{" "}
                        <span className="font-mono">{exit.credits}</span> of{" "}
                        <span className="font-mono">{totals.credits}</span>{" "}
                        credits. It is not a comparison; it is the same
                        curriculum, which is why an embedded PN cohort sits in
                        the same room as this one.
                        {exit.note ? ` ${exit.note}` : ""}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* The programme's own Total, in the same shape their document
                  ends each curriculum with. */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 rounded-lg border border-line bg-surface-sunk px-5 py-4">
                <p className="text-sm font-medium text-ink">
                  {programmeName(row)} — whole programme
                </p>
                <p className="font-mono text-data tabular-nums text-ink-2">
                  <span className="text-ink">{totals.credits}</span> credits ·{" "}
                  {totals.theory} theory · {totals.lab} lab · {totals.clinical}{" "}
                  clinical ·{" "}
                  <span className="text-ink">{totals.weekly}</span> hours a week
                </p>
              </div>
            </div>
          ) : (
            /* ── VERSION HISTORY ─────────────────────────────────────────
               Empty, and saying why. #10 does the same for the two cohorts
               with no term history: a state that explains itself beats a tab
               that appears later and surprises somebody. */
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <span
                aria-hidden="true"
                className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
              >
                <TermIcon size={22} />
              </span>
              <p className="mt-4 text-h3 text-ink">One version, since go-live</p>
              <p className="mt-1.5 max-w-[56ch] text-sm text-ink-muted">
                Nothing has edited this curriculum yet, so there is nothing to
                compare. Once a semester&rsquo;s courses change, the version it
                replaced is kept here — a cohort that graduated under the old
                one has to stay measured against the old one, or its completion
                rate is answered against a programme it never took.
              </p>
            </div>
          )}
        </TabPanel>
      </section>

      <ProgramFormDialog
        open={editing}
        programmeId={row.id}
        onClose={() => setEditing(false)}
      />
    </div>
  );
}

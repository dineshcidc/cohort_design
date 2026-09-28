import { useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Tabs, { TabPanel } from "../../components/ui/Tabs";
import ProgramFormDialog from "./ProgramFormDialog";
import SemesterTable from "./SemesterTable";
import {
  ChevronRightIcon,
  EditIcon,
  TermIcon,
} from "../../components/icons";
import {
  programmeById,
  programmeName,
  programmeRows,
  isExampleProgram,
  semesterBlocks,
  prereqBlock,
  bridgeBlock,
  programmeTotals,
} from "./programmes";
import { versionsFor } from "./curriculumEdit";
import { liveCurriculumFrom, useCurriculumStore } from "./curriculumStore";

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
     PN exit point marker for 1plus1 programs     → derived, and now a CHECK
                                                      at #46 rather than a band
     advertised program length                      → semesters, and why
     tab: curriculum version history                → real, and seeded so the
                                                      populated state is visible

   ── 🔑 #46 IS A PENCIL PER SEMESTER, NOT A MODE — 2026-09-15, Dinesh ────
   This page briefly carried the editor itself: an "Edit curriculum" button in
   the header turned all five semesters into a form at once, with one Save and
   a sticky impact bar along the bottom. Dinesh: "indha UI admin-ku puriyaadhu
   and kashtama irukkum — semester card inside add panra flow admin-ku easy and
   clear-aa irukkanum."

   He is right. That design optimised the RARE edit — moving a course between
   two semesters, which wants to be atomic — at the cost of the common one,
   which is a Director adding a course to semester three. It made that person
   turn the whole program into a form to change one table, and it put a
   permanent bar under the page while they did.

   So the mode is gone. Each semester header carries a pencil, it opens THAT
   semester on its own page, and what used to be a bar along the bottom is now
   a confirmation the admin reads once, at the moment it is a decision.
   `SemesterEditPage` holds the full argument, including what happens to the
   atomicity the old design was protecting.

   ⚠️ AND THE TABLE MOVED OUT rather than being copied. `SemesterTable` is
   rendered read-only here and editable there, because the one real cost of a
   separate screen is two definitions of a semester drifting apart — different
   column order, the Total row in a different place. There is one definition.

   ── THE SEMESTER BLOCK IS THEIR DOCUMENT ────────────────────────────────
   Every curriculum table in `nursing-program-information.md` is one semester,
   its courses, and a bold Total row. This page is those tables, in order,
   with the totals computed rather than transcribed — which is also the check
   that we read them right. Semester one of ADN must come out at
   `14 credits · 10 theory · 8 lab · 3 clinical · 21 weekly`, and it does.

   ── 🗑️ THE EXIT POINT BAND IS GONE — 2026-09-15, Dinesh ─────────────────
   A full-width tinted band sat between semester three and semester four
   reading "A student may stop here and leave as an LPN", with three lines
   under it. Dinesh: "athu ethuku anga, no need — that much of info irudha
   confusing a irukkum."

   🔴 He is right, and the reason is worse than clutter: THE PAGE PRINTED THE
   SAME SENTENCE TWICE, one line apart. Semester three already carries their
   handbook's own licensure note —

     "Eligible to apply to sit for the NCLEX-PN and leave as an LPN after
      this semester."

   — drawn at the foot of the semester block by `SEMESTER_NOTE`. The band then
   restated it in our words AND appended that same string verbatim, because
   `exitPoint().note` reads the identical entry. Two paragraphs, one fact.

   The DERIVATION survives and is now doing the only job it was ever needed
   for: `CurriculumImpact` computes it for every curriculum, before and after
   an edit, and reports what no screen could otherwise show — that taking
   SPH 106 out of ADN semester three leaves that semester promising an
   NCLEX-PN it no longer delivers, and that adding a course to PN semester
   three deletes ADN's LPN exit on a page the editor never opened.

   The marker was decoration. The derivation is a check.

   ── PREREQUISITES ARE NOT SEMESTER ZERO ─────────────────────────────────
   Mobility and Transition open with six courses their document places BEFORE
   the program. Drawn as a block outside the numbered run, dashed, exactly
   as #43's strip and #8's prefix columns draw them. Numbering them would put
   them inside a length they are not part of — and that length is what ACEN
   measures on-time completion against.

   ⚠️ NO PENCIL ON THAT BLOCK, and that is a real limit rather than an
   oversight. The six prerequisites are an ADMISSION requirement, not a
   semester of teaching; they have no Total row in the client's document and
   no column in #8. Editing them is a different question with a different
   owner, and the block says so instead of offering a control that would
   quietly answer it.
   ========================================================================= */

const TABS = ["curriculum", "history"];

/* One semester, or the prerequisite block. Same table either way — the only
   differences are what the header says, whether it is numbered, and whether
   it can be edited. */
function Block({
  title,
  eyebrow,
  courses,
  totals,
  note,
  dashed = false,
  open = false,
  /* #46. A URL rather than a callback: editing a semester is a NAVIGATION,
     so the control is a link, and a link is what lets an admin open two
     semesters in two tabs, bookmark the one they keep coming back to, and
     use the browser's own Back to leave without saving. `null` on the
     prerequisite block — see the header. */
  editHref = null,
}) {
  return (
    /* ── AN ACCORDION — Dinesh, 2026-09-11 ────────────────────────────────
       Five semesters stacked open is a page nobody scrolls to the end of, and
       it loses the thing that matters most: that these five are ONE
       PROGRAM, in an order, and the order is a student's three years.

       Collapsed, the five summaries ARE the program — courses, credits and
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
         of the program legible above and below it in one line each. */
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

        {editHref && (
          /* ── 🆕 THE PENCIL — Dinesh, 2026-09-15 ──────────────────────────
             At the end of the row the semester's own figures are on, because
             that is where a reader's eye already is when they decide this is
             the semester they came to change.

             ⚠️ `stopPropagation` IS NOT OPTIONAL. Everything inside a
             `<summary>` toggles the `<details>` it belongs to, so without it
             a click would both open this page and collapse the section behind
             it — the reader would come back from Save to a shut accordion and
             reasonably think something went wrong.

             Visible on hover and focus, and always visible once the section
             is open (`group-open`). A pencil on all five closed summaries at
             once would turn a reading view into a row of controls; a pencil
             that only ever appears on hover would be invisible to a keyboard
             and to anybody who does not sweep the page with a mouse. */
          <a
            href={editHref}
            onClick={(e) => e.stopPropagation()}
            title={`Edit ${title}`}
            className={[
              "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md",
              "text-ink-muted transition-[color,background-color,opacity] duration-quick ease-out-soft",
              "hover:bg-surface hover:text-action",
              "focus-visible:opacity-100 focus-visible:shadow-focus-ring focus-visible:outline-none",
              "opacity-0 group-hover:opacity-100 group-open:opacity-100",
            ].join(" ")}
          >
            <span className="sr-only">Edit {title}</span>
            <EditIcon size={16} />
          </a>
        )}
      </summary>

      <SemesterTable courses={courses} totals={totals} />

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

/* ── ONE VERSION, AS A NODE ON A TREE — 2026-09-15, Dinesh ───────────────
   Was a bordered card per version. Dinesh: "all places we use cards, so keep
   as timeline tree style with good spacing gap."

   🔑 He is right, and the reason is specific rather than stylistic. A card is
   a CONTAINER — it says "these things belong together, and the next card is a
   separate thing." That is true of a cohort, a program, a student. It is
   the wrong sentence about a version: versions are not separate things, they
   are ONE curriculum at successive moments, and the fact that matters most on
   this tab is that they are a SEQUENCE. A column of cards states the one
   thing about them that is not true.

   A tree says it in its own shape — a line running from the current version
   down through the ones it replaced, which is the thing a reader came to
   trace.

   ── THE IDIOM IS #16's, NOT A NEW ONE ───────────────────────────────────
   `StudentTimelineTab` already draws this product's timeline: a 32px node, a
   hairline connector threading BEHIND it through a ring in the page's own
   surface, title left and date right on one baseline, a hover band pulled out
   past the text. All of it reused, because a second timeline that looked
   different would make the product appear to have two.

   ⚠️ WITH ONE DELIBERATE DEPARTURE: no `step-done` / `step-now` colours.
   `index.css` reserves those two tokens to #16's timeline in as many words,
   and the reservation is right here for a reason of MEANING rather than of
   obedience — green and amber say "finished" and "happening now", which are
   statuses. A curriculum version is current or replaced, and that is a
   difference in standing, not in progress. So the current node takes the
   app's own azure and the replaced ones go neutral, which is also what
   `index.css` says about confirmation: reuse the primary, never add a green.

   Newest at the top, so the line runs backwards in time as the eye travels
   down. A reader arrives for the current version; the history is what sits
   under it. */
function Version({ version, current, last }) {
  /* Version 1 replaced nothing, so it has no diff and no change count. It
     still gets a node: it IS the curriculum, and a history whose oldest entry
     is missing reads as a history that lost something. */
  const origin = version.diff.length === 0;

  return (
    <li
      className={[
        /* pb-9 — a step above #16's pb-7, because a node here can carry five
           change lines where an event there carries one. The gap has to stay
           readable as a span BETWEEN two versions rather than closing up into
           the block of text above it.

           `-mx-2 px-2` pulls the hover band out past the text, the same way
           #16 does: a highlight that stops at the glyph reads as a selection
           rather than as a row. */
        "group/version relative -mx-2 flex gap-4 rounded-md px-2 pb-9 pt-1 last:pb-1",
        "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
      ].join(" ")}
    >
      {/* THE CONNECTOR. `left-6` is 24px, which is exactly the node's centre —
          8px of `px-2` plus half of the 32px node. #16 reaches the same line
          with an arbitrary value; here the arithmetic lands on a scale step,
          so it is written as one. `top-9` is 36px, 4px of `pt-1` plus the
          node, so the line starts where the glyph ends instead of under it. */}
      {!last && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-6 top-9 w-px bg-line"
        />
      )}

      <span
        aria-hidden="true"
        className={[
          "relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full",
          "transition-colors duration-instant ease-out-soft",
          current
            ? /* The "you are here" mark. A solid ring rather than a
                 hole-punch: the current version is always first, so there is
                 no connector running out of the top of it to hide. */
              "bg-action-wash text-action ring-2 ring-action"
            : /* `ring-4` in the page's own surface punches a hole in the
                 connector so the line threads BEHIND the glyph — and it has
                 to follow the row's hover fill, or a white disc sits in the
                 middle of the tinted band. */
              "bg-surface-sunk text-ink-muted ring-4 ring-surface group-hover/version:ring-surface-sunk",
        ].join(" ")}
      >
        <TermIcon size={16} />
      </span>

      <div className="min-w-0 flex-1">
        {/* Title left, date right, on one baseline — a timeline is read
            ACROSS before it is read down. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span
              className={[
                "text-sm",
                current ? "font-semibold text-ink" : "font-medium text-ink",
              ].join(" ")}
            >
              Version {version.n}
            </span>
            {current ? (
              <span className="rounded-sm bg-action-wash px-2 py-0.5 text-micro font-medium uppercase text-action">
                Current
              </span>
            ) : (
              <span className="text-micro font-medium uppercase text-ink-muted">
                Replaced
              </span>
            )}
          </p>

          <p className="shrink-0 font-mono text-data tabular-nums text-ink-muted transition-colors duration-instant group-hover/version:text-ink-2">
            {/* No date on an unseeded version 1 — the product has not gone
                live, so there is nothing to date it to, and a made-up day
                would be the one figure on this tab nobody could check. */}
            {version.at
              ? version.at.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "at go-live"}
            {!origin && (
              <>
                {" · "}
                {version.changes} change{version.changes === 1 ? "" : "s"}
              </>
            )}
          </p>
        </div>

        {origin ? (
          <p className="mt-1.5 text-data text-ink-muted">
            The curriculum this program started with —{" "}
            {version.curriculum.flat().length} courses across{" "}
            {version.curriculum.length} semesters. Nothing has replaced it.
          </p>
        ) : (
          /* The changes, one row per semester. A fixed-width label column so
             the codes line up down the tree instead of stepping in and out
             with the length of "Semester 5". */
          <ul className="mt-2 flex flex-col gap-1.5">
            {version.diff.map((s) => (
              <li key={s.semester} className="flex flex-wrap gap-x-3 gap-y-1">
                <span className="w-[86px] shrink-0 text-data text-ink-muted">
                  Semester {s.semester}
                </span>
                <span className="flex min-w-0 flex-wrap gap-x-3 gap-y-1">
                  {s.added.map((code) => (
                    <span key={`a-${code}`} className="font-mono text-data text-ink">
                      + {code}
                    </span>
                  ))}
                  {s.removed.map((code) => (
                    <span key={`r-${code}`} className="font-mono text-data text-ink">
                      &minus; {code}
                    </span>
                  ))}
                  {s.reordered && (
                    <span className="text-data text-ink-muted">reordered</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function ProgramDetailPage({ programmeId, tab }) {
  const store = useCurriculumStore();
  const row = programmeById(programmeId);
  const [fallback, setFallback] = useState("curriculum");
  const [editingProgramme, setEditingProgramme] = useState(false);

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
        <Alert tone="warn" title="That program could not be found">
          The address names a program the college does not teach. Every
          program it does is on the list.
        </Alert>
      </div>
    );
  }

  /* The curriculum as it stands — shipped, with this session's saves over the
     top. Every figure below reads it, so a save made at #46 is on this page
     the moment the reader is sent back to it. */
  const live = liveCurriculumFrom(store);

  const blocks = semesterBlocks(row, live);
  const prereq = prereqBlock(row);
  const bridge = bridgeBlock(row);
  const totals = programmeTotals(row, live);
  const courseCount = blocks.reduce((a, b) => a + b.courses.length, 0);
  const versions = versionsFor(row, store);
  const edited = versions.length > 1;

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
            SIBLING of the programs list, not a child of a program. A
            button on every program's page said the opposite — that this
            program has a catalogue — and since the button went to the same
            place from all five pages, it also made five different screens
            look like they shared a component they had no business sharing.

            A program does not OWN courses. It points at them: BIO 201 is in
            ADN, in PN, and in Mobility's prerequisites. One course, three
            programs — which is what #47's "Used in" column shows from the
            other side.

            So the link lives once, on #43, where the catalogue really is a
            sibling. What belongs on THIS page is which courses this program
            requires, and that is the accordion below. */}
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h1 className="text-h1 font-bold text-ink">{programmeName(row)}</h1>
            <p className={isExampleProgram(row) ? "mt-1 text-sm text-ink-muted" : "mt-1 font-mono text-sm text-ink-muted"}>
              {isExampleProgram(row)
                ? "Not a real program — shows a new one before courses are added"
                : `${row.programme}${row.track ? ` · ${row.track}` : ""}`}
              {edited && (
                <span className="text-ink-faint">
                  {" "}
                  · curriculum version {versions[versions.length - 1].n}
                </span>
              )}
            </p>
            {/* ── 🆕 ONE COURSE LIST, TWO PROGRAMS — 2026-09-28 ─────────────
                Betty's design review Q1 made Embedded a track of ADN, and an
                embedded student sits the same five semesters as a Traditional
                one. So the two rows read the SAME course list, and a pencil
                on either page edits both. Said here, once, where the pencil
                is — a change that quietly lands on a second program is the
                one surprise this page must not spring. */}
            {(() => {
              const shared = programmeRows().filter(
                (r) => r.curriculumKey === row.curriculumKey && r.id !== row.id,
              );
              return shared.length > 0 ? (
                <p className="mt-1.5 text-sm text-ink-2">
                  Same course list as{" "}
                  {shared.map((r, i) => (
                    <span key={r.id}>
                      {i > 0 && " and "}
                      <a
                        href={`#/setup/${r.id}`}
                        className="font-medium text-action underline-offset-2 hover:underline"
                      >
                        {programmeName(r)}
                      </a>
                    </span>
                  ))}{" "}
                  — a change to a semester here changes both.
                </p>
              ) : null;
            })()}
          </div>

          {/* ⚠️ ONE BUTTON AGAIN. An "Edit curriculum" sat beside this for
              part of 2026-09-15, while #46 was a mode on this page. It is
              gone with the mode: the curriculum is edited a semester at a
              time, from the pencil on that semester, which is where the
              person deciding to change it is already looking. A header
              control would have been a second door to the same room, opening
              on a different floor. */}
          <Button
            variant="create"
            icon={null}
            onClick={() => setEditingProgramme(true)}
          >
            Edit program
          </Button>
        </div>
      </div>

      {/* ── THE FOUR FIGURES ────────────────────────────────────────────
          Above the tabs and outside them, the shape #10 settled: these belong
          to the PROGRAM, not to a view of it, so switching tabs must not
          move them.

          "Advertised length" is the page list's phrase and SEMESTERS is the
          honest answer to it. A figure in months would be invented — their
          document states a program in semesters, `terms.js` derives a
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
        <Figure label="Courses" value={courseCount} note="in the program" />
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
            { key: "curriculum", label: "Curriculum", count: courseCount },
            {
              key: "history",
              label: "Version history",
              count: versions.length,
            },
          ]}
          active={active}
          onChange={goTo}
          idPrefix={`programme-${row.id}`}
        />

        <TabPanel idPrefix={`programme-${row.id}`} tabKey={active}>
          {active === "curriculum" ? (
            <div className="flex flex-col gap-shell p-5">
              {/* ── 🆕 NOTHING TAUGHT YET — 2026-09-15, Dinesh ──────────────
                  A program is created with its semesters numbered and
                  EMPTY, and until #46 fills them this page is three blocks
                  saying "No courses in this semester" with no explanation of
                  why or what to do.

                  🔑 One line, and it names the next click. It is the only
                  moment in Setup where a screen is genuinely unfinished
                  rather than merely quiet, and the difference has to be
                  written down or it reads as a fault. */}
              {courseCount === 0 && (
                <Alert tone="info" title="This program has no courses yet" live={false}>
                  Its {row.length} semesters exist and are numbered, but
                  nothing is taught in them. Open a semester with the pencil
                  on its header and add courses from the catalogue. No cohort
                  can start on this program until every semester has some.
                </Alert>
              )}

              {prereq && (
                <Block
                  dashed
                  open
                  eyebrow="Before the program"
                  title="Prerequisites"
                  courses={prereq.courses}
                  totals={prereq.totals}
                  note="Taken before admission, and outside the advertised length — which is why this program is three semesters inside a five-semester one. They are an admission requirement rather than a semester of teaching, so they are not edited here."
                />
              )}

              {/* ── 🆕 THE BRIDGE — NUR 209, Betty 2026-09-15 ───────────
                  "This course does not count in with the five semesters…
                  it's really a pre-mobility or bridge course."

                  Between the prerequisites and the numbered run, because that
                  is literally where it falls: after what you arrive with,
                  before what is counted. Dashed like the prerequisite block —
                  the dash is this page's mark for "outside the numbering" —
                  but its own block, because one is admission and the other is
                  teaching.

                  ⚠️ NO PENCIL. Editing it is the same question as editing the
                  prerequisites, and it has the same different owner. */}
              {bridge && (
                <Block
                  dashed
                  eyebrow="Before the numbered semesters"
                  title="Bridge — NUR 209"
                  courses={bridge.courses}
                  totals={bridge.totals}
                  note="Required of Mobility/Transition students and taught here, but not one of the five semesters — so it carries no semester number. The two semesters below are the ADN program's own fourth and fifth, which is the room these students sit in."
                />
              )}

              {blocks.map((block) => (
                <Block
                  key={block.semester}
                  /* Semester one is the one that opens — see the note on
                     Block. Where a prerequisite block sits above it, that one
                     opens instead: it is what comes first in the student's own
                     order. */
                  open={!prereq && !bridge && block.semester === row.firstSemester}
                  /* "Semester 4 of 3" is what `of row.length` produced once
                     Transition started numbering at four — the length is a
                     DURATION (three terms, bridge included) and the number is
                     ADN's. Two different things that only looked like one
                     while both programs started at 1. */
                  eyebrow={
                    row.firstSemester === 1
                      ? `Semester ${block.semester} of ${row.length}`
                      : `Semester ${block.semester} — the ADN program's own`
                  }
                  title={`Semester ${block.semester}`}
                  courses={block.courses}
                  totals={block.totals}
                  note={block.note}
                  editHref={`#/setup/${row.id}/semester/${block.semester}`}
                />
              ))}

              {/* The program's own Total, in the same shape their document
                  ends each curriculum with. */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 rounded-lg border border-line bg-surface-sunk px-5 py-4">
                <p className="text-sm font-medium text-ink">
                  {programmeName(row)} — whole program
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
            /* ── 🗑️ THE EMPTY STATE IS GONE — 2026-09-15, Dinesh ──────────
               A centred icon and "One version, since go-live" stood here
               whenever a curriculum had never been edited. Dinesh asked why
               the tab was empty at all, and the honest answer is that it
               never was: "one version" is not zero. The program HAS a
               curriculum, that curriculum IS version 1, and drawing a
               placeholder in front of a real row was the mistake.

               So the list always renders, and a never-edited program shows
               its single version rather than a picture of not having one.
               What the empty state was actually good at — explaining why the
               replaced versions matter — was never an empty-state job; it is
               the paragraph below, where it is true in both states. */
            <div className="flex flex-col gap-shell p-5">
              {/* FULL WIDTH — Dinesh, 2026-09-15. It was capped at 76ch, the
                  measure this codebase uses for prose a reader settles into.
                  This is not that: it is one sentence of context above a tree,
                  read once on the way past, and a short line ending well short
                  of the panel edge made the tab look like it began with a
                  narrow column of body copy. Introductions take the width of
                  what they introduce. */}
              <p className="text-sm text-ink-muted">
                Every version this curriculum has had, newest first. A cohort
                that graduated under an earlier one stays measured against it —
                its completion rate has to be answered against the program it
                actually took, not the one taught after they left.
              </p>

              {/* ── AN `<ol>`, NOT A `<ul>` ──────────────────────────────────
                  The order is the content. A screen reader announcing "list of
                  three" for a curriculum's history says less than one
                  announcing an ordered list, and the numbering a reader hears
                  matches the version numbers they see.

                  No `gap` here: the spacing between nodes is `pb-9` INSIDE
                  each one, so the connector has something to span. A flex gap
                  would put dead air between the line segments and break the
                  tree into dashes. */}
              <ol className="flex flex-col">
                {[...versions].reverse().map((v, i, all) => (
                  <Version
                    key={v.n}
                    version={v}
                    current={i === 0}
                    last={i === all.length - 1}
                  />
                ))}
              </ol>
            </div>
          )}
        </TabPanel>
      </section>

      <ProgramFormDialog
        open={editingProgramme}
        programmeId={row.id}
        onClose={() => setEditingProgramme(false)}
      />
    </div>
  );
}

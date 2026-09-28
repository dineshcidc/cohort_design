import { useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import CourseIdentity from "../../components/course/CourseIdentity";
import CoursePicker from "./CoursePicker";
import CurriculumImpact from "./CurriculumImpact";
import SemesterTable from "./SemesterTable";
import { ChevronRightIcon, AlertIcon, TermIcon } from "../../components/icons";
import { programmeById, programmeName, programmeRows, semesterBlocks } from "./programmes";
import { usedIn } from "./courseCatalogue";
import {
  addCourse,
  curriculumWith,
  diffSemesters,
  draftFrom,
  impactOf,
  moveCourse,
  pickable,
  removeCourse,
  versionFrom,
  versionsFor,
} from "./curriculumEdit";
import {
  liveCurriculumFrom,
  saveCurriculum,
  useCurriculumStore,
} from "./curriculumStore";

/* ============================================================================
   SCREEN #46 — SEMESTER REQUIREMENTS
   ----------------------------------------------------------------------------
   One semester, on its own page, reached from the pencil on that semester's
   header at #44.

   ── 🔑 WHY ONE SEMESTER AND NOT THE WHOLE CURRICULUM — 2026-09-15 ───────
   This is the second design of #46 and it reverses the first one, on Dinesh's
   call and for the right reason.

   The first built edit mode into #44: press "Edit curriculum" at the top and
   all five semesters became editable at once, with a single Save. The
   argument for it was atomicity — moving a course from semester three to
   semester four is one intention, and splitting it across two saves leaves
   the course briefly in NO semester.

   Dinesh: "indha UI admin-ku puriyaadhu and kashtama irukkum. Semester card
   inside add panra flow admin-ku easy and clear-aa irukkanum."

   He is right, and the atomicity argument was answering the wrong question.
   It optimised the RARE edit — a cross-semester move, which happens when a
   curriculum is restructured, perhaps once — at the cost of the common one:
   a Director adding a course to semester three. The first design made that
   person turn the whole program into a form to change one table.

   🔑 And the orphan risk it was protecting against does not disappear, it
   becomes VISIBLE. Remove a course here and the confirmation says, in words,
   that it will sit in no program. The old design prevented a state the
   product can perfectly well represent — #47 has shown orphans since it was
   built — by making every edit heavier. Surfacing beats preventing when the
   state is recoverable and the warning is honest.

   ── AND THE TABLE IS NOT DRAWN TWICE ────────────────────────────────────
   ⚠️ The real cost of a separate screen was always drift: two definitions of
   what a semester looks like, disagreeing over time about column order and
   about where the Total row goes. `SemesterTable` is why that cannot happen —
   #44 renders it read-only, this page renders it with `edit`, and neither
   owns it. The page is a different FRAME around the same table, which is what
   a separate screen should have been from the start.

   ── THE SHAPE OF THE PAGE ───────────────────────────────────────────────
   Deliberately short, because the whole point is that an admin can see all of
   it at once:

     back to the program
     Semester 3 · what it is, in one line
     the table, with reorder and remove on each row
     Add course  →  the picker opens in place, under the Total row
     the semester's licensure note, if their handbook attaches one
     Cancel · Save curriculum

   No sticky impact bar. The first design carried one and it was furniture by
   the third edit; the consequences now arrive once, in the confirmation, at
   the moment they are a decision. What stays on the page is a plain count of
   what has changed, which is status rather than argument.
   ========================================================================= */

function Missing({ title, children }) {
  return (
    <div className="flex flex-col gap-shell">
      <a
        href="#/setup"
        className="-ml-1.5 inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-1 text-label text-ink-muted hover:bg-surface-alt hover:text-ink"
      >
        <ChevronRightIcon size={13} className="rotate-180" />
        All programs
      </a>
      <Alert tone="warn" title={title}>
        {children}
      </Alert>
    </div>
  );
}

export default function SemesterEditPage({ programmeId, semester }) {
  const store = useCurriculumStore();
  const row = programmeById(programmeId);
  const sharedWith = row
    ? programmeRows().filter((r) => r.curriculumKey === row.curriculumKey && r.id !== row.id)
    : [];

  const live = liveCurriculumFrom(store);
  /* 🔴 NOT `- 1`. The address carries the number a reader SEES, and since
     2026-09-15 Transition's first semester is four — so the index is measured
     from wherever this program's numbering begins. #44 links here with
     `block.semester`, which is already the shown number. */
  const index = Number(semester) - (row?.firstSemester ?? 1);
  const valid =
    row && Number.isInteger(index) && index >= 0 && index < (live[row.curriculumKey] ?? []).length;

  /* ⚠️ THE DRAFT IS SEEDED ONCE, from the curriculum as it stood when the page
     opened. Re-seeding it from `live` on every render would discard the edit
     on the first keystroke; re-seeding when the store changes would discard it
     if another tab saved. Neither is what a half-finished edit deserves — the
     draft belongs to this visit, and leaving the page is how you abandon it. */
  const [draft, setDraft] = useState(() => (valid ? draftFrom(row, live) : null));
  const [picking, setPicking] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [leaving, setLeaving] = useState(false);
  /* The course the ✕ was pressed on, held until it is confirmed. `null` is
     "nothing pending", which is why this is a code rather than a boolean — the
     dialog has to name the course, and a boolean would have needed a second
     piece of state to remember which one. */
  const [removing, setRemoving] = useState(null);

  if (!row) {
    return (
      <Missing title="That program could not be found">
        The address names a program the college does not teach. Every
        program it does is on the list.
      </Missing>
    );
  }

  if (!valid) {
    return (
      <Missing title="That semester could not be found">
        {programmeName(row)} has {(live[row.curriculumKey] ?? []).length}{" "}
        semesters, so there is no semester {semester} to edit.
      </Missing>
    );
  }

  const back = `#/setup/${row.id}`;

  /* Everything on screen is computed from the DRAFT, so the Total row and the
     credit figure move as courses are added — which is the question a person
     is actually answering while they pick. */
  const view = curriculumWith(row, draft, live);
  const block = semesterBlocks(row, view)[index];
  const changes = diffSemesters(row, draft, live)[index];
  const impact = impactOf(row, draft, live);

  const pending =
    changes.added.length > 0 || changes.removed.length > 0 || changes.reordered;

  /* ── WHAT REMOVING THIS COURSE WOULD ACTUALLY DO ──────────────────────
     Asked of the curriculum as it WOULD be, not as it is, which is the only
     way to answer the one question the confirmation is really for: does this
     course still get taught anywhere afterwards?

     🔑 That is the difference between "SPH 106 leaves this semester" — which
     is obvious, and would not need a dialog — and "SPH 106 leaves the college,
     because this was the last program teaching it". The second is a fact
     nobody could get from looking at this table, and it is exactly the fact a
     Director would want before pressing the button rather than after. */
  const pendingCourse = removing
    ? block.courses.find((c) => c.code === removing)
    : null;

  const stillUsed = removing
    ? usedIn(
        removing,
        curriculumWith(row, removeCourse(draft, index, removing), live),
      )
    : [];

  function save() {
    const versions = versionsFor(row, store);
    const version = versionFrom(row, draft, live, versions);
    saveCurriculum(row.curriculumKey, draft, [...versions, version]);
    setConfirming(false);
    window.location.hash = back;
  }

  /* ── 🆕 LEAVING ASKS, WHEN THERE IS SOMETHING TO LOSE — Dinesh ─────────
     "Close x mark click, also show one confirmation popup."

     Both ways out of this editor go through here: the Cancel button and the
     breadcrumb back to the program. Two controls that do the same thing had
     better not disagree about whether the work is worth protecting.

     ⚠️ AND IT IS SILENT WHEN NOTHING HAS CHANGED. A dialog asking whether to
     discard nothing is the kind of confirmation people learn to dismiss
     without reading — which is exactly how the one that matters, the save,
     stops being read too. Opening a semester to look at it and closing it
     again should cost nothing. */
  function tryLeave() {
    if (pending) setLeaving(true);
    else window.location.hash = back;
  }

  return (
    <div className="flex flex-col gap-shell">
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <div>
        {/* Still an `<a href>` rather than a button, so it keeps everything a
            link gives — middle-click, copy address, and the right cursor. The
            guard only intercepts the ordinary left click, which is the one
            that would otherwise throw work away. */}
        <a
          href={back}
          onClick={(e) => {
            if (!pending) return;
            e.preventDefault();
            setLeaving(true);
          }}
          className={[
            "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          {programmeName(row)}
        </a>

        <h1 className="mt-3 text-h1 font-bold text-ink">
          Semester {block.semester}
        </h1>
        {/* One line saying what this semester IS, so the page never depends on
            the reader remembering which program they came from. */}
        <p className="mt-1 text-sm text-ink-muted">
          {programmeName(row)} · semester {block.semester} of {row.length} ·{" "}
          <span className="font-mono tabular-nums">
            {block.courses.length} courses, {block.totals.credits} credits,{" "}
            {block.totals.weekly} hours a week
          </span>
        </p>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <SemesterTable
          courses={block.courses}
          totals={block.totals}
          edit={{
            /* 🆕 THE ✕ ASKS FIRST — Dinesh, 2026-09-15: "close mark click
               panna data we will remove, so theriyaama admin adha panniduvaar,
               so we need to ask one small confirmation."

               ⚠️ AND IT IS THE ONLY ROW CONTROL THAT DOES. Reorder does not
               ask, and the difference is not how big the change is — it is
               whether the row is still on screen afterwards. Move a course up
               and you can see what happened and put it back; remove it and it
               is gone from the table, so the undo is "remember what was there
               and add it again from the catalogue". A confirmation is worth
               its interruption exactly when the thing it guards cannot be
               judged after the fact. */
            onRemove: (code) => setRemoving(code),
            onMove: (code, delta) =>
              setDraft((d) => moveCourse(d, index, code, delta)),
          }}
        />

        {/* ── ADDING, BELOW THE TABLE ────────────────────────────────────
            The picker gets the full width here rather than being squeezed
            into a numeric column — and, the part that matters, the Total row
            stays visible directly above it. The question a person is
            answering while they pick is "does this semester have room for
            four more credits", and the answer is that row. */}
        <div className="border-t border-line-soft p-3">
          {picking ? (
            <CoursePicker
              courses={pickable(row, draft, index, live)}
              semester={block.semester}
              onAdd={(code) => setDraft((d) => addCourse(d, index, code))}
              onClose={() => setPicking(false)}
            />
          ) : (
            <Button variant="create" onClick={() => setPicking(true)}>
              Add course
            </Button>
          )}
        </div>

        {block.note && (
          <p className="flex items-start gap-2 border-t border-line-soft px-4 py-3 text-data text-ink-2">
            <span aria-hidden="true" className="mt-px shrink-0 text-ink-muted">
              <TermIcon size={15} />
            </span>
            {block.note}
          </p>
        )}

        {/* ── THE COMMIT BAND ────────────────────────────────────────────
            Inside the card and at the foot of it, the shape #14's aside
            settled: right-aligned, primary last. Dragging the pair right
            without reordering would leave CANCEL in the rightmost slot, which
            a reader treats as the end of the sentence. */}
        <div className="border-t border-line bg-surface-sunk px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            <p className="min-w-0 flex-1 basis-[220px] text-data text-ink-muted">
              {pending ? (
                <>
                  <span className="text-ink">
                    {changes.added.length + changes.removed.length ||
                      "Courses"}{" "}
                    {changes.added.length + changes.removed.length
                      ? "change"
                      : "reordered"}
                    {changes.added.length + changes.removed.length > 1
                      ? "s"
                      : ""}
                  </span>{" "}
                  in this semester — nothing moves anywhere else until you save.
                </>
              ) : (
                "Add, remove or reorder the courses this semester requires."
              )}
              {/* 🆕 The course list is shared — ADN Traditional and ADN
                  Embedded run the same one (Betty, design review Q1). Said
                  at the Save button, where the change is committed. */}
              {sharedWith.length > 0 && (
                <span className="mt-1 block text-ink-2">
                  {sharedWith.map(programmeName).join(" and ")} uses this course
                  list too — saving changes both.
                </span>
              )}
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <Button variant="create" icon={null} onClick={tryLeave}>
                Cancel
              </Button>
              {/* Disabled until something has changed, rather than hidden. A
                  commit control that appears and disappears makes the page
                  feel like it is changing shape while being worked on. */}
              <Button
                variant="action"
                icon={null}
                disabled={!pending}
                onClick={() => setConfirming(true)}
              >
                Save curriculum
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE CONFIRMATION — Dinesh's ask, and the heart of the flow ────
          "Once add panna, apram enna nadakkum-nu oru confirmation popup-la
          thelivaa admin-ku sollanum."

          🔑 This is the one place in Setup where a dialog is unambiguously
          right, and `Dialog.jsx`'s own rule says why: a modal earns its
          interruption when the thing inside is short and consequential. A
          curriculum edit is the most consequential write in the module — it
          moves #8's grid, ACEN's denominator and an ABN submission — and the
          whole of what it moves fits in a dozen lines.

          It also cannot be scrolled past, which the sticky bar it replaced
          could be, and was. */}
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        icon={AlertIcon}
        /* NEUTRAL, not `action`. `Dialog` tints the glyph ring azure for
           `action` and leaves it grey for anything else, and grey is the right
           register here: this is not a confirmation to celebrate and not a
           danger to stop at, it is a thing to READ. An azure wash behind a
           warning glyph would be two signals disagreeing. */
        tone="neutral"
        title="Save this change to the curriculum?"
        subtitle={`Semester ${block.semester} of ${programmeName(row)}`}
        showClose={false}
        size="lg"
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="create"
              icon={null}
              onClick={() => setConfirming(false)}
            >
              Go back
            </Button>
            <Button variant="action" icon={null} onClick={save}>
              Save curriculum
            </Button>
          </div>
        }
      >
        {/* ── 🗑️ THE PROTOTYPE DISCLAIMER IS GONE — 2026-09-15, Dinesh ────
            A paragraph stood under this saying the change holds only while
            the tab is open. Dinesh: "andha text ellaam ethuku — only indha
            semester-la add panna enna aagum, athu related-aa mattum show
            pannunga, extra text vேndaam."

            🔑 He is right, and not only because it is long. It is a sentence
            about THE BUILD, addressed to us, standing in a dialog addressed
            to a Director who is deciding whether to change a curriculum. Every
            other line here answers "what will this do to the college"; that
            one answered "how finished is this software", which is not the
            question in front of her and is not hers to weigh. Reading it, she
            has to work out that it does not apply to her decision — and by
            then the two findings above it have lost her attention.

            The fact itself is not being hidden: `CohortFormPage` and
            `CourseFormDialog` both state it in their headers, and it belongs
            in the build notes and the client walkthrough rather than in the
            one moment somebody is weighing an ACEN denominator. */}
        <CurriculumImpact impact={impact} />
      </Dialog>

      {/* ── REMOVING A COURSE ─────────────────────────────────────────────
          Small, on purpose. Three dialogs now live on this page and they are
          deliberately three different sizes, because they guard three
          different weights of decision:

            remove a course   this one — one row, undone by adding it back
            leave the page    a draft, undone by doing the work again
            save              a curriculum, reaching #8, ACEN and ABN

          A remove dialog as heavy as the save dialog would teach a reader
          that every dialog here is the same noise, and the save is the one
          that must still be read on the fiftieth visit. */}
      <Dialog
        open={!!removing}
        onClose={() => setRemoving(null)}
        title={`Remove ${removing ?? ""} from semester ${block.semester}?`}
        showClose={false}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="create"
              icon={null}
              onClick={() => setRemoving(null)}
            >
              Keep it
            </Button>
            <Button
              variant="action"
              icon={null}
              onClick={() => {
                setDraft((d) => removeCourse(d, index, removing));
                setRemoving(null);
              }}
            >
              Remove
            </Button>
          </div>
        }
      >
        {pendingCourse && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-field border border-line bg-surface-sunk px-3.5 py-3">
              <span className="min-w-0 flex-1">
                <CourseIdentity code={pendingCourse.code} name={pendingCourse.name} />
              </span>
              <span className="shrink-0 font-mono text-data tabular-nums text-ink-2">
                {pendingCourse.credits} cr · {pendingCourse.weekly} hrs
              </span>
            </div>

            {/* The one line that could not be read off the table. */}
            {stillUsed.length === 0 ? (
              <p className="text-sm text-ink-2">
                No other program teaches {pendingCourse.code}, so it would be
                left in the course catalogue and taught by nobody.
              </p>
            ) : (
              <p className="text-sm text-ink-2">
                It stays in the catalogue and is still taught in{" "}
                {stillUsed.map((u) => `${u.programme} semester ${u.semester}`).join(", ")}.
              </p>
            )}

            <p className="text-data text-ink-muted">
              Nothing changes until you save the curriculum.
            </p>
          </div>
        )}
      </Dialog>

      {/* ── LEAVING WITHOUT SAVING ────────────────────────────────────────
          The mirror of the one above, and deliberately much smaller. That
          dialog asks a reader to weigh consequences reaching two regulators;
          this one asks whether they meant to close a page. Matching their
          weight would say those are comparable decisions.

          So: no glyph, no findings, no consequences — just the edit itself,
          named, so somebody who clicked the wrong thing recognises what they
          are about to lose in one line. */}
      <Dialog
        open={leaving}
        onClose={() => setLeaving(false)}
        title="Leave without saving?"
        subtitle={`Semester ${block.semester} of ${programmeName(row)}`}
        showClose={false}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="create"
              icon={null}
              onClick={() => setLeaving(false)}
            >
              Keep editing
            </Button>
            {/* The primary is the one that leaves, because that is what the
                person pressed Cancel to do. `Dialog`'s rule holds — the
                rightmost slot is the end of the sentence. */}
            <Button
              variant="action"
              icon={null}
              onClick={() => {
                setLeaving(false);
                window.location.hash = back;
              }}
            >
              Discard changes
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-ink-2">
            These changes have not been saved, so the curriculum is unchanged
            and nothing else in the product has moved.
          </p>
          <ul className="flex flex-col gap-1.5 rounded-field border border-line bg-surface-sunk px-3.5 py-3">
            <li className="flex flex-wrap gap-x-3 gap-y-1">
              <span className="w-[86px] shrink-0 text-data text-ink-muted">
                Semester {block.semester}
              </span>
              <span className="flex min-w-0 flex-wrap gap-x-3 gap-y-1">
                {changes.added.map((code) => (
                  <span key={`a-${code}`} className="font-mono text-data text-ink">
                    + {code}
                  </span>
                ))}
                {changes.removed.map((code) => (
                  <span key={`r-${code}`} className="font-mono text-data text-ink">
                    &minus; {code}
                  </span>
                ))}
                {changes.reordered && (
                  <span className="text-data text-ink-muted">reordered</span>
                )}
              </span>
            </li>
          </ul>
        </div>
      </Dialog>
    </div>
  );
}

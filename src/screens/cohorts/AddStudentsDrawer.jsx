import { useMemo, useState } from "react";
import Drawer from "../../components/ui/Drawer";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import { SearchIcon, CheckIcon } from "../../components/icons";
import { UNASSIGNED_STUDENTS, EXITED_STUDENTS } from "./demoData";
import { STATUS_TOKENS } from "../dashboard/demoData";

/* ============================================================================
   ADD STUDENTS TO COHORT — screen #14

   ── THIS IS NOT AN "ADD STUDENT" FORM ───────────────────────────────────
   It is two different regulatory acts sharing one drawer, and the whole design
   turns on keeping them apart:

     ORIGINAL INTAKE    joins the census headcount, so joins the DENOMINATOR
                        of this cohort's completion rate
     REINSTATED JOINER  entered mid-programme and is EXCLUDED from that
                        denominator forever — they count toward the cohort
                        they originally started in

   The proof this matters is in the client's own workbook: `Semester 3 - PN A
   p.m. (0824)` shows fourteen students graduating and states the rate as
   11/12, because two of them had joined by reinstatement. Pick the wrong door
   here and that fraction is wrong in an ACEN submission years later, with
   nothing on screen to show where it went wrong.

   ── SO THE DOOR IS CHOSEN FIRST, IN WORDS ───────────────────────────────
   Two cards, each stating its own consequence, not a segmented control in a
   corner. COHORTS.md's first sketch said "one drawer, mode toggle, and the
   toggle must be prominent" — this is what prominent has to mean when the
   choice is permanent: the sentence about the denominator is IN the option,
   so it cannot be skipped by someone clicking through.

   ── AND THE CANDIDATE LIST CHANGES WITH IT ──────────────────────────────
   The decision that makes the door real rather than a label. You cannot be
   reinstated into a programme you were never in, so:

     original intake    → students not yet in any cohort
     reinstated joiner  → students who EXITED a cohort, each shown with the
                          cohort they came from, why they left, and how far
                          they have tested through

   ── PAST THE CENSUS DATE IT WARNS, IT DOES NOT BLOCK ────────────────────
   The first instinct was to disable Original intake once the census date has
   passed, since that headcount is frozen and every completion rate divides by
   it. That is wrong for THIS client, and Client Q8 is why: they start fresh
   with nothing historical, so on day one they will create cohorts already
   sitting in semester 3 and populate them long after those census dates. A
   block would make go-live impossible.

   So it warns in plain words and shows the census figure moving in the
   preview. The number stays protected by being VISIBLE rather than by being
   locked.

   ── IMPACT PREVIEW BEFORE COMMIT ────────────────────────────────────────
   This writes several student records at once, which is the same rule #12 and
   #13 will follow. The two headcounts are previewed SEPARATELY — active and
   census — because the whole failure mode this screen guards against is the
   denominator moving as a side effect nobody looked at.
   ========================================================================= */

const DOORS = [
  {
    key: "original",
    label: "Original intake",
    summary: "Part of this cohort from the start",
    consequence:
      "Counted in the census headcount — the denominator of this cohort's completion rate.",
  },
  {
    key: "reinstated",
    label: "Reinstated joiner",
    summary: "Returning mid-programme from another cohort",
    consequence:
      "Excluded from this cohort's completion rate, permanently. Counts toward the cohort they originally started in.",
  },
];

/* Parsed from the demo string "Jan 8, 2026". Real data will carry a date, and
   `census_date` does not exist in the PM's schema yet — the oldest outstanding
   item on this module, COHORTS.md §10.1. */
function censusHasPassed(censusDate) {
  const parsed = Date.parse(censusDate);
  return Number.isNaN(parsed) ? false : parsed < Date.parse("2026-09-07");
}

function DoorCard({ door, checked, onChange }) {
  return (
    <label
      className={[
        "flex cursor-pointer gap-3 rounded-lg border p-3.5",
        "transition-[border-color,background-color] duration-quick ease-out-soft",
        checked
          ? "border-action bg-action-wash"
          : "border-line bg-surface hover:border-line-strong",
      ].join(" ")}
    >
      <input
        type="radio"
        name="membership-door"
        value={door.key}
        checked={checked}
        onChange={() => onChange(door.key)}
        className="mt-0.5 size-4 shrink-0 accent-azure-600"
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{door.label}</span>
        <span className="mt-0.5 block text-sm text-ink-2">{door.summary}</span>
        {/* THE CONSEQUENCE IS INSIDE THE OPTION. Not a footnote under the pair,
            not a tooltip — the reader has to pass through it to choose. */}
        <span
          className={[
            "mt-2 block text-data",
            checked ? "text-action" : "text-ink-muted",
          ].join(" ")}
        >
          {door.consequence}
        </span>
      </span>
    </label>
  );
}

function ExitBadge({ status }) {
  const token = STATUS_TOKENS[status];
  if (!token) return null;
  return (
    <span
      data-status={status}
      className={[
        "inline-flex w-fit items-center rounded-sm border-l-2 py-0.5 pl-1.5 pr-1.5 text-label",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

export default function AddStudentsDrawer({
  open,
  onClose,
  cohort,
  detail,
  onAdd,
}) {
  const [door, setDoor] = useState("original");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState({});
  /* Defaults to where the cohort is NOW, which is what joining a cohort
     mid-programme means. Editable because Q7's testing route can land a
     student earlier: passing the exams for semesters 1–2 completes them, so
     someone who tested through 2 enters at 3 even if the cohort has reached 4. */
  const [entrySemester, setEntrySemester] = useState(cohort.semester);
  const [saving, setSaving] = useState(false);

  const pool = door === "original" ? UNASSIGNED_STUDENTS : EXITED_STUDENTS;

  const candidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter((s) =>
      `${s.name} ${s.id}`.toLowerCase().includes(q),
    );
  }, [pool, query]);

  /* Selection is keyed by student id and CLEARED when the door changes, since
     the two pools are disjoint — a stale pick from the other list would be
     invisible in the UI and still counted in the preview. */
  const switchDoor = (key) => {
    setDoor(key);
    setPicked({});
    setQuery("");
  };

  const chosen = Object.keys(picked).filter((id) => picked[id]);
  const count = chosen.length;

  const pastCensus = censusHasPassed(detail.censusDate);
  const addsToCensus = door === "original";

  /* NO CONFIRMATION DIALOG, and that is the decision rather than an omission.
     The impact preview below already states exactly what will change, with
     numbers, before this is clicked — a second "are you sure?" after an
     explicit preview is a double confirm, and double confirms teach people to
     click through both, which is what makes the real one useless later.

     What earns confirm-weight in this module is #12 Advance, which rewrites
     every student record in the cohort irreversibly, and #13 Graduate, which
     captures on-time vs late in the only place it can ever be captured. Adding
     students is additive, previewed and correctable. It is not those.

     A nested dialog on top of a drawer is also a focus-management trap, and it
     reads as the app not trusting its own preview.

     The confirmation is the RESULT: the page lands on the Roster with the new
     rows marked. See CohortDetailPage. */
  function commit() {
    setSaving(true);

    const students = chosen.map((id) => {
      const s = pool.find((c) => c.id === id);
      return {
        id: s.id,
        name: s.name,
        membership: door === "original" ? "original" : "reinstated",
        entrySemester: door === "original" ? 1 : entrySemester,
        status: "active",
        /* Where a reinstated joiner came from is kept on the row, because it
           is the field their completion rate is charged against for the rest
           of time — not a detail of how they were added. */
        note: door === "original" ? null : `from ${s.originalCohort}`,
        justAdded: true,
      };
    });

    /* A beat of latency on purpose. An instant close makes a write feel like it
       did not happen, and every real save will have one — designing as though
       it is free produces a screen that only works offline. */
    window.setTimeout(() => {
      setSaving(false);
      onAdd(students, door);
    }, 420);
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      size="half"
      title="Add students"
      subtitle={<CohortIdentity cohort={cohort} inline />}
      footer={
        <div className="flex items-center justify-between gap-4">
          <p className="min-w-0 text-sm text-ink-muted">
            {count === 0
              ? "No students selected"
              : `${count} student${count === 1 ? "" : "s"} selected`}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="create" icon={null} onClick={onClose}>
              Cancel
            </Button>
            {/* Disabled until something is selected, rather than hidden. A
                commit control that appears and disappears makes the drawer
                feel like it is changing shape while being filled in. */}
            <Button
              variant="action"
              icon={null}
              disabled={count === 0}
              loading={saving}
              loadingLabel="Adding…"
              onClick={commit}
            >
              {count === 0 ? "Add to cohort" : `Add ${count} to cohort`}
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-5 p-5">
        <fieldset>
          <legend className="text-label text-ink-2">
            How are they joining?
          </legend>
          <p className="mt-1 text-sm text-ink-muted">
            This cannot be changed later without correcting the cohort&rsquo;s
            reported figures.
          </p>

          {/* SIDE BY SIDE, not stacked. These two are a COMPARISON — the whole
              design intent is that the reader weighs one consequence against
              the other — and a comparison stacked vertically is read as two
              separate statements, the second of which arrives after the first
              has been accepted. Stacking was forced by a 520px sheet; the
              half-width drawer is what buys the row. */}
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DOORS.map((d) => (
              <DoorCard
                key={d.key}
                door={d}
                checked={door === d.key}
                onChange={switchDoor}
              />
            ))}
          </div>
        </fieldset>

        {/* ENTRY SEMESTER — reinstated door only, and the page list asks for it
            by name. For original intake it is semester 1 by definition, so a
            control there would be a field with one legal value.

            Q7 is why it is editable rather than fixed to the cohort's current
            position: passing the reinstatement exams for earlier semesters
            COMPLETES them, so a student who tested through 2 enters at 3 even
            if the cohort has already reached 4. The default is where the cohort
            is now, which is the common case. */}
        {door === "reinstated" && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-line bg-surface-sunk px-3.5 py-3">
            <label
              htmlFor="entry-semester"
              className="shrink-0 text-sm font-medium text-ink"
            >
              Entry semester
            </label>

            {/* The custom Select, not a native one — same decision as #11.
                This list carries a second line per option ("where this cohort
                is now"), which a native option cannot render, and that hint is
                the thing that stops someone entering a student at the wrong
                semester. */}
            <div className="w-56 shrink-0">
              <Select
                id="entry-semester"
                value={String(entrySemester)}
                onChange={(v) => setEntrySemester(Number(v))}
                options={Array.from({ length: cohort.of }, (_, i) => i + 1).map(
                  (n) => ({
                    value: String(n),
                    label: `Semester ${n}`,
                    hint:
                      n === cohort.semester
                        ? "where this cohort is now"
                        : undefined,
                  }),
                )}
              />
            </div>

            <p className="min-w-0 flex-1 text-data text-ink-muted">
              Set this earlier if they have tested through prior semesters.
              Passing those exams counts them as completed.
            </p>
          </div>
        )}

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-label text-ink-2">
              {door === "original"
                ? "Students not yet in a cohort"
                : "Students who exited a cohort"}
            </p>
            <p className="text-data text-ink-muted">
              {candidates.length} available
            </p>
          </div>

          <div className="relative mt-2">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
              <SearchIcon size={15} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Find a student by name or ID"
              placeholder="Find by name or ID…"
              className={[
                "h-9 w-full rounded-field border border-line bg-surface pl-9 pr-3 text-sm text-ink",
                "transition-[border-color,box-shadow] duration-quick ease-out-soft",
                "hover:border-line-strong",
                "focus:border-focus focus:shadow-focus-ring focus:outline-none",
              ].join(" ")}
            />
          </div>

          {candidates.length === 0 ? (
            <p className="mt-3 rounded-md border border-line bg-surface-sunk px-3.5 py-6 text-center text-sm text-ink-muted">
              {query
                ? "No student matches that."
                : door === "original"
                  ? "Every student is already in a cohort."
                  : "No student has exited a cohort yet."}
            </p>
          ) : (
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {candidates.map((student) => {
                const on = !!picked[student.id];
                return (
                  <li key={student.id}>
                    <label
                      className={[
                        "flex cursor-pointer items-start gap-3 rounded-md border px-3 py-2.5",
                        "transition-[border-color,background-color] duration-instant ease-out-soft",
                        on
                          ? "border-action bg-action-wash"
                          : "border-line bg-surface hover:border-line-strong",
                      ].join(" ")}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() =>
                          setPicked((p) => ({ ...p, [student.id]: !p[student.id] }))
                        }
                        className="mt-0.5 size-4 shrink-0 rounded-sm border border-line-strong accent-azure-600"
                      />

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-sm font-medium text-ink">
                            {student.name}
                          </span>
                          <span className="font-mono text-data text-ink-muted">
                            {student.id}
                          </span>
                        </span>

                        {door === "original" ? (
                          <span className="mt-0.5 block text-data text-ink-muted">
                            Entered {student.enteredTerm}
                          </span>
                        ) : (
                          /* WHERE THEY CAME FROM IS THE POINT. `originalCohort`
                             is kept forever: when this student graduates with
                             THIS cohort, their completion counts toward the one
                             named here. Choosing the right person is impossible
                             without seeing it. */
                          <span className="mt-1 block">
                            <span className="block text-data text-ink-muted">
                              From{" "}
                              <span className="text-ink-2">
                                {student.originalCohort}
                              </span>{" "}
                              · left Sem {student.exitedFrom} on{" "}
                              {student.exitedOn}
                            </span>
                            <span className="mt-1.5 flex flex-wrap items-center gap-2">
                              <ExitBadge status={student.exitStatus} />
                              {/* Q7: passing the reinstatement exam means those
                                  semesters COUNT AS COMPLETED — so this is not
                                  trivia, it decides which semester they can
                                  re-enter at. */}
                              <span className="text-data text-ink-muted">
                                {student.testedThrough
                                  ? `Tested through Sem ${student.testedThrough}`
                                  : "Not yet tested"}
                              </span>
                            </span>
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* ── IMPACT PREVIEW ───────────────────────────────────────────────
            Two headcounts, shown separately and always. The failure this
            screen exists to prevent is the CENSUS figure moving while the
            reader was only thinking about the active one, so both are stated
            even when one is unchanged — "41 → 41" is the reassurance, and it
            only means something if the other line can differ. */}
        {count > 0 && (
          <div className="rounded-lg border border-line bg-surface-sunk px-3.5 py-3">
            <p className="text-micro uppercase text-ink-muted">
              What this will change
            </p>

            <dl className="mt-2.5 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm text-ink-2">Active students</dt>
                <dd className="font-mono text-sm">
                  <span className="text-ink-muted">{cohort.students}</span>
                  <span className="mx-1.5 text-ink-faint">&rarr;</span>
                  <span className="font-medium text-ink">
                    {cohort.students + count}
                  </span>
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm text-ink-2">
                  Census headcount
                  <span className="ml-1.5 text-data text-ink-muted">
                    the denominator
                  </span>
                </dt>
                <dd className="font-mono text-sm">
                  <span className="text-ink-muted">{cohort.census}</span>
                  <span className="mx-1.5 text-ink-faint">&rarr;</span>
                  <span
                    className={
                      addsToCensus ? "font-medium text-ink" : "text-ink-muted"
                    }
                  >
                    {cohort.census + (addsToCensus ? count : 0)}
                  </span>
                </dd>
              </div>
            </dl>

            {/* ── THE CENSUS CAUTION LIVES HERE NOW ────────────────────────
                It was a standing info box at the top of the drawer, removed
                2026-09-07 on Dinesh's question "is this really important?".
                The answer was that the FACT is and the box was not:

                  · it repeated the door card ("counted in the census
                    headcount") and this very preview ("the denominator")
                  · Q8 means go-live is weeks of loading existing students
                    into cohorts whose census dates have all passed, so it
                    would have fired on every single open — dismissed as
                    furniture long before the day it mattered
                  · it warned before anything was selected, about a change
                    that was not yet happening

                Here it appears only when a frozen regulatory figure actually
                moves, and it can state BY HOW MUCH. Contextual, numeric, and
                impossible to have pre-dismissed. */}
            {addsToCensus && pastCensus ? (
              <p className="mt-2.5 flex items-start gap-1.5 border-t border-warn-500/25 bg-warn-50 -mx-3.5 -mb-3 mt-3 rounded-b-lg px-3.5 py-2.5 text-data text-warn-600">
                <span className="mt-px shrink-0">⚠</span>
                <span>
                  Census closed on {detail.censusDate}, so this raises a frozen
                  figure. Correct while loading existing students in — check
                  twice otherwise, because every completion rate for this
                  cohort divides by it.
                </span>
              </p>
            ) : (
              <p className="mt-2.5 flex items-start gap-1.5 border-t border-line-soft pt-2.5 text-data text-ink-muted">
                <span className="mt-0.5 shrink-0 text-action">
                  <CheckIcon size={13} />
                </span>
                {addsToCensus
                  ? "Completion rate will be measured against the new census figure."
                  : `Completion rate stays measured against ${cohort.census}. These ${count === 1 ? "student counts" : "students count"} toward their original cohort.`}
              </p>
            )}
          </div>
        )}
      </div>
    </Drawer>
  );
}

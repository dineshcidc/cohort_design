import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import StudentIdentity from "../../components/cohort/StudentIdentity";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import { ALL_STUDENTS, addStudent } from "./demoData";
import { ALL_COHORTS, COHORT_DETAIL } from "../cohorts/demoData";
import { CheckCircleIcon } from "../../components/icons";
import { TODAY } from "./timeline";

/* Same rule as #14's Original intake door: past the census date it warns, it
   does not block (Client Q8 — go-live loads existing students in). */
function censusHasPassed(censusDate) {
  const parsed = Date.parse(censusDate);
  return Number.isNaN(parsed) ? false : parsed < Date.parse(TODAY);
}

/* ⚠️ ALL_COHORTS FILTERED, NOT `COHORTS_IN_FLIGHT` DIRECTLY — and the
   difference is invisible until it is not.

   `COHORTS_IN_FLIGHT` records carry no `status` field. It is added in
   `ALL_COHORTS`, which spreads each one with `status: "flight"`. And
   `matchesLens("active")` tests exactly that field:

       student.cohort?.status === "flight"

   So a student placed from this form with a raw COHORTS_IN_FLIGHT object
   would have a cohort and STILL fall into the `Not studying` lens — filed as
   unplaced on the very screen meant to show they are placed. Caught by
   running a form-shaped student through the real lens function rather than
   by reading either file. */
const PLACEABLE = ALL_COHORTS.filter((c) => c.status === "flight");

/* ============================================================================
   ADD / EDIT STUDENT — screen #17

   A PAGE, not a modal (decision S1, 2026-09-07) — same reasoning as #11:
   defining a record is neither short nor interrupting, and a page buys a
   sticky preview, cards on the ground, and a real URL a half-finished record
   survives a refresh in.

   ── WHAT THIS SCREEN IS FOR, AND WHAT #14 IS FOR ────────────────────────
   They overlap and the line between them matters. This screen creates the
   PERSON. #14 Add Students puts people into a COHORT. So the cohort field
   here is a convenience — place them now if you know where they go — and it
   is optional, because Client Q8 ("start fresh, nothing historical") makes
   "admitted, not yet placed" the go-live state for everybody. Fourteen of the
   251 are in it today.

   ── THREE THINGS THIS FORM REFUSES TO LET YOU DO ────────────────────────

   1  TYPE A DUPLICATE STUDENT NUMBER. Two students shared `20274100` until #15
      put all 251 in one list and found it. That was a data bug then; here it
      would be a data-ENTRY bug, and the only place to stop it is the moment
      it is typed. The check runs live against every existing student.

   2  CONTRADICT THE COHORT. Program, track, site and sitting are FACTS OF
      THE COHORT, not opinions about the student — `studentsFromRosters()`
      already derives them that way. So choosing a cohort fills them in and
      locks them. A form that lets you file an RN student into a PN cohort is
      a form that will be used to do it.

   3  LOSE THE SURNAME. The name is two fields, not one. `StudentIdentity`
      currently guesses the surname as the last token and says so in its own
      comment: "a real system needs separate first_name / last_name columns,
      which the client's own sheets already have and the PM's schema should
      too." Every list in this app sorts surname-first, so a guess at the
      surname is a guess at the sort order. Capturing them separately is where
      that stops being a guess.

   ⚠️ SCHEMA: the PM's model has one `name` column. Splitting it is the item
   this screen adds to the list in STUDENTS.md §7.
   ========================================================================= */

const BLANK = {
  firstName: "",
  lastName: "",
  studentNumber: "",
  cohortId: "",
  program: "",
  personalEmail: "",
};

/* ── 🆕 PERSONAL EMAIL — ACEN question 17, 2026-09-25 ────────────────────
   Asked for HERE, when the student is added — not typed off the graduation
   survey a whole class at a time. At graduation Betty only corrects the one or
   two that changed. Optional, because a record must never be held up for it.

   🔴 ENFORCED, UNLIKE THE STUDENT NUMBER'S SHAPE. That one is guidance
   because a college may renumber. An address with no "@" is not a different
   convention — it is an address the six-month survey cannot reach, and the
   Director only finds out when it bounces half a year later. So a typed-but-
   broken address blocks the save; an empty one never does. */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* 🆕 2026-10-01, Betty — student numbers are EIGHT digits, and the form now
   enforces it. Until today it was six and only advised (an info Alert, save
   still enabled). Every id in the demo set moved with it: the old six-digit
   ids got "20" in front (264007 → 20264007), so they read as the four-digit
   intake year plus four. */
const NUMBER_DIGITS = 8;
const NUMBER_SHAPE = /^\d{8}$/;

function Card({ title, note, children }) {
  return (
    <section className="min-w-0 rounded-lg border border-line bg-surface">
      <header className="border-b border-line-soft px-5 py-3.5">
        <h2 className="text-h3 text-ink">{title}</h2>
        {note && <p className="mt-1 text-sm text-ink-muted">{note}</p>}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

/* A fact that came from somewhere else, shown as a value rather than a control.
   Disabling a `<select>` would say "you may not choose this"; the truth is
   there is nothing to choose, because the cohort already decided it. */
function Derived({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-label text-ink-muted">{label}</p>
      <p className="mt-1 truncate text-sm text-ink">{value ?? "—"}</p>
    </div>
  );
}

export default function StudentFormPage({ studentId }) {
  const editing = Boolean(studentId);
  const student = editing
    ? ALL_STUDENTS.find((s) => s.id === studentId)
    : null;

  const [form, setForm] = useState(() => {
    if (!student) return BLANK;
    const parts = student.name.trim().split(/\s+/);
    return {
      firstName: parts.slice(0, -1).join(" "),
      lastName: parts.at(-1) ?? "",
      studentNumber: student.id,
      cohortId: student.cohort?.id ?? "",
      program: student.program ?? "",
      personalEmail: student.personalEmail ?? "",
    };
  });
  const [saving, setSaving] = useState(false);
  /* Holds the record as the dialog will describe it. Snapshotted rather than
     read live from `form`, so the summary cannot change under the reader
     while they are checking it. */
  const [pending, setPending] = useState(null);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const cohort = useMemo(
    () => PLACEABLE.find((c) => c.id === form.cohortId) ?? null,
    [form.cohortId],
  );

  /* ── THE UNIQUENESS CHECK ──────────────────────────────────────────────
     Live, and it excludes the student being edited — otherwise every edit
     screen would open reporting that this student's own number is taken. */
  const clash = useMemo(() => {
    const n = form.studentNumber.trim();
    if (!n) return null;
    return ALL_STUDENTS.find((s) => s.id === n && s.id !== studentId) ?? null;
  }, [form.studentNumber, studentId]);

  const badShape = form.studentNumber.trim() !== "" && !NUMBER_SHAPE.test(form.studentNumber.trim());
  /* Said once the field is left, or the moment it can no longer become
     right (a letter, or a ninth digit) — not on every keystroke of a number
     still being typed. */
  const [numberTouched, setNumberTouched] = useState(false);
  const numberN = form.studentNumber.trim();
  const numberError =
    badShape && (numberTouched || /\D/.test(numberN) || numberN.length > NUMBER_DIGITS)
      ? `Must be ${NUMBER_DIGITS} digits, numbers only.`
      : null;

  const name = [form.firstName.trim(), form.lastName.trim()]
    .filter(Boolean)
    .join(" ");

  const email = form.personalEmail.trim();
  const badEmail = email !== "" && !EMAIL_SHAPE.test(email);

  /* BA review #19, 2026-09-30 — first name is required as well. */
  const valid =
    form.firstName.trim() !== "" &&
    form.lastName.trim() !== "" &&
    form.studentNumber.trim() !== "" &&
    !badShape &&
    !clash &&
    !badEmail;

  const back = editing ? `#/students/${studentId}` : "#/students";

  const preview = {
    id: form.studentNumber.trim() || "—",
    name: name || "New student",
  };

  /* ── THE DIALOG MOVED IN FRONT OF THE SAVE ───────────────────────────
     It was a receipt: save, then a panel saying what had happened. Dinesh
     asked for its buttons to read "Add Student" and "Cancel", and those two
     words only make sense BEFORE the thing happens — you cannot cancel a
     student who already exists, and a button offering to add one who does is
     offering the same act twice.

     So the order flipped. The aside's button now opens a review of what is
     about to be created; the dialog's own primary commits it and carries the
     loading state. That is also the safer shape for the screen it is on: a
     student number is typed once and lived with, and a last look at it before
     it becomes a record costs one click. */
  function review() {
    setPending({
      name,
      number: form.studentNumber.trim(),
      cohort,
      program: cohort?.program || form.program,
      email,
    });
  }

  function commit() {
    setSaving(true);
    /* Nothing is persisted — this prototype has no database. What IS real is
       the transition: the validation, the derived placement, and the record of
       what was committed. */
    window.setTimeout(() => {
      /* 🆕 2026-09-30 — a new student is now added to the list (session
         only), and the list opens on the tab they landed in. Editing still
         saves nothing. */
      if (!editing && pending) {
        addStudent({
          id: pending.number,
          name: pending.name,
          email: pending.email,
          cohort: pending.cohort,
          program: pending.program,
        });
      }
      setSaving(false);
      setPending(null);
      window.location.hash =
        !editing && pending
          ? `#/students?tab=${pending.cohort ? "active" : "nocohort"}`
          : "#/students";
    }, 420);
  }

  if (editing && !student) {
    return (
      <div className="flex flex-col items-center rounded-lg border border-line bg-surface px-5 py-16 text-center">
        <p className="text-h3 text-ink">That student could not be found</p>
        <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
          Nothing matches <span className="font-mono text-ink-2">{studentId}</span>.
        </p>
        <Button
          variant="create"
          icon={null}
          className="mt-5"
          onClick={() => (window.location.hash = "#/students")}
        >
          Back to all students
        </Button>
      </div>
    );
  }

  return (
    <>
      <div>
        <Breadcrumbs
          items={
            editing
              ? [
                  { label: "All students", href: "#/students" },
                  { label: student.name, href: back },
                  { label: "Edit" },
                ]
              : [
                  { label: "All students", href: "#/students" },
                  { label: "Add student" },
                ]
          }
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">
          {editing ? "Edit student" : "Add student"}
        </h1>
        <p className="mt-1 text-label text-ink-muted">
          {editing
            ? "Their name, their number, and where they sit."
            : "A student can be admitted before there is a cohort for them — placement is optional here."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ── THE FORM ─────────────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-shell">
          <Card
            title="Name"
            note="As it should appear on their record. Lists are sorted by last name."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name" htmlFor="f-first" required>
                <input
                  id="f-first"
                  type="text"
                  autoComplete="off"
                  className={fieldClass({ filled: !!form.firstName })}
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                />
              </Field>

              {/* Both names are required since 2026-09-30 (BA review #19).
                  Lists sort by last name, so it is the one that matters most. */}
              <Field label="Last name" htmlFor="f-last" required>
                <input
                  id="f-last"
                  type="text"
                  autoComplete="off"
                  className={fieldClass({ filled: !!form.lastName })}
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                />
              </Field>
            </div>

            {name && (
              <p className="mt-4 border-t border-line-soft pt-3.5 text-data text-ink-muted">
                Lists will show{" "}
                <span className="font-medium text-ink-2">
                  {form.lastName.trim()}
                  {form.firstName.trim() ? `, ${form.firstName.trim()}` : ""}
                </span>{" "}
                &mdash; their own page shows {name}.
              </p>
            )}
          </Card>

          <Card
            title="Student number"
            note="The college's own number for this student."
          >
            <Field
              label="Student number"
              htmlFor="f-number"
              required
              hint={
                clash || numberError
                  ? undefined
                  : `Must be ${NUMBER_DIGITS} digits and unique to each student.`
              }
              error={clash ? `Already used by ${clash.name}.` : (numberError ?? undefined)}
            >
              <input
                id="f-number"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-invalid={Boolean(clash || numberError)}
                className={[
                  fieldClass({ filled: !!form.studentNumber }),
                  "font-mono",
                ].join(" ")}
                value={form.studentNumber}
                onChange={(e) => set("studentNumber", e.target.value)}
                onBlur={() => setNumberTouched(true)}
              />
            </Field>

            {/* The shape was guidance — an info Alert beside an enabled save —
                until 2026-10-01. Betty made it a rule, so it now speaks as a
                field error, the same red as the duplicate check, and the save
                button agrees with it. */}
          </Card>

          {/* ── 🆕 CONTACT — ACEN question 17, 2026-09-25 ────────────────────
              Its own card, and the note says WHY in one line — "personal
              email" on a student form is otherwise a field nobody knows the
              reason for, and the reason (after they leave) is exactly what
              makes the college address the wrong one to type.

              🔴 The first copy — "Not a college address — the Director of
              Nursing Programs uses it for the six-month employment survey,
              after they have left." — was one sentence doing three jobs, and
              Dinesh could not read it. Card note = why; hint = which address. */}
          <Card
            title="Contact"
            note="Optional. Used for post-graduation communication, including the six-month employment survey."
          >
            <Field
              label="Personal email"
              htmlFor="f-email"
              hint={
                badEmail
                  ? undefined
                  : "Enter the student's personal email address rather than their college email."
              }
              error={
                badEmail
                  ? "This does not look like an email address, so the survey could not reach it."
                  : undefined
              }
            >
              <input
                id="f-email"
                type="email"
                inputMode="email"
                autoComplete="off"
                spellCheck={false}
                placeholder="name@example.com"
                aria-invalid={badEmail}
                className={fieldClass({ filled: !!form.personalEmail })}
                value={form.personalEmail}
                onChange={(e) => set("personalEmail", e.target.value)}
              />
            </Field>
          </Card>

          <Card
            title="Placement"
            note="Cohort assignment is optional. Students can be assigned to a cohort later."
          >
            {/* ── TWO CONTROLS, ONE ROW, AND PROGRAM NEVER DISAPPEARS ──
                Dinesh asked why "Intended program" vanishes the moment a
                cohort is chosen, and the honest answer was: because the cohort
                already answers it. But a field that disappears reads as a bug,
                and asking the reader to notice an absence is asking too much.

                So program is ALWAYS here, in the same place, and only its
                nature changes: pick it when there is no cohort, read it when
                there is. Same question, same spot, answered by whoever is in a
                position to answer it.

                Six-and-six, because these two are one decision — where does
                this student sit — and stacking them made the second look like
                a consequence of the first rather than half of the same
                thought. */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Cohort"
                htmlFor="f-cohort"
                hint="Only cohorts still running can take a new student."
              >
                <Select
                  id="f-cohort"
                  value={form.cohortId}
                  showHint
                  placeholder="Not yet assigned to a cohort"
                  onChange={(v) => set("cohortId", v)}
                  options={[
                    {
                      value: "",
                      label: "Not yet assigned to a cohort",
                    },
                    ...PLACEABLE.map((c) => ({
                      value: c.id,
                      label: `${c.code} ${c.program}`,
                      hint: [c.track, c.site, c.sitting]
                        .filter(Boolean)
                        .join(" · "),
                    })),
                  ]}
                />
              </Field>

              {cohort ? (
                /* ⚠️ A VALUE, NOT A DISABLED CONTROL. Program is a fact of
                   the cohort — `studentsFromRosters()` reads it from there —
                   so there is nothing to choose. A greyed `<select>` would say
                   "you may not pick this"; the truth is the question is
                   already answered. */
                <Field label="Program" hint="Set by the cohort.">
                  {/* ── BORDERED, AT THE SAME 44px AS THE SELECT BESIDE IT ──
                      It was bare text, and beside a bordered control on the
                      same row that read as a field that had failed to render
                      rather than as an answer.

                      So it takes the field's own frame — same height, same
                      radius, same border — and states its difference in fill
                      instead: `surface-alt` rather than white, because this is
                      a value the form is REPORTING, not one it is collecting.
                      A reader can see it is not a control without having to
                      click it to find out. */}
                  <p
                    className={[
                      "flex h-11 w-full items-center rounded-field border px-3",
                      "border-line bg-surface-alt text-sm font-medium text-ink",
                    ].join(" ")}
                  >
                    {cohort.program}
                    {cohort.track ? ` · ${cohort.track}` : ""}
                  </p>
                </Field>
              ) : (
                <Field
                  label="Program"
                  htmlFor="f-program"
                  hint="What they were admitted to."
                >
                  <Select
                    id="f-program"
                    value={form.program}
                    placeholder="Not decided"
                    onChange={(v) => set("program", v)}
                    options={[
                      { value: "", label: "Not decided" },
                      /* ADN and PN — Betty, design review Q1. The track,
                         Mobility/Transition included, comes with the cohort. */
                      { value: "ADN", label: "ADN", hint: "5 semesters" },
                      { value: "PN", label: "PN", hint: "3 semesters" },
                    ]}
                  />
                </Field>
              )}
            </div>

            {/* Site and sitting only. Program moved up into the row above,
                and track travels with it — a track with no program beside it
                is a word with no subject. */}
            {cohort && (
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line-soft pt-4 sm:grid-cols-4">
                <Derived label="Site" value={cohort.site} />
                <Derived label="Sitting" value={cohort.sitting} />
                <Derived label="Joins at" value={`Semester ${cohort.semester}`} />
                <Derived
                  label="Cohort intake"
                  value={COHORT_DETAIL[cohort.id]?.intakeTerm}
                />
              </div>
            )}
          </Card>

        </div>

        {/* ── THE ASIDE ────────────────────────────────────────────────────
            What you are making, what is wrong with it, and the commit. Sticky
            from xl up; below that it stacks under the form, where a sticky
            element in one column would only cover the fields. Same shape as
            #11, and the Save lives here for the same reason: a top-right Save
            on a page that scrolls is a Save you scroll back up to reach. */}
        <div className="min-w-0">
          <div className="flex flex-col gap-shell xl:sticky xl:top-shell">
            <section className="rounded-lg border border-line bg-surface">
              <p className="border-b border-line-soft px-5 py-3 text-micro uppercase text-ink-muted">
                {editing ? "Record" : "Student status"}
              </p>

              <div className="px-5 py-4">
                {/* BA review #21 — no "New student" placeholder card; the
                    preview appears once there is a name to preview. */}
                {(editing || name) && (
                <StudentIdentity
                  student={preview}
                  variant="lead"
                  note={
                    cohort
                      ? [cohort.program, cohort.track, cohort.site]
                          .filter(Boolean)
                          .join(" · ")
                      : form.program
                        ? `${form.program} · not yet assigned`
                        : "No program yet"
                  }
                />
                )}

                <div className={editing || name ? "mt-3 border-t border-line-soft pt-3" : ""}>
                  {cohort ? (
                    <div className="flex flex-col gap-2">
                      <CohortIdentity cohort={cohort} inline />
                      {editing ? (
                        <p className="text-data text-ink-muted">
                          On the roster at semester {cohort.semester}.
                        </p>
                      ) : (
                        <>
                          <p className="text-data text-ink-muted">
                            Added to the roster at semester {cohort.semester} as
                            original intake, so census goes from{" "}
                            {cohort.census} to {cohort.census + 1}.
                          </p>
                          {censusHasPassed(COHORT_DETAIL[cohort.id]?.censusDate) && (
                            <p className="flex items-start gap-1.5 rounded-md bg-warn-50 px-3 py-2 text-data text-warn-600">
                              <span className="mt-px shrink-0">⚠</span>
                              <span>
                                Census closed on{" "}
                                {COHORT_DETAIL[cohort.id].censusDate}, so this
                                raises a frozen figure by 1. Correct while
                                loading existing students in — check twice
                                otherwise, because every completion rate for
                                this cohort divides by it.
                              </span>
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  ) : (
                    /* BA review #21, 2026-09-30. */
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium text-ink">
                        Not yet assigned to a cohort
                      </p>
                      <p className="text-data text-ink-muted">
                        This student will remain unassigned until they are
                        added to a cohort.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-line bg-surface-sunk px-5 py-3.5">
                <Button
                  variant="create"
                  icon={null}
                  onClick={() => (window.location.hash = back)}
                >
                  Cancel
                </Button>
                <Button
                  variant="action"
                  icon={null}
                  disabled={!valid}
                  onClick={review}
                >
                  {editing ? "Save changes" : "Add student"}
                </Button>
              </div>

              {!valid && !clash && (
                <p className="border-t border-line-soft px-5 py-2.5 text-data text-ink-muted">
                  {badEmail &&
                  form.firstName.trim() !== "" &&
                  form.lastName.trim() !== "" &&
                  form.studentNumber.trim() !== ""
                    ? badShape
                      ? `The student number must be ${NUMBER_DIGITS} digits.`
                      : "Fix the personal email, or leave it empty."
                    : "First name, last name and student number are required."}
                </p>
              )}
            </section>

            {/* THE ONE ERROR THAT DESERVES A BANNER. A duplicate number is not
                a typo to correct in place — it means one of two records is
                about to be wrong, and #15 found exactly that already existing
                in the data. So it names the other student and links to them. */}
            {clash && (
              <Alert tone="danger" title="That number belongs to someone else">
                <span className="block">
                  <a
                    href={`#/students/${clash.id}`}
                    className="font-medium underline underline-offset-2"
                  >
                    {clash.name}
                  </a>{" "}
                  already has {clash.id}
                  {clash.cohort ? ` in ${clash.cohort.code} ${clash.cohort.program}${clash.cohort.track ? ` ${clash.cohort.track}` : ""}` : ""}.
                  Two students sharing a number is the one thing that cannot be
                  untangled afterwards.
                </span>
              </Alert>
            )}
          </div>
        </div>
      </div>

      {/* THE OUTCOME, NOT THE WORK. #11, #12 and #13 all became pages because
          they hold work; this dialog holds a result — two lines, read once.
          It also names the number, which is the one thing the reader typed and
          the one thing that has to be right. */}
      {/* A REVIEW, NOT A RECEIPT. The buttons say "Add student" and "Cancel",
          and those words only work before the act: you cannot cancel a student
          who exists, and offering to add one who does offers the same act
          twice. So the dialog asks, and its own primary commits.

          ── THE TICK, AND NO CORNER ✕ ─────────────────────────────────────
          The glyph is back on Dinesh's call. It reads as the SUBJECT of the
          panel rather than as an answer to its question — this is about adding
          a student, and the tick is the app's mark for that everywhere else on
          the screen.

          The ✕ is off for the opposite reason: the footer already says
          "Cancel", so a corner close would be a second way to do the same
          thing, three inches apart, and a reader would have to decide whether
          they differ. Escape and the backdrop still close it, so nothing is
          lost but the duplicate. */}
      <Dialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        showClose={false}
        icon={CheckCircleIcon}
        title={editing ? "Save these changes?" : "Add this student?"}
        subtitle={
          editing
            ? "Check the record before it is updated."
            : "A student number is typed once and lived with. Check it before the record is made."
        }
        footer={
          <>
            {/* Cancel returns to the form with everything still typed — it
                undoes the QUESTION, not the work. A dialog whose secondary
                button threw the form away would be a trap. */}
            <Button
              variant="create"
              icon={null}
              disabled={saving}
              onClick={() => setPending(null)}
            >
              Cancel
            </Button>
            <Button
              variant="action"
              icon={null}
              loading={saving}
              loadingLabel={editing ? "Saving…" : "Adding…"}
              onClick={commit}
            >
              {editing ? "Save changes" : "Add student"}
            </Button>
          </>
        }
      >
        <div className="rounded-lg border border-line bg-surface-sunk p-4">
          <StudentIdentity
            student={{ id: pending?.number ?? "", name: pending?.name ?? "" }}
            variant="lead"
            note={
              pending?.cohort
                ? [pending.cohort.program, pending.cohort.track, pending.cohort.site]
                    .filter(Boolean)
                    .join(" · ")
                : pending?.program
                  ? `${pending.program} · not yet assigned`
                  : "No program yet"
            }
          />

          <p className="mt-3 border-t border-line-soft pt-3 text-data text-ink-2">
            {pending?.cohort ? (
              <>
                Joins{" "}
                <span className="font-medium text-ink">
                  {pending.cohort.code} {pending.cohort.program}
                </span>{" "}
                at semester {pending.cohort.semester} as original intake, and
                will show under{" "}
                <span className="font-medium text-ink">Active</span>. Census{" "}
                {pending.cohort.census} → {pending.cohort.census + 1}.
              </>
            ) : (
              <>
                Not yet assigned to a cohort, so they will show under{" "}
                <span className="font-medium text-ink">Not studying</span> until
                someone places them.
              </>
            )}
          </p>

          {/* The address, when there is one — it is the other thing on this
              record typed once and relied on months later. */}
          {pending?.email && (
            <p className="mt-2 text-data text-ink-2">
              Personal email{" "}
              <span className="font-medium text-ink break-all">{pending.email}</span>
            </p>
          )}
        </div>
      </Dialog>
    </>
  );
}

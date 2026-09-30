import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import { CheckCircleIcon } from "../../components/icons";
import { COURSES } from "../students/courses";
import { usedIn } from "./courseCatalogue";

/* ============================================================================
   SCREEN #48 — ADD / EDIT COURSE
   ----------------------------------------------------------------------------
   The form behind every row of #47, and the shortest brief in the page list:

     Course Number · Course Title · Total Credit · Theory Clock/Contact hours ·
     Lab Clock/Contact hours · Course Description
     "Exactly the fields ABN requires; also handles the electives aggregate row"

   ⚠️ THOSE SIX ARE NOT OURS TO EDIT, and the description is the one somebody
   will always want to drop. Checked against `abn.md` itself on 2026-09-11
   rather than trusting the page list's summary — the Board's own words are:

     "Enter the Course Number, Course Title, Total Credit, Theory
      Clock/Contact, Lab Clock/Contact hours, AND COURSE DESCRIPTION for
      courses WITH EXCEPTION OF ELECTIVE COURSES."

   So it stays. Adding a field is a decision; removing one is a submission
   that comes back.

   🆕 AND THE SAME PARAGRAPH ANSWERS THE ELECTIVES QUESTION. ABN prescribes
   that row exactly: number `ELEC`, title `Humanities`, the credit and hours,
   description `Miscellaneous Electives`.

     ⚠️ That is NOT the same record as our `HUM ELE`. `HUM ELE` is a
     CURRICULUM placeholder — what the college teaches, given a code because
     #8's grid needs a column and their table has none. `ELEC` is a REPORT
     line — how the aggregate is filed. #39–42 must print `ELEC`, not our
     code, and that is recorded here because this is the form the page list
     says "also handles the electives aggregate row".

   Clinical hours are the one addition, and they are the client's own —
   every curriculum table in their document carries a clinical column, and for
   a nursing course it is the largest of the three (NUR 221 is 3 theory against
   12 clinical). Dropping it to match the regulator exactly would throw away
   the number that actually describes a nursing course.

   ── A DIALOG, AND IT PASSES THE TEST THIS TIME TOO ──────────────────────
   Seven fields, no impact preview, nothing else in the product changes when
   you press the button. `Dialog.jsx` says a modal earns its interruption when
   the thing inside is short and consequential, and this is the second thing
   in the app to actually meet it — the first was Change password. It takes
   the `lg` width because theory, lab and clinical are ONE measurement in
   three parts and belong on one row; stacked, three numbers would read as
   three separate decisions.

   ── THE TYPE IS NEVER ASKED FOR ─────────────────────────────────────────
   🔑 The decision worth keeping. There is no "nursing or academic?" control,
   because the answer is already in the course number — the `NUR` prefix is
   the rule, and it came from the client's own document rather than from us.
   Asking would invite a record where the prefix says one thing and the
   dropdown says another, and #8's grid would then have two sources for the
   colour of a cell.

   So the form DERIVES it, live, and says what it derived: type NUR and the
   line under the number reads "A nursing course — passes at 75%". That
   teaches the rule at the only moment anybody wants to know it, and it is
   also the moment a typo shows up: `NUP 112` announces itself as academic.

   ── WHAT THIS DOES NOT DO ───────────────────────────────────────────────
   It does not save. `CohortFormPage` set that precedent and stated it
   plainly: "no persistence layer yet — the flow, the derivation and the
   validation are the deliverable at this stage." The same is true here, and
   the commit closes the dialog rather than pretending.

   It also does not DELETE. The page list does not ask for it, and #47's
   "Used in" column is the reason: a course sitting in three semesters cannot
   be removed without deciding what happens to those semesters, which is #46's
   question, not this form's.
   ========================================================================= */

/* Three letters, a space, three DIGITS — the shape of every real course code
   in their document: NUR 112, MTH 100, BIO 201, ENG 101, PSY 210, SPH 106.

   ⚠️ DIGITS, NOT "THREE CHARACTERS". The first version allowed letters in the
   second group, which let `HUM ELE` through silently — and `HUM ELE` is the
   one code in the catalogue that SHOULD be flagged, because it is not a
   course number at all. Their tables print "Humanity Elective (Ethics
   Preferred)" with no number; we invented the code so the Tracker had a
   column. A shape loose enough to accept our own invention is a shape that
   checks nothing.

   It is still a WARNING rather than a rule. The page list is explicit that
   this form "also handles the electives aggregate row", so a code that is not
   a course number has to be allowed — the form lets it through and says what
   it noticed. */
const CODE_SHAPE = /^[A-Z]{3} \d{3}$/;

const BLANK = {
  code: "",
  name: "",
  credits: "",
  theory: "",
  lab: "",
  clinical: "",
  description: "",
};

/* Whole numbers only, and empty is not zero — an untouched hours field is
   unanswered, a typed 0 is a fact. `num` keeps the two apart for validation
   while the live total treats both as nothing. */
const num = (v) => (v.trim() === "" ? null : Number(v));
const isWhole = (v) => v !== null && Number.isInteger(v) && v >= 0;

function Hours({ id, label, value, onChange, invalid }) {
  return (
    <Field label={label} htmlFor={id}>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ""))}
        className={[
          fieldClass({ filled: value.trim() !== "", invalid, mono: true }),
          "text-center",
        ].join(" ")}
      />
    </Field>
  );
}

/* One figure on the confirm step. `derived` marks the number the form worked
   out rather than the ones it was given — the weekly total is the only one,
   and it is the number a person checks against their own document. */
function Figure({ label, value, strong = false, derived = false }) {
  return (
    <div
      className={[
        "min-w-[84px] flex-1 rounded-field px-3.5 py-3",
        derived
          ? "bg-surface ring-1 ring-action-edge ring-inset"
          : "bg-surface-sunk",
      ].join(" ")}
    >
      <p className="text-micro font-medium uppercase text-ink-muted">{label}</p>
      <p
        className={[
          "mt-1 font-mono tabular-nums",
          strong ? "text-h3 text-ink" : "text-h3 text-ink-2",
        ].join(" ")}
      >
        {value}
      </p>
      {derived && (
        <p className="mt-0.5 text-micro text-action">theory + lab + clinical</p>
      )}
    </div>
  );
}

export default function CourseFormDialog({ open, code, onClose, onSaved }) {
  const editing = Boolean(code);
  const existing = editing ? COURSES[code] : null;

  const [form, setForm] = useState(BLANK);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  /* ── THREE STEPS IN ONE PANEL — Dinesh, 2026-09-11 ──────────────────────
       form     fill it in
       confirm  read back what will be FILED, not what was typed
       done     it is in the catalogue

     The middle step is the one worth arguing for, and the argument is NOT
     "are you sure". Adding a course is not dangerous — nothing changes for
     any student until a semester requires it.

     What the form DERIVES is the reason. The type, the pass mark and the
     weekly total are three facts nobody typed, and two of them decide what
     happens to a student who fails. Somebody who mistyped `NUP` for `NUR`
     has filed an ACADEMIC course, and would not find out until the Tracker
     drew the column in the wrong weight months later.

     So the confirm step shows the DERIVED record rather than echoing the
     form. Echoing the form back is the useless kind of confirmation — it
     asks a person to re-read what they have just written. */
  const [step, setStep] = useState("form");

  const codeRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  /* Filled when the dialog OPENS, not when it closes — the same reasoning as
     the password dialog. Clearing on close runs while the panel is still
     fading, so the last frame anybody sees is the form emptying itself. */
  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setSaving(false);
    setStep("form");
    setForm(
      editing && existing
        ? {
            code,
            name: existing.name ?? "",
            credits: String(existing.credits ?? ""),
            theory: String(existing.theory ?? ""),
            lab: String(existing.lab ?? ""),
            clinical: String(existing.clinical ?? ""),
            description: existing.description ?? "",
          }
        : BLANK,
    );
  }, [open, code, editing, existing]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  /* ── UPDATE IS DISABLED UNTIL SOMETHING CHANGES — Dinesh, 2026-09-11 ────
     The rule #57 already settled, and this is the same case: a disabled
     button is honest when "nothing has changed" is the COMPLETE explanation
     and the form beside it is the evidence.

     ⚠️ It does NOT apply to Add, and the difference is worth keeping
     straight. #3 Reset Password argues the opposite for validation: "the
     button stays enabled and this announces the refusal, rather than a
     disabled button that gives no feedback when clicked". Both are right —

       disabled because UNCHANGED   the reason is visible, the form says it
       disabled because INVALID     the reason is hidden, so it must be said

     Add starts blank, so it is not unchanged, it is unfinished — and an
     unfinished form owes an error message, not a dead button. */
  const dirty =
    !editing ||
    !existing ||
    form.code.trim().toUpperCase() !== code ||
    form.name !== (existing.name ?? "") ||
    form.credits !== String(existing.credits ?? "") ||
    form.theory !== String(existing.theory ?? "") ||
    form.lab !== String(existing.lab ?? "") ||
    form.clinical !== String(existing.clinical ?? "") ||
    form.description !== (existing.description ?? "");

  const codeValue = form.code.trim().toUpperCase();
  const nursing = codeValue.startsWith("NUR");
  const oddShape = codeValue !== "" && !CODE_SHAPE.test(codeValue);

  /* Live, from the three fields — the same sum the table prints, computed the
     same way. A course whose hours are half-entered shows the running total
     rather than nothing, because the number people are checking against their
     own document is this one. */
  const weekly =
    (num(form.theory) ?? 0) + (num(form.lab) ?? 0) + (num(form.clinical) ?? 0);

  /* 🔴 WAS `editing ? null : COURSES[codeValue]`, which turned the duplicate
     check OFF for the whole edit form rather than just for this course's own
     code. Opening NUR 211 and retyping it as NUR 221 sailed through and would
     have produced two records claiming the same number.

     Comparing against the code the dialog OPENED on is the right test, and it
     covers both jobs at once: on Add `code` is null, so every existing code
     collides; on Edit only this row's own code is exempt. */
  const takenBy = codeValue !== code ? COURSES[codeValue] : null;
  const where = editing ? usedIn(code) : [];

  const errors = {
    code: !codeValue
      ? "A course needs a number."
      : takenBy
        ? `${codeValue} already exists — ${takenBy.name}.`
        : null,
    name: !form.name.trim() ? "A course needs a title." : null,
    credits: !isWhole(num(form.credits))
      ? "Credits must be a whole number."
      : null,
    theory: form.theory !== "" && !isWhole(num(form.theory)) ? "Whole hours." : null,
    lab: form.lab !== "" && !isWhole(num(form.lab)) ? "Whole hours." : null,
    clinical:
      form.clinical !== "" && !isWhole(num(form.clinical)) ? "Whole hours." : null,
  };
  const firstError = Object.values(errors).find(Boolean) ?? null;

  /* Step one: validate, then hand over to the read-back. Nothing is written
     here — the form does not commit, it proposes. */
  function handleSubmit(event) {
    event?.preventDefault();
    /* `dirty` is checked here as well as on the button, so Enter obeys the
       same rule the button shows. A keyboard path that does what a disabled
       button refuses is the bug a disabled button is meant to prevent. */
    if (saving || !dirty) return;

    setSubmitted(true);
    if (firstError) {
      if (errors.code) codeRef.current?.focus();
      return;
    }
    setStep("confirm");
  }

  /* Step two. No persistence — see the note at the top of the file. The
     delay is there so the button's own busy state is visible, rather than
     the panel changing under the cursor. */
  /* 🆕 2026-09-30, Dinesh — "popup la add panna table la add aagura maari
     panu, apo thaan team-ku puriyum". The course now goes into `COURSES`
     for this session (a reload brings back the fifteen), so the row lands on
     the table, in the tab its NUR prefix decides, with its 75% / 70% chip.

     `nursing` is WORKED OUT from the prefix here, never asked — the same
     rule the dev build must follow when it saves the record.

     A rename of a course some semester already requires is not carried
     through: the curriculum points at the old code, so the fields update
     under that code and the number stays. */
  function saveCourse() {
    const record = {
      ...(existing ?? {}),
      name: form.name.trim(),
      credits: num(form.credits) ?? 0,
      nursing,
      theory: num(form.theory) ?? 0,
      lab: num(form.lab) ?? 0,
      clinical: num(form.clinical) ?? 0,
      description: form.description.trim(),
    };
    if (editing && codeValue !== code && where.length > 0) {
      COURSES[code] = { ...record, nursing: code.startsWith("NUR") };
      return code;
    }
    if (editing && codeValue !== code) delete COURSES[code];
    COURSES[codeValue] = record;
    return codeValue;
  }

  function commit() {
    if (saving) return;
    setSaving(true);
    timerRef.current = setTimeout(() => {
      const saved = saveCourse();
      onSaved?.(saved);
      setSaving(false);
      setStep("done");
    }, 420);
  }

  /* One door out of step three: start again on a blank form without closing.
     Entering the catalogue is a GO-LIVE job — the person doing it has fifteen
     courses to type, and making them press New course fifteen times is the
     difference between a form and a chore. */
  function addAnother() {
    setForm(BLANK);
    setSubmitted(false);
    setStep("form");
  }

  const show = (key) => (submitted && errors[key] ? errors[key] : undefined);

  /* ── STEP THREE — it is in the catalogue ────────────────────────────────
     Two doors, and which one is primary depends on why you came. Adding is
     usually a run of several, so `Add another` is the one that keeps the
     panel open; editing is a single errand, so there is only `Done`. */
  if (step === "done") {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        size="lg"
        showClose={false}
        icon={CheckCircleIcon}
        title={`${codeValue} ${editing ? "updated" : "added"}`}
        subtitle={
          editing
            ? where.length === 0
              ? "Nothing is using this course yet, so nothing else changed."
              : `${where.map((w) => `${w.programme} ${w.semester}`).join(" and ")} will show the change.`
            : "It is in the catalog. Nobody is taking it yet — a semester has to require it first."
        }
        footer={
          <>
            {!editing && (
              <Button variant="create" icon={null} onClick={addAnother}>
                Add another
              </Button>
            )}
            <Button variant="action" icon={null} onClick={onClose}>
              Done
            </Button>
          </>
        }
      >
        {!editing && (
          /* The one thing a person does NOT expect: a course in the catalogue
             is not yet on anybody's timetable. Saying it here is cheaper than
             the support question that follows a silent success. */
          <p className="text-sm text-ink-muted">
            A course exists before it is taught. To put{" "}
            <span className="font-mono text-ink-2">{codeValue}</span> in front
            of students, a semester has to require it — that is the semester
            requirements editor, under the program it belongs to.
          </p>
        )}
      </Dialog>
    );
  }

  /* ── STEP TWO — the derived record, read back ───────────────────────────
     Not an echo of the form. Everything on this panel that matters is
     something the form WORKED OUT: the type from the prefix, the pass mark
     from the type, the weekly total from three fields. Those are the facts
     worth a second look, so those are the facts that are drawn large. */
  if (step === "confirm") {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        size="lg"
        showClose={false}
        title={editing ? `Save ${codeValue}?` : `Add ${codeValue}?`}
        subtitle="This is what gets filed. Three of these were worked out rather than typed."
        footer={
          <>
            <Button
              variant="create"
              icon={null}
              disabled={saving}
              onClick={() => setStep("form")}
            >
              Back
            </Button>
            <Button
              variant="action"
              icon={null}
              loading={saving}
              loadingLabel={editing ? "Updating…" : "Adding…"}
              onClick={commit}
            >
              {editing ? "Update course" : "Add course"}
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="min-w-0">
            <p className="font-mono text-h2 font-medium tracking-tight text-ink">
              {codeValue}
            </p>
            <p className="mt-1 text-body text-ink-2">{form.name.trim()}</p>
          </div>

          {/* 🔑 THE DERIVED HALF. Tinted, because it is the half nobody
              typed — and the reason this step exists at all. */}
          <div className="rounded-field bg-action-wash px-4 py-3.5 ring-1 ring-action-edge ring-inset">
            <p className="text-sm font-medium text-ink">
              {nursing ? "A nursing course" : "An academic course"}, passing at{" "}
              <span className="font-mono">{nursing ? 75 : 70}%</span>
            </p>
            <p className="mt-1 text-data text-ink-2">
              {nursing
                ? "Failing it repeats the semester. Read the number above — it came from the NUR prefix, not from a choice."
                : "Failing it does not repeat the semester, because academic courses are taken out of sequence. That came from the prefix, not from a choice."}
            </p>
          </div>

          <div className="flex flex-wrap items-stretch gap-2">
            <Figure label="Credits" value={num(form.credits) ?? 0} strong />
            <Figure label="Theory" value={num(form.theory) ?? 0} />
            <Figure label="Lab" value={num(form.lab) ?? 0} />
            <Figure label="Clinical" value={num(form.clinical) ?? 0} />
            <Figure label="Total" value={weekly} strong derived />
          </div>

          <p className="text-data text-ink-muted">
            {editing ? (
              where.length === 0 ? (
                "This course is in no semester, so nothing else changes."
              ) : (
                <>
                  <span className="text-ink-2">
                    {where.map((w) => `${w.programme} ${w.semester}`).join(", ")}
                  </span>{" "}
                  already require this course — the figures above are what
                  those cohorts will see on the Tracker.
                </>
              )
            ) : (
              "It joins the catalog only. No semester requires it until somebody says so."
            )}
          </p>

          {!form.description.trim() && (
            <p className="text-data text-ink-muted">
              No description. The Alabama Board of Nursing asks for one — none
              of the fifteen courses has one either, so this is not unusual
              here, only incomplete.
            </p>
          )}
        </div>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      showClose={false}
      title={editing ? `Edit ${code}` : "Add a course"}
      subtitle={
        editing
          ? "Every field here goes to the Alabama Board of Nursing."
          : "A semester can only require a course that exists in the catalog."
      }
      footer={
        <>
          <Button variant="create" icon={null} disabled={saving} onClick={onClose}>
            Cancel
          </Button>
          {/* Disabled until this record differs from the one that was
              opened — see the note beside `dirty`. Add is never disabled:
              a blank form is unfinished, not unchanged, and owes an error
              message rather than a dead button. */}
          <Button
            variant="action"
            icon={null}
            loading={saving}
            loadingLabel={editing ? "Updating…" : "Adding…"}
            disabled={!dirty}
            onClick={handleSubmit}
          >
            {editing ? "Update course" : "Add course"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {submitted && firstError && (
          <Alert tone="danger" title={editing ? "Not updated" : "Not added"}>
            {firstError}
          </Alert>
        )}

        {/* ── WHERE IT IS ALREADY USED ──────────────────────────────────
            On edit only, and it is the consequence statement this app makes
            everywhere else: the credits and hours below are printed on the
            Tracker for these cohorts, so changing them is not a local edit.
            A course used nowhere says so too — that is #47's orphan, seen
            from the other side. */}
        {editing && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-field bg-surface-sunk px-4 py-3 text-data text-ink-muted">
            <span>Used in</span>
            {where.length === 0 ? (
              <span className="text-ink-2">no semester yet</span>
            ) : (
              where.map((w) => (
                <span
                  key={w.key}
                  className="inline-flex items-center gap-1 rounded-[5px] bg-surface px-1.5 py-0.5 font-mono text-micro text-ink-2 ring-1 ring-line ring-inset"
                >
                  <span className="font-medium">{w.programme}</span>
                  <span className="text-ink-muted">{w.semester}</span>
                </span>
              ))
            )}
            <span>— what you change here changes what those cohorts see.</span>
          </div>
        )}

        {/* ── IDENTITY ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
          <Field
            label="Course number"
            htmlFor="course-code"
            required
            error={show("code")}
          >
            <input
              ref={codeRef}
              id="course-code"
              type="text"
              autoComplete="off"
              autoFocus={!editing}
              placeholder="NUR 112"
              value={form.code}
              onChange={(e) => set("code")(e.target.value.toUpperCase())}
              className={fieldClass({
                filled: form.code.trim() !== "",
                invalid: Boolean(show("code")),
                mono: true,
              })}
            />
          </Field>

          <Field label="Course title" htmlFor="course-name" required error={show("name")}>
            <input
              id="course-name"
              type="text"
              autoComplete="off"
              placeholder="Fundamental Concepts of Nursing"
              value={form.name}
              onChange={(e) => set("name")(e.target.value)}
              className={fieldClass({
                filled: form.name.trim() !== "",
                invalid: Boolean(show("name")),
              })}
            />
          </Field>
        </div>

        {/* 🔑 DERIVED, NOT ASKED. See the note at the top of the file. Quiet
            until there is a number to read, so an empty form is not already
            telling you something about a course that does not exist. */}
        {codeValue !== "" && (
          <div className="-mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-data">
            <span className="text-ink-muted">
              {nursing ? "A nursing course" : "An academic course"} — passes at{" "}
              <span className="font-mono text-ink-2">{nursing ? 75 : 70}%</span>.
            </span>
            <span className="text-ink-faint">
              {nursing
                ? "Failing it repeats the semester."
                : "Failing it does not repeat the semester."}
            </span>
          </div>
        )}

        {oddShape && (
          <Alert tone="info" title="Not a standard course number" live={false}>
            Their codes read like <span className="font-mono">NUR 112</span> —
            three letters, then three characters. Kept as typed, because the
            humanities elective has no course number in their tables either: it
            stands for whichever course the student takes.
          </Alert>
        )}

        {/* ── THE NUMBERS ──────────────────────────────────────────────────
            One row, because their own six curriculum tables put credits and
            the three hour columns in one row, and the weekly total at the end
            of it. This is that row, made editable. */}
        <div className="border-t border-line-soft pt-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="w-[104px]">
              <Field label="Credits" htmlFor="course-credits" required error={show("credits")}>
                <input
                  id="course-credits"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={form.credits}
                  onChange={(e) => set("credits")(e.target.value.replace(/[^\d]/g, ""))}
                  className={[
                    fieldClass({
                      filled: form.credits.trim() !== "",
                      invalid: Boolean(show("credits")),
                      mono: true,
                    }),
                    "text-center",
                  ].join(" ")}
                />
              </Field>
            </div>

            <div className="min-w-0 flex-1">
              {/* `mb-3` rather than the 6px the label above a field takes —
                  Dinesh, 2026-09-11. This is not a field label, it is the
                  heading OVER three of them, and at 6px it sat close enough
                  to "Theory" to read as part of it. */}
              <p className="mb-3 text-micro font-medium uppercase text-ink-muted">
                Contact hours per week
              </p>
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-[92px]">
                  <Hours
                    id="course-theory"
                    label="Theory"
                    value={form.theory}
                    onChange={set("theory")}
                    invalid={Boolean(show("theory"))}
                  />
                </div>
                <div className="w-[92px]">
                  <Hours
                    id="course-lab"
                    label="Lab"
                    value={form.lab}
                    onChange={set("lab")}
                    invalid={Boolean(show("lab"))}
                  />
                </div>
                <div className="w-[92px]">
                  <Hours
                    id="course-clinical"
                    label="Clinical"
                    value={form.clinical}
                    onChange={set("clinical")}
                    invalid={Boolean(show("clinical"))}
                  />
                </div>

                {/* The sum, not a field. Their tables print it; storing a
                    number that is always the sum of three others beside it is
                    how the four disagree later. */}
                <div className="flex h-11 items-center gap-2 rounded-field bg-surface-sunk px-3.5">
                  <span className="text-label text-ink-muted">Total</span>
                  <span className="font-mono text-h3 tabular-nums text-ink">
                    {weekly}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── DESCRIPTION ──────────────────────────────────────────────────
            ABN asks for it, so it is on the form. It is NOT required here,
            and that is a finding rather than a decision: not one of the
            fifteen courses transcribed from the client's document has a
            description, because their curriculum tables do not carry one.
            Making it required would open every existing course as an invalid
            record. The note says what is missing instead. */}
        <Field
          label="Course description"
          htmlFor="course-description"
          hint="The Alabama Board of Nursing asks for this on every course."
        >
          <textarea
            id="course-description"
            rows={3}
            value={form.description}
            onChange={(e) => set("description")(e.target.value)}
            placeholder="What the course covers."
            className={[
              fieldClass({ filled: form.description.trim() !== "" }),
              /* `fieldClass` fixes a 44px height for controls you fill in on
                 one line. A textarea is the one control that must grow, so
                 the height is unset here rather than a second class being
                 invented for it. */
              "h-auto min-h-[84px] resize-y py-2.5 leading-relaxed",
            ].join(" ")}
          />
        </Field>

        {/* Submits on Enter without a second visible button beside the
            footer's. */}
        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
          {editing ? "Update course" : "Add course"}
        </button>
      </form>
    </Dialog>
  );
}

import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import StudentIdentity from "../../components/cohort/StudentIdentity";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { ALL_STUDENTS } from "./demoData";
import { ALL_COHORTS } from "../cohorts/demoData";
import { termLabel, termOptions } from "../cohorts/terms";
import {
  EVENT_GROUPS,
  eventsFor,
  eventByKey,
  coursesThisSemester,
  openIncomplete,
  incompleteTerm,
  reinstatementBars,
} from "./events";
import {
  ChevronRightIcon,
  AlertIcon,
  ClockIcon,
  TermIcon,
  CohortsIcon,
  GraduatesIcon,
  CheckCircleIcon,
} from "../../components/icons";

/* ============================================================================
   #18 STATUS CHANGE — twelve events, one page

   🔥 The screen the page list marks critical, and the reason is not the number
   of events. Every one of them is IRREVERSIBLE in the client's world: their
   own practice has no undo, only a correcting event recorded afterwards. So
   this screen's job is not to collect a form. It is to make sure the right
   thing is recorded the first time.

   ── A PAGE, NOT A DRAWER ────────────────────────────────────────────────
   It was built as a drawer first — the page list says drawer, and a `Drawer`
   primitive existed at the time, built for #14. Changed 2026-09-08 on Dinesh's
   call, and the reason is the same one that turned #11, #12 and #13 into pages:

   a drawer is a place to do ONE SHORT THING beside the thing it belongs to.
   This is not short. Choosing among twelve events, reading why five of them
   are impossible, filling an event-specific form, and checking an impact
   preview that carries figures reaching ACEN — in a sheet, the choice scrolls
   away above the form, and the impact scrolls away below it.

   As a page it becomes MASTER–DETAIL: the twelve stay on the left the whole
   time, and the form fills the right. Nothing you have already decided leaves
   the screen while you work on what follows from it.

   ── THE LEFT COLUMN IS THE DESIGN ───────────────────────────────────────
   Not a list of twelve. A list of the ones that can happen to THIS student,
   with the rest greyed and each carrying its reason:

     "They have no unresolved Incomplete to resolve."
     "They are in semester 2 of 5. Graduating happens from the last one."
     "A withdrawal is already in process. Finish or cancel it first."

   Hiding them would be tidier and worse. A missing option teaches nothing; an
   explained one teaches the rule, and these rules are the client's own
   handbook.

   ── THE RIGHT COLUMN STARTS EMPTY, ON PURPOSE ───────────────────────────
   No pre-selected first event. Pre-selecting one would put a form for "Mark
   unsuccessful — nursing course" in front of somebody who came to record a
   withdrawal, and the most dangerous default on an irreversible screen is the
   one that looks already chosen.

   ── AND THE IMPACT PREVIEW IS THE POINT ─────────────────────────────────
   Two halves, because the page list asks for two and they are different
   questions: what appears on the student's timeline, and which of their
   cohort's figures move. The second is where every client answer lands — Q14
   pulling an Incomplete out of Ended, Q16 keeping a reinstated student's
   completion with their original cohort — and it is the last moment before a
   number that reaches a regulator changes.
   ========================================================================= */

const GROUP_ICON = { grade: TermIcon, leaving: AlertIcon, moving: CohortsIcon };

const EVENT_ICON = {
  "unsuccessful-nursing": AlertIcon,
  "unsuccessful-academic": AlertIcon,
  "record-incomplete": ClockIcon,
  "resolve-incomplete": CheckCircleIcon,
  "grade-appeal": TermIcon,
  "start-withdrawal": AlertIcon,
  "complete-withdrawal": AlertIcon,
  "opt-out-temporary": ClockIcon,
  "opt-out-permanent": AlertIcon,
  reinstate: CohortsIcon,
  "transfer-cohort": CohortsIcon,
  graduate: GraduatesIcon,
};

const TERM_CHOICES = termOptions().map((t) => ({
  value: termLabel(t),
  label: t.season,
  group: String(t.year),
}));

const PLACEABLE = ALL_COHORTS.filter((c) => c.status === "flight");

/* ── ONE ROW IN THE LEFT COLUMN ──────────────────────────────────────────
   A button when it can happen, a plain block when it cannot — not a disabled
   button, which invites the click that does nothing. The selected row takes
   an azure ground and a left rule, so the choice stays visible for as long as
   the form is open beside it. */
function EventRow({ event, selected, onPick }) {
  const Glyph = EVENT_ICON[event.key] ?? TermIcon;
  const token = event.status ? STATUS_TOKENS[event.status] : null;

  if (!event.enabled) {
    return (
      <li className="flex items-start gap-2.5 px-4 py-3">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-alt text-ink-faint"
        >
          <Glyph size={14} />
        </span>
        <span className="min-w-0">
          <span className="block text-sm text-ink-faint">{event.label}</span>
          <span className="mt-0.5 block text-data text-ink-muted">
            {event.reason}
          </span>
        </span>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        aria-current={selected ? "true" : undefined}
        onClick={() => onPick(event.key)}
        className={[
          "group flex w-full items-start gap-2.5 border-l-2 px-4 py-3 text-left",
          "transition-colors duration-instant ease-out-soft",
          selected
            ? "border-action bg-action-wash"
            : "border-transparent hover:bg-surface-sunk",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          data-status={event.status ?? undefined}
          className={[
            "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md",
            token ? [token.fill, token.text].join(" ") : "bg-action-wash text-action",
          ].join(" ")}
        >
          <Glyph size={14} />
        </span>

        <span className="min-w-0 flex-1">
          <span
            className={[
              "block text-sm",
              selected ? "font-semibold text-action" : "font-medium text-ink",
            ].join(" ")}
          >
            {event.label}
          </span>
          <span className="mt-0.5 block text-data text-ink-muted">
            {event.hint}
          </span>
        </span>

        <ChevronRightIcon
          size={14}
          aria-hidden="true"
          className={[
            "mt-1.5 shrink-0 transition-colors duration-instant",
            selected ? "text-action" : "text-ink-faint group-hover:text-action",
          ].join(" ")}
        />
      </button>
    </li>
  );
}

function EventField({ field, student, value, onChange }) {
  const id = `ev-${field.key}`;

  if (field.type === "course") {
    return (
      <Field
        label={field.label}
        htmlFor={id}
        required={field.required}
        hint="Only courses in the semester they are sitting in."
      >
        <Select
          id={id}
          value={value ?? ""}
          showHint
          placeholder="Choose a course…"
          onChange={onChange}
          options={coursesThisSemester(student, field)}
        />
      </Field>
    );
  }

  if (field.type === "term") {
    return (
      <Field label={field.label} htmlFor={id} required={field.required}>
        <Select
          id={id}
          value={value ?? ""}
          placeholder="Choose a term…"
          onChange={onChange}
          options={TERM_CHOICES}
        />
      </Field>
    );
  }

  if (field.type === "cohort") {
    return (
      <Field
        label={field.label}
        htmlFor={id}
        required={field.required}
        hint="Only cohorts still running."
      >
        <Select
          id={id}
          value={value ?? ""}
          showHint
          placeholder="Choose a cohort…"
          onChange={onChange}
          options={PLACEABLE.map((c) => ({
            value: c.id,
            label: `${c.code} ${c.program}`,
            hint: [c.track, c.site, c.sitting].filter(Boolean).join(" · "),
          }))}
        />
      </Field>
    );
  }

  if (field.type === "semester") {
    return (
      <Field
        label={field.label}
        htmlFor={id}
        required={field.required}
        hint="Client Q7: passing reinstatement testing completes the semesters before this one."
      >
        <Select
          id={id}
          value={value ?? ""}
          placeholder="Choose a semester…"
          onChange={onChange}
          options={Array.from({ length: 5 }, (_, i) => ({
            value: String(i + 1),
            label: `Semester ${i + 1}`,
          }))}
        />
      </Field>
    );
  }

  if (field.type === "choice") {
    return (
      <Field label={field.label} required={field.required}>
        {/* Inline, because these decide what the impact preview below says —
            a Select would hide behind a click the thing the preview reacts to. */}
        <div role="radiogroup" aria-label={field.label} className="flex flex-wrap gap-2">
          {field.options.map((o) => {
            const on = value === o.value;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange(o.value)}
                className={[
                  "min-w-0 flex-1 rounded-field border px-3.5 py-3 text-left",
                  "transition-colors duration-quick ease-out-soft",
                  on
                    ? "border-action bg-action-wash"
                    : "border-line bg-surface hover:border-line-strong",
                ].join(" ")}
              >
                <span
                  className={[
                    "block text-sm font-medium",
                    on ? "text-action" : "text-ink",
                  ].join(" ")}
                >
                  {o.label}
                </span>
                {o.hint && (
                  <span className="mt-0.5 block text-data text-ink-muted">
                    {o.hint}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Field>
    );
  }

  return (
    <Field label={field.label} htmlFor={id} required={field.required} hint={field.hint}>
      <input
        id={id}
        type="date"
        className={fieldClass({ filled: Boolean(value) })}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

/* ── THE IMPACT PREVIEW ──────────────────────────────────────────────────
   Two halves kept visually apart, because they answer different questions.
   The figures take the azure ground — they are the ones that reach a report. */
function Impact({ event, student, values }) {
  const impact = event.impact(student, values);

  return (
    <section className="overflow-hidden rounded-lg border border-action-edge">
      <p className="border-b border-action-edge bg-action-wash px-4 py-2.5 text-micro font-medium uppercase text-action">
        What this will do
      </p>

      <div className="bg-surface px-4 py-3.5">
        <p className="text-label text-ink-muted">On their timeline</p>
        <p className="mt-1 text-sm text-ink">{impact.timeline}</p>
      </div>

      <div className="border-t border-action-edge bg-action-wash px-4 py-3.5">
        <p className="text-label text-action">On their cohort&rsquo;s figures</p>
        <dl className="mt-2 flex flex-col gap-1.5">
          {impact.cohort.map(([label, change]) => (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3">
              <dt className="text-sm text-ink-2">{label}</dt>
              <dd className="font-mono text-data font-medium text-ink">{change}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ⚠️ `impact.note` IS NOT RENDERED, and that is deliberate. It reads as
          design rationale addressed to us rather than to the person recording
          the event:

            "A nursing failure gates the sequence, so #12 Advance will default
             them to repeating rather than moving on."
            "Client Q14: a student carrying an unresolved Incomplete is not
             counted in Ended until it is finished."

          Both are true and neither is the reader's problem. The FIGURES above
          already say what happens — "At term close: REPEATS the semester",
          "This term's Ended: −1 until it resolves" — and a paragraph
          explaining our own reasoning underneath is the screen justifying
          itself to somebody who did not ask.

          Same rule that removed the Q18 note from #10 and the "deferred to
          Phase 2" clause from #13: the UI states the state, and
          docs/04-client-questions tracks why. The strings stay in events.js
          because that is where a developer asks "why does this figure move?"
          — see the note at the top of that file.

          `impact.pending` USED TO BE HERE TOO and no longer exists anywhere:
          it held the one sentence we could not yet write, on Resolve
          Incomplete. Q18 came back A on 2026-09-09, so that sentence became a
          FIGURE — "Semester 2's Ended: +1", named in the rows above — which is
          the form this screen was always supposed to take. A field that exists
          only to say "we do not know yet" should leave when we do. */}
    </section>
  );
}

export default function StatusChangePage({ studentId }) {
  const student = ALL_STUDENTS.find((s) => s.id === studentId);
  const [eventKey, setEventKey] = useState(null);
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  /* Snapshotted at the moment the reader asks to record, so the summary they
     are checking cannot change under them. */
  const [pending, setPending] = useState(null);

  const events = useMemo(() => (student ? eventsFor(student) : []), [student]);
  const event = eventKey ? eventByKey(eventKey) : null;
  const back = `#/students/${studentId}`;

  if (!student) {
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

  const usable = events.filter((e) => e.enabled).length;
  const incomplete = openIncomplete(student);
  const incompleteAt = incompleteTerm(student);
  const bars = event?.key === "reinstate" ? reinstatementBars(student) : [];

  const setValue = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  /* Validity comes from the event's own declaration rather than a rule per
     event, so a thirteenth event adds no validation code. */
  const valid = Boolean(
    event &&
      values.effectiveDate &&
      (values.reason ?? "").trim() !== "" &&
      event.fields.every((f) => !f.required || values[f.key]),
  );

  /* Choosing a different event clears what was typed for the old one. Keeping
     it would carry a course chosen for a failure into a withdrawal that has no
     course — a value with no field, silently attached to the record. */
  function pick(key) {
    setEventKey(key);
    setValues({});
  }

  /* ── THE STEP THAT WAS MISSING ────────────────────────────────────────
     "Record change" used to save straight away and drop the reader back on
     the Overview tab, where nothing about the change is visible. Dinesh asked
     the right question: what would a developer be shown? Nothing — the page
     looked identical afterwards.

     So the commit is now three moves rather than one:

       1  REVIEW   a dialog stating this student, and what turns into what
       2  COMMIT   the event is handed forward through sessionStorage
       3  LAND     on the tab where the change is actually visible, which is
                   the event's own `landsOn` — Timeline for a move or an exit,
                   Course & Grade for anything about a course

     Step three is the half that makes the flow explainable. Overview shows
     neither a timeline entry nor a grade, so it could never have shown the
     result of any of the twelve. */
  function review() {
    setPending({
      event,
      values,
      rows: event.transition(student, values),
    });
  }

  function commit() {
    setSaving(true);
    window.setTimeout(() => {
      /* Handed forward the same way #12 Advance and #13 Graduate already do
         it — transient by nature, read once and cleared, and six values in a
         URL is six values somebody can bookmark. */
      try {
        sessionStorage.setItem(
          "easycohort:lastStudentEvent",
          JSON.stringify({
            studentId: student.id,
            eventKey: event.key,
            label: event.label,
            status: event.status,
            effectiveDate: values.effectiveDate,
            reason: values.reason,
            rows: event.transition(student, values),
          }),
        );
      } catch {
        /* Private browsing can refuse this. Losing the confirmation is a
           smaller loss than not navigating at all. */
      }
      setSaving(false);
      window.location.hash = `#/students/${student.id}/${event.landsOn}`;
    }, 420);
  }

  return (
    /* ── 16px, NOT the shell's 32 ──────────────────────────────────────
       `main` puts `gap-section` between its children, which is right for two
       independent things stacked on a page. The title and this card are not
       two things: the card is what the title names. So they are wrapped and
       given their own 16px, and the wrapper is what `main` spaces. */
    <div className="flex flex-col gap-4">
      <div>
        <Breadcrumbs
          items={[
            { label: "All students", href: "#/students" },
            { label: student.name, href: back },
            { label: "Record a change" },
          ]}
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">Record a change</h1>
        <p className="mt-1 text-label text-ink-muted">
          Every change is dated, explained, and kept for good. Nothing here can
          be undone &mdash; a correction afterwards is a new event.
        </p>
      </div>

      {/* ONE CARD, FULL WIDTH, SPLIT FOUR AND EIGHT. The divider is the
          column's own border rather than a gap, so the two halves read as one
          surface with a seam — a gap between two cards would make the list and
          the form look like separate screens that happen to be adjacent. */}
      <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ── LEFT: THE TWELVE ─────────────────────────────────────────── */}
          <div className="relative min-w-0 border-b border-line lg:col-span-4 lg:border-b-0 lg:border-r">
            <div className="flex flex-col lg:absolute lg:inset-0">
            <div className="shrink-0 border-b border-line-soft bg-surface-sunk px-4 py-3">
              <p className="text-h3 text-ink">What happened?</p>
              <p className="mt-0.5 text-data text-ink-muted">
                {usable === 0
                  ? student.status === "graduated"
                    ? "Nothing more can be recorded — they have graduated."
                    : "Nothing applies until they are placed in a cohort."
                  : `${usable} of ${events.length} can happen right now. The rest say why not.`}
              </p>
            </div>

            {/* ── NO INNER SCROLL ────────────────────────────────────────
                It had `max-h-[62vh] overflow-y-auto`, which put a scrollbar
                inside a column inside a page that already scrolls. Twelve rows
                is not a long list — it only looked like one because the whole
                set was boxed. Now the column is as tall as its content and the
                page scrolls once, so every event is reachable by reading down
                rather than by discovering a second scroll region.

                The three groups are separated by space instead of by a hairline
                each: at 12 rows the dividers were doing more work than the
                grouping was, and space says "these belong together" more
                quietly than a rule says "these are apart". */}
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto py-4">
              {EVENT_GROUPS.map((group) => {
                const Glyph = GROUP_ICON[group.key];
                return (
                  <section key={group.key}>
                    <h2 className="flex items-center gap-2 px-4 pb-2">
                      <Glyph size={13} aria-hidden="true" className="text-ink-muted" />
                      <span className="text-micro font-medium uppercase text-ink-muted">
                        {group.label}
                      </span>
                    </h2>
                    <ul className="flex flex-col">
                      {events
                        .filter((e) => e.group === group.key)
                        .map((e) => (
                          <EventRow
                            key={e.key}
                            event={e}
                            selected={e.key === eventKey}
                            onPick={pick}
                          />
                        ))}
                    </ul>
                  </section>
                );
              })}
            </div>
            </div>
          </div>

          {/* ── RIGHT: EMPTY, THEN THE FORM ──────────────────────────────── */}
          <div className="min-w-0 lg:col-span-8">
            {!event ? (
              /* Centred, and deliberately not a form. The most dangerous
                 default on an irreversible screen is the one that looks
                 already chosen. */
              <div className="flex min-h-[26rem] flex-col items-center justify-center px-8 py-16 text-center lg:min-h-[34rem]">
                <span
                  aria-hidden="true"
                  className="inline-flex size-14 items-center justify-center rounded-full bg-surface-alt text-ink-faint"
                >
                  <TermIcon size={26} />
                </span>
                <p className="mt-4 text-h3 text-ink">Choose what happened</p>
                <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
                  {usable === 0
                    ? "There is nothing to record for this student. The list explains why against each event."
                    : "Pick an event on the left. The form for it appears here, with what it will do to their record and their cohort's figures."}
                </p>
                <div className="mt-6">
                  <StudentIdentity
                    student={student}
                    note={
                      student.cohort
                        ? `${student.cohort.code} ${student.cohort.program}${student.cohort.track ? ` · ${student.cohort.track}` : ""}`
                        : "No cohort"
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col">
                <div className="border-b border-line-soft px-6 py-4">
                  <h2 className="text-h3 text-ink">{event.label}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{event.hint}</p>
                </div>

                <div className="flex flex-col gap-5 px-6 py-5">
                  {/* The Incomplete being resolved, named. "Resolve Incomplete"
                      with no course on screen asks the reader to remember. */}
                  {event.key === "resolve-incomplete" && incomplete && (
                    <p className="rounded-lg border border-st-incomplete-edge/40 bg-st-incomplete-fill px-4 py-3 text-sm text-st-incomplete-text">
                      Resolving the Incomplete in{" "}
                      <span className="font-mono font-medium">{incomplete}</span>
                      {student.note ? ` — ${student.note}` : ""}.
                      {incompleteAt?.closed && (
                        <>
                          {" "}
                          It belongs to{" "}
                          <span className="font-medium">
                            semester {incompleteAt.semester}
                          </span>
                          , which has already closed &mdash; recording this
                          restates that term&rsquo;s figures.
                        </>
                      )}
                    </p>
                  )}

                  {/* The handbook's reinstatement bars. They WARN rather than
                      block, and that is now the client's own answer: Q21 = B,
                      2026-09-09 — "there may be exceptions the Director decides
                      case by case". Which is Q7 seen from the other side, since
                      Q7 already put the decision with the Director of Nursing
                      Programs and the Associate Dean. */}
                  {bars.length > 0 && (
                    <div className="rounded-lg border-l-4 border-warn-500/40 bg-warn-50 px-4 py-3">
                      <p className="text-sm font-medium text-warn-600">
                        The handbook does not allow this reinstatement
                      </p>
                      <ul className="mt-1.5 flex flex-col gap-1">
                        {bars.map((b) => (
                          <li key={b} className="text-data text-warn-600">
                            {b}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 text-data text-ink-muted">
                        It is not blocked &mdash; the Director of Nursing
                        Programs and the Associate Dean decide exceptions. The
                        reason below is what records that decision.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {event.fields.map((f) => (
                      <EventField
                        key={f.key}
                        field={f}
                        student={student}
                        value={values[f.key]}
                        onChange={(v) => setValue(f.key, v)}
                      />
                    ))}

                    {/* ALWAYS REQUIRED, BOTH. A dated event with no reason is a
                        change nobody can explain in a year; an undated one
                        cannot go on a timeline at all. */}
                    <Field
                      label="Effective date"
                      htmlFor="ev-effective"
                      required
                      hint="The day it happened, not the day it is typed."
                    >
                      <input
                        id="ev-effective"
                        type="date"
                        className={fieldClass({ filled: Boolean(values.effectiveDate) })}
                        value={values.effectiveDate ?? ""}
                        onChange={(e) => setValue("effectiveDate", e.target.value)}
                      />
                    </Field>
                  </div>

                  <Field
                    label="Reason"
                    htmlFor="ev-reason"
                    required
                    hint="Why this happened. It stays on their timeline for good."
                  >
                    <textarea
                      id="ev-reason"
                      rows={3}
                      className={[
                        fieldClass({ filled: Boolean(values.reason) }),
                        "h-auto resize-y py-2.5",
                      ].join(" ")}
                      value={values.reason ?? ""}
                      onChange={(e) => setValue("reason", e.target.value)}
                    />
                  </Field>

                  <Impact event={event} student={student} values={values} />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-surface-sunk px-6 py-4">
                  <Button
                    variant="create"
                    icon={null}
                    disabled={saving}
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
                    Record change
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── THE REVIEW ───────────────────────────────────────────────────
          Before → after, in the client's own vocabulary. Not a summary of the
          form — the form is still on screen behind it — but a statement of
          what will be DIFFERENT, which is the thing the form never showed.

          Every one of these is irreversible in the client's world, so this is
          the last honest moment to stop. */}
      <Dialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        showClose={false}
        icon={CheckCircleIcon}
        title="Record this change?"
        subtitle="Nothing here can be undone. A correction afterwards is a new event on their record."
        footer={
          <>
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
              loadingLabel="Recording…"
              onClick={commit}
            >
              Record change
            </Button>
          </>
        }
      >
        <div className="overflow-hidden rounded-lg border border-line">
          <div className="border-b border-line-soft bg-surface-sunk px-4 py-3">
            <StudentIdentity
              student={student}
              note={pending?.event.label}
            />
          </div>

          <dl className="divide-y divide-line-soft">
            {(pending?.rows ?? []).map(([label, from, to]) => (
              <div key={label} className="px-4 py-2.5">
                <dt className="text-label text-ink-muted">{label}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-ink-muted line-through decoration-ink-faint">
                    {from}
                  </span>
                  <ChevronRightIcon
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 text-ink-faint"
                  />
                  <span className="text-sm font-medium text-ink">{to}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-t border-line-soft bg-surface-sunk px-4 py-2.5">
            <p className="text-label text-ink-muted">Effective</p>
            <p className="mt-0.5 font-mono text-data text-ink-2">
              {pending?.values.effectiveDate}
            </p>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

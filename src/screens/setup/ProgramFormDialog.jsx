import { useEffect, useRef, useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field, { fieldClass } from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import { CheckCircleIcon } from "../../components/icons";
import { PROGRAMME_TRACKS } from "../cohorts/terms";
import { programmeRows, programmeName } from "./programmes";

/* ============================================================================
   SCREEN #45 — ADD / EDIT PROGRAM
   ----------------------------------------------------------------------------
   The page list asks for five fields:

     Name · type · track · number of semesters · advertised length in terms

   ── IT COMES LAST IN THE MODULE, AND THAT IS THE DESIGN ─────────────────
   Built after #43, #44, #47 and #48 rather than first, because a form that
   creates a thing has to know what the thing DOES before it can say anything
   useful while you fill it in. Typing "5" into `semesters` here creates five
   EMPTY semesters that #46 then has to fill — and the only reason this form
   can say that out loud is that #44 exists to be pointed at.

   ── TWO OF THE FIVE FIELDS COLLAPSED INTO ONE ───────────────────────────
   🔑 "Number of semesters" and "advertised length in terms" are the same
   number, and asking twice is how they end up different.

   The client's own document states every programme in semesters; `terms.js`
   derives a cohort's expected graduation from that number (`semestersFor`);
   #11 builds the cohort CODE out of it; #13 decides on-time against it. One
   number, four screens. A second field called "advertised length" would give
   ACEN a figure that disagrees with the one the Tracker draws columns from.

   So the form asks once and labels it honestly: `Length`, in semesters, with
   the line underneath saying what else reads it.

   ── AND THE TRACK LIST IS NOT FREE TEXT ─────────────────────────────────
   Tracks come from `PROGRAMME_TRACKS`, which is the client's own taxonomy —
   ADN splits Traditional and Mobility, PN splits Embedded and Stand-Alone,
   Transition has none. Typed freely, "Stand Alone" and "Stand-Alone" become
   two programmes with one curriculum, which is the exact failure #43 already
   found once in the data.

   ── WHAT THIS DOES NOT DO ───────────────────────────────────────────────
   It does not save, for the reason `CohortFormPage` stated first: "no
   persistence layer yet — the flow, the derivation and the validation are the
   deliverable at this stage." It does not delete either. A programme with
   cohorts in progress cannot be removed without deciding what happens to those
   students, and that question belongs to a screen that can show them.
   ========================================================================= */

const LATENCY_MS = 420;

const TYPES = [
  { value: "RN", label: "ADN — Associate Degree Nursing" },
  { value: "PN", label: "PN — Practical Nursing" },
  { value: "Transition", label: "ADN Transition — bridge into the ADN track" },
];

const BLANK = { type: "", track: "", length: "" };

export default function ProgramFormDialog({ open, programmeId, onClose }) {
  const editing = Boolean(programmeId);
  const existing = editing
    ? programmeRows().find((r) => r.id === programmeId)
    : null;

  const [form, setForm] = useState(BLANK);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setSaving(false);
    setDone(false);
    setForm(
      editing && existing
        ? {
            type: existing.programme,
            track: existing.track ?? "",
            length: String(existing.length ?? ""),
          }
        : BLANK,
    );
  }, [open, programmeId, editing, existing]);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const tracks = PROGRAMME_TRACKS[form.type] ?? [];
  const needsTrack = tracks.length > 0;

  /* The name is DERIVED from the type and the track, exactly as #43 renders
     it — so a programme cannot be called one thing on this form and another
     on the list. The page list says "name" is a field; it is a fact. */
  const family = form.type === "PN" ? "PN" : "ADN";
  const name = form.type
    ? form.track
      ? `${family} ${form.track}`
      : `${family} ${form.type === "Transition" ? "Transition" : form.type}`
    : "";

  const length = form.length.trim() === "" ? null : Number(form.length);

  /* A pair that already exists is the same programme again — the thing #43
     found in the data and flagged. Blocking it here is cheaper than a warning
     on a list afterwards. */
  const clash =
    !editing && form.type
      ? programmeRows().find(
          (r) => r.programme === form.type && (r.track ?? "") === form.track,
        )
      : null;

  const errors = {
    type: !form.type ? "Choose which programme this is." : null,
    track:
      needsTrack && !form.track
        ? "This programme has tracks — choose one."
        : clash
          ? `${programmeName(clash)} already exists.`
          : null,
    length:
      length === null || !Number.isInteger(length) || length < 1 || length > 12
        ? "Length is a whole number of semesters, 1 to 12."
        : null,
  };
  const firstError = Object.values(errors).find(Boolean) ?? null;

  const dirty =
    !editing ||
    !existing ||
    form.type !== existing.programme ||
    form.track !== (existing.track ?? "") ||
    form.length !== String(existing.length ?? "");

  function handleSubmit(event) {
    event?.preventDefault();
    if (saving || !dirty) return;

    setSubmitted(true);
    if (firstError) return;

    setSaving(true);
    timerRef.current = setTimeout(() => {
      setSaving(false);
      setDone(true);
    }, LATENCY_MS);
  }

  const show = (key) => (submitted && errors[key] ? errors[key] : undefined);

  if (done) {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        icon={CheckCircleIcon}
        title={`${name} ${editing ? "updated" : "created"}`}
        subtitle={
          editing
            ? "The length is what every cohort on this programme is measured against."
            : `${length} empty semesters, waiting for their courses.`
        }
        showClose={false}
        footer={
          <Button variant="action" icon={null} onClick={onClose}>
            Done
          </Button>
        }
      >
        {!editing && (
          <p className="text-sm text-ink-muted">
            A programme with no courses in it teaches nobody. Open it and fill
            each semester from the course catalogue — until then it has a
            length and a name and nothing else.
          </p>
        )}
      </Dialog>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      showClose={false}
      title={editing ? `Edit ${programmeName(existing ?? {})}` : "New programme"}
      subtitle={
        editing
          ? "Changing the length changes what on-time graduation means for every cohort on it."
          : "What the college teaches, and for how long. Courses come afterwards."
      }
      footer={
        <>
          <Button variant="create" icon={null} disabled={saving} onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="action"
            icon={null}
            loading={saving}
            loadingLabel={editing ? "Updating…" : "Creating…"}
            disabled={!dirty}
            onClick={handleSubmit}
          >
            {editing ? "Update programme" : "Create programme"}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {submitted && firstError && (
          <Alert tone="danger" title={editing ? "Not updated" : "Not created"}>
            {firstError}
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Programme" htmlFor="programme-type" required error={show("type")}>
            <Select
              id="programme-type"
              value={form.type}
              placeholder="Choose one"
              options={TYPES}
              invalid={Boolean(show("type"))}
              onChange={(v) => {
                /* Changing the programme clears the track, because a track
                   belongs to exactly one programme — leaving "Embedded"
                   selected under ADN would file a cohort nobody can teach. */
                setForm((f) => ({ ...f, type: v, track: "" }));
              }}
            />
          </Field>

          <Field
            label="Track"
            htmlFor="programme-track"
            required={needsTrack}
            hint={
              form.type && !needsTrack
                ? "This programme has no tracks."
                : undefined
            }
            error={show("track")}
          >
            <Select
              id="programme-track"
              value={form.track}
              placeholder={needsTrack ? "Choose one" : "—"}
              disabled={!needsTrack}
              invalid={Boolean(show("track"))}
              options={tracks.map((t) => ({ value: t, label: t }))}
              onChange={set("track")}
            />
          </Field>
        </div>

        {/* The name, shown rather than typed. Quiet until there is something
            to show, so an empty form is not naming a programme that does not
            exist yet. */}
        {name && (
          <div className="-mt-2 text-data text-ink-muted">
            It will be listed as{" "}
            <span className="font-medium text-ink">{name}</span> — the name is
            the programme and the track, never typed separately.
          </div>
        )}

        <div className="border-t border-line-soft pt-5">
          <div className="flex flex-wrap items-start gap-5">
            <div className="w-[132px]">
              <Field
                label="Length"
                htmlFor="programme-length"
                required
                error={show("length")}
              >
                <input
                  id="programme-length"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={form.length}
                  onChange={(e) =>
                    set("length")(e.target.value.replace(/[^\d]/g, ""))
                  }
                  className={[
                    fieldClass({
                      filled: form.length.trim() !== "",
                      invalid: Boolean(show("length")),
                      mono: true,
                    }),
                    "text-center",
                  ].join(" ")}
                />
              </Field>
            </div>

            {/* 🔑 ONE NUMBER, FOUR SCREENS. The page list asks for "number of
                semesters" AND "advertised length in terms" as two fields;
                they are the same figure, and two fields is how they come to
                disagree. */}
            <p className="min-w-[220px] flex-1 pt-7 text-data text-ink-muted">
              Semesters — and this is also the{" "}
              <span className="text-ink-2">advertised length</span> ACEN
              measures on-time completion against. The same number builds a
              cohort&rsquo;s code, sets its expected graduation term, and draws
              the Tracker&rsquo;s columns.
            </p>
          </div>
        </div>

        {!editing && length ? (
          <Alert tone="info" title="Courses come next" live={false}>
            Creating this makes{" "}
            <span className="font-medium">{length} empty semesters</span>.
            Nothing is taught until each one is given its courses from the
            catalogue, and no cohort can start on it before then.
          </Alert>
        ) : null}

        {editing && existing?.inFlight > 0 && (
          <Alert tone="warn" title="Cohorts are running on this programme">
            {existing.inFlight} cohort
            {existing.inFlight === 1 ? " is" : "s are"} in progress with{" "}
            {existing.students} students. Changing the length moves what
            on-time graduation means for all of them — their expected term was
            derived from the number above.
          </Alert>
        )}

        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true">
          {editing ? "Update programme" : "Create programme"}
        </button>
      </form>
    </Dialog>
  );
}

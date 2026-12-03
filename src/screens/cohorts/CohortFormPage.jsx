import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import Field, { fieldClass } from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import { ALL_COHORTS, cohortById, COHORT_DETAIL } from "./demoData";
import {
  PROGRAMME_SEMESTERS,
  PROGRAMME_TRACKS,
  SITES,
  SITTINGS,
  codeForTerm,
  formatDate,
  parseTerm,
  semestersFor,
  suggestCensusDate,
  suggestGraduation,
  termLabel,
  termOptions,
  termsBetween,
} from "./terms";

/* ============================================================================
   CREATE / EDIT COHORT — screen #11

   ⚠️ A PAGE, NOT A MODAL. The page list says modal and it was built as one
   first; changed 2026-09-07 on Dinesh's call, and the reason is sound enough
   to record rather than just obey.

   This form has eight controls across three distinct subjects — who the cohort
   is, when it runs, and the census figure every completion rate divides by. In
   a 3xl modal that is a scrolling column with a preview strip pinned above it,
   on a screen where the reader has plenty of room and nothing behind the
   dialog worth protecting. A modal earns its interruption when the decision is
   short and consequential; #12 Advance and #13 Graduate are exactly that and
   stay modals. Defining a record is neither short nor interrupting.

   Becoming a page bought three things a modal could not:

     · the identity preview moves to a STICKY ASIDE, so it stays beside the
       fields as you scroll instead of scrolling away above them
     · the three subjects become three cards on the ground, which is how every
       other screen in this app is composed
     · a real URL — `#/cohorts/new`, `#/cohorts/0527-rn/edit` — so a
       half-finished cohort survives a refresh and can be linked to

   ── THE ACTIONS LIVE IN THE ASIDE, NOT THE PAGE HEADER ──────────────────
   Unusual, and deliberate. The aside is already the answer to "what am I
   making and what is wrong with it" — the live identity, the derived code, the
   collision warnings. Save belongs with the thing it commits, and because the
   aside is sticky the buttons are reachable from anywhere in the form. A
   top-right Save on a page that scrolls is a Save you have to scroll back up
   to reach.

   Everything else — the derived code, collision detection, the stored census
   headcount, the soft length note — is unchanged from the modal build and
   argued at the point it happens below.
   ========================================================================= */

const TERMS = termOptions();

/* Grouped by year: 27 options across nine years is unreadable flat, and the
   Select draws a heading whenever `group` changes. */
const TERM_OPTIONS = TERMS.map((t) => ({
  value: termLabel(t),
  label: t.season,
  group: String(t.year),
}));

export default function CohortFormPage({ cohortId }) {
  const cohort = cohortId ? cohortById(cohortId) : null;
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;
  const editing = !!cohortId;

  const [form, setForm] = useState(() => ({
    program: cohort?.program ?? "ADN",
    track: cohort?.track ?? "",
    site: cohort?.site ?? "",
    sitting: cohort?.sitting ?? "",
    intake: detail?.intakeTerm ?? "",
    graduation: "",
    censusDate: "",
    census: cohort?.census != null ? String(cohort.census) : "",
  }));
  const [saving, setSaving] = useState(false);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  /* Editing an id that does not exist is reachable from a stale bookmark. */
  if (editing && !cohort) {
    return (
      <div className="flex flex-col items-center rounded-lg border border-line bg-surface px-5 py-16 text-center">
        <p className="text-h3 text-ink">That cohort could not be found</p>
        <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
          Nothing matches <span className="font-mono text-ink-2">{cohortId}</span>.
        </p>
        <Button
          variant="create"
          icon={null}
          className="mt-5"
          onClick={() => (window.location.hash = "#/cohorts")}
        >
          Back to all cohorts
        </Button>
      </div>
    );
  }

  const intake = parseTerm(form.intake);
  const tracks = PROGRAMME_TRACKS[form.program] ?? [];

  const suggested = suggestGraduation(intake, form.program, form.track || null);
  /* Track-aware: Mobility runs three semesters inside a five-semester
     program, so length cannot be read from the program alone. */
  const length = semestersFor(form.program, form.track || null);
  const graduation = parseTerm(form.graduation) ?? suggested;
  const code = codeForTerm(graduation);

  const preview = {
    code: code ?? "····",
    program: form.program,
    track: form.track || null,
    site: form.site || null,
    sitting: form.sitting || null,
  };

  const collision = useMemo(() => {
    if (!code || !form.site) return null;
    const others = ALL_COHORTS.filter((c) => c.id !== cohort?.id);

    const exact = others.find(
      (c) =>
        c.code === code &&
        c.program === form.program &&
        (c.track ?? null) === (form.track || null) &&
        c.site === form.site &&
        (c.sitting ?? null) === (form.sitting || null),
    );
    if (exact) return { kind: "exact", other: exact };

    const near = others.find((c) => c.code === code && c.program === form.program);
    if (near) {
      const by = [];
      if (near.site !== form.site) by.push("site");
      if ((near.sitting ?? null) !== (form.sitting || null)) by.push("sitting");
      if ((near.track ?? null) !== (form.track || null)) by.push("track");
      return { kind: "near", other: near, by };
    }
    return null;
  }, [code, form.program, form.track, form.site, form.sitting, cohort?.id]);

  const censusChanged =
    editing && form.census !== "" && Number(form.census) !== cohort.census;

  const lengthMismatch =
    intake && graduation
      ? termsBetween(intake, graduation) + 1 !== length
      : false;

  const valid =
    !!form.program &&
    !!form.site &&
    !!intake &&
    !!graduation &&
    termsBetween(intake, graduation) >= 0 &&
    collision?.kind !== "exact";

  const back = editing ? `#/cohorts/${cohort.id}` : "#/cohorts";

  function commit() {
    setSaving(true);
    /* No persistence layer yet. The flow, the derivation and the validation
       are the deliverable at this stage; returning to where you came from is
       the honest ending. */
    window.setTimeout(() => {
      setSaving(false);
      window.location.hash = back;
    }, 420);
  }

  return (
    <>
      <div>
        <Breadcrumbs
          items={
            editing
              ? [
                  { label: "All cohorts", href: "#/cohorts" },
                  { label: `${cohort.code} ${cohort.program}`, href: back },
                  { label: "Edit" },
                ]
              : [{ label: "All cohorts", href: "#/cohorts" }, { label: "Create cohort" }]
          }
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">
          {editing ? "Edit cohort" : "Create cohort"}
        </h1>
        <p className="mt-1 text-label text-ink-muted">
          {editing
            ? "Identity, dates, and the census headcount every completion rate divides by."
            : "A cohort is identified by its expected graduation month — the code is worked out from it, never typed."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ── THE FORM ─────────────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-shell">
          <Card
            title="Identity"
            note="Four parts, because a code alone is not unique — an ADN and a PN cohort can both graduate in December."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Program" htmlFor="f-program" required>
                <Select
                  id="f-program"
                  value={form.program}
                  showHint
                  onChange={(v) =>
                    /* Track is program-specific, so one left over from the
                       previous program would be a value that does not exist
                       for the new one. */
                    setForm((f) => ({ ...f, program: v, track: "" }))
                  }
                  options={Object.keys(PROGRAMME_SEMESTERS)
                    /* Not the demo program with no courses (Betty, Q6). */
                    .filter((p) => p !== "Example")
                    .map((p) => ({
                    value: p,
                    label: p,
                    hint: `${PROGRAMME_SEMESTERS[p]} semesters`,
                  }))}
                />
              </Field>

              {/* Absent, not disabled, when the program has no tracks. A
                  greyed control is one the reader has to work out is
                  inapplicable — and Transition has none because Client Q2 says
                  Transition and Mobility are the same thing. */}
              {tracks.length > 0 ? (
                <Field
                  label="Track"
                  htmlFor="f-track"
                  hint="ACEN wants completion per track and combined."
                >
                  <Select
                    id="f-track"
                    value={form.track}
                    onChange={(v) => set("track", v)}
                    placeholder="No track"
                    options={[
                      { value: "", label: "No track" },
                      ...tracks.map((t) => ({
                        value: t,
                        label: t,
                        hint:
                          semestersFor(form.program, t) !== PROGRAMME_SEMESTERS[form.program]
                            ? `${semestersFor(form.program, t)} semesters`
                            : undefined,
                      })),
                    ]}
                  />
                </Field>
              ) : (
                <div className="hidden sm:block" aria-hidden="true" />
              )}

              <Field label="Site" htmlFor="f-site" required>
                <Select
                  id="f-site"
                  value={form.site}
                  onChange={(v) => set("site", v)}
                  placeholder="Choose a site…"
                  options={SITES.map((s) => ({ value: s, label: s }))}
                />
              </Field>

              <Field
                label="Sitting"
                htmlFor="f-sitting"
                hint="Leave blank if this program runs one sitting here."
              >
                <Select
                  id="f-sitting"
                  value={form.sitting}
                  onChange={(v) => set("sitting", v)}
                  placeholder="No separate sitting"
                  options={[
                    { value: "", label: "No separate sitting" },
                    ...SITTINGS.map((s) => ({ value: s, label: s })),
                  ]}
                />
              </Field>
            </div>
          </Card>

          <Card
            title="Dates"
            note="The expected graduation term is what produces the cohort code."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Intake term" htmlFor="f-intake" required>
                <Select
                  id="f-intake"
                  value={form.intake}
                  placeholder="Choose a term…"
                  options={TERM_OPTIONS}
                  onChange={(v) => {
                    const t = parseTerm(v);
                    /* Census falls a few days into the first term, so typing
                       it separately is re-entering something already known.
                       Prefill only — never overwrites an edited value. */
                    setForm((f) => ({
                      ...f,
                      intake: v,
                      censusDate: f.censusDate || suggestCensusDate(t),
                    }));
                  }}
                />
              </Field>

              <Field
                label="Expected graduation term"
                htmlFor="f-graduation"
                required
                hint={
                  suggested
                    ? `${form.track || form.program} runs ${length} semesters, reaching ${termLabel(suggested)}.`
                    : "Choose an intake term for a suggestion."
                }
              >
                <Select
                  id="f-graduation"
                  value={form.graduation || (suggested ? termLabel(suggested) : "")}
                  placeholder="Choose a term…"
                  options={TERM_OPTIONS}
                  onChange={(v) => set("graduation", v)}
                />
              </Field>
            </div>

            {/* A SOFT NOTE, never an error. Q12: length depends on the
                individual student, and a cohort held back a term is ordinary —
                a hard rule here would reject real cohorts. */}
            {lengthMismatch && intake && graduation && (
              <p className="mt-4 rounded-md bg-surface-alt px-3.5 py-2.5 text-sm text-ink-2">
                That is {termsBetween(intake, graduation) + 1} terms from{" "}
                {termLabel(intake)}, and {form.track || form.program} normally
                runs {length}. Fine if this cohort is held back, running short,
                or being entered retrospectively — just worth checking.
              </p>
            )}
          </Card>

          <Card
            title="Census"
            note="Every completion rate this cohort ever reports divides by the headcount on its census date."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Census date"
                htmlFor="f-census-date"
                hint="A few days after the first day of classes."
              >
                <input
                  id="f-census-date"
                  type="date"
                  className={fieldClass({ filled: !!form.censusDate })}
                  value={form.censusDate}
                  onChange={(e) => set("censusDate", e.target.value)}
                />
              </Field>

              {/* 🆕 2026-12-04, client test (1227 PN) — NOT TYPED ON CREATE.
                  Adding a student as Original intake already adds 1 to the
                  census (CohortDetailPage). A number typed here AND the
                  students added after it counted everyone twice: type 30,
                  add 30, census reads 60. So a new cohort starts at 0 and
                  counts up; Edit cohort keeps the field for corrections. */}
              {editing ? (
                <Field
                  label="Census headcount"
                  htmlFor="f-census"
                  hint="Stored, not counted from the roster — a cohort that began before go-live has more original members than rows."
                >
                  <input
                    id="f-census"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="Not yet counted"
                    className={fieldClass({ filled: form.census !== "", mono: true })}
                    value={form.census}
                    onChange={(e) => set("census", e.target.value)}
                  />
                </Field>
              ) : (
                <Field
                  label="Census headcount"
                  hint="Counted for you. Each student added as Original intake adds 1."
                >
                  <p className="flex h-11 items-center rounded-field border border-line bg-surface-alt px-3 font-mono text-sm text-ink-muted">
                    0
                  </p>
                </Field>
              )}
            </div>

            {/* Only once the number has actually CHANGED, and it says what the
                change does rather than that changing is risky. Same discipline
                as #14's census caution. */}
            {censusChanged && (
              <div className="mt-4">
                <Alert
                  tone="warn"
                  title={`This changes the denominator from ${cohort.census} to ${form.census}`}
                >
                  {cohort.status === "graduated" ? (
                    <>
                      This cohort has already reported{" "}
                      <span className="font-mono">{cohort.completion}%</span> (
                      <span className="font-mono">
                        {cohort.graduates}/{cohort.census}
                      </span>
                      ). Saving restates it as{" "}
                      <span className="font-mono">
                        {cohort.graduates}/{form.census} ={" "}
                        {Math.round((cohort.graduates / Number(form.census)) * 100)}%
                      </span>
                      . If a figure has already gone to ACEN, this will not
                      match it.
                    </>
                  ) : (
                    <>
                      Every completion rate this cohort reports will divide by{" "}
                      <span className="font-mono">{form.census}</span> instead.
                      Correct if the count was wrong or students are still being
                      loaded in; otherwise leave it alone.
                    </>
                  )}
                </Alert>
              </div>
            )}

            {!editing && form.censusDate && (
              <p className="mt-4 text-data text-ink-muted">
                Census will be recorded as {formatDate(form.censusDate)}.
              </p>
            )}
          </Card>
        </div>

        {/* ── THE STICKY ASIDE ─────────────────────────────────────────────
            What you are making, what is wrong with it, and the commit. Sticky
            from xl up; below that it stacks under the form, where a sticky
            element in a single column would just cover the fields. */}
        <div className="min-w-0">
          <div className="flex flex-col gap-shell xl:sticky xl:top-shell">
            <section className="rounded-lg border border-line bg-surface">
              <p className="border-b border-line-soft px-5 py-3 text-micro uppercase text-ink-muted">
                {editing ? "Identity" : "This cohort will be"}
              </p>

              <div className="px-5 py-4">
                <CohortIdentity cohort={preview} size="lead" />

                <p className="mt-3 border-t border-line-soft pt-3 text-data text-ink-muted">
                  {graduation ? (
                    <>
                      The code <span className="font-mono text-ink-2">{code}</span>{" "}
                      is {termLabel(graduation)} graduation —{" "}
                      {{ Spring: "May", Summer: "August", Fall: "December" }[
                        graduation.season
                      ]}{" "}
                      {graduation.year}. Worked out from the term, never typed.
                    </>
                  ) : (
                    <>
                      Choose an expected graduation term and the code appears
                      here.
                    </>
                  )}
                </p>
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
                  loading={saving}
                  loadingLabel="Saving…"
                  onClick={commit}
                >
                  {editing ? "Save changes" : "Create cohort"}
                </Button>
              </div>

              {!valid && collision?.kind !== "exact" && (
                <p className="border-t border-line-soft px-5 py-2.5 text-data text-ink-muted">
                  Program, site and both terms are needed.
                </p>
              )}
            </section>

            {collision?.kind === "exact" && (
              <Alert
                tone="danger"
                title="A cohort with this exact identity already exists"
              >
                Nothing would tell these two apart — not on the list, not in the
                Tracker, not in a report. Change the site, the sitting, the
                track or the graduation term. Cohorts are never deleted, because
                they hold regulatory history, so this cannot be cleaned up
                later.
              </Alert>
            )}

            {collision?.kind === "near" && (
              <Alert tone="info" title={`${code} is already in use`}>
                <CohortIdentity cohort={collision.other} inline /> also
                graduates then. These two are told apart{" "}
                <strong className="font-medium">
                  only by {collision.by.join(" and ")}
                </strong>
                , so that field can never be dropped from a list or a report
                without making them ambiguous.
              </Alert>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function Card({ title, note, children }) {
  return (
    <section className="min-w-0 rounded-lg border border-line bg-surface">
      <header className="border-b border-line-soft px-5 py-3.5">
        <h2 className="text-h3 text-ink">{title}</h2>
        {note && (
          <p className="mt-1 text-sm text-ink-muted">{note}</p>
        )}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

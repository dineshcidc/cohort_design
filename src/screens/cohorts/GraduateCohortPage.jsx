import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { fieldClass } from "../../components/ui/Field";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import MembershipMarker from "../../components/cohort/MembershipMarker";
import { ChevronDownIcon } from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { cohortById, COHORT_DETAIL, rosterFor } from "./demoData";
import { formatDate } from "./terms";

/* ============================================================================
   GRADUATE COHORT — screen #13

   🔴 THE ONE PLACE ON-TIME VERSUS LATE CAN EVER BE CAPTURED.

   The roadmap is explicit about why this screen carries a red flag rather than
   a normal one: screens #19–24 (Graduates & Outcomes) were deferred to Phase
   2, so this is the ONLY place the distinction is recorded — and it cannot be
   reconstructed afterwards without knowing the program's advertised length
   at the time the student started. ACEN requires the distinction. Miss it here
   and it is gone.

   ⚠️ A PAGE, NOT A MODAL — AND I WAS WRONG ABOUT THIS.
   When #12 became a page I argued #13 could stay a modal because it was
   "short: a list of completions and an on-time flag". Then the data said
   otherwise: 1226 RN graduates 28 students, each needing a completion date and
   an on-time decision, with two more who cannot complete and one who is not
   graduating at all. That is not shorter than #12 — and the number it produces
   matters more. So it is a page, on the same reasoning: the working list on the
   left, and a sticky aside holding the counts, the completion rate and the
   commit.

   `Modal.jsx` was deleted in the same pass. #11, #12 and #13 are all pages and
   every Flow 9 form is a drawer, so it had no consumer left — and an unused
   component built ahead of a screen is the exact mistake Day 2 removed a whole
   component kit for. It comes back when something genuinely short needs it.

   ── ON-TIME IS PER STUDENT, AND THE DATA ALREADY KNOWS WHY ──────────────
   It cannot be read off the cohort, and the reason is structural rather than
   fussy. ACEN asks whether the STUDENT completed within the advertised length
   of their program — measured from when THEY started:

     ORIGINAL INTAKE     started with this cohort, finishing in this cohort's
                         expected graduation term → ON TIME
     REINSTATED JOINER   started with an EARLIER cohort and is finishing now,
                         so has taken longer than the advertised length → LATE

   That second line is the whole reason the flag is per student. It is also why
   Client Q12 matters here: Transition runs two OR three semesters depending on
   the individual route, so even the advertised length is not a cohort-level
   fact. Both defaults are overridable, because a real record can always differ
   from a rule.

   ── AND IT IS A SEPARATE QUESTION FROM THE COMPLETION RATE ──────────────
   Easy to conflate, expensive to get wrong. A reinstated joiner who graduates
   is:

     · LATE            (on-time flag — about the student)
     · EXCLUDED        (completion rate — about this cohort's denominator)

   Two different exclusions for two different reasons. The rate counts only
   graduates from the ORIGINAL intake, because that is what the client's own
   workbook does — `Semester 3 - PN A p.m. (0824)` shows fourteen graduating and
   states the rate as 11/12. So this screen shows both, separately, and says
   which is which.

   ── WHO CANNOT COMPLETE, AND WHY ACADEMIC FAILURE BEHAVES DIFFERENTLY HERE ─
   #12 advances a student who failed a required ACADEMIC course, because
   academic courses do not gate the nursing sequence and the client takes them
   out of order. #13 does NOT graduate that student — a required course that is
   unmet is unmet, whatever order it was taken in.

   Same fact, opposite consequence at the two boundaries, and that is correct
   rather than inconsistent: advancing asks "can they carry on?", graduating
   asks "is everything finished?".

     failed a nursing course     → cannot complete
     failed a required academic  → cannot complete
     unresolved Incomplete       → cannot complete YET — the `I` has a ~30-day
                                   deadline and may land after the ceremony
     withdrawing / exited        → not graduating at all

   The Incomplete group keeps a control, because that deadline may have been
   met this morning and the roster is only as fresh as the last person to
   touch it. Default is not graduating; including someone is a deliberate act.

   ── ONE DATE FOR THE COHORT, OVERRIDABLE PER STUDENT ────────────────────
   The page list says "actual completion dates", plural, and per-student dates
   have to be possible. But the client graduates three times a year — May,
   August and December — and a cohort walks on one day. Asking for 28 identical
   dates would be a form nobody finishes. So: one cohort date, prefilled from
   the expected graduation term, with a per-student override where a student
   genuinely finished their requirements on another day.
   ========================================================================= */

const BLOCKED = {
  nursing: "Unsuccessful in a nursing course",
  academic: "Required academic course not met",
  incomplete: "Incomplete not yet resolved",
};

const NOT_GRADUATING = {
  withdrawing: "Withdrawal in process",
  withdrew: "Withdrew",
  optedtemp: "Opted out — temporarily",
  optedperm: "Opted out — permanently",
};

/* Prefilled from the cohort's own code and milestone date, so the ceremony
   date is right without being typed. `1226` is December 2026 and `when` is
   "Dec 12", which is the day. */
/* "Unsuccessful · NUR 221" → "NUR 221". The roster note leads with the
   status word, which the badge beside it already shows. */
function courseNote(note) {
  if (!note) return null;
  return note.replace(/^Unsuccessful\s*·\s*/, "") || null;
}

function defaultCompletionDate(cohort) {
  const month = cohort.code.slice(0, 2);
  const year = `20${cohort.code.slice(2)}`;
  const day = (cohort.when ?? "").split(" ")[1];
  if (!day) return "";
  return `${year}-${month}-${String(day).padStart(2, "0")}`;
}

function StatusChip({ status }) {
  const token = STATUS_TOKENS[status];
  if (!token) return null;
  return (
    <span
      data-status={status}
      className={[
        "inline-flex w-fit shrink-0 items-center rounded-sm border-l-2 py-0.5 pl-1.5 pr-1.5 text-label",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

function Toggle({ value, options, onChange, ariaLabel }) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex h-8 shrink-0 items-center gap-0.5 rounded-field bg-surface-alt p-0.5"
    >
      {options.map((o) => {
        const on = value === o.key;
        return (
          <button
            key={o.key}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.key)}
            className={[
              "h-7 whitespace-nowrap rounded-[5px] px-2.5 text-data",
              "transition-colors duration-quick ease-out-soft",
              on
                ? "border border-line bg-surface font-medium text-ink shadow-field"
                : "border border-transparent text-ink-muted hover:text-ink",
            ].join(" ")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Group({ title, count, tone, note, children, collapsible = false }) {
  const [open, setOpen] = useState(!collapsible);
  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
      <header
        className={[
          "flex items-center gap-3 border-b px-5 py-3.5",
          tone === "attention"
            ? "border-warn-500/25 bg-warn-50"
            : "border-line-soft bg-surface-sunk",
        ].join(" ")}
      >
        <div className="min-w-0 flex-1">
          <p
            className={[
              "text-h3",
              tone === "attention" ? "text-warn-600" : "text-ink",
            ].join(" ")}
          >
            {title}
            <span className="ml-2 font-mono text-body font-normal text-ink-muted">
              {count}
            </span>
          </p>
          {note && (
            <p className="mt-1 text-sm text-ink-muted">{note}</p>
          )}
        </div>
        {collapsible && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={[
              "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-label",
              "text-action transition-colors duration-quick ease-out-soft",
              "hover:bg-action-wash",
            ].join(" ")}
          >
            {open ? "Hide" : "Review"}
            <ChevronDownIcon size={13} className={open ? "rotate-180" : ""} />
          </button>
        )}
      </header>
      {open && children}
    </section>
  );
}

export default function GraduateCohortPage({ cohortId }) {
  const cohort = cohortById(cohortId);
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;
  const roster = useMemo(
    () => (cohort && detail ? rosterFor(cohort) : []),
    [cohort, detail],
  );

  const [date, setDate] = useState(() =>
    cohort ? defaultCompletionDate(cohort) : "",
  );
  /* Only CHANGED values are stored, so the defaults live in one place — the
     rules below — rather than being copied into state and drifting from them. */
  const [timing, setTiming] = useState({});
  const [include, setInclude] = useState({});
  const [dates, setDates] = useState({});
  const [saving, setSaving] = useState(false);

  const groups = useMemo(() => {
    const out = { late: [], onTime: [], blocked: [], gone: [] };
    for (const s of roster) {
      if (NOT_GRADUATING[s.status]) {
        out.gone.push({ ...s, reason: NOT_GRADUATING[s.status] });
      } else if (BLOCKED[s.status]) {
        out.blocked.push({ ...s, reason: BLOCKED[s.status] });
      } else if (s.membership === "reinstated") {
        out.late.push(s);
      } else {
        out.onTime.push(s);
      }
    }
    return out;
  }, [roster]);

  if (!cohort || !detail) return <NotFound cohortId={cohortId} />;

  const back = `#/cohorts/${cohort.id}`;

  /* Default: an original member finishing in the cohort's expected term is on
     time; a reinstated joiner started with an earlier cohort and is therefore
     beyond the advertised length. */
  const timingOf = (s) =>
    timing[s.id] ?? (s.membership === "reinstated" ? "late" : "ontime");
  const includedOf = (s) => include[s.id] ?? false;

  const graduating = [
    ...groups.onTime,
    ...groups.late,
    ...groups.blocked.filter(includedOf),
  ];

  const counts = useMemo(() => {
    let onTime = 0;
    let late = 0;
    let originals = 0;
    let originalsOnTime = 0;
    let originalsLate = 0;
    for (const s of graduating) {
      if (timingOf(s) === "late") late += 1;
      else onTime += 1;
      if (s.membership !== "reinstated") {
        originals += 1;
        if (timingOf(s) === "late") originalsLate += 1;
        else originalsOnTime += 1;
      }
    }
    return {
      total: graduating.length,
      onTime,
      late,
      originals,
      originalsOnTime,
      originalsLate,
      reinstated: graduating.length - originals,
      notGraduating:
        groups.gone.length + groups.blocked.filter((s) => !includedOf(s)).length,
    };
  }, [graduating, timing, include, groups]);

  /* 🔴 THE NUMBER ACEN JUDGES. Graduates from the ORIGINAL intake who
     finished ON TIME, divided by the census headcount. Reinstated joiners are
     excluded from the numerator — they count toward the cohort they originally
     started in.

     🔴 ON TIME TOO — fixed 2026-09-29. This divided `originals` alone, so
     flagging an original student Late changed nothing: the rate still counted
     them. ACEN's completion is "within the advertised program length (i.e.,
     on-time)", and `cohort.graduates` — what every report reads afterwards —
     is on-time original intake (acenFigures.js). The Late toggle has to move
     this number, or the flag it records is decoration. */
  const completion =
    cohort.census > 0
      ? Math.round((counts.originalsOnTime / cohort.census) * 100)
      : null;

  const valid = !!date && counts.total > 0;

  function commit() {
    setSaving(true);
    window.setTimeout(() => {
      try {
        sessionStorage.setItem(
          "easycohort:lastTransition",
          JSON.stringify({
            kind: "graduate",
            cohortId: cohort.id,
            date,
            total: counts.total,
            onTime: counts.onTime,
            late: counts.late,
            originals: counts.originalsOnTime,
            census: cohort.census,
            completion,
          }),
        );
      } catch {
        /* Private browsing can refuse this. Losing the confirmation message is
           survivable; failing the commit over it is not. */
      }
      setSaving(false);
      window.location.hash = back;
    }, 520);
  }

  return (
    <>
      <div>
        <Breadcrumbs
          items={[
            { label: "All cohorts", href: "#/cohorts" },
            { label: `${cohort.code} ${cohort.program}`, href: back },
            { label: "Graduate" },
          ]}
        />
        <h1 className="mt-3 text-h1 font-bold text-ink">Graduate cohort</h1>
        <div className="mt-1.5">
          <CohortIdentity cohort={cohort} inline />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ── THE WORKING LIST ─────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-shell">
          <section className="min-w-0 rounded-lg border border-line bg-surface p-5">
            <label htmlFor="completion-date" className="block text-label text-ink-2">
              Completion date
            </label>
            <div className="mt-1.5 max-w-xs">
              <input
                id="completion-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={fieldClass({ filled: !!date })}
              />
            </div>
            <p className="mt-1.5 text-data text-ink-muted">
              Applies to everyone below. A student who finished on a different
              day can be given their own date in their row.
            </p>
          </section>

          {/* FINISHING LATE FIRST. It is the smaller group and the one ACEN
              cares about, and putting it above the 26 on-time rows means the
              flag that cannot be reconstructed later is the first thing read. */}
          {groups.late.length > 0 && (
            <Group
              title="Finishing beyond the advertised length"
              count={groups.late.length}
              tone="attention"
              note="Reinstated joiners started with an earlier cohort, so finishing now puts them past their program's advertised length. Check each one."
            >
              <ul className="divide-y divide-line-soft">
                {groups.late.map((s) => (
                  <StudentRow
                    key={s.id}
                    student={s}
                    date={dates[s.id] ?? date}
                    onDate={(v) => setDates((d) => ({ ...d, [s.id]: v }))}
                    timing={timingOf(s)}
                    onTiming={(v) => setTiming((t) => ({ ...t, [s.id]: v }))}
                  />
                ))}
              </ul>
            </Group>
          )}

          {groups.blocked.length > 0 && (
            <Group
              title="Cannot complete"
              count={groups.blocked.length}
              tone="attention"
              note="A requirement is unmet, so these students do not graduate with the cohort. An Incomplete resolved since can be opted back in."
            >
              <ul className="divide-y divide-line-soft">
                {groups.blocked.map((s) => {
                  const inc = includedOf(s);
                  return (
                    <li
                      key={s.id}
                      className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-2.5"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-sm font-medium text-ink">
                            {s.name}
                          </span>
                          <span className="font-mono text-data text-ink-muted">
                            {s.id}
                          </span>
                        </span>
                        {/* The badge on the right says WHAT; this line keeps only
                            what it cannot — the course, and an Incomplete's due
                            date, which is what decides whether to opt them in.
                            "Incomplete not yet resolved" / "Unsuccessful in a
                            nursing course" repeated the badge — removed
                            2026-09-29, Dinesh. */}
                        {courseNote(s.note) && (
                          <span className="mt-0.5 block text-data text-ink-muted">
                            {courseNote(s.note)}
                          </span>
                        )}
                      </span>

                      <StatusChip status={s.status} />

                      <Toggle
                        ariaLabel={`Whether ${s.name} graduates`}
                        value={inc ? "yes" : "no"}
                        onChange={(v) =>
                          setInclude((i) => ({ ...i, [s.id]: v === "yes" }))
                        }
                        options={[
                          { key: "no", label: "Not graduating" },
                          { key: "yes", label: "Graduating" },
                        ]}
                      />
                    </li>
                  );
                })}
              </ul>
            </Group>
          )}

          {groups.gone.length > 0 && (
            <Group
              title="Not graduating"
              count={groups.gone.length}
              note="Already decided elsewhere. Nothing to choose here."
            >
              <ul className="divide-y divide-line-soft">
                {groups.gone.map((s) => (
                  <li
                    key={s.id}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-2.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-sm font-medium text-ink">
                          {s.name}
                        </span>
                        <span className="font-mono text-data text-ink-muted">
                          {s.id}
                        </span>
                      </span>
                    </span>
                    {/* The chip IS the reason here — every NOT_GRADUATING
                        reason is the status label word for word, so printing
                        both read "Withdrawal in process  Withdrawal in
                        process". Removed 2026-09-29. */}
                    <StatusChip status={s.status} />
                  </li>
                ))}
              </ul>
            </Group>
          )}

          {/* Collapsed: 26 original members completing in the cohort's own
              expected term need nothing changed, and scrolling past them to
              reach the two that do is the thing this grouping prevents. */}
          <Group
            title="Finishing on time"
            count={groups.onTime.length}
            collapsible
            note="Original intake, finishing in the cohort's expected term. Expand to override a date or a flag."
          >
            <ul className="divide-y divide-line-soft">
              {groups.onTime.map((s) => (
                <StudentRow
                  key={s.id}
                  student={s}
                  date={dates[s.id] ?? date}
                  onDate={(v) => setDates((d) => ({ ...d, [s.id]: v }))}
                  timing={timingOf(s)}
                  onTiming={(v) => setTiming((t) => ({ ...t, [s.id]: v }))}
                />
              ))}
            </ul>
          </Group>
        </div>

        {/* ── THE STICKY ASIDE ─────────────────────────────────────────── */}
        <div className="min-w-0">
          <div className="flex flex-col gap-shell xl:sticky xl:top-shell">
            {/* 🔴 THE COMPLETION RATE, and it is the visual anchor of the page
                because it is the single most consequential figure this product
                produces. Everything else on this screen exists to make this
                fraction defensible. */}
            <section className="overflow-hidden rounded-lg border border-action-edge bg-action-wash">
              <p className="border-b border-action-edge px-5 py-3 text-micro uppercase text-action">
                Completion rate
              </p>

              <div className="px-5 py-4">
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className="font-mono text-display font-bold text-ink">
                    {completion ?? "—"}
                    {completion != null && (
                      <span className="text-h2 text-ink-muted">%</span>
                    )}
                  </span>
                  <span className="font-mono text-body text-ink-2">
                    {counts.originalsOnTime} of {cohort.census}
                  </span>
                </p>

                <p className="mt-2.5 text-data text-ink-2">
                  Graduates from the original intake who finished on time,
                  divided by the census-date headcount.
                </p>

                {counts.originalsLate > 0 && (
                  <p className="mt-2.5 border-t border-action-edge pt-2.5 text-data text-ink-muted">
                    {counts.originalsLate} original{" "}
                    {counts.originalsLate === 1 ? "student is" : "students are"}{" "}
                    marked late, so not counted — ACEN counts on-time completion
                    only.
                  </p>
                )}

                {counts.reinstated > 0 && (
                  /* THE EXCLUSION, STATED WHERE THE FRACTION IS READ. Without
                     this line the numerator looks wrong to anyone counting the
                     rows above — and this is exactly the arithmetic the
                     client's own workbook does. */
                  <p className="mt-2.5 border-t border-action-edge pt-2.5 text-data text-ink-muted">
                    {counts.total} students graduate, but {counts.reinstated}{" "}
                    joined by reinstatement and {counts.reinstated === 1 ? "is" : "are"}{" "}
                    excluded from this fraction —{" "}
                    {counts.reinstated === 1 ? "it counts" : "they count"} toward
                    the cohort they originally started in.
                  </p>
                )}
              </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-line bg-surface">
              <p className="border-b border-line-soft px-5 py-3 text-micro uppercase text-ink-muted">
                This graduation
              </p>

              <dl className="divide-y divide-line-soft">
                {[
                  { label: "Graduating", value: counts.total, strong: true },
                  { label: "On time", value: counts.onTime },
                  { label: "Beyond advertised length", value: counts.late },
                  { label: "Not graduating", value: counts.notGraduating },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between gap-3 px-5 py-2.5"
                  >
                    <dt
                      className={[
                        "min-w-0 text-sm",
                        s.strong ? "font-medium text-ink" : "text-ink-2",
                      ].join(" ")}
                    >
                      {s.label}
                    </dt>
                    <dd
                      className={[
                        "shrink-0 font-mono",
                        s.strong
                          ? "text-h3 font-medium text-ink"
                          : "text-body text-ink-2",
                      ].join(" ")}
                    >
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-line bg-surface-sunk px-5 py-3.5">
                {/* RIGHT-ALIGNED, AND THE PRIMARY IS LAST. Both halves matter:
                    dragging the pair right without reordering leaves CANCEL in
                    the rightmost slot, which is the position a reader treats as
                    the end of the sentence — the thing you do. Aligned right,
                    the order has to invert or the emphasis lands on the way
                    out. */}
                <div className="flex flex-wrap items-center justify-end gap-2">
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
                    loadingLabel="Graduating…"
                    onClick={commit}
                  >
                    Graduate {counts.total} students
                  </Button>
                </div>

                <p className="mt-2.5 text-data text-ink-muted">
                  {date ? (
                    <>Recorded as {formatDate(date)}. </>
                  ) : (
                    <>Choose a completion date. </>
                  )}
                  This closes the cohort. It stays on the list permanently,
                  because its census headcount remains the denominator for every
                  report after it.
                </p>
              </div>
            </section>

            {/* The one thing that cannot be fixed later, said once, next to the
                button that commits it. Not a banner at the top of the page —
                #14's census box proved those get dismissed as furniture. */}
            {/* The warning is real and stays. Its ORIGINAL wording opened with
                "Graduates & Outcomes was deferred to Phase 2", which is our
                roadmap, not the reader's problem — a director has no idea what
                Phase 2 is, and naming it explains our plan rather than their
                risk. What they need is the consequence: this is the only
                moment the distinction can be captured. Same rule as the
                licensure card — the UI states the state, not the tracking. */}
            <Alert tone="warn" title="On time versus late is recorded only here">
              Once this cohort is graduated the distinction cannot be worked out
              again, because it depends on each program&rsquo;s advertised
              length when the student started. ACEN asks for it.
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}

/* One row shape for both timing groups, so an on-time student and a late one
   cannot end up with different controls or a different date affordance. */
function StudentRow({ student, date, onDate, timing, onTiming }) {
  const [editingDate, setEditingDate] = useState(false);

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-2.5">
      {/* No reason line under the name — the Reinstated · Sem N tag on the
          right already says it (removed 2026-09-29, Dinesh). */}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-sm font-medium text-ink">{student.name}</span>
          <span className="font-mono text-data text-ink-muted">{student.id}</span>
        </span>
      </span>

      {student.membership === "reinstated" && (
        <MembershipMarker
          membership="reinstated"
          entrySemester={student.entrySemester}
        />
      )}

      {/* The date is TEXT until someone needs to change it. Twenty-eight date
          inputs holding the same value is a wall of identical controls that
          says "fill these in" about something already filled in. */}
      {editingDate ? (
        <input
          type="date"
          value={date}
          autoFocus
          onBlur={() => setEditingDate(false)}
          onChange={(e) => onDate(e.target.value)}
          className="h-8 shrink-0 rounded-field border border-action bg-surface px-2 font-mono text-data text-ink shadow-focus-ring focus:outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditingDate(true)}
          className={[
            "shrink-0 rounded-md px-1.5 py-0.5 font-mono text-data text-ink-muted",
            "transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          {formatDate(date) ?? "set date"}
        </button>
      )}

      <Toggle
        ariaLabel={`Completion timing for ${student.name}`}
        value={timing}
        onChange={onTiming}
        options={[
          { key: "ontime", label: "On time" },
          { key: "late", label: "Late" },
        ]}
      />
    </li>
  );
}

function NotFound({ cohortId }) {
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

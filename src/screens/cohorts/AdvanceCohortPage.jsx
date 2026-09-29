import { useMemo, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import { currentSemester } from "../tracker/trackerData";
import Select from "../../components/ui/Select";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import MembershipMarker from "../../components/cohort/MembershipMarker";
import { ChevronDownIcon } from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { cohortById, COHORT_DETAIL, rosterFor } from "./demoData";
import { addTerms, parseTerm, termLabel, termOptions } from "./terms";
import { ruleFor, splitAtBoundary, closeTerm } from "./termBoundary";

/* ============================================================================
   ADVANCE COHORT TO NEXT SEMESTER — screen #12

   🔥 THE SCREEN THIS MODULE EXISTS FOR. The client's current practice, from
   their own workbook:

     they RENAME the worksheet each term.  "1226 Sem 3" becomes "1226 Sem 4"

   Renaming the container stores the cohort's position in the container's NAME,
   so the previous term is overwritten rather than archived and a student's row
   in the old sheet has no link to their row in the new one. That is the exact
   mechanism by which their history is lost. This screen is the cure: position
   becomes DATA, and advancing becomes a transition that APPENDS history
   instead of a rename that destroys it.

   ⚠️ A PAGE, NOT A MODAL. The page list says modal and it was built as one
   first; changed 2026-09-07 on Dinesh's call, and the reason is stronger here
   than it was for #11.

   A modal earns its interruption when the decision is SHORT. This one is not:
   a 36-student cohort produces four groups, a per-student control on every
   contested row, an effective term, and an impact preview carrying the
   fraction that goes into a regulatory submission. In a modal all of that
   scrolls inside a box while the live counts and the impact — the two things
   you are working against — scroll away with it.

   As a page it gets what #11 got: the working list on the left, and a STICKY
   ASIDE holding the counts, the impact and the commit. So the four numbers
   re-add in front of you as you change dispositions, and "Semester 4 closes
   34/36 = 94%" stays on screen while you decide the rows that produce it.

   #13 Graduate went the same way, and this note used to claim it would stay a
   modal because it was "short: a list of completions and an on-time flag".
   That was wrong: 1226 RN graduates 28 students, each needing a completion date
   and an on-time decision. Corrected when #13 was built.

   ── DEFAULT IS "EVERYONE ADVANCES". ONLY EXCEPTIONS ARE TOUCHED. ────────
   The client's own instinct, stated in their colour key and honoured
   everywhere else in this design: active students stay plain, only exceptions
   are marked. Applied to a form, a cohort of 36 should need three decisions,
   not thirty-six — and nobody should scroll past 31 rows that need nothing to
   reach the three that do. Hence the four groups, in this order:

     1  NEEDS A DECISION   failed a nursing course, or carrying an unresolved
                           Incomplete. Expanded, one control each.
     2  NOT ADVANCING      already exited, or a withdrawal mid-flight.
                           REPORTED, never chosen — see below.
     3  ADVANCING          everyone else. Collapsed, expandable to override.

     + JOINING            reinstated students coming in at this boundary,
                           opt-in. Shown between 2 and 3.

   🔴 JOINING KEEPS NAMES, LOSES ITS BADGE — 2026-09-29, Dinesh. Each row
   carried a testing badge ("Eligibility pending", "Testing through Sem 1–2")
   that nothing in the product records, so the badge went. The card stays:
   Betty sees who is coming back, from which cohort and into which semester,
   and ticks the ones who are. ⚠️ Where a planned reinstatement is stored is
   still an open item for the PM — today it is demo data.

   ── THE DISPOSITIONS ARE ADVANCE OR REPEAT. NOTHING ELSE. ───────────────
   The page list asks this screen to show "who advances, who repeats, who has
   EXITED, and who joins as a reinstatement" — and the tense of the third one
   is the design. Exiting is past tense: it already happened, through Flow 9.
   So it is reported here, never chosen.

   That boundary matters. Offering "Exit" as a disposition would let someone
   withdraw a student from inside this screen with no effective date, no reason
   and no impact preview — the four things every Flow 9 drawer exists to
   capture. A withdrawal invented as a side effect of a term boundary is a
   withdrawal nobody can audit.

   Withdrawal-in-process is the interesting case and is also not a choice: you
   cannot advance someone whose withdrawal is half-finished. It is listed under
   NOT ADVANCING with the reason, and the answer is to finish or cancel that
   withdrawal first (SC7), not to guess here.

   ── DEFAULTS COME FROM THE CLIENT'S OWN LOGIC ───────────────────────────
     Unsuccessful, NURSING course    → REPEATS. Their docs: a nursing failure
                                       "breaks the cohort sequence; prompts the
                                       repeat-or-exit decision".
     Unsuccessful, ACADEMIC course   → ADVANCES. Tracked separately "because
                                       the consequence differs" — an academic
                                       course does not gate the nursing
                                       sequence, and they are taken out of order.
     Unresolved Incomplete           → ADVANCES, flagged. The `I` carries a
                                       ~30-day deadline and may resolve after
                                       the term boundary.
     Active                          → ADVANCES.

   All overridable. Defaults, not rules.

   ── IT CLOSES A TERM, WHICH IS WHERE THE PROGRESSION RATE IS BORN ───────
   Advancing does not only move the cohort forward — it CLOSES the term behind
   it, and that is the moment Started / Ended / progression % for that semester
   is recorded. Those three figures are the client's Program Data workbook, and
   #10's Progress-by-semester tab reports them. So the impact preview shows the
   fraction that will be written, not just the semester change: it is the one
   number on this screen that ends up in a regulatory submission, and this is
   the last moment a person can check it.
   ========================================================================= */

const TERM_OPTIONS = termOptions().map((t) => ({
  value: termLabel(t),
  label: t.season,
  group: String(t.year),
}));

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

/* Two options, inline, 32px. A Select would hide behind a click what a glance
   already shows — and these rows are read down a column, so the chosen value
   has to be visible without opening anything. */
function Disposition({ value, onChange, nextSemester }) {
  const OPTIONS = [
    { key: "advance", label: `Sem ${nextSemester}` },
    { key: "repeat", label: "Repeats" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Disposition"
      className="inline-flex h-8 shrink-0 items-center gap-0.5 rounded-field bg-surface-alt p-0.5"
    >
      {OPTIONS.map((o) => {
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

function Row({ student, children }) {
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-2.5">
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-sm font-medium text-ink">{student.name}</span>
          <span className="font-mono text-data text-ink-muted">{student.id}</span>
        </span>
        {student.note && (
          <span className="mt-0.5 block font-mono text-data text-ink-muted">
            {student.note}
          </span>
        )}
      </span>
      {children}
    </li>
  );
}

function Group({ title, count, tone, children, collapsible = false, note }) {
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

export default function AdvanceCohortPage({ cohortId }) {
  const cohort = cohortById(cohortId);
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;
  const roster = useMemo(
    () => (cohort && detail ? rosterFor(cohort) : []),
    [cohort, detail],
  );

  /* Clamped at the program's own length. A cohort in its FINAL semester
     graduates rather than advancing, and `CohortDetailHeader` hides the
     Advance action for exactly that reason — but the route is still typeable,
     and unclamped this page offered "Advance to Semester 6" of a five-semester
     program. A semester that does not exist is not a state to render. */
  const nextSemester = Math.min(
    (cohort?.semester ?? 0) + 1,
    cohort?.of ?? Infinity,
  );
  const atFinalSemester = (cohort?.semester ?? 0) >= (cohort?.of ?? Infinity);

  /* 🔴 THE NUMBER ON THE BUTTON — Betty's point 7, answered 2026-09-15.
     `nextSemester` is the next POSITION IN THE RUN, which is what the advance
     actually moves, and it is what this page's arithmetic needs. It is not
     what the button should SAY: Betty read "Advance to Sem 3" on a Transition
     cohort whose next term is semester FOUR, because NUR 209 sits outside the
     numbering.

     `null` would mean advancing INTO the bridge, which cannot happen — the
     bridge is a cohort's first term — so the fallback is only ever reached if
     a program is reshaped to start with one. */
  const nextShown =
    currentSemester({ ...cohort, semester: nextSemester }) ?? nextSemester;

  /* 🔴 AND EVERY OTHER NUMBER ON THE PAGE — 2026-09-28. The button said
     "Semester 4" while the page under it said "Semester 1 ran…", "To
     Semester 2" and "Sem 1 → Sem 2" — positions, on the one kind of cohort
     whose positions are not its semesters. Betty's design review Q1 put
     0527 Mobility/Transition on NUR 209, the bridge, which made it the case
     on screen. The arithmetic still counts positions; what is SAID is the
     college's numbering, and the bridge is called the bridge. */
  const nowShown = currentSemester(cohort);
  const nowName = nowShown == null ? "The bridge" : `Semester ${nowShown}`;
  const nowShort = nowShown == null ? "Bridge" : `Sem ${nowShown}`;

  /* The term this takes effect in, derived from the cohort's own intake plus
     its current position — right without being typed, and editable because a
     cohort advanced late is a real thing. */
  const currentTerm = useMemo(() => {
    const intake = parseTerm(detail?.intakeTerm);
    return intake ? addTerms(intake, cohort.semester - 1) : null;
  }, [detail, cohort]);

  const [effective, setEffective] = useState(() =>
    currentTerm ? termLabel(addTerms(currentTerm, 1)) : "",
  );

  /* Only CHANGED dispositions are stored. Holding all 36 would put the
     defaults in two places — the rules table and a state object — and the two
     would drift the first time a rule changed. */
  const [overrides, setOverrides] = useState({});
  const [joining, setJoining] = useState(() =>
    Object.fromEntries((detail?.planned ?? []).map((p) => [p.name, true])),
  );
  const [saving, setSaving] = useState(false);

  const groups = useMemo(() => splitAtBoundary(roster), [roster]);

  const dispositionOf = (s) => overrides[s.id] ?? ruleFor(s.status).disposition;

  /* The same function #10's Progress tab calls to project this term, given
     this screen's per-student overrides. Two screens, one definition of what a
     term boundary does — see termBoundary.js. */
  const term = useMemo(
    () => closeTerm(roster, dispositionOf),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roster, overrides],
  );
  const counts = {
    advance: term.advance,
    repeat: term.repeat,
    held: term.held,
    notAdvancing: term.notAdvancing,
    joins: Object.values(joining).filter(Boolean).length,
  };

  if (!cohort || !detail) return <NotFound cohortId={cohortId} />;

  const back = `#/cohorts/${cohort.id}`;

  /* THE FIGURES THIS COMMIT WRITES INTO HISTORY.

     Three numbers that used to be one, separated on 2026-09-08 after client
     Q14 came back B. Collapsing them was the defect: "still in the cohort" and
     "counted in Ended" are not the same population.

       started   everyone in the cohort when the term began
       stillIn   everyone still in it at term end — advancing plus repeating.
                 The exited and mid-withdrawal students are the difference.
                 This is ROSTER CONTINUITY: it decides who is here next term.
       ended     of those, the ones the college will COUNT this term. An
                 unresolved Incomplete is excluded until it is finished (Q14),
                 so ended <= stillIn, and the gap is `counts.held`.

     "Ended" is therefore PROVISIONAL whenever anything is held. It is the
     figure that reaches ACEN, so the screen states the number being written
     now AND the ceiling it rises to if every outstanding `I` resolves —
     rather than a single number that quietly moves later.

     ✅ WHAT HAPPENS WHEN ONE RESOLVES IS SETTLED. Client Q18 came back A on
     2026-09-09: the student goes BACK into this term's Ended, not forward into
     the next term's Started. So the ceiling this screen prints is not a
     hypothetical — it is the figure this same term will be restated to.

     Nothing on THIS screen changes, which was the reason it could be built
     before the answer: it records the term as it stands at the boundary either
     way. What the answer changed is #10, which now has to draw a closed row
     that is still owed a correction, and one that has had it. See
     COHORTS.md §13.2 and termBoundary.js `restateTerm`. */
  const { started, stillIn, ended, progression, progressionIfResolved } = term;
  const heldCount = term.held.length;

  function commit() {
    setSaving(true);
    window.setTimeout(() => {
      /* Handed to the detail page through sessionStorage rather than a query
         string. It is transient by nature — read once and cleared — and the
         alternative would be six numbers encoded into a URL that a person
         might then bookmark. */
      try {
        sessionStorage.setItem(
          "easycohort:lastTransition",
          JSON.stringify({
            kind: "advance",
            cohortId: cohort.id,
            nextSemester,
            effective,
            advanced: counts.advance,
            repeating: counts.repeat,
            joined: counts.joins,
            started,
            ended,
            progression,
            /* Written alongside the figure, not instead of it. A reader six
               months from now has to be able to tell a settled 83% from a
               provisional one, and the count of held Incompletes is the only
               thing that distinguishes them. */
            heldIncomplete: heldCount,
            endedIfResolved: stillIn,
            progressionIfResolved,
          }),
        );
      } catch {
        /* Private browsing can refuse this. Losing the confirmation message is
           survivable; failing the whole commit over it is not. */
      }
      setSaving(false);
      window.location.hash = back;
    }, 520);
  }

  const SUMMARY = [
    { label: `To Semester ${nextShown}`, value: counts.advance, strong: true },
    { label: `Repeating ${nowShown == null ? "the bridge" : nowName}`, value: counts.repeat },
    { label: "Not advancing", value: counts.notAdvancing },
    ...((detail?.planned ?? []).length > 0
      ? [{ label: "Joining", value: counts.joins }]
      : []),
  ];

  return (
    <>
      <div>
        <Breadcrumbs
          items={[
            { label: "All cohorts", href: "#/cohorts" },
            { label: `${cohort.code} ${cohort.program}`, href: back },
            { label: `Advance to Semester ${nextShown}` },
          ]}
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">
          Advance to Semester {nextShown}
        </h1>
        <div className="mt-1.5">
          <CohortIdentity cohort={cohort} inline />
        </div>

        {/* Only reachable by typing the URL — the header hides this action on a
            final-semester cohort. Said plainly rather than silently rendering a
            page whose every figure would be meaningless. */}
        {atFinalSemester && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-warn-50 px-2.5 py-1.5 text-data text-warn-600">
            This cohort is already in its last semester. Finishing it is done on
            Graduate, not here.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ── THE WORKING LIST ─────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-col gap-shell">
          <section className="min-w-0 rounded-lg border border-line bg-surface p-5">
            <label
              htmlFor="effective-term"
              className="block text-label text-ink-2"
            >
              Effective term
            </label>
            <div className="mt-1.5 max-w-xs">
              <Select
                id="effective-term"
                value={effective}
                onChange={setEffective}
                options={TERM_OPTIONS}
                placeholder="Choose a term…"
              />
            </div>
            <p className="mt-1.5 text-data text-ink-muted">
              {currentTerm ? (
                <>{nowName} ran in {termLabel(currentTerm)}.</>
              ) : (
                <>The term this takes effect in.</>
              )}
            </p>
          </section>

          {groups.decide.length > 0 && (
            <Group
              title="Needs a decision"
              count={groups.decide.length}
              tone="attention"
              note="Defaults follow the college's own rules — a failed nursing course repeats the semester, a failed academic one does not. An unresolved Incomplete still moves on, but stays out of Ended until it is finished. Change any of them."
            >
              <ul className="divide-y divide-line-soft">
                {groups.decide.map((s) => (
                  <Row key={s.id} student={s}>
                    <StatusChip status={s.status} />
                    <Disposition
                      value={dispositionOf(s)}
                      nextSemester={nextShown}
                      onChange={(v) => setOverrides((o) => ({ ...o, [s.id]: v }))}
                    />
                  </Row>
                ))}
              </ul>
            </Group>
          )}

          {(groups.blocked.length > 0 || groups.gone.length > 0) && (
            <Group
              title="Not advancing"
              count={groups.blocked.length + groups.gone.length}
              note="Already decided elsewhere, so there is nothing to choose here. A withdrawal in process has to be finished or cancelled first."
            >
              <ul className="divide-y divide-line-soft">
                {[...groups.blocked, ...groups.gone].map((s) => (
                  <Row key={s.id} student={s}>
                    <StatusChip status={s.status} />
                    {/* Only where it adds something. For every other exit the
                        reason is the chip's own word, so "Withdrew  Withdrew"
                        printed twice — removed 2026-09-29. */}
                    {s.status === "withdrawing" && (
                      <span className="shrink-0 text-data text-ink-muted">
                        Finish or cancel it first
                      </span>
                    )}
                  </Row>
                ))}
              </ul>
            </Group>
          )}

          {(detail.planned ?? []).length > 0 && (
            <Group
              title="Joining as reinstatement"
              count={(detail.planned ?? []).length}
              note="Excluded from this cohort's completion rate — they count toward the cohort they originally started in. Untick anyone who is not joining."
            >
              <ul className="divide-y divide-line-soft">
                {detail.planned.map((p) => (
                  <li
                    key={p.name}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-2.5"
                  >
                    <input
                      type="checkbox"
                      id={`join-${p.name}`}
                      checked={!!joining[p.name]}
                      onChange={() =>
                        setJoining((j) => ({ ...j, [p.name]: !j[p.name] }))
                      }
                      className="size-4 shrink-0 rounded-sm border border-line-strong accent-azure-600"
                    />
                    <label
                      htmlFor={`join-${p.name}`}
                      className="min-w-0 flex-1 cursor-pointer"
                    >
                      <span className="block text-sm font-medium text-ink">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block text-data text-ink-muted">
                        from {p.from} · entering Semester {p.entrySemester}
                      </span>
                    </label>

                    <MembershipMarker
                      membership="reinstated"
                      entrySemester={p.entrySemester}
                    />
                  </li>
                ))}
              </ul>
            </Group>
          )}

          {/* Collapsed, and that is the point: 31 rows needing nothing should
              not be scrolled past to reach the three that do. Still
              reviewable — a default nobody can inspect is a default nobody can
              trust. */}
          <Group
            title={`Advancing to Semester ${nextShown}`}
            count={
              groups.advancing.filter((s) => dispositionOf(s) === "advance").length
            }
            collapsible
            note="No exceptions on any of these. Expand to override."
          >
            <ul className="divide-y divide-line-soft">
              {groups.advancing.map((s) => (
                <Row key={s.id} student={s}>
                  {s.membership === "reinstated" && (
                    <MembershipMarker
                      membership="reinstated"
                      entrySemester={s.entrySemester}
                    />
                  )}
                  <Disposition
                    value={dispositionOf(s)}
                    nextSemester={nextShown}
                    onChange={(v) => setOverrides((o) => ({ ...o, [s.id]: v }))}
                  />
                </Row>
              ))}
            </ul>
          </Group>
        </div>

        {/* ── THE STICKY ASIDE ─────────────────────────────────────────────
            The counts, the impact and the commit. This is what the page buys
            over a modal: all three stay in front of you while you work through
            the groups, so the four numbers re-add as you change a disposition
            and the fraction being written never scrolls away. */}
        <div className="min-w-0">
          <div className="flex flex-col gap-shell xl:sticky xl:top-shell">
            <section className="overflow-hidden rounded-lg border border-line bg-surface">
              <p className="border-b border-line-soft px-5 py-3 text-micro uppercase text-ink-muted">
                This transition
              </p>

              <dl className="divide-y divide-line-soft">
                {SUMMARY.map((s) => (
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
                    disabled={!effective || counts.advance === 0}
                    loading={saving}
                    loadingLabel="Advancing…"
                    onClick={commit}
                  >
                    {/* The number that MOVES, same as "To Semester N" above it.
                        It read `ended` until 2026-09-29, which counts repeaters
                        and leaves out a held Incomplete — so 0527 said "Advance
                        33" beside "To Semester 5: 32". */}
                    Advance {counts.advance} students
                  </Button>
                </div>

                {/* Stated at the point of commit, not in a banner at the top.
                    The client's world has no undo for this: a correction
                    afterwards is a NEW event, never a reversal. */}
                <p className="mt-2.5 text-data text-ink-muted">
                  This cannot be undone. A correction afterwards is recorded as
                  a new event.
                </p>
              </div>
            </section>

            {/* WHAT THIS WRITES. The semester change is the obvious half; the
                fraction is the half that ends up in a regulatory submission,
                and closing a term is what creates it. */}
            <section className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
              <p className="text-micro uppercase text-action">
                What this will write
              </p>

              <dl className="mt-3 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <dt className="text-sm text-ink-2">Cohort position</dt>
                  <dd className="font-mono text-sm">
                    <span className="text-ink-muted">{nowShort}</span>
                    <span className="mx-1.5 text-ink-faint">&rarr;</span>
                    <span className="font-medium text-ink">
                      Sem {nextShown}
                    </span>
                  </dd>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <dt className="text-sm text-ink-2">Roster next term</dt>
                  <dd className="font-mono text-sm">
                    <span className="text-ink-muted">{roster.length}</span>
                    <span className="mx-1.5 text-ink-faint">&rarr;</span>
                    <span className="font-medium text-ink">
                      {stillIn + counts.joins}
                    </span>
                  </dd>
                </div>

                <div className="border-t border-action-edge pt-2.5">
                  <dt className="text-sm font-medium text-ink">
                    {nowName} closes
                  </dt>
                  <dd className="mt-1 font-mono text-sm text-ink">
                    started <span className="font-medium">{started}</span> ·
                    ended <span className="font-medium">{ended}</span> ·{" "}
                    <span className="text-h3 font-medium">{progression}%</span>
                  </dd>

                  {/* THE PROVISIONAL CASE. Shown only when something is
                      actually held, because a permanent "this might change"
                      caption is one nobody reads. The ceiling is spelled out
                      as its own arithmetic rather than a range like "83–92%":
                      a range hides which end is the figure being written
                      today, and that is the one going into the submission. */}
                  {heldCount > 0 && (
                    <dd className="mt-2 rounded-md border border-warn-500/25 bg-warn-50 px-3 py-2">
                      <p className="text-label text-warn-600">
                        Provisional — {heldCount} not counted yet
                      </p>
                      <p className="mt-1 text-data text-ink-2">
                        {heldCount === 1
                          ? "One student carries an unresolved Incomplete, so they are"
                          : `${heldCount} students carry an unresolved Incomplete, so they are`}{" "}
                        left out of Ended until it is finished. They still move
                        to Semester {nextShown}, and this term is restated
                        when the work is done &mdash; whichever way it goes.
                      </p>
                      <p className="mt-1.5 font-mono text-data text-ink-2">
                        all resolve &rarr; ended{" "}
                        <span className="font-medium">{stillIn}</span> ·{" "}
                        <span className="font-medium">
                          {progressionIfResolved}%
                        </span>
                      </p>
                    </dd>
                  )}

                  <dd className="mt-1.5 text-data text-ink-muted">
                    Recorded permanently. This is the term progression rate —
                    not the program completion rate, which is measured
                    against the census intake of{" "}
                    <span className="font-mono">{cohort.census}</span> and only
                    settles at graduation.
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </div>
    </>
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

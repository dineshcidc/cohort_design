import { STATUS_TOKENS } from "../../dashboard/demoData";
import { COHORT_DETAIL } from "../../cohorts/demoData";
import { parseTerm, addTerms, termLabel, formatDate } from "../../cohorts/terms";
/* 🔴 2026-09-16. This panel numbered a cohort's terms 1..n, which stopped
   being the same thing as its semester numbers when Betty's bridge answer
   moved Transition to four and five. `semesterAt` is the one rule that
   converts a term position into the number the college prints. */
import { semesterAt } from "../../tracker/trackerData";
import {
  TrendIcon,
  UserIcon,
  CohortsIcon,
  AlertIcon,
  TermIcon,
} from "../../../components/icons";

/* ============================================================================
   STUDENT PROFILE — OVERVIEW

   The header carries the summary across all three tabs, so this one does not
   repeat it. Its job is the layer underneath, and the layer underneath a
   student is a POSITION IN A SEQUENCE.

   ── WHY THIS OPENS WITH A JOURNEY AND NOT A FIELD LIST ──────────────────
   The obvious build is a grid of labelled values: programme, track, site,
   cohort, semester, status. That is a database row with a stylesheet, and it
   answers the question a form asks rather than the one a director asks.
   Opening a student, they want to know:

       where are they · did they start here · when do they finish

   Only the first is a field. The other two are RELATIONSHIPS — to a sequence
   of terms, and to a cohort they may not have started in. So the tab leads
   with the sequence drawn out, and the fields come after.

   ── REDESIGNED 2026-09-08 ───────────────────────────────────────────────
   The first pass was a wireframe and Dinesh said so. The content was right;
   the presentation gave every panel identical weight, an identical grey title
   bar and identical padding, so the hero looked like a footnote and nothing on
   the page led. Three changes, all taken from #7's stat cards — the screen the
   client called "pristine":

     1  NO GREY TITLE BARS. A tinted icon badge sits inline with the heading.
        That badge is the single device in this system that makes a panel read
        as designed rather than as a frame, and the first pass used it nowhere.
     2  THE HERO IS ACTUALLY BIGGER. Nodes went 14px → 24px and carry their own
        number, the row got twice the vertical room, and the connector now
        FILLS to show progress rather than sitting grey behind even dots.
     3  WEIGHT IS NO LONGER UNIFORM. The journey is the one panel with a tinted
        ground; the detail cards are quieter, so the eye lands somewhere first.

   ── THE ENTRY MARKER IS THE POINT OF THE WHOLE SCREEN ───────────────────
   For a reinstated student the track shows semesters they were never in with
   this cohort, and marks the one they joined at. That single mark answers
   Betty's own complaint:

     "Students who reinstate are typically lost in the count because no one
      really goes back to see where they started."

   Nobody goes back because nothing on any page ever says.

   ── WHAT THE TRACK IS NOT ALLOWED TO SAY ────────────────────────────────
   `SemesterTrack` carries this warning and it applies double at this size:

     ⚠️ THE TRACK MUST NEVER READ AS A TIMELINE THAT GREYS OUT AHEAD OF THE
     STUDENT.

   Semesters not yet reached are outlined and named as terms the cohort has not
   got to — not work that is closed. Academic courses are genuinely taken out
   of order, and #8 depends on that being true.
   ========================================================================= */

const GONE = ["withdrew", "optedtemp", "optedperm"];
const EXCEPTIONS = ["nursing", "academic", "incomplete", "withdrawing"];

/* Short enough for a node caption. The full wording is on the header's status
   chip; this only says WHICH KIND of leaving, because that is what decides
   whether the student can come back. */
const EXIT_LABEL = {
  withdrew: "Withdrew",
  optedtemp: "Opted out",
  optedperm: "Opted out",
};

/* ── ONE SEMESTER, FIVE POSSIBLE MEANINGS ────────────────────────────────
   `done` · `current` · `ahead` not yet reached · `before` ran without a
   reinstated student · `left` the term they went in, which is NOT done. */
/* A term position, in the words a reader sees — "semester 4", or "the bridge"
   where that term carries no number. Module level rather than inside
   `Journey`, because the detail rows below say the same thing about the same
   student and two spellings of one fact on one tab is how they drift. */
const semesterName = (cohort, position) => {
  const n = semesterAt(cohort, position);
  return n === null ? "the bridge" : `semester ${n}`;
};

function Node({ state, semester, shown, term, entry, exitLabel }) {
  /* `null` is the bridge — a term the college teaches that carries no number.
     The dot holds a dash rather than a digit, which is this product's mark for
     "there is no number here" (#43 draws an untaught programme the same way),
     and the chip under it says which term it is in words. */
  const bridge = shown === null;
  const dot = {
    done: "bg-action text-surface",
    current: "bg-action text-surface ring-4 ring-action-wash",
    ahead: "border-2 border-dashed border-line-strong bg-surface text-ink-faint",
    before: "border-2 border-dashed border-line bg-surface text-ink-faint",
    left: "border-2 border-st-withdrew-edge bg-st-withdrew-fill text-st-withdrew-text",
  }[state];

  return (
    <li className="flex min-w-0 flex-1 flex-col items-center gap-3 px-1">
      {/* 24px and numbered. At 14px with the number underneath, five dots in a
          row read as a progress bar someone forgot to label; carrying the
          number inside makes each node a place rather than a tick. */}
      <span
        aria-hidden="true"
        className={[
          "z-10 inline-flex size-6 shrink-0 items-center justify-center rounded-full",
          "font-mono text-label font-medium",
          dot,
        ].join(" ")}
      >
        {bridge ? "–" : shown}
      </span>

      <span className="flex flex-col items-center gap-1 text-center">
        <span
          className={[
            "text-data",
            state === "current"
              ? "font-medium text-ink"
              : state === "before" || state === "ahead"
                ? "text-ink-faint"
                : "text-ink-2",
          ].join(" ")}
        >
          {term ?? (bridge ? "Bridge" : `Sem ${shown}`)}
        </span>

        {/* ── THE BRIDGE, NAMED ──────────────────────────────────────────
            Only where a term label is already carrying the line, because
            otherwise the label above says "Bridge" and this would say it
            twice. Neutral, not one of the status tints: this is what the
            term IS, not something happening to the student in it. The word
            is the tracker's own — `TrackerGrid` banners read
            "Prereq │ Bridge │ Sem 4". */}
        {bridge && term && (
          <span className="rounded-sm bg-surface-sunk px-1.5 py-0.5 text-micro font-medium uppercase text-ink-muted">
            Bridge
          </span>
        )}

        {entry && (
          <span className="rounded-sm bg-st-reinstated-fill px-1.5 py-0.5 text-micro font-medium uppercase text-st-reinstated-text">
            Joined
          </span>
        )}
        {state === "current" && (
          <span className="rounded-sm bg-action px-1.5 py-0.5 text-micro font-medium uppercase text-surface">
            Now
          </span>
        )}
        {state === "left" && exitLabel && (
          <span className="rounded-sm bg-st-withdrew-fill px-1.5 py-0.5 text-micro font-medium uppercase text-st-withdrew-text">
            {exitLabel}
          </span>
        )}
      </span>
    </li>
  );
}

function Journey({ student, cohort, detail }) {
  const graduated = student.status === "graduated";
  const gone = GONE.includes(student.status);
  const intake = parseTerm(detail?.intakeTerm);

  const reached = graduated ? cohort.of : cohort.semester;
  const entryAt = student.membership === "reinstated" ? student.entrySemester : 1;

  /* ── TERM POSITION vs SEMESTER NUMBER — keep the two apart ─────────────
     🔑 Everything that DECIDES something below — which node is filled, where
     the connector starts and stops, how many terms ran without a reinstated
     student — is a position in this cohort's run, and stays one. Only what is
     PRINTED converts to the number the college uses. Mixing the two is how a
     Transition student ends up with a filled node under the wrong heading.

     `SemesterTrack` drew the same line on 2026-09-15: the pips count the run,
     the words name the semester. */
  const shownAt = (position) => semesterAt(cohort, position);
  const nameAt = (position) => semesterName(cohort, position);
  /* True where this cohort's numbering does not start at one — Transition
     today, and any programme given a `FIRST_SEMESTER` tomorrow. Derived by
     asking, rather than by naming the programme, so nothing here has to be
     touched when the second one arrives. */
  const renumbered = shownAt(cohort.of) !== cohort.of;

  const nodes = Array.from({ length: cohort.of }, (_, i) => {
    const semester = i + 1;
    let state;
    if (semester < entryAt) state = "before";
    else if (graduated) state = "done";
    else if (semester < reached) state = "done";
    /* ⚠️ A STUDENT WHO LEFT DID NOT COMPLETE THE TERM THEY LEFT IN. Marking it
       `done` draws a filled node for a semester nobody finished, and filled
       nodes are what a reader counts as credit earned. */
    else if (semester === reached) state = gone ? "left" : "current";
    else state = "ahead";
    return {
      semester,
      shown: shownAt(semester),
      state,
      entry: semester === entryAt && entryAt > 1,
      exitLabel: EXIT_LABEL[student.status] ?? null,
      term: intake ? termLabel(addTerms(intake, i)) : null,
    };
  });

  /* Where the filled connector starts and stops, measured to the CENTRE of a
     node rather than to a gap — a line ending between two nodes reads as
     "part-way through the next term", a claim this screen has no data for. */
  const pct = (n) => ((n - 0.5) / cohort.of) * 100;
  const startsAt = pct(entryAt);
  const filledTo = graduated ? pct(cohort.of) : pct(Math.max(reached, entryAt));

  return (
    <section className="overflow-hidden rounded-lg border border-action-edge bg-action-wash">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-surface text-action ring-1 ring-action-edge ring-inset"
          >
            <TrendIcon size={18} />
          </span>
          <div className="min-w-0">
            <h3 className="text-h3 text-ink">Programme journey</h3>
            <p className="text-label text-ink-muted">
              {[cohort.program, cohort.track].filter(Boolean).join(" · ")} ·{" "}
              {cohort.of} semesters
            </p>
          </div>
        </div>

        <span className="rounded-md bg-surface px-2.5 py-1.5 font-mono text-data text-ink-2 ring-1 ring-action-edge ring-inset">
          {/* ── 🔴 "SEMESTER 4 OF 3" IS WHAT `of cohort.of` PRODUCES ───────
              once a programme stops numbering from one, and it is the same
              trap `ProgramDetailPage` fell into with its eyebrow. The two
              numbers answer different questions — one names the semester, the
              other counts the terms — so where they differ the chip says both
              and labels each. Where they do not, it reads exactly as before:
              every other programme is untouched. */}
          {graduated
            ? "all terms complete"
            : renumbered
              ? [
                  gone ? "stopped on" : "in",
                  nameAt(reached),
                  `· term ${reached} of ${cohort.of}`,
                ].join(" ")
              : gone
                ? `stopped at ${reached} of ${cohort.of}`
                : `semester ${reached} of ${cohort.of}`}
        </span>
      </div>

      {/* THE TRACK. Generous room on purpose — this is the one element on the
          tab meant to be understood before it is read. */}
      <div className="overflow-x-auto px-5 pb-7 pt-8">
        <div className="relative min-w-[28rem]">
          {/* Two rules, one over the other: the full span in grey, then the
              travelled part in azure. One rule with a gradient would put the
              colour stop between nodes at fractional widths. */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-3 h-0.5 -translate-y-1/2 rounded-full bg-line"
          />
          <span
            aria-hidden="true"
            className="absolute top-3 h-0.5 -translate-y-1/2 rounded-full bg-action"
            style={{
              left: `${startsAt}%`,
              width: `${Math.max(0, filledTo - startsAt)}%`,
            }}
          />
          <ol className="relative flex items-start">
            {nodes.map((n) => (
              <Node key={n.semester} {...n} />
            ))}
          </ol>
        </div>
      </div>

      {/* THE SENTENCE THAT SAYS WHAT THE PICTURE MEANS. A track a reader has to
          interpret gets interpreted two ways by two people, and these figures
          reach a regulatory submission. On white, so it reads as a caption to
          the tinted panel rather than more of it. */}
      <p className="border-t border-action-edge bg-surface px-5 py-4 text-sm text-ink-2">
        {student.membership === "reinstated" ? (
          <>
            Joined at{" "}
            <span className="font-medium text-ink">
              {nameAt(student.entrySemester)}
            </span>{" "}
            by reinstatement
            {student.originalCohort && (
              <>
                , from{" "}
                <span className="font-medium text-ink">
                  {student.originalCohort}
                </span>
              </>
            )}
            .{" "}
            {student.entrySemester === 2
              ? "The term before that is dashed because it ran without them."
              : `The ${student.entrySemester - 1} terms before that are dashed because they ran without them.`}
          </>
        ) : (
          <>
            <span className="font-medium text-ink">Original intake</span>{" "}
            &mdash; in this cohort from {nameAt(1)}.
          </>
        )}{" "}
        {gone ? (
          <span className="text-ink-muted">
            They left during {nameAt(reached)}, so that term was never
            completed and the ones after it never began. The record stays in
            full.
          </span>
        ) : (
          !graduated && (
            <span className="text-ink-muted">
              Dashed semesters ahead are terms this cohort has not reached yet,
              not work that is closed.
            </span>
          )
        )}
      </p>
    </section>
  );
}

/* ── A DETAIL CARD ───────────────────────────────────────────────────────
   No grey title bar. The heading sits inline with its badge, which is what
   #7's cards do and what the first pass of this screen did not. */
function Card({ icon: Glyph, title, children }) {
  return (
    <section
      className={[
        "group flex min-w-0 flex-col rounded-lg border border-line bg-surface p-5",
        /* Border and fill, never a shadow — index.css: "Tables, panels and
           cards use BORDERS, not shadows. If everything is elevated, nothing
           is." The badge warms at the same time, which is what makes the card
           feel answered rather than merely outlined. */
        "transition-colors duration-quick ease-out-soft hover:border-line-strong",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={[
            "inline-flex size-9 shrink-0 items-center justify-center rounded-md",
            "bg-surface-alt text-ink-2 transition-colors duration-quick ease-out-soft",
            "group-hover:bg-action-wash group-hover:text-action",
          ].join(" ")}
        >
          <Glyph size={18} />
        </span>
        <h3 className="text-h3 text-ink">{title}</h3>
      </div>
      <dl className="mt-4 flex flex-col divide-y divide-line-soft border-t border-line-soft">
        {children}
      </dl>
    </section>
  );
}

/* `strong` marks the row a reader came for. One per card at most — two strong
   rows in a list of five is a list with no emphasis. */
function Row({ label, value, hint, strong }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="min-w-0 text-right">
        <span
          className={
            strong ? "text-sm font-medium text-ink" : "text-sm text-ink-2"
          }
        >
          {value}
        </span>
        {hint && (
          <span className="mt-0.5 block text-data text-ink-muted">{hint}</span>
        )}
      </dd>
    </div>
  );
}

export default function StudentOverviewTab({ student }) {
  const cohort = student.cohort;
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;
  const graduated = student.status === "graduated";
  const gone = GONE.includes(student.status);
  const token = STATUS_TOKENS[student.status];
  const inException = EXCEPTIONS.includes(student.status);

  const intake = parseTerm(detail?.intakeTerm);
  const expected =
    intake && cohort ? termLabel(addTerms(intake, cohort.of - 1)) : null;
  const joinedTerm =
    intake && student.entrySemester
      ? termLabel(addTerms(intake, student.entrySemester - 1))
      : null;

  return (
    <div className="flex flex-col gap-shell p-5">
      {/* IS ANYTHING WRONG — answered first, in the client's own colour. Four
          of their eight statuses are problems, and a director opens a student
          asking this before anything else. */}
      {inException && token && (
        <section
          data-status={student.status}
          className={[
            "flex items-start gap-3.5 rounded-lg border-l-4 p-5",
            token.border,
            token.fill,
          ].join(" ")}
        >
          <span
            aria-hidden="true"
            className={["mt-0.5 shrink-0", token.text].join(" ")}
          >
            <AlertIcon size={18} />
          </span>
          <div className="min-w-0">
            <p className={["text-sm font-medium", token.text].join(" ")}>
              {token.label}
            </p>
            {student.note && (
              <p className="mt-1 font-mono text-data text-ink-2">
                {student.note}
              </p>
            )}
          </div>
        </section>
      )}

      {cohort ? (
        <Journey student={student} cohort={cohort} detail={detail} />
      ) : (
        /* NO COHORT IS NOT AN ERROR. Client Q8 makes it the go-live state for
           everyone, and 14 of the 251 are here today. */
        <section className="rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-alt text-ink-2"
            >
              <TermIcon size={18} />
            </span>
            <h3 className="text-h3 text-ink">Programme journey</h3>
          </div>
          <div className="mt-4 border-t border-line-soft pt-4">
            <p className="text-sm font-medium text-ink">
              {student.status === "unassigned"
                ? "Not placed in a cohort yet"
                : "No current cohort"}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              {student.status === "unassigned"
                ? "Admitted, and waiting to be added to a cohort. A journey appears here once they are placed."
                : "This student left a cohort and has not been reinstated. Their record stays in full — the history is on the Timeline."}
            </p>
            {student.note && (
              <p className="mt-3 font-mono text-data text-ink-2">
                {student.note}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-shell xl:grid-cols-2">
        <Card icon={UserIcon} title="Student">
          <Row
            label="Student ID"
            value={<span className="font-mono">{student.id}</span>}
            strong
          />
          <Row label="Programme" value={student.program ?? "—"} />
          {student.track && <Row label="Track" value={student.track} />}
          <Row label="Site" value={student.site ?? "—"} />
          {cohort?.sitting && <Row label="Sitting" value={cohort.sitting} />}
          {/* 🆕 ACEN question 17, 2026-09-25. Always shown, filled or not: an
              absent row on a graduate's profile hides the one gap the
              six-month survey cannot work around, and the hint says what the
              address is for so an empty row reads as "still to ask" rather
              than as a broken record. */}
          <Row
            label="Personal email"
            value={
              student.personalEmail ? (
                <span className="break-all">{student.personalEmail}</span>
              ) : (
                <span className="text-ink-muted">Not on record</span>
              )
            }
            hint={
              student.personalEmail
                ? "for the six-month employment survey"
                : graduated
                  ? "needed for the six-month employment survey"
                  : "add it before they graduate"
            }
          />
        </Card>

        <Card icon={CohortsIcon} title="Cohort placement">
          {cohort ? (
            <>
              <Row
                label="Current cohort"
                value={`${cohort.code} ${cohort.program}`}
                hint={[cohort.track, cohort.site, cohort.sitting]
                  .filter(Boolean)
                  .join(" · ")}
                strong
              />
              <Row
                label="How they joined"
                value={
                  student.membership === "reinstated"
                    ? "Reinstated"
                    : "Original intake"
                }
                hint={
                  student.membership === "reinstated"
                    ? `at ${semesterName(cohort, student.entrySemester)}${joinedTerm ? ` · ${joinedTerm}` : ""}`
                    : detail?.intakeTerm
                      ? `since ${detail.intakeTerm}`
                      : null
                }
              />
              {/* ⚠️ THE FIELD THE COMPLETION RATE HANGS ON. Client Q16: a
                  reinstated student's completion counts toward the cohort they
                  ORIGINALLY started in, never the one they graduate with. */}
              {student.membership === "reinstated" && (
                <Row
                  label="Original cohort"
                  value={student.originalCohort ?? "Not recorded"}
                  hint="their completion counts toward this one"
                />
              )}
              <Row
                label={graduated ? "Completed" : "Expected completion"}
                value={graduated ? cohort.when : (expected ?? "—")}
                hint={graduated ? "actual" : gone ? "no longer applies" : null}
              />
              {detail?.censusDate && (
                <Row
                  label="Census date"
                  value={formatDate(detail.censusDate) ?? detail.censusDate}
                  hint="the denominator this cohort is measured against"
                />
              )}
            </>
          ) : (
            <Row
              label="Cohort"
              value="—"
              hint={
                student.status === "unassigned"
                  ? "awaiting placement"
                  : "left, not currently placed"
              }
            />
          )}
        </Card>
      </div>

      {/* Notes last, and only when there is one. The client's worksheets carry
          a free-text note per student and it is where the real explanation
          lives — but an empty "Notes" card on 200 profiles is furniture. When
          the student is in an exception state the note is already in the band
          at the top, so it is not repeated here. */}
      {student.note && cohort && !inException && (
        <section className="rounded-lg border border-line bg-surface p-5">
          <p className="text-label text-ink-muted">Note</p>
          <p className="mt-2 text-sm text-ink-2">{student.note}</p>
        </section>
      )}
    </div>
  );
}

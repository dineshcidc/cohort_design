import { STATUS_TOKENS } from "../../dashboard/demoData";
import { TERM_HISTORY, NO_HISTORY_REASON } from "../demoData";
import { closeTerm } from "../termBoundary";
import { parseTerm, addTerms, termLabel } from "../terms";
import { currentSemester, semesterAt } from "../../tracker/trackerData";

/* The college's name for a position in the run — "Bridge" for NUR 209, then
   its own numbering (Mobility/Transition runs Bridge · 4 · 5). */
const nameOf = (cohort, position) => {
  const n = semesterAt(cohort, position);
  return n == null ? "Bridge" : `Semester ${n}`;
};

/* ============================================================================
   PROGRESS BY SEMESTER — the client's Program Data workbook, per cohort

   Their own understanding document is explicit about the shape: "Per cohort,
   per term: Started / Ended / Progression % — this is the core report table.
   Build it exactly in this shape; it's what they already read." So the three
   columns are theirs and are not ours to improve. What this screen adds is the
   two things a spreadsheet cannot hold.

   ── ONE: THE GAP IS EXPLAINED ON THE ROW ────────────────────────────────
   In the workbook, Started minus Ended is a number with no account of itself;
   the explanation lives in a free-text note beside it, if anywhere. Here every
   exit is itemised under the term, in the client's own eight statuses AND their
   own eight colours — the ones off their COLOR CODES worksheet, which staff
   read fluently. The rule that colour is never the only signal holds: a dot,
   and the written reason next to it, every time.

   Note what is NOT an exit: a student who fails a nursing course REPEATS the
   semester. They are still in the cohort, so they are still in Ended. Only a
   student who has gone reduces it.

   ── TWO: THE CHAIN IS VISIBLE, BUT ONLY WHERE IT IS NEEDED ──────────────
   Client Q15, confirmed 2026-09-08: a reinstated joiner counts in the term
   they join, so

       next term's Started = this term's Ended + reinstated joiners

   The obvious build is a connector under every row. That was rejected. When
   nobody joins, Ended and the next Started are the same number, sitting one
   above the other in adjacent columns — a line asserting they are equal is
   noise, and noise on every row is what stops anyone reading the rows that
   matter. So the connector appears ONLY where joiners make the two figures
   differ: exactly where a reader would otherwise stop and ask where the extra
   students came from.

   It is drawn in the REINSTATED status colour, because that is literally what
   it is about. The colour is doing the same job here that it does on a roster
   row, which is why it is the client's and not one we picked.

   ── THREE: A CLOSED ROW IS NOT ALWAYS A FINISHED ONE ────────────────────
   Client Q18 = A, answered 2026-09-09: when an Incomplete finishes after its
   term has closed, the student goes BACK into that term's Ended. So a figure
   on this table can change months after it was written, and two states exist
   that a plain number cannot tell apart:

     HOLDING    the term closed owing a correction. Its Ended is short by the
                number of students still carrying an `I`, and that shortfall
                is known — we can name the figure it will reach.
     RESTATED   the correction has been made. The number moved.

   Both are drawn, and neither is allowed to be silent. A holding row states
   what it will become; a restated row keeps the figure it came from, struck
   through, in the same idiom #16's grades tab uses for a replaced grade — the
   old value stays legible beside the new one, because a number that changes
   with no trace is worse than one that was wrong.

   ⚠️ AND THE CHAIN HAD TO LEARN IT. A held student advances (Q14) — they are
   in the next term's roster, they are just not in this term's Ended. So

       next started  =  ended  +  held  +  joined

   and the connector, which used to appear only when reinstated joiners made
   the two figures differ, now also appears when a held Incomplete does. Both
   are the same question — "where did the extra students come from?" — and
   leaving the second one undrawn is what would make 17 followed by 18 look
   like a typo.

   ── THE RUNNING TERM HAS NO ENDED, AND THAT IS NOT A GAP ────────────────
   A cohort sitting in semester 4 has no semester 4 figure, because closing the
   term is what creates one and that happens on #12 Advance (or #13 Graduate,
   in a final semester). Inventing a row would be inventing a regulatory number.

   That row carries the ACTION tint, and it is the only thing on this tab that
   does. The closed rows above it are records and stay on plain surface: record
   versus not-yet-a-record is the most important distinction this tab draws, so
   it is carried by tone and not only by wording.

   The projection card below it was ALSO given that wash at first, since it is
   the same subject. Stacked, the two read as one repeated slab and neither
   won. So the row keeps the tint and takes one step more of it, and the card —
   a derived reading of that row, not a second live thing — steps back to the
   neutral surface and spends its colour on the eyebrow and the figure alone.

   ── AND SOME COHORTS HAVE NO HISTORY AT ALL ─────────────────────────────
   Client Q8: "start fresh, nothing historical." A cohort already part-way
   through its program at go-live has terms nobody recorded. On day one that
   is EVERY cohort, so the empty state carries the reason rather than an
   apology — "no data" reads as a bug, "it ran before this system existed"
   reads as a fact.

   ── NO BARS, DELIBERATELY ───────────────────────────────────────────────
   Every progression figure in this data sits between 88% and 100%. A bar drawn
   from zero makes 88 and 100 look alike, and a bar drawn from 85 exaggerates a
   two-point difference into a visual verdict. Neither is honest, and the
   college has no published threshold that would justify colouring a row. Three
   digits in a mono column scan perfectly well, and the exit line underneath is
   what actually explains a bad term.
   ========================================================================= */

const HEAD = "px-5 py-3 text-micro font-medium uppercase text-ink-muted";

/* The status tokens carry BADGE text, which is not prose. "Opted out —
   temporarily" is right inside a chip and wrong inside a sentence: dropped into
   a list separated by middots it reads as two items. So the exit line has its
   own phrasing, and the tokens keep theirs. */
const EXIT_PHRASE = {
  withdrew: "withdrew",
  withdrawing: "part-way through withdrawing",
  optedtemp: "opted out temporarily",
  optedperm: "opted out permanently",
};

/* One dot in the client's own colour, and the reason written beside it.
   `data-status` is what carries the colour into print, where index.css turns
   it into a border in currentColor — so the row survives losing colour
   entirely, which is the stated requirement rather than a nicety. */
function StatusDot({ statusKey }) {
  const token = STATUS_TOKENS[statusKey];
  if (!token) return null;
  return (
    <span
      data-status={statusKey}
      aria-hidden="true"
      className={["size-2 shrink-0 rounded-full", token.edge].join(" ")}
    />
  );
}

/* The exits under a term. Ordered by count so the dominant reason reads first
   — Client Q6 says that is almost always "Withdrew", and a fixed status order
   would bury it behind a rarity.

   ⚠️ A HELD INCOMPLETE USED TO BE APPENDED HERE and it does not belong. Every
   other item on this line is a student who has GONE, and the sentence the line
   makes is "this is where the gap went". A held student has not gone anywhere
   — they are in the next term's classroom, and under Q18 = A they are coming
   back into this very figure. Sitting them among the withdrawals said the
   opposite of what is true. They get their own line below, which can also do
   the thing this one cannot: name the number the term will reach. */
function ExitLine({ exits }) {
  const items = Object.entries(exits)
    .sort((a, b) => b[1] - a[1])
    .map(([key, n]) => ({
      key,
      text: `${n} ${EXIT_PHRASE[key] ?? (STATUS_TOKENS[key]?.label ?? key).toLowerCase()}`,
    }));

  if (items.length === 0) return null;

  return (
    <span className="mt-2 flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
      {items.map((item) => (
        <span
          key={item.key}
          className="inline-flex items-center gap-1.5 text-data text-ink-muted"
        >
          <StatusDot statusKey={item.key} />
          {item.text}
        </span>
      ))}
    </span>
  );
}

/* ── THE TWO Q18 STATES, ON THE ROW ──────────────────────────────────────
   A closed term can be OWED a correction or can have RECEIVED one, and a bare
   number shows neither. These two say which, in the client's own Incomplete
   colour, on the line under the term where the exits already sit. */

/* HOLDING. The term is short by `held` students and we know exactly what it
   will read when they finish, so the row says the figure rather than hinting
   that one exists. "will be restated to 18 (90%)" is checkable against the
   cell three columns to the right; "may change" is not. */
function HoldingLine({ term }) {
  const to = term.ended + term.held;
  const toPct = Math.round((to / term.started) * 100);

  return (
    <span
      data-status="incomplete"
      className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 rounded-sm border-l-2 border-st-incomplete-edge bg-st-incomplete-fill py-1.5 pl-2.5 pr-3 text-data text-st-incomplete-text"
    >
      <span className="font-mono font-medium">{term.held}</span>
      <span>
        {term.held === 1 ? "unresolved Incomplete" : "unresolved Incompletes"}{" "}
        &mdash; not counted here yet. Ended is restated to{" "}
      </span>
      <span className="font-mono font-medium">
        {to} ({toPct}%)
      </span>
      <span>
        {term.held === 1 ? "when it finishes." : "when they all finish."}
      </span>
    </span>
  );
}

/* RESTATED. Past tense, and deliberately quieter than the holding line: this
   one is settled, and the only reason it is on screen at all is provenance.
   The figure it came from is carried in the Ended and Progression cells
   themselves, struck through, so this line carries the date and the cause
   rather than repeating the arithmetic. */
function RestatedLine({ restated }) {
  return (
    <span className="mt-2 flex flex-wrap items-baseline gap-x-1.5 text-data text-ink-muted">
      <StatusDot statusKey="incomplete" />
      <span>
        Restated {restated.on} &mdash;{" "}
        <span className="font-mono font-medium text-ink-2">{restated.n}</span>{" "}
        {restated.n === 1 ? "Incomplete" : "Incompletes"} resolved and{" "}
        {restated.n === 1 ? "was" : "were"} counted back into this term.
      </span>
    </span>
  );
}

/* A figure that has been corrected: what it was, struck, then what it is. The
   same idiom #16's grades tab uses for a repeated course (Client Q3, "keep
   both attempts visible") — one rule for "this number was replaced", used in
   both places a number can be. */
function Restated({ from, children }) {
  return (
    <span className="flex items-baseline justify-end gap-2">
      <span className="font-mono text-data text-ink-faint line-through">
        {from}
      </span>
      {children}
    </span>
  );
}

/* A list bullet that is also a status dot. The colour is the client's own —
   the same one the exit line uses on the rows above, so "who left" reads
   identically in both places.

   The wrapper is what does the real work. A dot nudged down with a margin sits
   correctly on a one-line item and drifts on a three-line one; `h-5` matches
   text-sm's 20.25px line box, so the dot centres on the FIRST line and stays
   there however far the sentence wraps. */
function BulletItem({ statusKey, children }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-ink-2">
      <span className="flex h-5 shrink-0 items-center">
        <span
          data-status={statusKey}
          aria-hidden="true"
          className={[
            "size-1.5 rounded-full",
            STATUS_TOKENS[statusKey]?.edge ?? "bg-ink-faint",
          ].join(" ")}
        />
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

export default function ProgressTab({ cohort, detail, roster }) {
  const history = TERM_HISTORY[cohort.id];
  const graduated = cohort.status === "graduated";
  const intake = parseTerm(detail?.intakeTerm);
  const termFor = (semester) =>
    intake ? termLabel(addTerms(intake, semester - 1)) : null;

  /* ── 🆕 IN ITS FIRST TERM — 2026-09-28 ─────────────────────────────────
     Betty's design review Q1 brought three cohorts sitting their FIRST term
     (0527 Mobility/Transition on NUR 209, 0827 PN, 0528 ADN embedded). They
     have no history because nothing has closed yet — not because they came
     in part-way, which is what the message below says and would be wrong. */
  if (!history && cohort.semester === 1) {
    return (
      <div className="flex flex-col gap-shell p-5">
        <h3 className="text-h3 text-ink">Progress by semester</h3>
        <section className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="px-5 py-10">
            <p className="text-h3 text-ink">First term still running</p>
            <p className="mt-2 text-sm text-ink-muted">
              This cohort started in {detail?.intakeTerm ?? "its first term"} and
              no term has closed yet, so there is nothing to show here.
            </p>
            <p className="mt-4 border-t border-line-soft pt-3.5 text-sm text-ink-muted">
              Closing the first term on the Advance screen writes the first row.
            </p>
          </div>
        </section>
      </div>
    );
  }

  /* ── NOTHING RECORDED ────────────────────────────────────────────────── */
  if (!history) {
    return (
      <div className="flex flex-col gap-shell p-5">
        <h3 className="text-h3 text-ink">Progress by semester</h3>
        <section className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="px-5 py-10">
            <p className="text-h3 text-ink">No terms recorded</p>
            <p className="mt-2 text-sm text-ink-muted">
              This cohort{" "}
              {NO_HISTORY_REASON[cohort.id] ?? "joined part-way through"}, so
              the terms before that ran outside Easy Cohort and their figures
              were never recorded. Nothing is missing here &mdash; there is
              nothing to show.
            </p>
            <p className="mt-4 border-t border-line-soft pt-3.5 text-sm text-ink-muted">
              Closing semester {currentSemester(cohort) ?? cohort.semester} on the Advance or Graduate
              screen writes the first row.
            </p>
          </div>
        </section>
      </div>
    );
  }

  /* ── THE RUNNING TERM ────────────────────────────────────────────────── */
  /* Projected with the same function #12 Advance commits with, so the two
     screens cannot quote different numbers for the same term. */
  const running = graduated ? null : closeTerm(roster ?? []);

  /* A cohort sitting in its LAST semester does not advance out of it — it
     graduates. Both close the term and both write a row here, but naming the
     wrong screen sends a director to a page that will not do the thing, and
     "moves to semester 6" is a semester that does not exist. */
  const finalSemester = cohort.semester === cohort.of;
  const closingScreen = finalSemester ? "Graduate" : "Advance";

  const totalExits = history.reduce(
    (a, t) => a + Object.values(t.exits).reduce((x, y) => x + y, 0),
    0,
  );
  const totalJoined = history.reduce((a, t) => a + t.joined, 0);
  const finalEnded = history[history.length - 1].ended;

  return (
    <div className="flex flex-col gap-shell p-5">
      {/* The title sits OUTSIDE the card. A heading inside a bordered box reads
          as a section label for that box; out here it is the heading for the
          tab, which is what it is — and it lets the table start at its own
          edge instead of behind a second bar of chrome. */}
      <div>
        <h3 className="text-h3 text-ink">Progress by semester</h3>
        <p className="mt-1 text-sm text-ink-muted">
          One row for every term this cohort has closed &mdash; Started, Ended
          and the progression rate, in the shape of the Program Data workbook,
          with the reason for each drop written under the term. A term still
          waiting on an Incomplete says so, and says the figure it will reach.
        </p>
      </div>

      <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
        {/* Content-driven widths with a scroll container, not `table-fixed`
            (decision D4): a term label is long, three figures are short, and
            forcing them to equal quarters wastes the row. */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">
              Started, ended and progression rate for each closed semester of{" "}
              {cohort.code} {cohort.program}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface-sunk">
                <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                  Semester
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Started
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Ended
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Progression
                </th>
              </tr>
            </thead>

            <tbody>
              {history.map((t, i) => {
                const next = history[i + 1];
                /* A joiner landing in the RUNNING term chains off the last
                   closed row, so the connector has to look past the array. */
                const joinsNext = next
                  ? next.joined
                  : graduated
                    ? 0
                    : (detail?.seeded ?? []).filter(
                        (s) =>
                          s.membership === "reinstated" &&
                          s.entrySemester === cohort.semester,
                      ).length;

                return (
                  <TermRows
                    key={t.semester}
                    term={t}
                    label={termFor(t.semester)}
                    name={nameOf(cohort, t.semester)}
                    first={i === 0}
                    joinsNext={joinsNext}
                  />
                );
              })}

              {/* THE TERM NOW RUNNING. Started is real; Ended does not exist
                  yet, and an em-dash says so more honestly than a projection
                  placed where a record belongs. The action wash separates it
                  from every record above it at a glance. */}
              {running && (
                <tr className="border-t-2 border-action bg-azure-100">
                  <th
                    scope="row"
                    className="px-5 py-4 text-left align-top font-normal"
                  >
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <span className="text-sm font-medium text-ink">
                        {nameOf(cohort, cohort.semester)}
                      </span>
                      {termFor(cohort.semester) && (
                        <span className="text-data text-ink-2">
                          {termFor(cohort.semester)}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-sm bg-surface px-2 py-0.5 text-label font-medium text-action ring-1 ring-action-edge ring-inset">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-action"
                        />
                        Running now
                      </span>
                    </span>
                    <span className="mt-2 block text-data text-ink-muted">
                      Closing it on {closingScreen} writes this row.
                    </span>
                  </th>
                  <td className="px-5 py-4 text-right align-top">
                    <span className="font-mono text-body text-ink">
                      {running.started}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right align-top">
                    <span className="font-mono text-body text-ink-faint">
                      &mdash;
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right align-top">
                    <span className="text-data text-ink-muted">not closed</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* THE WHOLE-COHORT ARITHMETIC, which is what ties this table to the
            four figures in the header above it. If these two disagree, one of
            them is wrong — and stating it here is what makes that visible. */}
        <p className="border-t border-line bg-surface-sunk px-5 py-3.5 text-sm text-ink-muted">
          <span className="font-mono font-medium text-ink-2">
            {history[0].started}
          </span>{" "}
          at census
          {totalExits > 0 && (
            <>
              {" · "}
              <span className="font-mono font-medium text-ink-2">
                {totalExits}
              </span>{" "}
              {totalExits === 1 ? "has left" : "have left"}
            </>
          )}
          {totalJoined > 0 && (
            <>
              {" · "}
              <span className="font-mono font-medium text-ink-2">
                {totalJoined}
              </span>{" "}
              joined by reinstatement
            </>
          )}
          {" · "}
          <span className="font-mono font-medium text-ink-2">
            {graduated ? finalEnded : (running?.started ?? finalEnded)}
          </span>{" "}
          {graduated ? "graduated" : "in the cohort now"}
          {graduated && detail?.reinstated > 0 && (
            <>
              {" "}
              &mdash;{" "}
              <span className="font-mono font-medium text-ink-2">
                {cohort.graduates}
              </span>{" "}
              of them from the original intake, which is the figure the
              completion rate uses
            </>
          )}
          .
        </p>
      </section>

      {/* ── THE PROJECTION, OUTSIDE THE TABLE ON PURPOSE ─────────────────
          Everything above is a record. This is an estimate of a term that has
          not closed, and putting it in the same rows would make the two look
          alike.

          NEUTRAL surface, deliberately — and this reverses an earlier call.
          The running row and this card are the same subject, so both were
          given the action wash; stacked, they read as one repeated slab and
          neither won. The ROW is the live thing, so it keeps the tint and
          takes one step more of it. This is a derived reading of that row, so
          it steps back and spends its colour on the eyebrow and figure alone. */}
      {running && (
        <section className="overflow-hidden rounded-lg border border-line bg-surface-sunk">
          <p className="border-b border-line px-5 py-2.5 text-micro font-medium uppercase text-action">
            If semester {currentSemester(cohort) ?? cohort.semester} closed today
          </p>

          {/* Two columns from md up: the figure is short and the explanation is
              long, so one stacked column leaves the right half of a wide card
              empty while the sentences crowd into the left. */}
          <div className="grid gap-x-6 gap-y-4 px-5 py-4 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)]">
            <div className="md:border-r md:border-line md:pr-6">
              <p className="font-mono text-display font-bold text-ink">
                {running.progression}
                <span className="text-h2 font-normal text-ink-muted">%</span>
              </p>
              <p className="mt-0.5 font-mono text-body text-ink-2">
                {running.ended} of {running.started}
              </p>
              <p className="mt-2 text-data text-ink-muted">
                A projection, not a record.
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-sm text-ink-2">
                Nothing is written until the term is closed on the{" "}
                {closingScreen} screen, and every figure here can still change.
              </p>

              {(running.notAdvancing > 0 || running.held.length > 0) && (
                <ul className="mt-3 flex flex-col gap-2">
                  {running.notAdvancing > 0 && (
                    <BulletItem statusKey="withdrew">
                      <span className="font-mono font-medium">
                        {running.notAdvancing}
                      </span>{" "}
                      {running.notAdvancing === 1
                        ? "has left, or is part-way through leaving."
                        : "have left, or are part-way through leaving."}
                    </BulletItem>
                  )}
                  {running.held.length > 0 && (
                    <BulletItem statusKey="incomplete">
                      <span className="font-mono font-medium">
                        {running.held.length}
                      </span>{" "}
                      {running.held.length === 1
                        ? "carries an unresolved Incomplete and is"
                        : "carry an unresolved Incomplete and are"}{" "}
                      not counted in Ended yet. They still{" "}
                      {finalSemester
                        ? "graduate with the cohort"
                        : `move to semester ${cohort.semester + 1}`}
                      , and this term is restated to{" "}
                      <span className="font-mono font-medium">
                        {running.progressionIfResolved}%
                      </span>{" "}
                      {running.held.length === 1
                        ? "when it resolves."
                        : "as they resolve."}
                    </BulletItem>
                  )}
                </ul>
              )}
            </div>
          </div>

          {/* THE Q18 NOTE USED TO SIT HERE, AND SHOWING IT WAS A MISTAKE.

              It said that where a resolved Incomplete lands afterwards — back
              into this term's Ended, or forward into the next term's Started —
              was still with the college. It was pulled on 2026-09-08 as our
              open question rather than the reader's, and the answer arrived on
              2026-09-09: A, back into the term that has closed.

              NOTHING GOES BACK HERE. The answer did not turn our question into
              the reader's; it turned it into behaviour, and behaviour belongs
              on the rows. A holding term now names the figure it will reach and
              a restated one keeps the figure it came from — both above, both
              checkable against the cells beside them.

              The rule that removed the paragraph is the one that keeps it out:
              the UI states the STATE, and docs/04-client-questions carries the
              why. Same rule as the licensure card on #11 and the "deferred to
              Phase 2" clause on #13. */}
        </section>
      )}
    </div>
  );
}

/* A closed term, plus the connector that carries it into the next one. */
function TermRows({ term, name, label, first, joinsNext }) {
  const exitCount = Object.values(term.exits).reduce((a, b) => a + b, 0);
  const held = term.held ?? 0;
  const restated = term.restated ?? null;
  const pct = Math.round((term.ended / term.started) * 100);

  /* THE CHAIN'S CAUSE PICKS ITS COLOUR, and there are now two causes where
     there used to be one. Reinstated joiners keep the colour the Day 7
     decision gave them. A held Incomplete gets the Incomplete colour, because
     that is what it is. When BOTH are in play neither can own the chip, so it
     falls back to the neutral surface and each addend carries its own dot —
     mixing two status fills into one strip is the noise that decision was
     avoiding in the first place. */
  const cause = joinsNext > 0 ? (held > 0 ? "both" : "reinstated") : held > 0 ? "incomplete" : null;

  return (
    <>
      <tr className="border-t border-line-soft transition-colors duration-instant ease-out-soft first:border-t-0 hover:bg-surface-sunk">
        <th scope="row" className="px-5 py-4 text-left align-top font-normal">
          <span className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-sm font-medium text-ink">
              {name}
            </span>
            {label && <span className="text-data text-ink-muted">{label}</span>}
          </span>

          {/* Semester 1's Started IS the census headcount — the denominator
              every completion rate in this system divides by. Said once, on
              the row where the number first appears. */}
          {first && (
            <span className="mt-1 block text-data text-ink-muted">
              Started at the census headcount &mdash; the denominator every
              completion rate divides by.
            </span>
          )}

          <ExitLine exits={term.exits} />

          {/* Q18's two states. A term can only be in one of them: it is either
              still owed a correction or it has had one, and `held` falls to
              zero as `restated` appears. */}
          {held > 0 && <HoldingLine term={term} />}
          {restated && <RestatedLine restated={restated} />}
        </th>

        <td className="px-5 py-4 text-right align-top">
          <span className="font-mono text-body text-ink">{term.started}</span>
        </td>

        <td className="px-5 py-4 text-right align-top">
          {restated ? (
            <Restated from={restated.from}>
              <span className="font-mono text-body text-ink">{term.ended}</span>
            </Restated>
          ) : (
            <span className="font-mono text-body text-ink">{term.ended}</span>
          )}
          {exitCount > 0 && (
            <span className="mt-0.5 block font-mono text-data text-ink-faint">
              &minus;{exitCount}
            </span>
          )}
        </td>

        <td className="px-5 py-4 text-right align-top">
          {restated ? (
            <Restated from={`${restated.fromPct}%`}>
              <span className="font-mono text-h2 font-medium text-ink">
                {pct}
                <span className="text-body font-normal text-ink-muted">%</span>
              </span>
            </Restated>
          ) : (
            <span className="font-mono text-h2 font-medium text-ink">
              {pct}
              <span className="text-body font-normal text-ink-muted">%</span>
            </span>
          )}
        </td>
      </tr>

      {/* THE CHAIN, shown only where it is needed. With no joiners and nothing
          held, this term's Ended and the next term's Started are the same
          number in adjacent rows; a line asserting that would be noise on most
          rows and would bury the few that need it.

          It appears for either reason a reader would otherwise stop and ask
          where the extra students came from — reinstated joiners, or students
          held out of Ended by an Incomplete who are nonetheless in the next
          term's classroom (Q14 advances them, Q18 brings them back). */}
      {cause && (
        <tr>
          <td colSpan={4} className="px-5 pb-3 pt-0">
            <span
              data-status={cause === "both" ? undefined : cause}
              className={[
                "inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-sm border-l-2 py-1.5 pl-2.5 pr-3 font-mono text-data",
                cause === "reinstated" &&
                  "border-st-reinstated-edge bg-st-reinstated-fill text-st-reinstated-text",
                cause === "incomplete" &&
                  "border-st-incomplete-edge bg-st-incomplete-fill text-st-incomplete-text",
                cause === "both" && "border-line bg-surface-sunk text-ink-2",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span>{term.ended} ended</span>
              {held > 0 && (
                <>
                  <span className="opacity-60">+</span>
                  <span className="inline-flex items-center gap-1.5">
                    {cause === "both" && <StatusDot statusKey="incomplete" />}
                    {held} held
                  </span>
                </>
              )}
              {joinsNext > 0 && (
                <>
                  <span className="opacity-60">+</span>
                  <span className="inline-flex items-center gap-1.5">
                    {cause === "both" && <StatusDot statusKey="reinstated" />}
                    {joinsNext} reinstated
                  </span>
                </>
              )}
              <span className="opacity-60">=</span>
              <span className="font-medium">
                {term.ended + held + joinsNext} started
              </span>
            </span>
          </td>
        </tr>
      )}
    </>
  );
}

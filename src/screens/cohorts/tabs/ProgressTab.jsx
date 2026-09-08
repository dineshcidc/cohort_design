import { STATUS_TOKENS } from "../../dashboard/demoData";
import { TERM_HISTORY, NO_HISTORY_REASON } from "../demoData";
import { closeTerm } from "../termBoundary";
import { parseTerm, addTerms, termLabel } from "../terms";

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
   through its programme at go-live has terms nobody recorded. On day one that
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
   would bury it behind a rarity. */
function ExitLine({ exits, held }) {
  const items = Object.entries(exits)
    .sort((a, b) => b[1] - a[1])
    .map(([key, n]) => ({
      key,
      text: `${n} ${EXIT_PHRASE[key] ?? (STATUS_TOKENS[key]?.label ?? key).toLowerCase()}`,
    }));

  if (held > 0) {
    items.push({
      key: "incomplete",
      text: `${held} held for an unresolved Incomplete`,
    });
  }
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
              Closing semester {cohort.semester} on the Advance or Graduate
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
          with the reason for each drop written under the term.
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
                        Semester {cohort.semester}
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
            If semester {cohort.semester} closed today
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
                      , and the rate rises to{" "}
                      <span className="font-mono font-medium">
                        {running.progressionIfResolved}%
                      </span>{" "}
                      {running.held.length === 1
                        ? "if it resolves."
                        : "if they all resolve."}
                    </BulletItem>
                  )}
                </ul>
              )}
            </div>
          </div>

          {/* THE Q18 NOTE USED TO SIT HERE, AND SHOWING IT WAS A MISTAKE.

              It said that where a resolved Incomplete lands afterwards — back
              into this term's Ended, or forward into the next term's Started —
              is still with the college. True, and it belongs in COHORTS.md
              §14.5, not on a director's screen.

              Two reasons it came out. It is OUR open question, not the
              reader's: nobody using this app can act on it, and it describes a
              situation that has not happened yet. And the uncertainty a reader
              DOES need is already stated twice above, in their own terms — "a
              projection, not a record" and "every figure here can still
              change". The paragraph added length, not information.

              This follows the rule already set on OverviewTab's licensure
              card: the UI states the STATE in one short line, and the tracking
              lives in docs/06-client-questions. Here there is not even a state
              to announce — nothing on this tab is gated by Q18, because every
              closed figure above it is settled. */}
        </section>
      )}
    </div>
  );
}

/* A closed term, plus the connector that carries it into the next one. */
function TermRows({ term, label, first, joinsNext }) {
  const exitCount = Object.values(term.exits).reduce((a, b) => a + b, 0);

  return (
    <>
      <tr className="border-t border-line-soft transition-colors duration-instant ease-out-soft first:border-t-0 hover:bg-surface-sunk">
        <th scope="row" className="px-5 py-4 text-left align-top font-normal">
          <span className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-sm font-medium text-ink">
              Semester {term.semester}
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

          <ExitLine exits={term.exits} held={term.held} />
        </th>

        <td className="px-5 py-4 text-right align-top">
          <span className="font-mono text-body text-ink">{term.started}</span>
        </td>
        <td className="px-5 py-4 text-right align-top">
          <span className="font-mono text-body text-ink">{term.ended}</span>
          {exitCount > 0 && (
            <span className="mt-0.5 block font-mono text-data text-ink-faint">
              &minus;{exitCount}
            </span>
          )}
        </td>
        <td className="px-5 py-4 text-right align-top">
          <span className="font-mono text-h2 font-medium text-ink">
            {Math.round((term.ended / term.started) * 100)}
            <span className="text-body font-normal text-ink-muted">%</span>
          </span>
        </td>
      </tr>

      {/* THE CHAIN, shown only where it is needed. With no joiners this term's
          Ended and the next term's Started are the same number in adjacent
          rows; a line asserting that would be noise on most rows and would
          bury the few that need it. Drawn in the REINSTATED colour, because
          that is exactly what it is about. */}
      {joinsNext > 0 && (
        <tr>
          <td colSpan={4} className="px-5 pb-3 pt-0">
            <span
              data-status="reinstated"
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-sm border-l-2 border-st-reinstated-edge bg-st-reinstated-fill py-1.5 pl-2.5 pr-3 font-mono text-data text-st-reinstated-text"
            >
              <span>{term.ended} ended</span>
              <span className="opacity-60">+</span>
              <span>{joinsNext} reinstated</span>
              <span className="opacity-60">=</span>
              <span className="font-medium">
                {term.ended + joinsNext} started
              </span>
            </span>
          </td>
        </tr>
      )}
    </>
  );
}

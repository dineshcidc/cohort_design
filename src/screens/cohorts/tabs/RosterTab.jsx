import Alert from "../../../components/ui/Alert";
import MembershipMarker from "../../../components/cohort/MembershipMarker";
import { STATUS_TOKENS } from "../../dashboard/demoData";
import { ChevronRightIcon } from "../../../components/icons";

/* ============================================================================
   ROSTER TAB — the students, and which door they came through

   ── THE DENOMINATOR LINE IS THE POINT OF THIS TAB ───────────────────────
   The page list asks for "students, with original members vs reinstated
   joiners clearly marked", and marking them is necessary but not sufficient.
   The reason the distinction exists is arithmetic, and the arithmetic is
   invisible if all you do is chip the rows.

   So the tab opens with the sum, spelled out:

     29 original members still active  +  2 reinstated joiners  =  31 active
     census intake 34  ·  reinstated joiners excluded from the completion rate

   That line is the client's own rule made checkable. Their `Semester 3 - PN A
   p.m. (0824)` block records Started 14, Ended 14, and states the completion
   rate as 11/12 — because two of the fourteen had joined by reinstatement and
   are counted against their ORIGINAL cohort instead. A roster that marks
   those two but never says why is a roster that lets someone divide by the
   wrong number.

   ── TWO COLUMNS, NOT ONE MIXED FLAG ────────────────────────────────────
   `Entry` is membership: how they got here, permanent, decides the
   denominator. `Status` is where they are today, changes constantly. A
   reinstated student can also be mid-withdrawal, and one column could only
   ever show one of those. Keeping them apart is also what stops a reinstated
   joiner being counted as an exception, which would inflate every exception
   figure on the Dashboard.

   ── EXCEPTIONS ARE NOT GROUPED OR SORTED TO THE TOP ─────────────────────
   Surname order, which is how every one of the client's worksheets is sorted,
   so a secretary looks where she already looks. Sorting exceptions to the top
   was tried and rejected on the client's own evidence: 30–50% of their rows
   carry an exception marker, so "the exceptions" is not a small group to be
   lifted out — it is a third of the cohort, and lifting it out would leave the
   list in an order that matches nothing they have ever used.

   ── ONLY EXCEPTION ROWS ARE TINTED ──────────────────────────────────────
   The client's own instinct, and it is correct: active students stay plain
   white. Eight pale fills applied to every row would make the sheet a colour
   chart. Fill plus edge stripe plus the written label, always — these get
   printed and emailed, so `data-status` carries the stripe into print via
   index.css.

   ⚠️ The fill goes on the STATUS CELL, not the whole row. A full-width tint
   was the first pass and it fought the reinstated marker in the cell beside
   it — two pale fills abutting, one meaning membership and one meaning state,
   which is exactly the conflation the two-column split exists to prevent.
   ========================================================================= */

const CELL = "px-5 py-3";
const HEAD = "whitespace-nowrap px-5 py-3 text-micro font-medium uppercase text-ink-muted";

function StatusCell({ status, note }) {
  if (status === "active") {
    return <span className="text-sm text-ink-muted">Active</span>;
  }

  const token = STATUS_TOKENS[status];
  if (!token) return <span className="text-sm text-ink-muted">{status}</span>;

  return (
    <span className="inline-flex min-w-0 flex-col gap-0.5">
      {/* Three classes straight from the token map, never assembled. Building
          `border-*` out of the `bg-*` string at runtime is invisible to
          Tailwind's source scanner and renders colourless — see the warning
          above STATUS_TOKENS in demoData.js. */}
      <span
        data-status={status}
        className={[
          "inline-flex w-fit items-center rounded-sm border-l-2 py-0.5 pl-2 pr-2 text-label font-medium",
          token.border,
          token.fill,
          token.text,
        ].join(" ")}
      >
        {token.label}
      </span>
      {note && (
        <span className="truncate font-mono text-data text-ink-muted">{note}</span>
      )}
    </span>
  );
}

export default function RosterTab({
  cohort,
  detail,
  roster,
  lastAdd,
  onDismissAdd,
}) {
  const graduated = cohort.status === "graduated";
  const reinstated = roster.filter((s) => s.membership === "reinstated").length;
  const original = roster.length - reinstated;
  const planned = detail.planned ?? [];

  return (
    <div>
      {/* ── THE CONFIRMATION FOR #14 ────────────────────────────────────────
          Not a toast, and not because a toast would be hard. This product has
          decided it has no notification channel — the page list is explicit
          that the Dashboard queue is the only internal alerting there is — and
          a floating message that disappears on a timer is the one kind of
          confirmation a reader cannot go back and check.

          So it is an Alert in the flow of the page, above the roster it
          describes, and it stays until dismissed.

          `info` tone, which is azure. The design system is explicit that
          confirmation reuses the primary and that no ninth green is added:
          the status palette already owns green, and "saved" is not a student
          state.

          The message names the DOOR, not just the count. "2 students added" is
          half a fact; which denominator they landed in is the half that
          matters. */}
      {lastAdd && (
        <div className="border-b border-line-soft px-5 pb-4 pt-4">
          <Alert
            tone="info"
            title={`${lastAdd.count} student${lastAdd.count === 1 ? "" : "s"} added ${
              lastAdd.door === "original"
                ? "as original intake"
                : "as reinstated joiners"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span>
                {lastAdd.door === "original"
                  ? "Counted in the census headcount, so counted in this cohort's completion rate."
                  : "Excluded from this cohort's completion rate — they count toward the cohort they originally started in."}{" "}
                Marked <em className="not-italic font-medium">New</em> below.
              </span>
              <button
                type="button"
                onClick={onDismissAdd}
                className={[
                  "shrink-0 rounded-md px-1.5 py-0.5 text-label font-medium text-action",
                  "transition-colors duration-quick ease-out-soft hover:bg-action-wash",
                ].join(" ")}
              >
                Dismiss
              </button>
            </div>
          </Alert>
        </div>
      )}
      {/* THE ARITHMETIC, before the table. Not a stat card — a sentence,
          because it is a sum and a sum reads as a sum. Cards would break it
          into three numbers with nothing joining them, which is how the wrong
          two get added together.

          ── INSET ON ALL FOUR SIDES, REVISED 2026-09-09 ────────────────────
          It was a full-bleed band: edge to edge, square corners, sitting
          directly under the tab strip. Dinesh's note was that it did not read
          as belonging below the tab — and it did not, because a full-bleed
          band with a bottom rule looks like part of the tab CHROME rather than
          like the first piece of content.

          So it steps in from all four edges and takes a rounded border, which
          makes it an object on the tab's ground instead of a second bar
          attached to it. `surface-alt` rather than `surface-sunk`: sunk is
          slate-25, near enough to white that on a white card it was carrying
          almost no distinction at all — which is the other half of why it read
          as chrome. */}
      <div className="px-5 pt-5">
        <div className="rounded-lg border border-line bg-surface-alt px-4 py-3.5">
        <p className="text-sm text-ink-2">
          <span className="font-mono font-medium text-ink">{original}</span>{" "}
          original {original === 1 ? "member" : "members"}
          {graduated ? " graduated" : " still active"}
          {reinstated > 0 && (
            <>
              {" + "}
              <span className="font-mono font-medium text-ink">{reinstated}</span>{" "}
              reinstated {reinstated === 1 ? "joiner" : "joiners"}
            </>
          )}
          {" = "}
          <span className="font-mono font-medium text-ink">{roster.length}</span>{" "}
          on this roster
        </p>

        <p className="mt-1 text-data text-ink-muted">
          Census intake was{" "}
          <span className="font-mono">{cohort.census}</span>
          {reinstated > 0 ? (
            <>
              . Reinstated joiners are <strong className="font-medium">excluded</strong>{" "}
              from this cohort&rsquo;s completion rate — they count toward the
              cohort they originally started in.
            </>
          ) : (
            <>. That figure is this cohort&rsquo;s completion-rate denominator.</>
          )}
        </p>
        </div>
      </div>

      <div className="mt-5 border-t border-line-soft overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-line bg-surface-sunk">
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Student ID
              </th>
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Name
              </th>
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Entry
              </th>
              <th scope="col" className={[HEAD, "text-left"].join(" ")}>
                Status
              </th>
              <th scope="col">
                <span className="sr-only">Open student</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {roster.map((student) => (
              <tr
                key={student.id}
                className={[
                  "group relative border-b border-line-soft last:border-b-0",
                  "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
                  /* A pale AZURE wash, never one of the status fills. Only
                     exception rows carry a status colour in this system — the
                     client's own instinct, and it is correct — so borrowing
                     one here would state that this student is in a state they
                     are not in. Azure is the app talking about itself, which
                     is exactly what "you just added this" is. */
                  student.justAdded ? "bg-action-wash" : "",
                ].join(" ")}
              >
                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  <span className="font-mono text-data text-ink-muted">
                    {student.id}
                  </span>
                </td>

                <td className={[CELL, "min-w-0"].join(" ")}>
                  {/* One stretched link per row, pointing at #16. Same pattern
                      as #9's rows and for the same reasons: one tab stop, one
                      accessible name, and the ring on the `after` layer so it
                      spans the row rather than the name. */}
                  <a
                    href="#/students"
                    className={[
                      "font-medium text-ink",
                      "after:absolute after:inset-0 after:content-['']",
                      "focus-visible:outline-none",
                      "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                      "focus-visible:after:-outline-offset-2",
                    ].join(" ")}
                  >
                    {student.name}
                  </a>

                  {/* Findable among 38 rows WITHOUT breaking surname order,
                      which is where staff will look for this person tomorrow.
                      The word rather than a dot: colour is never the only
                      signal in this system, and these rosters get printed. */}
                  {student.justAdded && (
                    <span className="ml-2 rounded-sm bg-action px-1.5 py-0.5 align-middle text-micro font-medium uppercase text-ink-invert">
                      New
                    </span>
                  )}
                </td>

                <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                  <MembershipMarker
                    membership={student.membership}
                    entrySemester={
                      student.membership === "reinstated"
                        ? student.entrySemester
                        : null
                    }
                  />
                </td>

                <td className={[CELL, "min-w-0"].join(" ")}>
                  <StatusCell status={student.status} note={student.note} />
                </td>

                <td className="pr-5">
                  <ChevronRightIcon
                    size={16}
                    className="text-ink-faint transition-colors duration-instant group-hover:text-action"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── PLANNED REINSTATEMENTS — decision D1 ────────────────────────────
          A PANEL here rather than the fourth tab the page list asks for, and
          the reasoning is worth keeping because it was a close call:

            · These students ARE next term's roster. Reading them beside this
              term's is the comparison; reading them in a separate tab means
              holding one list in your head while looking at the other.
            · A fourth tab would be empty for most of the year. An empty tab
              reads as broken; an absent panel reads as "nobody is joining".
            · It has NO SCHEMA HOME yet. The PM's model has no way to store
              future intent — no "planned" state, and nothing saying a
              future-dated `effective_date` is allowed. Committing a whole tab
              to a shape that may have to move is a bigger bet than a panel.
            · It feeds #12. Advance asks "who joins as a reinstatement", and
              this is that list — so the reader has already seen it before
              opening the modal.

          Client Q7 made this materially heavier than the free-text note it
          replaces ("4 will join as reinstaters"): there is a separate exam per
          semester, eligibility is decided by the Director of Nursing Programs
          and the Associate Dean of Health Services, and passing means those
          semesters COUNT AS COMPLETED. So each row carries its testing state.

          ⚠️ The process itself belongs to SC10 Reinstate Student, not here.
          This panel is a roster forecast; it reports, it does not decide. */}
      {planned.length > 0 && (
        <section className="border-t border-line px-5 py-4">
          <h3 className="text-h3 text-ink">Planned reinstatements</h3>
          <p className="mt-1 text-sm text-ink-muted">
            Expected to join next term. Not yet on the roster above, and not yet
            in any headcount.
          </p>

          <ul className="mt-3.5 flex flex-col gap-2">
            {planned.map((p) => (
              <li
                key={p.name}
                className={[
                  "flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-md",
                  "border border-dashed border-line-strong bg-surface-sunk px-3.5 py-2.5",
                ].join(" ")}
              >
                {/* DASHED border, and it is the one place in the system that
                    uses one. These students are not here yet: a solid card
                    would put them on the roster visually while the sentence
                    above says they are not on it. */}
                <span className="min-w-0 flex-1 text-sm font-medium text-ink">
                  {p.name}
                </span>
                <span className="text-sm text-ink-muted">from {p.from}</span>
                <span className="font-mono text-data text-ink-2">
                  Sem {p.entrySemester}
                </span>
                <span
                  className={[
                    "rounded-sm px-2 py-0.5 text-label",
                    /* "Eligibility pending" is a decision two named people
                       have not made yet — that is a hold, and it reads as one.
                       A passed or in-progress test is simply information. */
                    p.testing === "Eligibility pending"
                      ? "bg-warn-50 text-warn-600"
                      : "bg-surface-alt text-ink-2",
                  ].join(" ")}
                >
                  {p.testing}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

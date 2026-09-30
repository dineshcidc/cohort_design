import StudentIdentity from "../../components/cohort/StudentIdentity";
import MembershipMarker from "../../components/cohort/MembershipMarker";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import { ChevronRightIcon } from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
import { semesterAt } from "../tracker/trackerData";

/* The college's semester NUMBER, not the cohort's run position — 2026-09-29.
   `student.semester` is the position ("the first term this cohort has run"),
   and for Mobility/Transition that is not the number the college prints: its
   first term is the NUR 209 bridge, its second is Semester 4. This column
   showed "1" where every other screen says "Bridge". One rule, the same one
   the cohort pages and the Tracker use. */
function semesterLabel(student) {
  if (student.semester == null || !student.cohort) return student.semester;
  return semesterAt(student.cohort, student.semester) ?? "Bridge";
}

/* ============================================================================
   STUDENTS TABLE — the body of #15

   ── IT INHERITS #9's TABLE PATTERN RATHER THAN INVENTING ONE ────────────
   Decision D4, taken at #9, said every list after it uses content-driven
   widths over a `min-w` floor with the container scrolling below that. This is
   the first list to inherit it, which is the whole reason D4 was framed as a
   pattern rather than a fix to one card.

   ── SIX COLUMNS, AND WHY NOT MORE ───────────────────────────────────────
   The page list asks for "ID, name, program, cohort, semester, status". Two
   changes, both from things learned since:

     · ID AND NAME ARE ONE COLUMN, not two. They are one identity — 🅓
       StudentIdentity renders the pair, so the same person cannot be formatted
       one way here and another way on #10's roster.
     · COHORT USES 🅐, not a bare code. `1226` alone is ambiguous between an RN
       and a PN cohort — the collision this whole design has been working
       around since D3. A student list that prints a bare code reintroduces it.

   ── THE ENTRY COLUMN IS NOT IN THE PAGE LIST, AND IT EARNS ITS PLACE ────
   Original intake vs reinstated joiner (🅑). #10 keeps membership and status
   in separate columns because a reinstated student can also be mid-withdrawal;
   the same is true here, and this is the screen where someone looks a student
   up before deciding anything about them. Leaving it out would mean the one
   permanent fact about a student's record is visible on the cohort roster but
   not on the student list.

   ── SURNAME ORDER, ONCE, IN THE DATA ────────────────────────────────────
   `ALL_STUDENTS` is already sorted by surname — the order the client's own
   worksheets are in. This component does not re-sort, so there is exactly one
   place that decides it. And 🅓 renders `Achebe, Ferdinand` in lists precisely
   so that order is visible; natural order made a sorted list look unsorted.
   ========================================================================= */

const CELL = "px-5 py-3";
const HEAD =
  "whitespace-nowrap px-5 py-3 text-micro font-medium uppercase text-ink-muted";

/* `unassigned` and `graduated` are not in the client's eight colours, because
   they are not exception states — they describe a student's relationship to a
   cohort rather than a problem. So they get quiet neutral treatment, and the
   eight tinted fills stay reserved for what the client's own colour key
   means by them. */
const PLAIN_STATUS = {
  active: { label: "Active" },
  graduated: { label: "Graduated" },
  unassigned: { label: "Awaiting placement" },
};

function StatusCell({ student }) {
  const plain = PLAIN_STATUS[student.status];
  if (plain) {
    return <span className="text-sm text-ink-muted">{plain.label}</span>;
  }

  const token = STATUS_TOKENS[student.status];
  if (!token) {
    return <span className="text-sm text-ink-muted">{student.status}</span>;
  }

  return (
    <span
      data-status={student.status}
      className={[
        "inline-flex w-fit items-center rounded-sm border-l-2 py-0.5 pl-2 pr-2 text-label font-medium",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

export default function StudentsTable({ students }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] border-collapse">
        <thead>
          <tr className="border-b border-line bg-surface-sunk">
            <th scope="col" className={[HEAD, "text-left"].join(" ")}>
              Student
            </th>
            <th scope="col" className={[HEAD, "text-left"].join(" ")}>
              Program
            </th>
            <th scope="col" className={[HEAD, "text-left"].join(" ")}>
              Cohort
            </th>
            <th scope="col" className={[HEAD, "text-center"].join(" ")}>
              Semester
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
          {students.map((student) => (
            <tr
              key={student.id}
              className={[
                "group relative border-b border-line-soft last:border-b-0",
                "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
              ].join(" ")}
            >
              <td className={[CELL, "min-w-0"].join(" ")}>
                {/* One stretched link per row — one tab stop, one accessible
                    name. Same pattern as #9 and #10's roster. The ring goes on
                    the `after` layer so it spans the row rather than the name.

                    ✅ Wired to #16 on 2026-09-08. Until then this pointed at
                    the list itself, so clicking a student reloaded the list —
                    a dead end the whole screen existed to open. */}
                <a
                  href={`#/students/${student.id}`}
                  className={[
                    "block",
                    "after:absolute after:inset-0 after:content-['']",
                    "focus-visible:outline-none",
                    "focus-visible:after:outline-2 focus-visible:after:outline-focus",
                    "focus-visible:after:-outline-offset-2",
                  ].join(" ")}
                >
                  <StudentIdentity student={student} />
                </a>
              </td>

              <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                {student.program ? (
                  <>
                    <span className="text-sm text-ink-2">{student.program}</span>
                    {student.track && (
                      <span className="mt-0.5 block text-data text-ink-muted">
                        {student.track}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="font-mono text-data text-ink-muted">—</span>
                )}
              </td>

              <td className={[CELL, "min-w-0"].join(" ")}>
                {student.cohort ? (
                  /* 🅐, not a bare code — `1226` is ambiguous between the RN
                     and PN cohorts that both graduate that December. */
                  <CohortIdentity cohort={student.cohort} />
                ) : (
                  /* The note carries WHY there is no cohort: awaiting
                     placement, or which cohort they left. Without it a dash
                     here would be the most common cell on the `Not studying`
                     lens and the least informative. */
                  /* 🔴 2026-09-30, dev team via Dinesh — an awaiting-placement
                     student shows "—". "Admitted Fall 2026" read as a cohort,
                     and Add student has no admitted-term field, so a student
                     added there could never show one. */
                  <span className="text-data text-ink-muted">
                    {student.status === "unassigned" ? "—" : (student.note ?? "—")}
                  </span>
                )}
              </td>

              <td className={[CELL, "whitespace-nowrap text-center"].join(" ")}>
                {student.semester != null ? (
                  <span className="font-mono text-body text-ink">
                    {semesterLabel(student)}
                  </span>
                ) : (
                  <span className="font-mono text-data text-ink-muted">—</span>
                )}
              </td>

              <td className={[CELL, "whitespace-nowrap"].join(" ")}>
                {student.cohort ? (
                  <MembershipMarker
                    membership={student.membership}
                    entrySemester={
                      student.membership === "reinstated"
                        ? student.entrySemester
                        : null
                    }
                  />
                ) : (
                  <span className="font-mono text-data text-ink-muted">—</span>
                )}
              </td>

              <td className={[CELL, "min-w-0"].join(" ")}>
                <StatusCell student={student} />
                {/* The exception's detail — which course, which deadline —
                    sits under the chip. It is the difference between "this
                    student has an Incomplete" and "NUR 211 · due Oct 2", and
                    the second one is the only version anyone can act on.

                    ⚠️ This example used to read `NUR 204`, which is not a
                    course. It survived the 2026-09-08 sweep that fixed seven
                    invented course numbers in the demo notes, because that
                    sweep checked data and this is a comment. A wrong course
                    number in a comment is still the number someone copies. */}
                {student.cohort && student.note && (
                  <span className="mt-0.5 block truncate font-mono text-data text-ink-muted">
                    {student.note}
                  </span>
                )}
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
  );
}

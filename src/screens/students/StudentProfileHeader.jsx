import Button from "../../components/ui/Button";
import Menu, { MenuItem } from "../../components/ui/Menu";
import MembershipMarker from "../../components/cohort/MembershipMarker";
import SemesterTrack from "../../components/cohort/SemesterTrack";
import { ChevronRightIcon, TermIcon, CohortsIcon, GraduatesIcon } from "../../components/icons";
import { STATUS_TOKENS } from "../dashboard/demoData";
/* 🔴 ADDED 2026-09-16. #9, #10 and #7 all pass `shown` to `SemesterTrack`;
   this header was the one caller that did not, so a Transition student's
   position read "2 of 3" — the exact label Betty's point 7 was about, left
   standing on the screen a director opens per student. */
import { currentSemester, milestoneLabel } from "../tracker/trackerData";

/* ============================================================================
   STUDENT PROFILE HEADER — the summary that outlives the tab

   Same rule as #10's header: this strip carries what stays true whichever tab
   is open, and the tabs carry the layer underneath. Overview does not repeat
   these figures — it expands the first of them.

   ── REDESIGNED 2026-09-08, AFTER DINESH CALLED THE FIRST PASS A WIREFRAME ─
   He was right, and the diagnosis was specific: every card had the same
   weight, the same grey title bar and the same padding, so nothing led. The
   fix came from looking at what the CLIENT has already praised — #7's stat
   cards, which she called "pristine" — and noticing what they do that the
   first pass did not:

     · a tinted icon badge per card, which is the one device in this system
       that makes a panel read as designed rather than as a frame
     · NO grey title bar. The label sits inline with the badge
     · `text-display` for the figure that matters, not `text-h2`
     · real padding — p-5 all round, not py-3.5

   So the title bars are gone, the badges are in, and the figures got bigger.

   ── THE MONOGRAM ────────────────────────────────────────────────────────
   A profile of a PERSON that opens with a text label reads as a database row.
   The monogram gives the page a subject before it gives it data, and it is per
   student, so two profiles no longer look identical at a glance.

   ⚠️ ONE TINT FOR EVERYONE, deliberately. Hashing the name to a colour is the
   obvious flourish and it is wrong here: in this app colour MEANS something —
   eight of them are the client's own status codes — so a student whose initials
   came out amber would read as a student with a problem. Azure is the app's own
   voice, not a state, which makes it the only safe choice.
   ========================================================================= */

function Monogram({ name }) {
  /* First and last, which for "Corinne Adebayo" is CA. Middle names are
     dropped rather than included: three letters in a circle reads as an
     acronym, and the client's own worksheets use first-and-surname. */
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length === 1
      ? parts[0].slice(0, 2)
      : parts[0][0] + parts[parts.length - 1][0];

  return (
    <span
      aria-hidden="true"
      className={[
        "inline-flex size-14 shrink-0 items-center justify-center rounded-full",
        "bg-azure-100 font-medium text-h2 text-azure-700 ring-1 ring-azure-200 ring-inset",
      ].join(" ")}
    >
      {initials.toUpperCase()}
    </span>
  );
}

function StatusChip({ status }) {
  const token = STATUS_TOKENS[status];
  if (!token) return null;
  return (
    <span
      data-status={status}
      className={[
        "inline-flex shrink-0 items-center rounded-sm border-l-2 py-1 pl-2.5 pr-2.5",
        "text-label font-medium",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

/* ── THE STAT CARD ───────────────────────────────────────────────────────
   HORIZONTAL, and that is the whole point of the second pass. Stacked — badge
   row, then figure, then note — each card ran to about 150px, and three of
   them plus the title block took half the viewport before the tabs even
   started. Putting the badge beside the content instead of above it removes a
   whole row and roughly a third of the height, and it reads better: the badge
   now labels the column it sits next to rather than floating over it.

   ── HOVER, AND WHY IT IS BORDER AND FILL RATHER THAN A SHADOW ───────────
   index.css is explicit: "Tables, panels and cards use BORDERS, not shadows.
   If everything is elevated, nothing is." So the hover is the same pair #7's
   stat cards use — the border darkens and a two-points-off-white fill arrives.
   `surface-sunk` is slate-25, which keeps the muted note above 6:1, the same
   check that was run when that hover was added to the Dashboard. */
function Stat({ icon: Glyph, label, figure, note, children, tone, href }) {
  const attention = tone === "attention";
  const Tag = href ? "a" : "div";

  return (
    <Tag
      {...(href ? { href } : {})}
      className={[
        "group flex min-w-0 items-center gap-4 rounded-lg border border-line bg-surface px-4 py-3.5",
        "transition-colors duration-quick ease-out-soft",
        "hover:border-line-strong hover:bg-surface-sunk",
        href ? "focus-visible:outline-2 focus-visible:outline-focus" : "",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "inline-flex size-10 shrink-0 items-center justify-center rounded-md",
          attention
            ? "bg-st-academic-fill text-st-academic-text"
            : "bg-action-wash text-action",
        ].join(" ")}
      >
        <Glyph size={19} />
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="text-micro uppercase text-ink-muted">{label}</span>

        <span className="mt-1 min-w-0">
          {children ?? (
            <span
              className={[
                "font-mono text-h2 font-medium tabular-nums",
                attention ? "text-st-academic-text" : "text-ink",
              ].join(" ")}
            >
              {figure ?? "—"}
            </span>
          )}
        </span>

        {note && (
          <span className="mt-0.5 flex items-center gap-1 text-label text-ink-muted">
            <span className="truncate">{note}</span>
            {/* The drill-through arrives on hover only, and only where there
                is somewhere to go. A permanent chevron on all three would be
                three pieces of chrome saying the same thing — and two of them
                would be lying. */}
            {href && (
              <ChevronRightIcon
                size={12}
                className={[
                  "shrink-0 opacity-0 transition-opacity duration-instant",
                  "group-hover:opacity-100 group-focus-visible:opacity-100",
                ].join(" ")}
              />
            )}
          </span>
        )}
      </span>
    </Tag>
  );
}

export default function StudentProfileHeader({
  student,
  started,
  expected,
  onRecordChange,
}) {
  const cohort = student.cohort;
  const graduated = student.status === "graduated";
  const gone = ["withdrew", "optedtemp", "optedperm"].includes(student.status);
  const exception = ["nursing", "academic", "incomplete", "withdrawing"].includes(
    student.status,
  );

  /* The semester number this cohort's PROGRAM would print — four and five
     for Transition, the run position for everything else — or `null` while a
     Transition cohort is still on the bridge. One helper, shared with #7, #9
     and #10, so the same cohort cannot be called semester 2 here and semester
     4 one click away. */
  const shownSemester = currentSemester(cohort);

  return (
    <div className="flex flex-col gap-shell">
      <div className="min-w-0">
        {/* A back link that NAMES its destination. "Back" alone makes the
            reader remember, and a student is reached from the Dashboard queue
            as often as from the list. */}
        <a
          href="#/students"
          className={[
            "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          All students
        </a>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 items-center gap-4">
            <Monogram name={student.name} />

            <div className="min-w-0">
              {/* 24px, not the 19px `lead` variant. This is the page title of
                  the screen the page list calls the heart of the product; at
                  19px it competed with the card headings below it. */}
              <h1 className="text-h1 font-bold tracking-tight text-ink">
                {student.name}
              </h1>

              {/* ID and placement on ONE line. They were two lines and a chip
                  row, which made a four-line block out of three short facts. */}
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-ink-muted">
                <span className="font-mono text-ink-2">{student.id}</span>
                {(student.program || student.site) && (
                  <>
                    <span className="text-ink-faint">·</span>
                    <span>
                      {[student.program, student.track, student.site]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </>
                )}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <StatusChip status={student.status} />
                {student.membership === "reinstated" && (
                  <MembershipMarker
                    membership={student.membership}
                    entrySemester={student.entrySemester}
                  />
                )}
              </div>
            </div>
          </div>

          {/* ONE primary verb, because #18 is one drawer. Twelve buttons here
              would put the drawer's own first decision on the page behind it. */}
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="create" icon={null} onClick={onRecordChange}>
              Record a change
            </Button>
            <Menu
              label="More student actions"
              trigger={(props) => (
                <button
                  type="button"
                  {...props}
                  className={[
                    "inline-flex size-9 items-center justify-center rounded-field",
                    "border border-line bg-surface text-ink-muted",
                    "transition-colors duration-quick ease-out-soft",
                    "hover:border-line-strong hover:text-ink",
                  ].join(" ")}
                >
                  <span className="sr-only">More student actions</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="3" cy="8" r="1.4" fill="currentColor" />
                    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                    <circle cx="13" cy="8" r="1.4" fill="currentColor" />
                  </svg>
                </button>
              )}
            >
              <MenuItem
                onClick={() =>
                  (window.location.hash = `#/students/${student.id}/edit`)
                }
              >
                Edit student details
              </MenuItem>
              <MenuItem>Open in Progression Tracker</MenuItem>
              <MenuItem>Print record</MenuItem>
            </Menu>
          </div>
        </div>
      </div>

      {/* Three stats, not four. The fourth was "Cohort", repeating the line
          under the name six inches above — and four boxes at 1280 left each
          one too narrow for its note to fit on one row.

          `gap-3` rather than `gap-shell`: at 24px these three read as three
          separate objects, and they are three readings of one position. */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat
          icon={TermIcon}
          label="Position"
          /* The only one of the three with somewhere to go, so the only one
             that is a link. A director reading "semester 4 of 5" asks which
             cohort next, and that is one click away rather than a search. */
          href={cohort ? `#/cohorts/${cohort.id}` : undefined}
          note={
            !cohort
              ? "not yet assigned to a cohort"
              : graduated
                ? `${cohort.code} ${cohort.program} · ${cohort.when}`
                : gone
                  ? /* The semester they LEFT IN, in the program's own
                       numbering — and "the bridge" where there is no number,
                       because a Transition student who left during NUR 209
                       did not leave in a numbered semester at all. */
                    `${cohort.code} ${cohort.program} · left ${
                      shownSemester === null ? "on the bridge" : `in semester ${shownSemester}`
                    }`
                  : `${cohort.code} ${cohort.program} · ${milestoneLabel(cohort)}`
          }
          tone={exception ? "attention" : undefined}
        >
          {!cohort ? (
            <span className="text-h3 text-ink-2">Not assigned</span>
          ) : graduated ? (
            <span className="text-h3 font-medium text-ink">Complete</span>
          ) : gone ? (
            <span className="text-h3 text-ink-2">Left</span>
          ) : (
            <SemesterTrack
              semester={cohort.semester}
              of={cohort.of}
              shown={shownSemester}
            />
          )}
        </Stat>

        <Stat
          icon={CohortsIcon}
          label="Started"
          figure={started}
          note={
            student.membership === "reinstated"
              ? `joined at semester ${student.entrySemester}`
              : started
                ? "first term in this cohort"
                : "not yet assigned"
          }
        />

        <Stat
          icon={GraduatesIcon}
          label={graduated ? "Completed" : "Expected completion"}
          figure={expected}
          note={
            graduated
              ? "actual"
              : gone
                ? "no longer applies"
                : expected
                  ? "if they progress each term"
                  : "no cohort to measure against"
          }
        />
      </div>
    </div>
  );
}

import Button from "../../components/ui/Button";
import Menu, { MenuItem } from "../../components/ui/Menu";
import CohortIdentity from "../../components/cohort/CohortIdentity";
import SemesterTrack from "../../components/cohort/SemesterTrack";
import { currentSemester, milestoneLabel, semesterAt } from "../tracker/trackerData";
import { ChevronRightIcon } from "../../components/icons";

/* ============================================================================
   COHORT DETAIL HEADER — identity, the key stats, and the launchpad

   ── THE TITLE IS ON THE OPEN GROUND ─────────────────────────────────────
   #7 spent five passes proving that above an azure rail and a white header
   card, a further surface for a page title is one too many whatever colour it
   wears. #9 followed it and so does this. The identity, the back link and the
   actions sit on the slate ground; everything from the stats down is content
   and lives in the card.

   ── THE STATS ARE IN THE HEADER, NOT IN OVERVIEW ────────────────────────
   The page list puts "key stats" in this header AND gives the Overview tab
   "headcount now vs at census, progression rate, exception counts". Read
   literally that is the same three figures twice, sixty pixels apart.

   Resolved by splitting summary from analysis rather than by dropping one:

     HEADER STRIP   the four figures, and they persist across every tab —
                    so the headcount is still on screen while you read the
                    roster, and the progression rate is still there while you
                    read the semester history
     OVERVIEW TAB   what those figures are MADE OF — the exception count
                    broken into the client's own eight statuses, the census
                    record behind the denominator, the milestone in full

   That is why the strip sits above the tab bar rather than inside a panel.
   It belongs to the cohort, not to one view of it.

   ── FOUR FIGURES, AND WHY THESE FOUR ────────────────────────────────────
     Semester      where the cohort is. The one fact that used to live in a
                   worksheet's NAME, which is the whole reason this module
                   exists.
     Headcount     active now, against the frozen census figure. Never the
                   bare number: "31" says nothing and "31, of 34 at census"
                   is a fact, which #7 settled.
     Progression   or Completion, once graduated — the two are different
                   measures and the label follows the cohort's state, exactly
                   as #9's column does.
     In exception  the client's daily problem, and the only tinted figure
                   here. Same rule as #7: one warm square, and it means the
                   same thing on both screens.

   ── THE ACTIONS ARE THE MODULE'S VERBS ──────────────────────────────────
   Advance or Graduate — never both, because a cohort is either mid-program
   or finishing, and offering the wrong one invites a transition that cannot
   be undone. Which one appears is read from the cohort's own milestone rather
   than from its semester number, so a cohort held back for a term still
   offers Advance.

   Edit goes in the overflow menu. It is real and it is rare: #11 carries the
   census headcount, and a field that becomes a regulatory denominator should
   not sit one accidental click from the primary action.

   A graduated cohort offers neither verb. It is a permanent record — the
   denominator for every report after it — so the only thing left to do to it
   is correct a detail.
   ========================================================================= */

function Stat({ label, value, note, tone }) {
  return (
    <div className="min-w-0 flex-1 px-5 py-3.5">
      <p className="text-micro uppercase text-ink-muted">{label}</p>
      <div className="mt-1.5 flex items-baseline gap-1.5">{value}</div>
      {note && (
        <p
          className={[
            "mt-0.5 truncate text-data",
            tone === "attention" ? "text-st-nursing-text" : "text-ink-muted",
          ].join(" ")}
        >
          {note}
        </p>
      )}
    </div>
  );
}

const FIGURE = "font-mono text-h2 font-medium text-ink";

export default function CohortDetailHeader({
  cohort,
  exceptions,
  onAddStudents,
  onEdit,
  onAdvance,
  onGraduate,
}) {
  const graduated = cohort.status === "graduated";
  const graduating = !graduated && cohort.milestone === "Graduate";

  return (
    <div className="flex flex-col gap-shell">
      {/* BACK LINK, and it says where it goes. "Back" alone forces the reader
          to remember; a browser back button already does anonymous. It also
          has to survive arriving here from the Dashboard rather than from #9,
          which is why it names the destination instead of the history. */}
      <div>
        <a
          href="#/cohorts"
          className={[
            "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          All cohorts
        </a>

        {/* mt-3, raised from mt-1.5 on 2026-09-07. At 6px the breadcrumb read
            as a kicker attached to the identity — part of the title block
            rather than a control above it. 12px separates the two without
            making the back link float unattached. */}
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          {/* `size="lead"` puts the code at 19px. The identity is the page
              title here, where on #9 it was a row — same component, and the
              two sizes are the whole reason it takes a prop. */}
          <CohortIdentity cohort={cohort} size="lead" />

          <div className="flex shrink-0 items-center gap-2">
            {!graduated && (
              <Button variant="create" onClick={onAddStudents}>
                Add students
              </Button>
            )}

            {graduating && (
              <Button variant="action" icon={null} onClick={onGraduate}>
                Graduate cohort
              </Button>
            )}

            {!graduated && !graduating && (
              <Button variant="action" icon={null} onClick={onAdvance}>
                {milestoneLabel(cohort)}
              </Button>
            )}

            <Menu
              label="More cohort actions"
              width="w-52"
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
                  <span className="sr-only">More cohort actions</span>
                  {/* Three dots drawn inline rather than added to the icon
                      family: it is a control affordance, not a subject, and
                      the family's 1.6 stroke has no dot form. */}
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="3" cy="8" r="1.4" fill="currentColor" />
                    <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                    <circle cx="13" cy="8" r="1.4" fill="currentColor" />
                  </svg>
                </button>
              )}
            >
              <MenuItem onClick={onEdit}>Edit cohort details</MenuItem>
              <MenuItem>Open in Progression Tracker</MenuItem>
              <MenuItem>Print roster</MenuItem>
            </Menu>
          </div>
        </div>
      </div>

      {/* THE STRIP IS ITS OWN CARD, above the tabbed card. Two cards rather
          than one, because these figures outlive the tab selection — putting
          them inside the tabbed panel would make them look like part of
          Overview, which is the confusion this whole arrangement exists to
          avoid. `divide-x` gives four columns one hairline each instead of
          four bordered boxes. */}
      <div className="flex flex-wrap divide-x divide-line-soft overflow-hidden rounded-lg border border-line bg-surface">
        <Stat
          label="Semester"
          value={
            graduated ? (
              <span className="text-h3 text-ink-2">Complete</span>
            ) : (
              <SemesterTrack
                semester={cohort.semester}
                of={cohort.of}
                shown={currentSemester(cohort)}
              />
            )
          }
          note={graduated ? cohort.when : `${milestoneLabel(cohort)} · ${cohort.when}`}
        />

        <Stat
          label={graduated ? "Graduates" : "Active students"}
          value={
            <span className={FIGURE}>
              {graduated ? cohort.graduates : cohort.students}
            </span>
          }
          note={`of ${cohort.census} at census`}
        />

        <Stat
          label={graduated ? "Completion" : "Progression"}
          value={
            <span className={FIGURE}>
              {(graduated ? cohort.completion : cohort.progression) ?? "—"}
              {(graduated ? cohort.completion : cohort.progression) != null && (
                <span className="text-body text-ink-muted">%</span>
              )}
            </span>
          }
          note={
            graduated
              ? "against original intake"
              : cohort.progression == null
                ? "term still running"
                : /* The figure is the LAST CLOSED term — the running one has no
                     rate yet. It said the running semester until 2026-09-29, so
                     1226 ADN read "94%, semester 5" for its semester-4 figure. */
                  `semester ${semesterAt(cohort, cohort.semester - 1) ?? "bridge"}`
          }
        />

        <Stat
          label="With exceptions"
          value={
            <span className={FIGURE}>{graduated ? "—" : exceptions}</span>
          }
          note={
            graduated
              ? null
              : exceptions === 0
                ? "none"
                : "delayed, withdrawing or repeating"
          }
          tone={!graduated && exceptions > 0 ? "attention" : undefined}
        />

        {/* Reinstated joiners are NOT a fifth stat, and that is deliberate.
            They are not an exception and they are not a headcount — they are
            the reason the headcount and the census figure differ. So the fact
            lives on the Roster, next to the denominator arithmetic it
            explains, rather than as a number floating here with nothing
            beside it to make sense of. */}
      </div>
    </div>
  );
}

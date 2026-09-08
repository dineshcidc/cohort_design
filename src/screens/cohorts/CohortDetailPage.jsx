import { useMemo, useState } from "react";
import Tabs, { TabPanel } from "../../components/ui/Tabs";
import CohortDetailHeader from "./CohortDetailHeader";
import OverviewTab from "./tabs/OverviewTab";
import RosterTab from "./tabs/RosterTab";
import ProgressTab from "./tabs/ProgressTab";
import AddStudentsDrawer from "./AddStudentsDrawer";
import { CohortsIcon } from "../../components/icons";
import Button from "../../components/ui/Button";
import { cohortById, COHORT_DETAIL, rosterFor } from "./demoData";

/* ============================================================================
   COHORT DETAIL — screen #10

   One cohort's full picture, and the launchpad for every verb in the module.
   Reached by clicking any row on #9, and from the Dashboard's Recent Changes
   feed once that is wired.

   ── THE TAB IS IN THE URL ───────────────────────────────────────────────
   `#/cohorts/0527-rn/roster`, not local state. Three reasons, and the third is
   the one that decided it:

     · It survives a refresh, which matters because this is the first screen
       in the app with a per-record URL.
     · "Look at this cohort's roster" becomes a link someone can send. Four
       staff share one dataset and the product has no other internal
       messaging — the page list is explicit that the Dashboard queue is the
       only alerting channel there is.
     · #12 and #13 will return the reader HERE after a transition, and they
       have to land on the tab that shows what changed. A modal cannot restore
       a sibling's `useState`.

   Bare `#/cohorts/0527-rn` resolves to Overview rather than 404-ing, so a link
   without a tab still works.

   ── THREE TABS, NOT FOUR — decision D1 ──────────────────────────────────
   The page list asks for a fourth, Planned reinstatements. It is a PANEL on
   the Roster instead, because those students are next term's roster and
   belong beside this term's, because a tab empty for most of the year reads as
   broken, and because the PM's schema has nowhere to store future intent yet.
   Full argument in COHORTS.md D1 and at the panel itself.

   ── THE HEADER IS OUTSIDE THE TABBED CARD ───────────────────────────────
   Identity and the four key figures belong to the COHORT, not to a view of it,
   so they sit above the tab strip and stay put while the tabs change. That is
   also what lets Overview be an analysis rather than a repeat of the header —
   the split is summary above, breakdown inside.
   ========================================================================= */

const TABS = ["overview", "roster", "progress"];

export default function CohortDetailPage({ cohortId, tab }) {
  /* Owned by the page, not by the header, because the Roster will want a
     second way in to the same drawer and two independent open-states would
     let both render at once. */
  const [addOpen, setAddOpen] = useState(false);
  /* WHAT THE LAST TRANSITION WROTE. #12 Advance and #13 Graduate are separate
     PAGES, so their result cannot be handed over in component state — it
     arrives through sessionStorage under ONE key carrying a `kind`, and is read
     once here then cleared. Transient by nature: a reload should not
     re-announce a transition that happened before it. One key rather than two
     because only one transition can be the most recent. */
  const [transition, setTransition] = useState(() => {
    try {
      const raw = sessionStorage.getItem("easycohort:lastTransition");
      if (!raw) return null;
      sessionStorage.removeItem("easycohort:lastTransition");
      const parsed = JSON.parse(raw);
      return parsed.cohortId === cohortId ? parsed : null;
    } catch {
      return null;
    }
  });
  const cohort = cohortById(cohortId);
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;

  /* ── WHAT #14 ADDS LIVES HERE ─────────────────────────────────────────
     There is no persistence layer, so a committed add is held in page state.
     That is enough to make the whole flow real end to end — the roster grows,
     the arithmetic re-sums, the header figures move — which is what a client
     has to see to believe the screen works. It resets on reload, and that is
     the honest limit of a design prototype.

     `justAdded` carries the confirmation. See the Alert below. */
  const [added, setAdded] = useState([]);
  /* What the last commit did, for the Alert. Separate from `added` because it
     is dismissible and `added` is not — the rows stay after the message goes. */
  const [lastAdd, setLastAdd] = useState(null);

  /* Generated from the ORIGINAL cohort, never the adjusted one. `rosterFor`
     sizes its filler from `cohort.students`, so handing it a cohort whose
     count already includes the new students would invent that many MORE
     fillers and then append the real ones on top. */
  const baseRoster = useMemo(
    () => (cohort && detail ? rosterFor(cohort) : []),
    [cohort, detail],
  );

  const roster = useMemo(() => {
    if (added.length === 0) return baseRoster;
    /* Sorted back into surname order rather than appended at the end. A new
       student is a member of the cohort, not a recent event — the client's own
       sheets are surname-ordered and the row has to be where they will look
       for it tomorrow. `justAdded` is what makes it findable today. */
    return [...baseRoster, ...added].sort((a, b) =>
      a.name.split(" ").at(-1).localeCompare(b.name.split(" ").at(-1)),
    );
  }, [baseRoster, added]);

  if (!cohort || !detail) return <NotFound cohortId={cohortId} />;

  const active = TABS.includes(tab) ? tab : "overview";
  const exceptions = Object.values(detail.exceptionBreakdown).reduce(
    (sum, n) => sum + n,
    0,
  );

  /* Navigation rather than state, so the browser's own history works — Back
     returns to the previous TAB, which is what a reader who has just switched
     one expects. */
  const goTo = (key) => {
    window.location.hash = `#/cohorts/${cohort.id}/${key}`;
  };

  const tabList = [
    { key: "overview", label: "Overview" },
    { key: "roster", label: "Roster", count: roster.length },
    { key: "progress", label: "Progress by semester" },
  ];

  /* THE ADJUSTED COHORT the screen reads from. Both figures move, and they move
     by DIFFERENT amounts — active by everyone added, census only by original
     intake — which is the entire distinction #14 exists to enforce, now visible
     in the header rather than only promised in the drawer's preview. */
  const addedOriginal = added.filter((s) => s.membership === "original").length;
  const view =
    added.length === 0
      ? cohort
      : {
          ...cohort,
          students: cohort.students + added.length,
          census: cohort.census + addedOriginal,
        };

  /* ── THE COMMIT LANDS ON THE ROSTER ────────────────────────────────────
     No confirmation dialog and no toast. The confirmation is the RESULT: the
     drawer closes, the page moves to the tab that changed, the new rows are
     marked, and an Alert says what happened in one line.

     Switching tab is the important half. Committing from the header while
     Overview is showing would leave the reader looking at a screen where
     nothing visibly moved except two figures — which is how a write starts to
     feel like it might not have saved. */
  function handleAdd(students, door) {
    setAdded((prev) => [...prev.map((s) => ({ ...s, justAdded: false })), ...students]);
    setLastAdd({ count: students.length, door });
    setAddOpen(false);
    if (active !== "roster") goTo("roster");
  }

  /* ── AFTER AN ADVANCE ──────────────────────────────────────────────────
     #12 is its own page, so returning here IS the confirmation — and it lands
     on Overview rather than the Roster, because what an advance changes is the
     cohort's position and the term it just closed, not who is on the list. The
     result itself arrives via sessionStorage; see the state initialiser above.

     ⚠️ The demo does not actually move the cohort's semester. Doing so would
     mean re-deriving every figure on the screen from a mutated cohort, and
     without a persistence layer that is a simulation of a backend rather than
     a design. What IS real is the transition: the dispositions, the defaults,
     the arithmetic it writes, and the record of what was committed. The Alert
     says plainly that nothing was persisted. */

  return (
    <>
      <CohortDetailHeader
        cohort={view}
        exceptions={exceptions}
        onAddStudents={() => setAddOpen(true)}
        onAdvance={() =>
          (window.location.hash = "#/cohorts/" + cohort.id + "/advance")
        }
        onGraduate={() =>
          (window.location.hash = "#/cohorts/" + cohort.id + "/graduate")
        }
        onEdit={() =>
          (window.location.hash = `#/cohorts/${cohort.id}/edit`)
        }
      />

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <Tabs
          tabs={tabList}
          active={active}
          onChange={goTo}
          idPrefix={`cohort-${cohort.id}`}
        />

        <TabPanel idPrefix={`cohort-${cohort.id}`} tabKey={active}>
          {active === "overview" && (
            <OverviewTab
              cohort={view}
              detail={detail}
              exceptions={exceptions}
              transition={transition}
              onDismissTransition={() => setTransition(null)}
            />
          )}
          {active === "roster" && (
            <RosterTab
              cohort={view}
              detail={detail}
              roster={roster}
              lastAdd={lastAdd}
              onDismissAdd={() => setLastAdd(null)}
            />
          )}
          {active === "progress" && (
            <ProgressTab cohort={view} detail={detail} roster={roster} />
          )}
        </TabPanel>
      </section>

      {/* Keyed on the door-resetting concern: remounting per cohort means an
          unfinished selection never leaks between two cohorts opened in a
          row. */}
      <AddStudentsDrawer
        key={cohort.id}
        open={addOpen}
        onClose={() => setAddOpen(false)}
        cohort={view}
        detail={detail}
        onAdd={handleAdd}
      />
    </>
  );
}

/* ----------------------------------------------------------------------------
   NOT FOUND

   Reachable for real, not defensive boilerplate: this is the first screen with
   an ID in its URL, so a stale bookmark or a link to a cohort someone has
   since corrected lands here. It names the id it could not find, because "not
   found" without the thing that was not found leaves the reader unable to tell
   a typo from a deleted record.
   -------------------------------------------------------------------------- */
function NotFound({ cohortId }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-line bg-surface px-5 py-16 text-center">
      <span
        aria-hidden="true"
        className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
      >
        <CohortsIcon size={22} />
      </span>

      <p className="mt-4 text-h3 text-ink">That cohort could not be found</p>

      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        Nothing on this system matches{" "}
        <span className="font-mono text-ink-2">{cohortId}</span>. The link may
        be out of date.
      </p>

      <Button
        variant="create"
        icon={null}
        onClick={() => (window.location.hash = "#/cohorts")}
        className="mt-5"
      >
        Back to all cohorts
      </Button>
    </div>
  );
}

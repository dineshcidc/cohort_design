import { useEffect, useMemo, useState } from "react";
import Tabs, { TabPanel } from "../../components/ui/Tabs";
import CohortDetailHeader from "./CohortDetailHeader";
import OverviewTab from "./tabs/OverviewTab";
import RosterTab from "./tabs/RosterTab";
import ProgressTab from "./tabs/ProgressTab";
import { CohortsIcon } from "../../components/icons";
import Button from "../../components/ui/Button";
import { cohortById, COHORT_DETAIL, rosterFor } from "./demoData";
import { readAdds, peekLastAdd, clearLastAdd } from "./cohortAdds";

const TRANSITION_KEY = "easycohort:lastTransition";

/* Pure and repeatable — the CLEARING is an effect, not part of the read.

   ⚠️ This was one read-and-clear inside the `useState` initializer below until
   2026-09-10, and it was wrong in a way that only showed in development:
   `<StrictMode>` double-invokes state initializers on mount, so the first call
   returned the transition and deleted it, the second returned null, and React
   kept the second. The Advance and Graduate confirmations appeared in a
   production build and never in `npm run dev` — which is the only place this
   app is reviewed. Found while giving #14 the same channel; see cohortAdds.js
   for the longer note. */
function peekTransition(cohortId) {
  try {
    const raw = sessionStorage.getItem(TRANSITION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.cohortId === cohortId ? parsed : null;
  } catch {
    return null;
  }
}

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
  /* WHAT THE LAST TRANSITION WROTE. #12 Advance and #13 Graduate are separate
     PAGES, so their result cannot be handed over in component state — it
     arrives through sessionStorage under ONE key carrying a `kind`, read on
     mount and cleared by the effect below. Transient by nature: a reload
     should not re-announce a transition that happened before it. One key
     rather than two because only one transition can be the most recent. */
  const [transition, setTransition] = useState(() => peekTransition(cohortId));
  const cohort = cohortById(cohortId);
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;

  /* ── WHAT #14 ADDED ───────────────────────────────────────────────────
     #14 became its own PAGE on 2026-09-10, which means a committed add no
     longer arrives as a `setState` from a child — this component is REMOUNTED
     on the way back from it. So the rows come through `sessionStorage`, the
     same channel #12 and #13 already use, read once on mount.

     There is still no persistence layer and this is not the start of one: it
     is the minimum needed to make the flow real end to end across a
     navigation. The roster grows, the arithmetic re-sums, the header figures
     move — which is what a client has to see to believe the screen works. It
     resets when the tab closes, and that is the honest limit of a design file.

     `justAdded` carries the confirmation. See the Alert in RosterTab. */
  const [added] = useState(() => readAdds(cohortId));
  /* What the last commit did, for the Alert. Separate from `added` because it
     is dismissible and `added` is not — the rows stay after the message goes. */
  const [lastAdd, setLastAdd] = useState(() => peekLastAdd(cohortId));

  /* BOTH MESSAGES ARE CONSUMED HERE, not in the initialisers that read them.
     An effect runs after the state is already captured, so running twice under
     StrictMode costs nothing — and a reload still finds the keys gone. */
  useEffect(() => {
    clearLastAdd();
    try {
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch {
      /* Private browsing. The message is shown once more than it should be,
         which is not worth failing a render over. */
    }
  }, []);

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

  /* ── THE ADD LANDS ON THE ROSTER ───────────────────────────────────────
     No confirmation dialog and no toast. The confirmation is the RESULT: #14
     navigates straight to `#/cohorts/:id/roster`, the new rows are marked, and
     an Alert says what happened in one line.

     Landing on the ROSTER is the important half. Returning to Overview would
     leave the reader looking at a screen where nothing visibly moved except
     two figures — which is how a write starts to feel like it might not have
     saved. #14 owns that choice now: it is the screen that knows what it
     wrote, and the destination is in its `back`. */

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
        onAddStudents={() =>
          (window.location.hash = `#/cohorts/${cohort.id}/add-students`)
        }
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

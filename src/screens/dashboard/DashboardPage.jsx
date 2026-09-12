import DashboardHeader from "./DashboardHeader";
import StatCards from "./StatCards";
import NeedsAttention from "./NeedsAttention";
import CohortsInFlight from "./CohortsInFlight";
import RecentChanges from "./RecentChanges";

/* ============================================================================
   DASHBOARD — screen #7

   ⚠️ Read this before reviewing the figures. #7 is the one screen designed out
   of order: it sits at position 7 in the navigation, but its whole job is
   showing numbers that drill into screens 9–33, none of which exist yet. The
   agreed fix was to design the structure now and return for a NUMBERS PASS at
   #33, when every figure has a real destination. The shapes are the
   deliverable; the metric set and the values are not.

   WHO IT IS FOR. Not the secretaries — they land on the Progression Tracker by
   role, which the page list settled. This screen belongs to the Director and
   the Associate Dean, and they open it every morning. That one fact decides
   everything below.

   FOUR SECTIONS, AND NOTHING ELSE:

     1  Header         title, date, and one mark — no surface of its own
     2  Stats          four figures, each one a decision
     3  Needs attention  ·  Recent changes
     4  Cohorts in progress

   There is no chart on this screen, and that is a decision rather than an
   omission. The two figures worth plotting — progression and completion —
   move once a term, so a line through four points is a picture of almost
   nothing, and a donut of eight statuses is the client's own colour key drawn
   worse than their spreadsheet draws it. Every section here answers a question
   the Director actually asks in the morning; a chart would be the first thing
   on the page that exists to fill space.

   THE ORDER IS NOT THE TEMPLATE'S ORDER. The template puts a wall of KPI cards
   first and buries the actionable list below the fold, which says the counts
   are the point. They are not: the counts move by ones, while the queue is the
   ONLY internal alerting channel the entire product has — no email, no bell,
   no notification centre, by the page list's own commitment. Whatever the
   queue misses is missed everywhere, so it gets the weight and the width.

   SEPARATE CARDS ON THE GROUND, not one sheet with boxes inside it. Sections
   are 32px apart; pieces that belong together — the four stats, the queue
   beside the feed — are 24px apart. Hierarchy is carried by the ground showing
   between things rather than by nesting borders inside borders.

   WIDTHS. 896 / 380 at 1440, stacking to one column below 1280. The feed holds
   a narrow fixed column rather than splitting the row evenly, because the
   queue's rows are sentences and sentences need measure — a 50/50 split wraps
   every headline onto two lines to give a timestamp room it never uses.
   ========================================================================= */

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader />

      <StatCards />

      {/* EQUAL HEIGHTS, and the queue is the one that sets them. The feed's
          cell is `relative` with the panel `absolute inset-0` inside it, so
          the feed contributes NOTHING to the row's intrinsic height — the row
          is exactly as tall as the queue, and the feed scrolls to fit.

          The obvious alternative, letting both stretch, gives the row to
          whichever panel happens to be longer. That is the feed, so the queue
          would end with a band of empty white under it and the feed would
          never scroll — the scroll behaviour would exist and never run.

          Only from xl up. Below 1280 the two stack, and a stacked card with a
          height borrowed from its neighbour makes no sense. */}
      <div className="grid grid-cols-1 gap-shell xl:grid-cols-[minmax(0,1fr)_380px]">
        <NeedsAttention />

        <div className="xl:relative">
          <RecentChanges className="xl:absolute xl:inset-0" />
        </div>
      </div>

      <CohortsInFlight />
    </>
  );
}

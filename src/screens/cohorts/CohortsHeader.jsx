import Button from "../../components/ui/Button";
import { COHORTS_IN_FLIGHT } from "../dashboard/demoData";

/* ============================================================================
   COHORTS HEADER — the page's title row

   NO SURFACE OF ITS OWN, following #7's hard-won conclusion: above an azure
   rail and a white header card, a further surface here is one too many
   whatever colour it wears. Heading left, one line under it, one action right,
   on the open ground.

   ── THE RIGHT SLOT IS THE BUTTON, NOT A MARK ────────────────────────────
   #7 puts a 48px white icon tile in this position. #9 does not, and the
   difference is deliberate rather than inconsistent: the Dashboard has nothing
   to press, so a mark is the only thing that could sit there. This screen's
   whole purpose is the way into the Cohorts lifecycle, and Create is the one
   thing a person arrives here to do that no row can offer. One object on the
   right, either way — a mark AND a button would be two.

   ── THE SUMMARY LINE IS DERIVED, NEVER TYPED ────────────────────────────
   #7 learned this the expensive way and #9 inherits the lesson. Its cohort
   stat carried the note "3 graduate in December" while only two rows in the
   array actually held the Graduate milestone — inert for as long as a stat
   card and a six-row table were the only places cohorts appeared, and wrong
   the moment a second screen counted the same array. Corrected in demoData on
   2026-09-07 as part of this work.

   So this line counts the rows. It cannot drift, and when a cohort is added it
   updates itself. Same reason the date on #7 is live: a stale figure on a
   screen someone opens every morning is the fastest way to make real work look
   like a mock-up.

   ── WHY MILESTONES AND NOT A COUNT ──────────────────────────────────────
   "10 cohorts" is already on the filter strip below, where it belongs, because
   there it responds to the filters. Repeating it here would spend the one line
   of orientation this page gets on a number the eye meets again 60px lower.

   What is NOT anywhere else is what is imminent. Everything in this module is
   a term boundary — graduation happens three times a year, advancement every
   term — so "2 graduate in December, 4 advance in January" is the sentence that
   says why this screen matters this month. It is the same instinct as #7's
   stat notes: a bare count is unreadable, a count with its horizon is a fact.
   ========================================================================= */

/* Month from the milestone date rather than a second field. `when` is already
   "Dec 12" / "Jan 5", so the month is the token before the space — and one
   source for a date is one source that can be wrong, instead of two that can
   disagree. */
const MONTHS = {
  Jan: "January", Feb: "February", Mar: "March", Apr: "April",
  May: "May", Jun: "June", Jul: "July", Aug: "August",
  Sep: "September", Oct: "October", Nov: "November", Dec: "December",
};

function horizon() {
  const graduating = COHORTS_IN_FLIGHT.filter((c) => c.milestone === "Graduate");
  const advancing = COHORTS_IN_FLIGHT.filter((c) =>
    c.milestone.startsWith("Advance"),
  );

  const month = (list) => MONTHS[list[0]?.when.split(" ")[0]] ?? null;

  const parts = [];
  if (graduating.length > 0) {
    /* BA review #8, 2026-09-30 — "2 cohorts graduate in December". */
    parts.push(`${graduating.length} ${graduating.length === 1 ? "cohort graduates" : "cohorts graduate"} in ${month(graduating)}`);
  }
  if (advancing.length > 0) {
    parts.push(`${advancing.length} advance in ${month(advancing)}`);
  }
  return parts.join(" · ");
}

export default function CohortsHeader({ onCreate }) {
  return (
    <header className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <h1 className="text-h1 font-bold text-ink">Cohorts</h1>

        {/* 12px, matching #7's date line. Orientation, not a statement — and a
            smaller line under a bold one is what makes the pair read as one
            heading rather than as two separate facts. */}
        <p className="mt-1 text-label text-ink-muted">{horizon()}</p>
      </div>

      {/* `create`, not `primary`. On a list screen the heaviest object should
          be the list — a filled 44px button here out-shouted a ten-row table,
          and Create starts work rather than completing it. Full argument in
          Button.jsx. `items-start` on the header keeps this 36px control
          aligned to the heading's cap rather than floating in the middle of a
          two-line block. */}
      <Button variant="create" onClick={onCreate} className="mt-0.5 shrink-0">
        Create cohort
      </Button>
    </header>
  );
}

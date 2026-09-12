import { useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Panel from "../../components/ui/Panel";
import CohortsHeader from "./CohortsHeader";
import CohortFilters from "./CohortFilters";
import CohortsTable from "./CohortsTable";
import { CohortsIcon, SearchIcon } from "../../components/icons";
import { ALL_COHORTS, FILTERS, STATUS_LENSES } from "./demoData";

/* ============================================================================
   COHORTS LIST — screen #9

   The first screen of the Cohorts module, and the one every list after it
   copies. Full reasoning for the module lives in
   docs/05-pages-explanation/Cohorts/COHORTS.md; what matters here:

   ── WHAT THIS SCREEN IS FOR ─────────────────────────────────────────────
   "Where is every group, right now?" — and the way in to all six lifecycle
   screens. It is the index page of the client's own workbook, which is
   organised one worksheet per cohort. That IS their mental model, so this is
   the screen that has to feel familiar before it feels new.

   ── THREE SECTIONS, AND NOTHING ELSE ────────────────────────────────────
     1  Header    title, what is imminent, Create cohort
     2  Filters   the lens on the left, the five the page list names right
     3  Table     the cohorts, with the measure definition under them

   There is no stat row on this screen, and that is a decision rather than an
   omission. Every figure worth a card here — active students, cohorts in
   flight, exceptions — is already on #7, which these staff open first every
   morning. Repeating them 60px above the table they are computed FROM would
   be the template's instinct, not a reader's need. The table is the content;
   the strip above it is the only chrome it gets.

   ── ONE PANEL, NOT A TITLED CARD ────────────────────────────────────────
   The Panel carries no title. The page heading says "Cohorts" and a card
   headed "Cohorts" directly beneath it is the word twice — and it would put
   two header bands on one card, the filter strip being the second. So the
   strip is the top of the card, and the count that would have sat beside a
   title now sits INSIDE each lens segment instead — where every lens states
   its own size and the three are directly comparable.

   ── DEFAULT LENS IS "IN FLIGHT", AND IT SAYS SO ─────────────────────────
   Client Q8 settled that the system starts fresh with no history, so today
   this list is six rows. It grows by nine to twelve cohorts a year and never
   shrinks — a graduated cohort is a permanent regulatory denominator, so
   nothing is ever archived away. Within two years the unfiltered list is
   thirty rows of which six are live.

   Opening on the live six is right. Opening on them SILENTLY is not: a cohort
   list quietly excluding every graduated cohort, with nothing on screen to say
   so, is the kind of thing discovered during an audit. Hence the lens is a
   visible segmented control rather than a dropdown, and every segment carries
   its own count — so "Graduated 4" is on screen even while you are looking at
   the six in progress.
   ========================================================================= */

const NO_FILTERS = { program: null, track: null, site: null, sitting: null };

export default function CohortsListPage() {
  const [status, setStatus] = useState("flight");
  const [values, setValues] = useState(NO_FILTERS);
  const [query, setQuery] = useState("");

  /* Filtering runs over ten rows, so `useMemo` is not here for speed. It is
     here because the result feeds three things — the table, the count and the
     empty state — and recomputing it three times per render is how those three
     end up disagreeing with each other. */
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();

    return ALL_COHORTS.filter((cohort) => {
      /* No `status === "all"` escape any more — the two lenses are
         exhaustive, so every cohort is always in exactly one of them. */
      if (cohort.status !== status) return false;

      for (const { key } of FILTERS) {
        if (values[key] != null && cohort[key] !== values[key]) return false;
      }

      if (q) {
        /* Code first and deliberately: the client names cohorts by code out
           loud, so `1226` is the query they will actually type. Programme,
           track and site are matched too so that "martin" or "rn" narrows the
           list the way a person expects — but sitting is NOT, because "pm"
           would also match "programme" and a filter that matches the wrong
           thing is worse than one that matches nothing. Sitting has its own
           chip. */
        const haystack = [cohort.code, cohort.program, cohort.track, cohort.site]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [status, values, query]);

  /* Every lens's own size, so each segment can state it. Computed over the
     WHOLE set and never over the filtered result: a segment reading
     "Graduated 1" because a Site filter is on would answer a question nobody
     asked. The lens says how many cohorts are in that state; the filters then
     narrow within it. */
  const counts = useMemo(() => {
    const out = {};
    for (const lens of STATUS_LENSES)
      out[lens.key] = ALL_COHORTS.filter((c) => c.status === lens.key).length;
    return out;
  }, []);

  /* The fallback stays. It is not reachable while every cohort carries a
     status the lenses name, and it is one character of insurance against the
     day `cohort_status` gains a third value the PM has not sent us yet —
     which is an open item, not a hypothetical. */
  const inLens = counts[status] ?? ALL_COHORTS.length;
  const filtered = shown.length !== inLens;

  return (
    <>
      {/* #11 is a PAGE now, not a modal. Eight controls across three
          subjects is not a decision to interrupt someone with; it is a record
          to define, and it wants the room. Full reasoning in
          CohortFormPage.jsx. */}
      <CohortsHeader onCreate={() => (window.location.hash = "#/cohorts/new")} />

      <Panel flush>
        <CohortFilters
          status={status}
          values={values}
          query={query}
          counts={counts}
          onStatusChange={setStatus}
          onFilterChange={(key, value) =>
            setValues((v) => ({ ...v, [key]: value }))
          }
          onQueryChange={setQuery}
          onClear={() => {
            setValues(NO_FILTERS);
            setQuery("");
          }}
        />

        {shown.length > 0 ? (
          <CohortsTable cohorts={shown} status={status} />
        ) : (
          <EmptyState
            filtered={filtered}
            onClear={() => {
              setValues(NO_FILTERS);
              setQuery("");
            }}
          />
        )}
      </Panel>
    </>
  );
}

/* ----------------------------------------------------------------------------
   EMPTY STATE

   Two different situations, and answering them with one message would leave
   the reader stuck in whichever one it did not describe:

     · Filters match nothing — the rows exist, this combination does not.
       The fix is a button, so the button is here. This is the reachable case:
       four chips over ten cohorts makes contradictory combinations easy to
       assemble by accident, "PN" with "Traditional" among them.

     · The lens itself is empty — no cohort has graduated yet. Nothing is
       wrong, there is simply no history, which is exactly the state Client Q8
       describes at go-live: start fresh, nothing historical. Offering "Clear
       filters" here would be a button that changes nothing.

   Centred, generously spaced, and the glyph is the rail's own Cohorts icon
   rather than a magnifying glass or a shrug — it says which list is empty.
   -------------------------------------------------------------------------- */
function EmptyState({ filtered, onClear }) {
  const Icon = filtered ? SearchIcon : CohortsIcon;

  return (
    <div className="flex flex-col items-center px-5 py-16 text-center">
      <span
        aria-hidden="true"
        className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
      >
        <Icon size={22} />
      </span>

      <p className="mt-4 text-h3 text-ink">
        {filtered ? "No cohorts match these filters" : "No cohorts here yet"}
      </p>

      {/* `max-w-sm` because this is a sentence and sentences need measure. A
          line of explanatory copy running the full width of a 1148px card is
          the one place on this screen where the eye has to travel to read. */}
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        {filtered
          ? "Every cohort is still here — this combination just has no rows. Try widening one filter."
          : "Cohorts appear here as they are created. Graduated cohorts stay on this list permanently, because their census headcount remains the denominator for every report after them."}
      </p>

      {/* The app's light action button, minus its plus. Clear is an action, and
          the rule Button.jsx sets is that a filled tint means an action you can
          take — so it wears the same coat as Create rather than a fourth
          bespoke button style invented for one empty state. `icon={null}` is
          the documented escape hatch from the variant's default glyph. */}
      {filtered && (
        <Button variant="create" icon={null} onClick={onClear} className="mt-5">
          Clear filters
        </Button>
      )}
    </div>
  );
}

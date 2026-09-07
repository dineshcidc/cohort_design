import Menu, { MenuItem, MenuLabel, MenuSeparator } from "../../components/ui/Menu";
import { CheckIcon, ChevronDownIcon, SearchIcon } from "../../components/icons";
import { FILTERS, STATUS_LENSES } from "./demoData";

/* ============================================================================
   COHORT FILTERS — the strip above the table

   ── IT IS THE PANEL'S TOP BAND, NOT PAGE CHROME ─────────────────────────
   These controls change what ONE table shows, so they live inside that table's
   card. Sitting them on the open ground above the panel was tried first and it
   reads as page-level chrome — which implies it filters more than one section,
   and there is only one section on this screen.

   The panel below carries NO title for the same reason. The page heading
   already says "Cohorts"; a card headed "Cohorts" underneath it is the word
   twice, and it would have put two header bands on one card. So this strip is
   the top of the card, and the result count sits where a panel count would
   have — except that a count here can say "6 of 10", which a title badge
   cannot, because this number responds to the filters.

   ── STATUS IS A LENS, NOT A DROPDOWN ────────────────────────────────────
   The page list names five filters — programme, track, site, sitting, status —
   and status is deliberately not built like the other four. Two reasons:

     · It has a DEFAULT THAT MATTERS. "In flight" is the answer to the question
       staff open this screen with, and a dropdown hides its own state behind a
       click. A cohort list silently excluding every graduated cohort, with no
       visible reason, is the kind of thing that gets discovered during a
       regulatory audit.

     · It CHANGES A COLUMN. Progression and completion are different measures
       (COHORTS.md §5), and the table swaps its last numeric column with this
       control. Something that reshapes the table earns more presence than
       something that shortens it.

   So: a segmented control, always showing which of the three is active.
   `radiogroup` rather than `tablist` — these are three views of one table, not
   three panels, and there is no tabpanel for a tab to control.

   ⛔ The three lens keys are OURS, not the client's. `cohort_status` is an enum
   in the PM's schema whose values the ER diagram never shows, outstanding
   since Day 3. If the real enum has four states, this control grows a segment;
   nothing else on the screen moves. Tracked in COHORTS.md §10.2.

   ── THE FOUR ATTRIBUTE FILTERS STAY INLINE ──────────────────────────────
   The tidier pattern is one "Filters" button opening a panel with all four
   inside, and it was rejected twice over. Four staff use this screen at a desk
   and filter constantly, so inline costs one click where a panel costs two.
   And a filter the client cannot see is a filter the client believes we did
   not build — the page list promised these five by name, and a demo where you
   have to hunt for them undersells the work.

   What keeps six controls from shouting: an inactive chip shows only its LABEL
   in grey. It gains its value, an azure tint and a bolder border only once it
   is doing something. So the resting state of this bar is quiet, and every
   active filter is visibly active — which is the same rule as the status lens,
   for the same reason. A list that is hiding rows must look like it.

   ── WHY THERE IS A FIND FIELD, AND THE ARGUMENT AGAINST IT ──────────────
   The page list gives #9 filters and no search box, and gives #15 Students
   "search by name or ID" — a distinction worth respecting, because the header
   already carries a global search across students, cohorts and courses, and a
   third search path for six rows would be theatre.

   It is here anyway, narrow and scoped, for two reasons that the six demo rows
   hide. Client Q8 settled that the system starts fresh with no history, so #9
   opens at six rows — but it grows by nine to twelve cohorts a year and never
   shrinks, because a graduated cohort is a permanent regulatory denominator.
   Within two years the "All" lens is thirty rows. And the code is how the
   client names a cohort out loud, so typing `1226` is their own gesture, not
   one we are teaching them.

   It is labelled "Find a cohort" rather than "Search" so it cannot be mistaken
   for the header's global search, and it filters the visible list rather than
   querying anything.
   ========================================================================= */

/* 36px, not the 44px of a form control. These are secondary controls above
   content rather than fields being filled in, and at 44px a row of six of them
   outweighs the table underneath. Shared so a chip and the find field cannot
   drift a pixel apart. */
const CONTROL = "h-9 rounded-field text-sm";

function FilterChip({ filter, value, onChange }) {
  const active = value != null;

  return (
    <Menu
      align="left"
      width="w-52"
      label={filter.label}
      trigger={(props) => (
        <button
          type="button"
          {...props}
          className={[
            CONTROL,
            "inline-flex max-w-[220px] items-center gap-1.5 border px-3",
            "transition-colors duration-quick ease-out-soft",
            /* OUTLINED when active, not filled — corrected 2026-09-07.
               The filled azure-50 treatment this used to carry is now the
               Create button's, and two different objects in one costume 60px
               apart is a costume nobody can read. The split is by meaning:
               a FILLED tint is an action you can take, an OUTLINE is a state
               something is in. A set filter is a state. */
            active
              ? "border-action bg-surface text-action"
              : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
          ].join(" ")}
        >
          <span className={active ? "text-action" : "text-ink-muted"}>
            {filter.label}
          </span>
          {active && (
            <>
              {/* The colon does the work a second line would. "Programme: RN"
                  is one token the eye reads as a set filter; "Programme RN"
                  reads as two words and invites a second look. */}
              <span aria-hidden="true" className="-ml-1 text-action">
                :
              </span>
              <span className="truncate font-medium text-action">{value}</span>
            </>
          )}
          <ChevronDownIcon
            size={14}
            className={active ? "ml-auto text-action" : "ml-auto text-ink-faint"}
          />
        </button>
      )}
    >
      <MenuLabel>{filter.label}</MenuLabel>

      {/* "Any" rather than "All". Under a status lens already labelled "All",
          a second "All" in every dropdown would be the same word meaning two
          different things on one strip. */}
      <MenuItem
        icon={value == null ? CheckIcon : undefined}
        onClick={() => onChange(filter.key, null)}
      >
        <span className={value == null ? "font-medium text-ink" : ""}>Any</span>
      </MenuItem>

      <MenuSeparator />

      {filter.options.map((option) => (
        <MenuItem
          key={option}
          icon={value === option ? CheckIcon : undefined}
          onClick={() => onChange(filter.key, option)}
        >
          <span className={value === option ? "font-medium text-ink" : ""}>
            {option}
          </span>
        </MenuItem>
      ))}
    </Menu>
  );
}

/* ROVING TABINDEX + ARROW KEYS, and it is not optional.
   `role="radiogroup"` is the honest semantic here — three views of one table,
   with no tabpanel for a tab to control — but declaring it carries an
   obligation most segmented controls quietly break: a radio group is ONE tab
   stop, and the arrow keys move between options. Three separately-tabbable
   `role="radio"` buttons announce themselves as a radio group and then behave
   like nothing of the kind, which is worse for a screen-reader user than the
   plain buttons would have been.

   Twelve lines, and it also makes the control faster for the four people who
   live on this screen: Tab in once, then left and right. */
function StatusLens({ status, counts, onChange }) {
  const index = STATUS_LENSES.findIndex((l) => l.key === status);

  function onKeyDown(e) {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (step === 0) return;

    e.preventDefault();
    /* Wraps, which is what the pattern specifies — and the wrap is why this
       reads as a set of three rather than a slider with two ends. */
    const next = (index + step + STATUS_LENSES.length) % STATUS_LENSES.length;
    onChange(STATUS_LENSES[next].key);
    e.currentTarget.parentElement?.children[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="Show cohorts"
      className="inline-flex h-9 shrink-0 items-center gap-0.5 rounded-field bg-surface-alt p-0.5"
    >
      {STATUS_LENSES.map((lens) => {
        const active = status === lens.key;
        return (
          <button
            key={lens.key}
            type="button"
            role="radio"
            aria-checked={active}
            /* Only the checked option is tabbable, so the group is one stop in
               the page's tab order rather than three. */
            tabIndex={active ? 0 : -1}
            onKeyDown={onKeyDown}
            onClick={() => onChange(lens.key)}
            className={[
              "inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-sm whitespace-nowrap",
              "transition-colors duration-quick ease-out-soft",
              active
                ? /* White on the grey track, plus a hairline. The obvious
                     treatment — azure fill for the active segment — was
                     rejected: a solid primary block reads as a button you
                     press rather than a state you are in, and it would be the
                     third azure thing on a strip that already tints every
                     active filter. */
                  "border border-line bg-surface font-medium text-ink shadow-field"
                : "border border-transparent text-ink-muted hover:text-ink",
            ].join(" ")}
          >
            {lens.label}
            {/* THE COUNT MOVED IN HERE, 2026-09-07 — Dinesh's call, and it
                came from #15 where the lens carried counts from the start.
                It used to be a sentence at the far right of the strip ("6 of
                10 cohorts"), which put the total sixty pixels from the control
                that decides it. In the segment, each lens states its own size
                and the three are directly comparable. */}
            <span
              className={[
                "font-mono text-data",
                active ? "text-ink-2" : "text-ink-faint",
              ].join(" ")}
            >
              {counts[lens.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function CohortFilters({
  status,
  values,
  query,
  counts,
  onStatusChange,
  onFilterChange,
  onQueryChange,
  onClear,
}) {
  const activeCount =
    Object.values(values).filter((v) => v != null).length + (query ? 1 : 0);

  /* ── LENS LEFT, CONTROLS RIGHT ─────────────────────────────────────────
     Dinesh's call, 2026-09-07, and applied identically on #15. Two groups at
     opposite ends rather than one row of six controls, because the split
     matches what they do: the LENS says which set you are looking at, the
     TOOLS narrow down within it.

     The divider between them is gone with the change — two groups pushed
     apart need no rule to separate them, and the space does it better.

     The result count is gone too: it repeated what the active segment now
     says. See the note in the segment above. */
  return (
    <div className="border-b border-line-soft px-5 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
        <StatusLens status={status} counts={counts} onChange={onStatusChange} />

        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2">
        <div className="relative min-w-[170px] flex-1 sm:max-w-[240px]">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
            <SearchIcon size={15} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="Find a cohort by code, programme or site"
            placeholder="Find a cohort…"
            className={[
              CONTROL,
              "w-full border border-line bg-surface pl-9 pr-3 text-ink",
              "transition-[border-color,box-shadow] duration-quick ease-out-soft",
              "hover:border-line-strong",
              "focus:border-focus focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
        </div>

        {FILTERS.map((filter) => (
          <FilterChip
            key={filter.key}
            filter={filter}
            value={values[filter.key]}
            onChange={onFilterChange}
          />
        ))}

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className={[
              CONTROL,
              "shrink-0 px-2.5 text-ink-muted",
              "transition-colors duration-quick ease-out-soft",
              "hover:bg-surface-alt hover:text-ink",
            ].join(" ")}
          >
            Clear {activeCount === 1 ? "filter" : `${activeCount} filters`}
          </button>
        )}
        </div>
      </div>
    </div>
  );
}

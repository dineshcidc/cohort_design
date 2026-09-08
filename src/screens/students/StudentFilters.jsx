import Menu, { MenuItem, MenuLabel, MenuSeparator } from "../../components/ui/Menu";
import { CheckIcon, ChevronDownIcon, SearchIcon } from "../../components/icons";
import {
  STUDENT_FILTERS,
  STUDENT_LENSES,
  cohortFilterOptions,
} from "./demoData";

/* ============================================================================
   STUDENT FILTERS — the strip above the table

   Same shape as #9's cohort filters, deliberately. Two list screens whose
   filter bars behave differently would mean learning the app twice, and the
   reasoning that produced #9's version holds here unchanged:

     · the lens is a SEGMENTED CONTROL, not a dropdown, because it has a
       default that matters and a dropdown hides its own state
     · the result count is a SENTENCE — "40 of 251" — because on a list that
       hides rows by default, what is being withheld is the half that matters
     · an inactive chip shows only its label; an active one goes OUTLINED
       azure, because a filled tint means an action and an outline means a
       state

   ── WHAT IS DIFFERENT FROM #9, AND WHY ──────────────────────────────────
   FOUR lenses instead of three, and a real search box instead of a scoped
   find. (It was five until 2026-09-08, when "All" was removed — it duplicated
   what the other three already partition. See the note in demoData.js.)

   #9 opens on six rows; this opens on 158 of 251. At that size search is not
   a convenience, it is the primary way in — the client looks a student up by
   name or by the ID printed on their own sheet. So it takes the widest slot on
   the strip and searches BOTH name and ID.

   The cohort filter is its own control rather than one of the four, because
   its options are cohort IDENTITIES: two cohorts can share a code, so each
   option needs the qualifiers under it. That is what `hint` is for.
   ========================================================================= */

const CONTROL = "h-9 rounded-field text-sm";

function FilterChip({ label, value, options, onChange, width = "w-52" }) {
  const active = value != null;
  const selected = options.find((o) => o.value === value);

  return (
    <Menu
      align="left"
      width={width}
      label={label}
      trigger={(props) => (
        <button
          type="button"
          {...props}
          className={[
            CONTROL,
            "inline-flex max-w-[230px] items-center gap-1.5 border px-3",
            "transition-colors duration-quick ease-out-soft",
            active
              ? "border-action bg-surface text-action"
              : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
          ].join(" ")}
        >
          <span className={active ? "text-action" : "text-ink-muted"}>
            {label}
          </span>
          {active && (
            <>
              <span aria-hidden="true" className="-ml-1 text-action">
                :
              </span>
              <span className="truncate font-medium text-action">
                {selected?.label ?? value}
              </span>
            </>
          )}
          <ChevronDownIcon
            size={14}
            className={active ? "ml-auto text-action" : "ml-auto text-ink-faint"}
          />
        </button>
      )}
    >
      <MenuLabel>{label}</MenuLabel>

      <MenuItem
        icon={value == null ? CheckIcon : undefined}
        onClick={() => onChange(null)}
      >
        <span className={value == null ? "font-medium text-ink" : ""}>Any</span>
      </MenuItem>

      <MenuSeparator />

      {options.map((option) => (
        <MenuItem
          key={option.value}
          icon={value === option.value ? CheckIcon : undefined}
          onClick={() => onChange(option.value)}
          hint={undefined}
        >
          <span className={value === option.value ? "font-medium text-ink" : ""}>
            {option.label}
          </span>
          {option.hint && (
            <span className="mt-0.5 block truncate text-data text-ink-muted">
              {option.hint}
            </span>
          )}
        </MenuItem>
      ))}
    </Menu>
  );
}

function Lens({ lens, counts, onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label="Show students"
      className="inline-flex h-9 shrink-0 items-center gap-0.5 rounded-field bg-surface-alt p-0.5"
    >
      {STUDENT_LENSES.map((l, i) => {
        const active = lens === l.key;
        return (
          <button
            key={l.key}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => {
              const step =
                e.key === "ArrowRight" || e.key === "ArrowDown"
                  ? 1
                  : e.key === "ArrowLeft" || e.key === "ArrowUp"
                    ? -1
                    : 0;
              if (!step) return;
              e.preventDefault();
              const next =
                (i + step + STUDENT_LENSES.length) % STUDENT_LENSES.length;
              onChange(STUDENT_LENSES[next].key);
              e.currentTarget.parentElement?.children[next]?.focus();
            }}
            onClick={() => onChange(l.key)}
            className={[
              "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 text-sm",
              "transition-colors duration-quick ease-out-soft",
              active
                ? "border border-line bg-surface font-medium text-ink shadow-field"
                : "border border-transparent text-ink-muted hover:text-ink",
            ].join(" ")}
          >
            {l.label}
            {/* THE COUNT IS IN THE SEGMENT. #9 could leave it out — six rows,
                and the lens names told you enough. Here the counts ARE the
                information: "In exception 12" is the number the Director acts
                on, and putting it behind a click would hide the one figure
                this screen exists to surface. */}
            <span
              className={[
                "font-mono text-data",
                active ? "text-ink-2" : "text-ink-faint",
              ].join(" ")}
            >
              {counts[l.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function StudentFilters({
  lens,
  values,
  query,
  counts,
  onLensChange,
  onFilterChange,
  onQueryChange,
  onClear,
}) {
  const activeCount =
    Object.values(values).filter((v) => v != null).length + (query ? 1 : 0);

  /* ── LENS LEFT, CONTROLS RIGHT ─────────────────────────────────────────
     Dinesh's call. Two groups pushed to opposite ends rather than one row of
     eight controls reading left to right, and the split matches what they do:

       LEFT   the LENS — which set of students am I looking at
       RIGHT  the TOOLS — narrowing down within that set

     ── AND THE RESULT COUNT IS GONE ─────────────────────────────────────
     There used to be "158 students" at the far right. It was the same figure
     the Active segment already carries, sixty pixels away — the count is in
     the tab, so the sentence was the number twice.

     ⚠️ One thing goes with it: when a filter is on, nothing now states how
     MANY matched. The lens segments keep showing their own totals (which is
     right — they are what you compare), and "Clear 2 filters" is the signal
     that rows are being hidden. If the matched figure is wanted back, the
     place for it is the active segment, not a second sentence. */
  return (
    <div className="border-b border-line-soft px-5 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
        <Lens lens={lens} counts={counts} onChange={onLensChange} />

        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2">
        {/* WIDEST CONTROL IN THE GROUP. On #9 the find box was a narrow
            afterthought over six rows; here it is the primary way in to 251
            people, so it gets the room and it grows with the strip. */}
        <div className="relative min-w-[200px] flex-1 sm:max-w-[300px]">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
            <SearchIcon size={15} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="Search students by name or ID"
            placeholder="Search name or ID…"
            className={[
              CONTROL,
              "w-full border border-line bg-surface pl-9 pr-3 text-ink",
              "transition-[border-color,box-shadow] duration-quick ease-out-soft",
              "hover:border-line-strong",
              "focus:border-focus focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
        </div>

        {STUDENT_FILTERS.map((f) => (
          <FilterChip
            key={f.key}
            label={f.label}
            value={values[f.key]}
            options={f.options.map((o) => ({ value: o, label: o }))}
            onChange={(v) => onFilterChange(f.key, v)}
          />
        ))}

        <FilterChip
          label="Cohort"
          value={values.cohortId}
          options={cohortFilterOptions()}
          onChange={(v) => onFilterChange("cohortId", v)}
          width="w-64"
        />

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

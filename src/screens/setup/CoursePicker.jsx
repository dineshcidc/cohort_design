import { useEffect, useMemo, useRef, useState } from "react";
import CourseIdentity from "../../components/course/CourseIdentity";
import { SearchIcon, PlusIcon } from "../../components/icons";
import { matchesQuery } from "./courseCatalogue";
import { isNursing } from "../students/courses";

/* ============================================================================
   #46 — CHOOSING A COURSE FOR A SEMESTER
   ----------------------------------------------------------------------------
   The add half of "add / remove / reorder", and the only part of #46 that
   needed a component of its own.

   ── INLINE, NOT A DIALOG ────────────────────────────────────────────────
   🔑 `Dialog.jsx` states the rule this codebase settled on after deleting
   `Modal.jsx` and then `Drawer.jsx`: "the only surviving interruption is one
   that REPORTS". A dialog is for an outcome — short, read once, dismissed.
   Choosing a course is not an outcome, and it fails the test in a way that is
   specific rather than doctrinal:

     the question being answered is "does this semester have room for another
     four credits", and the answer is the TOTAL ROW of the table this panel
     opens underneath

   A modal would cover that table with a backdrop. So the picker opens in
   place, the semester's courses and its Total stay on screen above it, and
   the credits move as soon as a course is added. Nothing is hidden by the
   control that changes it.

   ── THE WHOLE CATALOGUE, WITH REASONS ───────────────────────────────────
   Courses that cannot be chosen are shown greyed with the reason, never
   filtered out — `pickable()` carries the reason and the note there explains
   why. A person hunting BIO 201 needs to be told it is already in semester 1,
   not left to conclude the catalogue lost it.

   ── AND IT IS GROUPED NURSING / ACADEMIC ────────────────────────────────
   The page list asks for "nursing courses for this semester" and "required
   academic courses for this semester" as two lines, and this is where that
   belongs — NOT in the semester table.

   Splitting the table would cost two things the table is for: its Total row
   is their document's own Total, which is one row per semester and not two;
   and the row order in that table IS #8's column order, which a split would
   make impossible to read. The distinction still has to be visible somewhere,
   and the moment it actually decides something is the moment you are choosing
   — a nursing course repeats the semester on a failure, an academic one does
   not. So the picker groups, and the table marks.
   ========================================================================= */

function Group({ label, count, children }) {
  return (
    <div>
      <p className="flex items-baseline gap-2 border-b border-line-soft px-3.5 py-2 text-micro font-medium uppercase text-ink-muted">
        {label}
        <span className="font-mono text-ink-faint">{count}</span>
      </p>
      <ul>{children}</ul>
    </div>
  );
}

function Row({ course, onAdd }) {
  const blocked = !!course.blocked;

  return (
    <li className="border-b border-line-soft last:border-b-0">
      <div
        className={[
          "flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3.5 py-2.5",
          blocked ? "opacity-60" : "",
        ].join(" ")}
      >
        <span className="min-w-0 flex-1 basis-[180px]">
          <CourseIdentity code={course.code} name={course.name} />
        </span>

        {/* The two figures a person weighs a semester's load with, and the
            two the Total row above is about to change. */}
        <span className="shrink-0 font-mono text-data tabular-nums text-ink-2">
          {course.credits} cr · {course.weekly} hrs
        </span>

        {blocked ? (
          <span className="shrink-0 text-data text-ink-muted">
            {course.blocked}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onAdd(course.code)}
            className={[
              "inline-flex shrink-0 items-center gap-1 rounded-field px-2.5 py-1.5",
              "border border-action-edge bg-action-wash text-sm font-medium text-action",
              "transition-colors duration-quick ease-out-soft",
              "hover:border-action hover:bg-azure-100 active:bg-action-edge",
              "focus-visible:shadow-focus-ring focus-visible:outline-none",
            ].join(" ")}
          >
            <PlusIcon size={14} />
            Add
          </button>
        )}
      </div>
    </li>
  );
}

export default function CoursePicker({ courses, semester, onAdd, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  /* Focus the search, not the panel. The person who opened this already knows
     which course they want — the same reason `Dialog` moves focus to the
     first real control rather than to the panel itself. */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const found = useMemo(
    () => courses.filter((c) => matchesQuery(c, query)),
    [courses, query],
  );

  const nursing = found.filter((c) => isNursing(c.code));
  const academic = found.filter((c) => !isNursing(c.code));

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      className="overflow-hidden rounded-lg border border-action-edge bg-surface shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-line-soft bg-action-wash px-3.5 py-3">
        <p className="text-sm font-medium text-ink">
          Add a course to semester {semester}
        </p>

        <label className="relative ml-auto w-full min-w-[180px] sm:w-64">
          <span className="sr-only">Search the catalogue</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-faint"
          >
            <SearchIcon size={16} />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Code or title"
            className={[
              "h-9 w-full rounded-field border pl-9 pr-3 text-sm",
              "border-line-soft bg-surface text-ink placeholder:text-ink-faint",
              "transition-colors duration-quick ease-out-soft",
              "hover:border-line",
              "focus:border-action focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
        </label>

        <button
          type="button"
          onClick={onClose}
          className={[
            "shrink-0 rounded-field px-2.5 py-1.5 text-sm font-medium text-ink-muted",
            "transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
            "focus-visible:shadow-focus-ring focus-visible:outline-none",
          ].join(" ")}
        >
          Done
        </button>
      </div>

      <div className="max-h-[320px] overflow-y-auto">
        {found.length === 0 ? (
          /* The catalogue is fifteen courses, so a search finding nothing
             means the course does not exist — and the only place to make one
             is #48. Saying so beats an empty box. */
          <p className="px-3.5 py-6 text-center text-sm text-ink-muted">
            No course matches &ldquo;{query.trim()}&rdquo;. The catalogue holds{" "}
            {courses.length} courses — a new one is added on the Course
            catalogue screen.
          </p>
        ) : (
          <>
            {nursing.length > 0 && (
              <Group label="Nursing" count={nursing.length}>
                {nursing.map((c) => (
                  <Row key={c.code} course={c} onAdd={onAdd} />
                ))}
              </Group>
            )}
            {academic.length > 0 && (
              <Group label="Academic" count={academic.length}>
                {academic.map((c) => (
                  <Row key={c.code} course={c} onAdd={onAdd} />
                ))}
              </Group>
            )}
          </>
        )}
      </div>
    </div>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "../icons";
import { fieldClass } from "./Field";

/* ----------------------------------------------------------------------------
   Select — a custom listbox, replacing the native <select>

   Dinesh's call at #11. A native select is the one control in a form that
   cannot be designed: its closed state ignores most styling on Windows, its
   open list is drawn by the OS at the OS's own size, and it can carry neither
   the FILLED/EMPTY distinction the rest of this form uses nor a second line of
   text per option. On a screen whose whole job is choosing among the client's
   own vocabulary — programme, track, site, sitting, term — that list is
   content, not chrome.

   ── IT IS THE SELECT-ONLY COMBOBOX PATTERN ──────────────────────────────
   Not a div with a click handler. Rewriting a native control means owing
   everything the native one gave away for free, so:

     · the trigger is `role="combobox"` with `aria-expanded`, `aria-controls`
       and, while open, `aria-activedescendant` pointing at the highlighted
       option
     · the panel is `role="listbox"`, each row `role="option"` with
       `aria-selected`
     · FOCUS NEVER LEAVES THE TRIGGER. The arrow keys move a highlight, not
       the focus ring — which is what lets `aria-activedescendant` announce
       the option while the reader stays on the control they opened
     · Enter or Space opens; Up/Down move; Enter or Space commits; Escape
       closes without committing and Tab closes AND commits nothing; Home and
       End jump; typing a letter jumps to the next option starting with it

   That last one matters more than it sounds. A native select lets you type
   "M" to reach Martin, and a custom one that drops the behaviour feels broken
   to anyone who has used a form before.

   ── THE HIGHLIGHT AND THE SELECTION ARE DIFFERENT THINGS ────────────────
   The selected option carries a tick and azure text — it is what the field
   holds. The highlighted option carries a grey ground — it is where the
   keyboard is. Drawing both the same way makes arrow-keying feel like it is
   changing the value with every press.

   ── GROUPS ──────────────────────────────────────────────────────────────
   Term lists run to 27 options across nine years, and a flat scroll of those
   is unreadable. An option may carry `group`, and a heading is drawn whenever
   it changes. The headings are `role="presentation"` so they never become
   options a keyboard can land on.
   -------------------------------------------------------------------------- */

export default function Select({
  id,
  value,
  onChange,
  options,
  placeholder = "Choose…",
  disabled = false,
  invalid = false,
  /* Rendered under the chosen value in the closed trigger, in the same muted
     tone the option list uses. For "RN — 5 semesters" the hint is the part
     that stops a reader having to remember the programme lengths. */
  showHint = false,
  "aria-describedby": describedBy,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const triggerRef = useRef(null);
  const typeahead = useRef({ term: "", at: 0 });
  const autoId = useId();
  const listId = `${id ?? autoId}-listbox`;

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const filled = !!selected;

  /* Opening puts the highlight on the CURRENT value, not at the top. Landing
     on the first option would mean one careless Enter silently replaces a
     chosen value with whatever happens to sort first. */
  function openList() {
    if (disabled) return;
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }

  function commit(index) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  /* Keeps the highlight in view when it is driven by the keyboard. `block:
     nearest` rather than `center` so a single Down does not jump the list
     under the reader. */
  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function move(delta) {
    setActive((i) => {
      const next = i + delta;
      if (next < 0) return options.length - 1;
      if (next >= options.length) return 0;
      return next;
    });
  }

  function onKeyDown(e) {
    if (disabled) return;

    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setOpen(false);
        return;
      case "Tab":
        /* Closes and commits nothing — Tab means "I am done here", and a
           value changed on the way out is a value nobody chose. */
        setOpen(false);
        return;
      case "ArrowDown":
        e.preventDefault();
        move(1);
        return;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        return;
      case "Home":
        e.preventDefault();
        setActive(0);
        return;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        commit(active);
        return;
      default:
        break;
    }

    /* Typeahead. Consecutive keystrokes within a second build a search term,
       so "ma" reaches Martin rather than cycling M-options. */
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      const t = typeahead.current;
      t.term = now - t.at < 1000 ? t.term + e.key : e.key;
      t.at = now;

      const term = t.term.toLowerCase();
      const from = t.term.length === 1 ? active + 1 : active;
      for (let n = 0; n < options.length; n += 1) {
        const i = (from + n + options.length) % options.length;
        if (options[i].label.toLowerCase().startsWith(term)) {
          setActive(i);
          break;
        }
      }
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={[
          fieldClass({ filled, invalid }),
          "flex items-center gap-2 pr-2.5",
          open ? "border-action bg-surface shadow-focus-ring" : "",
        ].join(" ")}
      >
        <span className="min-w-0 flex-1 truncate">
          {selected ? (
            <>
              {selected.label}
              {showHint && selected.hint && (
                <span className="ml-1.5 font-normal text-ink-muted">
                  {selected.hint}
                </span>
              )}
            </>
          ) : (
            placeholder
          )}
        </span>

        <ChevronDownIcon
          size={15}
          className={[
            "shrink-0 transition-transform duration-quick ease-out-soft",
            open ? "rotate-180 text-action" : "text-ink-faint",
          ].join(" ")}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={placeholder}
          /* 288px is about eight rows — enough that a nine-year term list
             reads as scrollable rather than truncated, and short enough that
             it does not cover the field below on a laptop. */
          className={[
            "absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-72 overflow-y-auto",
            "rounded-lg border border-line bg-surface p-1 shadow-dropdown",
          ].join(" ")}
        >
          {options.map((option, i) => {
            const isSelected = option.value === value;
            const isActive = i === active;
            const newGroup = option.group && option.group !== options[i - 1]?.group;

            return (
              <div key={option.value}>
                {newGroup && (
                  <p
                    role="presentation"
                    className="px-2.5 pb-1 pt-2 text-micro uppercase text-ink-muted"
                  >
                    {option.group}
                  </p>
                )}

                <div
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => commit(i)}
                  onMouseEnter={() => setActive(i)}
                  className={[
                    "flex cursor-pointer items-start gap-2 rounded-md px-2.5 py-2 text-sm",
                    /* Selection is azure and a tick; the keyboard highlight is
                       a grey ground. Two states, two treatments — otherwise
                       arrow-keying looks like it is committing. */
                    isActive ? "bg-surface-alt" : "",
                    isSelected ? "text-action" : "text-ink-2",
                  ].join(" ")}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className={["block truncate", isSelected ? "font-medium" : ""].join(" ")}
                    >
                      {option.label}
                    </span>
                    {option.hint && (
                      <span className="mt-0.5 block truncate text-data text-ink-muted">
                        {option.hint}
                      </span>
                    )}
                  </span>

                  <span className="mt-0.5 shrink-0">
                    {isSelected ? (
                      <CheckIcon size={15} className="text-action" />
                    ) : (
                      /* Holds the tick's width so labels do not shift by 15px
                         when the selection moves. */
                      <span className="block size-[15px]" aria-hidden="true" />
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

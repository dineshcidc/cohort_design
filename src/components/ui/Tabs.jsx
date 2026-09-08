import { useRef } from "react";

/* ----------------------------------------------------------------------------
   Tabs

   Built at #10, which is the first screen with tabs. #16 Student Profile has
   four of its own and #10 gains a third when Progress by semester is designed,
   so it is factored out now rather than written three times.

   ── UNDERLINE, NOT PILLS ────────────────────────────────────────────────
   The active tab is marked by a 2px azure rule sitting on the panel's own
   hairline, and the label goes from ink-muted to ink. Pills were tried and
   rejected: a filled pill is the treatment Button now reserves for "an action
   you can take", and a tab is a place you are, not a thing you do. Two objects
   in one costume again — the same mistake the filter chips had to be pulled
   out of.

   The rule lands ON the border rather than above it, so the border reads as
   one continuous line with a segment lit. Floating it clear of the line makes
   the tab strip look like a separate widget dropped onto the card.

   ── THE COUNT SITS IN THE TAB ───────────────────────────────────────────
   "Roster 31" earns its place because the number is the reason to open it.
   It is a plain figure rather than a badge, for the reason Panel already
   settled: a pill here reads as a notification, and this product has decided
   it has none.

   ── KEYBOARD ────────────────────────────────────────────────────────────
   `tablist` obliges the same contract `radiogroup` does, and for the same
   reason #9's status lens had to honour it: declaring the role and then
   behaving like three unrelated buttons is worse for a screen-reader user
   than plain buttons would have been. So — ONE tab stop via roving tabindex,
   left/right to move, Home/End to jump. Activation follows focus, which is
   correct for tabs whose panels are already rendered and cheap.
   -------------------------------------------------------------------------- */

export default function Tabs({ tabs, active, onChange, idPrefix }) {
  const stripRef = useRef(null);

  function onKeyDown(e) {
    const index = tabs.findIndex((t) => t.key === active);
    let next = null;

    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next == null) return;

    e.preventDefault();
    onChange(tabs[next].key);
    stripRef.current?.children[next]?.focus();
  }

  return (
    <div
      ref={stripRef}
      role="tablist"
      aria-label="Cohort sections"
      onKeyDown={onKeyDown}
      /* `-mb-px` pulls the strip down so its own bottom border overlaps the
         container's, letting the active rule replace that hairline instead of
         stacking a second line beneath it. */
      className="-mb-px flex items-center gap-1 overflow-x-auto border-b border-line px-5"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.key}`}
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel-${tab.key}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.key)}
            className={[
              /* Raised from pb-3 pt-3.5 on 2026-09-08. The strip read as a
                 label row rather than a control row — a tab is a target, and
                 at 12px of padding it was the shortest one on the page.
                 Shared with #10 on purpose: one tab height in the app. */
              "inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 pb-4 pt-4.5",
              /* The 2px rule is a bottom border on the button itself, so it is
                 exactly as wide as the label plus its padding. A pseudo-element
                 stretched across the tab would light the gaps too. */
              "border-b-2 text-sm transition-colors duration-quick ease-out-soft",
              isActive
                ? "border-action font-medium text-ink"
                : "border-transparent text-ink-muted hover:border-line-strong hover:text-ink",
              /* Inward, because the strip's own overflow would clip an outward
                 ring on the first and last tab. */
              "focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2",
            ].join(" ")}
          >
            {tab.label}
            {tab.count != null && (
              <span
                className={[
                  "font-mono text-data",
                  isActive ? "text-ink-2" : "text-ink-faint",
                ].join(" ")}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* Rendered for the active tab only. Keeping all three mounted would mean the
   Roster's 36 rows stay in the accessibility tree while the reader is on
   Overview, which is exactly the noise `aria-hidden` exists to prevent — and
   `tabIndex={0}` makes the panel itself focusable, so a keyboard user landing
   from the strip arrives inside the content rather than past it. */
export function TabPanel({ idPrefix, tabKey, children }) {
  return (
    <div
      role="tabpanel"
      id={`${idPrefix}-panel-${tabKey}`}
      aria-labelledby={`${idPrefix}-tab-${tabKey}`}
      tabIndex={0}
      className="focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2"
    >
      {children}
    </div>
  );
}

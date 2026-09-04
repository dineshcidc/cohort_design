import Panel from "../../components/ui/Panel";
import { RECENT_CHANGES, STATUS_TOKENS } from "./demoData";

/* ============================================================================
   RECENT CHANGES

   Four people share one dataset, so the honest question this panel answers is
   "what did somebody else change while I was not looking" — which is why every
   row names the person who made the change. A feed without an actor is trivia,
   and trivia is exactly the kind of section that gets added to fill a column.

   It sits in the narrow right-hand column because it is READING, not work.
   Nothing here is ever a task; if something were, it would belong in the queue
   instead — and by the product's own rule there is nowhere else it could go.

   SAME MARKER AS THE QUEUE, one size down: a status dot in its own pale halo.
   Two different visual languages for the client's eight colours on one screen
   would mean staff learning the palette twice.

   ⚠️ NO "VIEW ALL", DELIBERATELY. #65 Audit Log was deferred out of Phase 1,
   so that link would point at nothing. Each row goes to that student's own
   timeline (#16) instead — which is exactly where the deferral said the
   history users actually need would live. If the Audit Log ever returns, this
   panel gains a link and nothing else about it changes.

   ── HEIGHT, revised 2026-09-04 ───────────────────────────────────────────
   The queue beside it sets the height of the row and this panel scrolls
   inside it, rather than the two cards ending at different points. The feed
   is the right one to scroll: it is a rolling list with no natural end, while
   the queue is a finite set of things that must all be visible — a queue you
   have to scroll to see the bottom of is a queue that hides work.

   THE SCROLLBAR IS HIDDEN, on Dinesh's call, 2026-09-04. `index.css` hides
   bars app-wide and warns that anything scrolling in a direction the user
   cannot guess should opt back in — the bar is otherwise the only passive
   signal that there is more below. This panel can safely decline that opt-in
   for one specific reason: its height is set by the queue beside it, which
   never lands on an exact multiple of a row, so the bottom row is ALWAYS cut
   through the middle by the card's edge. A half-visible row is the same
   signal a scrollbar gives, made out of the content itself.

   Wheel and trackpad still work — hiding the bar hides the indicator, not the
   behaviour.

   ⚠️ CORRECTED 2026-09-04. This paragraph used to also claim arrow keys,
   Page Up/Down and Home/End, and that "the container keeps its keyboard
   focusability". It does not: a plain div with `overflow-y-auto` and no
   `tabIndex` is not in the tab order in any browser, so there is no way to put
   focus on it and press a key. What actually carries the keyboard here is that
   EVERY ROW IS A LINK — tabbing walks them and the browser scrolls each one
   into view, so nothing in the feed is unreachable. The scroll behaviour is
   fine; the reason given for it was wrong.

   `tabIndex={0}` on the container would make the old claim true, and it is
   deliberately not being added: it buys a keyboard user a second route to
   content the tab order already reaches, and charges every keyboard user a
   dead tab stop before the first row to do it. Worth revisiting only if a
   future version of this panel holds rows that are not links.

   ⚠️ That reasoning is specific to this panel, and does NOT transfer to the
   Progression Tracker. There the hidden thing is 40+ course columns running
   off to the RIGHT, with no cut row to hint at them — which is exactly why
   `scrollbar-visible` exists and why #8 must use it.
   ========================================================================= */

export default function RecentChanges({ className = "" }) {
  return (
    <Panel
      title="Recent changes"
      flush
      className={className}
      bodyClassName="overflow-y-auto"
    >
      <ul className="flex flex-col">
        {RECENT_CHANGES.map((change) => {
          const tokens = STATUS_TOKENS[change.status];

          return (
            <li key={change.id} className="border-b border-line-soft last:border-b-0">
              <a
                href="#/students"
                className={[
                  "flex items-start gap-3 px-5 py-3.5",
                  "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "mt-1.5 size-1.5 shrink-0 rounded-full ring-[3px]",
                    tokens.edge,
                    tokens.ring,
                  ].join(" ")}
                />

                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="truncate text-sm font-medium text-ink">
                      {change.student}
                    </span>
                    <span className="ml-auto shrink-0 font-mono text-data text-ink-muted">
                      {change.when}
                    </span>
                  </span>

                  <span className="mt-0.5 block truncate text-sm text-ink-2">
                    {change.event}
                  </span>

                  <span className="mt-0.5 block truncate text-label text-ink-muted">
                    {change.context} · {change.by}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

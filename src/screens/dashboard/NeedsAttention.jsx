import Panel from "../../components/ui/Panel";
import { ChevronRightIcon, ClockIcon, CheckCircleIcon } from "../../components/icons";
import { openAttentionItems, STATUS_TOKENS } from "./demoData";

/* ============================================================================
   NEEDS ATTENTION — the queue, and the reason this screen exists

   The page list made one commitment that lands entirely on this component:
   internal alerting means THIS QUEUE AND NOTHING ELSE. No email, no push, no
   notification centre, no bell with a badge. Whatever this panel misses is
   missed everywhere in the product.

   That is why it is the largest thing on the screen and why it sits first
   under the stats, left, at two-thirds width — not because a dashboard is
   supposed to have a list on the left.

   Three decisions inside it:

   1. ROWS ARE SENTENCES. "4 Incomplete grades reach their deadline within 7
      days" needs no decoding. The template row is a badge reading INCOMPLETE
      beside the number 4, which is a puzzle the reader has to solve. It also
      means every row NAMES its status in words, which is how this satisfies
      the design system's rule that colour is never the only signal.

   2. THE MARKER IS A DOT IN A HALO, using two of the client's three status
      tokens — the saturated edge for the dot, the pale fill for the ring
      around it. Staff already read these eight colours fluently in their
      spreadsheet, so the queue costs them nothing to learn. A 3px stripe was
      the first pass; it reads as a table rule rather than as a status.

   3. ORDERED BY URGENCY, NOT GROUPED BY TYPE. Grouping by category means
      reading the whole panel to find what is due Friday. Dated rows rise;
      undated work sits below them.

   The EMPTY STATE is built, not described. In a four-person college most weeks
   are quiet, so "nothing needs you" is a state these two people will see more
   often than a full queue — and it is the state most prototypes skip.

   IT IS A REAL LIST, corrected 2026-09-04. The rows were bare links in a flex
   div, so a screen reader announced six unrelated links with no count and no
   boundaries between them — while Recent changes, the panel beside it, was
   already a proper ul/li. That is the wrong way round for the product's only
   alerting channel: "list, 5 items" IS the summary a non-visual user gets of
   how much is waiting, and it was the panel that matters that went without it.
   ========================================================================= */

/* Flip to true to review the empty state. */
const DEMO_EMPTY = false;

function QueueRow({ item }) {
  const tokens = STATUS_TOKENS[item.status];

  return (
    <li className="border-b border-line-soft last:border-b-0">
      <a
        href={item.href}
        className={[
          "group flex items-start gap-3.5 px-5 py-4",
          "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className={[
            "mt-2 size-2 shrink-0 rounded-full ring-4",
            tokens.edge,
            tokens.ring,
          ].join(" ")}
        />

        <span className="min-w-0 flex-1">
          <span className="block text-body font-medium text-ink">
            {item.headline}
          </span>
          <span className="mt-1 block truncate text-sm text-ink-muted">
            {item.detail}
          </span>
        </span>

        {item.due && (
          <span
            className={[
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1",
              "font-mono text-data whitespace-nowrap",
              /* Urgency is the APP's voice, not a student's state, so it wears a
                 system colour. The client's palette stays on the dot. */
              item.urgent
                ? "bg-danger-50 text-danger-600"
                : "bg-surface-alt text-ink-2",
            ].join(" ")}
          >
            <ClockIcon size={13} className="shrink-0" />
            {item.due}
          </span>
        )}

        <ChevronRightIcon
          size={16}
          className={[
            "mt-1 shrink-0 text-ink-faint transition-colors duration-instant",
            "group-hover:text-action",
          ].join(" ")}
        />
      </a>
    </li>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2.5 px-6 py-16 text-center">
      {/* Drawn in the PRIMARY, not in green. The status palette's green means
          "opted out permanently" — borrowing it for "all clear" would put a
          student's state on a screen-level message. */}
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-action-wash text-action">
        <CheckCircleIcon size={24} />
      </span>
      <p className="text-h3 text-ink">Nothing needs your attention</p>
      <p className="max-w-[44ch] text-sm text-ink-muted">
        Deadlines, withdrawals in process and planned reinstatements appear here
        on their own. There is nothing to go and check.
      </p>
    </div>
  );
}

export default function NeedsAttention() {
  const items = DEMO_EMPTY ? [] : openAttentionItems();

  return (
    <Panel title="Needs attention" count={items.length || null} flush>
      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="flex flex-col">
          {items.map((item) => (
            <QueueRow key={item.id} item={item} />
          ))}
        </ul>
      )}
    </Panel>
  );
}

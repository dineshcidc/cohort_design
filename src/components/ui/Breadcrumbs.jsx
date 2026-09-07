import { ChevronRightIcon } from "../icons";

/* ----------------------------------------------------------------------------
   Breadcrumbs

   Built at #11, which is the first screen that is genuinely THREE levels deep:
   all cohorts → this cohort → editing it. #10 keeps its single "All cohorts"
   back link, and that is not an inconsistency — a two-level trail where the
   second item is the page you are already on is a back link with extra
   punctuation.

   ── THE LAST CRUMB IS NOT A LINK ────────────────────────────────────────
   It is the page you are on, marked `aria-current="page"`. A link to here
   would do nothing, and a trail whose last item looks clickable teaches
   people that crumbs are unreliable.

   ── IT REPLACES THE PAGE TITLE'S JOB, NOT THE TITLE ─────────────────────
   The trail says where you are in the structure; the h1 below says what this
   screen is. Both, because arriving at `#/cohorts/0527-rn/edit` from a
   bookmark gives you no history to go back through — the trail is the only
   way up.
   -------------------------------------------------------------------------- */

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1">
              {i > 0 && (
                <ChevronRightIcon
                  size={13}
                  className="shrink-0 text-ink-faint"
                  aria-hidden="true"
                />
              )}

              {last || !item.href ? (
                <span
                  aria-current={last ? "page" : undefined}
                  className="px-1 py-1 text-label font-medium text-ink"
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className={[
                    "rounded-md px-1 py-1 text-label text-ink-muted",
                    "transition-colors duration-quick ease-out-soft",
                    "hover:bg-surface-alt hover:text-ink",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

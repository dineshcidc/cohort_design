import { useEffect, useState } from "react";
import Wordmark, { Mark } from "../ui/Wordmark";
import { ChevronDownIcon } from "../icons";
import { NAV } from "../../config/navigation";

/* ============================================================================
   SIDEBAR — a floating rail, not a wall
   ----------------------------------------------------------------------------
   THE DIRECTION. The default admin shell is a dark column flush to the left
   edge, a header flush along the top, and content filling whatever is left.
   It is everywhere, it is fine, and it is instantly datable.

   This is three floating cards on the cool slate ground instead — an azure
   rail, a header, a content sheet, each with its own corner radius and a gap
   of ground showing between them. That does two things at once: it is the
   language the sign-in page already established (a rounded card floating in a
   frame), so the app feels like the page you signed in from; and the rail
   reads as an object you could pick up rather than an edge of the window.

   THE ACTIVE STATE is the detail worth arguing about. The obvious moves are a
   left-edge stripe (dated) or a lighter azure plate (weak at this size). This
   uses neither: the selected item's plate is PURE WHITE and its icon flips to
   azure.

   ⚠️ It was the GROUND colour until 2026-09-04 — a literal punch-through, the
   rail appearing to open onto the page behind it. That worked while the ground
   was warm sand and clearly distinct from white. Once the ground became cool
   near-white (slate-50, #F6F7F9) the plate and white were nearly the same
   value, so the metaphor stopped paying for itself. Dinesh's call: go to white
   outright and let it read as a LIFT rather than a hole.

   That is doing real work, not just looking different:

     · it is the highest-contrast plate available — white is 7.95:1 on the
       rail's lit top where the old ground plate gives 7.41, and the azure
       label on it holds 6.69
     · a lift is the correct metaphor for an active item: it sits above the
       page rather than continuing it
     · it survives greyscale printing and a monochrome monitor, because the
       difference is VALUE, not hue

   DENSITY. Rows are 36px with 18px icons and 12px labels. The first pass ran
   44px/20px/13.5px, which is the comfortable default for a nav that is the
   whole page — and too loose for a rail that is chrome beside a dense grid.
   Eight rows at 36px read as one compact object; at 44px they read as a list.

   COLLAPSED IS THE DEFAULT because it is what gives the Progression Tracker
   its width — 68px of chrome instead of 248px, on a grid that has to show 40+
   course columns. Expanding is a deliberate, temporary act.

   Which means the tooltips are not a nicety, they are the labels. An icon-only
   rail without them is a memory test. They appear on hover AND on keyboard
   focus, because a keyboard user needs the label more than a mouse user does.
   ========================================================================= */

/* Tooltips must escape the rail to be readable, so the scroll container that
   would clip them is only applied when the rail is expanded — which is exactly
   when tooltips are not needed, because the labels are visible. The eight
   collapsed rows always fit without scrolling. */
function railScroll(collapsed) {
  return collapsed ? "" : "overflow-y-auto";
}

function Tooltip({ children }) {
  return (
    <span
      role="tooltip"
      className={[
        "pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2",
        "whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1.5",
        "text-label text-slate-0 shadow-dropdown",
        "opacity-0 transition-opacity duration-quick ease-out-soft",
        "group-hover:opacity-100 group-focus-visible:opacity-100",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

/* ── 🔑 THREE PLATES, NOT TWO — 2026-09-15, Dinesh ───────────────────────
   The rail had one active look — the white plate — and it sat on the PARENT
   even when the page was one of its children. So on `#/setup/courses` the
   rail's brightest object was Setup, and Course catalogue, the row that
   actually was the page, wore a dim wash underneath it. The eye went to the
   section and the answer was in the submenu.

   Dinesh's call, and it is the right one: the white plate belongs to WHATEVER
   ROW IS THE PAGE, parent or child, and a parent whose child is the page
   steps down to a light wash meaning "the section you are in".

     white   this row IS the page                bg-surface, azure ink
     light   the page is one of its children     white/15, white ink
     none    neither                              azure-100 ink

   That makes one active language instead of two competing ones, and it reads
   correctly at a glance: brightest = where you are, lit = where that sits.

   ⚠️ COLLAPSED IS ALWAYS WHITE. The children are not rendered in the 68px
   rail, so a light plate there would be a downgrade pointing at nothing — the
   parent is the only mark available and it has to carry the full weight. */
const PLATE = {
  /* WAS the page ground (a literal punch-through: the plate was the same
     value as the page beyond the rail). Pure WHITE since 2026-09-04.

     It is no longer a punch-through but a LIFT, and that is the better read:
     white is a step brighter than the ground, so the active item sits above
     the page rather than continuing it — which is what an active state should
     do. Measured on the rail's lit top: white 7.95:1 against the ground
     plate's 7.41. The azure label on it holds 6.69. */
  white: "bg-surface text-action",
  /* A step above the inactive hover (white/10) so that resting here never
     reads as "my cursor is on this row", and below the white plate by a long
     way so the two are never confused. */
  light: "bg-white/15 text-slate-0 hover:bg-white/20",
  none: "text-azure-100 hover:bg-white/10 hover:text-slate-0",
};

function NavRow({ item, plate, collapsed, open, onToggleOpen }) {
  const Icon = item.icon;
  const subId = `${item.id}-submenu`;

  /* ── 🔑 THE WHOLE ROW FOLDS, NOT A 24px CHEVRON — 2026-09-15, Dinesh ──
     The chevron used to be the only target, sitting as an absolutely
     positioned sibling over an anchor that navigated. Two controls in one
     row, one of them a quarter of an inch wide, and no way to tell by
     looking which half of the row did which.

     Now a parent with children is ONE BUTTON and the whole row folds it.
     What that gives up is the parent's own link — and it gives up nothing,
     because every parent in `NAV` has a first child pointing at the same
     href: Setup → Programs `#/setup`, Reports → Analytics `#/reports`,
     Administration → Users & Access `#/admin`. The destination did not
     disappear, it just stopped being reachable two ways from one row.

     It also fixes the markup. A `<button>` absolutely positioned on top of an
     `<a>` was two overlapping hit areas that a screen reader read as two
     controls with nearly the same name; one button with `aria-expanded` says
     exactly one true thing.

     ⚠️ COLLAPSED STAYS A LINK. There is no submenu to fold in the 68px rail,
     so folding is not an action there — the row navigates, as it always did. */
  const foldable = Boolean(item.children) && !collapsed;

  const rowClass = [
    "group relative flex h-9 items-center rounded-md",
    "transition-colors duration-quick ease-out-soft",
    /* Tailwind v4 resets `<button>` to `cursor: default`, so every row in
       this rail states it rather than relying on the element. */
    "cursor-pointer",
    /* ⚠️ THE WIDTH IS SET IN ONE PLACE, both arms of the ternary. `w-full` in
       the shared part and `w-9` here would put two width utilities of equal
       specificity on the same element, and which one won would be decided by
       their order in the generated stylesheet rather than by this file —
       correct today, silently reversible by an unrelated edit.
       `w-full` is needed at all because a `<button>` shrink-wraps where the
       old `<a>` was a block-level flex row and filled the rail by itself. */
    collapsed ? "w-9 justify-center" : "w-full gap-2.5 px-2.5",
    PLATE[plate],
  ].join(" ");

  const chevron = (
    <ChevronDownIcon
      size={14}
      /* No colour of its own any more. Inside the button it inherits whichever
         of the three plates is in force, which is one fewer thing to keep in
         step — the old sibling carried its own two-way colour rule and would
         have needed a third for the light plate. */
      className={[
        "shrink-0 opacity-70 transition-transform duration-quick ease-out-soft",
        open ? "rotate-180" : "",
      ].join(" ")}
    />
  );

  if (foldable) {
    return (
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={open}
        aria-controls={open ? subId : undefined}
        className={rowClass}
      >
        <Icon size={18} />
        <span className="min-w-0 flex-1 truncate text-left text-label">
          {item.label}
        </span>
        {chevron}
      </button>
    );
  }

  return (
    <a href={item.href} aria-current={plate === "white" ? "page" : undefined} className={rowClass}>
      <Icon size={18} />
      {!collapsed && (
        <span className="min-w-0 flex-1 truncate text-label">{item.label}</span>
      )}
      {collapsed && <Tooltip>{item.label}</Tooltip>}
    </a>
  );
}

/* The group eyebrow becomes a hairline when the words are gone. Grouping still
   has to be legible in the collapsed rail, and five labels' worth of meaning
   survives surprisingly well as four dividers. */
function GroupBreak({ label, collapsed }) {
  if (collapsed) return <div className="mx-auto my-1.5 h-px w-5 bg-white/15" />;
  return (
    /* THE EYEBROW CANNOT GO DARKER. Dinesh asked for these titles a shade
       darker so they read differently from the menu items, and on this
       surface that is not available: azure-200 is 5.68:1 on the rail's lit
       top and the next stop down, azure-300, is 4.10:1 — below AA for 11px
       text. Measured, not assumed. (Under teal these were 5.28 and 3.92; the
       azure ramp lifted both, but not enough to change the conclusion —
       azure-300 is still short of 4.5 and still not available here.)

       So the difference was made the other way round. The eyebrow holds at
       azure-200 and the ITEM LABELS moved up to azure-100 (6.80:1), which
       makes the titles read as the dimmer, quieter layer — the same
       relationship, arrived at from the legible end. It is also the correct
       hierarchy: labels are what you read and click, titles only organise
       them.

       pb-2 rather than pb-1 for the gap beneath. */
    <p className="px-2.5 pb-2 pt-3.5 text-micro uppercase text-azure-200">
      {label}
    </p>
  );
}

export default function Sidebar({ collapsed, activeId, activeChildId }) {
  /* Which parents are unfolded. The active one starts open; the rest stay
     folded so the rail opens compact rather than as a wall of links. */
  const [openIds, setOpenIds] = useState(() => [activeId]);

  useEffect(() => {
    setOpenIds((ids) => (ids.includes(activeId) ? ids : [...ids, activeId]));
  }, [activeId]);

  const toggleOpen = (id) =>
    setOpenIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );

  return (
    <aside
      className={[
        "rail-surface sticky top-shell flex shrink-0 flex-col rounded-xl",
        "h-[calc(100vh_-_2*var(--spacing-shell))]",
        "transition-[width] duration-panel ease-out-soft",
        collapsed ? "w-rail" : "w-rail-open",
      ].join(" ")}
    >
      {/* Brand. 64px so the mark lines up with the header card beside it, then
          the nav starts 12px lower. The 64px block is doing most of the work
          separating the two — the first pass had no block at all and Dashboard
          almost touched the logo, which read as one thing instead of two. */}
      <div
        className={[
          "flex shrink-0 items-center",
          /* Open, the full logo with its tagline needs more than the 64px
             the emblem does — Dinesh, 2026-09-28: the logo without its
             tagline "looks different". */
          /* Centred and 176px wide — Dinesh, 2026-09-29, for the new Easy
             Cohort logo: "konjam big size and center align".
             128px, tighter padding and left-aligned (ml-9) since 2026-09-30 —
             Dinesh: 176 "looks big", then "move logo to left side". */
          collapsed ? "h-16 justify-center" : "justify-start px-3 pb-2 pt-3",
        ].join(" ")}
      >
        {/* 🆕 The Cohort logo — 2026-09-28. The C emblem alone on the 68px
            rail, the emblem and "ohort" when the rail is open. The logo
            carries the name, so the typed "Easy Cohort" beside it went. */}
        {collapsed ? (
          <Mark size={38} className="drop-shadow-sm" />
        ) : (
          <Wordmark width={128} className="ml-9 drop-shadow-sm" />
        )}
      </div>

      <nav
        aria-label="Main"
        className={[
          "flex min-h-0 flex-1 flex-col pb-3 pt-3",
          /* 68 − 2×16 = 36, exactly the collapsed row, so the plate fills its
             column instead of floating inside a wider one. */
          collapsed ? "px-4" : "px-3",
          railScroll(collapsed),
        ].join(" ")}
      >
        {NAV.map((item) => {
          const active = item.id === activeId;
          const open = openIds.includes(item.id);

          /* Which of the three plates this row wears — see PLATE above.
             `collapsed` forces white, because the child that would justify
             stepping down is not on screen in the 68px rail. */
          const onChild =
            active && !collapsed
              ? Boolean(item.children?.some((c) => c.id === activeChildId))
              : false;
          const plate = active ? (onChild ? "light" : "white") : "none";

          return (
            <div key={item.id} className="contents">
              {item.section && (
                <GroupBreak label={item.section} collapsed={collapsed} />
              )}

              {/* 6px top and bottom, so 12px between rows. Compact rows
                  need MORE separation than tall ones, not less: at 36px the
                  plate no longer supplies its own breathing room, so the
                  space has to come from outside it. Applies in both states. */}
              <div className="py-1.5">
                <NavRow
                  item={item}
                  plate={plate}
                  collapsed={collapsed}
                  open={open}
                  onToggleOpen={() => toggleOpen(item.id)}
                />
              </div>

              {/* In the collapsed rail a submenu would need a flyout, which is
                  deferred — nothing in the shell depends on it yet. */}
              {!collapsed && open && item.children && (
                <ul
                  id={`${item.id}-submenu`}
                  className="mb-1 ml-[1.375rem] mt-0.5 space-y-0.5 border-l border-white/15 pl-2.5"
                >
                  {item.children.map((child) => {
                    const on = child.id === activeChildId;
                    return (
                      <li key={child.id}>
                        <a
                          href={child.href}
                          aria-current={on ? "page" : undefined}
                          className={[
                            "block cursor-pointer truncate rounded-md px-2.5 py-1.5 text-label",
                            "transition-colors duration-instant ease-out-soft",
                            /* 🔑 THE WHITE PLATE, the same one the parent
                               wears when the parent IS the page. It was
                               `bg-white/12` — a wash that lost to the parent's
                               white plate directly above it, so the brightest
                               thing in the rail was never the page. One active
                               look, on whichever row is current. */
                            on
                              ? "bg-surface text-action"
                              : "text-azure-200 hover:bg-white/8 hover:text-slate-0",
                          ].join(" ")}
                        >
                          {child.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

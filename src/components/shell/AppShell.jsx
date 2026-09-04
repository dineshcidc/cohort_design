import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

/* ============================================================================
   APP SHELL — screen #6
   ----------------------------------------------------------------------------
   Floating cards on the slate ground: the azure rail, the header, and then the
   page's own sections. 32px of ground between the rail and everything else,
   24px between the header and the content below it — see the note on the flex
   row itself for why those are different numbers.

   ── REVISED 2026-09-04, DESIGNING THE DASHBOARD ──────────────────────────
   Two things changed here, both on Dinesh's call, and both are corrections to
   decisions this file made before there was any content to test them against.

   1. THE GAP WENT FROM 12px TO 24px. The original argument was that every
      pixel belongs to the Progression Tracker. It is a real argument and it
      lost to a simpler one: at 12px the three cards do not read as floating
      objects, they read as one slab with seams in it — which throws away the
      entire reason for the direction. Cost is 36px of Tracker width.

   2. THE CONTENT SHEET IS GONE. This used to wrap every page in ONE white
      card with its own padding. That made every screen a box of boxes: a card
      inside a card inside a card, and no room left to say which of the things
      inside mattered more.

      Now the main area is TRANSPARENT and a page composes its own sections
      directly onto the slate ground — each its own white card, 32px apart. The
      ground between them is what separates one subject from the next, so the
      hierarchy is carried by the ground rather than by nested borders.

      What this file gives up is the guarantee that twenty screens cannot
      drift apart on padding. That guarantee moves to the `Panel` component,
      which every section is built from — same trade, better default.

   HEIGHT still follows the rule the auth screens arrived at the hard way —
   MIN height, never fixed. The page grows and scrolls; the rail and header
   are `sticky` so they hold position while the sections scroll past.

   Deliberately not persisted: the rail always opens collapsed. Remembering it
   in localStorage is a two-line change, but "initially collapsed" is a stated
   requirement and a remembered expansion would quietly violate it on reload.
   ========================================================================= */

export default function AppShell({ activeId, activeChildId, children }) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className="min-h-screen bg-app-bg p-shell">
      {/* 32px here, 24px inside the column. The rail is a separate object on
          its own axis, not a lid on the stack beside it — at a flat 24px it
          read as the left edge of the main column rather than as its own
          floating card, which is the entire direction. Dinesh's call. */}
      <div className="flex gap-section">
        <Sidebar
          collapsed={collapsed}
          activeId={activeId}
          activeChildId={activeChildId}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-shell">
          <Header
            collapsed={collapsed}
            onToggleRail={() => setCollapsed((v) => !v)}
          />

          {/* No card, no padding, no background. A page that has nothing
              designed yet renders nothing at all — an empty white sheet is a
              decision nobody made that everybody reviews. */}
          {children && (
            <main className="flex min-h-[calc(100vh_-_3*var(--spacing-shell)_-_64px)] flex-col gap-section">
              {children}
            </main>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import ProfilePhoto from "../ui/ProfilePhoto";
import Menu, { MenuItem, MenuSeparator } from "../ui/Menu";
import {
  CheckCircleIcon,
  FlowIcon,
  KeyIcon,
  PanelToggleIcon,
  SearchIcon,
  SignOutIcon,
  UserIcon,
} from "../icons";
import { useProfile } from "../../config/profile";

/* ============================================================================
   HEADER
   ----------------------------------------------------------------------------
   Left: the rail toggle. Centre: search, then the academic term 12px after it.
   Right: the user.

-- THE TERM SELECTOR WAS REMOVED, 2026-09-03 ---------------------------
   A "Fall 2026" chip sat beside search, on good grounds: the agreed page list
   named "academic term context" as one of four always-visible header
   elements, and the client's workbook contains no dates at all, so every
   figure is answered against a term.

   It came out for a specific reason, not to simplify. Reviewing the PM's DB
   schema showed there is no institution-wide terms table -- semesters belong
   to a single cohort, with a free-text name. So "show me the app as of Fall
   2026" is not a concept the data supports, and Academic Terms was deferred
   out of Phase 1 in the same pass. A control with nothing behind it is worse
   than no control, so it went with the menu.

   If a global TERMS table ever lands, this is the first place it reappears,
   and the reasoning above still holds.

   -- SEARCH -------------------------------------------------------------
   Global search is "the single most common action in the app", so it takes the
   centre. Ctrl/⌘K is still wired — the visible chip was removed on Dinesh's
   call because it crowded the field, but the shortcut itself costs nothing and
   power users reach for it unprompted. It is simply no longer advertised.

── TWO TONES, SPLIT BY ROLE ─────────────────────────────────────────────
   This took three passes to settle, and the failed ones are worth recording.
   All-slate-200 read as a mistake rather than a hierarchy. Then four separate
   treatments — one of them a teal-tinted term chip — read as four unrelated
   objects. What works is two tones and one rule:

     THE SCOPING PAIR   search + term
                        --color-field with a --color-field-line hairline,
                        40px pills. Identical, because they do the same job:
                        one scopes by name, the other by time.

     THE RAIL TOGGLE    slate-200, borderless, 8px radius, 36px square
                        Chrome, not content. Darker and squarer so it never
                        reads as part of the pair.

   Hover on the pair moves the BORDER, not the fill. That is not a style
   preference — darkening the fill under static muted text is what put the
   search placeholder at 3.80:1, and a border-only hover cannot repeat it.

   The one exception is the user chip, on surface-alt — the lightest fill of
   all — because the PHOTOGRAPH is its anchor and any heavier fill competes
   with the face. It is also 40px against the others' 36px.

   Pill-shaped, where form inputs are 8px. Same logic as the back-pill on the
   auth screens: shape signals ROLE. A pill is a jump-to control, a rounded
   rectangle is a field you fill in. Search and the term chip are both the
   former, which is a second reason they belong together.

   ── NO NOTIFICATION BELL ──────────────────────────────────────────────────
   Removed on Dinesh's call, which restores the page list's own decision:
   "No email, no push, no notification centre, no bell icon with a badge."
   Internal alerting has exactly one home — the Dashboard's Needs Attention
   queue — and "we need reminders" is how a notifications subsystem arrives
   uninvited. If a bell is ever wanted again, that paragraph is the argument
   it has to beat.
   ========================================================================= */

/* THE TOGGLE SHOWS ITS OWN STATE. It carried one grey fill in both positions,
   so the only thing that changed when the rail opened was the rail — the
   control itself looked identical either way.

   ── THE TEAL "ON" STATE CAME OUT, 2026-09-04, Dinesh's call ───────────────
   The open state was teal-100. It read as a mint chip between a warm sand
   user chip and a cool-grey search field — three fills, three temperatures,
   in a row 200px wide. It now takes `surface-alt`, the SAME fill as the user
   chip beside it, so the header's controls read as one family.

   That leaves the toggle LIGHTER when open than when closed, which looks
   backwards written down and is right on screen, because the rail is not
   silent about its own state:

     CLOSED   slate-200. The rail is 68px of icons with no labels, so this
              control is the only affordance that explains how to fix that.
              It should be findable.

     OPEN     surface-alt, quiet. 248px of expanded azure rail is now sitting
              on screen announcing the state at full volume. A loud toggle on
              top of that is the same fact told twice, and the second telling
              is the one that looks like decoration.

   Still not solid azure-600 in either state — that would read as the header's
   primary action, which a sidebar toggle is emphatically not. */
function RailToggle({ collapsed, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      aria-expanded={!collapsed}
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      className={[
        "inline-flex h-9 w-9 items-center justify-center rounded-md",
        "transition-colors duration-quick ease-out-soft",
        collapsed
          ? "bg-slate-200 text-ink-2 hover:bg-slate-300 hover:text-ink"
          : "bg-surface-alt text-ink hover:bg-slate-200",
      ].join(" ")}
    >
      <PanelToggleIcon size={18} />
    </button>
  );
}

function SearchBar() {
  const inputRef = useRef(null);

  /* Wired, not decorative. Ctrl+K on Windows, ⌘K on macOS — and preventDefault
     matters because Chrome binds Ctrl+K to the address bar. */
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className="relative w-full max-w-md"
    >
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
        <SearchIcon size={17} />
      </span>

      <input
        ref={inputRef}
        type="search"
        aria-label="Search students, cohorts and courses"
        placeholder="Search students, cohorts, courses…"
        className={[
          "h-10 w-full rounded-full pl-11 pr-4",
          /* Filled, not outlined, and on the one NEUTRAL grey in the system.
             slate-200 at this size read as beige; --color-field is the same
             lightness without the warm cast. See index.css for why it exists
             as a single value rather than a second ramp. */
          "border border-field-line bg-field",
          "text-sm text-ink placeholder:text-ink-muted",
          /* Hover moves the BORDER, never the fill. Darkening the fill put
             the placeholder at 3.80:1 — below AA — because the fill moved and
             the text did not. A border-only hover cannot do that. */
          "hover:border-line",
          /* No focus styling here on purpose. The global :focus-visible rule
             in index.css already draws a 2px azure outline, which is a stronger
             indicator than the 16% halo this used to carry — and removing the
             resting border means the halo would have been the ONLY signal. */
          "[&::-webkit-search-cancel-button]:hidden",
        ].join(" ")}
      />
    </form>
  );
}

function UserChip() {
  /* Reads the store rather than `session.js`, so a photo or a name saved on
     #57 reaches this chip in the same paint. */
  const profile = useProfile();

  return (
    <Menu
      width="w-64"
      label="Account"
      trigger={(props) => (
        <button
          {...props}
          type="button"
          aria-label={profile.name}
          className={[
            /* Taller and roomier than the two controls beside it, and the
               LIGHTEST of the three fills. The photo is the anchor here, so
               the chip only has to hold it — a heavier fill competes with it.
               No chevron: the photograph already reads as "you", and a
               disclosure arrow on an avatar is chrome on chrome. */
            "inline-flex h-10 items-center gap-2.5 rounded-full pl-1.5 pr-4",
            "bg-surface-alt",
            "transition-colors duration-quick ease-out-soft",
            "hover:bg-slate-200",
          ].join(" ")}
        >
          <ProfilePhoto size={28} />
          <span className="hidden max-w-32 truncate text-label text-ink-2 xl:block">
            {profile.name}
          </span>
        </button>
      )}
    >
      <div className="flex items-center gap-2.5 px-2.5 py-2">
        <ProfilePhoto size={36} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">
            {profile.name}
          </p>
          <p className="truncate text-label text-ink-muted">{profile.role}</p>
        </div>
      </div>
      <MenuSeparator />
      <MenuItem icon={UserIcon} href="#/admin/profile">
        My profile
      </MenuItem>
      {/* 🔴 POINTED AT `#/forgot-password` UNTIL 2026-09-11, and that was
          wrong in a way worth recording. Forgot Password is the LOST-key
          path: it asks for an email address and mails a link, because the
          person cannot prove who they are any other way. Someone who is
          signed in already has — they are reading their own name two lines
          above this menu item. Sending them out to an email round trip to
          change a password they know is a detour with no purpose.

          It now lands on their own profile with the password section open.
          The query parameter rather than a fragment because the hash is
          already carrying the route. */}
      <MenuItem icon={KeyIcon} href="#/admin/profile?section=password">
        Change password
      </MenuItem>
      <MenuSeparator />
      <MenuItem icon={SignOutIcon} href="#/" danger>
        Sign out
      </MenuItem>

      {/* ── THE WAY INTO THE DEVELOPER GUIDE ─────────────────────────────
          Added 2026-09-10. One line in a dropdown, under Sign out — NOT a
          button in the header beside this chip, which was the first idea.

          The client opens this same prototype. A labelled button in the header
          is a button they press mid-review, and what they find is internal
          schema and open questions: noise in a conversation about screens. A
          line down here is quiet enough that it has to be pointed out, which
          is exactly the reach it should have.

          It stays in the build rather than being stripped before a demo
          (Dinesh's call). A guide that has to be re-added before every
          handover is a guide that is stale at the one moment it is needed —
          and `hint` marks what it is for anyone who does find it. */}
      <MenuSeparator />
      <MenuItem icon={FlowIcon} href="#/dev" hint="Internal">
        Developer guide
      </MenuItem>
      {/* 🆕 2026-09-30 — the BA review list for the QA bug review call. */}
      <MenuItem icon={CheckCircleIcon} href="#/qa-review" hint="Internal">
        QA Bugs Review
      </MenuItem>
    </Menu>
  );
}

export default function Header({ collapsed, onToggleRail }) {
  return (
    <header className="sticky top-shell z-30 shrink-0 rounded-lg border border-line bg-surface">
      <div className="flex h-16 items-center gap-3 px-3">
        <RailToggle collapsed={collapsed} onClick={onToggleRail} />

        <div className="flex min-w-0 flex-1 justify-center px-2">
          <SearchBar />
        </div>

        <UserChip />
      </div>
    </header>
  );
}

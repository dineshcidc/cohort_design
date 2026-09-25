import { ChevronRightIcon, FlowIcon } from "../../components/icons";
import { TOPICS, topicById } from "./topics";

/* ============================================================================
   DEVELOPER GUIDE — the shell

   ── WHAT THIS IS ────────────────────────────────────────────────────────
   Not a screen of the product. It is the handover: the menus that carry
   every rule in this system, drawn so a developer can understand them without
   Dinesh in the room. Asked for on 2026-09-10, after the plain answer that
   explaining this by voice on a call does not survive the call.

   ── IT IS NOT IN THE NAVIGATION, AND THAT IS DELIBERATE ─────────────────
   The way in is one line in the account menu, under Sign out. Not a button in
   the header beside the profile chip, which was the first idea and is wrong
   for one practical reason: the client opens this same prototype. A labelled
   button in the header is a button they will press in the middle of a design
   review, and what they would find is internal schema and open questions —
   noise in a conversation that is about screens.

   It STAYS in the build rather than being stripped before a client demo
   (Dinesh's call). A line in a dropdown is quiet enough, and a guide that has
   to be re-added before every handover is a guide that will be out of date at
   the one moment it is needed.

   ── NO APP SHELL ────────────────────────────────────────────────────────
   Same decision as #8's full view and for a related reason: this is not a
   document inside the product, so wearing the product's rail and header would
   say that it is. Leaving the shell behind is the signal that you have stepped
   outside the app — and the way back is a link at the top of the rail, always
   visible, because a screen that can hide the navigation must draw its own
   way out.

   ── THE RAIL IS THE WAY OUT AND THE NAMES. NOTHING ELSE. ────────────────
   Dinesh's call on the first pass, 2026-09-10. It carried a title block
   ("Developer guide", one line of explanation) and a footer note as well, and
   both were cut for the same reason: a short rail of names does not need a
   heading telling you it is a rail of names. The canvas already says
   what this is. What is left is the exit and the choice.

   ── THE CANVAS IS A CANVAS ──────────────────────────────────────────────
   A dot grid on white. It is the one visual convention everybody reads as
   "working surface, not finished page", and that is exactly the right promise
   here: these are maps, drawn to be argued with and corrected, not a polished
   deliverable.

   ── WHAT IS BUILT SO FAR ────────────────────────────────────────────────
   All four original menus are drawn, and so are all four of Setup, finished
   2026-09-16. 🆕 Reports opened on 2026-09-23 with ACEN under it, and ABN
   joined on 2026-09-24 — ten maps.

   ⚠️ ACEN AND ABN ARE DRAWN IN A SECOND VOCABULARY. Eight of the ten are wireframes
   with numbered parts (`pieces.jsx`); ACEN is maps and a spoken script
   (`mapPieces.jsx`), and so is ABN. This shell does not care and must not start caring: it
   renders whatever `guide` a topic hands it, inside the same title row and the
   same canvas. That is what lets a menu be explained in whatever way it
   actually needs without a second shell.

   Nothing renders the EMPTY CANVAS today — it stays in the build because
   Analytics is still to come, and a half-filled map gets reviewed as
   though it were finished while an obviously empty one does not. `topics.js`
   decides which is which by whether a topic has a `guide`.
   ========================================================================= */

/* The whiteboard ground. Inline rather than a utility in `index.css`, because
   the design system is the vocabulary the PRODUCT is built from and this
   pattern belongs to one screen that is not part of it. `slate-300` at 1px on
   a 22px pitch: present at a glance, gone the moment you read anything on top
   of it. */
const CANVAS = {
  backgroundImage:
    "radial-gradient(var(--color-slate-300) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

/* ── THE NAME, AND NOTHING UNDER IT ──────────────────────────────────────
   The screen range ("Screen #8", "Screens #9–14") sat here on the first pass
   and was cut on 2026-09-10. Dinesh's reason is the right one: those numbers
   are OURS. They come from our page list and our roadmap, and a developer
   reading them has no way to know that — so they land as a code they are
   expected to already understand, at the exact moment they are trying to
   orient themselves.

   Screen numbers still belong in block 2, beside the route they name, where
   there is enough around them to make them mean something. In a rail they are
   noise on the one control that has to be obvious. */
function RailItem({ topic, active, nested = false }) {
  const Icon = topic.icon;
  return (
    <a
      href={`#/dev/${topic.id}`}
      aria-current={active ? "page" : undefined}
      className={[
        "flex items-center gap-2.5 rounded-md border px-2.5 py-2.5",
        "transition-[background-color,border-color,color] duration-quick ease-out-soft",
        /* Indented, and the indent is the only thing saying "this belongs to
           the heading above". A vertical hairline down the group was the other
           candidate and it is one line of decoration for a list of four. */
        nested ? "pl-8" : "",
        active
          ? "border-action-edge bg-action-wash text-action"
          : "border-transparent text-ink-2 hover:border-line hover:bg-surface",
      ].join(" ")}
    >
      <span className={active ? "text-action" : "text-ink-muted"}>
        <Icon size={nested ? 16 : 18} />
      </span>
      <span className="min-w-0 truncate text-sm font-medium">
        {topic.label}
      </span>
    </a>
  );
}

/* ── 🆕 A GROUP — 2026-09-16, Dinesh ─────────────────────────────────────
   Setup is four maps, so the rail names it once and lists them under it. The
   product's own rail does exactly this, which is the point: a developer who
   has the app open in the next tab should not have to work out that "Programs"
   here is "Setup › Programs" there.

   ⚠️ THE HEADING IS NOT A LINK, and that is a decision rather than an
   omission. In the PRODUCT, `Setup` is both a parent and a page — it opens the
   programmes list. Here there is no Setup map to open, and a heading that
   looks clickable and is not is worse than one that never offered. It is
   styled as a label: smaller, uppercase, muted, no hover.

   The whole group is `<ul>` inside `<li>` so the nesting is real for a screen
   reader rather than drawn with padding. */
function RailGroup({ group, activeId }) {
  const Icon = group.icon;
  return (
    <li>
      <p className="flex items-center gap-2.5 px-2.5 pb-1 pt-4 text-micro font-medium uppercase text-ink-muted">
        <span className="text-ink-faint">
          <Icon size={15} />
        </span>
        {group.label}
      </p>

      <ul className="flex flex-col gap-1">
        {group.children.map((child) => (
          <li key={child.id}>
            <RailItem nested topic={child} active={activeId === child.id} />
          </li>
        ))}
      </ul>
    </li>
  );
}

/* ----------------------------------------------------------------------------
   THE EMPTY CANVAS

   Centred, and almost nothing on it. Not a placeholder pretending to be
   content — the maps have not been drawn yet, and a screen that dresses that
   up is a screen that gets reviewed as though it were finished.

   It is not COMPLETELY blank, and that is the one concession: a click on the
   rail has to visibly do something, or the reader cannot tell the guide is
   empty from the guide being broken. So the selected topic says its own name
   and stops there.
   -------------------------------------------------------------------------- */
function EmptyCanvas({ topic }) {
  const Icon = topic?.icon ?? FlowIcon;

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center px-8 py-16 text-center">
      <span
        aria-hidden="true"
        className="inline-flex size-12 items-center justify-center rounded-lg border border-line bg-surface text-ink-faint"
      >
        <Icon size={22} />
      </span>

      {topic ? (
        <>
          <p className="mt-4 text-h2 text-ink">{topic.label}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">{topic.line}</p>

          {/* HANDS THE READER OVER TO THE REAL THING. A map that cannot be
              checked against what it describes is a map nobody trusts, and
              this is the cheapest way to make it checkable — worth having on
              screen even before there is a map. */}
          <a
            href={topic.app}
            className={[
              "mt-6 inline-flex items-center gap-1.5 rounded-field border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-2",
              "transition-colors duration-quick ease-out-soft",
              "hover:border-line-strong hover:text-ink",
            ].join(" ")}
          >
            Open the real screen
            <ChevronRightIcon size={14} />
          </a>
        </>
      ) : (
        <p className="mt-4 text-sm text-ink-muted">Pick a menu on the left.</p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------------------
   A DRAWN TOPIC

   ── FULL WIDTH, 32px OF PADDING, AND NOTHING CAPPED ─────────────────────
   Dinesh's call, 2026-09-10. It was `max-w-4xl` centred, on the usual measure
   argument — a line of text read edge to edge on a wide monitor is a line
   nobody finishes.

   That argument is right about PROSE and wrong about this page. Almost nothing
   here is prose: it is diagrams, tables of four parallel facts, and side-by-side
   comparisons. A capped column makes a fan diagram tiny in the middle of an
   empty board and forces a three-column table to wrap every cell. The room is
   the point.

   So the canvas is full width and the blocks use it, and measure is protected
   where it actually matters instead — inside a block, by putting two things
   side by side rather than letting one run the whole way across.

   ── NO SCREEN NUMBER IN THE TITLE EITHER ────────────────────────────────
   It was cut from the rail first and kept here on the argument that a title
   row gives it enough context to mean something. Cut here too, same day, same
   reason: "#7" is OUR numbering, from OUR page list, and a developer meeting
   it in the first line of a page has no way to know that. It stays in block 2,
   next to the route, where the route explains it.
   -------------------------------------------------------------------------- */
function TopicCanvas({ topic }) {
  const Icon = topic.icon;
  const Guide = topic.guide;

  return (
    <div className="p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="text-action">
              <Icon size={20} />
            </span>
            <h1 className="text-h1 font-bold text-ink">{topic.label}</h1>
          </div>
          <p className="mt-1.5 max-w-xl text-sm text-ink-2">{topic.line}</p>
        </div>

        <a
          href={topic.app}
          className={[
            "inline-flex shrink-0 items-center gap-1.5 rounded-field border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-2",
            "transition-colors duration-quick ease-out-soft",
            "hover:border-line-strong hover:text-ink",
          ].join(" ")}
        >
          Open the real screen
          <ChevronRightIcon size={14} />
        </a>
      </div>

      <div className="mt-6">
        <Guide />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   THE PAGE
   -------------------------------------------------------------------------- */
export default function DevGuidePage({ topic: topicId }) {
  /* An unrecognised topic falls back to the empty canvas rather than 404-ing.
     There is no bookmark worth breaking here, and "pick one from the rail"
     is a better answer than an error. */
  const topic = topicById(topicId);

  return (
    <div className="flex h-screen bg-surface">
      {/* ── THE RAIL — the way out, then the names ────────────────────── */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-line bg-surface-sunk">
        {/* THE WAY BACK, AND IT IS FIRST. This screen leaves the product's
            navigation behind, so the exit cannot be somewhere you have to look
            for it. It names its destination rather than saying "Back", because
            arriving here from a pasted link gives you no history to go back
            through. */}
        <div className="border-b border-line px-4 py-3.5">
          <a
            href="#/dashboard"
            className={[
              "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
              "text-ink-muted transition-colors duration-quick ease-out-soft",
              "hover:bg-surface-alt hover:text-ink",
            ].join(" ")}
          >
            <ChevronRightIcon size={13} className="rotate-180" />
            Back to the app
          </a>
        </div>

        <nav
          aria-label="Developer guide"
          className="min-h-0 flex-1 overflow-y-auto px-3 py-3"
        >
          <ul className="flex flex-col gap-1">
            {TOPICS.map((t) =>
              t.children ? (
                <RailGroup key={t.id} group={t} activeId={topic?.id} />
              ) : (
                <li key={t.id}>
                  <RailItem topic={t} active={topic?.id === t.id} />
                </li>
              ),
            )}
          </ul>
        </nav>
      </aside>

      {/* ── THE CANVAS ─────────────────────────────────────────────────── */}
      <main className="min-w-0 flex-1 overflow-y-auto" style={CANVAS}>
        {topic?.guide ? (
          <TopicCanvas topic={topic} />
        ) : (
          <EmptyCanvas topic={topic} />
        )}
      </main>
    </div>
  );
}

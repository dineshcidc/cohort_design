import { ChevronRightIcon } from "../../components/icons";

/* ============================================================================
   DEVELOPER GUIDE — THE MAP VOCABULARY

   ── WHY THIS EXISTS BESIDE `pieces.jsx` AND DOES NOT REPLACE IT ─────────
   Every other menu is drawn as a wireframe with numbered parts, because a
   developer opening those is about to build a screen.

   ACEN is a different job. Its screens are four cards and a table — anybody
   can build them. What gets built wrong is the MEANING: an input box under a
   figure the app already counts, or a calculation under a figure only a human
   can answer. Both review perfectly.

   So this menu answers "who are these people and where does each figure come
   from" before it answers "what does the screen look like". That is a map,
   not a wireframe.

   ── 🔴 THE RULES. THE FIRST VERSION BROKE ALL THREE, 2026-09-23 ─────────
   Dinesh read the first draft and said it plainly: *"looks very large and lot
   of paragraph — this gives confusion."* He was right, and the failure is
   worth naming because it is easy to repeat: the maps were fine, and every
   one of them had two explanatory cards bolted underneath saying in prose
   what the picture had just said in shapes.

     1  BULLETS, NOT PROSE.  One line each. If it needs a second sentence, the
                             picture above it is not working — fix the picture.
     2  NO ARITHMETIC.       A number appears only as a label: "fourteen
                             figures", "three are ours". Never a worked sum.
     3  DRAW IT.             Anything that can be a shape is a shape.

   ⚠️ `Note` — a titled card with a paragraph in it — WAS DELETED from this
   file, not left unused. Left in the vocabulary it would be used again, and
   the page would grow back exactly the way it grew the first time.

   ── COLOUR MEANS ONE THING HERE ─────────────────────────────────────────
   `pieces.jsx` draws grey so nobody mistakes a sketch for a layout spec.
   Nothing here sketches a screen, so colour is free to carry meaning — and it
   carries exactly one:

     🔵 AZURE  =  comes from our app
     ⚪ GREY   =  comes from outside our app

   That distinction is the whole lesson of the module. It is worth a colour.
   ========================================================================= */

/* ── OPENING — one sentence, at the size of a sentence that matters ────── */
export function Opening({ children }) {
  return (
    <div className="rounded-lg border border-action-edge bg-action-wash px-6 py-5">
      <p className="max-w-4xl text-h2 font-normal text-ink">{children}</p>
    </div>
  );
}

/* ── SLAB — one map, and the question it answers ─────────────────────────
   Headings are QUESTIONS, and that is the navigation for this page. Six
   questions let a reader find the one they are stuck on without reading any
   body text. Six nouns — "People", "Sources", "Periods" — make them read all
   six.

   ⚠️ NO `note` PROP. It had one, and every sub-line was a sentence nobody
   needed under a heading that was already a question. */
export function Slab({ step, title, children }) {
  return (
    <section>
      <div className="mb-3 flex items-baseline gap-3">
        <span aria-hidden="true" className="text-micro font-medium uppercase text-ink-faint">
          {step}
        </span>
        <h2 className="text-h2 text-ink">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ── PAPER — the white surface a map is drawn on ─────────────────────────
   The canvas is a dot grid, and a diagram drawn straight onto it is
   unreadable: the dots run through every gap between the boxes. */
export function Paper({ children, className = "" }) {
  return (
    <div className={["rounded-lg border border-line bg-surface p-5", className].join(" ")}>
      {children}
    </div>
  );
}

/* ── POINTS — the only way text is allowed on this page ──────────────────
   One line per point. No card, no title, no border: these sit directly under
   the map they belong to, so the map stays the loudest thing in the block.

   `watch` is amber and rationed — four on the whole page. A page where every
   bullet is a warning is a page with no warnings. */
export function Points({ items, tone = "plain" }) {
  const watch = tone === "watch";
  return (
    <ul className="mt-3 flex flex-col gap-1.5">
      {items.map((item, i) => (
        <li
          key={i}
          className={[
            "flex gap-2.5 text-sm",
            watch ? "text-warn-600" : "text-ink-2",
          ].join(" ")}
        >
          <span
            aria-hidden="true"
            className={[
              "mt-[7px] size-1 shrink-0 rounded-full",
              watch ? "bg-warn-500" : "bg-ink-faint",
            ].join(" ")}
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── NODE — one box on a map ─────────────────────────────────────────────
   Three tones, each carrying meaning rather than decoration:

     away   dashed edge — outside the college. The dash is the wall.
     home   solid edge  — inside the college.
     focus  azure       — our app, or the person holding it.

   A fourth tone would need a legend. Three, with the dash doing the work, are
   read without being told. */
export function Node({ tone = "home", name, line, className = "" }) {
  const skin =
    tone === "away"
      ? "border-dashed border-line-strong bg-surface-sunk"
      : tone === "focus"
        ? "border-action-edge bg-action-wash"
        : "border-line bg-surface";

  return (
    <div className={["rounded-lg border px-4 py-3 text-center", skin, className].join(" ")}>
      <p
        className={[
          "text-body font-medium",
          tone === "focus" ? "text-action" : "text-ink",
        ].join(" ")}
      >
        {name}
      </p>
      {line && <p className="mt-0.5 text-sm text-ink-2">{line}</p>}
    </div>
  );
}

/* ── ARROW — a connector that says what it carries ───────────────────────
   An unlabelled arrow says "these are related", which the reader assumed from
   the boxes being next to each other. The label says which way and what. */
export function Arrow({ dir = "down", label }) {
  const down = dir === "down";
  return (
    <div
      className={[
        "flex items-center justify-center gap-2",
        down ? "flex-col py-1" : "px-1",
      ].join(" ")}
    >
      {label && <span className="text-micro uppercase text-ink-muted">{label}</span>}
      <span aria-hidden="true" className={["text-ink-faint", down ? "rotate-90" : ""].join(" ")}>
        <ChevronRightIcon size={16} />
      </span>
    </div>
  );
}

/* ── BAND — a labelled region of a map ───────────────────────────────────
   The label sits inside the edge rather than above the group, so it reads as
   a BOUNDARY and not as another heading. */
export function Band({ label, tone = "home", children }) {
  return (
    <div
      className={[
        "rounded-lg border px-4 pb-4 pt-3",
        tone === "away"
          ? "border-dashed border-line-strong bg-surface-sunk"
          : "border-line bg-surface-sunk",
      ].join(" ")}
    >
      <p className="mb-3 text-micro font-medium uppercase text-ink-muted">{label}</p>
      {children}
    </div>
  );
}

/* ── SOURCE — the badge, drawn as the product draws it ───────────────────
   ⚠️ The one component here copying a REAL control rather than illustrating
   an idea. Every figure on the worksheet wears one, and a developer who reads
   this page must recognise them the moment they open the screen.

   One azure, the rest grey — which is the point being made. */
export function Source({ ours = false, children }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-micro font-medium uppercase",
        ours ? "bg-action-wash text-action" : "bg-surface-alt text-ink-muted",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

/* ── LANE — one column of the "where does this come from" map ────────────
   Four lanes rather than a four-row table, and the reason is physical: the
   reader must see at a glance that ONE lane is blue and three are grey. In a
   table every row is the same height and colour, and the imbalance that is
   the entire lesson disappears into the layout. */
export function Lane({ ours = false, title, badge, items }) {
  return (
    <div
      className={[
        "flex min-w-0 flex-col rounded-lg border px-4 py-4",
        ours ? "border-action-edge bg-action-wash" : "border-line bg-surface",
      ].join(" ")}
    >
      <p className={["text-body font-medium", ours ? "text-action" : "text-ink"].join(" ")}>
        {title}
      </p>

      <ul className="mt-2.5 flex flex-1 flex-col gap-1">
        {items.map((item) => (
          <li key={item} className="text-sm text-ink-2">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <Source ours={ours}>{badge}</Source>
      </div>
    </div>
  );
}

/* ── STEP — one stop in a short left-to-right story ──────────────────────
   The label is part of the box rather than a marker beside it: there is
   nothing elsewhere on the page for it to index into, so it only means "this
   comes third". */
export function Step({ n, title, muted = false }) {
  return (
    <div
      className={[
        "min-w-0 rounded-lg border px-4 py-3",
        muted ? "border-dashed border-line-strong bg-surface-sunk" : "border-line bg-surface",
      ].join(" ")}
    >
      <p className="text-micro font-medium uppercase text-ink-faint">{n}</p>
      <p className="mt-1 text-body font-medium text-ink">{title}</p>
    </div>
  );
}

/* ⚠️ `Calendar` AND `Span` WERE DELETED HERE, 2026-09-23 ─────────────────
   They drew the three reporting periods as three bars on one two-year ruler,
   to make the point that the figures do not share a stretch of time and so
   the screen cannot carry one period picker. Dinesh cut the map.

   Deleted rather than left unused, same as `Note`: a component sitting in the
   vocabulary is a component somebody puts back on the page.

   🔑 THE POINT ITSELF IS NOT LOST — it survives as one beat of the spoken
   script, which is where it was always strongest. If it ever needs drawing
   again, the shape was: a ruler two calendar years wide, a bar for each
   period, and the bars visibly failing to line up.
   ========================================================================= */

/* ── STATION — one stop on the route map ─────────────────────────────────
   Drawn as a window with the route in its title bar — the one piece of the
   wireframe vocabulary worth keeping, because the reader has the app open in
   the next tab and the route is how they get from the map to the thing.

   Two or three points. Four is the sign that it is really two stations. */
export function Station({ n, route, title, points, tone = "home" }) {
  return (
    <div
      className={[
        "flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border",
        tone === "away"
          ? "border-dashed border-line-strong bg-surface-sunk"
          : "border-line bg-surface",
      ].join(" ")}
    >
      <div className="flex items-center gap-2 border-b border-line-soft bg-surface-alt px-3 py-2">
        {n != null && (
          <span
            aria-hidden="true"
            className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-action text-micro font-medium text-ink-invert"
          >
            {n}
          </span>
        )}
        <span className="truncate font-mono text-data text-ink-muted">{route}</span>
      </div>

      <div className="flex flex-1 flex-col px-4 py-3">
        <p className="text-body font-medium text-ink">{title}</p>
        <ul className="mt-2 flex flex-col gap-1">
          {points.map((p) => (
            <li key={p} className="text-sm text-ink-2">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── SCRIPT + BEAT — the part Dinesh asked for ───────────────────────────
   Not a summary of the page. A thing to READ OUT, typeset as one:

     · `text-body`, not `text-sm`. Somebody is reading this off a screen while
       looking up at a room.
     · A cue in the margin, so a glance finds the place again after looking
       away. It is never spoken.
     · No bold inside the spoken text — a bold word is an instruction to
       stress it, and stressing the wrong word is worse than stressing none.

   ── 🔴 THE MEASURE CAP CAME OFF, 2026-09-23 ─────────────────────────────
   Every beat was `max-w-2xl`, on the ordinary typographic argument that a
   long line is a line nobody finishes. Dinesh: *"this section inside answer
   make full width now comes half"* — and on this block he is right, for the
   same reason the whole canvas is uncapped:

     A READING MEASURE IS FOR READING. This is for SPEAKING, and a speaker's
     problem is the opposite one — not losing the line they are on, but
     finding the next one after looking up at the room. Short two-sentence
     beats on full-width lines give fewer line-breaks to lose your place in,
     and the cue column is the anchor that makes it recoverable.

   The beats were already cut to two sentences, so full width costs nothing:
   nothing here is long enough to run away across a wide monitor.

   ⚠️ TWO SENTENCES PER BEAT, THREE AT THE ABSOLUTE MOST. The first draft ran
   to full paragraphs; nobody reads a paragraph aloud without losing their
   place. Short beats are also what makes it recoverable — glance down, find
   the cue, carry on.

   ⚠️ LAST BLOCK ON THE PAGE, deliberately. After the maps it is a recap and
   it sticks. First, it is eight paragraphs of unfamiliar nouns.

   ── 🎨 THE THIRD PASS AT THIS BLOCK, 2026-09-23 — *"try something better
   design, add gap"* ──────────────────────────────────────────────────────
   It was a plain bordered card with the beats stacked four pixels apart. Two
   things were wrong with it, and only one of them was the gap.

   1  THE BEATS RAN TOGETHER. Nine of them at `gap-4` is a wall of text with
      labels in it. A speaker's eye has to land on ONE beat and see where it
      ends, so the space between beats now does real work: 32px, which is
      wider than the space inside a beat by a clear margin. Proximity is the
      only thing telling the reader which words belong to which cue.

   2  NOTHING SAID "THIS ONE IS SPOKEN". Every other block on the page is
      read silently. This one is performed, and it looked identical to them.

   🔑 SO THE CUE COLUMN BECAME A SCRIPT MARGIN — cues set right against a
   continuous hairline, the spoken text hanging off it. That is the oldest
   convention there is for "the words on the right get said, the words on the
   left do not", and it needs no explaining to anybody who has held a script.

   ⚠️ THE RULE HAS TO BE CONTINUOUS, and that is why the 32px of space sits
   INSIDE the bordered cell as padding rather than as a `gap` on the stack. A
   gap would slice the margin into nine floating dashes — a ladder, which
   reads as nine separate cards rather than one script running down the page.
   `group-last/beat` closes it off at the bottom.

   The header is on its own sunk strip with a duration chip, because the two
   facts somebody wants before they start reading aloud are HOW LONG IS THIS
   and AM I SUPPOSED TO SAY THE LEFT-HAND WORDS. Both are now answered above
   the first line instead of inside it. */
export function Script({ title, note, minutes, children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 border-b border-line-soft bg-surface-sunk px-7 py-5">
        <div className="min-w-0">
          <p className="text-h3 text-ink">{title}</p>
          {note && <p className="mt-1 text-sm text-ink-muted">{note}</p>}
        </div>

        {minutes && (
          <span className="shrink-0 rounded-full bg-action-wash px-3 py-1 text-micro font-medium uppercase text-action">
            {minutes}
          </span>
        )}
      </div>

      <div className="flex flex-col px-7 py-7">{children}</div>
    </div>
  );
}

/* `leading-[1.75]` rather than the body default of 1.55. Looser lines are
   easier to re-find after looking up at a room, which is the whole job here —
   the same reason the measure cap came off. */
export function Beat({ cue, children }) {
  return (
    <div className="group/beat grid gap-1.5 md:grid-cols-[132px_minmax(0,1fr)] md:gap-0">
      <p className="text-micro uppercase text-ink-muted md:pr-7 md:pt-1 md:text-right">
        {cue}
      </p>
      <p className="pb-8 text-body leading-[1.75] text-ink group-last/beat:pb-0 md:border-l md:border-line md:pl-7">
        {children}
      </p>
    </div>
  );
}

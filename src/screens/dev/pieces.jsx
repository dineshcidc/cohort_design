import { ChevronRightIcon } from "../../components/icons";

/* ============================================================================
   DEVELOPER GUIDE — the drawing vocabulary

   ── THIS IS THE SECOND VERSION. THE FIRST ONE FAILED. ───────────────────
   Version one organised every menu into five abstract blocks — Purpose,
   Screens & routes, Data, Flow, Rules & arithmetic — full of formulas, client
   question numbers and tables of rules. Dinesh read it and said the true
   thing: *"suthma puriyathu … ithu physics subject maari"*. He was right, and
   the reason is worth keeping so it is not rebuilt the same way.

   IT WAS ORGANISED AROUND OUR MODEL, NOT AROUND THEIR JOB.

   A developer opening this is about to build a SCREEN. Their mental model is
   the screen — this box, then that panel, then this table. Handing them
   "Block 3: Data" asks them to hold an abstraction that has no shape yet, and
   then to map it back onto a screen they have not seen. Two translations
   before they learn anything.

   Worse, it was full of things that only mean something to US: "Q13", "Q20",
   "rowTone precedence". A developer has never read our question log. Those
   are not explanations, they are references to a document they do not have.

   ── WHAT REPLACES IT: A WIREFRAME WITH NUMBERS ──────────────────────────
   The oldest and most universally understood handover format there is. Draw
   the screen. Number the parts. Explain each number.

     · The picture comes first, so the reader has somewhere to put every fact.
     · The numbers are the index. Nobody has to be taught how they work.
     · Each part answers the same three questions, in the same order, every
       time: where does this DATA come from, where does a CLICK go, and is
       there anything to be CAREFUL about.

   Three lines per part. If something cannot be said in three short lines, it
   belongs in the module's own markdown file, and the guide links there.

   ── THE WIREFRAME IS A WIREFRAME ────────────────────────────────────────
   Grey boxes, dashed edges, no product colour, no real content. It has to be
   obviously a SKETCH — the moment it starts to look like the real screen, a
   developer will read it as a spec for the layout, and layout is the one
   thing this guide must never claim to define. It changes weekly. What feeds
   a panel does not.
   ========================================================================= */

/* ── MARKER — the number that ties a box to its explanation ────────────── */
export function Marker({ n, tone = "default" }) {
  return (
    <span
      aria-hidden="true"
      className={[
        "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
        "text-micro font-medium",
        tone === "wire"
          ? "bg-action text-ink-invert"
          : "bg-action-wash text-action",
      ].join(" ")}
    >
      {n}
    </span>
  );
}

/* ── WIRE — the sketch frame ─────────────────────────────────────────────
   A window, drawn as a window. The bar across the top is what makes the
   reader see "a screen" instead of "a diagram of boxes", and that recognition
   is doing most of the work here. */
export function Wire({ label, children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-surface-sunk">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface-alt px-3 py-2">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="ml-2 truncate font-mono text-data text-ink-muted">
          {label}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-3">{children}</div>
    </div>
  );
}

/* ── ZONE — one numbered region of the sketch ────────────────────────────
   `lines` draws faint bars standing in for content. They are deliberately
   meaningless: a zone showing REAL rows invites someone to copy them. */
export function Zone({ n, label, sub, lines = 0, className = "" }) {
  return (
    <div
      className={[
        "rounded-md border border-dashed border-line-strong bg-surface px-3 py-2.5",
        className,
      ].join(" ")}
    >
      <div className="flex items-start gap-2">
        {n != null && <Marker n={n} tone="wire" />}
        <div className="min-w-0 flex-1">
          <p className="text-data font-medium text-ink-2">{label}</p>
          {sub && <p className="mt-0.5 text-micro text-ink-muted">{sub}</p>}
        </div>
      </div>

      {lines > 0 && (
        <div className="mt-2 flex flex-col gap-1" aria-hidden="true">
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              className="block h-1.5 rounded-full bg-surface-alt"
              style={{ width: `${100 - i * 12}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── ROW — zones side by side inside the sketch ──────────────────────────── */
export function Row({ cols = 2, children }) {
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}

/* ── PART — the explanation for one number ───────────────────────────────
   THE SAME THREE LINES EVERY TIME, in the same order. That repetition is not
   laziness, it is the feature: after two parts the reader stops reading the
   labels and just knows that the second line is always where a click goes.

     Data      where the numbers or rows come from
     Click     where it takes you
     Careful   the one thing that is not obvious — omitted when there isn't one

   `Careful` is rationed on purpose. Every part carrying a warning is a page
   with no warnings. */
function Line({ label, tone, children }) {
  return (
    <div className="grid grid-cols-[58px_minmax(0,1fr)] gap-3">
      <dt
        className={[
          "pt-px text-micro uppercase",
          tone === "warn" ? "text-warn-600" : "text-ink-muted",
        ].join(" ")}
      >
        {label}
      </dt>
      <dd
        className={[
          "text-sm",
          tone === "warn" ? "text-warn-600" : "text-ink-2",
        ].join(" ")}
      >
        {children}
      </dd>
    </div>
  );
}

export function Part({ n, title, sub, data, click, careful }) {
  return (
    <section className="rounded-lg border border-line bg-surface px-5 py-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5">
          <Marker n={n} />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-body font-medium text-ink">{title}</h3>
          {sub && <p className="mt-1 text-sm text-ink-2">{sub}</p>}

          {(data || click || careful) && (
            <dl className="mt-3 flex flex-col gap-2">
              {data && <Line label="Data">{data}</Line>}
              {click && <Line label="Click">{click}</Line>}
              {careful && (
                <Line label="Careful" tone="warn">
                  {careful}
                </Line>
              )}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── HEADLINE — the one sentence that has to land before anything else ──── */
export function Headline({ children }) {
  return <p className="max-w-3xl text-h3 font-normal text-ink">{children}</p>;
}

/* ── FACTS — who, when, what it replaces. Three lines, no table. ────────── */
export function Facts({ items }) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-3">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-micro uppercase text-ink-muted">{item.label}</dt>
          <dd className="mt-0.5 text-sm text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── HEADING inside the canvas ───────────────────────────────────────────── */
export function Heading({ children, note }) {
  return (
    <div className="mb-3">
      <h2 className="text-h3 text-ink">{children}</h2>
      {note && <p className="mt-0.5 text-data text-ink-muted">{note}</p>}
    </div>
  );
}

/* ── MISSING — what the backend does not have yet ────────────────────────
   Kept because a developer WILL hit these on day one and lose an afternoon.
   Written as plain sentences, never as "open question Q4" — a reference to a
   document the reader does not have is not an explanation. */
export function Missing({ items }) {
  return (
    <div className="rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
      <p className="text-label font-medium text-warn-600">
        Not in the database yet
      </p>
      <ul className="mt-2.5 flex flex-col gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-ink-2">
            <span aria-hidden="true" className="text-warn-600">
              ·
            </span>
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── ANNOTATED — the sketch on the left, the numbers on the right ────────
   The sketch sticks while the explanations scroll, so the reader never has to
   remember what number 4 was pointing at. This is the whole reason the canvas
   is full width. */
export function Annotated({ sketch, children }) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="min-w-0">
        <div className="xl:sticky xl:top-8">{sketch}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-3">{children}</div>
    </div>
  );
}

/* ── FOLD — one page of a module, collapsed ──────────────────────────────
   Cohorts is six screens. Six wireframes stacked open is a page nobody
   scrolls to the end of, and the reader loses the thing that matters most:
   that these six are ONE flow, in an order, and that order is the life of a
   cohort.

   Collapsed, the six titles ARE the flow — you can read the whole module in
   six lines before opening anything. Then you open the one you are building.

   `<details>` rather than React state, deliberately: it is keyboard-operable
   and findable by the browser's own Ctrl+F without a line of our code, and a
   guide is exactly the kind of page people search rather than read. */
export function Fold({ n, title, route, line, open = false, children }) {
  return (
    <details
      open={open}
      className="group rounded-lg border border-line bg-surface open:bg-surface"
    >
      <summary
        className={[
          "flex cursor-pointer list-none items-start gap-3 px-5 py-4",
          "[&::-webkit-details-marker]:hidden",
          "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
          "group-open:border-b group-open:border-line-soft",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="mt-1 shrink-0 text-ink-faint transition-transform duration-quick ease-out-soft group-open:rotate-90"
        >
          <ChevronRightIcon size={14} />
        </span>

        {n != null && (
          <span className="mt-0.5">
            <Marker n={n} />
          </span>
        )}

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-body font-medium text-ink">{title}</span>
            {route && (
              <span className="font-mono text-data text-ink-muted">
                {route}
              </span>
            )}
          </span>
          {line && (
            <span className="mt-1 block text-sm text-ink-2">{line}</span>
          )}
        </span>
      </summary>

      <div className="p-5">{children}</div>
    </details>
  );
}

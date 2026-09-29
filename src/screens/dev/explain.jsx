import { useEffect, useMemo, useState } from "react";

/* ============================================================================
   DEVELOPER GUIDE — THE "EXPLAIN" VOCABULARY

   🆕 2026-09-29, Dinesh. The guide is being rewritten menu by menu, in the
   shape of docs/Final-Explanation — the Tanglish notes Dinesh learned the
   product from — but in English, for the developers. The rule he set:

     one line first → the parts, in order → where each number comes from →
     the words → the questions a developer will actually ask

   Full width — Dinesh, 2026-09-29: every card fills the canvas.

   Short steps, generous space, no walls of prose, no QA findings and no
   "prototype limit" notes. Dinesh reads this page OUT LOUD on a call, and
   jumps to a section when someone asks a question — so every section can be
   reached from the contents rail on the left, and every answer is findable
   by its question.

   pieces.jsx (wireframe + Data / Click / Careful) stays for the menus that
   have not been rewritten yet. New pages use this file.
   ========================================================================= */

/* ── THE CONTENTS RAIL — left 3 of 12, sticky ──────────────────────────
   Dinesh, 2026-09-29: "grid 3 and 9" — the list of sections on the left,
   the answer cards on the right, click a name and the page scrolls to it.

   Buttons, not `#anchor` links: this app routes on the hash, so an anchor
   would navigate away from the guide.

   The item for the section being read is highlighted as you scroll. The
   guide scrolls inside DevGuidePage's <main>, not the window, so that is the
   observer's root — with the window as root nothing would ever intersect. */
function Contents({ items, groups }) {
  /* Every id the rail knows about, in page order. Grouped pages (Cohorts)
     put the chapter's own id first, then its sections. */
  const all = useMemo(
    () => (groups ? groups.flatMap((g) => [[g.id, g.label], ...g.items]) : items),
    [items, groups],
  );
  const [current, setCurrent] = useState(all[0]?.[0] ?? null);

  useEffect(() => {
    const root = document.querySelector("main");
    const seen = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        /* The first section, in page order, that is on screen. */
        const first = all.find(([id]) => seen.get(id));
        if (first) setCurrent(first[0]);
      },
      /* A band across the top of the canvas: a section counts as "being
         read" once its top has scrolled into the upper part of the screen. */
      { root, rootMargin: "-10% 0px -60% 0px" },
    );
    for (const [id] of all) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [all]);

  function go(id) {
    setCurrent(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const Item = ({ id, label, badge, nested = false }) => {
    const on = current === id;
    return (
      <li>
        <button
          type="button"
          onClick={() => go(id)}
          aria-current={on ? "true" : undefined}
          className={[
            "flex w-full items-center gap-2.5 rounded-md border py-2 text-left text-sm",
            "transition-colors duration-quick ease-out-soft",
            nested ? "pl-4 pr-2" : "px-2",
            on
              ? "border-action-edge bg-action-wash font-medium text-action"
              : "border-transparent text-ink-2 hover:bg-surface-sunk hover:text-ink",
          ].join(" ")}
        >
          <span
            className={[
              "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1 font-mono text-micro",
              on ? "bg-action text-ink-invert" : "bg-surface-alt text-ink-muted",
            ].join(" ")}
          >
            {badge}
          </span>
          <span className="min-w-0">{label}</span>
        </button>
      </li>
    );
  };

  return (
    <nav
      aria-label="On this page"
      className="max-h-[calc(100vh-3rem)] overflow-y-auto rounded-lg border border-line bg-surface px-3 py-4"
    >
      <p className="px-2 text-micro font-medium uppercase text-ink-muted">On this page</p>

      {!groups ? (
        <ol className="mt-3 flex flex-col gap-1">
          {items.map(([id, label], i) => (
            <Item key={id} id={id} label={label} badge={i + 1} />
          ))}
        </ol>
      ) : (
        /* ── GROUPED — Cohorts, 2026-09-29 ────────────────────────────────
           Only the chapter being read opens its sections. Forty-odd rows at
           once would be a second page to scroll; eight chapter names are a
           map you can take in at a glance. */
        <ol className="mt-3 flex flex-col gap-1">
          {groups.map((g) => {
            const open = current === g.id || g.items.some(([id]) => id === current);
            return (
              <li key={g.id}>
                <button
                  type="button"
                  onClick={() => go(g.id)}
                  aria-expanded={open}
                  className={[
                    "flex w-full items-center gap-2.5 rounded-md border px-2 py-2 text-left text-sm font-semibold",
                    "transition-colors duration-quick ease-out-soft",
                    open
                      ? "border-transparent text-action"
                      : "border-transparent text-ink hover:bg-surface-sunk",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "inline-flex size-6 shrink-0 items-center justify-center rounded-md font-mono text-data",
                      open ? "bg-action text-ink-invert" : "bg-surface-alt text-ink-2",
                    ].join(" ")}
                  >
                    {g.n}
                  </span>
                  <span className="min-w-0">{g.label}</span>
                </button>
                {open && (
                  <ol className="mb-2 ml-3 mt-1 flex flex-col gap-0.5 border-l border-line-soft pl-1">
                    {g.items.map(([id, label], i) => (
                      <Item key={id} id={id} label={label} badge={`${g.n}.${i + 1}`} nested />
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </nav>
  );
}

/* The opening card of a chapter on a grouped page — "Cohort list", "Advance
   to next semester". Stronger than a Section, so the page reads as parts. */
export function Chapter({ id, n, title, lead, where, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-6 rounded-lg border border-action bg-action px-6 py-5 text-ink-invert"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface font-mono text-h3 font-bold text-action"
        >
          {n}
        </span>
        <div className="min-w-0">
          <h2 className="text-h2 font-bold">{title}</h2>
          {lead && <p className="mt-1 text-body opacity-90">{lead}</p>}
        </div>
      </div>
      {where && <p className="mt-3 font-mono text-data opacity-80">{where}</p>}
      {children}
    </section>
  );
}

/* The one line that says what the screen is. Read first, read aloud. */
export function OneLine({ children, who }) {
  return (
    <section className="rounded-lg border border-action-edge bg-action-wash px-6 py-5">
      <p className="text-h3 leading-relaxed text-ink">{children}</p>
      {who && (
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          {who.map(([label, value]) => (
            <div key={label}>
              <dt className="text-micro uppercase text-ink-muted">{label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

/* A numbered section — one white card per idea, so the dotted canvas behind
   it never sits under text. */
export function Section({ id, n, title, lead, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-6 rounded-lg border border-line bg-surface px-6 py-6"
    >
      <header className="flex items-center gap-3">
        {n != null && (
          <span
            aria-hidden="true"
            className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-action px-1.5 text-sm font-semibold text-ink-invert"
          >
            {n}
          </span>
        )}
        <div className="min-w-0">
          <h2 className="text-h2 font-semibold text-ink">{title}</h2>
          {lead && <p className="mt-1.5 text-body text-ink-2">{lead}</p>}
        </div>
      </header>
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}

export function P({ children }) {
  return <p className="text-body leading-relaxed text-ink-2">{children}</p>;
}

/* A small heading inside a section. */
export function Sub({ children }) {
  return <h3 className="text-body font-semibold text-ink">{children}</h3>;
}

export function Points({ items }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-body leading-relaxed text-ink-2">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-action" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* Numbered steps — "the user does this, then this". */
export function Steps({ items }) {
  return (
    <ol className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-action-edge bg-action-wash font-mono text-data font-medium text-action"
          >
            {i + 1}
          </span>
          <span className="min-w-0 pt-0.5 text-body leading-relaxed text-ink-2">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-md border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-surface-sunk">
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-2.5 text-micro font-medium uppercase text-ink-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line-soft">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={[
                    "px-4 py-3 align-top text-sm",
                    j === 0 ? "font-medium text-ink" : "text-ink-2",
                  ].join(" ")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Arithmetic, laid out the way it is said: one line per step. */
export function Calc({ lines }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-line bg-surface-sunk px-4 py-3 font-mono text-sm leading-relaxed text-ink">
      {lines.join("\n")}
    </pre>
  );
}

/* The one thing to remember from a section. */
export function Key({ children }) {
  return (
    <div className="rounded-md border-l-4 border-action bg-action-wash px-4 py-3 text-body leading-relaxed text-ink">
      {children}
    </div>
  );
}

export function Words({ items }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-[180px_minmax(0,1fr)]">
      {items.map(([term, meaning]) => (
        <div key={term} className="contents">
          <dt className="text-body font-semibold text-ink">{term}</dt>
          <dd className="text-body leading-relaxed text-ink-2">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Questions a developer will ask, with the answer Dinesh gives. All open —
   on a call, a collapsed answer is one more click in front of the room. */
export function QA({ items }) {
  return (
    <ul className="flex flex-col divide-y divide-line-soft">
      {items.map(({ q, a }, i) => (
        <li key={i} className="py-4 first:pt-0 last:pb-0">
          <p className="flex gap-3 text-body font-semibold text-ink">
            <span aria-hidden="true" className="shrink-0 font-mono text-action">Q</span>
            <span>{q}</span>
          </p>
          <div className="mt-2 flex gap-3 text-body leading-relaxed text-ink-2">
            <span aria-hidden="true" className="shrink-0 font-mono text-ink-muted">A</span>
            <div className="min-w-0 flex flex-col gap-2">{a}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* The page: contents rail on the left (3 of 12, sticky), the cards on the
   right (9 of 12). Below `lg` the rail goes on top and stops sticking, since
   a narrow screen has no side to keep it on. */
export function Guide({ contents, groups, children }) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12">
      {(contents || groups) && (
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-6">
            <Contents items={contents} groups={groups} />
          </div>
        </aside>
      )}
      <div className={["flex min-w-0 flex-col gap-6", contents || groups ? "lg:col-span-9" : "lg:col-span-12"].join(" ")}>
        {children}
      </div>
    </div>
  );
}

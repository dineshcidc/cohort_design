# Easy Cohort — Design System

> **Stage 0 of the design order.** Everything after this inherits from it.
> **Date:** 2026-09-03 · **Status:** ✅ Built and compiling
> **Implementation:** [`src/index.css`](../../../src/index.css) — the single source of truth. This document explains *why*; that file is *what*.

---

## The one rule

**Nothing in a component may invent a value that isn't in `src/index.css`.**

No hex codes in JSX. No `px` values pulled from nowhere. No one-off greys. If a screen needs something the system doesn't have, we add it to the system first and say why — that is how a design system stays a system instead of becoming a suggestion.

---

## 1. What makes this palette unusual

Most products choose a brand colour and derive everything from it. We couldn't.

**Easy Cohort inherits eight status colours from the client's own `COLOR CODES` worksheet.** Red, orange, yellow, peach, blue, grey, plum, green. They are semantic, staff read them fluently today, and Section 15 of the understanding document commits us to keeping their meanings exactly.

Between them, those eight occupy nearly the entire colour wheel. So the primary could not simply be attractive — it had to be a colour that **cannot be mistaken for a student's status**.

### How the collision is avoided

Two separations, working together:

| | Status colours | System colours |
|---|---|---|
| **Role** | A student's state | The app's own voice |
| **Value** | Pale fills | Dark and saturated |
| **Where** | Row backgrounds, chips | Buttons, banners, validation |
| **Hue** | Red, orange, yellow, peach, blue, grey, plum, green | Teal, crimson, amber, ocean |

**Hue separation alone would not have been enough** — the gaps in the wheel are narrow. It is the difference in *value* that does the real work: a pale wash can never be mistaken for a saturated button, even in a neighbouring hue.

---

## 2. Colour

### Primary — Deep Teal `#0F6C68`

Chosen because no status uses that hue, and because teal reads as clinical without reading as sterile — it's the colour of scrubs and theatre, so it says *healthcare* to these users without anyone explaining it.

| Token | Value | Use |
|---|---|---|
| `teal-50` | `#F1F9F8` | Selected row, subtle wash |
| `teal-100` | `#DEF2F1` | Hover wash, selection highlight |
| `teal-200` | `#BBE2E0` | Borders on tinted surfaces |
| `teal-300` | `#87C9C6` | Disabled primary, dark-surface text |
| `teal-400` | `#43B1AC` | Dark-surface accent |
| `teal-500` | `#1D8B85` | Secondary accents |
| **`teal-600`** | **`#0F6C68`** | **Primary. Buttons, active nav, links, focus ring** |
| `teal-700` | `#0A5753` | Hover |
| `teal-800` | `#074642` | Pressed |
| `teal-900` | `#043431` | Text on teal washes |

Contrast: **6.2:1** on white — passes AA for normal text and as a button fill with white label.

### Neutrals — warm, on purpose

The neutral ramp is biased warm (hue ≈ 40), not the usual cool grey.

**This is the deliberate move of the whole system.** Almost every admin tool pairs a cool accent with a cool grey. Pairing a cool accent with a *warm* ground is what stops Easy Cohort reading like a template — and it costs nothing. It also preserves the one genuinely good instinct in the Solar Dusk reference Dinesh shared.

`sand-0` → `sand-950`. App background is `sand-50` `#F7F5F0`. Body text `sand-900`. Muted text `sand-600` (5.65:1 on the app background — passes AA).

### The eight status colours

Each status carries **three tokens**, and all three are required:

| Token | Purpose |
|---|---|
| `-fill` | The pale row background. Stays close to the client's original so staff recognise it instantly. |
| `-edge` | A saturated stripe or border. **Carries the meaning in greyscale**, when these sheets are printed and emailed. |
| `-text` | Dark label text, AA on its own fill. |

| Status | Client's colour | Token prefix |
|---|---|---|
| Unsuccessful — nursing course | Bright red | `st-nursing-*` |
| Unsuccessful — academic course | Orange | `st-academic-*` |
| Withdrew | Yellow | `st-withdrew-*` |
| Withdrawal in process | Pale peach | `st-withdrawing-*` |
| Incomplete grade *(course-level)* | Light blue | `st-incomplete-*` |
| Reinstated | Grey | `st-reinstated-*` |
| Opted out — temporarily | Light plum | `st-optedtemp-*` |
| Opted out — permanently | Light green | `st-optedperm-*` |
| **Active** | *no fill* | — |
| **Graduated** | *no fill* | — |

**Three rules that are not negotiable:**

1. **Only exceptions get colour.** Active students stay plain white. This is the client's own instinct and it is correct — a grid where every row is coloured is unreadable.
2. **Colour is never the only signal.** Fill *and* edge *and* a written label, always. Eight pale fills are hard to tell apart, several viewers can't distinguish them at all, and these sheets get printed in black and white.
3. **Graduated is not a colour.** It's the happy ending, not an exception. In the client's workbook graduates move to a separate sheet; here it becomes a filter, not a row tint.

> ⚠️ **These values are ours, not the client's.** The originals are estimated from screenshots. When the real `COLOR CODES` file arrives we'll align the hues — but the pale Excel fills won't carry text at AA as-is, so the `-edge` and `-text` tokens will stay derived rather than copied.

### System colours

Dark and saturated, so they can never read as a status fill.

| Token | Use |
|---|---|
| `danger-*` | Destructive confirmations. Deliberately deeper and browner than the nursing-failure red. |
| `warn-*` | Form validation, missing-data banners. Never used as a row tint. |
| `info-*` | Neutral system notices. |
| *(confirmation)* | **Reuses the primary teal.** We do not add a ninth green — the status palette already owns green, and "Saved" is not a student state. |

---

## 3. Typography

**DM Sans** for the interface · **DM Mono** for data.

DM Sans was chosen over IBM Plex Sans because the brief asks for something that doesn't feel like a typical old-fashioned admin dashboard. Plex carries IBM's engineering voice; DM Sans reads contemporary and open, and its geometric warmth sits better with the warm ground. For users who are administrative secretaries rather than engineers, friendly-and-confident is the right trade.

**DM Mono handles every place digits must align** — grade cells, student IDs, cohort codes, percentages, counts. This is not decoration. In the Tracker, `I` is not a letter, it's a *value* meaning Incomplete, sitting in a numeric column beside grades like 91 and 68 and triggering a 30-day deadline. A monospaced, disambiguated face is what keeps that unambiguous.

### Scale

Base is **15px**, not 16 — this is a dense administrative tool read at a desk. Grid cells drop to 13px.

| Token | Size | Weight | Use |
|---|---|---|---|
| `text-display` | 30px | 700 | Page title, used sparingly |
| `text-h1` | 24px | 600 | Screen heading |
| `text-h2` | 19px | 600 | Section heading |
| `text-h3` | 16px | 600 | Card and panel heading |
| `text-body` | 15px | 400 | Base |
| `text-sm` | 13.5px | 400 | Secondary copy, table text |
| `text-label` | 12px | 500 | Form labels, chips |
| `text-micro` | 11px | 500 | Column headers, eyebrows (uppercase, +0.11em) |
| `text-data` | 13px | 400 | **DM Mono** — grade cells, IDs, figures |

### Known limitation

**DM Mono ships only three weights** — Light, Regular, Medium. No bold. If the grid later needs a heavier weight for emphasis (a failing grade, say), we swap the mono face rather than fake it. Flagged now so it isn't discovered mid-design.

---

## 4. Shape, depth and motion

**Radius** is restrained — 2/3/5/8px. A data tool shouldn't look like a toy. Pills (`radius-full`) are reserved for status chips only.

**Elevation is only for things that genuinely float.** Dropdowns, modals and drawers get a shadow; tables, panels and cards use borders. If everything is lifted, nothing is. There is one exception — `shadow-frozen`, the shadow cast by the Tracker's frozen identity columns over the scrolling course columns, which is doing real work: it tells you the grid has scrolled.

**Motion** is 90–200ms, ease-out. These users are typing, not admiring. `prefers-reduced-motion` is honoured globally.

---

## 5. Focus — the part that matters more than usual

End-of-semester bulk entry is **entirely keyboard-driven**: arrows, Tab, Enter, working down a whole column for a cohort of fifty. Section 12 of the understanding document calls this the heaviest flow in the product.

If the caret is ever ambiguous, **a secretary types a grade into the wrong student's row.**

So:

- Global focus is a **2px teal ring, 2px offset**.
- Inside the grid the ring goes **inward** (`outline-offset: -2px`) so it can never overlap a neighbouring cell and make two cells look active at once.
- A focused grid cell also takes the `selected` wash, so the active cell is legible from across the desk.

---

## 6. Print

Not a nicety — a stated requirement. These sheets get printed and emailed.

Colour is preserved where the printer supports it, but **never relied on**: every status row keeps a left stripe drawn from its `-edge` token, and the written label is always in the markup. Table headers repeat across pages; rows don't break mid-row.

---

## 7. Grid measurements

The Progression Tracker's own dimensions live in the system, because the hero screen's density is a design decision, not a component detail.

| Token | Value |
|---|---|
| `--grid-row-h` | 34px |
| `--grid-row-h-compact` | 28px |
| `--grid-cell-px` | 8px |
| `--grid-id-col-w` | 84px |
| `--grid-name-col-w` | 148px |
| `--grid-grade-col-w` | 62px |

Sized so a five-semester programme's full course width fits at 1440px with the identity columns frozen. **This will be re-measured against the real course catalogue** — Q4 of the client questions — and the grid is being designed for 40+ columns, the worst realistic case, rather than a comfortable one.

---

## 8. Decisions recorded

| Decision | Reasoning |
|---|---|
| **Primary is deep teal `#0F6C68`** | The only workable hue gap; reads clinical without being sterile |
| **Neutrals are warm, not cool** | The warm-ground / cool-accent pairing is what makes this not look templated |
| **DM Sans + DM Mono** | Modern and open for the interface; disambiguated and aligned for data |
| **Base type is 15px** | Dense desk tool, not a marketing site |
| **Status colours get three tokens each** | Recognition, greyscale survival, and legible text are three different jobs |
| **No ninth green for "success"** | Green already means *opted out permanently*. Confirmation reuses the primary. |
| **Graduated has no row colour** | It's not an exception. It becomes a filter. |
| **Borders over shadows** | Elevation reserved for what actually floats |
| **🌙 No dark mode in v1** | Would double the design surface across ~115 screens for an office tool with four daytime users. Tokens are structured so it can be added later without touching a component. |

---

## 9. What comes next

Stage 1: **the app shell and the Progression Tracker, designed together in one pass** — because the shell's proportions are decided by how much horizontal room the grid needs.

---


---

## 10. Amendments from screen #1 (2026-09-03)

Stage 0 was written before any screen existed. Building Login found four things
wrong with it. All four are fixed in [`src/index.css`](../../../src/index.css);
this section records why, so none of them creep back.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | `duration-instant` · `-quick` · `-panel` | Same names, added as `@utility` | Tailwind v4 has **no theme namespace behind `duration-*`** — it takes bare numbers or arbitrary values only. All three motion tokens compiled to **nothing at all** when used as classes. Every transition in the system was silently instant. |
| 2 | `ink-faint` used as a text colour | ⚠️ **Not a text colour.** Incidental use only | Measured at **3.87:1** on white and **3.55:1** on the sand ground — below AA. A warm near-white ground carries **three** text greys, not four: `ink`, `ink-2`, `ink-muted`. Placeholders moved to `ink-muted` (6.15:1, still obviously lighter than an entered value at 16.26:1). Disabled control text keeps `ink-faint` — WCAG 1.4.3 exempts inactive components, and disabled *should* look inactive. |
| 3 | `radius-sm: 3px /* inputs, cells, badges */` | `radius-field: 8px` for inputs and buttons; `radius-sm: 3px` keeps grid cells, badges and inline editors | 3px is right for a 34px grid cell and wrong for a 44px field. At that size a hairline radius reads as unfinished rather than restrained. |
| 4 | — | `radius-xl: 16px` · `spacing-frame-x: 62px` / `spacing-frame-y: 32px` · `text-hero: 40px` · `shadow-focus-ring` · `shadow-field` · `shadow-action` · `shadow-hero` | New values the sign-in split needed. Named rather than inlined, because #2–4 reuse the same frame. |

### The rule that came out of this

> **Hierarchy below `ink-muted` is made with size and weight — never by fading
> text below legibility.** The same rule applies on the dark hero panel: every
> tinted colour there is a solid token with **no opacity modifier**, because
> the panel's lightest point and its darkest are five stops apart, so any
> `/70` that works at one end fails at the other.

**The teal corollary, measured twice.** On any lit teal surface — the sign-in
hero, the sidebar rail — **`teal-300` is not a text colour.** It lands at
3.92:1 on the rail's lit top and failed the hero panel's audit too. The three
that carry text on teal are **`sand-0`, `teal-100` and `teal-200`**; teal-300
and below are for graphics and dividers only. Group eyebrows use teal-200 and
take their hierarchy from being 11px tracked caps against 13.5px labels.

### The hero surface

`hero-surface` and `hero-dots` are the sign-in panel, and they are in the
design system rather than in the component because #2–4 share them.

Three layers, not a two-stop gradient: a teal-400 bloom top-left where the
light is, a warm sand bloom bottom-right (the only thing tying the dark panel
back to the sand ground), and a 152° base from teal-800 to teal-900. The dot
grid is masked to the top-left quadrant so texture never competes with the
heading.

**The bloom is capped at `0.20`.** That puts the panel's lightest point at
`#135b57` — the lightest this surface can go and still carry `teal-200` text
at AA (5.66:1). The first pass used `0.34`, which lifted the peak to `#1d7671`
and put **five** of the panel's text colours below AA. Light is worth having,
but not at the cost of the words sitting on it.

Stat cards on the panel are **recessed** (`bg-black/20`), not lifted glass.
Lifting them put the figure at 6.47:1 and its note at 2.41:1; darkening puts
the figure at 10.19:1 — and a dark inset card with a hairline edge reads
crisper on teal than a glowing one does.

### Scrollbars — hidden app-wide

Dinesh's call, 2026-09-03. `scrollbar-width: none` plus `::-webkit-scrollbar
{ display: none }` on `*`. Scrolling itself is untouched — wheel, trackpad,
arrows, Page Up/Down, Home/End and keyboard focus all still work.

**The cost, stated plainly so it is not rediscovered at screen #8:** a hidden
scrollbar also hides the only *passive* signal that content continues out of
view. On a page whose content all fits, that costs nothing. On the Progression
Tracker it costs a lot — 40+ course columns run off to the right, and the
scrollbar is how a secretary knows they are there at all.

So `scrollbar-visible` exists to opt back in, and the Tracker's horizontal
scroll container uses it. The rule for every other scroll container:

> Hide the bar when the content's extent is obvious. Opt back in — or add an
> explicit affordance — when the bar is the only thing telling the user there
> is more.

Sign-in uses the hidden default in both columns. The form column scrolls
internally rather than clipping (see `AuthLayout`), which on a short viewport
now happens with no bar at all — acceptable, because the alternative was the
Sign in button below the fold.

### Page height — **min**, never fixed

> ⚠️ **This section was reversed on 2026-09-03.** It previously said the
> opposite — use `h-screen` and never `min-h-screen` — and that was wrong.
> The original text is worth knowing about because the reasoning sounded
> right: Tailwind sets `border-box`, so `h-screen` plus the frame padding
> fits the viewport exactly and the page can never scroll.
>
> **The flaw:** a fixed height does not make tall content fit. It only moves
> the overflow somewhere nobody can see. Clamped, sign-in looked correct on a
> 900px viewport and silently lost the bottom of its hero panel on a 768px
> laptop — which is the congested appearance clamping was meant to prevent.

**The rule.** A full-viewport screen sets a **minimum** height on its content
grid and lets content decide the rest:

```
outer   min-h-screen  px-frame-x py-frame-y        (no fixed height, no overflow-hidden)
grid    lg:min-h-[calc(100vh - 2*var(--spacing-frame-y))]
```

On a roomy screen the grid fills the viewport exactly and the page does not
scroll. When a column needs more room than that, the auto-sized row **grows**,
the page scrolls, and nothing clips or shrinks.

**Two things break it, both easy to add back by accident:**

| Don't | Why |
|---|---|
| `h-full` on a stretched grid item | It resolves to the row height, so the item's content overflows a row that never grew to fit it. This is exactly how the hero panel lost its pull-quote. `align-items: stretch` already gives a grid item the full row — it needs no height of its own. |
| `min-h-0` on a flex child that holds the content | It licenses that child to shrink below its content. The automatic minimum (`min-height: auto`) is what forces the row to grow, and it has to be left alone. |

**Never shrink content to avoid a scrollbar.** Compressing padding and type to
squeeze into a short viewport degrades the screen for *everyone* in order to
serve the smallest one. Scrolling costs nothing on the small screen and
nothing at all on the large one.

The frame itself is asymmetric — **62px at the sides, 32px top and bottom**.
Vertical space is the scarce one, because the hero panel and the form column
both compete for it; horizontal space is what a 52px square inset made look
cramped at the sides.

**One consequence to watch, since scrollbars are hidden app-wide:** a page that
scrolls has no visible affordance. On sign-in that is survivable because the
form column is ~500px and centred, so it lands inside the first viewport even
on a short screen, and what falls below the fold is the decorative tail of the
hero. Any screen whose *primary action* can fall below the fold must opt into
`scrollbar-visible`.

### Verification

Every text/background pair on screen #1 was measured, including blended
opacities and the hero gradient sampled at its lightest and darkest points.
**36 pairs, 0 failing.** Worth repeating per screen — the failures here were
all invisible to the eye and obvious to arithmetic.

---

## Related

| Document | What it holds |
|---|---|
| [`src/index.css`](../../../src/index.css) | The implementation — every token, base rule, focus behaviour and print rule |
| [`../01-page-list/COMPLETE-PAGE-LIST.md`](../01-page-list/COMPLETE-PAGE-LIST.md) | Every screen, and the design order this is stage 0 of |
| [`../../02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md`](../../02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | Section 15 — the UI/UX principles this system implements |
| [`../../06-client-questions/ENGLISH-QUESTIONS.md`](../../06-client-questions/ENGLISH-QUESTIONS.md) | Q4 (course list) re-measures the grid; the real `COLOR CODES` file refines the status hues |

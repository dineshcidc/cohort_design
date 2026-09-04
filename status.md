# 📌 Easy Cohort — Working Status

> **👋 Read this file first, every morning, before resuming work.**
> It tells you exactly where we stopped and what comes next.

---

## Purpose of this file

A single place that answers, at a glance:

- **What we completed or discussed** on the last working day
- **What is currently in progress**
- **What we need to do next**
- **Important decisions** we've locked in
- **Pending items and blockers**
- **Points to remember** so we don't re-litigate settled ground

The goal is simple: the next morning, reading this file alone should be enough to pick the work straight back up with a clear head — without re-reading every document or re-deriving decisions we already made.

## 📏 The rule for maintaining this file

| | |
|---|---|
| **Update it** | **Only when we close the work for the day.** |
| **Do NOT update it** | After every individual task, or on every small work update during the day. |

One entry per working day. Newest day at the top.

**This is the only status file.** There is no archive folder — everything lives here, so there is never a question of which one is current. When an old day's detail stops earning its place, trim the entry down to a line or two rather than moving it elsewhere.

**Template for each new entry:**

```markdown
## 📅 YYYY-MM-DD (Day N)

### ✅ Completed today
### 🔄 In progress
### ⏭️ Next up
### 🔑 Decisions made
### ⏸️ Pending / blocked
```

---

# 🎯 Where we are right now

| | |
|---|---|
| **Project** | Easy Cohort — nursing student cohort management web app |
| **Dinesh's role** | UI/UX Designer |
| **Stack** | Vite + React 19 + Tailwind CSS v4, no UI library |
| **Process** | **Step 1 Understand → Step 2 Plan → Step 3 Design** |
| **Current step** | ✅ Step 1 complete · ✅ Step 2 agreed *(rescoped to Phase 1)* · 🎨 **Step 3 Design — in progress** |
| **Phase 1 scope** | **59 screens** · 4 done (#1–3 Auth, #6 App Shell) · **#7 Dashboard built, 🟡 awaiting sign-off** · 9 deferred to Phase 2 |
| **App state** | Design system + Auth (#1–3) + App Shell (#6) + **Dashboard (#7)** built and compiling. Hash routing across all sections; sections not yet designed are empty by design. |
| **Palette** | 🎨 **Azure Blue `#2A58B2`** on a cool ground `#F6F7F9`. Changed from deep teal 2026-09-04 at the client's request — **colour only, zero UI change.** Neutrals went cool and `sand-*` was renamed `slate-*` in the same pass. |
| **Blocked on** | **#8 only.** Client **Q1–Q4** are genuinely blocking the Progression Tracker. Everything else — including all of Cohorts — is designable. |

## 👉 NEXT ACTION — start here after a restart

> ### 🗣️ Discuss **#9 Cohorts List** — talk it through BEFORE designing.
>
> Dinesh's explicit instruction, restated at the close of Day 5: **#8 is
> skipped, we start the Cohorts menu, and the discussion comes before the
> design.** Do not open an editor first.
>
> ✅ **The palette work is DONE and is not a blocker.** Day 5 swapped teal →
> Azure Blue across every screen, converted the neutrals to cool, renamed
> `sand-*` → `slate-*`, and updated every doc. It went to the client for
> confirmation; **that answer is not needed to start #9.** Do not re-open the
> palette tomorrow — if the client asks for changes they land on tokens in
> `src/index.css`, and the screens do not move.
>
> **Why we are at #9 and not #8** — settled on Day 4, do not re-litigate:
> **#8 Progression Tracker is skipped, not delayed by choice.** Client
> **Q1–Q4** decide what a single grade cell holds — letter vs percentage, what
> the asterisk means, whether a repeat overwrites, and the real course list.
> The cell is the atom the whole 40+ column grid is built from, so designing
> around a guess means rebuilding it when the answers land. The questions went
> out 2026-09-03; answers were expected 2026-09-04 and **had not arrived** by
> the close of Day 4.
>
> **Why Cohorts is safe** — the Day 3 rule holds: *structural unknowns block
> design, content unknowns do not.* Every structural fact #9–14 needs is
> settled. The one open content item is **Q13** (NCLEX tested/passed), which
> lands on #10's overview and #13's graduate flow — design the place for it and
> gate it behind a flag, exactly as the Dashboard already does with
> `PENDING_Q13_LICENSURE`.

**The Cohorts menu — what is already settled going in (#9–14)**

| Screen | The structural fact that is already decided |
|---|---|
| **#9 Cohorts List** | Identity is the code — `0825`, `1226` — **MMYY of expected graduation**. ⚠️ The code alone is **not** an identifier: an RN and a PN cohort can both be `1226`, so programme can never be dropped to save a column. |
| **#10 Cohort Detail** | Overview · Roster · Progress by semester. Roster **must** distinguish original intake from **reinstated joiners** — the ACEN formula depends on it permanently. |
| **#11 Create / Edit Cohort** | Carries the frozen **census-date headcount**. |
| **#12 Advance to Next Semester** | 🔥 The button that replaces their worksheet-renaming ritual. |
| **#13 Graduate Cohort** | 🔴 Must capture **on-time vs late** — the ONLY place it is captured since #19–24 were deferred, and it cannot be derived afterwards. |
| **#14 Add Students to Cohort** | As original intake, **or** as reinstated joiners entering mid-programme. |

**A head start already exists.** The Dashboard's `CohortsInFlight` is literally
this menu's index page, and `src/screens/dashboard/demoData.js` already holds
real cohort shapes — six cohorts, two sites (Martin · Bibb), three programmes
(RN 5 sem · PN 3 · Transition 2–3), the shared-code case, and per-cohort
student and exception counts. **Reuse it; do not invent a second set of demo
cohorts that disagrees with the Dashboard.**

⚠️ **#7 is still not signed off — and the visual review found something.**

The **visual pass at 1280 / 1024 is now DONE** (Day 5, during the palette
change). Dinesh's explicit sign-off is still outstanding, and there is now one
open item to decide first:

> 🟠 **At 1024 with the rail open, `Cohorts in flight` wraps badly.** Main is
> 696px against the table's `min-w-[680px]`; `table-fixed` splits six equal
> columns at ~113px each, and **"5 of 5" breaks across three lines**, as does
> "Advance to Sem 4". Nothing clips or overflows — Day 4's arithmetic was right
> that it *fits* — but fitting and reading well are different things.
>
> **Pre-existing and identical in teal; not a palette bug.** Recommendation:
> decide it inside #9's discussion rather than patching now, since #9's table
> will set the pattern for every list after it. **Dinesh's call.**

**To run the app:** `npm run dev` — no background server is running. It comes up on **5173**, or 5174 if that is taken.

**Start-here documents**

| Document | What it is |
|---|---|
| [`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md) | 🗺️ **The design progress map.** 59 Phase 1 screens in order. Where we are, what's next. |
| [`docs/03-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/03-planning/PHASE-1-UNDERSTANDING-TA.md) | 🇮🇳 **Phase 1 முழு புரிதல் (தமிழ்)** — purpose, deliverable, all nine flows, how they connect, design order. Written 2026-09-03 for design-phase clarity. |
| [`docs/03-planning/02-design-system/DESIGN-SYSTEM.md`](docs/03-planning/02-design-system/DESIGN-SYSTEM.md) | 🎨 Stage 0 — the tokens every screen is built from |
| [`src/index.css`](src/index.css) | The design system implementation — the single source of truth |
| [`docs/03-planning/01-page-list/QUICK-SCREEN-LIST.md`](docs/03-planning/01-page-list/QUICK-SCREEN-LIST.md) | 📄 What goes inside each of the 70 screens |
| [`docs/03-planning/01-page-list/COMPLETE-PAGE-LIST.md`](docs/03-planning/01-page-list/COMPLETE-PAGE-LIST.md) | The detailed page list — 17 flows, ~115 screens and states, closed checklist in §22 |
| [`docs/02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md`](docs/02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | ⭐ The full project understanding (v2) |
| [`docs/06-client-questions/ENGLISH-QUESTIONS.md`](docs/06-client-questions/ENGLISH-QUESTIONS.md) | The 12 questions ready to send to Betty |
| [`docs/04-client-docs/`](docs/04-client-docs/) | The client's real material + our understanding of each of the 4 topics |

---

# 📅 2026-09-04 (Day 5 — second session, same date)

> Day 4 had already closed when **client feedback arrived**, so this is a
> separate session on the same calendar date rather than a new working day.

### ✅ Completed today

**🎨 THE PALETTE CHANGED — deep teal → Azure Blue. Colour only.**

The client asked for an Azure Blue theme. **No workflow, feature, layout,
component, spacing or flow changed** — that was the constraint Dinesh set and
it held throughout. Run as five agreed steps, one at a time, each reviewed
before the next began.

Full record in `DESIGN-ROADMAP.md` under **🎨 PALETTE CHANGE** — not repeated
here, because that is the roadmap's job. Published analysis:
[Easy Cohort Azure](https://claude.ai/code/artifact/58eb3665-2961-438c-80bd-5446e26a66ab).

| | Was | Now |
|---|---|---|
| Primary | `teal-600` `#0F6C68` | **`azure-600` `#2A58B2`**, OKLCH hue 262° |
| Ground | warm sand `#F7F5F0` | **cool `#F6F7F9`** |
| Neutral ramp | `sand-*`, warm ≈40° | **`slate-*`, cool 265°** |
| Sidebar active | ground-coloured punch-through | **pure white** — a lift, not a hole |
| `info-*` | `#1F6B94` | folded onto the azure ramp |

**The method that made it safe.** The colour maths was validated *first* by
reproducing the six contrast ratios already written in the codebase against
the existing teal — all six to the decimal, including reconstructing the hero
panel's lit peak to `#135B57`, exactly the value `index.css` records. Only
then was it turned on azure. **Every one of the twelve recorded ratios
improved, by +0.44 on average.**

**Both ramps kept their exact lightness curve**, which is why no screen shifted
in emphasis. Only hue and temperature moved.

### 🔑 Decisions made

| Decision | Note |
|---|---|
| **Hue 262°, not azure's own 210°** | The client's inherited **Incomplete grade** blue sits at 202°. Eight degrees apart, the app's primary and a student's academic state would have been the same colour. 262 still reads azure, carries the violet lean Dinesh asked for, and opens the gap to 24°. |
| **Chroma 0.152 of an available 0.223** | 68% of gamut. Rich, but short of the neon end — keeps faith with "restrained, not a toy". |
| **Neutrals go cool** | Not a preference. Sand sat **173°** from azure — within 7° of the exact complement — so the *identical* sand began reading more yellow beside blue than it ever did beside teal. The sand did not change; its opposite arrived. |
| **Auth and portal share one ground** | An interim pass gave auth its own tinted ground `#EEF1F7` and its own neutral overrides. Dinesh rejected the tint as too heavy — correctly, it read as a blue *field* rather than a ground. The ramp conversion then made the whole scaffold redundant and it was **deleted**. |
| **`sand-*` renamed `slate-*`** | 73 references. A ramp named for a colour it no longer holds is the same landmine `--color-teal-600` briefly was. |
| **Status colours untouched** | All 24 status tokens and all danger/warn tokens verified unchanged. The amber "In exception" card stays amber — it is a semantic warning, not theme colour. |

### ⚠️ Three rules this created — live from #8 onward

1. **`azure-100` is NEVER a grid row or cell surface.** It measures **1.1** in OKLab distance from the client's Incomplete-grade fill `#E3F0F9` — very nearly the same swatch, so a selected row would read as an Incomplete grade. Selection stays on `azure-50` (2.8 from its nearest status fill; `teal-50` sat at 3.1). Written into `--color-selected` in `index.css`.
2. **Separation from status is now by VALUE alone.** Teal had a 102° hue gap it never needed. Azure has 24°. The dark-and-saturated vs pale-fill rule is the *only* thing left doing that work.
3. **The hero bloom's `0.20` cap is no longer a limit**, only a preference — azure has headroom to ~0.34 where teal broke AA. Re-measure rather than trust the note; the ceiling moves with the ramp.

### 🪤 Traps found — all four would have shipped silently

| | Trap |
|---|---|
| 1 | **Nine `rgb()` triples encoded palette values numerically** — five teal (shadows, blooms), four warm-sand (`rgb(34 32 28)`). A search for "teal" or "sand" finds none of them. |
| 2 | **`public/favicon.svg` hardcodes its colours** and lives outside `src/`. Its own comment warned *"if either token moves, this file has to move with it by hand"* — and the first sweep still missed it. |
| 3 | **Tailwind v4 scans comments.** A stale `var(--color-teal-600)` inside that favicon comment was injecting a dead token into the production bundle. Fixing the comment cleared it. |
| 4 | **Four `var(--color-teal-800/900)` references lived inside `index.css` itself**, in the hero and rail gradients. A component-scoped grep missed them; the sign-in panel and sidebar would both have fallen back to transparent. |

### 🔎 Found by the visual pass — NOT a colour bug

**At 1024 with the rail open, `Cohorts in flight` degrades.** Main is 696px
against the table's `min-w-[680px]`; with `table-fixed` splitting six equal
columns that leaves ~113px each, and **"5 of 5" breaks across three lines**, as
does "Advance to Sem 4". Nothing clips and nothing overflows — Day 4's
arithmetic was right that it *fits* — but fitting and reading well are
different things, and only a visual check could show it.

**This is pre-existing and identical in teal.** It is exactly what #7's
outstanding visual review existed to catch. Day 4 already flagged 1024-rail-open
as *"the constraint to remember the moment #9's table wants to be wider"* — and
#9 is next.

### 🔄 In progress

Nothing mid-flight. Build compiles, no half-finished work, working tree is all
intentional change.

**📤 The azure theme went to the client for confirmation at the close of Day 5.**
Dinesh is sending it. **We are NOT waiting on that answer to continue** — the
theme is applied throughout, the app is consistent, and #9 Cohorts is design
work that sits on top of the palette rather than inside it. If the client comes
back with changes, they land on the token file, not on the screens.

### ⏭️ Next up

> ### 🎯 TOMORROW = #9 COHORTS LIST. Discussion first, then design.

1. **🗣️ Discuss #9 Cohorts List, then design it.** Unchanged from Day 4 — discussion first, design second. Everything already settled about #9–14 is in *NEXT ACTION* at the top of this file. **This is the day's main work.**
2. **Decide the 1024 table wrap.** Recommendation: fold it into #9's discussion rather than patching now, since #9's table sets the pattern for every list after it. **Dinesh's call.**
3. **Close out #7** — the visual review is now done (and found the item above); Dinesh's sign-off is still outstanding.
4. **#8 Progression Tracker** the moment Q1–Q4 land.
5. **Chase the PM** on the `cohort_status` / `course_status` enum values. Still outstanding since Day 3.
6. Before anything is shown to the client: turn off `DEMO_ALWAYS_SUCCEEDS` in `LoginPage.jsx` and replace the hotlinked Unsplash photo.

### ⏸️ Pending / blocked

| | |
|---|---|
| 📤 **Client: azure theme confirmation** | Sent at the close of Day 5. **Does NOT block #9 or anything else** — if changes come back they land on `index.css` tokens, not on screens. The palette-change method is repeatable: measure the existing ratios first, match the lightness curve, then sweep for the numerically-encoded values a name search cannot find. |
| ⛔ **Client Q1–Q4** | Blocks **#8 only.** Still not arrived. |
| ⏳ **Client Q13** | NCLEX tested/passed. Does not block Cohorts — gated behind `PENDING_Q13_LICENSURE`. |
| ❓ **PM: enum values** | `cohort_status` / `course_status`. Needed for #9–10. |
| 🟡 **#7 sign-off** | Visual pass **done**; Dinesh's sign-off outstanding. |
| 🟠 **1024 rail-open table** | Decision needed. Pre-existing, not palette-related. |
| 🧹 **`--color-field` / `--color-field-line`** | Now duplicates of the cool ramp — their "one neutral value in a warm ramp" reason is gone. Should fold into `slate-50`/`slate-200` and be deleted. Inert, so not urgent. |

---

# 📅 2026-09-04 (Day 4)

### ✅ Completed today

**🎨 #7 Dashboard built** — four sections on the sand ground, 32px apart:
page header → four stat cards → Needs attention beside Recent changes (380px)
→ Cohorts in flight, full width. Built over four review rounds. Full record of
every decision and every rejected pass is in `DESIGN-ROADMAP.md` row #7 —
**not repeated here**, because that is the roadmap's job.

The three things worth carrying forward:

- **The queue leads the body and sets its row height.** It is the product's
  only internal alerting channel, so it gets the weight; the feed beside it is
  absolutely positioned and scrolls inside instead of stretching the row.
- **No chart, deliberately.** The two plottable figures move once a term.
- **The page header ended with no surface at all**, after six passes. Above a
  teal rail and a white header card, a sixth surface is one too many whatever
  colour it wears. `welcome-surface` / `welcome-dots` were deleted from
  `index.css` rather than left as dead spec.

**🧱 The App Shell (#6) was amended twice while designing #7** — gaps opened
from 12px to 24px/32px, and the single white content sheet was removed so each
page composes its own white sections onto the sand. Both are recorded in the
roadmap's #6 row. Neither could have been tested before there was content in
the shell.

**✅ Verification pass on #7 — token/build check and layout arithmetic**

- **All tokens resolve.** Built and grepped the output CSS for every custom
  class, including the two silent-failure risks: the colgroup's
  `w-[calc(16.6667%_-_8px)]` and all 16 `bg-st-*-edge` / `ring-st-*-fill`
  classes built from the `STATUS_TOKENS` map. No dead classes.
- **1280 / 1024 arithmetic holds.** One tight spot found: at **1024 with the
  rail open**, main is 696px and `CohortsInFlight`'s `min-w-[680px]` leaves
  **16px of headroom**. It fits today — but it is the constraint to remember
  the moment #9's table wants to be wider.

**🔧 Four corrections applied to #7** — found by a keyboard/a11y pass, all four
carrying a dated `corrected 2026-09-04` note in place:

| | Fix | Where |
|---|---|---|
| 1 | **Focus ring moved onto the stretched link's `::after`.** The row was clickable across its full width but `:focus-visible` outlined only the inline `<a>` box — the code plus programme, ~180px. Drawn *inside* the bounds (`-outline-offset-2`) because `Panel` clips, so an outward ring would lose its edge on the first and last rows. | `CohortsInFlight.jsx` |
| 2 | **Needs attention is a real `<ul>`/`<li>`.** It was bare links in a flex div, so a screen reader got no count and no row boundaries — on the product's ONLY alerting channel, while the feed beside it was already a proper list. | `NeedsAttention.jsx` |
| 3 | **Corrected a false claim in the hidden-scrollbar rationale.** It said the scroll container "keeps its keyboard focusability" — it does not; a div with `overflow-y-auto` and no `tabIndex` is in no browser's tab order. What actually carries the keyboard is that every row is a link. `tabIndex={0}` deliberately NOT added: it buys a second route to content tab order already reaches and charges a dead tab stop for it. | `RecentChanges.jsx` |
| 4 | **Dates switched to US format.** `en-GB` rendered "4 September 2026" — day first — and every short date in the demo data was day-first too. Now `en-US`: "September 4, 2026", `Dec 12`, `Jan 5`, `Sep 2`. The college is in **Alabama** and files with ABN and ACEN. | `DashboardHeader.jsx` · `demoData.js` |

⚠️ **One trap checked rather than assumed** on fix 1: `focus-visible:outline-none`
sets `--tw-outline-style: none`, and the `::after` ring resolves
`outline-style: var(--tw-outline-style)` — which would have silently killed the
ring. Tailwind v4 registers that property as `inherits: false`, so the
pseudo-element falls back to `solid`. Confirmed in the built CSS. **Worth
remembering: this pattern is one property declaration away from failing
silently, and it will be reused on every clickable table row from #9 onward.**

### 🔄 In progress

Nothing mid-flight. Clean stopping point — build compiles, no uncommitted
half-work.

### ⏭️ Next up

1. **🗣️ Discuss #9 Cohorts List, then design it.** Dinesh's instruction:
   discussion first, design second. See *NEXT ACTION* above for everything
   already settled about #9–14.
2. **Close out #7** — visual check at 1280/1024 in a browser, and Dinesh's
   sign-off. Then #7 goes ⬜ → ✅ and the roadmap counters move.
3. **#8 Progression Tracker** the moment Q1–Q4 land. It is the only screen
   genuinely blocked.
4. **Chase the PM** on the `cohort_status` / `course_status` enum values. Still
   outstanding from Day 3, and it now matters sooner — **#9 and #10 render
   cohort status**, so this stopped being a #8-only question today.
5. Before anything is shown to the client: turn off `DEMO_ALWAYS_SUCCEEDS` in
   `LoginPage.jsx` and replace the hotlinked Unsplash photo.

### 🔑 Decisions made

| Decision | Note |
|---|---|
| **Skip #8, go to Cohorts** | Not a delay by choice. Q1–Q4 define what a grade cell holds, and the cell is the atom the whole grid is built from. Designing around a guess means rebuilding it. |
| **Cohorts is safe to design without Q13** | The Day 3 rule again — structural unknowns block, content unknowns don't. Design the place for the NCLEX figures and gate it behind a flag, as the Dashboard already does. |
| **Discussion before design, from now on** | Dinesh's call. #7 took four review rounds and six passes on the page header alone; talking the screen through first is cheaper than discovering it in the browser. |
| **Dates are US format** | Alabama college, ABN and ACEN filings. Fixed at #7 rather than #9 because this was the first dated screen and every screen after it copies whatever this one does. |
| **Reuse the Dashboard's demo cohorts** | `demoData.js` already holds six cohorts, two sites, three programmes and the shared-code case. A second, disagreeing set would be a bug on two screens at once. |

### ⏸️ Pending / blocked

| | |
|---|---|
| ⛔ **Client Q1–Q4** | Blocks **#8 only**. Expected today, **did not arrive.** |
| ⏳ **Client Q13** | NCLEX tested/passed. Does **not** block Cohorts — gate it, as agreed. *(This supersedes Day 3's 🔴 open licensure decision: it was resolved into question 13 and sent to the client, and the Dashboard already carries a gated queue row for it.)* |
| ❓ **PM: enum values** | `cohort_status` / `course_status`. Needed for #9–10, not just #8. |
| 🟡 **#7 sign-off** | Visual 1280/1024 pass and Dinesh's sign-off outstanding. |

---

# 📅 2026-09-03 (Day 3)

### ✅ Completed today

**Closed the 7-point review checklist** — Dinesh asked us to answer it ourselves and close it if confident. Answers are recorded in §22 of `COMPLETE-PAGE-LIST.md`.

| Point | Outcome |
|---|---|
| Menu structure | ✅ Agreed · amended with a **role-based landing page** — secretaries land on the Tracker, Director/Dean on the Dashboard |
| Anything missing | ⚠️ **Flow 17 — Data Import & First-Run added** (6 screens). The list had assumed the system starts empty. It won't. |
| Anything that's creep | ⚠️ TR7 Saved views and SE6 Branding deferred · G7 folded into G1 |
| ABN scope | ✅ Option A agreed — **reframed as one pattern instantiated 8 times**, so it no longer blocks design |
| Tracker early | ✅ Agreed · moved **earlier still**, merged into one pass with the app shell |
| Exclusions | ✅ Correct · responsive target (1440/1280/1024) and internal-alerting home made explicit |
| Brand details | ✅ Resolved — the client asked **us** to propose |

**Key realisation:** the six questions rated 🔴 "would change the design" turned out to be **data questions, not design questions**. Structural unknowns block design; content unknowns don't. That's why the checklist could close.

**Reviewed Betty's answers** (given to CPM on 2026-09-02) — they removed 2 of our questions, reworded 4, and added 1.

- Programme structures: **RN 5 semesters · PN 3 · Transition 2–3**
- Nursing courses need a **minimum of 75%**
- 🆕 **Reinstatement works by testing through the prior semesters** — if unsuccessful, the student restarts the programme. Entirely new; nothing in any client file showed it. Changes SC10.
- **ConcertIDC proposes the branding** for her review
- Her vocabulary is **RN** (not ADN) and **Transition** (not Mobility) — adopt throughout

**🎨 Stage 0 — the design system: BUILT.**

- **Primary: Deep Teal `#0F6C68`** on a **warm sand ground `#F7F5F0`**
- **DM Sans** for the interface · **DM Mono** for grades, IDs, cohort codes
- [`src/index.css`](src/index.css) — full token set, compiling clean, all tokens verified emitting
- [`DESIGN-SYSTEM.md`](docs/03-planning/02-design-system/DESIGN-SYSTEM.md) — the spec and every decision
- The eight status colours redrawn with **three tokens each** — fill, edge, text
- Published: [palette rationale](https://claude.ai/code/artifact/4d34e0f4-bd73-4ddd-b331-3701f6204738) · [full design system](https://claude.ai/code/artifact/92869e4e-761e-4724-81a5-36b3420698db)

**🗺️ Created [`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md)** — the design progress map. All **70 screens** in navigation order, with a definition of "done" and a status mark per screen.

**Housekeeping**
- Removed `docs/01-research/` — Tanglish study notes, fully superseded by understanding v2, and partly wrong
- Removed `docs/05-status/` — **one status file now**, this one
- Created the **12 client questions** in English (`docs/06-client-questions/ENGLISH-QUESTIONS.md`)
- Corrected two arithmetic errors: the page list's column totals, and the screen count (68 → **69 numbered + Global Search = 70**)

### ✅ Also completed today — later sessions

**🔐 Authentication designed and signed off — #1 Login, #2 Forgot Password,
#3 Reset Password.**

- 6/6 split: a teal hero panel left (continuing into the app shell's rail),
  form right, 62/32px frame
- Every state designed, not just the happy path — wrong credentials with a
  pre-lockout warning, deactivated account (warn, not danger), locked out with
  a live countdown, expired and invalid reset links
- **#4 Set Password and #5 Session Expired were removed**, Dinesh's call. #4's
  work goes through #2 → #3; #5's re-auth modal is a development concern, but
  session recovery now rests on **TR8 alone**, which is a #8 requirement.
- ⚠️ `DEMO_ALWAYS_SUCCEEDS = true` in `LoginPage.jsx` — any submit signs in.
  Every failure state is still built; only its trigger is gated. **Must be
  false before wiring an endpoint.**

**🧱 #6 App Shell designed and signed off — sidebar + header only.**

- **Three floating cards on the sand ground** — teal rail, header, content
  sheet, 12px of ground between them. Deliberately not the flush dark-column
  admin pattern; it continues the sign-in page's language.
- Rail collapsed by default (68px / 248px open) because that is what gives the
  Tracker its width. Active item is a **sand-coloured punch-through** with a
  teal icon — the highest-contrast option available, and it survives greyscale.
- 36px rows, 18px icons, 12px labels; tooltips on hover *and* keyboard focus,
  because in the collapsed rail the tooltips **are** the labels.
- Header: rail toggle (teal when open, grey when closed) · centred pill search
  with a live Ctrl/⌘K · user menu with photo.
- ⏸️ **No notification bell.** Restores the page list's own rule: *"no bell
  icon with a badge"* — internal alerting has one home, the Needs Attention
  queue.

**🗄️ Reviewed the PM's DB schema** (`src/assets/easy-cohort_dbSchema.svg`) —
10 tables, 11 relationships, all one-to-many, 10 PKs / 11 FKs reconciling
exactly.

- **Verdict: aligned.** The spine matches our plan. `STUDENTCOHORTENROLLMENTS`
  as its own table is the single most important decision in it, and it is
  right — a student can hold many enrollments, which is what makes
  reinstatement possible without destroying the old record.
- `STUDENTSTATUSHISTORY` matches our #18 Status Change Drawer field for field.
  The Tracker maps cleanly: rows = enrollments, columns = semester_courses,
  cells = grades.
- `COURSES` carries **more** ABN hour fields than we planned — sim, direct
  patient, observation. **#48 needs three extra fields.**
- ⚠️ Flagged back to the PM: `STUDENTCOURSEGRADES` **overwrites** — it cannot
  hold a repeat attempt, which our own page list requires. Also no census
  date, no global terms table, and `cohort_status` is an **enum**, which
  conflicts with #60 making statuses editable.
- ❓ **Open question for the PM:** what are the allowed values of
  `cohort_status` and `course_status`? The client's 8 status colours have to
  map onto them and the diagram does not show enum values.

**⏸️ Phase 1 rescope — Dinesh's call.** Six weeks cannot design 68 screens
well. Three sidebar entries deferred: **Graduates & Outcomes (#19–24)**,
**Academic Terms (#51–52, folded into Cohorts)**, **Audit Log (#65)**. Also
removed the header's term chip, since the schema has no global terms table.
**68 → 59 screens.** Full reasoning in the roadmap's new *Phase 1 scope*
section. Three requirements were carried onto screens that stayed — grade
corrections must not erase the original (#8, #16), census date moves to #46,
on-time vs late graduation is captured at #13.

**🔎 Checked both client Excel workbooks against Phase 1 — one gap found.**

Dinesh asked whether the two client workbooks are fully covered. Verified
against the source understandings rather than from memory:

- **Semesterly Progression Tracking Excel → ✅ fully covered.** All 20 design
  conclusions from that workbook map onto Phase 1 screens.
- **Program Data Example Excel → ⚠️ covered except the NCLEX licensure block.**
  It went out with the Graduates & Outcomes deferral, and that was **my
  misread**: I leaned on *"the values are blank"*, but that workbook's own
  conclusion is the opposite — *"Licensure tracking belongs inside Easy
  Cohort's scope; it is already part of the client's own model, attached to a
  graduating cohort"*, and *"they aren't filling it in… a system that PROMPTS
  for it would deliver real value."* The blank cells are the problem to solve,
  not evidence it is out of scope.

**🇮🇳 Wrote the Phase 1 understanding in Tamil** —
[`docs/03-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/03-planning/PHASE-1-UNDERSTANDING-TA.md),
739 lines, 13 sections. Purpose, deliverable, the client's real yearly cycle,
all nine flows with their screens, how the flows connect, the design order,
and the three requirements that survived the scope cut. Linked from
`README.md`, `docs/README.md` and this file. Written so the flow can be
re-checked without re-reading every English document.

### 🔄 In progress

Nothing mid-flight. Clean stopping point.

⚠️ **One question is awaiting Dinesh's answer** — the licensure fix below.

### ⏭️ Next up

1. **Decide the licensure question** *(below)* — it is small, and it is the
   last gap before the Phase 1 flow can be frozen.
2. **#7 Dashboard — structure only.** Not blocked by anything.
3. **#8 Progression Tracker** once client Q1–Q4 land. Then Cohorts →
   Students → Setup → Reports.
4. Chase the PM on the `cohort_status` / `course_status` enum values — the
   client's 8 status colours have to map onto them, and it is the one unknown
   that could surprise us at #8.
5. Before anything is shown to the client: turn off `DEMO_ALWAYS_SUCCEEDS`
   and replace the hotlinked Unsplash photo. Both are in the roadmap's
   carry-forward table.

### 🔑 Decisions made

| Decision | Note |
|---|---|
| **Primary is deep teal `#0F6C68`** | The only workable hue gap — the client's 8 status colours occupy nearly the whole wheel. Solar Dusk's burnt orange was rejected because orange already means *failed an academic course*. |
| **Neutrals are warm, not cool** | Warm ground + cool accent is what stops this looking like a template |
| **DM Sans + DM Mono** | Dinesh's call on the sans, and correct — Plex read too engineered for these users |
| **Status colours get 3 tokens each** | Recognition, greyscale survival and legible text are three different jobs |
| **No dark mode in v1** | Would double ~115 screens for an office tool with four daytime users. Tokens ready if it's ever wanted. |
| **No ninth green for "success"** | Green already means *opted out permanently*. Confirmation reuses the primary. |
| **Graduated has no row colour** | Not an exception — it becomes a filter |
| **Design order = navigation order** | Dinesh's call. One flagged exception: the Dashboard (#7) gets structure now, numbers after #33. |
| **Base type is 15px, not 16** | Dense desk tool, not a marketing site |

### ⏸️ Pending / blocked

## ✅ RESOLVED 2026-09-04 — fold licensure onto the cohort record?

> **Closed. Do not re-open this on Day 5.** It became **client question 13**,
> which went out with the rest, and the answer now decides the *values*, not
> the shape. The Dashboard already carries the gated queue row for it
> (`PENDING_Q13_LICENSURE` in `demoData.js`), and **#10 Cohort Detail** will
> carry the capture fields behind the same flag. The write-up below is kept
> because it is still the argument for those two fields — only the *awaiting a
> yes/no* at the end of it is spent.

### The original write-up, kept for the reasoning

The only thing standing between our flow and a full replacement of the
client's *Program Data Excel*.

**What is missing.** Their workbook carries this under every graduating cohort,
with the labels present and the values empty:

```
Semester 4 ADN p.m. (1224) GRADS
   Number of graduates who have tested:   ← blank
   Number of graduates who have passed:   ← blank
   NCLEX-RN Pass Rate:                    ← blank
```

**The proposed fix is small.** That workbook's own note: *"It is cohort-level,
not student-level — a count tested and a count passed, per graduating cohort.
That's a small, cheap thing to build."* So it is **not** the six-screen
Graduates section returning. It is two number fields plus a computed rate,
RN and PN separately.

| Where it would live | |
|---|---|
| Capture | **#10 Cohort Detail**, once a cohort is graduated |
| Prompt | **#7 Dashboard** → Needs Attention, "graduated cohorts missing licensure data" |
| Sidebar | **No change** — stays at 7 items |

| Stays deferred | |
|---|---|
| #19 Graduated Cohorts List, #20 Cohort Outcomes Detail | |
| #23, #24 Employment survey | genuinely unsupported today; client Q10 still open |
| #22 Official State Pass Rate | the Board's published figure — needed for ACEN, not for replacing this workbook |

~~👉 **Awaiting Dinesh's yes/no.**~~ → **Answered by routing it to the client as
Q13.** Design the place for it, gate it behind the flag, move on.

---

## Other pending items

**Client — the 12 questions** went out 2026-09-03; answers expected 2026-09-04.
Q1–Q4 block **#8 Tracker** specifically. Nothing else is blocked.

**PM — one question:** the allowed values of `cohort_status` and
`course_status`. The client's 8 status colours must map onto `cohort_status`
and the ER diagram does not show enum values.

**Three schema issues flagged to the PM, no reply yet:**

| Issue | Why it matters |
|---|---|
| `STUDENTCOURSEGRADES` overwrites | Cannot hold a repeat attempt, which our page list requires and the client docs demand |
| No `census_date` anywhere | Without it neither regulator's number is defensible |
| `cohort_status` is a Postgres **enum** | Conflicts with #60 making statuses editable, and with requirement 19's white-label goal |

**Still unknown:** the college's real name (`institution.js` is deliberately
blank), the real course catalogue, and the exact hex values in the client's
COLOR CODES file.

# 📅 2026-09-02 (Day 2)

### ✅ Completed today

**Course correction — reset the process**
- Design work had started too early. Dinesh stopped it and set the sequence: **understand → plan → design**.
- Removed everything that had been designed: the app shell, navigation, component kit, all pages, and the self-invented design system (colours, fonts, tokens).
- App is now a single centred placeholder page. `src/index.css` holds only the Tailwind import — no tokens, no fonts, no custom styles.
- Reorganised all documentation into numbered folders under `docs/`.

**Reviewed all four client materials — Step 1 complete**

| Topic | Material | Outcome |
|---|---|---|
| 1. Semesterly Progression Tracking Excel | 11 screenshots, all tabs | ✅ `UNDERSTANDING.md` written |
| 2. Program Data Example Excel | 4 screenshots | ✅ `UNDERSTANDING.md` written |
| 3. ACEN Annual Report Information | Text | ✅ `UNDERSTANDING.md` written |
| 4. Alabama Board of Nursing Annual Report | Text | ✅ `UNDERSTANDING.md` written |

**Rewrote the main understanding document to v2** — several things in v1 had been wrong, since it was written from research notes alone. Section 16 of that document lists every correction.

**Step 2 — the complete page list**
- `COMPLETE-PAGE-LIST.md` — 16 flows, ~117 screens and states, each with purpose and confidence rating, plus deliberate exclusions and a recommended design order.
- `QUICK-SCREEN-LIST.md` — the simple flat view: sidebar diagram with ordering rationale, then all 65 screens with what goes inside each.

**Housekeeping** — renamed `client-docs` → `04-client-docs` and fixed every reference.

### 🔄 In progress

- **The page list is awaiting Dinesh's review.** A 7-point checklist sits at the end of `COMPLETE-PAGE-LIST.md`.

### ⏭️ Next up

1. **Dinesh reviews the page list** — menu structure, anything missing, anything that's scope creep, the ABN scope recommendation, designing the Tracker early, and the exclusions list.
2. Once agreed → **Step 3: design, page by page and flow by flow.**
3. Design order begins with the design system (needs brand details), then the app shell, then **the Progression Tracker**.

### 🔑 Decisions made

| Decision | Note |
|---|---|
| **Process is understand → plan → design** | No design work until the plan is agreed |
| **No self-invented design system** | Colours, fonts and tokens come from Dinesh's inputs only |
| **Stack: Vite + React 19 + Tailwind v4**, custom components | shadcn/ui and Next.js considered and rejected |
| **Cohort identity = expected graduation month/year** | The client's own convention, e.g. `0825` = August 2025. Stable across terms. |
| **Sidebar: 8 items**, Progression Tracker at #2 | Frequency, lifecycle order, and work-above-configuration all agree |
| **Cohorts sits above Students** | Matches the client's cohort-first workbook; the Tracker is cohort-scoped |
| **ABN report = a copy-ready worksheet, not a PDF** | ABN submission is through their own web portal, frozen once submitted |
| **Two separate regulatory report builders** | ACEN and ABN differ in period, definitions and submission method |
| **Design the Progression Tracker early (stage 2), not last** | The original research said last, but only because the spreadsheet hadn't been seen. It has now. |

### ⏸️ Pending / blocked

**Needed from Dinesh**

| Item | Needed for | Priority |
|---|---|---|
| 🎨 **Brand details** — colour codes, fonts, logo | **Blocks the design system entirely** | 🔴 High |
| Review of the page list | Blocks Step 3 | 🔴 High |

**Needed from the client**

| Item | Why it matters |
|---|---|
| **Blank ABN report form** | Would settle most ABN dropdown and checklist questions |
| **ACEN "Section 1: General Information"** | Referenced in their guidance but not supplied |
| **Real course catalogue** | Course names, credits, theory/lab contact hours |
| **Client video** | Current process, pain points, expectations |

**One open scope decision for the client**
Of ABN's 17 report modules, only about four are student-progression data. The rest is faculty establishment, institutional facts and narrative.
👉 **Does Easy Cohort hold the whole ABN report, or only the student modules?** Our recommendation: the whole thing, implemented as simple annual fields with prior-year carry-forward — most of the value, without building an HR system. It affects the estimate, so it's the client's call. Eight screens are marked 🔵 conditional on this.

---

# 📅 2026-09-01 (Day 1)

### ✅ Completed
- Read all three research files in `docs/01-research/`.
- Built and confirmed a shared understanding of the project.
- Established Dinesh's role as designer, and React + Tailwind as the delivery format.

Day 1's separate detail file was folded into this one on 2026-09-03. Nothing of substance was lost — most of it had already been reversed by the Day 2 course correction, and the rest is captured above and in `docs/02-understanding/`.

---

# 🧠 Points to remember

Settled ground — no need to rediscover these.

**About the product**
- Admin-only. **Students never log in.** Not an LMS.
- ~4 internal users. The **two administrative secretaries** are the heavy daily users — design for them.
- The heart of the project: **never lose a student's history.**

**About the client's real workflow**
- Their workbook has **one worksheet per cohort, named after the cohort's current semester** — so it gets renamed every term. That's the core problem we fix.
- **The `1plus1` program model:** ADN has a **PN exit point at the end of semester 3**. This is what "Embedded PN" means.
- **8 status colours**, and only **exceptions get colour** — active students stay plain white. Keep that instinct.
- **Two kinds of failure**: nursing course (red) vs required academic course (orange).
- **Academic courses are taken out of order** — never enforce left-to-right completion.
- **Exceptions are 30–50% of rows.** Not edge cases.
- **There are no dates anywhere** in their workbook. Time exists only as term codes in free-text notes.

**About the two regulators**
- **ABN:** Oct 1 – Sep 30 · legally required · a **web portal** · 30-day window · asks for your *method*
- **ACEN:** Jul 1 – Jun 30 · accreditation · prescribes the *formula* — completion must be **on-time**, from a census date
- The same college legitimately reports **two different graduation rates**. Never try to reconcile them.
- **Three different enrolment counting dates** across the two — which is why enrolment must be answerable *as at any past date*.

**About how we deliver**
- The design is delivered as a **working React + Tailwind prototype that feels like a real app** — not static mockups. Screens should be clickable and behave, not just look right. *(Established Day 1; the one thing worth keeping from that day's notes.)*
- **We propose the branding.** Confirmed by the client on 2026-09-02 — *"the ConcertIDC team will propose initial branding/UI concepts for Betty's review."* So there are no brand details coming; we present, she reacts.
- The client's word is **RN**, not ADN. And **Transition**, not Mobility. Use their vocabulary throughout.

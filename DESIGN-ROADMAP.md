# 🗺️ Easy Cohort — Design Roadmap

> **The map for the whole design phase.** Every screen, in the order we design them, from the first to the last.
> Open this file, find the next ⬜, design it, mark it ✅, move on.

**Started:** 2026-09-03 · **Order source:** [`docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md`](docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md) — Part 2

---

## Progress

| | |
|---|---|
| **Stage 0 — Design system** | ✅ **Complete** — [spec](docs/02-planning/02-design-system/DESIGN-SYSTEM.md) · [`src/index.css`](src/index.css) |
| **Phase 1 scope** | **47 screens** — 9 deferred to Phase 2 (below), and **12 more removed during the work**: Analytics 8 → 5, ACEN 5 → 3, ABN 4 → 3, and the six Settings screens cut outright on 2026-09-15 |
| **Screens designed** | **40 / 47** — 🔐 Authentication · 🧱 App Shell · 1️⃣ Dashboard · 2️⃣ Progression Tracker · 3️⃣ Cohorts · 4️⃣ Students · 📈 Analytics · 🎓 **ACEN** · 🏛️ **ABN** · 7️⃣ Setup *(8 of 8)* · 👤 Users & Access · #57 My Profile |
| **Currently on** | ✅ **Every Phase 1 module is designed** — except the two whose scope is still undecided (below). The last one, 🏛️ **ABN**, was built on 2026-09-24 — three screens, seven steps, each reviewed by Dinesh before the next.<br><br>🏛️ **ABN COMPLETE 2026-09-24.** The four screens this roadmap scoped became **three**: #40's navigator became the worksheet's left column, and #42's submission record is the sheet's frozen state (`#/reports/abn/archive/:year`). #41's "Pages ×17" is **one data-driven form**: seventeen definitions in `abnModules.js`, four kinds of module. [`06-Dinesh-Explantion/Reports/abn.md`](docs/06-Dinesh-Explantion/Reports/abn.md) is the plain-language walkthrough; `#/dev/reports-abn` is the developer map.<br><br>✅ **The NCLEX code no longer blocks anything** — Betty types it herself in a login dialog on the list page.<br><br>📤 **ABN questions to Betty: three questions and seven Yes / No checks**, one message ([`ABN-QUESTIONS-FOR-BETTY.md`](docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md)). None blocks anything. |
| **Next up** | The two open scope questions: **Data Import & First-Run (6)** and **Global Search (1)** — neither has been discussed, and whether they are Phase 1 at all is undecided. Then the overdue **numbers pass** and the **QA sheet** update for ACEN and ABN. `#/dev` carries **ten** drawn maps, ACEN and ABN included. |
| ~~*Previously*~~ | ~~🔥 **#8 Progression Tracker — discussion first, then design.**~~ ✅ **Nothing blocks it.** The course list arrived 2026-09-08 (14 columns, not 40+) and the last six client questions were answered 2026-09-09 — including the two that shape the grid: **Q19 = B**, so a cell holds a letter grade with no dosage marker beside it, and **Q20 = A**, so a row carries a non-progression flag. The four grid questions (one cohort vs many · all semesters vs one · inline vs bulk edit · what prints) were settled on 2026-09-09 against the page list's own locked constraints. |
| ~~*Previously*~~ | 🗣️ ~~**#9 Cohorts List — discussion first, then design.**~~ Dinesh's call at the close of Day 4: **#8 is skipped**, not delayed by choice — client **Q1–Q4** define what a single grade cell holds, and that cell is the atom the whole 40+ column grid is built from. Answers were expected 2026-09-04 and did not arrive. Cohorts is safe to design: every structural fact #9–14 needs is settled, and the one open content item (**Q13**, NCLEX figures) gets a gated placeholder exactly as the Dashboard already does. |

```
Design system  ████████████████████  done
Screens        █████████████████░░  40/47
```

| Section | Screens | Done |
|---|---|---|
| 🔐 Authentication | 3 *(2 removed)* | **3** ✅ |
| 🧱 App Shell | 1 | **1** ✅ |
| 1️⃣ Dashboard | 1 | **1** ✅ |
| 2️⃣ Progression Tracker 🔥 | 1 | **1** ✅ |
| 3️⃣ Cohorts | 6 | **6** ✅ |
| 4️⃣ Students | 4 | **4** ✅ |
| ~~5️⃣ Graduates & Outcomes~~ | ⏸️ 6 | — |
| 6️⃣ Reports — Analytics | 5 *(was 8)* | **5** ✅ |
| 🎓 Reports — ACEN | 3 *(was 5)* | **3** ✅ |
| 🏛️ Reports — ABN | 3 *(was 4)* | **3** ✅ |
| 7️⃣ Setup | 8 | **8** ✅ |
| 👤 Users & Access | 4 | **4** ✅ |
| 👤 My Profile | 1 | **1** ✅ |
| ~~⚙️ Settings~~ | 🗑️ 6 | **cut 2026-09-15** |
| 9️⃣ Data Import & First-Run | 6 | 0 ❓ |
| 🔍 Global Search | 1 | 0 ❓ |
| **Total — Phase 1** | **47** | **40** |

> 🔴 **This counter read 22/59 until 2026-09-21 — fifteen screens and ten days
> behind.** A dev team reading it as the scope list would have been wrong
> twice over: about what is BUILT, and about what is IN SCOPE, since eleven
> screens left the plan during the work and the file never said so.
>
> The arithmetic is the whole of it — built `3+1+1+1+6+4+5+3+8+4+1 = 37`,
> remaining `4+6+1 = 11`.
>
> ⚠️ `status.md` said **40 / 50** on the same morning, and neither figure
> reconciled against the modules. This table is the one that was actually
> counted; `status.md` has been corrected to agree with it.

---

## 🎨 PALETTE CHANGE — 2026-09-04 · teal → Azure Blue

> **Read this before the screen rows below confuse you.** Every entry in this
> file that mentions *teal*, *sand* or a warm ground is a **faithful record of
> the decision as it was made**, and is left standing on purpose. The roadmap
> is a history, not a spec — `docs/02-planning/02-design-system/DESIGN-SYSTEM.md`
> and `src/index.css` are the current truth.

The client asked for an **Azure Blue** theme in place of deep teal. **No
workflow, feature, layout, component or flow changed** — the swap was colour
only. Published analysis: [Easy Cohort Azure](https://claude.ai/code/artifact/58eb3665-2961-438c-80bd-5446e26a66ab).

| | Was | Now |
|---|---|---|
| Primary | `teal-600` `#0F6C68` | **`azure-600` `#2A58B2`** — OKLCH hue 262° |
| Ground | warm sand `#F7F5F0` | **cool `#F6F7F9`** |
| Neutral ramp | `sand-*`, warm hue ≈40 | **`slate-*`, cool hue 265** |
| Sidebar active plate | the ground colour *(punch-through)* | **pure white** *(a lift)* |
| `info-*` | `#1F6B94`, its own blue | **folded onto the azure ramp** |

**What was measured, not assumed:**

- All **twelve** contrast ratios recorded across the codebase were re-measured against azure. Every one **improved**, by **+0.44 on average**.
- The ramp kept teal's **exact lightness curve**, so no screen shifted in emphasis. The neutral ramp likewise kept its former lightness stop for stop.
- **262° not 210°** because the client's inherited Incomplete-grade blue sits at 202°; azure proper would have collided with a student status.

**Three rules this created, all live from #8 onward:**

1. ⚠️ **`azure-100` is never a grid row or cell surface** — 1.1 OKLab from the Incomplete-grade fill. Selection stays on `azure-50`.
2. ⚠️ **Separation from status is now by VALUE alone.** Teal had a 102° hue gap it never needed; azure has 24°. The dark-and-saturated vs pale-fill rule is the only thing left doing that work.
3. ⚠️ **The hero bloom's `0.20` cap is no longer a limit**, only a preference — azure has headroom to ~0.34 where teal did not.

**Traps found during the swap, worth remembering:**

- **Five `rgb()` triples encoded the palette numerically** (shadows, blooms) and a search for "teal" found none of them. The same trap recurred with the neutral ramp — four more shadows encoded warm `rgb(34 32 28)`.
- **`public/favicon.svg` hardcodes its colours** and sits outside `src/`. Its own comment warned about this; the first sweep still missed it.
- **Tailwind v4 scans comments.** A stale `var(--color-teal-600)` inside a favicon comment was injecting a dead token into the production bundle.

---

## ⏸️ Phase 1 scope — what was deferred, and why

**Dinesh's call, 2026-09-03.** Six weeks is not enough to design 68 screens
well, and trying to would produce a broad, shallow pass instead of one
complete end-to-end flow. Three sidebar entries came out. They are **hidden,
not cancelled** — the screens below are struck through in place so the
numbering that ~115 cross-references depend on stays valid.

### The core flow this protects

```
Set up program + courses  →  Create cohort, define semesters + course list
   →  Add students  →  ENTER GRADES IN BULK EACH TERM  ←  the hero
   →  Handle exceptions: fail, withdraw, opt out, reinstate
   →  Advance cohort to next semester  →  Graduate cohort
   →  See where everything stands (Dashboard, Student timeline)
```

Everything else is output (reports), aftermath (outcomes), or day-one only
(import).

### What came out

| Deferred | Screens | Why it was safe |
|---|---|---|
| **Graduates & Outcomes** | #19–24 | Three independent reasons agreed. The client is **not doing this today** — the licensure fields in their own workbook are blank. Our own plan flagged #23 as *"nothing in any client file supports this; a new habit we're asking them to form"*, and client **Q10** is still unanswered. And the PM's DB schema has **no tables for any of it** — he reached the same conclusion separately. |
| **Academic Terms** | #51, #52 | Folded into Cohorts. Reviewing the PM's schema showed there is **no institution-wide terms table** — semesters belong to one cohort, with a free-text name. So the top-level menu had nothing distinct to manage. |
| **Audit Log** | #65 | **Never a client requirement.** Our own understanding doc says *"audit logs required? Given 'never lose history', **we assume yes**"* — our assumption, not their ask. The history users actually need is the **Student Profile timeline (#16)**, which stays and which the page list calls *"the emotional core of never lose history"*. |

### 🔴 Three data requirements that MUST survive the cut

Hiding a screen is free. Dropping a requirement is not — each of these captures
something that **cannot be reconstructed later**.

| # | Requirement | Where it now lives |
|---|---|---|
| 1 | **A corrected grade must not erase the original.** The client docs are explicit: *"the audit trail must handle a corrected grade without erasing the original."* Also our page list: *"repeat attempts side by side rather than overwriting."* | Backend spec + the Tracker cell (#8) and Student Profile grades tab (#16). ⚠️ The PM's `STUDENTCOURSEGRADES` currently overwrites — flagged to him. |
| 2 | **`census_date` and first day of classes must be stored.** *"Without census dates stored as real data, neither regulatory number can be reproduced or defended."* ABN counts enrolment at first day of classes; ACEN at a census date. | Moves onto the cohort semester — **#46 Semester Requirements Editor**. The PM's `COHORTSEMESTERS` already carries `start_date`/`end_date`. |
| 3 | **On-time vs late graduation must be captured at the moment of graduation.** ACEN requires the distinction, and it cannot be derived afterwards without knowing each programme's advertised length *at the time*. | **#13 Graduate Cohort** — which stays, under Cohorts. |

### Knock-on: the header term chip was removed

The shell's **"Fall 2026"** selector went with Academic Terms. It was well
argued — the agreed page list named *academic term context* as one of four
always-visible header elements — but with no global terms table behind it, a
control that cannot work is worse than no control. Recorded in `Header.jsx`
so the reasoning survives if a `TERMS` table ever lands.

### Not cut, but worth knowing

**Reports is the larger saving if six weeks gets tight** — Analytics (8) +
ACEN (5) + ABN (4, where **#41 is *"Pages ×17"***). ABN is the single biggest
chunk in the project and 8 of its modules are already conditional on an
unanswered client question. Left in Phase 1 because the two annual reports are
the client's highest-stakes output and arguably why they are buying this —
but it is the next place to look, not the three menus above.

---

## How to use this file

| Mark | Meaning |
|---|---|
| ⬜ | Not started |
| 🟡 | In progress |
| ✅ | Done — meets the definition below |
| ⏸️ | Deferred post-v1 |

**When a screen is finished:** change its ⬜ to ✅, update the two counters at the top, and move to the next ⬜.

### A screen is ✅ only when all of these are true

1. **Built from the design system** — no invented colours, sizes or spacing. Tokens only.
2. **Designed at 1440px**, checked at 1280px. Read-only screens checked at 1024px.
3. **Its states are designed, not just the happy path** — empty, loading, error, and read-only wherever the screen can be in that condition. Section 17 of the page list lists which apply.
4. **Keyboard works** — visible focus everywhere, and tab order follows reading order.
5. **Print checked** — for any screen that gets printed or emailed (the Tracker, reports, rosters).
6. **Reviewed by Dinesh.**

> A screen that looks right but has no empty state isn't done. That's where most prototypes quietly cheat, and it's called out in the page list for exactly that reason.

---

## ⚠️ One thing to decide before we start

**This order is the navigation order — the order a user walks through the app.** That's a good order to design in: it builds momentum, it matches how you think about the product, and each screen sets up the next.

But it conflicts with the design order we agreed this morning in **one place**, and it's worth knowing now rather than discovering it at screen #7.

**The Dashboard sits at #7 — before Cohorts, Students, Graduates and Reports.** Its entire job is showing numbers that drill through into those screens. Section 21 of the page list says: *"Design it after the detail screens, so its numbers link somewhere real."* Designing it now means inventing figures that point nowhere, then reworking it once the real screens exist.

**Suggested fix, which keeps your order intact:** when we reach #7, design the Dashboard's **structure** — layout, tile anatomy, the Needs Attention queue — then come back for a short **numbers pass** after Reports (#33) is done, when every figure has a real destination. Marked in the table below.

Everything else in this order is sound. Auth first is a good warm-up: low risk, exercises the new design system, and gives us a finished screen quickly.

---

# 🔐 AUTHENTICATION

*Getting the four internal staff securely in. Students never log in.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 1 | **Login** | Page | ✅ | Built as a 6/6 split — hero panel left, form right, 62/32px frame. Six states designed: idle · field validation · submitting · wrong credentials (warns before lockout) · deactivated · locked out with a live countdown. ⚠️ **`DEMO_ALWAYS_SUCCEEDS` is on** for review, so any submit signs in and none of the failure states can be reached from the form — they are built and styled, only their triggers are gated. Must be off before wiring a real endpoint. |
| 2 | **Forgot Password** | Page | ✅ | Built. Request + confirmation. **Never discloses whether an address has an account** — same wording either way. 60s resend cooldown, and "use a different email" because a mistyped address otherwise waits forever for mail. |
| 3 | **Reset Password** | Page | ✅ | Built. Form + expired + invalid + done. Live requirement checklist, one reveal toggle across both fields. ⏳ **Minimum length is 6** (Dinesh's call for the prototype) — see the client-answers table. |
| ~~4~~ | ~~**Set Password** *(first sign-in)*~~ | — | ↩️ | **Removed — Dinesh's call, 2026-09-03.** A newly invited staff member is sent through **#2 → #3** instead: the admin creates the account, the person uses *Forgot password*. Two known costs, accepted: there is no place to confirm the spelling of their own name before it enters the audit trail permanently, and an invitation link inherits the 30-minute reset expiry, which is short for mail read the next morning. |
| ~~5~~ | ~~**Session Expired** *(modal)*~~ | — | ↩️ | **Removed from design — Dinesh's call, 2026-09-03; handled in development.** The modal itself is only re-authentication. ⚠️ **The part that matters does not go away:** §554 of the page list covered session recovery as *A5 + TR8*, so it now rests on **TR8 alone** — unsaved-changes recovery mid-bulk-entry, a stated requirement of **#8 Progression Tracker**. If #8 ships without TR8, nothing protects a half-entered cohort. |

### ⚠️ Carried out of Authentication — must be handled before this ships

| Item | Where | What has to happen |
|---|---|---|
| `DEMO_ALWAYS_SUCCEEDS = true` | `LoginPage.jsx:63` | Any submit signs in and no failure state can be reached from the form. All of them are still built and styled — only their triggers are gated. **Must be `false` before Login is wired to an endpoint.** |
| "Open reset link" button | `ForgotPasswordPage.jsx:118` | Stands in for clicking the emailed link. **Delete when the mailer is real** — production has no such button. |
| `MIN_LENGTH = 6` | `ResetPasswordPage.jsx:43` | Prototype value. 6 is inside brute-force range; the earlier proposal was 12, length-first per NIST SP 800-63B. Needs the college's own IT policy. |
| `institution.name = ""` | `institution.js:27` | The college's real name is in no client file. Blank on purpose so no invented name reaches a demo. Needed for #59 and the ABN report header too — one for Betty. |

---

# 🧱 APP SHELL

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 6 | **App Shell** | Frame | ✅ | Sidebar + header, signed off 2026-09-03. **Three floating cards on the sand ground**, continuing the sign-in language: teal rail, header, content sheet, 12px gap. Rail collapsed by default at 68px (248px open), active item is a **sand-coloured punch-through** with a teal icon, 36px rows, tooltips on hover *and* focus, chevrons on the three parents with submenus, group eyebrows become hairlines when collapsed. Header: rail toggle *(teal when open, grey when closed)* · centred pill search with a live Ctrl/⌘K · user menu with photo. ⏸️ **No notification bell** — restores the page list's own rule. ⏸️ **No term chip** — deferred with Academic Terms.<br><br>🔄 **AMENDED 2026-09-04, designing #7 — Dinesh's call.** Two corrections the shell could not have tested before there was content in it: **(1) the gaps opened up.** 12px → **24px** (`--spacing-shell`) for the page frame and the header-to-content gap, then **32px** (`--spacing-section`) for the rail against everything beside it. The original argument — every pixel belongs to the Tracker — lost to a simpler one: at 12px the three cards read as one slab with seams, and even at a flat 24px the rail read as the left edge of the main column rather than as its own floating card. Costs the Tracker ~56px of width, under 4% at 1440. **(2) The single white content sheet was removed.** It wrapped every page in one card, so every screen became a box of boxes with no room left to say which part mattered. The main area is now transparent and a page composes its **own white sections directly onto the sand**, 32px apart (`--spacing-section`). Consistent padding moves from `AppShell` to the `Panel` component.<br><br>🔄 **AMENDED AGAIN 2026-09-04 — the rail toggle's teal ON state came out.** At teal-100 it read as a mint chip between a warm sand user chip and a cool-grey search field: three fills, three temperatures, in 200px of header. It now takes `surface-alt`, the **same fill as the user chip**, so the header's controls read as one family. That leaves the toggle *lighter* when open than when closed, which is right: collapsed, the rail is 68px of unlabelled icons and this control is the only affordance explaining how to fix that, so it should be findable; open, 248px of expanded teal rail already announces the state at full volume, and a loud toggle on top of it is the same fact told twice. |

---

# 1️⃣ DASHBOARD

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 7 | **Dashboard** | Page | ✅ | **Built 2026-09-04 over four review rounds — awaiting sign-off.** Four sections on the sand ground, 32px apart: **page header** *(24px bold title, 12px live date, and a small **white icon tile** with a teal glyph, on **no surface of its own**)* → **four stat cards** → **Needs attention** beside **Recent changes** (380px) → **Cohorts in flight**, full width.<br><br>**The decisions worth keeping:** the queue leads the body because it is the product's *only* internal alerting channel, and it **sets the height of its row** — the feed is absolutely positioned inside its cell so it contributes no intrinsic height and scrolls inside instead. That scrollbar is **hidden**, safe here *only* because the row height never lands on a multiple of a row, so the last one is always cut mid-way and the content itself signals more below. ⚠️ Does **not** transfer to #8, where 40+ columns run off-screen with no cut row to hint at them — that is what `scrollbar-visible` is for. Stats cut from seven figures to **four**, each one a decision. **No chart, deliberately** — the two plottable figures move once a term. Cohorts table is `table-fixed`, six equal columns, counts centred not right-aligned. Empty state built (`DEMO_EMPTY` in `NeedsAttention.jsx`).<br><br>**The page header took six passes**, and the last one is the lesson: teal gradient *(too much colour at the top of a screen that already has a teal rail)* → bare text *(too little)* → light left-to-right sweep *(a gradient across a 1200×90 band has no room to travel; reads as a colour that could not commit)* → flat teal-50 *(right structure, **wrong temperature** — a cool near-white between a warm ground and warm-bordered white panels reads as a dirty white, the trap `index.css` documents in reverse for `--color-field`)* → flat sand-100 with a dot texture → **no surface at all.** The colour was never going to be right because the CARD was the problem: above a teal rail and a white header, a sixth surface is one too many whatever colour it wears. What is left is a title row on open ground with the accent spent where it belongs — a 48px solid teal mark, ~2,300px² instead of ~100,000. `welcome-surface`/`welcome-dots` were **deleted from `index.css`** rather than left as dead spec.<br><br>⚠️ Numbers invented, metric set provisional — **numbers pass returns at #33**. ✅ **Q13 answered 2026-09-09 — A.** The gate is gone and the licensure queue row is **derived** from `licensure.js`; a second derived row joined it for **Q20 = A**, non-progression (two course withdrawals in separate semesters), which is where "warn us as soon as it happens" has to land — the queue is the product's only internal alerting channel. Still to check: 1280 / 1024, keyboard pass, Dinesh's sign-off. |

---

# 2️⃣ PROGRESSION TRACKER 🔥

*The hero screen. The reason the product exists.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 8 | **Progression Tracker** | Page | ✅ | **Built 2026-09-09.** TR1 grid · TR2 selector · TR3 inline editor · TR4 bulk entry · TR5 row status · TR6 legend · TR8 unsaved-changes · print view. Route `#/tracker`, `src/screens/tracker/`. The build found two defects nothing else could: a **Mobility cohort was given the full RN curriculum** — `cohort.program` reads "RN" and only `track` says Mobility, so `curriculumProgram()` now decides — and the **six transition prerequisites had no columns at all**. <br><br>*Original scope note:* 🔥 **The one that matters.** Frozen identity columns · course columns scrolling · nursing vs academic visually distinct · only exceptions tinted · inline cell editor · **bulk entry mode** · status legend · unsaved-changes recovery. **Never grey out a "future" column** — academic courses are taken out of order. **The bar: if a secretary keeps Excel open beside it, we failed.** |

---

# 3️⃣ COHORTS

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 9 | **Cohorts List** | Page | ✅ | **Built 2026-09-07.** Identity is a FOUR-part chip (decision D3) — `code · programme · site · sitting` — because Client Q5 confirmed "PN A"/"PN B" are the Martin and Bibb campuses, leaving sitting as a separate discriminator. Status is a visible **segmented lens** (In flight · Graduated · All) rather than a dropdown, defaulting to In flight, because a list silently hiding every graduated cohort is an audit finding waiting to happen — and the count reads "6 of 10", never "6". The last numeric column **swaps with the lens**: Progression for in-flight, Completion for graduated, because those are different measures the client calls by one name. `table-fixed` replaced by content-driven widths + `overflow-x` (**D4**), which also closed Day 5's open 1024 wrap item as a pattern fix rather than a patch. |
| 10 | **Cohort Detail** | Page + tabs | ✅ | **✅ COMPLETE 2026-09-08 — all three tabs built.** Progress-by-semester landed on 2026-09-08 once Q14–Q16 came back, which makes the Cohorts module finished end to end. Three columns only — Started, Ended, Progression % — because their understanding doc says "build it exactly in this shape". Exits itemised under each term (a nursing failure is a REPEAT, not an exit, so it stays in Ended). The chain line appears **only where reinstated joiners make Ended and the next Started differ** — everywhere else the two figures already sit one above the other and a line asserting they match is noise. No bars: every value is 88–100%, where a bar either flattens the difference or invents one. The running term shows Started with an em-dash for Ended, and its projection sits **outside** the table, computed by the same `closeTerm()` #12 commits with. Two cohorts show a *no history* state by design — Client Q8, start fresh. All ten cohorts reconcile against census, roster, header progression and completion rate. ✅ **Q14–Q16 answered 2026-09-08:** Incomplete is **excluded** from Ended (Q14 = B) · reinstated joiners **are** in Started but **not** in the completion rate (Q15 = A) · that rate belongs to the **original** cohort (Q16 = A). ✅ **Q18 answered 2026-09-09 — A: the CLOSED term is restated.** So `ended` is not immutable, and the tab now draws two states a plain number cannot separate: a term still **holding** an Incomplete states the figure it will reach; a **restated** term keeps the figure it came from, struck through, in the same idiom #16 uses for a replaced grade. The chain learned it too — `next started = ended + held + joined`, since a held student advances — so the connector now appears for a held Incomplete as well as for reinstated joiners. Tab lives in the URL (`#/cohorts/<id>/roster`) so it survives a refresh and can be linked. **THREE tabs, not four** (decision D1): *Planned reinstatements* is a panel on the Roster, because those students are next term's roster, a tab empty most of the year reads as broken, and the PM's schema still has nowhere to store future intent. The four key figures sit **above** the tab strip and persist across tabs, which is what lets Overview be an analysis rather than a repeat. Roster keeps **membership and status in separate columns** — a reinstated student can also be mid-withdrawal, and merging them would let a joiner be counted as an exception. Opens with the arithmetic spelled out: "33 original + 3 reinstated = 36 · census 41 · joiners excluded from the completion rate". <br><br>*Original scope note:* | Overview · Roster · Progress by semester. Roster must distinguish **original members from reinstated joiners** — the ACEN formula depends on it permanently. |
| 11 | **Create / Edit Cohort** | ⚠️ **Page** | ✅ | **Built 2026-09-07 as a PAGE, not a modal** — eight controls across three subjects is a record to define, not an interruption. `#/cohorts/new` · `#/cohorts/<id>/edit`, with breadcrumbs and a **sticky aside** carrying the live identity, the collisions and the commit. **The cohort code is DERIVED from the expected graduation term, never typed** — Spring→05, Summer→08, Fall→12, verified against four blocks of the client's own Program Data. **Collision detection** blocks an exact identity duplicate and names the discriminator on a near-match ("told apart only by sitting"). Census headcount is **stored, not counted from the roster**, because Q8's fresh start means a pre-go-live cohort has more original members than rows. |
| 12 | **Advance Cohort to Next Semester** | ⚠️ **Page** | ✅ | 🔥 **Built 2026-09-07 as a PAGE.** `#/cohorts/<id>/advance`. Four groups so a 36-student cohort needs **three decisions, not thirty-six**: Needs a decision (expanded) · Not advancing (reported) · Joining (opt-in) · Advancing (collapsed). **Dispositions are Advance or Repeat only** — "has exited" is past tense and reported, because inventing a withdrawal here would skip the effective date, reason and impact preview every Flow 9 drawer captures. Defaults from the client's own logic: nursing failure repeats, academic failure advances. **Closing the term is where Started / Ended / progression % is written**, so the sticky aside previews that fraction live. |
| 13 | **Graduate Cohort** | ⚠️ **Page** | ✅ | 🔴 **Built 2026-09-07 as a PAGE** — 28 students each needing a completion date and an on-time decision is not a short interruption. `#/cohorts/<id>/graduate`. **On-time vs late defaults per student from membership**: an original member finishing in the cohort's expected term is on time; a reinstated joiner started with an earlier cohort and is therefore beyond the advertised length. Both overridable. The page keeps the **two exclusions apart** — late is about the student, excluded-from-the-rate is about this cohort's denominator. **The completion rate is the visual anchor** (26 of 34 = 76%), with the exclusion stated where the fraction is read. Academic failure **blocks graduation here** though it advances at #12: advancing asks "can they carry on?", graduating asks "is everything finished?". One cohort date, overridable per row, shown as text until clicked. <br><br>*Original scope note:* | 🔴 **Must capture on-time vs late** — the distinction ACEN requires. Now the ONLY place it is captured, since #19–24 were deferred, and it cannot be derived afterwards without knowing the programme's advertised length at the time. |
| 14 | **Add Students to Cohort** | **Page** | ✅ | **Built 2026-09-07 as a drawer · rebuilt as a PAGE 2026-09-10.** `#/cohorts/:id/add-students`. The drawer was the wrong container for a decision this long — a permanent membership choice, a pool search, a multi-select, a per-student entry semester and an impact preview all scrolled inside a box, taking the two headcounts they move out of view with them. As a page it gets #12's shape: **three numbered steps** on the left, **sticky aside** on the right holding the count, the arithmetic and the commit. **Two doors chosen first, side by side, each stating its own consequence inside the option** — original intake joins the census denominator, a reinstated joiner is excluded from it forever — and each now naming the pool it draws from. **The candidate pool is a table**, not stacked labels: origin cohort, exit reason and testing reach are columns. **Step 3 is new** — entry semester **per student**, defaulted from their own `testedThrough` (Q7), because entry semester is a fact about a person and not about a batch; the drawer had one control for the whole selection. **Select-all** added for Q8's go-live loading. Past the census date it **warns rather than blocks**. Impact preview shows **both headcounts separately**, since the denominator moving unnoticed is the failure it guards against. 🔴 Found in the rebuild: `<StrictMode>` double-invokes state initialisers, so #12/#13's read-and-clear confirmation never showed in `npm run dev` — read and clear are now split. |

---

# 4️⃣ STUDENTS

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 15 | **Students List** | Page | ✅ | **Built 2026-09-08.** 251 rows in one scroll, no pagination — their own worksheets are one long scroll and Ctrl-F is how they find people. Four lenses with counts, defined by SUBTRACTION so nobody can fall through: Active · In exception *(a subset of Active, never a sibling)* · Graduated · **Not studying** *(renamed from `No cohort` 2026-09-11 — two of the fourteen in it do have a cohort, the one they left)*. The "All" lens was removed once subtraction made a gap impossible. |
| 16 | **Student Profile** | Page + tabs | ✅ | **Built 2026-09-08 — three tabs.** Overview · Course & grades · Timeline & cohort history. The grades tab put each student note beside the real curriculum for the first time and **found seven wrong course names** in data written before the course list arrived — three courses that do not exist (`NUR 203` · `NUR 204` · `NUR 210`) and four real courses filed under the wrong semester. Repeat attempts sit **side by side**, the earlier one struck through, never overwritten. ✅ **Q20 = A** — a second course withdrawal in a separate semester raises a non-progression warning here in full, and on #7 queue in brief. <br><br>*Original scope note:* 🔥 Overview · Course & grades · **Timeline & cohort history** · ~~Post-graduation~~ *(deferred with #19–24)*. The timeline is the emotional core of "never lose history" — and with #65 deferred it is now the **only** place history is visible. Grades tab must show **repeat attempts side by side**. |
| 17 | **Add / Edit Student** | ⚠️ **Page** | ✅ | **Built 2026-09-08 as a PAGE, not a modal** — the same argument as #11: this is a record with administrative fields, not an interruption. **Cohort is optional**, because Client Q8 is "start fresh" and a student is admitted before they are placed; the form says so, naming the lens they will appear under until someone places them. |
| 18 | **Status Change** | ⚠️ **Page** | ✅ | 🔴 **Built 2026-09-08 as a PAGE, not a drawer.** Twelve events is not a short interruption: you choose among twelve, read why five are impossible, fill an event-specific form and check an impact preview carrying figures that reach ACEN — in a sheet the choice scrolls away above the form and the impact below it. As a page it is **master–detail**: the twelve stay on the left the whole time. Impossible events are **greyed with their reason stated**, never hidden — a missing option teaches nothing. The right column **starts empty on purpose**: on an irreversible screen the most dangerous default is the one that looks already chosen. <br><br>*Original scope note:* 🔥 **Twelve events, one skeleton:** who · what · effective date · reason · **impact preview**. Exceptions are 30–50% of rows, so this is the main event, not a side path. Includes **Reinstate** — now known to involve **testing through prior semesters**, with a *restart* path if unsuccessful. |

---

# 5️⃣ GRADUATES & OUTCOMES

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| ~~19~~ | ~~**Graduated Cohorts List**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** |
| ~~20~~ | ~~**Cohort Outcomes Detail**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** |
| ~~21~~ | ~~**Record Licensure Results**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** The licensure fields in the client's own workbook are **blank** — they are not doing this today. |
| ~~22~~ | ~~**Record Official State Pass Rate**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** |
| ~~23~~ | ~~**Employment Follow-Up Survey**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** Our own plan already flagged it: *"nothing in any client file supports this today."* Client **Q10** unanswered. |
| ~~24~~ | ~~**Record Graduate Employment Outcome**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** |
| ~~25~~ | ~~Missing Outcomes Queue~~ | — | ↩️ | Folded into #19 as a saved filter. |

---

# 6️⃣ REPORTS — Analytics

*Replaces the client's hand-maintained Program Data workbook.*
*Governing rule: **every figure computed, never typed.** We found hand-totals that don't reconcile in two of three term sheets.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 26 | **Reports Home** | Page | ✅ | **Built 2026-09-16.** `#/reports`. Four cards, a title and one sentence each, and nothing else — no summary figures, because **#7 already prints them** and two screens showing one number is two screens that will disagree. A scope foot and a "Regulatory reports" section were both cut on Dinesh's call: each was true and each answered a question the reader had not asked yet. |
| 27 | **Term Progression** | Page | ✅ | **Built 2026-09-16.** How many carried on from one term to the next. |
| 28 | **Cohort Outcomes** | Page | ✅ | **Built 2026-09-16.** ACEN's definition — **on-time**, against census-date intake — and the NCLEX result beside it. ⚠️ The two denominators differ: the pass rate counts everyone who walked, completion counts the original intake only. |
| 31 | **Attrition & Exits** | Page | ✅ | **Built 2026-09-16.** How many left, when, and by what route. |
| 32 | **Enrolment Snapshot** | Page | ✅ | **Built 2026-09-16.** 🔴 **NOT the as-at-date report this roadmap scoped.** The app stores a semester as "Summer 2026", not as a span of days, so a headcount on a past date cannot be computed — a date picker here would invite a question the data cannot answer and return a guess with a regulator's name on it. This is the honest version: a count as at now, labelled as such. The as-at-date report becomes possible the day term dates land. |
| ~~29~~ | ~~**Graduation Rates**~~ | — | 🗑️ | Cut 2026-09-16 — #28 answers it. |
| ~~30~~ | ~~**Retention & Progression**~~ | — | 🗑️ | Cut 2026-09-16 — #27 answers it. |
| ~~33~~ | ~~**Report Filters & Export**~~ | — | 🗑️ | Cut 2026-09-16 — not a screen. Filters, Generate and the saved-report list are `ReportWorkspace`, shared by all four. |

---

# 6️⃣ REPORTS — ACEN Annual Report

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 34 | **ACEN — Year list** | Page | ✅ | **Built 2026-09-21.** `#/reports/acen`. One card per report YEAR, each holding its two programme types — because ACEN asks a college for ONE annual report, so "is 2026 done?" has to be answerable by a row that exists. **This is also the archive:** a sent year stays on this page and its card foot opens the frozen sheet. The separate archive list the scope named was cut — a second list is a second door into one room, the mistake `reportsIndex.js` already records. Older years sit inside their own card with a search and a year filter, because this is the one list in the product with no ceiling. |
| 35 | **ACEN — Worksheet** | Page | ✅ | 🔥 **Built 2026-09-21, in three reviewed steps.** `#/reports/acen/:year/:programme`. **Four cards, one per thing ACEN asks about**, each carrying ACEN's own shape: *target → what happened → did we meet it → if not, why*. Grouping by SOURCE was tried first and was the wrong axis — the completion rate is counted, its target is set by faculty, and the verdict is neither, so splitting them means the reader cannot answer "did we hit 70%?" without reading two panels. 🔑 **Every figure carries a tag naming WHERE IT CAME FROM** — `Counted here` · `From the Board` · `From your faculty` · `From your graduates`. Two of those read "You enter" and "Set by faculty" until Dinesh pointed out that Betty types all of them; the tag answers which drawer to open, never who types. 🔴 **No date picker, and that is the structural finding:** the three figures come from three different periods (an academic year, one day, the previous calendar year), so one period control would answer for at most one of them. **Job placement is not a blank field, it is a job nobody does** — the college does not survey graduates, and the card says so rather than sending Betty after a spreadsheet that has never existed. ⚠️ **The ELA targets ship EMPTY** — questions 3, 4 and 5 ask Betty what they are, and three invented numbers on a regulator's form is a fabrication, not a placeholder. |
| 36 | ~~**Field Source & Trace**~~ | ~~Drawer~~ | ✅ | 🗑️ **Not a screen.** Folded into #35 as a disclosure: click a counted figure and the working opens underneath it — the cohorts, the totals, and the arithmetic written out (`25 ÷ 28 = 89.29%`). Betty checks fourteen figures on one page and opens the working three or four times on the way; a drawer, or a screen, costs her her place each time. It opens from a labelled **"Show working"** badge with an eye on it — a bare chevron was the first pass and Dinesh's call was that it would be missed, which would cost the whole feature. |
| 37 | **ACEN — Sheet to send** | Page | ✅ | **Built 2026-09-21.** `#/reports/acen/:year/preview`. 🔑 **A COPY SHEET, NOT A PDF.** Betty puts this beside ACEN's portal and copies one figure at a time; a PDF would be printed and typed from paper, which is the transcription this menu exists to remove. 🟢 ACEN's own material says `box`, `field`, `enter`, `input` and never `download` or `file`. **Every figure ACEN asks for, in ACEN's order** — the mirror of #35, which is arranged for Betty. 🔴 **No per cent signs**: ACEN says "Do NOT try and ENTER the % symbol", so a value is exactly the characters that belong in their box. One **tab per programme type**, matching the way their form takes one at a time. A **Copy button per row**, never one "copy all", because the target is a single box in somebody else's form. The app **sends nothing** — the verb is "mark as sent", and the panel says why before the press. |
| 38 | **ACEN — What was sent** | Page | ✅ | **Built 2026-09-21.** `#/reports/acen/archive/:year`. The same design as #37, reading the **stored** sheet — never recomputing. Betty sent 71.43%; somebody later corrects a graduation date; the same sum today gives something else. **Both are right, and only the first is what she sent.** 🔑 It also shows where today disagrees, underneath the frozen figure, which is the one thing no other screen can do. **No edit and no delete** — a wrong figure is corrected by sending again, which is a second record; removing the first would leave "what did we say?" with no answer. The scope's two archive screens are this one page in two states. |

---

# 6️⃣ REPORTS — ABN Annual Report

*Legally required. 30-day window. Typed into **their** portal, frozen once submitted — so we build a copy-ready worksheet, **not a PDF**.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 39 | **ABN Reports List** | Page | ✅ | **Built 2026-09-24.** `#/reports/abn`. ACEN's list, twin on purpose — one year card, **one row of progress** (ABN takes ADN and PN in one report). "Add your ABN login" beside the title: **the NCLEX code only** — the password is the code plus the fiscal year, worked out, never stored. |
| 40 | ~~**ABN Module Navigator**~~ | ~~Page~~ | ✅ | 🗑️ **Not a screen.** The worksheet's left column — seventeen modules, their state, the current one marked. A page of its own meant sixteen round trips. |
| 41 | **ABN Worksheet** *(was "Module Screens ×17")* | Page | ✅ | **Built 2026-09-24.** `#/reports/abn/:year/:module`, **full page, no rail**. 🔑 **One data-driven form**, four kinds: counted (3, 9, 13, 14) · setup (10) · facts · written. "Confirm and continue" mirrors ABN's SAVE & CONTINUE; confirm is not save. Carry-forward reads last year's answers as a draft; `carry: false` fields never come forward. |
| 42 | **ABN Sheet + What was sent** | Page | ✅ | **Built 2026-09-24.** `#/reports/abn/:year/preview` — one module at a time, portal order, Copy per line, sites and courses as entries. Module 17 = readiness tiles + three steps + **Mark as sent**. `#/reports/abn/archive/:year` is the same page frozen: stored sheet, no copy, no edit. |

---

# 7️⃣ SETUP

*Programs, courses, sites and terms. Everything else depends on these being right.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 43 | **Programs List** | Page | ✅ | **Built 2026-09-11.** `#/setup`. FIVE rows, not the three the page list named — PN Embedded and Transition were left out of its example and both are real. Each row draws its **semester strip**: one block per semester labelled with its course count, so `ADN ③④③②②` and `Mobility ⟨6 pre⟩·①②②` are distinguishable at a glance where "3 semesters" against three programmes is not. 🔴 **Found what nothing else could:** ADN Mobility and Transition resolve to the same curriculum and the same length — Q2 says they are one thing under two names. #9 had been listing both for weeks; a cohort list shows cohorts, so only a screen where a PROGRAMME is the row could show it. |
| 44 | **Program Detail** | Page + tabs | ✅ | 🔥 **Built 2026-09-11 — the heart of the module.** `#/setup/:id`. Their own curriculum tables redrawn, one accordion per semester, totals **computed** so a table cannot print a total its rows do not add up to. 🔑 **The PN exit point is DERIVED, not hard-coded** — `exitPoint()` asks whether this programme's first N semesters ARE, course for course, the whole of another; ADN's first three are the entire PN curriculum, so the marker appears because the curriculum says so and will move on its own when #46 edits one. **Prerequisites are drawn outside the numbered run** — their document puts them before the programme, and that length is what ACEN measures on-time against. Version-history tab is empty and says why. |
| 45 | **Add / Edit Program** | Modal | ✅ | **Built 2026-09-11.** 🔑 **The page list's five fields are four.** "Number of semesters" and "advertised length in terms" are the SAME number, and asking twice is how they come to differ — one figure builds the cohort code (#11), sets expected graduation, decides on-time (#13) and draws the Tracker's columns. The **name is derived** from type + track rather than typed, and **tracks come from `PROGRAMME_TRACKS`** rather than free text: "Stand Alone" and "Stand-Alone" typed freely become two programmes with one curriculum, which is the exact fault #43 found in the data. Creating a programme warns that it makes N EMPTY semesters. |
| 46 | **Semester Requirements Editor** | Page | ✅ | **Built 2026-09-15** as a PAGE, not the drawer the page list named — `Drawer.jsx` was deleted on 2026-09-11 and choosing courses while reading the semester is the whole task. `#/setup/:id/semester/:n`. It does two jobs: says which courses a semester requires — **#8's grid columns come from here** — and carries #52's two deferred fields, **first day of classes and the census date**, which is where **both regulators' numbers start**. |
| 47 | **Course Catalogue** | Page | ✅ | **Built 2026-09-11.** `#/setup/courses`, its **own rail item**. The only screen in the app whose rows were never invented — fifteen real courses, and the header is **their document redrawn**: a spanning `Contact hours per week` over theory / lab / clinical / weekly, the shape every curriculum table in their PDF uses. **"Used in" is derived** from `CURRICULUM`, so it cannot disagree with #8. Two lenses, no All *(the deletion #15 made first)* — and the empty state pays for it by naming the other lens when a search finds nothing on this side. |
| 48 | **Add / Edit Course** | Modal | ✅ | **Built 2026-09-11.** 🔑 **The type is never asked for** — `NUR` is the rule, so the form DERIVES nursing-vs-academic and says what it derived while you type; a dropdown would let the prefix and the choice disagree, and #8's grid would have two sources for a cell's colour. Three steps: form → **confirm** → done, where confirm shows what was **worked out** rather than echoing what was typed. ✅ ABN's six fields verified against `abn.md` itself, including the description. 🆕 Same paragraph gives the electives row: `ELEC` · `Humanities` · `Miscellaneous Electives` — **not** our `HUM ELE`, which is the curriculum-side placeholder. |
| 49 | **Sites List** | Page | ✅ | **Built 2026-09-15.** `#/setup/sites`. Martin · Bibb, with the student count per site **computed**. 🔑 It made sites real data — `terms.js` had `["Martin", "Bibb"]` declared as a second list of the same two strings, which is how a college adds a third campus and finds it missing from the cohort form. |
| 50 | **Add / Edit Site** | Modal | ✅ | **Built 2026-09-15.** A site with students on its roster cannot be removed, and the dialog says why rather than hiding the control. |
| ~~51~~ | ~~**Academic Terms List**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** Folded into Cohorts — the PM's schema has no institution-wide terms table. |
| ~~52~~ | ~~**Add / Edit Term**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** 🔴 **But its two fields must not be lost:** first day of classes and the **census date** move onto the cohort semester at **#46**. Without them stored as real data, neither regulator's number is defensible. |

---

# 👤 USERS & ACCESS  ·  MY PROFILE

*🔄 Was **Administration**. The section left the rail on 2026-09-15: Users & Access moved into **Setup**, Settings was cut outright, and My Profile is reached from the account menu rather than from navigation.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 53 | **Users List** | Page | ✅ | **Built 2026-09-15**, and it lives under **Setup**, not Administration — `#/setup/users`. Administration left the rail the same day; a section holding one screen is a section explaining itself. |
| 54 | **Invite / Add User** | Modal | ✅ | **Built 2026-09-15.** Creates the account and assigns a role. ~~Triggers #4~~ — #4 was removed, so the invitee reaches a password through **#2 Forgot Password → #3**. |
| 55 | **Edit User & Role** | Modal | ✅ | **Built 2026-09-15.** 🔑 **A role is a JOB NAME here, not a permission set.** Client Q9 never defined a permission model, and inventing one would have put a security boundary in a design prototype that the build would then have to honour or contradict. |
| 56 | **Deactivate User** | Modal | ✅ | **Built 2026-09-15.** Revokes access, keeps their history. |
| 57 | **My Profile** | Page | ✅ | **Built 2026-09-11, four versions.** `#/admin/profile`, reached from the account menu. Identity card left *(gradient header, the draft previewed live)*, record right, **Change password in a dialog** — the second thing in the app to actually pass `Dialog.jsx`'s "short and consequential" test. 🔴 Fixed two real defects: the menu's **Change password pointed at Forgot Password**, sending a signed-in person down the lost-key path; and the profile was a module constant, so a saved photo never reached the header. Role is read-only and says where it comes from — #66 seeds the first account, #54 assigns the rest. |
| ~~58–62, 64~~ | ~~**Settings**~~ | — | 🗑️ | 🔴 **CUT 2026-09-15**, Dinesh's proposal, and the check held: every one of the six was either **already somewhere better** or **not a screen**.<br><br>**Institution Profile** → `config/institution.js`, which is where the ABN portal identifier belongs. 🔴 **The NCLEX program code `US78…` is still missing from it, and it is the one thing blocking ABN.**<br><br>**Statuses & Colours** → `index.css` design tokens. Editing them is a build-time decision, not a Director's Tuesday.<br><br>**ELA Targets** → 🎓 **#35, the ACEN worksheet.** ACEN says the levels are "identified by the **faculty**", and faculty change them at a meeting — in config, every change is developer work. They are now typed on the worksheet, per year and per programme.<br><br>**Completion Rules** → `termBoundary.js` and #46's census date. One rule with one reader beats a settings page that can disagree with the arithmetic.<br><br>**Data Export** → a report concern, and the four Analytics reports carry their own.<br><br>⚠️ Recorded rather than deleted, because "why is there no Settings?" is a question somebody will ask. |
| ~~65~~ | ~~**Audit Log**~~ | — | ⏸️ | ⏸️ **Phase 2 — deferred 2026-09-03.** Never a client requirement — our understanding doc says *"we assume yes"*. The visible history users need is **#16**'s timeline. 🔴 **The trail must still be written**, specifically *"a corrected grade without erasing the original."* |

---

# 9️⃣ DATA IMPORT & FIRST-RUN

*How the college's existing reality gets in on day one. ⏳ Whole section depends on client Q8.*

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| 66 | **First-Run Setup Checklist** | Page | ⬜ | Four staff, no IT department — the empty state has to lead somewhere. |
| 67 | **Import Wizard — Upload & Scope** | Page | ⬜ | |
| 68 | **Column Mapping** | Step | ⬜ | Their sheets already carry ID, names, course columns and Notes — mostly pre-matched. |
| 69 | **Validation & Conflict Resolution** | Step | ⬜ | 🔥 **The screen that matters most in this section.** A reinstated student is two unlinked rows in two worksheets. If they import as two students, we've rebuilt the exact bug we exist to fix — inside our own database, on day one. |
| 70 | **Preview & Commit** | Step | ⬜ | Nothing written until confirmed. |
| 71 | **Import History & Rollback** | Page | ⬜ | A bad import found on day three must be undoable without hand-deleting 200 students. |

---

# 🔍 GLOBAL

| # | Screen | Type | Status | Note |
|---|---|---|---|---|
| — | **Global Search Results** | Page | ⬜ | Reachable from any screen. Finding a student by name is the most common single action in the app. |

---

## ⏳ Screens waiting on client answers

None of these are blocked from being designed — the shapes are settled and only the contents are open. Listed so we know where to return once answers arrive.

| Screens | Waiting on |
|---|---|
| #8, #18 | Q1–3 — what a grade cell holds, what the asterisk means, whether repeats overwrite |
| #8, #47, #48 | Q4 — the real course list. Grid is being designed for 40+ columns, the worst realistic case. |
| #18 | Q6, Q7 — Withdrew vs Opted Out; how reinstatement testing works |
| #66–71 | Q8 — whether the existing spreadsheets get imported |
| #55, #7 | Q9 — permissions, and which screen each role lands on |
| #23, #24 | Q10 — whether graduate employment follow-up happens today |
| #41 | Q11 — full ABN report or student modules only |
| #62 | Q12, Q13 — advertised programme length and census-date rule |
| #3 | 🆕 **Password policy.** Nothing in any client file states one. Currently **6 characters minimum** — Dinesh's call so a reviewer is not fighting the form. Flagged rather than argued: 6 is inside brute-force range, and the earlier proposal was 12, length-first per NIST SP 800-63B with no composition rules. The college may already have an IT policy we must inherit; when it lands only `MIN_LENGTH` and `REQUIREMENTS` in `ResetPasswordPage.jsx` change. |

Answers: [`docs/04-client-questions/CLIENT-ANSWERS.md`](docs/04-client-questions/CLIENT-ANSWERS.md) · Still open: [`OPEN-QUESTIONS.md`](docs/04-client-questions/OPEN-QUESTIONS.md)

---

## Related

| Document | What it holds |
|---|---|
| [`docs/02-planning/02-design-system/DESIGN-SYSTEM.md`](docs/02-planning/02-design-system/DESIGN-SYSTEM.md) | Stage 0 — the tokens every screen is built from |
| [`docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md`](docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md) | What goes inside each screen |
| [`docs/02-planning/01-page-list/COMPLETE-PAGE-LIST.md`](docs/02-planning/01-page-list/COMPLETE-PAGE-LIST.md) | The detailed version — purposes, confidence ratings, cross-cutting states |
| [`status.md`](status.md) | Where we stopped, updated once at the close of each day |

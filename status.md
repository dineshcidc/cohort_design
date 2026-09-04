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
| **Phase 1 scope** | **59 screens** · 4 done (#1–3 Auth, #6 App Shell) · 9 deferred to Phase 2 |
| **App state** | Design system + Authentication (#1–3) + App Shell (#6) built and compiling. Hash routing across all sections; content sheets are empty by design. |
| **Blocked on** | **Nothing.** 12 client questions are outstanding, but every screen's shape is settled — only contents are open. |

## 👉 NEXT ACTION — start here after a restart

> ### 🎨 Design **#7 Dashboard — structure only.**
>
> Everything needed is ready. Auth (#1–3) and the App Shell (#6) are signed
> off, the design system is built, and the Phase 1 flow is settled.
>
> **Structure only** — layout, tile anatomy, the Needs Attention queue. The
> numbers come back at #33, when every figure has a real screen to drill into.

**Before touching anything, two things to know:**

1. ⛔ **Do NOT design #8 Progression Tracker yet.** It is blocked on client
   **Q1–Q4** — what a grade cell holds, what the asterisk means, whether
   repeats overwrite, and the real course list. Those four decide what goes
   inside the grid cell. The questions went to the client on 2026-09-03;
   answers expected 2026-09-04. Everything else is designable today.

2. 🔴 **One decision is still open** — see *Pending* at the end of the Day 3
   entry. Whether to fold **licensure capture** onto the cohort record. It is
   the last gap between our flow and the client's *Program Data Excel*, and it
   should be closed before the Phase 1 flow is frozen.

**To run the app:** `npm run dev` — the background server from the last
session was stopped.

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

## 🔴 OPEN DECISION — fold licensure onto the cohort record?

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

👉 **Awaiting Dinesh's yes/no.** If yes: fold it in, update the roadmap and the
Tamil understanding doc, then the Phase 1 flow is frozen.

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

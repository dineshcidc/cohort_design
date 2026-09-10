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
| **Phase 1 scope** | **59 screens** · **23 done** — #1–3 Auth, #6 App Shell, ✅ **#7 Dashboard**, 🔥 ✅ **#8 Progression Tracker (COMPLETE 2026-09-09)**, ✅ **#9–14 Cohorts**, ✅ **#15–18 Students** · 9 deferred to Phase 2 |
| **App state** | Design system + Auth + App Shell + **Dashboard** + 🔥 **Progression Tracker (#8)** + **ALL of Cohorts (#9–14)** + **ALL of Students (#15–18)** built and compiling. **Mudhal naalu menu MUDINJADHU.** ✅ **Routing solved** — `src/router.js`, a route table sorted by specificity; the old ordering rule is now enforced by code, and no dependency was added. Sections not yet designed are still empty by design. |
| **Palette** | 🎨 **Azure Blue `#2A58B2`** on a cool ground `#F6F7F9`. Changed from deep teal 2026-09-04 at the client's request — **colour only, zero UI change.** Neutrals went cool and `sand-*` was renamed `slate-*` in the same pass. |
| **Blocked on** | 🎉 **NOTHING.** Course list 2026-09-08, kadaisi aaru client kelvi 2026-09-09 — **ellaam mudinjadhu**. Oru pudhu kelvi (Q22, ACEN threshold) irukku, **block pannaadhu** — [`OPEN-QUESTIONS.md`](docs/04-client-questions/OPEN-QUESTIONS.md). |

## 👉 NEXT ACTION — start here after a restart

> ### ⚠️ MUDHALLA — Dinesh **kannaala paaka-num**
>
> 2026-09-09-la **niraya screen maarichu**, and naan adha **browser-la
> paakka mudiyaadhu**. Logic · data · route · class · arithmetic ellaam
> verify pannaachu. **Pixel mattum bakki.**
>
> | Paakka | Enna |
> |---|---|
> | `#/tracker` | **#8 muzhusum pudhusu.** Full view, bulk entry, status filter, print |
> | `#/cohorts/0825-pn-am/overview` | NCLEX card **redesign** aachu, Completion rate-ku keezhe |
> | `#/cohorts/1226-pn/progress` | Holding row · restated row · chain chip |
> | `#/students/274427/grades` | Non-progression banner · `W` cell |
> | `#/dashboard` | Queue-la **rendu pudhu row** — and #7 **sign off aana screen** |
>
> Sari-nnaa **client-ku share pannalaam** — Auth · Dashboard · Tracker ·
> Cohorts · Students, **motham**.

> ### 🎤 Client call — script ready
>
> `docs/07-Dinesh-Teaching/` — **anju script**, `01`–`05`, **~19 nimisham**.
> Grey box-la irukkuradhu **appadiye padikkalaam**. Ovvoru file-lum
> kadaisi-la *"avanga ketkalaam"* nu naalu kelvi, badhil-oda.
>
> Kadaisi script-oda mudivu: *"note it down in a Word document and send it to
> the team. We will go through every point and fix it."*

> ### ⏭️ Appuram — **Reports · Setup · Administration**
>
> ```
> 5  Reports          Analytics · ACEN Annual Report · ABN Annual Report
> 6  Setup            Programs & Curriculum · Sites
> 7  Administration   Users & Access · Settings
> ```
>
> **ABN report periyadhu** — page list-la **19 page**. Reports motham ~35
> screen, Setup + Admin ~13.
>
> **#8-la panna adhē vazhi:** mudhalla **pēchu**, appuram design.
>
> Innoru vishayam bakki: **numbers pass** (roadmap #33) — demo-la irukkura
> ellaa number-um thirumba paakkanum.

**Ippo enna nilai — oru glance**

| | |
|---|---|
| ✅ **#7 Dashboard** | Signed off 2026-09-07 |
| ✅ **#9–14 Cohorts** | **MUZHUSAA MUDINJUDUCHU** — #10 Progress tab 2026-09-08 |
| ✅ **#15–18 Students** | **MUZHUSAA MUDINJUDUCHU** — 2026-09-08 |
| 🔥 ✅ **#8 Progression Tracker** | **BUILD AACHU 2026-09-09** — TR1–TR6 + TR8 + print + **full view**. `#/tracker` |
| 🎤 **Call script** | **Anju**, ~19 nimisham — [`docs/07-Dinesh-Teaching/`](docs/07-Dinesh-Teaching/) 🆕 |
| ⚠️ **Mudhalla** | **Dinesh kannaala paaka-num** — 2026-09-09-la niraya screen maarichu |
| ⏭️ **Adutha** | **Reports · Setup · Admin** + numbers pass |
| 📤 **Client-kitta** | ✅ **Aaru kelvi-yum badhil vandhuduchu 2026-09-09.** Meedhi **oru kelvi** — Q22, ACEN threshold. Block pannaadhu |
| 🎓 **Explain file** | Cohorts 3 + Students 3 — [`docs/06-Dinesh-Explantion/`](docs/06-Dinesh-Explantion/) |
| ❓ **Oru mudivu pending** | `No cohort` tab-oda **peru** — 14-la rendu per-ku cohort irukku. Label mattum maathanum |

**Ellaa module-um oru glance-la**

| Module | Screens | Nilai |
|---|---|---|
| Auth | #1–3 | ✅ |
| App Shell | #6 | ✅ |
| Dashboard | #7 | ✅ Signed off |
| **Cohorts** | #9–14 | ✅ **Complete** |
| **Students** | #15–18 | ✅ **Complete** |
| **Progression Tracker** | **#8** | ✅ **Complete** — 2026-09-09 |
| Reports · Setup · Admin | — | ⬜ |

**To run the app:** `npm run dev` — 5173-la varum, illaati 5174/5175/5176.

**Start-here documents**

| Document | What it is |
|---|---|
| [`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md) | 🗺️ **The design progress map.** 59 Phase 1 screens in order. Where we are, what's next. |
| [`docs/02-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/02-planning/PHASE-1-UNDERSTANDING-TA.md) | 🇮🇳 **Phase 1 முழு புரிதல் (தமிழ்)** — purpose, deliverable, all nine flows, how they connect, design order. Written 2026-09-03 for design-phase clarity. |
| [`docs/02-planning/02-design-system/DESIGN-SYSTEM.md`](docs/02-planning/02-design-system/DESIGN-SYSTEM.md) | 🎨 Stage 0 — the tokens every screen is built from |
| [`src/index.css`](src/index.css) | The design system implementation — the single source of truth |
| [`docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md`](docs/02-planning/01-page-list/QUICK-SCREEN-LIST.md) | 📄 What goes inside each of the 70 screens |
| [`docs/02-planning/01-page-list/COMPLETE-PAGE-LIST.md`](docs/02-planning/01-page-list/COMPLETE-PAGE-LIST.md) | The detailed page list — 17 flows, ~115 screens and states, closed checklist in §22 |
| [`docs/01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md`](docs/01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | ⭐ The full project understanding (v2) |
| [`docs/04-client-questions/CLIENT-ANSWERS.md`](docs/04-client-questions/CLIENT-ANSWERS.md) | ⭐ **Source of truth** — every answer Betty has given, verbatim. Was: The 12 questions ready to send to Betty |
| [`docs/04-client-questions/OPEN-QUESTIONS.md`](docs/04-client-questions/OPEN-QUESTIONS.md) | 📤 **One question** — Q22, the ACEN threshold. The six-question batch is closed |
| [`docs/05-pages-explanation/Progression-Tracker/PROGRESSION-TRACKER.md`](docs/05-pages-explanation/Progression-Tracker/PROGRESSION-TRACKER.md) | 🔥 **#8 — idhu enna (§1–8) + build log (§9).** Example vachu, chinnadhaa |
| [`src/screens/tracker/trackerData.js`](src/screens/tracker/trackerData.js) | 🆕 **#8-oda column and row.** `curriculumProgram()` — Mobility yen RN illa |
| [`src/screens/cohorts/licensure.js`](src/screens/cohorts/licensure.js) | 🆕 **NCLEX figures + the first-time rate.** Q13's answer, and why the rate divides by `confirmed` |
| [`src/screens/cohorts/termBoundary.js`](src/screens/cohorts/termBoundary.js) | 🔑 **The term-close arithmetic**, and `restateTerm()` — Q18. One place decides what a status means at a boundary |
| [`docs/05-pages-explanation/Courses/COURSES.md`](docs/05-pages-explanation/Courses/COURSES.md) | 📚 **The course list, read and cross-checked.** What #8 is built from |
| [`docs/05-pages-explanation/Students/STUDENTS.md`](docs/05-pages-explanation/Students/STUDENTS.md) | 👤 Students module (#15–18) — flow contract + build log |
| [`docs/07-Dinesh-Teaching/`](docs/07-Dinesh-Teaching/) | 🎤 **CLIENT CALL — anju reading script** (`01`–`05`, ~19 min) + Dinesh-oda **19 kelvi–badhil**. Grey box-la irukkuradhu **appadiye padikkalaam**. `06` *eppadi build pannom* nu sollum; `07` *client-kitta enna pēsanum* nu sollum |
| [`docs/06-Dinesh-Explantion/`](docs/06-Dinesh-Explantion/) | 🎓 **The teaching version — for answering the dev team.** Cohorts (3 files) + Students (#15 list · #16 view · #18 record change). Same screens as `05`, written for Dinesh instead of a PM |
| [`docs/03-client-docs/`](docs/03-client-docs/) | The client's real material + our understanding of each of the 4 topics |

---

# 📅 2026-09-09 (Day 8)

> **Periya naal.** Moonu vishayam mudinjadhu:
> **aaru client kelvi** (moonu-ku code) · **#8 Progression Tracker MUZHUSAA BUILD**
> (app-oda idhayam) · **anju call script** Dinesh-ku.
> 🔴 **Anju defect** kandupidichadhu — moonu #8 build panra podhu.
> 🎉 **Mudhal naalu menu MUDINJADHU.**

---

## PAGUDHI 1 — Aaru client kelvi

Aaru-um badhil vandhadhu. **Moonu-ku code**, **moonu confirm** mattum.

| Q | Badhil | Alavu |
|---|---|---|
| **Q18** Resolved Incomplete enga? | **A** — closed term **restate** | 🔴 Periyadhu |
| **Q13** NCLEX venumaa? | **A** — venum | 🔴 Periyadhu, **kelvi-ya vida jaasthi** |
| **Q20** Rendu withdrawal watch? | **A** — warn | 🟠 **Pudhu concept** |
| **Q9b** Landing screen? | **A** — Dashboard | 🟢 Oru feature **cancel** aachu |
| **Q19** Dosage thaniyaa? | **B** — vēndaam | 🟢 Cheap, aana oru line-a **thappu-nu** aakkiduchu |
| **Q21** Reinstatement block-aa? | **B** — warn | ✅ Already appadi thaan |

### 🔴 Q18 = A — `ended` ippo IMMUTABLE ILLA

`termBoundary.js`-la **`restateTerm()`** serthaachu. #10-la **rendu pudhu row
state** — **HOLDING** (correction bakki, and antha figure-e sollum) and
**RESTATED** (pazhaya number strike-la, pudhusu pakkathula).

Chain arithmetic maaridichu: `next started = ended + held + joined`.

### 🎯 Q13 — badhil kelvi-ya vida jaasthi

Kelvi **rendu figure** ketchu. Avanga **moonu** sonnaanga, **rendu vēra clock**-la:
`sat` (monthly report) · `confirmed` (January report) · `passedFirst`.
**Rate = `passedFirst / confirmed`** — `sat`-aal illa.
`licensure.js` 🆕 thani module, `PENDING_Q13_LICENSURE` flag **poidichu**.

### 🟠 Q20 — "course withdrawal" nu oru concept namma-kitta ILLA

Panniru event **programme-a vittu poradha** pathi. **Oru course-a mattum**
vidradhu vēra vishayam. Grid-la oru **`W` cell**. Rule: **semester ennanum,
withdrawal illa** — Imogen Castellanos demo data-la **antha case-ukkaaga**.

### 🔴 Rendu defect — badhil implement panra podhu

| Enna | Eppadi |
|---|---|
| **#18 "Still not counted" thappu** | Fail-aa resolve aanaalum student **Ended-la serraar**. `closeTerm`-la proof pannen |
| **Closed-term `I` oru PASS-aa render aachu** | Deadline term boundary-a thaandina case — Q18-oda **ordinary case** |

---

## PAGUDHI 2 — 🔥 #8 PROGRESSION TRACKER

**Mudhalla pēchu** (Dinesh-oda kட்டளை), appuram design.
Naanku kelvi — moonu-ku badhil **page list-la already irundhadhu**.

| Piece | Nilai |
|---|---|
| TR1 Grid · TR2 selector · TR3 inline · TR4 bulk · TR5 row change · TR6 legend · TR8 unsaved | ✅ |
| 🖨️ Print · ⛶ Full view | ✅ 🆕 *(page list-la illa)* |
| ~~TR7 Saved views~~ | ⏸️ Deferred |

```
src/screens/tracker/
├── trackerData.js      column · row · progress · cell input · status counts
├── TrackerPage.jsx     state, keyboard, TR2 (3 control) · TR4 bar · TR8 save
├── TrackerGrid.jsx     TR1 table, frozen edges, cell render, empty state
└── StatusLegend.jsx    TR6 colour key
```

### 🔴 Moonu defect — build panra podhu

| # | Enna | Yen theriyudhu |
|---|---|---|
| 1 | **Mobility cohort-ku 14 column** vandhadhu (11 varanum) | `cohort.program` *"RN"* nu sollum, Mobility-nu `track` mattum. **#16-lum idhē blind spot, aana anga theriyaadhu** — oru student-oda list programme length-a sollaadhu |
| 2 | **Prerequisite column-e illa** | Grid **#16-a vida kammiya** sonnadhu |
| 3 | **Dynamic Tailwind class** (`bg-${family}-fill`) | Build aana CSS-la **irukkave irukkaadhu**, chip background illaama render aagum, **error varaadhu** |

### 🎨 Dinesh-oda UI correction — naalu round

**Round 1:** `p-shell` neekku · title icon box neekku · button ottha height ·
tab+select ottha height · count idadhu, save valadhu **mela** · `th` sticky ·
title+strip fix, **table mattum x/y scroll**

> Ezhum onnaa serudhu: indha page **document illa, spreadsheet**.
> `min-h-0` + `flex-1` — **grid mattum** scroll.
> 🔴 `border-collapse` sticky-oda velை seiyaadhu → `border-separate`
> 🔴 `Button` `icon` prop oru **component**, element illa — **runtime crash**

**Round 2:** ID/Last/First **moonu column → oru Student column** (304 → 224px) ·
course column 58 → 68px · Discard/Save badge + cursor

> 🔴 **Tailwind v4 `<button>` cursor default-a neekkiduchu.** `Button.jsx` +
> **21 file-la 35 bespoke button** — ellaame arrow. `index.css`-la **oru rule**.

**Round 3:** Select dropdown **z-index** (grid header-ku pinnaadi poidichu) ·
semester border uniform · unsaved text + Save pachai tick + Discard grey

**Round 4:** Moonu button **moonu ground** (`quiet` + `outline` variant 🆕) ·
status **legend → dropdown filter** · Reinstated row **colour** 🔴

> 🔴 **Reinstated-ku `*` potirundhen — client Q2-la asterisk MOBILITY-ku.**
> Avanga sondha mark-ku **pudhu artham** kudukkiradhu — pudhusaa onnu
> kandupidikkiradhavida mosam. Ippo `rowTone()` — row colour + Notes-la vaarthai.

---

## PAGUDHI 3 — Cohorts UI correction

| Enna | Nilai |
|---|---|
| 🔴 **Stray `)}` page-la text-aa render aachu** | Naan NCLEX splice panna podhu. Neekkiyaachu, and **motha `src/` sweep** pannen — vēra illa |
| Overview card **fit-content** (`items-start`) | ✅ |
| **NCLEX card** — redesign, Completion rate-ku **keezhe** | ✅ |
| Roster strip **naalu pakkam inset** | ✅ |
| Cohorts **All** lens neekkiyaachu | ✅ Rendu lens **exhaustive**-nu verify pannen |
| Track dropdown *(list 4 vs form 2)* | ✅ **Mistake illa** — form programme-oda track-a mattum kaattudhu |

---

## PAGUDHI 4 — 🎓 `docs/07-Dinesh-Teaching/` 🆕

Dinesh-oda kēlvi: *"UI ne pannita, enaku product pathi zero idea. Team/client
call-la naan mudhalla solla theriyanum."*

**Rendu vagai file:**

| Vagai | Yaaruku | Enna |
|---|---|---|
| `*teaching.md` | **Dinesh** | Avaroda **sondha kelvi**, badhil-oda |
| `*reading.md` | **Call-la** | **Appadiye padikkura** English script |

```
01-Auth/          authreading.md                              ~2.5 min
02-Dashboard/     Dashboardteaching.md  +  dashboardreading.md  ~4 min
03-Progression Tracker/  progressionteaching.md + Progressionreading.md ~5 min
04-Cohort/        cohortteachig.md      +  cohortreading.md      ~4 min
05-Student/       studentreading.md                           ~4.5 min
                                                    MOTHAM  ~19 nimisham
```

**Teaching file-la 19 kelvi** badhil sonnen — Dashboard 3 · Tracker 8 ·
Cohort 8. Kelvi **verbatim**, badhil **easy Tanglish**, **code detail illa**.

⚠️ **Rendu thadava trim panna vēndiyadhaachu** — mudhal Dashboard badhil
**264 line**, romba nedumaa poidichu. **76 line**-ku vெttiyaachu. *"Code level
data enga irundhu varum"* nu sollaadhe nu Dinesh sonnaar — **real site
mattum**.

---

## 📤 PM-ku rendu badhil

| Kelvi | Badhil | Aadhaaram |
|---|---|---|
| ADN/PN **rendu programme-aa, oru programme rendu track-aa?** | **Rendu vēra programme.** Track vēra vishayam | ACEN form: *"each individual program"* · Q17 |
| Muzhusaa withdraw aanavar **thirumba apply pannalaamaa?** | **Aamaa — oru varusham thaandinaa reinstatement illa, pudhu admission** | **Client handbook**, neradiyaa |

---

## 🔑 Decisions made

| # | Decision |
|---|---|
| 🆕 | **`ended` immutable illa** (Q18 = A) — restatement provenance-oda |
| 🆕 | **NCLEX rate `confirmed`-aal vagukkum**, `sat`-aal illa |
| 🆕 | **Course withdrawal = grid-la `W` cell**, event illa |
| 🆕 | **Non-progression: SEMESTER ennanum**, withdrawal illa |
| 🆕 | **#8 oru spreadsheet — viewport-a pidikkum.** Grid mattum scroll, aaru edge freeze |
| 🆕 | **TR3 + TR4 rendum oru cursor.** Bulk mode oru thani grid illa — column lock + Enter keela |
| 🆕 | **Type-to-edit** — `B` podanum, `Enter`+`B` illa |
| 🆕 | **Save MELA**, keezhe illa — grid scroll aagum podhu keezhe **theriyaadhu** |
| 🆕 | **Status legend → dropdown filter**, ettu-um eppovum (zero-vum) |
| 🆕 | **Reinstated row-ku colour** — client-oda ettu code-la onnu. `*` avanga mark, **mobility-ku** |
| 🆕 | 🎨 **`Button.jsx`-la `quiet` + `outline`** — moonu peer action-ku moonu ground |
| 🆕 | **Cursor `index.css`-la oru rule** — per-button illa. 98 button-a oru edathula |
| 🆕 | **Cohorts All lens neekku** — rendu lens exhaustive, so adhu escape hatch |
| 🆕 | **`07-Dinesh-Teaching` `06`-la irundhu vēra** — `06` *eppadi build pannom*, `07` *client-kitta enna pēsanum* |

## ⏸️ Pending / blocked

| # | Enna | Yaar | Block? |
|---|---|---|---|
| 1 | **Kannaala paakkanum** — #8 and maarina screen, 1280/1024, keyboard, print | **Dinesh** | ⚠️ Client share-ku munnaadi |
| 2 | **Q22** ACEN expected level | Client | ❌ |
| 3 | `original_cohort_id` · `student_events` · `first_name`/`last_name` · `census_date` | PM | 🔴 |
| 4 | 🆕 `course_grades` · `course_withdrawals` · `nclex_results` | PM | ⚠️ |
| 5 | 🆕 Thirumba pudhu admission — **pudhu record-aa, pazhaya record-aa?** | PM | ⚠️ Handbook-la illa |
| 6 | `terms.js` Mobility = 3 · `TODAY` rendu idathula | Namma | 🟠 |

## 🧪 Check pannadhu

| Enna | Result |
|---|---|
| TERM_HISTORY — 6 constraint × 10 cohort | ✅ |
| Q18 defect proof — `closeTerm` moonu status | ✅ Pass/fail rendum 3 → 4 |
| Licensure · Q20 (Imogen fire **aagala**) · Tracker data | ✅ |
| Tracker column vs COURSES.md — RN 14 · PN 10 · Transition 11 | ✅ |
| Status filter — 8 option, order, count, zero | ✅ |
| Reinstated — **7 per** ellaam colour-la | ✅ |
| Cohorts lens **exhaustive** | ✅ 10/10 |
| **Ella tracker class-um built CSS-la** | ✅ *(silent render-a thaduka)* |
| **Stray JSX closer — motha `src/`** | ✅ Onnum illa |
| `vite build` · 149 markdown link | ✅ |

---

# 📅 2026-09-08 (Day 7)

> **Periya naal.** Client-oda **badhil + course list** rendum vandhadhu, and
> **rendu module muzhukka mudinjadhu** — Cohorts (#10 Progress tab) and
> Students (#16, #17, #18). Adhoda **routing-um solve aachu.**
> 🎉 **Ippo edhuvume block-la illa.**

### ✅ Completed today

**1. Client Q14–Q17 badhil vandhadhu + 🎨 THEME SIGN OFF.**

| Q | Badhil | Namma build-ku |
|---|---|---|
| **Q14** — Incomplete `Ended`-la serumaa? | **B — illa** | 🔴 **#12-la DEFECT** |
| **Q15** — Reinstated `Started`-la? | **A — serum**, aana completion rate-la **illa** | 🟢 #10 unblock |
| **Q16** — Completion rate yaarukku? | **A — original cohort** | ✅ #13 already correct |
| **Q17** — Mobility thaniyaa? | **A — thani, sem 4+5 share** | ✅ already correct |

> 🎨 *"Your team has done amazing work… pristine, professional look."*
> **Palette and prototype copy CLOSED.** Thirumba thirakka koodaadhu.

**2. 🔴 #12 Advance-la DEFECT fix.** Q14 = B `ended` calculation-a
contradict panradhu. Pazhaya code `disposition` and `counts`-a **ottha
vishayam**-aa treat pannudhu. Ippo **moonu number**:

```
started   term aarambichappo ellaam
stillIn   term mudiyumbodhu innum irukkuravanga (roster continuity)
ended     adhula college COUNT panravanga  →  ended <= stillIn
```

Antha rendu-um ottha number-nu nenachadhu **rendaavadhu defect**-a
maraithadhu: `Roster next term` `ended + joins` nu irundhadhu, so Incomplete
student **adutha term roster-la irundhu vizhundhuruppaar** — aana avar class-la
utkanthirukkaar. Nija impact: **0527 TR 91% → 82%** (onbadhu point).

🔧 `termBoundary.js` **extract pannachu** — #12 and #10 rendum `closeTerm()`
use pannudhu. Rendu copy irundhaa mudhal maatram-la verupadum, and antha number
**ACEN-ku pogudhu**.

**3. ✅ #10 PROGRESS-BY-SEMESTER TAB — Cohorts MUZHUSAA MUDINJUDUCHU.**
Naalu decision: **column moonu mattum** (client-oda shape) · exit reason
**row-oda keezhe** · 🔥 **chain line thevaippatta idathula MATTUM** (joiner
illaati antha rendu number ottha number, so line podradhu noise) · **bar illa**
(ellaam 88–100%, zero-la irundhu bar podaa ellaam onnu pola).
**TERM_HISTORY anju constraint-la check pannachu — pathu cohort-um pass.**

**4. 🧭 ROUTER SOLVE AACHU — react-router illa, route TABLE.**
`App.jsx`-oda note *"a fourth hand-parsed path is the point at which this
stops being cheaper than a dependency"* nu sonnadhu — **antha note thappaana
fix-a sonnadhu.** Problem *matching* illa, **ORDER**. `src/router.js` (114 line)
route-a **specificity-la sort** pannudhu, so `/cohorts/new` `/cohorts/:id`-a
vida mudhalla varum — **table-la eppadi ezhudhinaalum**. 17 test case pass,
**dependency zero**.

**5. 📚 COURSE LIST vandhadhu, padhichu CROSS-CHECK pannachu.**
[`COURSES.md`](docs/05-pages-explanation/Courses/COURSES.md).
**#8 unblock aachu.** Naalu vishayam **namma thappu**-nu therinjadhu:

| | |
|---|---|
| 🔴 **`C` oru number illa — MOONU** | Nursing **75%** · academic **70%** · dosage **85%** (course-ukkuLLe oru gate) |
| 🔴 **Withdrawal cumulative rule** | *"two separate semesters"* — namma model-la **ille** |
| 🔴 **Reinstatement moonu limit** | 1 varusham · disciplinary · **mudhal semester fail = pudhu student** |
| 🔴 **PN = ADN sem 1–3, course-ku-course** | Idhu thaan *"Embedded"*. 45 credit = 14+18+13 |
| 🟠 **Grid 40+ illa — 14** | Motha college-la **pathinanju course** |

**6. 📤 Questions file rendaa pirinjadhu + AARU kelvi batch aachu.**
`ENGLISH-QUESTIONS.md` (609 line) → **`CLIENT-ANSWERS.md`** (badhil, source of
truth) + **`OPEN-QUESTIONS.md`** (kaathirukkuradhu mattum). **Oru kelvi oru
file-la mattum** — badhil vandhaa **MOVE** aagum, copy illa. Aaru kelvi
**oru message-la**, A/B format.

**7. ✅ STUDENTS MODULE MUZHUSAA MUDINJUDUCHU — #16, #17, #18.**

| # | Screen | Mukkiyamaana decision |
|---|---|---|
| **16** | Student Profile · 3 tab | **Journey stepper** (field list illa) · Timeline **chapter-aa, feed illa** — cohort thaan spine · Grades **accordion**, attention-la thirakkum |
| **17** | Add / Edit Student | **PAGE** · duplicate id **live check** · programme cohort-la irundhu **derive** · name **rendu field** (surname sort) |
| **18** | Status Change | 🔥 **DRAWER illa, PAGE** — 4/8 master-detail · **12-la ethana panna mudiyumo adhu mattum**, migudhi-ku **kaaranam** · confirm dialog-la **before → after** · **correct tab-ku land** aagum |

### 🪤 Kandupidicha DEFECT — ellaam silent-aa ship aagirukkum

| Enna thappu | Eppadi kandupidichadhu |
|---|---|
| 🔴 **#12 `Ended`-la Incomplete serndhadhu** | Q14 = B |
| 🔴 **`Ended` and roster continuity ottha number-aa** | Mudhal defect fix panna podhu |
| 🔴 **ELU course reference thappu** — `NUR 203` `NUR 204` `NUR 210` **illaadha course** | #16 grade tab **note-a curriculum pakkathula** vacha mudhal screen. **Pathula ezhu thappu**, script-la check pannadhula |
| 🔴 **`COHORTS_IN_FLIGHT`-la `status` field illa** | #17-la cohort select pannaa student **"No cohort" lens-la** vizhundhirupaar — **cohort irundhum**. Real lens function-la test pannadhula |
| 🔴 **Timeline order thappu** | Fresh event **mudhalla** potten → *Sep 8* *Jun 3*-ku **mela**. Dinesh screenshot anuppinaar. **Date order-la illaadha timeline oru timeline illa** |
| 🔴 **Ring colour mismatch** | Sivappu circle-ku **neela ring**. Ippo ovvoru status-um **thanoda edge colour** |
| 🟠 **`PRIOR_ATTEMPTS`-la setha id** | Test aana maadhiri theriyum, aana test aagave illa |
| 🟠 **"Semester 6"** | Final semester cohort-la `nextSemester` clamp illa |
| 🟠 **Comment render-la வந்துடுச்சு** | JSX comment already close aayirundhadhu, so antha text **page-la** theriyuchu |

### 🔑 Decisions made

| # | Decision |
|---|---|
| **S2** | **Router: table, dependency illa.** Idhu design prototype — production-la endha router-nu **dev team** mudivu pannanum |
| **S4+** | #18 **oru entry point, rendu step** (page-la 4/8 split). Dropdown illa, so event **thappaa maara mudiyaadhu** |
| 🆕 | **#18 DRAWER illa, PAGE** — 12 event choose panradhu, aidhu yen mudiyaadhu-nu padikkiradhu, form, impact preview — **idhu "oru chinna vishayam" illa** |
| 🆕 | **Field empty/filled fill maarichu** — empty vellai, filled light. 09-07-oda decision-a **reverse** pannudhu, aana border-um maarudhu-nu antha rule uyiroda irukku |
| 🆕 | 🎨 **Timeline-la green (done) + amber (now)** — Dinesh-oda call. ⚠️ Rendum status palette-la already irukku, so `--color-step-*` nu **thani token**, and **Timeline-ku veliye use pannakoodaadhu** |
| 🆕 | **Action button ellaam valadhu pakkam**, primary **kadaisi** — #11 #12 #13 #17 + Dialog |
| 🆕 | **"All" lens neekkiyaachu** #15-la — subtraction rule already gap-a saathiyam illaadha maadhiri pannirundhadhu, so adhu lens illa, **escape hatch** |
| 🆕 | **UI-la namma rationale koodaadhu** — moonu idathula neekkiyaachu (Q18 note · dosage tracking line · impact card note). **UI state-a sollum, docs why-a sollum** |

### ⏸️ Pending / blocked

| # | Enna | Yaar | Block pannudhaa? |
|---|---|---|---|
| 1 | **Aaru kelvi** (Q1 Incomplete chain · Q2 NCLEX · Q3 landing · Q4 dosage · Q5 two-withdrawals · Q6 reinstatement) | **Client** | ❌ **Illa — onnum illa** |
| 2 | **`original_cohort_id`** schema-la | **PM** | 🔴 Q16-ku kandippaa venum |
| 3 | **`student_events` table** (12 event) | **PM** | ⚠️ #18-ku |
| 4 | **`first_name` / `last_name`** thani column | **PM** | ⚠️ #17 surname sort |
| 5 | **`census_date`** schema-la illa | **PM** | Day 3-la irundhu pending |
| 6 | 🟠 **`terms.js` Mobility = 3** hard-code | **Namma** | Q12: 2 **illa** 3. `SemesterTrack` comment-e *"2 OR 3"* nu solludhu |
| 7 | 🟠 **`TODAY` rendu idathula** hard-code | **Namma** | `timeline.js` + `AddStudentsDrawer.jsx` |

### 🔢 Housekeeping — `docs/` renumber

Folder-gal `02 · 03 · 04 · 06 · 07` nu irundhadhu — **rendu holes**, create pannitu
drop panna folder-gal vittu poradhu. Ippo **`01`–`05`**, edhuvum missing illa:

| Pazhaya | Pudhusu |
|---|---|
| `02-understanding` | **`01-understanding`** |
| `03-planning` | **`02-planning`** |
| `04-client-docs` | **`03-client-docs`** |
| `06-client-questions` | **`04-client-questions`** |
| `07-pages-explanation` | **`05-pages-explanation`** |

**Ascending order-la thaan rename pannanum** — `02→01` mudhalla, appo thaan
`03→02` safe. Descending pochchu-naa mudhal step-e collide aagum.

⚠️ **OneDrive folder rename-a block panniduchu.** `git mv`, POSIX `mv`, PowerShell
`Rename-Item` — moonumee *Permission denied*, **directory-la**. Aana ullala irukkura
**file** rename aachu, `docs/`-la **pudhu folder** create aachu. Adhaarthu: yaaro
directory handle-a pidichirukkaanga (sync client). So folder-a rename panradhukku
pathila **contents-a `git mv` panni**, kaali aana folder-a remove pannen — git
**39 rename**-aa correct-aa kandukkichu, oru delete-um illa.

Apparam **ella reference-um** rewrite aachu — `.md` · `.jsx` · `.js` · `.css`,
**21 file**. Verify: **0 stale name**, **119/119 markdown link resolve**,
src-la cite panna **8/8 docs path** irukku, `vite build` clean.

> Mudhal stale-check **false-positive kuduthadhu** — en regex `0[23467]-…`
> **pudhu** peraiyum match panniduchu (`03-client-docs`). Literal pazhaya per-a
> mattum thedina appo thaan unmai theriyudhu. **Day 7-la naalaavadhu thadava**
> idhே paadam: *substring illa, sari-yaana vishayathai check pannu.*

### 🎓 `docs/06-Dinesh-Explantion/` — pudhu folder, and Students-ku moonu file

Explain file-gal `05-pages-explanation/Cohorts/`-la `COHORTS.md` pakkathula
irundhadhu. **Thani folder-aa pirichaachu**, kaaranam **rendu vera reader**:

| Folder | Yaaruku | Enna |
|---|---|---|
| `05-pages-explanation/` | **PM / developer** | Schema, rationale, build log |
| `06-Dinesh-Explantion/` | **Dinesh** | Dev team kelvi-kku badhil solla. Chinna step, Tanglish |

Moonu Cohorts file `git mv` pannaachu — git **rename**-aa kandukkichu,
history follow aagum.

**Students-ku moonu pudhu file ezhudhachu:**

| File | Enna cover pannudhu | Line |
|---|---|---|
| [`Students/StudentList.md`](docs/06-Dinesh-Explantion/Students/StudentList.md) | **#15** — 251 student engendhu, yen naalu tab, aaru column-um yen | 366 |
| [`Students/StudentView.md`](docs/06-Dinesh-Explantion/Students/StudentView.md) | **#16** — moonu tab edhukku, and **ovvoru data-vum endha menu-la add pannaanga** | 234 |
| [`Students/RecordChange.md`](docs/06-Dinesh-Explantion/Students/RecordChange.md) | **#18** — 12 event, **"7 of 12" edhu base pani**, aaru step flow | 256 |

**Moonu file-lum irukkura ovvoru number-um script vachu verify pannachu** —
22 + 18 + 24 = **64 check**, ellaam pass.

#### Indha moonu file ezhudhurappo **aaru thappu** kandupidichadhu

| Enga | Enna thappu | Eppadi theriyudhu |
|---|---|---|
| `StudentsTable.jsx` comment | **`NUR 204`** — **illaadha course** | Padikkumbodhu |
| `StudentsListPage.jsx` | *"FIVE LENSES"* — ippo **naalu** | Padikkumbodhu |
| `StudentFilters.jsx` | *"FIVE lenses instead of three"* | Padikkumbodhu |
| `StudentsListPage.jsx` | *"#17 does not exist yet"* — **build aachu** | Padikkumbodhu |
| `StudentProfilePage.jsx` | **`NotYet` dead code** — moonu tab-um build aana pinnadi yaarum call pannala | Padikkumbodhu |
| `StudentProfilePage.jsx` | **Onnē comment rendu thadava** (`mt-shell`) | Padikkumbodhu |

⚠️ **`NUR 204` mukkiyamaana onnu.** 2026-09-08-la **ezhu invented course
number** fix pannen — aana adhu **data**-va thaan check pannichu. Idhu oru
**comment**-la okkaandhirundhadhu. *Comment-la irukkura thappaana course
number-um yaaraavadhu copy pannuvaanga.*

#### Oru design kelvi — **ungaloda mudivu venum**

**`No cohort` tab-la 14 per, aana 12 per-ku thaan cohort illa.**
Marcus Teague (`0527 RN`) and Priya Nandan (`0527 Transition`) —
**cohort column-la cohort theriyum**, aana indha tab-la irukkaanga.

Tab-oda **rule sari** (Active illa + Graduated illa = yaarum thavara maatta).
**Peru mattum thappu.** *"Not studying"* illa *"Left / unplaced"* nu
maathalaam — **design maaraadhu, label mattum**.

### 💡 Innaikku moonu thadava thelivaana paadam

> **Rendu vishayathai mudhal thadavaiyaa onnaa kaamikkura screen thaan
> defect-a kandupidikkum.**
> #15 duplicate student · #10 Progress census mismatch · **#16 grade tab ELU
> course name**. Ovvoru thadavaiyum **script-la** check pannen, kannaala illa —
> yenna sari-yaa irundhadhum adhே maadhiri thaan theriyudhu.

---

# 📅 2026-09-07 (Day 6)

> Periya naal. Client-oda badhil vandhadhu, and **Cohorts module muzhukka build
> aachu** — aaru screen. Plus #7 sign-off.

### ✅ Completed today

**1. Client Q1–Q12 badhil vandhadhu — `ENGLISH-QUESTIONS.md` clean pannachu.**
*(⚠️ Antha file 2026-09-08-la `CLIENT-ANSWERS.md` + `OPEN-QUESTIONS.md` nu rendaa
pirinchiduchu. Keezhe irukkuradhu andha naaLoda record.)*
File-la duplicate irundhadhu: namma 12 question, apparam client-oda
documentation-la adhē question thirumba. Ippo structure —
**Answered (Q1–Q12) → Pending (P1–P3) → Ready to send (Q14–Q17) → Summary.**
Client answers **verbatim** quote pannachu, so file evidence-aa quotable-aa
irukku. ⚠️ **Q13-ku badhil illa** — 13-la adhu mattum.

**2. Cohorts flow contract ezhudhi, apparam AARU SCREEN-UM BUILD PANNACHU.**
`docs/05-pages-explanation/Cohorts/COHORTS.md` — Tanglish, **design-ku
munnadi** ezhudhinadhu (idhu antha folder-oda rule-ku vittiyaasam, and yen nu
folder README-la ezhudhirukken). D1–D4 decide aachu. Apparam build:

| # | Screen | Mukkiyamaana design decision |
|---|---|---|
| **9** | Cohorts List | **4-part identity chip** (D3) · status oru **lens**, dropdown illa · measure column lens-oda **maarudhu** (Progression / Completion) · **D4 table pattern** |
| **10** | Cohort Detail | Overview + Roster · **tab URL-la** · **3 tab** (D1) · membership/status **rendu column** · roster-la arithmetic line |
| **11** | Create / Edit | **PAGE** · cohort code **derive** aagudhu, type panna maattom · **collision detection** · census = **stored**, roster-la irundhu count panna maattom |
| **12** | Advance | **PAGE** · **naalu group** (36 student-ku moonu decision) · **Advance/Repeat mattum** · term close-la **progression % ezhudhudhu** |
| **13** | Graduate | **PAGE** · **on-time vs late per student** · **completion rate visual anchor** · academic failure inga block pannudhu, #12-la illa |
| **14** | Add Students | Drawer · **rendu vaasal** · **candidate list door-oda maarudhu** · census past-aa irundhaa warn, block illa |

**3. ✅ #7 Dashboard SIGN OFF aachu** — aana adhukku munnadi **anju data defect**
fix pannachu (keezhе paakka). #7-oda **structure edhuvum maarala**; figures,
oru table pattern, and oru shared component mattum.

**4. Documentation sync.** COHORTS.md (modal→page, `✅ Designed`, **build log**),
DESIGN-ROADMAP.md (rows 7 and 9–14 muzhusaa ezhudhachu), DASHBOARD.md
(sign-off + reconciliation), status.md (idhu).

### 🪤 Kandupidicha DEFECT — ellaam silent-aa ship aagirukkum

| Enna thappu | Eppadi kandupidichadhu |
|---|---|
| Dashboard `"3 graduate in December"`, aana `Graduate` milestone **rendu** mattum | #9 adhē array-la irundhu **sondha** summary line derive panradhaala |
| **Moonu cohort-oda semester number** code-oda match aagala — `0527-rn` sem 3-la irundhu Spring 2027-la graduate aaga **mudiyaadhu** | #11-oda term arithmetic |
| **Mobility length** — RN-oda 5 semester Mobility cohort-ku apply aachu, so code `1225` nu vandhadhu (`0525` venum) | Code derivation **round-trip test** |
| `0527-tr`-la **phantom `withdrew`** (roster-la Priya `optedtemp`), and **exit-a active exception-aa** ennirundhadhu | Breakdown-a roster-oda cross-check pannadhula |
| Graduated cohort-ku `COHORT_DETAIL` entry illa → #9-la click pannaa **"not found"** | Route audit |
| `1227-rn` roster-la **naalu student rendu thadava** (42 student, 36 name pool) | Duplicate check |
| Dashboard census total `172`, aana per-cohort sum **175** | Cross-screen sum audit |
| **Needs Attention-la naalu row thappu** — roster-la illaadha per (`Jordan Kessler`), `Marcus Teague`-a Incomplete-aa kaamichadhu (aana avar **withdrew**), thappaana count, illaadha cohort (`0825 RN`) | Roster-oda **full reconciliation** |
| 🔧 `token.edge.replace("bg-","border-")` — **runtime-la class name build panradhu** | Tailwind v4 **source text** scan pannudhu, so antha class **emit aagaadhu** — error-um varaadhu. Colourless status chip ship aagirukkum. `STATUS_TOKENS`-la **anju literal class** aa maathachu |

⚠️ **Dana Whitfield oru defect illa.** Feed-la `status: "reinstated"` = **event**;
roster-la `membership: "reinstated"` + `status: "active"` = **ippo nilai**.
Rendum correct — namma **check** thaan thappu. Comment podachu, so yaarum
"fix" panna maattaanga.

### 🔑 Decisions made

| # | Decision |
|---|---|
| **D1** | #10 → **3 tab**. Planned reinstatements = Roster-la **panel** |
| **D2** | `COHORTS_IN_FLIGHT` **extend**, fork illa (+track, sitting, census, progression, status) |
| **D3** | Identity chip = **naalu pakuthi**. Client Q5 5-aavadha kondu poidhu (A/B = site) |
| **D4** | `table-fixed` **poidhu** → content-driven + `overflow-x`. Day 5-oda **1024 item close aachu** |
| 🆕 | **#11/#12/#13 modal illa, PAGE.** `Modal.jsx` delete (consumer illa) |
| 🆕 | **Native `<select>` poidhu** → custom `Select` (ARIA combobox · typeahead · 2-line option) |
| 🆕 | **Empty ≠ Filled input** — sunken vs raised. **Border-um maarudhu**, colour mattum illa |
| 🆕 | **Create/Add button** = light azure 36px + `+` icon. Button-ku **moonu variant** |
| 🆕 | **UI-la client question number koodaadhu** — adhu project artefact, client-ku confusion |
| 🆕 | **Mobility = thani cohort record** (denominator logic). Q17-la confirm ketkurom |
| 🆕 | Term model: **Spring → Summer → Fall**, code = grad term-oda month (05/08/12). Client-oda **naalu block-la verify aachu** |

### ✅ Completed today — RENDAAVADHU PAKUTHI (adhē naal, later session)

**5. 🎓 Tamil-la teaching file moonu ezhudhachu.**
Dinesh-oda request: dev team kekkura kelvi-kku badhil venum.

| File | Enna |
|---|---|
| `06-Dinesh-Explantion/Cohorts/DineshExplain.md` | #9 · #10 · #14 · #11 — vocabulary mudhalla, apparam page by page |
| `06-Dinesh-Explantion/Cohorts/AdvanceExplain.md` | #12 mattum, `0527 RN` example vachu |
| `06-Dinesh-Explantion/Cohorts/GraduateExplain.md` | #13 mattum, `1226 RN` example vachu |

⚠️ **Mudhal draft romba periyaa irundhadhu** (#9-ku 667 line) — Dinesh
*"very difficult to remember"* nu sonnaar, so **152 line-aa** thirumba
ezhudhachu. Adhē pola #12-um 427 → 252. **Padikka mudiyaadha document oru
document illa.**

Antha rendu file-la vilakkina periya confusion:
- **#12:** list page-la `4 exception`, aana Advance page-la `3 + 2` — antha
  4 per **rendu group-aa** pirikkum, and **Marcus (already poitaar) exception-la
  seraadhu aana Not advancing-la varuvaar**
- **#13:** `28 per graduate aaguraanga, aana rate 26/34` — reinstated 2 per
  **seraadhu**

**6. 📤 Q14–Q17 client-ku A/B format-la thirumba ezhudhachu.**
Mudhal draft open question-aa irundhadhu, and Q16 **anju line** — *"always…
and never…"* nu rendu negative-oda. Ippo **ovvondrukkum rendu option**, so
badhil `1 = B, 2 = A, 3 = A, 4 = A` nu **naalu character**.

**7. 🗣️ Students module flow discuss pannachu, S1–S4 decide aachu.**

**8. ✅ 🅓 StudentIdentity + #15 Students List BUILD AACHU.**

| | |
|---|---|
| **🅓 StudentIdentity** | Moonaavadhu shared primitive. Name + ID. **List-la surname mudhalla** (`Achebe, Ferdinand`), title-la natural order |
| **#15 Students List** | **251 student** · **anju lens** counts-oda · search name AND id · naalu filter chip · D4 table pattern |

**9. 🎨 Filter bar layout correction — #9 and #15 rendu-lum** (Dinesh-oda call).
Result-count text (`158 students`) neekkiyaachu — antha number **tab-la
already** irukku. And **lens idadhu ஓரம், search + filter valadhu ஓரம்**.
#9-oda lens-la **counts serthaachu** mudhalla, illaati antha number
poyirukkum.

---

### 🪤 Kandupidicha DEFECT — rendaavadhu pakuthi

| Enna thappu | Eppadi kandupidichadhu |
|---|---|
| 🔴 **Onnē per ONBADHU thadava** — filler name pool **pathu cohort-kum share** aagirundhadhu, so `Ferdinand Achebe` onbadhu cohort-la | #15 thaan **ella 251 per-aiyum** onnaa list panra mudhal screen. #10 oru cohort mattum kaamikkum, so moonu screen-ku **maranthu poirundhadhu** |
| 🔴 **Rendu student, ottha ID** — `Marcus Teague` (0527 RN) and `Amara Whitlock` (0527 PN) **rendum `274100`**. ID per-cohort index-la irundhadhu | Duplicate check |
| 🔴 **Marcus Teague RENDU per-aa irundhaar** — reinstatement pool-la oru id, roster-la innoru id | Cross-check pannadhula. Ippo **roster-la irundhu derive** aagum |
| 🔴 **Dashboard `Active students 160`** — adhu **roster size**. Marcus (withdrew) and Priya (opted out) rendum roster-la irukkaanga (**correct** — history azhikka koodaadhu), aana **active illa** | #15-oda Active lens **158** nu vandhadhu. → Dashboard-um **158**-aa correct aachu |
| 🟠 **`withdrawing`-a reinstatement pool-la** vachirundhen | **Innum veLiyе pogala** — reinstate panna mudiyaadhu. #12-um adhē kaaranathula advance panna maattadhu |
| 🟠 **Rendu student endha lens-lum illa** — Georgia and Perpetua, demo-ku veLiyе irukkura cohort-la irundhu ponavanga | Coverage check. Ippo kadaisi lens **subtraction-la** define aagum, so **gap varave mudiyaadhu** |
| 🟠 **Ettu per ottha surname** (`Achebe`) — 31 surname-ku 239 student | #15 surname order-la sort aagum, so mudhal aaru row-um "Achebe". Ippo **47 surname**, max 5 per |

> 💡 **Ovvoru defect-um oru pattern kaamikkudhu:** oru screen **thaniyaa**
> paakkumbodhu correct-aa theriyum, aana **ellaathaiyum onnaa** paakkura
> mudhal screen antha thappa kandupidikkum. #9 Dashboard-oda thappa
> kandupidichadhu, #15 roster-oda thappa kandupidichadhu.

---

### 🔑 Decisions made — rendaavadhu pakuthi

| # | Decision |
|---|---|
| **S1** | **#17 Add/Edit Student = PAGE**, modal illa. #11-oda adhē shape (~8 field) |
| **S2** | **#18 launch #16-la and #8-la mattum.** #10-oda roster profile-ku link pannum, write drawer thirakka koodaadhu — illaati onnē action moonu edathula |
| **S3** | **#18 = oru shell + 12 config.** Pandhrendu thani design drift aagidum |
| **S4** | **#15-ku status lens**, #9 pola. Default **Active** |
| 🆕 | **Filter bar: lens idadhu, tools valadhu.** Result-count text neekkiyaachu — count **tab-la**. #9-lum #15-lum onnē |
| 🆕 | **Student name: list-la surname mudhalla.** Surname-la sort aagum list-a natural order-la kaamichaa **sort aagaadhadhu pola** theriyum |
| 🆕 | **Student ID + name GLOBAL-aa unique.** Rendu coprime pool (30 first · 47 surname) combine aagum, global counter vachu. Per-cohort index thaan mudhal thappu |
| 🆕 | **#15-la pagination illa.** Client-oda sheet oru neenda scroll, Ctrl-F thaan avanga thedura vazhi. Lens + search visible set-a chinnadhaa vaikkum. Aayiram aanaa **virtualisation**, page illa |
| 🆕 | **`In exception` = `Active`-oda SUBSET**, sibling illa. Incomplete vachirukkuravar innum cohort-la irukkaar. Partition = Active + Graduated + No cohort = 251 |

### ⏭️ Next up

1. 🔥 **#16 Student Profile — Overview + Timeline.** Page list *"the heart of the product"* nu solradhu. **#65 Audit Log defer aana pinnadi, history theriyura ottha idam idhu.** #15-oda dead-end link-um close aagum. Route `#/students/<id>`.
2. **#17 Add / Edit Student** — **PAGE** (S1), #11-oda adhē shape.
3. **#18 Drawer shell + 12 event** — periyadhu, aana `Drawer` primitive already irukku. Shell mudhalla, apparam 12 config (S3).
4. **#16 Course & Grade Progress** — ⛔ course list vandha pinnadi. Q3 (rendu attempt), Q2 (asterisk = not required), Q7 (exam-la complete) moonum indha tab-la varum.
5. **#8 Progression Tracker** — course list vandha udanē **queue-a jump pannum**. Hero screen, nav position #2.
6. **#10 Progress by semester** — Q14–Q16 badhil vandha udanē. **Araikkaal screen** velai.
7. **Print roster** — #10-oda ⋯ menu-la ippo inert. `index.css`-la **full `@media print` block already irukku**, and docs *"stated requirement, not a nicety"* nu solludhu.

✅ **Mudinjadhu:** Tamil teaching file moonu (`DineshExplain` · `AdvanceExplain` ·
`GraduateExplain`) · 🅓 StudentIdentity · #15 Students List.

### ⏸️ Pending / blocked

| | |
|---|---|
| 📤 **Q14–Q17 client-ku** | 2026-09-07-la Dinesh anuppuraar. **A/B format** — badhil oru letter mattum. **Q14–Q16 #10 Progress tab-a block pannudhu** |
| ⛔ **Q4 course list** | *"Will send"*, innum varala. **#8-ku idhu mattum thevai** |
| 🟡 **Q13 NCLEX** | 13-la ottha badhil illaadha question. `PENDING_Q13_LICENSURE`-ku pinnadi gated |
| 🟡 **Q9b landing screen** | Badhil illa. Q9 "same access" sonnadhaala per-role logic illa — Dashboard default |
| ❓ **PM: `cohort_status` enum** | #9-oda lens placeholder-la odudhu |
| ❓ **PM: `census_date` field** | Schema-la **illa**. **#11-oda mukkiya field.** Day 3-la irundhu open |
| ❓ **PM: `SITES` table** | Q5-la Martin/Bibb confirm aachu, aana table illa |
| ❓ **PM: `track` / `sitting` field** | `COHORTS`-la irukkaa nu theriyala |
| ❓ **PM: programme length versioned-aa?** | #13-oda on-time default-ku |
| 🧹 **`--color-field` / `--color-field-line`** | Innum duplicate. `Field.jsx` ippo `surface-sunk` use pannudhu, so fold panna innum easy |
| 🔜 **Real router** | **Anju** hand-parsed route aachu (`/cohorts/new` · `/edit` · `/advance` · `/graduate` · `/cohorts/<id>`). **#16 aarum.** App.jsx-la namma ezhudhi irukkurom: *"a fourth hand-parsed path is the point at which this stops being cheaper than a dependency."* 👉 **Naalaiku #16-ku munnadi idha mudivu pannanum** |
| 🚧 **Demo-la persistence illa** | #12/#13/#11-oda commit **save aagaadhu**. #14 mattum page state-la roster-a valarkkum. UI-la **theliva solludhu** |
| 🔗 **#15-la dead-end link** | Row click pannaa `#/students`-ku thirumbudhu. **#16 mudinjaa correct aagum** |
| 🔘 **Inert button** | #15-oda `Add student` (#17 venum) · #10-oda ⋯ menu-la *Open in Tracker* (#8 venum) and *Print roster* |
| 🔴 **Client-ku kaamikkura munnadi** | `DEMO_ALWAYS_SUCCEEDS` off pannanum (`LoginPage.jsx`) · hotlinked Unsplash photo maathanum |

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
- [`DESIGN-SYSTEM.md`](docs/02-planning/02-design-system/DESIGN-SYSTEM.md) — the spec and every decision
- The eight status colours redrawn with **three tokens each** — fill, edge, text
- Published: [palette rationale](https://claude.ai/code/artifact/4d34e0f4-bd73-4ddd-b331-3701f6204738) · [full design system](https://claude.ai/code/artifact/92869e4e-761e-4724-81a5-36b3420698db)

**🗺️ Created [`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md)** — the design progress map. All **70 screens** in navigation order, with a definition of "done" and a status mark per screen.

**Housekeeping**
- Removed `docs/01-research/` — Tanglish study notes, fully superseded by understanding v2, and partly wrong
- Removed `docs/05-status/` — **one status file now**, this one
- Created the **12 client questions** in English (`docs/04-client-questions/ENGLISH-QUESTIONS.md` — split into `CLIENT-ANSWERS.md` + `OPEN-QUESTIONS.md` on 2026-09-08)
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
[`docs/02-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/02-planning/PHASE-1-UNDERSTANDING-TA.md),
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

**Housekeeping** — renamed `client-docs` → `03-client-docs` and fixed every reference.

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

Day 1's separate detail file was folded into this one on 2026-09-03. Nothing of substance was lost — most of it had already been reversed by the Day 2 course correction, and the rest is captured above and in `docs/01-understanding/`.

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

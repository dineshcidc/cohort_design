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
| **Current step** | ✅ Step 1 complete · ✅ Step 2 agreed *(rescoped to Phase 1)* · 🏁 **Step 3 Design — Phase 1 MUDINJADHU (2026-09-28).** 📘 **09-29: Final-Explanation 15 file + Developer guide 10 menu pudhu style (English)** · ACEN Betty answers (09-25) · ABN Betty badhil + Betty design review 7 point (09-28) — ellaam UI-la · 🎨 **10-07: Delivery day — CPM-ku "Logos & Branding" Word doc (6 page) + 2 logo PNG** |
| **Phase 1 scope** | 🟢 **48 screens · 41 done** — 2026-09-25. ACEN **3 → 4** *(🆕 Section 1 General information page)*. Built: Auth 3 · Shell 1 · Dashboard 1 · Tracker 1 · Cohorts 6 · Students 4 · Analytics 5 · **ACEN 4** · ABN 3 · Setup 8 · Users & Access 4 · My Profile 1 = **41**. Left: Data Import 6 · Global search 1 = **7** — ❓ **Phase 1-aa nu innum mudivu illa**. ➕ `#/guides/survey-timeline` explanation page *(count-la illa, dev guide maadhiri)* |
| **App state** | 🎨 **2026-10-07:** pudhu `public/brand/cohort-logo.png` **628×364** — tagline **"Tomorrow"** spelling sari *(pazhasu "Tommorrow", 600×316)*. Sidebar + sign-in adhe file padikkudhu, code maatram illa. 📄 **2026-10-01:** 🆕 **Download PDF** — ACEN + ABN *(list card foot · copy sheet · archive)*, `jspdf` · student number **8 digit, block** *(demo ID ellaam "20" munnaadi: 264007 → 20264007)* · Add student cohort-oda = **census +1** · Add student cohort illaama → **Original intake pool-la varum** · profile "Not placed" → **"Not assigned"** · dev guide + Final-Explanation pudhu vaarthai. 🧪 **2026-09-30:** BA review **23 / 25 done** (design 20 + decision #4, #19, #31) · 🆕 `#/qa-review` **QA Bugs Review** page (account menu, Developer guide keezhe) · Course popup **nejamaa add aagudhu** (NUR → Nursing 75%, matha ellaam → Academic 70%) · Add student **nejamaa add aagudhu** (placement illaati Not studying, irundhaa Active + roster) · Awaiting placement cohort cell **"—"** · Reports list-la ACEN window + ABN period / due line **poachu** · sidebar logo **128px, ml-9**. 🔧 **2026-09-29:** Graduate completion = on-time original · Advance "Joining" badge illaama · reinstated list adhe program · Testing column poachu · Bridge label (Students, timeline) · program length 1–5 · logo 176px center. 🏁 **2026-09-28:** ABN **3 report** (ADN · PN Martin · PN Bibb), April due, login eduthaachu · program **ADN + PN** (Embedded = ADN track, Mobility/Transition) · NUR 209 **"E"** · Tracker **NCLEX column** · report "Total" row · Survey timeline sidebar-la irundhu poachu · "Example program" · pudhu Cohort logo. 🎓 **ACEN 100% — 2026-09-25.** Betty Q15–Q19 ellaam UI-la · 🆕 `#/reports/acen/:year/general` *(S1, 4 card accordion)* · 🆕 personal email *(student form + profile)* · 🆕 graduated cohort-la **Six-month employment survey** card · 🆕 sidebar **Guides → Survey timeline**. 🏛️ ABN 09-24 mudinjadhu, Betty badhil-ku wait |
| 🧪 **QA** | ⚠️ **Sheet pinnadi.** 299 case-la **ABN illa**, ACEN 09-23 + **09-25 maatram illa** *(General info, deadline, personal email, survey card, Survey timeline page)*. ABN Betty badhil vandha appuram **orey thadavaiyaa** update |
| 🧪 **QA sheet** | **2026-09-22.** [`docs/08-QA/Easy-Cohort-Test-Cases.xlsx`](docs/08-QA/Easy-Cohort-Test-Cases.xlsx) — **299 case**, padhinoru module, **ABN illa**. `Read Me` sheet-la **prototype limit aaru** |
| **Palette** | 🎨 **Azure Blue `#2A58B2`** on a cool ground `#F6F7F9`. Changed from deep teal 2026-09-04 at the client's request — **colour only, zero UI change.** |
| **Blocked on** | 🟢 **Onnum illa.** ✅ ABN badhil vandhu UI-la (09-28, Q3 mattum blank). ✅ Design review 7 point handle aachu |

## 👉 NEXT ACTION — start here after a restart

> ### ⏭️ 2026-10-08 — 🎨 **CPM branding feedback paarunga, appuram meedhi list**
>
> 🟢 **10-07 (Delivery day):** CPM ketta **"Logos & Branding – Final Easy Cohort
> logos and branding assets"** mudinjadhu — Word doc **6 page** + **2 logo PNG**
> (navy frame kulla). Pudhu correct logo ("Tomorrow") doc-la irukku. Ellaam commit
> aachu (`7c2801b`), **working tree clean**. Vivaram keezhe **Day 25**.
>
> ⚠️ 10-02 → 10-06 status.md-la entry illa. Keezhe list 10-01-la irundhu carry
> forward — adhula edhaavadhu mudinjirundhaa tick pannidunga.
>
> ```
> 0   📤 CPM — branding doc + 2 PNG anuppiyaachaa? feedback vandhaa doc update
> 1   🎨 Master logo  public/Cohortlogo.png  innum pazhaya "Tommorrow" — periya corrected copy vaanganum
>        ·  vandhaa doc Section 2.3 + 5.1 note eduthudalaam
> 2   📤 Betty — 8 digit + Download PDF Vercel link-la kaattanum  ·  design review badhil (Q2 archive, Q7)
>        ·  Repeats vs non-progression
> 3   🧪 QA sheet — ABN + ACEN 09-25 + 09-28 + 09-29 + 09-30 + 10-01 (8 digit · PDF · census +1)
> 4   🗺️ DESIGN-ROADMAP  ·  ⚠️ Numbers pass  ·  ❓ Data Import / Global search scope
> ```
>
> ⏸️ **Vittaachu (Dinesh, 10-01):** BA #14 / #15 *ippadiye irukkattum* · BA dev build 7 = **developer velai, namma illa**.
>
> 🔑 **Dev guide epdi use pannanum:** `#/dev/<menu>` → left-la "On this page"
> → click → andha card. Ovvoru menu-kkum kadaisila **Questions**. English,
> QA findings illa. Pudhu menu ezhudhanum-na `src/screens/dev/explain.jsx`
> vocabulary mattum.
>
> 🔑 **Explain style (Final-Explanation):** oru vari → Betty-oda steps → words →
> Q&A. **Neelam vendaam.** Doubt vandhaa adhe file keezhe. **Chat-um Tanglish.**
>
> ---
>
> #### 1️⃣ 🏛️ **ABN — innum assumption-aa irukkuradhu**
>
> Q3 (graduation rate) badhil illa → namma method. `abnModules.js`-la
> `assumed: true` option list namma-dhu thaan (Betty Q1: copy anuppala).
> ⚠️ `NUR209_EXEMPT` students **demo**.
>
> #### 2️⃣ 🎓 **ACEN — innum assumption-aa irukkuradhu** *(blocker illa)*
>
> | Enna | Enga |
> |---|---|
> | Section 1 dropdown options — items 2, 3, 4, 6, location status | `acenGeneral.js` → `assumed: true` |
> | Census **day** — Betty submission window mattum sonnaanga | enrolment label "October 2026"-aave |
> | Replies "+ about 3 months" | `cohorts/survey.js` · Survey timeline page |
> | Survey anuppuradhu "Director of Nursing Programs" — Betty thaan Director-aa? | guide page + survey card copy |


> ### ⚠️ Scope kelvi — **Dinesh mudivu pannanum**
>
> | | Enna |
> |---|---|
> | ❓ **Ezhu screen pechula varave illa** | **Data Import & First-Run (6)** + **Global Search (1)**. Phase 1-aa, Phase 2-aa? Idhu mattum thaan design bakki |

> ### ⚠️ Innum odaikkaadha vishayam
>
> **Numbers pass** — kadaisiyaa 2026-09-11. Appuram Setup, Users & Access,
> Analytics, ACEN, **ABN** — ellaam vandhurukku. 🔴 **Innum odaikkala.**
>
> 🟢 Aana ABN-la **orey number rendu edathula match aagudhu**: enrolment
> **158** = ACEN-oda 158 = `#7` *"Active students"*. Adhe `active` lens.

**Ippo enna nilai — oru glance**

| | |
|---|---|
| ✅ **#7 Dashboard** | Signed off 2026-09-07 |
| ✅ **#9–14 Cohorts** | Complete 2026-09-08 · #14 page aachu 09-10 |
| ✅ **#15–18 Students** | Complete 2026-09-08 |
| 🔥 ✅ **#8 Progression Tracker** | 2026-09-09. `#/tracker` · full view · print |
| ⚙️ ✅ **Setup #43–#50** | 8-la 8, 2026-09-15 |
| 👤 ✅ **Users & Access #53–56** | 2026-09-15. Role = velai peru, permission illa |
| ✅ **#57 My Profile** | 2026-09-11 |
| 📈 ✅ **Reports → Analytics** | 2026-09-16. Anju-la anju |
| 🎓 ✅ **Reports → ACEN** | 🆕 **2026-09-25 — 100%.** Betty Q15–Q19 + **Section 1 General information** (`/:year/general`, 4 card accordion). **Anju address, naalu screen** · Sheet + archive-la General tab first |
| ✉️ 🆕 **Personal email + survey** | 2026-09-25. Student form **Contact** card · profile row · **graduated cohort → Six-month employment survey** card (Copy emails) · sidebar **Guides → Survey timeline** |
| 🏛️ ✅ **Reports → ABN** | 🆕 **2026-09-24. Moonu screen, naalu address, ezhu padi.** List *(login popup)* · worksheet *(full page, 17 module left-la, data-driven form)* · sheet *(oru module oru thadava, Copy)* · archive. 🆕 FY 2025 demo — **isolated**, 2026-ku carry aagaadhu |
| 🎤 ✅ **Developer guide** | 🆕 **2026-09-29 — muzhusaa pudhu style.** 10 menu, English, `explain.jsx` · left rail "On this page" + Q&A. Map style (mapPieces) poachu |
| 🔬 **Test** | Scratchpad-la, repo-la illa. 09-24 ABN **12 / 12**. 🆕 09-25 ACEN **36 check** + **headless Chrome screenshots** 9 page |
| ⚠️ **Numbers pass** | Kadaisiyaa 2026-09-11. 🔴 **Innum odaikkala** |
| ✅ **Commit** | 🆕 `7c2801b` (10-07 11:04) — branding doc + 2 logo PNG. **Working tree clean** |
| 🎨 🆕 **Branding delivery** | **2026-10-07, CPM.** [`docs/Easy-Cohort-Logos-and-Branding.docx`](docs/Easy-Cohort-Logos-and-Branding.docx) — 6 page · [`docs/Easy-Cohort-Logo-PNGs/`](docs/Easy-Cohort-Logo-PNGs/) — Full logo 948×564 + Emblem 448×448, navy frame |
| 📄 🆕 **Download PDF** | **2026-10-01, Betty.** ACEN + ABN — list card foot · copy sheet · archive. `src/screens/reports/reportPdf.js` + `DownloadPdfButton.jsx`. Copy sheet rows-la irundhu build aagudhu, screenshot illa. Draft / Sent band |
| 🔢 🆕 **Student number** | **2026-10-01, Betty — 8 digit, block.** Demo ID 291-um 8 digit, duplicate illa |
| 🧪 **BA review** | **2026-09-30 — 23 / 25 done.** `#/qa-review` (account menu). #14, #15 **ippadiye** (Dinesh 10-01). Dev build 7 = dev team |
| 🧪 **QA sheet** | **299 case, ABN illa, ACEN 09-25 illa.** ABN badhil vandha appuram **orey thadavaiyaa** |
| 📤 **Betty-kku** | ✅ ACEN Q15–19 badhil vandhu UI-la (09-25). ✅ **ACEN UI Vercel link anuppiyaachu** — comment-ku wait. ⏳ **ABN: 3 kelvi + 7 Yes/No** — badhil-ku wait |
| ❓ **Ezhu screen scope** | Data Import (6) + Global search (1) — Phase 1-aa? |
| ⏭️ **Adutha** | CPM branding feedback · master logo corrected copy · Betty-ku 8 digit + PDF kaattanum · design review badhil · QA sheet · DESIGN-ROADMAP · numbers pass |

**Ellaa module-um oru glance-la**

| Module | Screens | Nilai |
|---|---|---|
| Auth | #1–3 | ✅ |
| App Shell | #6 | ✅ |
| Dashboard | #7 | ✅ Signed off |
| **Cohorts** | #9–14 | ✅ **Complete** |
| **Students** | #15–18 | ✅ **Complete** |
| **Progression Tracker** | **#8** | ✅ **Complete** — 2026-09-09 |
| ⚙️ **Setup** | #43–50 | ✅ **Complete** — 2026-09-15 |
| 👤 **Users & Access** | #53–56 | ✅ **Complete** — 2026-09-15 |
| 👤 **My Profile** | #57 | ✅ 2026-09-11 |
| 🗑️ ~~**Settings**~~ | ~~#58–62 · #64~~ | 🔴 **RATTHU 2026-09-15** |
| 📈 **Reports — Analytics** | #26–33 → **anju** | ✅ **Complete — 2026-09-16** |
| 🎓 **Reports — ACEN** | #34–38 → **naalu** | ✅ **Complete — 2026-09-21** · review 09-23 · 🆕 **Section 1 + Betty Q15–19 — 09-25** |
| 🏛️ **Reports — ABN** | #39–42 → **moonu** | ✅ **Complete — 2026-09-24** · 🆕 **Betty badhil, 3 report — 09-28** |
| ❓ **Data Import & First-Run** | #66–71 | ⬜ **Scope mudivu vendum** |
| ❓ **Global Search** | — | ⬜ **Scope mudivu vendum** |
| 🆕 **Developer guide** *(product illa)* | `#/dev` | ✅ **Pathu map** — ABN sernthadhu 2026-09-24 |

**To run the app:** `npm run dev` — 5173-la varum, illaati 5174/5175/5176.

**Start-here documents**

| Document | What it is |
|---|---|
| [`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md) | 🗺️ The design progress map. ⚠️ **Kadaisi 2026-09-24 — 40 / 47.** 09-25 ACEN Section 1 (+1 → 41 / 48) **innum serkala** |
| 🆕 [`src/screens/reports/acen/acenGeneral.js`](src/screens/reports/acen/acenGeneral.js) | 🎓 **ACEN Section 1 — 17 item definition**, 4 card. ACEN kelvi maarinaa **inga mattum**. `assumed: true` = namma option list |
| 🆕 [`src/screens/cohorts/survey.js`](src/screens/cohorts/survey.js) | ✉️ **Six-month survey** — due date, email list, ACEN report year. Cohort card + Survey timeline page rendum idha padikkudhu |
| 🆕 [`src/screens/guides/SurveyTimelinePage.jsx`](src/screens/guides/SurveyTimelinePage.jsx) → **`#/guides/survey-timeline`** | 📖 **Intake → ACEN full flow**, Betty + dev team-ku. Explanation mattum |
| [`docs/06-Dinesh-Explantion/Reports/acengenerelinfo.md`](docs/06-Dinesh-Explantion/Reports/acengenerelinfo.md) | 📬 **Betty-oda Section 1 list** (09-25) — 17 item, 3 answer |
| 🆕 [`docs/06-Dinesh-Explantion/Reports/abn.md`](docs/06-Dinesh-Explantion/Reports/abn.md) | 🏛️ **ABN MUZHUSUM, SULABAMAA — mudhalla idhu.** Pathu pagudhi, ~10 nimisham. Portal epdi · 17 pagudhi naalu koottam · carry-forward · moonu trap · §8 Betty kelvi yen 3 + 7 · 🎤 team script · self-test |
| 🆕 [`src/screens/dev/ReportsAbnGuide.jsx`](src/screens/dev/ReportsAbnGuide.jsx) → **`#/dev/reports-abn`** | 🏛️ **ABN-a dev team-kku.** Anju map *(yaaru · answer enga irundhu · adutha October · route · **module epdi build**)* + watch + waiting + 🎤 script |
| 🆕 [`src/screens/reports/abn/abnModules.js`](src/screens/reports/abn/abnModules.js) | 🔑 **17 module definition, portal order.** ABN kelvi maarinaa **inga mattum** maathanum. `assumed: true` = guess panna option list |
| 🆕 [`src/screens/reports/abn/abnStore.js`](src/screens/reports/abn/abnStore.js) | 🔑 **Carry-forward, confirm, login, isolated demo** — ellaa rule-um inga comment-oda |
| 🆕 [`src/screens/reports/abn/abnSeed.js`](src/screens/reports/abn/abnSeed.js) · [`abnDemoHistory.js`](src/screens/reports/abn/abnDemoHistory.js) | ⚠️ **Demo — delete panra file.** FY 2025 sent card *(isolated)* · FY 2026 graduation-ku 3 mock cohort |
| 🆕 [`docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md`](docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md) | 📤 **3 kelvi + 7 Yes/No** — Betty-kku thani message, 2026-09-24 |
| 🆕 [`src/screens/dev/ReportsAcenGuide.jsx`](src/screens/dev/ReportsAcenGuide.jsx) → **`#/dev/reports-acen`** | 🎓 **ACEN-a team-kku sollra page.** Naalu map *(yaaru · ovvoru number enga irundhu · target yaaru vaikkiraanga · Betty-oda vazhi)* + **moonu thappu** + 🎤 **rendu nimisha script**. Paragraph illa, **bullet mattum** |
| 🆕 [`src/screens/dev/mapPieces.jsx`](src/screens/dev/mapPieces.jsx) | 🎨 **ACEN-ku mattum pudhu vocabulary.** Yen wireframe illa, and **enna rule-la** ezhudhapattadhu — mela-ye vivaramaa |
| 🆕 [`src/screens/reports/acen/acenDemoHistory.js`](src/screens/reports/acen/acenDemoHistory.js) | ⚠️ **Demo fixture — delete panra file.** 2025 PN-ku completion + graduate row. Yen `cohorts/demoData`-la illa nu karanam inga |
| [`docs/06-Dinesh-Explantion/Reports/acenfull.md`](docs/06-Dinesh-Explantion/Reports/acenfull.md) | 🆕 🎓 **ACEN MUZHUSUM, SULABAMAA — mudhalla idhu.** Padhinoru pagudhi, ~15 nimisham. Naalu peru · moonu kelvi · ELA · padhinaalu number enga irundhu · moonu kaalam · naalu screen · anju mudivu · naan senja rendu thappu. 🎤 **Pagudhi 10 = team-kku sollra rendu nimisha script** · ✅ **Pagudhi 11 = pathu kelvi self-test**. Ellaa number-um app-la irundhu nejamaa run panni eduthadhu |
| [`docs/06-Dinesh-Explantion/Reports/acen.md`](docs/06-Dinesh-Explantion/Reports/acen.md) | 🎓 **ACEN — vivaramaana vilakkam.** `acenfull.md` padicha appuram idhu. Betty-oda padhimoonu badhil enna maathichu nu table-um inga |
| [`docs/08-QA/Easy-Cohort-Test-Cases.xlsx`](docs/08-QA/Easy-Cohort-Test-Cases.xlsx) | 🆕 🧪 **QA test case sheet — 299 case.** `Read Me` sheet-la **prototype limit aaru** irukku. QA-kku kudukkura munnadi adha padikka sollanum |
| [`docs/05-pages-explanation/Reports/acen.md`](docs/05-pages-explanation/Reports/acen.md) | 🎓 **ACEN purpose doc** — moonu screen, anju mudivu, and yen. Design-ku munnadi ezhudhinadhu |
| [`docs/05-pages-explanation/Reports/REPORTS.md`](docs/05-pages-explanation/Reports/REPORTS.md) | 🆕 📊 **REPORTS — idhu enna, yen, moonu submenu yen.** Design-ku munnadi ezhudhinadhu |
| [`docs/05-pages-explanation/Reports/ANALYTICS-PAGES.md`](docs/05-pages-explanation/Reports/ANALYTICS-PAGES.md) | 🆕 📈 **Analytics anju page** — enna kattinom, **enna katta mudiyaadhu, yen** |
| [`src/screens/reports/ReportWorkspace.jsx`](src/screens/reports/ReportWorkspace.jsx) | 🆕 🔑 **Naalu report-um pangidum shell.** Filter · Generate · archive · delete |
| [`src/config/acen.js`](src/config/acen.js) | 🆕 ⚙️ **Faculty-oda ELA moonu**, programme type vaariyaa — 50 · 80 · **85 (ADN) / 20 (PN)**. And **yen PN 20** nu antha kaaranam-um inga-ye |
| [`src/screens/reports/reportStore.js`](src/screens/reports/reportStore.js) | 🆕 🔑 **Indha product-la stored data sari-yaana ore edam** — and yen |
| [`src/screens/reports/reportFilters.js`](src/screens/reports/reportFilters.js) | 🆕 Naalu report-ukkum **oru filter vocabulary**. Date range yen illa |
| [`docs/02-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/02-planning/PHASE-1-UNDERSTANDING-TA.md) | 🇮🇳 Phase 1 முழு புரிதல் (தமிழ்) |
| [`docs/02-planning/02-design-system/DESIGN-SYSTEM.md`](docs/02-planning/02-design-system/DESIGN-SYSTEM.md) | 🎨 Stage 0 — the tokens every screen is built from |
| [`src/index.css`](src/index.css) | The design system implementation — the single source of truth |
| [`docs/01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md`](docs/01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | ⭐ The full project understanding (v2) |
| [`docs/04-client-questions/CLIENT-ANSWERS.md`](docs/04-client-questions/CLIENT-ANSWERS.md) | ⭐ **Source of truth** — every answer Betty has given, verbatim |
| [`docs/03-client-docs/ACEN Annual Report Information/UNDERSTANDING.md`](docs/03-client-docs/ACEN%20Annual%20Report%20Information/UNDERSTANDING.md) | 🎓 **ACEN muzhusum** — moonu outcome, moonu vera kaalam |
| [`docs/03-client-docs/Alabama Board of Nursing/UNDERSTANDING.md`](docs/03-client-docs/Alabama%20Board%20of%20Nursing/UNDERSTANDING.md) | 🏛️ **ABN muzhusum** — portal, 17 module, 30 naal. Client doc-oda muzhu purithal *(English)* |
| [`docs/05-pages-explanation/Progression-Tracker/PROGRESSION-TRACKER.md`](docs/05-pages-explanation/Progression-Tracker/PROGRESSION-TRACKER.md) | 🔥 #8 — idhu enna + build log |
| [`src/screens/cohorts/licensure.js`](src/screens/cohorts/licensure.js) | 🆕 **NCLEX figures**, and yen rate `confirmed`-aala vagukkudhu |
| [`src/screens/cohorts/termBoundary.js`](src/screens/cohorts/termBoundary.js) | 🔑 The term-close arithmetic — Q18 |
| [`src/screens/tracker/trackerData.js`](src/screens/tracker/trackerData.js) | 🆕 `semesterAt()` — **run position → college-oda semester number**. Naalu screen padikkudhu |
| [`docs/05-pages-explanation/Students/STUDENTS.md`](docs/05-pages-explanation/Students/STUDENTS.md) | 👤 Students module (#15–18) |
| [`docs/07-Dinesh-Teaching/`](docs/07-Dinesh-Teaching/) | 🎤 **CLIENT CALL — anju reading script** (~19 min) + 19 kelvi–badhil |
| [`docs/06-Dinesh-Explantion/`](docs/06-Dinesh-Explantion/) | 🎓 **Teaching version.** Cohorts (3) · Students (3) · 🆕 **Setup (3)** — programslist · programdetail · coursecatalogue |
| [`src/screens/dev/`](src/screens/dev/) | 🆕 **DEVELOPER GUIDE** — `#/dev`, **pathu map**. Ettu menu `pieces.jsx` vocabulary-la; **ACEN-um ABN-um** `mapPieces.jsx`-la, vera style |
| [`src/screens/setup/programmes.js`](src/screens/setup/programmes.js) | `exitPoint()` — **set, sequence illa** |
| [`src/config/navigation.js`](src/config/navigation.js) | 🔴 Setup-ku yen naalu child — muzhu vaadham inga |
| [`docs/Clinet-Review/designreview.md`](docs/Clinet-Review/designreview.md) | 📤 **BETTY-ODA PATHTHU FEEDBACK + namma badhil.** Section 4 **anuppala** |

---

# 📅 2026-10-07 (Day 25) — 🎨 **Delivery day: Logos & Branding doc + 2 logo PNG, CPM-ku**

> CPM ketta Phase 1 delivery item: **"Logos & Branding – Final Easy Cohort logos
> and branding assets."** Word doc + rendu logo PNG mudinjadhu. Naduvula logo-la
> spelling thappu kandupidichom, Dinesh pudhu correct logo pottaar.
>
> ✅ Commit: `d4f7edf` (09:47) + `7c2801b` (11:04). **Working tree clean.**

---

## PAGUDHI 1 — 📄 **Word doc** — [`docs/Easy-Cohort-Logos-and-Branding.docx`](docs/Easy-Cohort-Logos-and-Branding.docx)

**6 page, US Letter, Arial** *(CPM machine-la DM Sans illaama irukkalaam, adhanaala)*. Word-la open panni PDF export panni ellaa page-um check pannom.

| Page | Enna |
|---|---|
| 1 | Cover — logo navy panel-la, title, date, Dinesh |
| 2 | **Brand at a Glance** table + **Logos** 2.1 Full logo |
| 3 | 2.2 Emblem · 2.3 Master artwork · 2.4 Usage rules |
| 4 | **Colours** — Azure ramp · Slate neutrals · Success / Warning / Danger, swatch-oda |
| 5 | **Fonts** — DM Sans + DM Mono, weights, fallback, text size table |
| 6 | **Asset list** + **Open items** |

- Ellaa value-um **code-la irundhu** — `src/index.css` · `index.html` · `Wordmark.jsx`. Kaila irundhu onnum illa
- Logo letters **white** → doc-la logo ellaam **navy `#0E2656` panel** kulla
- Doc build script **scratchpad-la**, repo-la illa. Maathanum-na Word-laye edit pannunga

---

## PAGUDHI 2 — 🔤 **Logo spelling thappu → pudhu logo**

- Pazhaya `cohort-logo.png` (600×316) tagline: **"Track Today , Empower Tommorrow"** ❌
- Dinesh pudhu logo pottaar: **628×364, "Tomorrow"** ✅ → doc-la cover + 2.1 rendum maathiyaachu
- ⚠️ **Comma-ku munnaadi space** innum irukku ("Today **,** Empower") — chinna vishayam, doc-la podala. Designer kitta sollalaam
- ⚠️ **Master `public/Cohortlogo.png` (7096×3548) innum pazhasu** — "Tommorrow". App use pannala. Doc 2.3 + 5.1-la note irukku

---

## PAGUDHI 3 — 🖼️ **2 logo PNG** — [`docs/Easy-Cohort-Logo-PNGs/`](docs/Easy-Cohort-Logo-PNGs/)

| File | Size |
|---|---|
| `Easy-Cohort-Full-Logo.png` | 948 × 564 — full logo, tagline-oda |
| `Easy-Cohort-Emblem.png` | 448 × 448 — C mark, square |

- Navy frame, logo **centre, original size** — enlarge pannala, blur aagaadhu
- Print / periya size venum-na periya logo file thevai

---

## 🔑 Innaikku kathukittadhu

**Logo image-kulla irukkura text-um proof-read pannanum.** Code-la tagline sari-yaa irundhuchu (`Wordmark.jsx` alt text), aana image-la thappu. Doc-la logo-va periya size-la pottappo thaan kannula pattadhu.

**Doc-la open items-a maraikka vendaam.** Light-background logo illa, vector (SVG) illa, pazhaya `public/favicon.svg` *(use aagala)* — moonum doc 5.1-la Phase 2 item-aa.

---

## ⏭️ Naalai *(2026-10-08)*

```
0  📤 CPM feedback — branding doc + 2 PNG
1  🎨 Master logo corrected copy · comma space (designer)
2  📤 Betty — 8 digit + PDF Vercel-la · design review badhil (Q2, Q7) · Repeats vs non-progression
3  🧪 QA sheet — 09-25 → 10-01 maatram
4  🗺️ DESIGN-ROADMAP · ⚠️ Numbers pass · ❓ Data Import / Global search scope
```

---

# 📅 2026-10-01 (Day 24) — 📄 **Betty: 8 digit + Download PDF · census +1 · vaarthai update**

> Kaalaila nethu-oda meedhi velai — census fix, dev guide + Final-Explanation
> vaarthai. Madhiyam Betty **rendu pudhu requirement** anuppinaanga: student
> number **8 digit**, ACEN / ABN-la **Download PDF** *(copy page-laiyum)*.
> Rendum mudinjadhu, build pass, screenshot + PDF padichu check pannom.
>
> ⚠️ **Commit aagala.** Kadaisi commit innum `126816b`.

---

## PAGUDHI 1 — ⏸️ **Dinesh mudivu**

- BA **#14 / #15** (Inactive? Withdrawn?) — *"venam, ipdiye irukkattum"*
- BA **dev build 7** — *"developer avanga own code pannuvaanga"* → namma list-la illa

---

## PAGUDHI 2 — 🔧 **Census +1 + Original intake pool** *(nethu-oda open item)*

**Enna thappu:** Students › Add student-la cohort-oda save pannaa, student roster-la **"Original intake"**-aa varuvaanga. Aana **census maaraadhu**. Cohorts › Add students › Original intake-la adhe velai senjaa census **+1**. Orey velai-ku rendu result.

**Mudivu (option A, en recommendation):** census-um **+1**. Client Q8 — go-live-la pazhaiya student-a semester 3 cohort-la load pannuvaanga, avanga nejamaave original member.
- Panel: *"Added to the roster at semester 3 as original intake, so census goes from 34 to 35."*
- Census date mudinjirundhaa ⚠ warning varum, block pannaadhu *(Add students page-oda adhe rule)*
- Confirm popup: *"… Census 34 → 35."*
- Test: 1226 ADN → students 31 → 32 · census 34 → 35 · roster 31 → 32 ✅

**Pool fix:** cohort illaama create panna student ippo **Original intake list-la varuvaanga** *(munnaadi fixed 8 per mattum)*. Admitted term column **"—"**.

**Profile vaarthai:** "Not placed" → **"Not assigned"** · *"not yet assigned to a cohort"* · Overview *"Not yet assigned to a cohort"* · history status *"Not yet assigned"*.

---

## PAGUDHI 3 — 📘 **Dev guide + Final-Explanation vaarthai** *(rendu agent, parallel)*

- **Dev guide 10 file** — catalog · With exceptions · Total · Create course / program · Enrollment · First / Last name · "—" cell · census +1 · Reports line poachu · "4 total"
- **Final-Explanation 7 file** — addstudent · studentlist · coursecatalogue · cohortlist · cohortdetail · cohortstudent · Dashboard
- ⚠️ Agent mudivu: 15-course table-la "Wk" → **"Tot"** *(app vaarthai illa)*

---

## PAGUDHI 4 — 🔢 **Student number 6 → 8 digit** *(Betty)*

- Munnaadi **info box mattum, save aagum**. Ippo **nejamaana validation**: 8 digit illaati red error *"Must be 8 digits, numbers only."*, **Save velai seyyaadhu**
- Error eppo: field-a vittu pona appuram, illa letter / 9-vadhu digit pottaa udane
- Hint: *"Must be 8 digits and unique to each student."*
- **Demo ID ellaam 8 digit** — munnaadi **"20"**: `264007` → `20264007` *(4-digit year + 4)*. 291 student, duplicate illa ✅

---

## PAGUDHI 5 — 📄 **Download PDF — ACEN + ABN** *(Betty)*

| Enga | Button |
|---|---|
| ACEN list · ABN list | Ovvoru **year card keezhe, right side** — rendum **orey style** *(Dinesh: ABN row icon venam)* |
| ACEN copy sheet · archive | Title right side. Subtext **`max-w-3xl`**, rendu line |
| ABN copy sheet · archive | "Back to the worksheet" pakkathula |

- **Copy sheet rows-la irundhu build aagudhu**, screenshot illa → screen-um PDF-um orey maadhiri
- Mela band: **Draft** *(manja, "N items still blank")* · **Sent** *(blue, date + yaaru)* · sent-aana live sheet = *"Today's figures…"*
- **ABN list button = year-oda 3 report orey file-la**, ovvonnum pudhu page, thani band. FY 2025 = 23 page · FY 2026 = 20 page
- ABN copy sheet button = **17 module-um**, screen-la oru module thaan irundhaalum
- `jspdf` + `jspdf-autotable` — **click pannaa mattum load aagum**
- File: `ACEN-Annual-Report-2026-draft.pdf` · `ABN-Annual-Reports-FY2025-sent.pdf`
- Copy button **apdiye**. PDF = record, print, vera aal-ku kudukka

---

## 🔑 Innaikku kathukittadhu

**jsPDF Helvetica-la oru Latin-1 illaadha character (— ’ →) vandhaa, andha muzhu line-um garbage aagum.** Test panni thaan theriyum. `safe()` ellaa text-aiyum maathudhu, adhunaala PDF-la "—" ippo "-".

**Validation-a maathanumna data-vum maathanum.** Rule 8 digit, demo 6 digit-aave irundhaa ella pazhaiya student-um thappu number maadhiri theriyum.

**Orey velai-ku rendu vazhi irundhaa, rendum orey result kudukkanum.** Census +1 — label "Original intake" sonna adhe number-um nagaranum.

---

## ⏭️ Naalai *(2026-10-02)*

```
0  ✅ Commit — innaikku ellaam
1  📤 Betty — 8 digit + PDF Vercel-la · design review badhil (Q2, Q7) · Repeats vs non-progression
2  🧪 QA sheet — 09-25 → 10-01 maatram
3  🗺️ DESIGN-ROADMAP · ⚠️ Numbers pass · ❓ Data Import / Global search scope
```

---

# 📅 2026-09-30 (Day 23) — 🧪 **BA review: 23 / 25 done · QA Bugs Review page · Course + Add student nejamaa add aagudhu**

> Kaalaila 9 mani **QA bug review call**-ku `#/qa-review` page katti, appuram
> BA point ellaam app-la maathinom. Naduvula PM / dev team kelvi — course popup,
> Add student enga poagum — rendukkum answer sonnom, **prototype-laye nejamaa
> add aagura maadhiri** pannom, team-ku kannala paaththaa thaan puriyum nu.
>
> Dinesh 6 commit: `2458ab3` (08:44) → `126816b` (16:08). **Working tree clean.**

---

## PAGUDHI 1 — 🧪 **QA Bugs Review page — `#/qa-review`**

- Account menu-la **Developer guide keezhe "QA Bugs Review"**. `bare` page, left rail 5 screen
- `src/screens/qa/QaReviewPage.jsx` — BA review **32 point** (Jessica 09-29 + 🆕 23:59 **Setup › Programs**)
- Ovvoru card: number · type chip (**Our design 20 · Dev build 7 · Decision 5**) · **Now / Change to** · 🆕 **Path** (right side, 25 card-ku — `Menu › Page › Card › Element`, code-la grep panni confirm pannadhu)
- 🆕 **✓ Done / Pending** chip — **23 done**, pending **#14, #15**. Dev build-ku chip illa
- Filter chips (All / Our design…) — Dinesh *"venam"* → eduthaachu
- ⚠️ Mudhalla "30 point" nu sonnen, nejamaa **32**. Page-la 32

---

## PAGUDHI 2 — ✅ **BA review — enna maarichu** *(23, app-la check panni pass)*

| Screen | Maatram |
|---|---|
| Course catalog | **Course catalog** (US English, "catalogue" ellaa edamum) · **Enrollment** (report + ACEN card) · pudhu description · *"8 academic courses · 15 total courses"* · Used in chip **hover** ("ADN · Semester 1", "… · Bridge / Prerequisite") · **Weekly → Total** (catalog, program semester table, course form) · 🆕 **Create course** (popup: Create a course / Create course / created / Create another) |
| Cohorts | *"2 cohorts graduate in December"* (Dashboard card-um) · completion note — **"client's own rule" poachu** (list note + hover + Overview card) |
| Students | **"With exceptions"** app muzhusum (8 edam) · header summary line **poachu** |
| Add student | **First / Last name** · 🆕 **First name required** · right panel **"Student status · Not yet assigned to a cohort"** ("New student" placeholder name illaati varaadhu) · student number / contact / placement / dropdown / bottom text BA-padi |
| Setup › Programs | pudhu description · **"4 ever" → "4 total"** · header **"Semesters · courses per semester"** · 🆕 **Create program** (button + popup title) |

⏸️ **Pending:** #14 Not studying → **Inactive**? · #15 Withdrew → **Withdrawn** (Betty). #14 vandhaa **Add student confirm popup**-la "Not studying"-um maathanum.

🔴 **Dev build 7** (#7 #9 #10 #13 #17 #27 #30) — namma prototype-la illa, dev team-ku.

---

## PAGUDHI 3 — ❓ **PM / dev team kelvi — badhil + build**

**Q1: Course popup-la Nursing-aa Academic-aa epdi theriyum? 75% / 70% auto-vaa?**
→ **Course number prefix** thaan. `NUR …` = Nursing · 75% · fail = semester repeat. Matha ellaam = Academic · 70%. Dropdown illa, vendumendre.
- 🆕 Popup-la **Create course → table-la row varum**, andha tab **thaane open aagum**. `COURSES`-la session-ku mattum (refresh = 15-ku thirumba)
- 🆕 "Not a standard course number" info box **poachu** · confirm-la *"It will be added to the **Nursing / Academic** tab"*
- ⚠️ Dev build: `nursing` = `code.startsWith("NUR")`-la calculate, thani field illa

**Q2: Placement illaama Add student → enga? Cohort column "Admitted Fall 2026" sari-yaa?**
→ **Tab 4 Not studying · Awaiting placement.** Cohort cell 🔴 **thappu** — Add student form-la admitted term field **illa**, demo data-la mattum → ippo **"—"** (Option A)

**Q3: Placement-oda save → enga?**
→ **Active tab** + **cohort Roster tab**, cohort ippo irukkura semester-la. Header "Active students" +1, **census maaraadhu**.
- 🆕 **Nejamaa add aagudhu** (`addStudent` in `students/demoData.js`, `addToRoster` in `cohorts/demoData.js`). List andha tab-la open aagum (`?tab=`)
- Test-la **roster double count** (44) kandupudichu sari pannom → 43 ✅
- ⚠️ Dashboard 198 fixed demo number — maaraadhu
- 🟡 **Open:** mid-semester join student **"Original intake"**-aa varudhu, banner "original member"-la count. Census-la illa → completion-la varanumaa? *(09-29 open item adhe)*

---

## PAGUDHI 4 — 🔧 **Matha maatram**

| Enga | Enna |
|---|---|
| Reports › ACEN list | *"ACEN's form is open October 12 – 23 · due by 11:59 pm ET"* **poachu** (config-la irukku) |
| Reports › ABN list | *"October 1, 20XX – September 30, 20XX"* + *"Due in April 2027 · ABN gives two weeks…"* **poachu** (FY 2026 + FY 2025) |
| Sidebar (open) | Logo **176 → 128px**, padding kammi, **left align `ml-9`** (ml-4 → 2 → 5 → 7 → 9 try pannom) |

---

## 🔑 Innaikku kathukittadhu

**Kaattura ovvoru text-kkum input enga nu mudhalla paaru.** "Admitted Fall 2026" demo-la azhagaa irundhudhu, aana Add student form-la adha type panna edame illa — dev team kandupudichaanga, naan illa. Memory rule (*audit data source upfront*) — innaikku thirumba adhe paadam.

**Team-ku puriyanumna, prototype nejamaa velai seyyanum.** "Save aagaadhu, prototype" nu sonnaa kelvi nikkaadhu. Course + student add aagi correct tab-la vandha udane kelvi mudinjadhu.

**Test pannaa thaan bug theriyum.** Roster 44 — kannaala paatha podhu theriyala, script count pannumbodhu vandhudhu.

---

## ⏭️ Naalai *(2026-10-01)*

```
0  ⏸️ #14 Inactive? · #15 Withdrawn? — mudivu vandhaa code + Add student confirm popup
1  📘 Dev guide + Final-Explanation — pudhu vaarthai ellaam
2  📤 Dev team — BA dev build 7 point
3  🟡 Mid-semester join — Original intake-aa, completion-la varanumaa?
4  📤 Betty — design review badhil + Vercel link · 🧪 QA sheet
```

---

# 📅 2026-09-29 (Day 22) — 📘 **Final-Explanation + Developer guide muzhusaa pudhu style · 🧪 BA review plan**

> Kaalaila Cohorts explanation-la aarambichu, maalaila **Developer guide
> 10 menu-um English-la pudhu style**-la mudinjadhu. Naalai (09-30) client
> share + dev team call — Dinesh-oda payam: *"dev team kelvi kettaa naan
> Final-Explanation vechu solla mudiyaadhu"* → adhukku thaan dev guide rewrite.
>
> Dinesh 3 commit: `12bfe6c` (13:29) · `c55d496` (15:45) · `bd2c91a` (22:24).
> Raathiri BA review vandhudhu → naalaikku plan ready (Pagudhi 7).

---

## PAGUDHI 1 — 📘 **Final-Explanation — 15 file**

| Folder | File | Enna |
|---|---|---|
| Cohorts | `cohortlist.md` | 2 tab, filters, 1226 code, ADN/PN, tracks · doubts: track, 0525, RN/LPN, progression vs completion, Bridge |
| | `cohortdetail.md` | In progress + Graduated view, 3 tab · doubts: census, 29 + 2 = 31, reinstated endha batch |
| | `reinstatedflow.md` | Normal batch Sem 1–5 + **Georgia** journey · on-time-la yen 1226-ku count aagaadhu · Sem 1 fail = new applicant |
| | `advancecohort.md` | Pass flow (0827 Embedded) + fail flow (0527 ADN), 4 group, 33/36 = 92% |
| | `createcohort.md` | 0828 kanakku (innaikku Betty create panra kadha), dates rule, census, length warning |
| | `cohortstudent.md` | Original vs Reinstated, 16 → 18, Georgia Sem 4 |
| | `graduatecohort.md` | 4 group, 26/34 = 76%, Talia switch → 79% |
| Students | `studentlist.md` | 4 tab + **ellaa status oru list** (class-la vs poyittaanga) |
| | `studentview.md` | 3 card, Overview / Timeline / Grades |
| | `recordchange.md` | 12 action, **"8 of 12"** enna, student vaariyaa |
| | `addstudent.md` | 4 card, number check, placement |
| Setup | `coursecatalogue.md` | Nursing vs Academic, credits pattern, Used in, TR / TR pre / TR bridge, Embedded yen |

---

## PAGUDHI 2 — 🎤 **Developer guide — 10 menu pudhu style**

**Yen:** pazhaya guide *"romba confusing"* + pazhaya number (158 active, 6 cohorts).
Dinesh: *"Final-Explanation maadhiri English-la, easy, step, space, Q&A — QA
findings / prototype unwanted venam."*

| Menu | Amaippu |
|---|---|
| Dashboard | 9 section |
| Progression Tracker | 13 section (In progress + Graduated / NCLEX) |
| Cohorts | 🆕 **grouped** — 0 Basics · 1 List · 2 View · 3 Create · 4 Add students · 5 Advance · 6 Graduate · 7 Reinstated · 8 Words |
| Students | grouped — 0 Basics (status) · 1 List · 2 Profile · 3 Record a change · 4 Add student |
| Setup › Programs | grouped — Basics · List · Program page · **Edit a semester (impact check)** · New/Edit · Where used |
| Setup › Course catalogue · Sites · Users & Access | flat |
| Reports › ACEN | grouped, 29 section — Section 1, 2025 archive table ellaam |
| Reports › ABN | grouped, 32 section — 3 report, 17 module, clock hours, module 17 |

- 🆕 **`src/screens/dev/explain.jsx`** — pudhu vocabulary: `OneLine · Chapter · Section · Steps · Table · Calc · Key · Words · QA · Guide`
- Layout: **left 3 col "On this page"** (sticky, scroll-spy highlight, grouped-na open aana group mattum) · **right 9 col** full-width cards
- Ovvoru number-um **app-la run panni / screen open panni** eduthadhu (Programs-la nejamaa semester edit panni impact check paathom)
- Analytics — Dinesh: *"no need"*
- `mapPieces.jsx`, `pieces.jsx` innum irukku — ippo use illa, later delete pannalaam

---

## PAGUDHI 3 — 🔧 **Code fix — innaikku**

| Enga | Enna |
|---|---|
| Advance | "Joining" card **badge illaama** thirumba (peru + checkbox + entering Sem) · button **"Advance 32"** (munnadi 33) · "Withdrew · Withdrew" duplicate text poachu |
| Add students | Testing column poachu · entry default = **left Sem X** · reinstated list **adhe program mattum** |
| Roster tab · Dashboard | "Planned reinstatements" list + "3 planned reinstatements" row poachu |
| Cohort header | Progression note **last closed semester** (1226: "semester 4") |
| Cohort list | note "for the last semester that closed" |
| Graduate | 🔴 **completion = on-time original mattum** (Late toggle ippo % maathum) · duplicate sub-text poachu |
| Students list | Mobility semester **"Bridge"** (munnadi "1") |
| Student timeline | Mobility "Advanced to semester **4**", "The bridge" |
| Program form | Length **1–5 mattum** type panna mudiyum |
| Sidebar | Pudhu logo **176px, center** |

---

## PAGUDHI 4 — 🔑 **Innaikku kathukittadhu**

**Oru badge-ku source illaati, adhu mudhal pass-laye sollanum.** Joining
"Eligibility pending" badge demo-nu rendu turn appuram sonnen — Dinesh:
*"ipdi last min la solatha"*. Ippo ovvoru badge / group-kkum *"Betty idha enga
podraanga?"* mudhalla trace.

**Dev team-ku sollura page ≠ Dinesh kathukkura page.** Final-Explanation
Dinesh kathukka; Developer guide Dinesh **sollikudukka** — adhe content,
English, kelvi-badhil vadivula.

---

## PAGUDHI 5 — ❓ **Betty-kitta kekkanum (pending)**

| Kelvi | Yen |
|---|---|
| Nursing fail = adhe batch-la **Repeats**-aa, illa veliya poyi adutha batch-la **reinstate**-aa? | Handbook: "failure of one or more courses… non-progression". App default Repeats |
| Academic fail = advance-aa? | Handbook-padi idhuvum non-progression |
| Mobility chip "TR" → "MOB"? | Dinesh mudivu |

**Dev team-ku open item** *(guide-la podala, Dinesh vaayaala sollanum)*:
Cancel withdrawal action illa · Effective term box-la year theriyala ·
Record a change "Graduate student" fail/Incomplete student-kkum allow ·
Add student form-la cohort choose pannaa current semester-la join (Add
students rule-oda vera) · direct URL guard (graduated cohort `/advance`) ·
Mobility Prerequisites / Bridge fixed, UI-la edit illa · logo PNG "Tommarrow" spelling.

---

## PAGUDHI 6 — ✅ **Commit** — `bd2c91a` (22:24) idhellaam serthu *(Dinesh)*. Pending: status.md + BA files

```
src/screens/dev/explain.jsx                 🆕
src/screens/dev/DashboardGuide.jsx          TrackerGuide.jsx   CohortsGuide.jsx
src/screens/dev/StudentsGuide.jsx           SetupProgramsGuide.jsx
src/screens/dev/SetupCatalogueGuide.jsx     SetupSitesGuide.jsx  SetupUsersGuide.jsx
src/screens/dev/ReportsAcenGuide.jsx        ReportsAbnGuide.jsx  topics.js
src/screens/students/timeline.js
docs/Final-Explanation/Students/  (studentview, recordchange, addstudent, studentlist)
docs/Final-Explanation/Setup/coursecatalogue.md
status.md
```

---

## PAGUDHI 7 — 🧪 **BA review — raathiri (22:03 → 22:33)**

Jessica Mobley (BA) text-aa anuppina review → Dinesh [`docs/bachnages.md`](docs/bachnages.md)-la save.
Analysis + plan → 🆕 [`docs/ba-changes-plan.md`](docs/ba-changes-plan.md).

🔑 **BA paatha build = namma design-oda pazhaya copy + vera data** (17 courses,
173 active, "Programme"). Adhanaala **wording point ellaam namma-kkum apply**,
data bug mattum dev build.

| Vagai | Count | Enna |
|---|---|---|
| 🔴 Dev build bug | 4 | Graduation summary duplicate · "Aggregate ADN" line · **"0 graduated of 0"** · Programme |
| 🟢 Namma maathanum | 16 | **Course catalog** (US English) · catalog description / count / Used in tooltip / Weekly → Total · "2 cohorts graduate…" · 🔴 **"client's own rule" text eduthu** · **"With exceptions"** · Students header · Add student: **First / Last name**, right panel, helper texts, "Not yet assigned to a cohort" |
| 🟡 Dinesh mudivu | 4 | New course → Create / Add? · Not studying → **Inactive**? · Withdrew → Withdrawn (Betty confirm) · First name required? |

---

## ⏭️ Naalai *(2026-09-30)*

```
0  🆕 BA review — docs/ba-changes-plan.md: C-la 4 mudivu → B + C code → screenshot check
   → Final-Explanation + dev guide-la adhe vaarthai → A list dev team-ku
1  🎤 Dev team call — #/dev
2  📤 Betty — design review badhil + Vercel link
3  🧪 QA sheet update
```

---

# 📅 2026-09-28 (Day 21) — 🏁 **Phase 1 MUDINJADHU. ABN badhil + Betty design review — ellaam UI-la.**

> Rendu vishayam orey naal-la vandhudhu: **ABN 10 kelvi-la 9 badhil**
> (`ABN-QUESTIONS-FOR-BETTY.md`) + **Betty-oda design review, 7 point**
> (`docs/04-client-questions/Reviewfeedback.md`). **12 commit**, 09:17 → 17:23,
> kadaisi `0e68118`. 112 file · +2694 / −1727. **Working tree clean.**
>
> 🔑 Dinesh: **Phase 1 velai ellaam innaikku mudinjadhu.**

---

## PAGUDHI 1 — 🏛️ **ABN — Betty badhil → UI** *(`7ec474b`, `0b74111`, `0e68118`)*

| # | Betty | UI-la |
|---|---|---|
| 1 | Course descriptions poana varusham-aave irukkum | Module 10 warning soft. Description illaati **"Kept on ABN's form from last year"** |
| 2 | 🔴 **3 report** — ADN (1plus1, Embedded PN ulla) · PN Martin · PN Bibb | FY card-kulla **3 row**, ovvoru report-kkum thani worksheet / sheet / archive. Address-la `:report` — `#/reports/abn/2026/pn-bibb/...`. `config/abn.js` → `ABN_REPORTS`. Module 4 ADN-la mattum |
| 3 | ⚪ Badhil illa | Namma method apdiye *(on-time ÷ census)* |
| 5 | 🔴 **April-la due, 2 vaaram** · period Oct–Sep | "October + 30 naal" → **"Due in April 2027 · two weeks"**. Date illa |
| 9 | 🟡 Mostly **graduation-day survey** (~5% six-month reply) | Module 14 label + band maarichu. ACEN survey card **touch pannala** |
| 4, 6, 7, 8, 10 | Yes | — |

**Adhukku mela:**
- 🗑️ **ABN login dialog eduthaachu** (`AbnLoginDialog.jsx` delete, store-la login illa) — Dinesh: *"Betty kekkala, avanga kitta already login irukku"*
- 🔢 **Module number report-ukku ettha maadhiri** — PN report-la module 4 illa, adhanaala **1–16** (`modulesFor`, `moduleNumber` in `abnModules.js`). "Module n of N" card-la
- ⏱️ **Total clock hours** — ABN form total kekkudhu, weekly illa → `totalHours()` *(× 15 week)* `students/courses.js`-la. Sheet + Setup curriculum rendu-lum
- PN placement reason: *"most PN graduates continue into the ADN program"*
- 🔑 **Number check:** ADN 164 + PN Martin 18 + PN Bibb 16 = **198** = `#7` active students. Orey student rendu report-la varaadhu

---

## PAGUDHI 2 — 📝 **Betty design review — 7 point**

| Q | Betty kettadhu | Enna panninom | Commit |
|---|---|---|---|
| **1** | RN → **ADN**. Cohort labels list kuduthaanga *(8 cohort)* | 🔴 **Rendu program: ADN + PN.** Embedded = **ADN track** *(PN illa)*, Transition = **Mobility/Transition** track. Demo cohorts Betty list-padi. "programme" → "program" muzhusum. Dev guides-lum RN → ADN | `7ec474b` `7982395` `50b0e9e` `cdf9fdc` `ec7891d` |
| **1b** | NUR 209 exempt students → "E"? | ✅ **"E"** — NUR 209 cell-la mattum, grade illa. Transition record ippo **3 block**: Bridge (NUR 209) → Sem 4 → Sem 5. Grades tab + Tracker. ⚠️ Yaar exempt nu **demo** (`NUR209_EXEMPT`) | `0529713` |
| **2** | Graduated cohorts enga, ethana varusham? | ⚪ Code maatram illa | — |
| **3** | Tracker-la **NCLEX column** — P/F + attempt | 🔴 **Per-student result** `{ result, attempt }` → "P – 1st". Tracker **NCLEX column** *(graduated cohort)* = type panra **orey edam**. Overview card, Dashboard, Outcomes report — ellaam count pannudhu. "Confirmed by the Board" **poachu** | `2bf0419` |
| **4** | Attrition-la "2 semesters" — semester 3 enga? | Total row ippo **"Total"** ella report-lum *(palaya saved report-lum label mattum)*. + note: *"Finished semesters only — a semester still running gets its row when it ends."* | `b5f6c40` |
| **5** | "Survey Timeline" enna? | Sidebar-la irundhu **eduthaachu**. Page `#/guides/survey-timeline` dev team-ku mattum irukku. Survey card-la link-um illa | `7a0011f` |
| **6** | "ADN Paramedic" yen? | **"Example program"**-nu rename — "Not a real program — shows a new one before courses are added". Cohort form / filter-la varaadhu | `7a0011f` |
| **7** | General info default-aa varum, focus vendaam | ⚪ Note mattum. Maatram illa | — |

---

## PAGUDHI 3 — 🎨 **Branding** *(`17af26a`)*

- Pudhu **Cohort logo** — `public/brand/cohort-logo.png`, `cohort-mark.png`
- `Wordmark.jsx`, `Sidebar.jsx`, `AuthHero.jsx`, `index.html` update

---

## PAGUDHI 4 — 📘 **Final-Explanation — Dinesh-ku A to Z** *(saayangaalam)*

**Yen:** **Wednesday (09-30) client-ku product share.** Dev team full flow
innum sollala. **Naalai (09-29) testing team** ovvoru menu / flow pathi
kekkalaam → Dinesh ready-aa irukkanum.

**Pudhu folder:** `docs/Final-Explanation/` — **ovvoru menu-kkum thani folder**

| File | Nilai |
|---|---|
| `Dashboard/Dashboard.md` | ✅ 5 part · words · Q&A · **Dinesh doubts 3** (198 of 215 · 77% weighted · Recent changes enna varum) — **Dinesh: "clear, confident"** |
| `Progression-Tracker/inprogresstracker.md` | ✅ Excel → 5 step → letters → colour → bulk entry · **doubts 7** (letters, status vs grade, Notes thaanaa, bulk entry, W/V/E) |
| `Progression-Tracker/graduatedtracker.md` | ✅ NCLEX enna · purpose (ACEN first-time 80%) · 4 step · P – 1st · 31/36 = 86% · Save enga maarum |

🔴 **Style — Dinesh rendu thadava thiruppinaar:** mudhal version *"too long,
kastam"*, tracker mudhal version *"romba confuse"*. **Work aana vazhi:**
- Mudhalla **oru vari / oru Excel picture** — "idhu enna" mattum
- Appuram **Betty-oda step 1, 2, 3...** — kadha maadhiri
- Periya table, freeze, keyboard vivaram **vendaam**
- Dinesh doubt kettaa → **adhe file keezhe "🙋 Dinesh-oda doubts"**-la Q&A

⚠️ **Code padikkum podhu kandadhu — testing team kekkum:**
- Tracker-la **grade Save aagaadhu** (prototype) — "saved" varum, cell pazhaya value. **NCLEX mattum** nejamaa save aagudhu
- Grade (D) pottaa **row colour maaraadhu** — colour **status**-la irundhu (Record a change)
- Recent changes = 6 fixed demo row

---

## 🔑 Innaikku kathukittadhu

**Client-oda vaarthai thaan data model.** "PN Embedded" namma invent pannadhu —
Betty "ADN (embedded)" nu ezhudhinaanga, adhu **track**, program illa. Orey
label maatram → cohorts, curriculum, ABN report count, tracker ellaam maarichu.

**Type panra edam onnu thaan.** NCLEX figure rendu edathula type pannaa rendu
figure. Tracker-la mattum type, matha ellaam count.

**Kekkaadha feature = complication.** ABN login — Betty kekkala, eduthom.

---

## ⏭️ Adutha *(2026-09-29)*

```
📘 Final-Explanation — adutha menu: Cohorts (A to Z), appuram Students…
🧪 Testing team kelvi-ku ready
📤 Betty — design review badhil message (Q2 archive, Q7 note) + Vercel link
📤 ABN Q3 (graduation rate) — badhil illa, namma method apdiye
🧪 QA sheet — ABN + ACEN 09-25 + design review 09-28, orey thadavaiyaa
🗺️ DESIGN-ROADMAP.md — 09-25 + 09-28 serkanum
⚠️ Numbers pass — 09-11-ku appuram odaikkala
```

---

# 📅 2026-09-25 (Day 20) — 🎓 **ACEN: Betty badhil ellaam UI-la. 100%.**

> Kaalaila ABN commit (`7453211`). Appuram Betty-oda **ACEN Q15–Q19 badhil**
> + **Section 1 General Information list** — rendaiyum UI-la pottom. EOD-la
> dev team-ku msg, Betty-kku Vercel link.
>
> 🔑 **Dinesh-oda vazhi, ovvoru answer-kkum:** mudhalla *"right track-aa,
> enna maarum"* nu chat-la sollu → Dinesh OK → appuram thaan design.

---

## PAGUDHI 1 — 📬 **Betty Q15–Q19 — enna vandhudhu, enna maarichu**

| Q | Betty | UI-la |
|---|---|---|
| **15** | Form **Oct 12** open, **Oct 23, 11:59 pm ET** deadline | 🔴 Namma "November" thappu. `config/acen.js` → `ACEN_SUBMISSION_WINDOWS` *(varushathukku oru entry)*. List card + sheet panel-la deadline. Demo 2025 sent **Nov 14 → Oct 20**. Census **day** sollala → "October 2026"-aave |
| **16** | 85% = **replied** graduates-la | ✅ Already appadi thaan. Comment mattum |
| **17** | Personal email **store pannalaam** | 🆕 Keezhe Pagudhi 2 |
| **18** | Section 1 list (17 items, 3 answer) | 🆕 Keezhe Pagudhi 3 |
| **19** | Summer 2025 · Fall 2025 · Spring 2026 | Card 4 hint-la semesters + **April 23 cutoff** *(Spring grads Oct 23-kulla 6 maasam aagaadhu)*. Betty-kitta thirumba kekkala — Dinesh: *"time illa"* |

---

## PAGUDHI 2 — ✉️ **Personal email — moonu thadava idam maarichu**

```
1  ACEN card 4-la list + Copy          → Dinesh: "suthma purila"
2  dummy timeline pottu paathom         → email Feb-la, ACEN Oct-la — 8 maasam gap
3  graduated COHORT page-ku move        ✅ Director Feb-la yosikkiradhu "Aug PN batch"
```

**Ippo:**
- **Add / Edit student → Contact card** — optional, **admission-la-ye kekkanum** *(graduation-la 27 per type panna vendaam, maariyavanga mattum Edit)*. `@` illaati red, Save block
- **Student profile → Overview** — row, 3 state
- **Graduated cohort → Overview → Six-month employment survey** — due date *(graduation + 6)*, email count, **Copy emails** (`; `), See list + Add link
- 🆕 **Sidebar → Guides → Survey timeline** (`#/guides/survey-timeline`) — intake → last sem → graduation → +6 → survey → +3 → replies → ACEN. **Accordion illa, link illa, dropdown illa** — explanation mattum *(anju design pass — strip, full width, rail, accordion, page)*

⚠️ `personalEmail` → **student table-la pudhu column** — dev team-ku sonnom

---

## PAGUDHI 3 — 🎓 **Section 1: General Information**

- List-la **S1** row, ADN / PN-ku mela — *"The college — once for both programme types"*
- 🆕 `#/reports/acen/:year/general` — **4 card accordion** *(Institution 1–9 · CEO & nurse admin 10, 15–16 · Locations 11–14 · Faculty 17)*. Mudhal card open, **Confirm** → adutha card open. Edit → tick pogum *(ABN rule)*. Header right-la **progress ring**
- 🔴 **First time EMPTY** — Dinesh: *"all first time empty-aa thaan irukkanum"*. Betty-oda 3 answer + Setup address **hint-aa mattum**
- Sheet + archive-la **General tab first**
- 2025 demo **isolated** — 2026-ku carry aagaadhu
- `AbnFields` renderer reuse — rendu report orey look
- ⚠️ Dropdown options (items 2, 3, 4, 6, location status) **namma assumption** → `assumed: true`

---

## PAGUDHI 4 — 🔧 **Final check-la kandupudichadhu**

| Bug | Fix |
|---|---|
| 🔴 `#/reports/acen/archive/2025` direct link / refresh → *"Nothing has been sent"* *(palaya bug — seed list page-la mattum)* | `App.jsx`-la start-le `seedAcen()` — endha link-um thaniyaa work |
| `#/reports/acen/2026/general` → "no worksheet" | Stale dev server. Safety: worksheet `general` vandhaa General page |
| "0 of 4" ring-la blue dot | 0-la progress stroke draw pannala |
| Label "ceo / president" | "CEO / President" |
| PowerShell / heredoc edits-la `\n`, backtick escape udanjadhu *(moonu thadava)* | Edit tool / node script-la sari. Control-char scan clean |

---

## 🔑 Innaikku kathukittadhu

**Oru feature-a "enga" vekkuradhu, "eppo" use aagudhu nu paathu thaan.**

```
email copy  →  February   (Director, cohort-a ninaikkiraanga)
ACEN report →  October    (Betty, report-a ninaikkiraanga)
```

Orey data, rendu vera velai, rendu vera maasam. **Dummy timeline pottu
paatha udane thappu theriyudhu** — adhu thaan Dinesh-kku purinjadhu-um.

🔑 **Prototype-la first time = empty** — ABN-la kathukitta adhe paadam,
ACEN-la thirumba: auto-fill pannaa *"idhu enga irundhu vandhudhu?"*.

---

## ⏭️ Monday *(2026-09-28)*

```
📤 ABN — Betty badhil → "right track-aa" solli → UI update
📤 ACEN — Betty / dev team comment → fix
🧪 QA sheet — ABN + ACEN 09-23 / 09-25
❓ Data Import (6) + Global search (1) — Phase 1-aa?
```

---

# 📅 2026-09-24 (Day 19) — 🏛️ **ABN: kathukittu, katti, mudichom. Orey naal.**

> Kaalaila *"ABN-na enna?"*-la aarambichu, maalaila **moonu screen, dev
> guide map, Betty kelvi** — ellaam mudinjadhu. Dev team-um Betty-um
> **naalaikku ABN UI kekkuraanga**, adhanaala orey naal-la mudikkanum nu
> Dinesh plan.
>
> 🔑 **Dinesh-oda plan, adhe order-la nadandhadhu:**
> ```
> 1  abn.md — purpose kathukka        2  page list — pesi mudivu
> 3  mock data vechu full flow         4  Betty kelvi — ORE message, EOD
> ```

---

## PAGUDHI 1 — 🎓 **`abn.md` — Dinesh kathukkura file**

[`docs/06-Dinesh-Explantion/Reports/abn.md`](docs/06-Dinesh-Explantion/Reports/abn.md)
— pathu pagudhi, ~10 nimisham. ABN yaaru · portal epdi · 17 pagudhi naalu
koottam · ACEN vs ABN · moonu trap · team script · self-test.

**Dinesh ketta rendu kelvi, file-la serthom:**

| Kelvi | Badhil |
|---|---|
| *"PDF-aa? Mail-aa? Upload-aa?"* | **Edhuvum illa.** Browser-la ABN website form. Gap vittu type pannalaam, SUBMIT panna lock |
| *"Adutha varusham nyaabagam — 2026 empty thaane?"* | Rendu vidham: **kanakku** module pudhusaa kanakku podum; **college facts** kadandha varusha badhil **draft**-aa varum |

---

## PAGUDHI 2 — 🏗️ **Ezhu padi, ovvoru padi-um review**

| Padi | Enna | Dinesh review-la maathinadhu |
|---|---|---|
| **1** | `#/reports/abn` list | 🔴 **5/16 → 0/16** *(demo-la tick irundhaa "auto fill aagum" nu thappaa purinjukkuvaanga)* · 🔴 login card-la hard-code → **"Add your ABN login" button + popup** · password box → **info Alert** *(code mattum type, password = code + varusham)* · ✕ close remove · header item-center |
| **2** | Worksheet | 🔴 **Full page, rail/header illa** · back button right side · Confirm **36px** · chevron wrap *(Button span + svg block — nejamaana karanam)* · 🔴 **"On ABN's form" + "our reading" band remove** · 🔴 **2025 carry-forward demo remove** — first-time feel · Yes/No selected **light wash** |
| **3** | Kanakku module 3, 9, 13, 14 | 🔴 *"comes in the next step"* placeholder → **nejamaana UI** *(Dinesh: "text mattum vechaa dev team epdi purinjukkum?")* · 🔴 **"To check" state remove** — Not started / Confirmed mattum |
| **4, 5** | Setup (10) + facts + written | Padi 2-la orey renderer-la vandhuduchu *(`AbnFields`)* |
| **6** | Sheet to copy | 🔴 **ellaa card-um open → oru module mattum** + left selected state · Prev / Next · curriculum info remove · 🔴 **value column orey line** *(40% label column)* · 🔴 **Module 17 redesign** — readiness tiles + 3-step stepper |
| **7** | Archive + dev guide | 🆕 **FY 2025 demo card** *(Dinesh idea — "dev team-ku idea varum")*: read-only worksheet + frozen archive, **isolated** · `#/dev/reports-abn` |

**Naan kandupudichu sari panna moonu:**
- **Module 4** fresh state-la *"does not apply"* aagi total **15** kaattuchu → unanswered = applies
- **Module 11** "No" sonnaalum kadaisi kelvi kaattuchu → ABN *"IF NO, proceed"* padi hide
- `abnStore.js` comment-la oru stray `*/` → build udaindhirukkum, sari pannen

---

## PAGUDHI 3 — 🔑 **Innaikku eduttha mudivu**

| Mudivu | Yen |
|---|---|
| **ABN 4 → 3 screen** | #40 navigator = worksheet left column *(16 round trip vendaam)*; #42 archive = sheet frozen state |
| **#41 "Pages ×17" = oru data-driven form** | `abnModules.js`-la 17 definition, **naalu kind**. ABN kelvi maarinaa **data maatram**, screen illa |
| **Confirm ≠ Save** | Type panna save. Confirm = *"check pannitten"*. Edit panna tick pogum. ABN-oda SAVE & CONTINUE-ku mirror |
| **Carry-forward = read, copy illa** | Betty edit / confirm pannum podhu thaan copy. `carry: false` = survey count maadhiri orey varusha number |
| **Oru report a year (ADN + PN)** | ABN 1plus1 rule. `config/abn.js`-la orey value — Betty "rendu" sonnaa maathalaam |
| **NCLEX code-a Betty type pannuvaanga** | Config-la placeholder → dev team-kku yaar podanum nu theriyaadhu. **Code mattum store**, password work out |
| **Worksheet + sheet `bare` route** | Betty ABN portal pakkathula vechu velai seiyura page — width venum |
| **FY 2025 demo `isolated`** | Completed state kaattanum, aana FY 2026 empty-aa thaan thorakkanum |
| **Sent year = read-only** | ABN submit panna lock. `fieldset disabled`, aana faded illa |

---

## PAGUDHI 4 — 📤 **Betty kelvi: 12 → 3 + 7 Yes/No**

[`ABN-QUESTIONS-FOR-BETTY.md`](docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md)

- Test ondre ondru: *"Betty badhil sonnaa design maarumaa?"* — maarum-na kelvi, maaraadhu-na Betty app-la answer pannuvaanga
- **3 kelvi:** last year report · 1plus1 + stand-alone PN adhe report-aa · graduation method
- 🆕 **7 Yes/No check** — Dinesh-oda safety idea: namma assumption-a Betty confirm pannanum *(portal-la type · Oct + 30 naal · carry-forward · Betty mattum · NUR band · 6-maasa survey · sent copy)*
- ✅ **ACEN 5 kelvi Dinesh already anuppitaar.** ABN thani message

---

## 🔑 Innaikku kathukittadhu

**Prototype-la enna varumo, adhaiye kaattu.**

```
"comes in the next step"   ->  dev team: "inga enna varum?"   ❌
demo-la 5/16 tick          ->  "app auto-aa tick pannumaa?"   ❌
2025 draft 2026-la         ->  "idhu enga irundhu vandhudhu?" ❌
```

🔑 **Prototype-oda mudhal screen = product-oda mudhal screen nu thaan
paappaanga.** Adhanaala mudhal state **nejamaana mudhal naal** maadhiri
irukkanum, and completed state vendumna **thani, isolated demo**.

---

## ⏭️ Naalaikku *(2026-09-25)*

```
🔴 Commit — 09-24 muzhusum
👀 ABN muzhu flow orey oattamaa click panni paaru
📤 Betty badhil vandhaa — UI update
❓ Data Import (6) + Global search (1) — Phase 1-aa?
```

⚠️ **QA sheet** + **numbers pass** — rendum ellaa module mudinja appuram
orey thadavaiyaa. Ippo mudinjadhu.

---

# 📅 2026-09-23 (Day 18) — 🎓 **ACEN: dev guide + UI pass. MUDINJADHU.**

> **Oru module, oru naaL.** Kaalaila *"ACEN-a naan purinjukkanum"*-la
> aarambichu, maalaila *"team-kku sollra page app-la-ye irukku, and UI-um
> sari pannaachu"*-la mudinjadhu.
>
> 🟢 **ACEN ippo thirumba thorakka vendiya velai illa.** Adutha module ABN.

---

## PAGUDHI 1 — 🎓 **Dev guide-la Reports › ACEN** *(pudhu menu)*

Dinesh: *"developer guide la add Reports as new menu, athula acen — indha
script and oru detail map view la dev team path udane acen oda purpose flow
aa purinchukanum."*

🔗 **`#/dev/reports-acen`** — rail-la **Reports** nu group, ulle **ACEN**.

```
src/screens/dev/ReportsAcenGuide.jsx   🆕  page
src/screens/dev/mapPieces.jsx          🆕  vocabulary
src/screens/dev/topics.js               M  Reports group
src/screens/dev/DevGuidePage.jsx        M  palaya comment sari
```

### 🎨 **Vera style — vendumendre**

Meedhi **ettu menu** = wireframe + numbered part + `Data / Click / Careful`.
**ACEN adhu illa.**

🔑 **Karanam:** meedhi menu-la developer **oru screen kattaporaaru**, so
mudhalla **antha screen-oda padam** kaattanum. ACEN-la screen thaan problem
illa — **naalu card, oru table, yaarum kattalaam**. Problem **artham**:

```
"worksheet-la padhinaalu figure"  ->  padhinaalu input box
                                      review-la azhagaa irukkum
                                      college-oda accreditation poagum

"app-la data irukku"              ->  padhinaalu-um kanakku poadu
                                      naalu-um koottathula eduttha MUDIVU
                                      kanakku poatta ilakku = ilakku illa
```

Adhaala indha page **mudhalla YAARU nu aarambichu, script-la mudiyudhu**.

### Page-oda amaippu — **naalu map**

```
Opening   "submission tool illa — PREPARATION tool"

Map 1     Who are these four?          suvar: dashed = veliyaal
Map 2     Where does each figure       naalu lane, ORE ORU lane blue
          come from?
Map 3     Who sets the target?         naalu step + rendu dashed "illa"
Map 4     What does Betty walk         naalu station + ACEN portal detour
          through?

Watch     Three we already got wrong
Say       🎤 Ombadhu beat, read-aloud
```

🔑 **Colour-ku ORE ORU artham:** 🔵 azure = *namma app* · ⚪ grey =
*veliye*. Adhu thaan indha module-oda muzhu paadam — adhukku oru colour
tharalaam.

### 🔴 Moonu pass aachu — **rendum Dinesh-oda thiruttham**

| Pass | Dinesh sonnadhu | Enna maarichu |
|---|---|---|
| **1** | — | Anju map + vivaramaana script |
| **2** | *"looks very large and lot of paragraph — this gives confusion"* | **527 → 329 vari.** Prose card **padhinaalu → sifar**, ellaam **oru vari bullet**. Script paragraph → **rendu vaakkiyam** |
| **3** | *"remove Map 4 (date picker)"* · *"script full width"* | Map anju → **naalu**. Beat-oda `max-w-2xl` poachu |

🔑 **Yen periya-aa irundhudhu:** map ellaam sari, aana **ovvoru map-oda
keezhe rendu explanation card** — *padam enna sonnudho adhe, vaarthaila
thirumba*. Ovvoru vishayam **rendu thadava**, and **rendaavadhu mudhal-a
moodidum**.

⚠️ **`Note` component-a delete panniten**, use pannaama vittu vekkala.
Vocabulary-la irundhaa yaaraavadhu thirumba poaduvaanga, page thirumba
valarum. Comment-la rule:

> *"Bullets, not prose. One line each. If it needs a second sentence, the
> picture above it is not working — fix the picture."*

🔴 **Date picker map poanadhukku** — antha point **script beat-la irukku**.
Adhu **namma katta-adha oru control-a pathi vaadham**; vaayaala sollra
vishayam, katti-na screen-a pathi ezhudhura page-la padam vaikkura alavu
illa.

### 🎨 Script section — moonaavadhu design pass

```
munnadi   plain card, beat-ukku idaiye 4px
ippo      cue valathu-otti │ thodarandha kodu │ pesura vaarthai
          beat-ukku idaiye 32px, line-height 1.75, full width
          header thani strip + "≈ 2 MIN" chip
```

🔑 **Cue column = script margin.** *"Valathu pakkam irukkuradha sollanum,
edathu pakkam sollakoodaadhu"* — script pudichavanga yaarukkum **vilakkam
thevai illa**.

⚠️ Antha 32px **`gap`-la illa, `padding`-la** — `gap` vechaa kodu **ombadhu
thundaa** odanjidum, *"ombadhu thani card"* maadhiri padikkum.

⚠️ Measure cap eduthadhukku karanam: **measure ngradhu padikkuradhukku, idhu
sollradhukku**. Speaker-oda problem vera — mugathai thooki room-a paathuttu
thirumba vandhu **adutha vari kandupidikkuradhu**.

---

## PAGUDHI 2 — 🔧 **ACEN app UI pass** *(Dinesh oru oru-aa sonnaar)*

### Ⓐ Rendu measure, onnu illa

```
ASK_W   30rem   kelvi                  <- maarala
SAY_W   42rem   hint · note · reason   🆕
```

🔑 **Rendu vera vagai text:**

| | Betty enna panraanga |
|---|---|
| **Kelvi** | **Padikkiraanga** — prose. 30rem thaan sugam |
| **Hint / note** | **Check panraanga** — *"idhu yaaroda number"* |

Check panra vari-ku **agalam oru nashtam illa**, aana **moonaavadhu vari**
oru muzhu kann-suzhatral koodudhal.

⚠️ **42rem-a ethukku nirutthinen:** `42rem + 40px gap + 144px value column
= 856px` — chinna laptop-la kooda card-ku ulle adangum. Innum periusaa
poattaa **value column keezhe iranga aarambikkum**, and adhu thaan indha
page-oda mikka valuvaana vishayam: *ellaa figure-um **ore column**-la
thongudhu*.

### Ⓑ Faculty target hint — **oru vari**

```
munnadi   Filled in from your faculty's evaluation plan, not set by
          ACEN. Change it here if the faculty has moved it.      (111)
ippo      From your faculty's evaluation plan, not set by ACEN.
          Change it here if it has moved.                        (85)
```

🔑 **Copy-a suruki, appuram `whitespace-nowrap`** — indha file-oda sondha
rule, 09-21-la ezhudhi vechadhu:

> *"`whitespace-nowrap` on a sentence that does not fit does not make it fit
> — it makes it leave the card."*

⚠️ Wrapper-la irundha `min-w-0`-um eduthiten. Adhu irundhaa kuruga screen-la
vari **card-a vittu veliya** poirukkum. Ippo `Row`-oda `flex-wrap` velai
seyyum.

### Ⓒ Line-height 1.5 → **1.65**

`hint` · `note` · `reason` · card 4-oda survey band · sheet + archive-oda
note span — **ellaam**. Oru card-ukkulla rendu vera line-height irundhaa,
rendulaiyum mosam.

Idhu **09-21-la Dinesh sonna adhe thiruttham**, innoru alavula — *"looks
very congested… some eye pain for Betty"*.

### Ⓓ Moonu vishayam **eduthaachu**

| Enga | Enna | Yen |
|---|---|---|
| Archive band | *"These are the figures as they went…"* | Page title **"— what was sent"** and band-oda mudhal vari **thedhi** — rendu thadava sollapattirukku |
| Sheet | ✅ *"Every figure is filled in."* card | **Problem illa** nu arivikkura box. Nalla naaL-um mosamaana naaL-um theriyura box **rendu naalum** padikkapadaadhu |
| Sheet | *"What went is held exactly as it was…"* | Rendu screen-oda vithiyaasathai, **sandheham varradhukku munnadiye** vilakkudhu |

---

## PAGUDHI 3 — 📊 **2025 report muzhusum nirambichu**

Dinesh: *"tab 1 adn we show all number as filled, but pn view page la Program
completion, NCLEX-PN, Job placement comes empty box… this is just prototype
thana so fill dummy number."*

### Yen kaali-yaa irundhudhu

```
demo PN cohort    Aug 8, 2025-la graduate
2025 window       July 1, 2024 – June 30, 2025
                  -> July boundary-oda appuram
                  -> PN 2026 report-la poidhu
```

**Bug illa. 2025-la PN class-e illa, adhuvarai.**

### 🔴 Mudhal muyarchi **thappu** — and adhu solra paadam

Naan number-a **uraindha sheet-la mattum** ezhudhinen. **Archive sari aachu,
worksheet vittu poachu** — Dinesh udane adha kandupidichaar.

> 🔑 **Sheet figures-la irundhu kattapadudhu. Kadaisi step-la thiruthina, ORU
> reader sari aagum, meedhi ellaam thappu-la nikkum.**

### Sari-yaana vazhi

🆕 **`src/screens/reports/acen/acenDemoHistory.js`** — `acenFigures`-e adha
edukkudhu. **Oru moolam → ellaa screen-um onnu.**

```
0823 PN Embedded      Aug 9, 2024     13 / 16
0823 PN Stand-Alone   Aug 9, 2024     10 / 12
Total                                 23 / 28  = 82.14%
graduates             23 + 1 reinstated = 24
survey                18 replied, 4 working  = 22.22%   (ELA 20 -> Met)
NCLEX-PN              84.62                   (ELA 80 -> Met)
```

⚠️ **`cohorts/demoData`-va THODA VILLAI.** `ALL_COHORTS`-a Dashboard ·
Cohorts · Students · Tracker · Analytics **anjum** padikkudhu. Oru archive
section-la rendu row nirappa **anju menu-la number nagarndhurukkum** — and
ellaam client workbook-ku ethirave check panninadhu.

🛡️ **Fixture-ku oru poottu:** `inWindow.length === 0`. App **nejamaa** oru
cohort kandupidichaa fixture **vaayadaikkum**. Kanakku poatta number-a idhu
**eppovum mela ezhudha mudiyaadhu**.

---

## PAGUDHI 4 — 🔁 **Mark as sent — poachu, thirumba vandhudhu**

Kaalaila Dinesh: *"remove this card… button no need"* → eduthiten.

Maalaila: *"2026 page la we need to show that mark as sent button box with
info — betty ku solanum once ne acen site update pan after neenga ith mark as
sent pananum… only in 2026, not need 2025."*

🔑 **`{!sent && …}` — idhu thaan sari-yaana thiruttham**, rendu version-aiyum
vida nalladhu.

Antha panel oru **kattalai**: *"ACEN site-la poi type pannunga, appuram inga
vandhu idha adikkunga."* Anuppina varushathula antha kattalai **avanga rendu
vaaram munnadi mudichadha** solludhu — and mela-ye band *"November 14-la
poachu"* nu solli mudichirukku. **Oru screen rendu ethir vishayam**
solliyirundhudhu.

```
2026  (anuppaadhadhu)   panel + button THERIYUM
2025  (anuppinadhu)     panel ILLA, thedhi band mattum
```

Copy-um suruki: **panel = ENGA and EPPO**, **dialog = ENNA VILAI**
*(uraiyuradhu)*. Rendaiyum panel-la vechadhu thaan adha naalu vari-yaa
vachudhu.

⚠️ **Resend vazhi poachu.** Antha button munnadi label maathi *"Record a new
submission"* nu vandhudhu. `sendReport` rendaavadhu submission-a innum
edukkum, archive-um kaattum — **UI-la mattum vazhi illa**.

---

## PAGUDHI 5 — ✅ **ACEN muzhu review**

Dinesh: *"acen flow ne again one time check panu, we in right track aanu."*

| Check | |
|---|---|
| Build · naalu screen load | ✅ |
| **2025 archive** ADN 13/13 · PN 13/13 | ✅ Oru dash-um illa |
| Worksheet ↔ archive **onnu** (drift 0) | ✅ |
| "Show working" kootta serudhu | ✅ |
| Moonu period moonu vera | ✅ |
| Ovvoru figure-kkum source badge | ✅ |
| NCLEX label programme vaariyaa | ✅ RN / PN |
| Target config-la, screen-la edit | ✅ |
| ADN 2025 licensure miss → plan | ✅ |
| Copy per row · % sign illa | ✅ |
| Line-height moonu screen-la-yum | ✅ |

---

## 🔑 Innaikku kathukittadhu

**Oru vishayathai rendu thadava sollaadhe.**

Dev guide-la: padam + adhe vishayam prose-la → page **rendu madanga**, and
**kuzhappam**.
App-la: *"These are the figures as they went"* → title-um band-um already
sonnadhu.
Sheet-la: *"Every figure is filled in"* → keezhe table-e solludhu.

```
oru thadava solli, adhu velai seyyalaina   ->  antha solra vidhathai maathu
rendu thadava sonnaa                       ->  rendaavadhu mudhal-a moodidum
```

🔑 **And oru thiruthatthai kadaisi step-la poadaadhe** — `acenSeed`-la senja
antha thappu. **Moolathula poadu**, illaati oru reader sari aagum meedhi
ellaam thappu-la nikkum.

---

## ⏭️ Naalaikku *(2026-09-24)*

```
🏛️ ABN — PADI 0, oru page plan. Code thoda koodaadhu.
```

🔴 **Mudhalla Dinesh-kitta kekkanum:** `US78…` NCLEX program code —
placeholder vechu ABN muzhusum kattalaamaa? *(09-22, 09-23 rendu naalum
kekkapattadhu, rendu naalum vera velai-la poidhu)*

🟢 **ACEN-la bakki rendu chinna vishayam** — rendum demo-kku mattum, defect
illa. Mela NEXT ACTION-la Ⓐ Ⓑ nu poattirukken.

⚠️ **Commit:** `72f2f5a` (09-21) thaan kadaisi. **09-22-um 09-23-um bakki** —
`StudentFormPage.jsx` · `docs/08-QA/` · `acenfull.md` · `status.md` ·
`ReportsAcenGuide.jsx` 🆕 · `mapPieces.jsx` 🆕 · `acenDemoHistory.js` 🆕 ·
`topics.js` · `DevGuidePage.jsx` · `AcenWorksheetPage.jsx` ·
`AcenSheetPage.jsx` · `AcenArchivePage.jsx` · `acenSeed.js`

⚠️ **Dev server nindhudhu** — memory kuraivaala Claude Code adha niruthichu.
`npm run dev` thirumba adikkanum.

---

# 📅 2026-09-22 (Day 17) — 🧪 **QA sheet · 🎓 ACEN kathukka aarambam**

> ⚠️ **Rendu entry-um `2026-09-22`.** Keezhe irukkura **Day 16** nejamaa
> **09-21 raathiri** ezhudhi commit pannadhu *(`72f2f5a`, 22:17)* — aduthanaaL
> thedhi poattirundhadhu. Varalaaru-a thirumba ezhudhala; **Day 17 thaan
> innaikku**.

---

## PAGUDHI 1 — 🧪 **QA test case sheet — QA kettaar, katti kudutthom**

QA-kkaarar Dinesh-kitta kettaar: *"ABN thavira mudinja ellaa page-kkum
test case Excel venum."*

📗 **[`docs/08-QA/Easy-Cohort-Test-Cases.xlsx`](docs/08-QA/Easy-Cohort-Test-Cases.xlsx)**

```
299 case      204 positive  ·  95 negative
padhinoru module     ABN illa (innum kattala)
```

**Column — QA ketta ezhu, adhe varisaila:**

```
S.No | Login | Module | Sub Modules (if there) | Steps |
Expected Result | Actual Result
```

➕ Kadaisila **oru extra column — `Scenario`** *(Positive / Negative)*,
filter panradhukku. **QA vendaamna delete pannalaam** — vera edhuvum
odaiyaadhu.

| Module | P / N | | Module | P / N |
|---|---|---|---|---|
| Login | 17 / 14 | | Setup | 24 / 17 |
| App Shell | 16 / 2 | | Reports — Analytics | 13 / 5 |
| Dashboard | 11 / 1 | | Reports — ACEN | 22 / 7 |
| Progression Tracker | 31 / 6 | | My Profile | 7 / 8 |
| Cohorts | 37 / 20 | | Navigation & Routing | 3 / 3 |
| Students | 23 / 12 | | | |

🔑 **Ovvoru case-um code-la irundhu ezhudhinadhu**, ninaivu-la irundhu illa.
Error message-ellaam `"quote"`-la **app-oda nejamaana vaarthai**. QA
screen-la vera vaarthai paathaa — **adhu oru finding**.

### 🔴 `Read Me` sheet — **idhu thaan antha sheet-oda mikka mukkiyamaana pagudhi**

Prototype-a **QA arindhu** sodhikkanum, illaataa thappaana bug varum. Aaru
vishayam ezhudhirukken:

```
1  DB illa               save pannaa thirumba load-la palaya data
2  Login eppovum pass    DEMO_ALWAYS_SUCCEEDS ON
                         -> ellaa negative login case-um
                            "PROTOTYPE: ... / FULL BUILD: ..." nu rendu vari
3  Session-only          tracker draft · report · ACEN worksheet · add students
4  ABN illa              #/reports/abn kaali — vendumendre
5  Global search illa    Ctrl+K focus aagum, result varaadhu
6  Rendu placeholder     cohort "…" menu-la rendu item velai seiyaadhu
```

---

## PAGUDHI 2 — 🔧 **Oru vishayam kandupudichen, and adhu defect illa**

QA sheet ezhudhum bodhu `StudentFormPage`-la idhu theriyudhu:

```
student number "1234" -> 🔴 "Six digits, no letters."  (sivappu error)
                      -> aana SAVE BUTTON ENABLE-aa irukku
```

Dinesh: *"if required that do that work."*

🔑 **Naan block panna villai — and adhukku oru karanam irukku.**
`NUMBER_SHAPE`-ku mela-ye oru comment irukku:

> *"Stated as guidance rather than **enforced as a mask**, because a college
> that changes its numbering should not need a developer."*

**Adhu vendumendre eduttha mudivu** — `institution.js` · `acen.js` maadhiri
**adhe white-label karanam**. Naan adha thirumba poada koodaadhu.

### Nejamaana thappu **vera**

```
form-la sivappu = "save aagaadhu"        <- duplicate number check adhe sollum
aana shape message-um sivappu-la irundhudhu
-> field "mudiyaadhu" nu sonnudhu
-> button "mudiyum" nu sonnudhu
```

🔑 Input-oda `aria-invalid` ekkachakkam-aa **`Boolean(clash)` mattum** thaan
irundhudhu — **code unmai sollirundhudhu, colour mattum poi sonnudhu**.

**Enna panninen:** `#45 Course catalogue`-la **idhe kelvikku** already oru
pattern irukku — `oddShape` → `Alert tone="info"`. Adhe vazhiye:

```
munnadi   🔴 "Six digits, no letters."          field error, sivappu
ippo      🔵 "Not the college's usual student number"
             + yen adhe maadhiri vekkapadudhu
             + "a number is typed once and lived with"
```

Sivappu ippo **oru vishayathukku mattum** — *"Already used by &lt;name&gt;."*
Adhu thaan nejamaave block panradhu, and adhu thaan **thirumba sari panna
mudiyaadhadhu**.

📄 `src/screens/students/StudentFormPage.jsx` · build pass ✅

---

## PAGUDHI 3 — 🎓 **ACEN — Dinesh purinjukkura velai aarambam**

Maalaila Dinesh sonnadhu — **and idhu naalaikku-ndha plan-a mudivu
pannichu**:

> *"ABN before, today main focus enaku ne acen flow full enaku soli
> kututhutu then than abn namba move akanaum."*
>
> *"acen flow epdi work aakuthu apdinu **confident team ku solura
> alavuku** enaku fisrt therinchu irukanum."*

📄 **[`docs/06-Dinesh-Explantion/Reports/acenfull.md`](docs/06-Dinesh-Explantion/Reports/acenfull.md)** — pudhu file, padhinoru pagudhi

```
0   Ore vari-la          submission tool illa, THAYAARIPPU tool
1   Naalu peru           ACEN · Board · Faculty · Betty
2   Moonu kelvi          completion · licensure · placement
3   ELA                  yaaru vaikkiraanga, kadhai-yaa
4   Padhinaalu number    edhu enga irundhu — badge system
5   Moonu kaalam         yen date picker MUDIYAADHU
6   Naalu screen         Betty-oda oru naaL
7   Anju mudivu          yen ippadi kattinom
8   Rendu thappu         naan senjadhu, and adhu solra paadam
9   Bakki                anju kelvi
10  🎤 TEAM SCRIPT        rendu nimisham, appadiye padikkalaam
11  ✅ Pathu kelvi        self-test + badhil
```

🔑 **Ellaa number-um `acenFigures()`-a nejamaa run panni eduthadhu**
*(esbuild bundle → node)*. Udhaaranathukku vecha worksheet **2025 ADN** —
anuppi mudicha adhu:

```
enrolment    118
completion   50 / 70  =  71.43%
NCLEX        78.26     (ELA 80 -> Not met -> plan box)
graduates    52         <- completion 50-ku VERA, vendumendre
survey       31 replied, 27 working  ->  87.10%
```

`#/reports/acen/archive/2025`-la **adhe number** irukku. Katti-vidala.

🎤 **Pagudhi 10 thaan avar ketta vishayam** — team-kku sollra script,
appadiye padikkalaam, padam varaiya vendaam.

---

## PAGUDHI 4 — 🔑 Innaikku kathukittadhu

**Oru documented mudivai "defect" nu ninaikkura aabathu.**

Student number shape-a paathappo, mudhal ennam *"idhu bug, block pannanum"*.
Aana code-la **mela-ye** karanam ezhudhi irundhudhu — and antha karanam
**sari**.

```
ezhudhi vekkaama irundhaa  ->  naan adha "sari pannirupen"
                           ->  white-label rule odainjirukkum
ezhudhi vechadhaala        ->  nejamaana thappu edhu nu theriyudhu
                               (colour, validation illa)
```

🔑 **09-21-la ACEN-la kathukitta adhe paadam, vera vadivathula:** oru mudiva
ezhudhi vekkuradhu, **adhu maarra vendiya naaL** vela pakkudhu.

---

## ⏭️ Naalaikku *(2026-09-23)*

```
1   🎓 ACEN — Dinesh 100% purinjukkanum      <- MUDHALLA
2   🏛️ ABN — pesi mudikkanum, design illa
```

🔴 **Indha varisai Dinesh sonnadhu. ACEN mudiyaama ABN-ku poagakoodaadhu.**

⚠️ **Dinesh commit pannuvaar** — `StudentFormPage.jsx` · `docs/08-QA/` ·
`acenfull.md` · `status.md`.

📤 Betty-kku innum: **anju kelvi (15–19)** + `designreview.md` **Section 4**
*(09-15-la irundhu bakki)*.

---

# 📅 2026-09-22 (Day 16) — *(nejamaa 09-21 raathiri)*

> ### 📬 **Betty badhil sonnaanga — padhinaalu-la padhimoonu.**
> ### ACEN adhukku eththa maadhiri maarichu. **Naalu periya velai, moonu wording.**

Indha naal muzhusum **oru velai mattum**: badhil padichu, namma UI **enna
sollidhu** nu paathu, **rendum onnu illaatha edathula** sari pannadhu.

🔑 **Padhimoonu badhil-la onnu kooda namma design shape-a odaikkala.** Naalu
card, source tag, sheet-to-copy, archive — ellaam nikkudhu. Aana **naalu
edathula UI thappaa pesikittu irundhadhu**, adhula **onnu nejamaana defect**.

---

## PAGUDHI 1 — 🟢 **Aaru badhil namma design-a nirupikkudhu**

```
Q1   "I log in and type in the numbers"
     -> Screen 3 sheet + Copy button SARI. Export button vendaam       OK

Q9   placement period = adhe July-June                                 OK

Q11  "We count embedded under PN"
     -> acenYears.js-la "IDHU ORU ASSUMPTION" nu ezhudhi irundhen
     -> ippo FACT. code maatha vendaam                                 OK

Q12  "Added together as one Associate Degree figure"
     -> FAMILY map already adhe panradhu                               OK

Q13  "We do not count pre-nursing students"
     -> app-la pre-nursing ngradhe illave illa                         OK

Q10  Board publishes -> hint sari, aana paadhi                         PAADHI
```

🔑 **`#11` mukkiyam.** 09-21-la naan ezhudhinen: *"PN EMBEDDED IS AN ASSUMPTION,
NOT A FACT."* Antha vari ippo **sari nu nirupikkapattirukku** — and adhu thaan
oru assumption-a **ezhudhi vekkuradhoda** payan.

---

## PAGUDHI 2 — 🔴 **Naan senja thappu — job placement**

Card 4-la manjal band-la naan ezhudhi irundhadhu:

> *"These two figures come from contacting graduates after they leave. **That
> is not something the college does today**, so there is nowhere in this app —
> or in your workbook — for them to come from yet."*

**Adhu thappu.** Q8 badhil:

| Eppo | Enna | Yaaru |
|---|---|---|
| **Graduation naal** | Pre-employment survey. **98%-ku contingent offer.** Personal email-um inga vaanguraanga | Students |
| **Aaru maasam kazhichu** | Email survey — velai-la irukkaangala nu urudhi | **Director of Nursing Programs** |

**Oru process irukku. Sonthakkaaran irukku, time table irukku.** Namma
Betty-kitta *"idhu nadakkave illa"* nu sonnom.

### 🔴 Adhaala aabathu **edam maarirukku** — and pudhusu mosam

Palaya problem: *"number-e illa"*. Pudhu problem: **rendu number irukku, oru
number thappu.**

Graduation survey-oda **98%** — *perisaa irukku, kai-la irukku, **thappu***.
Adhu **velai OFFER** ennikkudhu, **velai** illa. Adha type pannaa ACEN-ku
**offer-la irundhu vandha placement rate** poagum, and **appuram adha
yaaraalum pudikka mudiyaadhu**.

🔑 So card 4-la **innum oru vari irukku** — aana *"survey illa"* nu illa,
***"EDHU survey"*** nu. **Manjal poachu** — onnum thappu illa; manjal ngradhu
*"sari pannu"*, idhu *"padi"*.

⚠️ **Rendu kelvi-um survey peru-a solludhu** — *"How many replied to the
six-month survey?"* — so band-a padikkaama-ve badhil theriyum. **Band
load-bearing illa.**

---

## PAGUDHI 3 — 🪤 **Oru DEFECT — Q4 kondu vandhadhu**

Q4: *"80% or greater **for both RN and PN**"*.

Namma kettadhu **target**. Rendu exam badhil-oda **adiyila** ukkaandhirundhadhu:

```
AcenWorksheetPage.jsx   <Card index="3" title="NCLEX-RN first-time pass rate">
acenSheet.js            label: "NCLEX-RN first-time pass rate"
```

**Rendum hardcode.** PN worksheet thoranthaa **"NCLEX-RN"** nu kaattum — PN
student **NCLEX-PN** ezhudhuraanga.

⚠️ **Thappaana label, sari-yaana box — kaali card-a vida mosam.** Betty RN-oda
number type panniruppaanga, and sheet adha ACEN-ku **sari maadhiri-ye** kondu
poirukkum. **Yaarum pudichirukka maattaanga.**

🔑 Ippo `acenYears.js` TYPES-la `exam` — exam peru **programme type-oda
sondham**, screen-oda illa. *"A type is defined by the licence it leads to."*

---

## PAGUDHI 4 — ⚙️ **ELA moonu-um ippo namma kitta**

```
                completion   licensure   placement
   ADN              50           80          85
   PN               50           80          20     <- IDHU
```

`acenStore.js`-la naan ezhudhi irundhadhu — *"inventing 70/80/85 here would
put three numbers on a regulator's form that no faculty meeting ever agreed
to"* — **antha karanam ippo illa**.

🟢 **And kaali-yaa vittadhu sari-nu nirupichaachu:** design sketch-la
`70 / 80 / 85` irundhadhu, **moonula rendu thappu** — completion **50**, PN
placement **20**. Yosichu poattirundhaa **rendu thappaana target** regulator
form-ku poirukkum.

🆕 **`src/config/acen.js`** — `institution.js` maadhiri, white-label rule.
Field **innum maatha mudiyum**; config **aarambam** mattum.

### 🔴 PN 20-ku **oru pudhu design element**

20-a paathaa **typo maadhiri** theriyum, and typo-va **sari panradhu thaan**
udhavura velai. So ELA field-ku keezha oru vari:

> ⚠️ *Lower than the ADN target on purpose: most embedded PN graduates continue
> into the ADN programme rather than take a nursing job.*

🔑 **Icon thaan mukkiyam, vaarthai illa.** Grey hint-ku keezha innoru grey
paragraph = yaarum padikka maatanga. Idhu **Dinesh 09-21-la chevron-a badge-aa
maathina adhe paadam** — *"betty ku athu miss ana vaipu unnu"*.

🔑 **Reason number-oda kooda irukku** (`config/acen.js`), screen-la illa —
illaataa **adutha Director vandha odane antha 20 "correct" aagidum**.

---

## PAGUDHI 5 — 📊 **Innaikku panna velai**

```
MOONU WORDING
1   census "as of October 13, 2026" -> "October 2026"          OK
    (Q14: "No, it is every October" — 13 fix illa)
2   shortfall box -> "Your plan for improvement"               OK
    (Q7: "submit a plan for improvement")
3   NCLEX hint -> "emails ... each January, and publishes"     OK

NAALU PERIYA VELAI
1   ELA config           src/config/acen.js   PUDHUSU          OK
2   NCLEX-RN / NCLEX-PN  type vaariyaa                         OK
3   PN 20-ku "yen"       reason line + icon                    OK
4   Job placement card   band + rendu kelvi                    OK

FILE
   code   5 maarichu + 1 pudhusu
   docs   3 maarichu
   build  pass · Tamil script zero
```

---

## PAGUDHI 6 — 📤 **Anju pudhu kelvi**

| # | Kelvi | Enga irundhu vandhadhu |
|---|---|---|
| **15** | October-la **edhu thedhi**? | Q14 *"No"* nu aarambichadhu |
| **16** | 85% — **ellaa** graduates-aa, **badhil sonna** graduates-aa? | Q5 vs ACEN-oda kanakku |
| **17** | Student **personal email** app-la vekkanumaa? | Q8 — ippo Students-la email field-e illa |
| **18** | Section 1 General Information | Q2 reminder |
| **19** | Report **November**, June graduate survey **December** — placement-la **yaaru**? | Q8 + Q9 sernthu |

🔑 **Kelvi 19 naan yosichadhu, Betty sonnadhu illa** — so **UI-la onnum
assert pannala**. Badhil vandha appuram thaan antha figure-ku note vaikka
mudiyum.

---

## 🔑 Innaikku kathukittadhu

**Oru assumption-a ezhudhi vekkuradhoda payan.** 09-21-la `acenYears.js`-la
*"PN EMBEDDED IS AN ASSUMPTION, NOT A FACT"* nu ezhudhinen, and *"if the answer
comes back the other way this grouping is the one place that changes"* nu-um.
Badhil vandhappo **antha oru edathai paathaa poadhum** nu irundhadhu.

**Aana ezhudhaama vitta edathula enna aachu:** job placement-a naan *"college
idha panradhe illa"* nu **oru unmai maadhiri** ezhudhinen — assumption nu
sollala. Adhu **naalu edathula** parava (code header, SOURCES note, band, rendu
doc), and **ellaa edathaiyum** innaikku thedi sari panna vendi irundhadhu.

🔑 **Vithyaasam:** onnu *"idhu naan nenaikkuradhu"* nu ezhudhapattadhu, innonu
*"idhu nadakkudhu"* nu. **Rendum oru kelvi-oda badhil-ku kaathirundhadhu.**

---

## ⏭️ Naalaikku

🏛️ **ABN** — kadaisi module. **Pesi mudichu, appuram oru padi oru padiyaa.**

🔴 `US78…` NCLEX program code **innum bakki**.

📤 **Anju kelvi + ACEN design review** Betty-kku poganum.

⚠️ **Commit pannala** — innaikku naalu velai + moonu wording + moonu doc,
ellaam working tree-la.

---

# 📅 2026-09-21 (Day 15)

> ### 🎓 **ACEN MUDINJADHU.** Naalu screen, aaru padi, oru naaL.
>
> ```
> padi 1  ✅  screen 1 — varusha list
> padi 2  ✅  screen 2 padi A — namma ennura moonu number
> padi 3  ✅  screen 2 padi B — Betty type panradhu + ethinomaa
> padi 4  ✅  screen 2 padi C — number click -> pinnani virium
> padi 5  ✅  screen 3 live — copy sheet + anuppuradhu
> padi 6  ✅  screen 3 frozen — anuppinadha maaraama kaatturadhu
> ```
>
> **Ovvoru padikkum appuram Dinesh paathaar.** 09-17-la anju screen sernthu
> kattina thappu thirumba nadakkala.

🆕 [`06-Dinesh-Explantion/Reports/acen.md`](docs/06-Dinesh-Explantion/Reports/acen.md)
— dev team-kku **sulabamaana vilakkam**

---

## PAGUDHI 1 — Enna kattinom

| Address | Enna |
|---|---|
| `#/reports/acen` | **Varusha list.** Varusham = card, ulle rendu padippu vagai |
| `#/reports/acen/2026/adn` · `/pn` | 🔥 **Worksheet.** Naalu card, ACEN-oda naalu kelvi |
| `#/reports/acen/2026/preview` | **Sheet.** ACEN-oda varisai, copy panradhukku |
| `#/reports/acen/archive/2025` | **Uraindha sheet.** Anuppinadhu, maaraama |

**Ettu file:** `acenYears` · `acenFigures` · `acenStore` · `acenSheet` ·
`acenSeed` · `AcenListPage` · `AcenWorksheetPage` · `AcenSheetPage` ·
`AcenArchivePage`. `App.jsx` + `programmes.js`-la chinna maatram.

---

## PAGUDHI 2 — 🟢 **Rendu vishayam namma kanakku sari nu nirupikkudhu**

```
2025 ADN completion    50 / 70  =  71.43%
```

**Betty-oda sondha `Program Data` workbook-la irukkura adhe number.** Namma
yaarum type pannala — cohort record-la irundhu thaanaa vandhadhu. Indha
arithmetic **avangaladhu, namadhu illa** nu sollra mikka valuvaana saandru.

```
enrolment    ADN 118  +  PN 40  =  158
#7 Dashboard "Active students"  =  158
```

Adhe `active` lens function, vera kanakku illa.

---

## PAGUDHI 3 — 🔑 **Mudivu, and yen**

### Screen 2 — **source vaariyaa illa, ACEN-oda kelvi vaariyaa**

Padi A-la naan moonu ennina number-a *"Counted from the college's own
records"* nu **ore panel-la** poatten. **Adhu thappaana achu**, and padi B-la
odainjadhu:

```
completion rate  ->  namma ennadhu
adhoda ilakku    ->  faculty vachadhu
ethinomaa?       ->  rendum illa
```

Moonum **sernthu padikkanum**. `acen.md` §3-oda amaippu ovvoru outcome-ukkum
adhe: `ilakku → nadandhadhu → ethinomaa → illaataa yen`.

So **naalu card**, and **source ovvoru number-oda tag-aa**.

### 🔴 Tag-oda vaarthai — **Dinesh pudicha thappu**

Mudhalla `You enter` and `Set by faculty` nu vechen. Dinesh:

> *"betty avanga kitta answer vangi than enter panuvanga la"*

**Avar sari.** Type panradhu **ellaa field-um Betty** thaan. `You enter` nu
oru field-a mattum kurichadhu — **yaarum ketkaadha kelvikku badhil, adhaiyum
thappaa**. Ippo naalu-um **"enga irundhu"** nu mattum solludhu:

```
Counted here          namma app ennadhu
From the Board        Alabama Board of Nursing
From your faculty     nursing faculty koottathula mudivu pannadhu
From your graduates   🔴 antha velaiye ippo nadakkala
```

### Meedhi mudivu

| | Mudivu | Yen |
|---|---|---|
| **Date picker illave illa** | Moonu number, **moonu vera kaalam** | Mela oru period box vachaa **onnukku mattum** sari-aa irukkum, meedhi rendu thappu nu **yaarukkum theriyaadhu** |
| **Job placement — kaali field illa** | *"Yaarum seiyyaadha velai"* | College graduate-ku phone panradhu illa. Sollaaita Betty **illaadha oru Excel sheet-a thedi poaven** |
| **ELA ilakku KAALI-yaa ship aagudhu** | Kelvi 3, 4, 5 badhil varala | Regulator form-la **faculty meeting-la mudivu aagaadha moonu number** — adhu placeholder illa, **kattukkadhai** |
| **`%` sheet-la illa** | `89.29`, `89.29%` illa | 🟢 ACEN: *"Do NOT try and ENTER the % symbol"* |
| **Sheet PDF illa, copy sheet** | Betty rendu window vachu copy panraanga | PDF kuduthaa **print panni, paper-la irundhu type panuvaanga** — namma ozhikka vandha adhe velai, mela oru padi |
| **Anuppinadhu uraiyum, azhikka mudiyaadhu** | `sendReport` mattum, `delete` illa | Thappu-na **thirumba anuppuvaanga** = rendaavadhu pathivu. Mudhal-adhai azhichaa *"namma enna sonnom"*-ku badhile illa |
| **Store memory-la mattum** | Refresh pannina kaali | Dinesh: *"this just example"*. And **ovvoru reviewer-um ore screen** paapaanga, kadaisi aal vittuttu poanadhai illa |

---

## PAGUDHI 4 — 🔴 **Naan senja thappu — naane pudichadhu**

| | Enna | Epdi pudichen |
|---|---|---|
| **List page crash** | `acenYearRows()`-la veliyila `state`, ulla-yum `state` — **shadow**, TDZ | Headless render |
| **Sheet-la 22 "bakki" item** | Sheet-e vida neelam. Aana antha kaali-la perumbaalum **velai illa** — mela irukkura number vandhaa thaanaa nirambum | Render panni ennina bodhu |
| **Placement rate `Counted here` nu anindhadhu** | Adhu **type panna rendu number-a vagutthadhu**, record-la irundhu illa | Padichukittu irukkumbodhu |
| **`sentOn` worksheet-la irundhadhu** | Varusham **paadhi anuppina** nilaila irukkalaam nu aayiduchu. **Mudiyaadhu** — ACEN oru submission mattum | Padi 5-la sheet katta poana bodhu |

---

## PAGUDHI 5 — Dinesh ketta maatram

```
1   2025 card serthadhu — archive-a paakka mudiyala          ✅
2   text-data 13/1.3 -> text-sm 13.5/1.5  (kannu vali)       ✅
3   thalaippu ↔ card gap 32 -> 16                            ✅
4   chevron -> "Show working" badge, eye icon-odu             ✅
5   refresh pannina Betty poatta value poagum                 ✅
6   sheet-la tab — ADN, PN                                    ✅
7   manjal panel -> ore vari info box                         ✅
8   items-start -> items-center                               ✅
9   frozen page-la-yum tab                                    ✅
```

🔑 **Naalaavadhu-dhu mukkiyam.** Naan 16px chevron poatten. Dinesh:
*"betty ku athu miss ana vaipu unnu"*. **Avar sari** — chevron oru **thisai**,
oru **azhaippu illa**. And adhu miss aana, **antha feature-e miss** — figure-a
*sodhikkura*-dhula irundhu *nirupikkura*-dhaa maathura **ore control** adhu.

---

## PAGUDHI 6 — 📊 **Enniikkai sari pannaachu**

```
DESIGN-ROADMAP.md    22 / 59   ->   37 / 48
status.md            40 / 50   ->   37 / 48
```

🔴 **Rendum thappu.** Naan **module vaariyaa ennitten**:

```
built      3+1+1+1+6+4+5+3+8+4+1 = 37
remaining  4 (ABN) + 6 (Data Import) + 1 (Global) = 11
```

Roadmap **padhinanju screen pinnadi** irundhadhu, and **padhinondru screen
scope-la irundhu poanadhu** — Analytics 8→5, ACEN 5→3, Settings 6 ratthu —
antha file-la **onnum ezhudhala**. Dev team adha scope list-aa padichaa,
**rendu vishayathula-yum** thappaa purinjukkuvaanga.

Ippo roadmap-la **antha kanakku-um** ezhudhi irukku, so thirumba sodhikka
mudiyum.

---

## ⏭️ Naalaikku

🏛️ **ABN** — kadaisi module. **Pesi mudichu, appuram oru padi oru padiyaa.**

🔴 `US78…` NCLEX program code **innum bakki** — adhu illaama katta mudiyaadhu.

---

# 📅 2026-09-17 (Day 14)

> **Rendu paadhi naaL.**
>
> **Kaalaila:** naan ACEN anju screen-um pesaama kattiten. **Dinesh
> nirutthinaar.** Code park aachu.
>
> **Maalaila:** namma pattern-padi ACEN-a **pesi mudichom** — purpose,
> screen list, anju design mudivu, and Betty-kku padhinaalu kelvi.
>
> ```
> Screen: 0 kattaachu          <- and adhu THAPPU illa
> Pesi mudinjadhu: muzhusum
> Naalaikku: padi 1
> ```
>
> 🆕 [`acen.md`](docs/05-pages-explanation/Reports/acen.md) — purpose doc
> 🆕 [`ACEN-QUESTIONS-FOR-BETTY.md`](docs/04-client-questions/ACEN-QUESTIONS-FOR-BETTY.md) — copy-paste thayaar

---

## PAGUDHI 1 — 🔴 Enna thappu nadandhadhu

Kaalaila rendu mudivu kettu vaangiten *(ELA enga irukkanum, adutha velai
enna)*. Appuram **nera anju screen-um kattiten** — 11 file, 5 route, oru
390-vari doc.

**Dinesh:**

> *"Bro una yaaru first en permission illama direct-aa UI start pana —
> enakku ne total UI-aa complete panita, but adha paakka enakku suththama
> puriyala and idea-ve illa. Then epdi Betty-ku purium, solu, and dev team?
> … namba than UI-aa clean-aa and naall easy kutukanum, ipdi confused-aa
> kututha first time indha app use panum pothu epdi purium?"*

⚠️ **Avar sollradhu sari, and antha vidhi namma sondha file-la mudhale
ezhudhi irukku.** `DESIGN-ROADMAP.md`:

> *"Reports · Setup · Administration — the next block, and it starts with a
> DISCUSSION, not a design. Same way #8 was done: talk the screen through
> first."*

🔑 **Naan kettadhu thappaana kelvi.** *"ELA enga irukkanum?"* nu ketten —
adhu **implementation** kelvi. Ketka vendiyadhu: *"Betty indha page-la enna
panuvaanga, and adhu unga-kku puriyudhaa?"*

Rendu mudivum *(ELA report-la, #34 varusham row, #36 inline)* naan sari nu
nenaikkiren. **Aana antha rendu mudivum, oru page-oda purpose okay aana
pinnadi thaan varanum** — munnadi illa.

⚠️ **And oru prototype-la idhu koodudhal mosam.** Namma vaikkura output
**screen illa — puridhal**. Dev team-um Betty-yum idha paathu
purinjukkanum. Anju screen sernthu vandhaa, adha **oruthar padikkave
mudiyaadhu**, and antha nimisham prototype-oda velai tholaindhu poidum.

---

## PAGUDHI 2 — Enna nadandhadhu, kaila

```
src/screens/reports/acen/   ->  docs/_parked-ui/acen-2026-09-17/acen/
src/config/acen.js          ->  docs/_parked-ui/acen-2026-09-17/config-acen.js
src/App.jsx                 ->  anju ACEN route + import neekkapattadhu
DESIGN-ROADMAP.md           ->  git checkout, ACEN thirumba 0/5
ACEN-PAGES.md               ->  neekkapattadhu (390 vari, needamaa irundhadhu)
```

✅ `vite build` clean. `#/reports/acen` thirumba `EMPTY_SECTIONS`.

⚠️ **Park pannadhu, azhikkala.** Oru page-oda purpose okay aana pinnadi,
**antha page mattum**, pudhusaa kattuven — pazhaya code-a thirumba poattu
illa.

---

## PAGUDHI 3 — 🆕 `acen.md` — enna ezhudhinen

**Code illa. Screen illa. Field table illa.** Ore oru kelvi:

> **Betty indha menu-va thorandhaa nejamaa enna panuvaanga?**

Ulle:

| | Enna |
|---|---|
| 1 | Betty yaaru · ACEN yaaru · accreditation poanaa enna aagum |
| 2 | 🔴 **Innaikku Betty Excel-la padra kashtam** — rendu vaaram velai |
| 3 | ACEN nejamaa kekkura **moonu kelvi** *(14 field illa)* |
| 4 | 🔑 **Namma app rendarai-ku thaan badhil sollum** |
| 5 | 🔴 Oru thedhi illa, **moonu thedhi** — date picker yen mudiyaadhu |
| 6 | 🔥 **Betty-oda oru naaL, kadhai-yaa** — email varudhu → anju page vazhiyaa |
| 7 | ✅ **Anju page**, ovvondrukkum *"Betty inga enna panuvaanga"* |
| 8 | 🔴 **Dinesh mudivu pannanum — anju kelvi** |
| 9 | 📤 **Betty-kitta ketka anju pudhu kelvi** |

🔑 **Mikka mukkiyamaana pagudhi §4.** ACEN moonu kelvi kekkudhu, **namma app
rendarai-ku thaan** badhil sollum:

```
Ethanai per neratthula mudichaanga?    ✅ namma kitta data irukku
Ippo ethanai per padikkiraanga?        ✅ irukku
NCLEX pass rate?                       🌐 BOARD kudukkuradhu, namma illa
Ethanai per velai-ku poanaanga?        ❌ antha VELAI-YE ippo nadakkala
ELA ilakku?                            ⚙️ FACULTY vaikkiraanga
```

⚠️ **Antha oru vishayam thaan indha menu-oda muzhu vadivathai mudivu
pannudhu** — ovvoru number-oda pakkathula *"idhu enga irundhu vandhadhu"*
nu sollanum. Sollaaita, Betty ellaa number-aiyum *"app poattadhu"* nu
nenappaanga, and ACEN *"saandru enga?"* nu kettaa badhil irukkaadhu.

---

## PAGUDHI 4 — 🔴 Dinesh ketta **moonu kelvi**

Doc padichuttu moonu kelvi kettaar. Moonum design-a maathurathu — so
client file-la irundhu sodhichu badhil sonnen, oohai illaama.

### 1 · **Betty eppadi submit panuvaanga?** — download-aa, portal-aa?

🟢 **Portal-la type panuvaanga.** ACEN-oda sondha file-la:

```
"the lower bound of the BOX is 2"
"Do NOT try and ENTER the % symbol"
"It would be incorrect to INPUT 90 into the FIELD"
"Section 1: General Information"
```

⚠️ **`download` · `upload` · `file` · `template` — oru vaarthai kooda illa.**

ABN-oda file pakkathula: `LOG-IN` · `SAVE & CONTINUE` · `NEXT` · *"Submit
your completed report"*. **ABN portal nu urudhi; ACEN adhe vaarthai vagai.**

🔑 So screen 3 = **copy sheet**, PDF illa. And **thappaa poanaalum nashtam
illa** — file kettaalum number ellaam sariyaana varisai-la irukkum, export
appuram serkkalaam. `Q23`-aa Betty-kitta ketturukkom.

### 2 · **Cohort thorum-aa, illa oru thadava-aa?**

🟢 **Varushathukku ORU thadava.** ACEN: *"data by **overall program type
only**"*. `cohort` nu antha file-la varave varaadhu.

```
2026 report  ->  ORU submission
                    |-- ADN-ku oru thoguppu number
                    |-- PN-ku oru thoguppu number
```

Cohort-a **koottuvom, saraasari edukka koodaadhu**:

```
sari    50 ÷ 70         = 71.43%    <- Betty-oda workbook-um idhe
thappu  (67+88) ÷ 2     = 77.5%
```

### 🔴 Inga **naan nethu solna onnu thappu** — sari pannen

Park panna code-la ipdi ezhudhinen:

> *"ADN May-la, PN August-la — ACEN-oda Jul–Jun varusham **eppovum**
> rendaiyum vera report-la poadum."*

**Thappu:**

```
2026 window:  Jul 1, 2025  ->  Jun 30, 2026
PN   Aug 2025    ulla varum
ADN  May 2026    ulla varum      <- RENDUM ORE REPORT-LA
```

Namma demo data-la **naalu graduated cohort** mattum irukku, ADN May 2026
illa — adhaala appadi therinjadhu. **Demo data-oda kuraiv, ACEN vidhi
illa.** Saadhaarana varushathula **rendu padippum ore report-la**.
`docs/_parked-ui/.../README.md`-la echarikkai ezhudhiyaachu.

### 3 · **Mudhal thadava app thorakkumbodhu screen 1-la enna?**

Client `Q8`: *"start fresh, nothing historical"*. So naaL 1-la:

```
anuppina report      onnum illa
pazhaya varusham     onnum illa
graduate aana cohort onnum illa
```

**Ore oru row** — nadappu varusham. Karanam: report year **college
uruvaakkuradhu illa**, ACEN-oda naaL kaatti uruvaakkuradhu.

❌ **Pazhaya card illa, fake history illa.** *(Kaalaila naan 2025 report-a
seed panni vechen — adhu thappu. Pudhu install-ku adhu irukkaadhu.)*

---

## PAGUDHI 5 — ✅ **Anju design mudivu — naan eduthadhu**

Naan antha anjaiyum *"Dinesh mudivu pannanum"* nu ezhudhi vechirundhen.
Dinesh:

> *"ena 5 kelvi bro again ask — enakku answer epdi therium, ne than answer
> potukanum, best answer."*

🔑 **Avar sariyaa sollraar.** Adhu ellaam **design mudivu**, avaroda vishayam
illa. Naan edukkanum, and **yen** nu ezhudhanum. Ketkura maadhiri maatti
vechadhu, mudivu edukkaama thattikkazhichadhu.

| # | Mudivu | Yen |
|---|---|---|
| 1 | Screen 1 — **varusham row** | ACEN varushathukku **oru** form. Padippu row-aa vachaa *"2026 mudinjaacha"* nu kekka row-e illa |
| 2 | Pinnani — **screen 2-ukkulle virium** | Betty 14 number-a sodhichukittu poaraanga. And completion `50` / graduates `52` **vendumendre vera** — adhe screen-la irundhaa vithyaasam therium |
| 3 | **ELA screen 2-la**, default config-la, **varusham vaariyaa** | ACEN: *"identified by the **faculty**"*. Config-la mattum irundhaa ovvoru maatramum developer velai |
| 4 | Screen 3 — **copy sheet** | Mela PAGUDHI 4 §1 |
| 5 | 🆕 **Anju illa — MOONU** | Keezhe |

---

## PAGUDHI 6 — 🆕 **Anju screen-la irundhu MOONU**

Mudivu 5-a nejamaa yosicha-bodhu **rendu page thevai illa** nu therinjadhu:

```
pinnani          ->  page illave illa, screen 2-ukkulla
archive list     ->  screen 1-e adhu thaan (draft-um submitted-um anga irukku)
archive record   ->  screen 3-oda frozen nilai, pudhu design illa
```

| | Screen | Betty enna panuvaanga |
|---|---|---|
| **1** | **Varusha list** | *"2026 enna nilai? 2025-la enna sonnom?"* |
| **2** | 🔥 **Worksheet** | Sodhikkuradhu · type panradhu · click panni pinnani paakkuradhu |
| **3** | **Sheet** — rendu nilai | **Live:** copy + anuppuradhu · **Frozen:** anuppinadha paakkuradhu |

```
#/reports/acen                  screen 1
#/reports/acen/2026/adn         screen 2
#/reports/acen/2026/preview     screen 3  live
#/reports/acen/archive/2025     screen 3  frozen
```

🔑 **Rendaavadhu list = rendaavadhu kadhavu.** Ore arai-ku rendu kadhavu
vasadhi illa — `reportsIndex.js`-la namma idhe thappai oru thadava sari
pannirukkom *(ACEN-um ABN-um `#/reports` adiyila poattadhu)*.

**Anju-la irundhu moonu.** Dinesh ketta *"clean-aa, naalu-naala"* idhu thaan.

---

## PAGUDHI 7 — 📤 Betty-kku **padhinaalu kelvi**

🆕 [`ACEN-QUESTIONS-FOR-BETTY.md`](docs/04-client-questions/ACEN-QUESTIONS-FOR-BETTY.md)
— **nera copy-paste**. Internal vishayam onnum illa: `Q` number illa, code
file peru illa, Tanglish illa.

Anju thalaippula pirichi:

```
Sending the report          2
Your expected levels (ELA)  5
Job placement               2
NCLEX results               1
Who gets counted            4
```

Moonu vishayam kavanichen:

| | |
|---|---|
| **Ovvoru pagudhikkum munnadi oru vari** | *Yen* indha kelvi nu. Udhaaranam: *"ACEN moonu number kekkudhu. Namma kitta mudhal-adhu irukku, meedhi rendu illa."* Purinjukittu badhil solluvaanga |
| **`ELA` avanga sondha vaarthai** | `Q13` badhil-la avangale *"expected level of achievement"* nu ezhudhinaanga |
| **Mudhal-la-ye solliten** | *"None of them holds up our work."* Aavalaa padra thevai illa |

⚠️ **ACEN theliva sonna edhaiyum ketkala** — on-time vidhi, number format,
`③ ≤ ② ≤ ①`, program type vaariyaa koottradhu. Ellaam avanga file-la-ye
irukku. **Kekkuradhu, namma-le kandupidikka mudiyaadha-dhu mattum.**

🔑 **`Q22` pudhu kelvi-yaa poadala — adhu number 4-aa poagudhu.** 09-09-la
*"thaniyaa anuppaadhe, adutha batch-la serthu anuppu"* nu ezhudhi irundhom;
**idhu thaan antha batch.** `OPEN-QUESTIONS.md`-la **`Sent as`** column
serthen, so avanga *"number 4"* nu sonnaa adhu `Q22` nu udane therium.

---

## PAGUDHI 8 — 🔑 Innaikku naan katthukittadhu

```
Kaalaila ketta kelvi:   "ELA enga irukkanum?"          <- IMPLEMENTATION kelvi
Ketka vendiyadhu:       "Betty indha page-la enna panuvaanga,
                         and adhu unga-kku puriyudhaa?"
```

**Rendu mudivum naan sari nu nenaikkiren.** Aana antha rendum, **oru
page-oda purpose okay aana pinnadi** varanum — munnadi illa.

⚠️ **Prototype-la idhu koodudhal mosam.** Namma vaikkura output **screen
illa — puridhal**. Anju screen sernthu vandhaa oruthar padikkave
mudiyaadhu, and antha nimisham prototype-oda velai tholaindhu poidum.

🔑 **Rendaavadhu padippinai:** design mudivu **naan edukkanum**, Dinesh
illa. Avaroda velai *"idhu sari-aa"* nu paakkuradhu. Anju kelvi-ya avar
mela thallinadhu — mudivu edukkaama thattikkazhichadhu.

---

## ⏭️ Naalaikku

**ACEN padi 1** — screen 1, varusha list. **Ore oru padi.**

Dinesh padhinaalu kelvi-ya Betty-kku anuppuvaar. **Badhil-ukku
kaathirukka thevai illa** — vandha pinnadi UI-a sari pannuvom.

---

# 📅 2026-09-16 (Day 13)

> **Moonu velai: teaching file mudichadhu · developer guide-la Setup · and
> REPORTS → Analytics anju-la anju.**
>
> 🔴 **Naalu edathula oru semester-number thappu** — Dinesh oru kelvi
> kettadhula irundhu kedaichadhu.
>
> ✅ `vite build` clean · **padhinondru check suite, ellaam pass**.

---

## PAGUDHI 1 — 🔴 Oru kelvi, naalu thappu

**Dinesh kettadhu:** *"`Used in`-la `RN 1`, `PN 1` apdina enna, epdi athu varudhu?"*

Vilakka poai, **thappa pidichen**.

```
CURRICULUM.Transition = [ ["NUR 211","BIO 220"], ["NUR 221","HUM ELE"] ]
                              ^ list-la 1-vadhu      ^ 2-vadhu

usedIn()  "list-la ethanaavadhu edam" nu ezhudhichu:
              NUR 211  ->  TR 1          🔴
#44 antha adhe semester-a          ->  "Semester 4"
```

`FIRST_SEMESTER = { Transition: 4 }` nu 09-15-la serthom. **Aaru edam antha
offset-a padikkudhu, naalu edam padikkala:**

| Edam | Nilai |
|---|---|
| `usedIn()` — `#47` Used in | 🔴 → sari |
| `pickable()` — `#46` picker reason | 🔴 → sari |
| `#16` StudentProfileHeader | 🔴 → sari *(Transition student `2 of 3` nu kaattichu)* |
| `#16` Programme journey | 🔴 → sari *(node `1 · 2 · 3`)* |

### 🔴 Anjaavadhu edam — naal mudiya mundhi kedaichadhu

Dinesh client call-ku *"Betty-kku enga kaattanum"* nu kettaar. Kaatta poara
screen-a sodhikkumbodhu:

```
#/cohorts  ->  0527 Transition
               SemesterTrack        "Semester 4"           OK
               milestone            "Advance to Sem 3"     THAPPU
```

🔴 `cohort.milestone` oru **STORED string**, and adhukku ulle oru semester
number irukku. 09-15-la `SemesterTrack` sari pannaachu, **antha label sari
pannala** — so `#/cohorts/0527-tr`-la irukkura **periya azure button**
*"Advance to Sem 3"* nu sollikittirundhadhu. Antha programme-ku **semester
3-e kidaiyaadhu**.

⚠️ **Adhu thaan Betty ezhudhina vaakkiyam** — *"0527 transition would advance
to semester four"*. Avanga sutti-kaattina antha label, avangalukku kaatta
poara screen-la, **innum thappaa irundhadhu**.

🆕 **`milestoneLabel(cohort)`** — number ippo **derive**. Stored field
*"enna vagai"* (advance / graduate) nu mattum sollum. Anju edathula
maathiyaachu: cohort list · detail button · detail note · dashboard ·
student header.

🆕 **`semesterAt(cohort, position)`** nu pudhu helper. `currentSemester()` ippo
adhaiye kooppidudhu — **rendaavadhu function ezhudhinaa, adhu thaan indha thappu
thirumba varra vazhi**.

> 💡 **Paadam:** oru array-oda **index oru semester number illa**. Rendaiyum
> ondru nu ezhudhura ovvoru edamum, indha thappu **kaathirukkum edam**.

⚠️ `#16` header thappu **Betty-oda point 7** thaan — `#9`, `#10`, `#7` moonum
sari pannikkichu, `#16` mattum vittu poanadhu.

---

## PAGUDHI 2 — 🎓 Teaching file rendu

`docs/06-Dinesh-Explantion/Setup/Programms/`

| File | Enna |
|---|---|
| 🆕 **`programdetail.md`** | `#44` + `#46` + `#45` — accordion · dashed block · pencil yen prereq-la illa · exit point band yen poachu · version timeline · moonu popup moonu alavu |
| 🆕 **`coursecatalogue.md`** | `#47` + `#48` — `Used in` = orphan velila varum · `All` lens yen poachu · type yen kekkala · `HUM ELE` vs `ELEC` |

🔑 Rendu file-lum **Dinesh-oda ovvoru call-um** ezhudhiyirukku, and **naan enga
thappu pannen** nu.

---

## PAGUDHI 3 — 🎤 Developer guide: Setup serndhadhu

`#/dev` rail-la **Setup** nu oru group, naalu child. **Ettu map aachu.**

🔴 `topics.js`-la irundha pazhaya vaakkiyam thirutthinen —
*"Setup: configuration, it follows whatever the schema settles on."*
**Adhu thappu.** Setup schema-va follow pannala; **meedhi naalu menu-um
edhukku ethiraa alakkudho adhu**.

### ⚠️ Mudhal version romba neelam — Dinesh thiruppinaar

> *"Honestly ithe developer padikka kashtama irukkum."*

**Avar sari.** Naan fold-ukku munnadi **rendu essay**, oru data-shape code
block, naalu-card table, rules grid, ezhu blocker poattirundhen. **Ellaam
unmai. Ondrum antha nimisham thevai illa.**

| | Vaarthai | Oru screen-ku |
|---|---|---|
| Munnadi | ~2,500 | perusu |
| **Ippo** | **1,381** | **345** — Cohorts guide-oda **adhe density** |

> 💡 **Guide oru document illa.** Editor thorandhu vachukittu padikkura vishayam.

---

## PAGUDHI 4 — ✅ Phase 1 audit *(Reports thavira)*

Dinesh kettaar: *"dev team build panni Betty-kku kaattinaa velai seiyumaa?"*

**Seiyum.** Naan sodhichadhu:

```
52 address render                          ondrum odaiyala, thappaa 404 illa
cohort→site · student→cohort · student→site  ellaa reference-um sari
catalogue orphan                            ondrum illa
programme strip vs course vs length          oththu poagudhu
duplicate student id                         illa
TODO · FIXME · console.log · Lorem           ondrum illa
```

🔴 **Aana rendu vishayam** — antha `NEXT ACTION`-la mela irukku: roadmap
**padhimoonu screen pinnadi**, and **ezhu screen** (Data Import 6 + Global 1)
namma pechula varave illa.

---

## PAGUDHI 5 — 📊 REPORTS: mudhalla pechu

Rendu doc, design-ku **munnadi**:

**`REPORTS.md`** — moonu submenu yen:

```
📈 Analytics   NAMMA kelvi          yaarum kekkala
🎓 ACEN        accreditation        poanaa degree madhippu poagum
🏛️ ABN         SATTAM               poanaa college moodum
```

**`ANALYTICS-PAGES.md`** — data audit panni, appuram page list:

🔴 **`#32` Enrolment As-At-Date — katta mudiyaadhu.** *"Headcount on any past
date"* kekkudhu; namma kitta **term** mattum (`Summer 2026`), **naal illa**.
Padhilaa **`Enrolment snapshot`** — *innaikku*.

🔴 **Job placement — oru field-um illa.** ACEN moonu outcome kekkudhu; moonaavadhu
data app-la engayume illa.

```
Roadmap ettu page        ->  namma ANJU
#29 Graduation rates     ->  A3-la serndhadhu
#30 Retention            ->  A2-la serndhadhu
#32 As-at-date           ->  KATTA MUDIYAADHU
#33 Filters & export     ->  page illa, PATTERN
```

---

## PAGUDHI 6 — 📈 Analytics anju-la anju

| | Screen | Route |
|---|---|---|
| **A1** | Reports home | `#/reports` |
| **A2** | Term progression | `#/reports/progression` |
| **A3** | Cohort outcomes | `#/reports/outcomes` |
| **A4** | Attrition & exits | `#/reports/attrition` |
| **A5** | Enrolment snapshot | `#/reports/enrolment` |

### 🔑 Mikka mukkiyamaana mudivu — *"generate"* nu-na enna

Naan mudhalla ninaichadhu: **live table**, filter maathina number maarum.
**Adhu thappu.**

```
June    generate     0527 RN, semester 3    32 of 34
July    oru student withdraw
Sept    adhe filter                         31 of 34
```

**Rendum sari. Aana ondru thaan avanga ANUPPINADHU.** Live table rendaavadhu
number-a mattum kaattum — so *"namma enna report panninom?"* nu oru varusham
kazhichu **badhil sollave mudiyaadhu**.

> **Generate = antha nodi-la irukkura number-a poottu vekkuradhu**, edutha
> naal-oda. `reportStore.js` — **indha product-la store pannuradhu sari-yaana
> ore edam**, and antha vaadham anga muzhusaa irukku.

### Shell ondru, report naalu

Dinesh: *"indha A2 maari thaan remaining card-kaana page, data thaan maarum."*

```
ReportWorkspace.jsx    naalu report-um IDHE use pannum
ReportResultPage.jsx   naalu report-um IDHE use pannum
TermProgressionPage    37 vari      CohortOutcomesPage   35 vari
AttritionPage          30 vari      EnrolmentPage        30 vari
```

### Dinesh-oda UI thiruthangal *(pathu-ku mela)*

| Enna sonnaar | Enna panninen |
|---|---|
| A1-la `Regulatory reports` section vendaam | Neekkiten — **sidebar-la eppove irukku**. `#44` catalogue button-oda **adhe thappu** |
| Card adi text vendaam | Scope foot poachu — *"edhu vendum"* nu kelvikku badhil illa, **vera kelvikku** badhil sollikittirundhadhu |
| Title/subtext vendaam, tab podu | `h1` poachu — `#26` card oru click munnadi sollirundhadhu |
| Tab better, light bg selected | Product-la **eppove irukkura** segmented lens (`#47`/`#15`), appuram **vella track + azure chip** |
| Dropdown vettappadudhu | 🔴 **z-index illa** — naan poatta `overflow-hidden` **clip** pannidhu. Clip aana pinnadi endha z-index-um velai seiyaadhu |
| Generate-ku loading | 420ms spinner, meedhi form-oda adhe |
| `Left, by route` puriyala | 🔴 **Neenga sari** — header-la `Left` = idadhu pakkam. **`Exits, by route`** |
| Caveat vari vendumaa | Form-la irundhu **report-ku nagarthiten** — anga oru thadava, form-la ovvoru visit-lum |

### Report-la kedaicha vishayam

- 🔴 **Programme filter-la rendu option `ADN`** nu ore peru — Transition-um Paramedic-um track illaadhadhaala. `programmeName()` use pannaama naane peru kootti irundhen
- 🔴 **`PN Embedded · Bibb · 0`** — anga antha programme **odave illa**. Ippo `—`. *Nejamaana 0* (cohort irukku, aal illa) thaan **indha table-oda mikka bayangaramaana cell**, adhu alangaara 0-oda koottathula poagakoodaadhu
- ⚠️ Ellaa rate-um **koottinadhukku appuram vaguthadhu** — rate-oda saraasari illa. 12 aal cohort-um 54 aal cohort-um ore edai aagidum

---

## 🔑 Decisions made

| # | Mudivu | Yen |
|---|---|---|
| 1 | 🔴 **`New programme` button IRUKKUM** | Neekkinaa dev team-um client-um *"antha button kidaiyaadhu"* nu nenaipaanga. *"Already exists"* varradhu **demo-oda vaal** |
| 2 | 🆕 **`semesterAt()`** — oru vidhi | Rendaavadhu function = antha thappu thirumba varra vazhi |
| 2b | 🆕 **`milestoneLabel()`** — number derive, store illa | Kai-yaala ezhudha mudiyaadha label-a **kai-yaala thappaa ezhudha mudiyaadhu** |
| 3 | **Dev guide-la Setup, naalu child** | Setup schema-va follow pannala — **meedhi naalum edhukku ethiraa alakkudho adhu** |
| 4 | **Guide kurusaa irukkanum** | *"Developer padikka kashtama irukkum"* — neelam-e adha kashtam aakkudhu |
| 5 | 📈 **Analytics anju page, ettu illa** | Moonu merge/neekku. `#32` **katta mudiyaadhu** — term date illa |
| 6 | 🔑 **Generate = frozen snapshot** | *"Namma enna report panninom"* nu badhil solla vendum. Live table adha solla mudiyaadhu |
| 7 | **Naalu report, oru shell** | Naalu thadava ezhudhina, **peru · thedhi · yaaru** moonum vera aagidum |
| 8 | **NCLEX `A3`-ku ulle**, thani page illa | Naalu row-ku oru page perusu. Rendum *"graduate aana cohort enna aachu"* |
| 9 | **A3 peru `Cohort outcomes`** | NCLEX-um ulle irukku, so *"completion"* podhaadhu |
| 10 | **Caveat report-la, form-la illa** | Form-la ovvoru visit-lum ore vaarthai = **furniture** (`#46`-oda adhe paadam) |
| 11 | **`—` vs `0`** | *"Anga odave illa"* vs *"cohort irukku, aal illa"* — rendum **vera vishayam** |
| 12 | **CSV mattum, `.xlsx` illa** | Colour · formula · pala sheet thevai illa. Excel CSV-a ore madhiri thorakkum |
| 13 | **File-la filter-um thedhi-yum** | Illaati adhu **thappaana aadhaaram**, and antha number ACEN-ku poagum |
| 14 | **Moonu demo report seed** | Archive-oda madhippe adhu **serum** nu — kaali-yaa review pannaa yaarum use pannaadha list madhiri |

---

## ⏸️ Pending / blocked

| Enna | Yaar |
|---|---|
| 🔴 **ELA target · NCLEX code enga irukkum** — ACEN/ABN-ku **kattaayam** | **Dinesh** *(naan `B` solren — ACEN report-ukkulla chinna edit)* |
| 🔴 **Padhinezhu file + `App.jsx` commit pannala** | **Dinesh** |
| 🔴 **Roadmap padhimoonu screen pinnadi** | **Dinesh** |
| ❓ **Data Import (6) + Global search (1)** — Phase 1-aa? | **Dinesh** |
| ⚠️ **Numbers pass** innum odaikkala | **Dinesh** |
| 🔬 **Padhinondru suite** scratchpad-la — repo-la vekkalaamaa | **Dinesh** |
| 📤 `designreview.md` **Section 4** Betty-kku | **Dinesh** |
| ⚠️ **ELA target faculty maathinaa developer vendum** — Betty oppukkanum | **Betty** |
| ⚠️ `#8` **evening = Stand-Alone vidhi-yaa?** | **Betty** |
| ❓ Q22 ACEN threshold | **Betty** |

---

## ⏭️ Naalaikku — **ACEN and ABN**

```
ACEN   #34–38   5 screen    Jul–Jun · Oct census · calendar year — MOONU KAALAM
ABN    #39–42   4 screen    Oct–Sep · portal · 17 module · 30 naal
```

🔴 **Mudhalla antha rendu value.** Appuram design.

# 📅 2026-09-15 (Day 12)

> **Migapperiya naal. Setup mudinjadhu, Users & Access mudinjadhu,
> Settings ratthaachu, and `#7` Betty badhil sonnadhu.**
>
> Session naduraaththiri thaandi odichu — indha entry **2026-09-15-oda velai**.
>
> 🔴 **Naalu nejamaana thappu kedaichadhu**, ellaam velai seiyumbodhu.
>
> ✅ `vite build` clean · **278 check, 0 fail**.

---

## PAGUDHI 1 — Setup muzhusaa mudinjadhu (8-la 8)

| # | Screen | Enna |
|---|---|---|
| **46** | Semester Requirements | 🔴 **Rendu thadava varainjadhu** — keezhe paaru |
| **49** | Sites List | Anju column, **eye · pencil · bin** action |
| **50** | Add / Edit Site | Moonu field, naalaavadhu **kanakku** |

### 🔑 `#46` — mudhal design thappu, Dinesh thiruppinaar

**Mudhalla:** `#44`-la *"Edit curriculum"* button, **anju semester-um ore
neram** form aagum, oru Save, adiyila sticky impact bar.

**Dinesh:** *"Indha UI admin-ku puriyaadhu and kashtama irukkum — semester
card inside add panra flow admin-ku easy and clear-aa irukkanum."*

**Avar sari.** Antha design **arudhiyaa nadakkura edit**-a (cross-semester
move) sari pannuradhukku, **thinamum nadakkura edit**-a kashtam aakkichu.

**Ippo:** ovvoru semester header-lum **pencil** → `#/setup/:id/semester/:n`
**thani page**. Save-ku munnadi **confirmation popup** — *enna asaiyum* nu.

⚠️ **Table rendu thadava varaiyala** — `SemesterTable.jsx` pirichaachu. `#44`
read-only, `#46` editable. Thani screen-oda **ore nejamaana vilai** adhu thaan.

Course-a `x` poattu neekkumbodhum **chinna confirmation** — Dinesh kettadhu.
Antha popup *"idhu vera enga padikkappadudhu"* nu sollum, illa 🔴 *"idhukku
appuram yaarume idha padikka maattaanga"* nu.

### `#49` `#50`

ABN kekkura **naalu field** — name · address · administrator · **student
count**. 🔑 **Moonu type, naalaavadhu KANAKKU** — type panna headcount **type
panna naal mattum** sari.

🔑 **Site list rendu edathula irundhadhu** — `institution.js` (**oru reader-um
illa**) and `terms.js` (oru reader). Ippo `sites.js` **ondre**.

---

## PAGUDHI 2 — 🗑️ Settings ratthu · Administration rail-la irundhu poachu

**Dinesh-oda yosanai.** Naan check panni badhil sonnen:

| # | Screen | Badhil |
|---|---|---|
| 58 Settings Home · 60 Colours · 64 Export | ✅ **Free** | |
| **62 Completion Rules** | ✅ **Muzhusaa free** | Adhoda rendu input eppove veliyeriduchu — length `#45`-la, census date cohort-la |
| **59 Institution Profile** | ⚠️ Screen poagalaam, **data poagaadhu** | NCLEX program code — ABN portal-oda adaiyaalam |
| **61 ELA Targets** | ⚠️ Screen poagalaam, **data poagaadhu** | ACEN report target illaama katta mudiyaadhu |

🔑 **Rendukkum screen vendaam, VALUE podhum** — config file-la.

🔴 **Betty-kitta oru vishayam** *(block illa)*: ELA target **faculty
vekkuradhu**, accreditation review-ku appuram maaralaam. Config-la irundhaa
antha maatram-ku **developer vendum**.

**Users & Access → Setup-ukkulla.** Rail **ezhu → aaru item**.
`#/admin/profile` ippo `shell: null` — rail-la edhuvum vilakkaadhu, and adhu
nermai: adhu account menu-la irundhu varudhu.

⚠️ Route trap thavirthaachu — `/setup/users` **programme id-aa** padikkappattirukkum.

---

## PAGUDHI 3 — Users & Access (#53–56)

🔴 **Indha module-oda mudivu: ROLE EDHAIYUM KUDUKKAADHU.**

Client **Q9a**, Betty-oda sondha vaarthai: **"Same level of access."**

Role column irukkura list **permission screen madhiriye** irukkum. Director
oruthara *"Administrative Secretary"* nu set panni, **kuraichuten** nu
nambuvaanga — **kuraikkala**, velai peru-va ezhudhiyirukkaanga.

⚠️ **Illaadha permission system, illaadhadha vida mosam** — yaaro adha
nambuvaanga.

**Rendu edathula solludhu:** `#53` thalaippukku keezhe, and `#54` role
field-oda hint-la.

**`#56` delete illa, DEACTIVATE.** Rendu varusham grade poatta secretary antha
ovvoru maatrathulum peraa irukkaanga. And **`#1` Login-la deactivated state
eppove kattiyaachu** — dialog **avanga paarkka poara vaarthaiye ottudhu**.

**Unga sondha row-la deactivate illa** — varaiyave illa, varainju marukkaama.

🔄 **Invitation thirumba vandhuduchu** — `2026-09-03` mudivu (`#4` neekki,
*"the person uses Forgot password"*) Dinesh thiruppinaar. **Aana LINK,
password illa** — `#3` eppove `?token=` ethukkudhu, so **pudhusaa edhuvum
varaiyala**.

🆕 **Monogram** — `profile.js` naalu naalaa *"#53-56 will read this"* nu
ezhudhi vechirundhadhu. Idhu antha screen.

---

## PAGUDHI 4 — 🔴 `#7` BETTY BADHIL SONNAANGA

Avanga email:

> *"This course does not count in with the five semesters, but is required for
> certain students… It's really a pre-mobility or bridge course. I'm open to
> suggestions."*

🔑 **Antha kelviye adhu mudichuduchu.** `NUR 209` **numbering-la illa** — so
adhukku appuram varra rendu semester **ADN-oda sondha naalum anjum**.

```
Munnadi   Transition = Semester 1 (NUR 209) · 2 · 3
Ippo      (6 prereq) · (NUR 209 Bridge) · Semester 4 · Semester 5
```

**`0527 Transition` ippo `Semester 4`, button `Advance to Semester 5`** —
avanga point 7-la kettadhu appadiye.

⚠️ **Naan alavai maathala** — avanga **numbering** pathi pesinaanga. Mobility
student innum **moonu term**. Cohort code · graduation term · on-time
**thodave illa**.

**Peru `Bridge`** — avanga sondha vaarthai. `209` (course number-oda mothum),
`TRANS` (programme peru-oda mothum), `semester 00` (avangale
sandhegappattaanga) — moonum thallubadi.

📤 `designreview.md`-la **Section 4** serthaachu — avanga email + namma badhil
+ naalu peru-lum yen. **Client-ku copy-paste**.

---

## PAGUDHI 5 — 🔴 Naalu nejamaana thappu

| # | Thappu | Eppadi kedaichadhu |
|---|---|---|
| 1 | **`exitPoint()` order-sensitive** — semester-la course reorder pannina exit point poidum | `#46` reorder kuduthadhaala; **mudhal check-le** |
| 2 | **`Dialog`-ku max-height illa** — neelamaana popup **melaiyum keezhaiyum** vettappadum | Dinesh `#50`-la paarthaar. Component-la sari pannaachu — **ezhu dialog-ukkum** |
| 3 | **Betty-oda #1 rendu edathula vidupattirukku** — `#43` header, Tracker filter innum *"In flight"* | `#49` kattumbodhu |
| 4 | **`usedIn()` bridge-a paakkala** — `NUR 209` `#47`-la **orphan-aa** theriyum | Pazhaya check |

---

## PAGUDHI 6 — Vilakka file · kaali programme demo

🆕 **`docs/06-Dinesh-Explantion/Setup/Programms/programslist.md`**

⚠️ **Rendu thadava ezhudhinen.** Mudhal version Dinesh-ku puriyala —
*"head suthuthu, sutham purila."* Naan **naduvula irundhu** aarambichiten.
Rendaavadhu version **zero-la irundhu**: LPN/RN → course → credit → semester →
programme → appuram thaan page.

🆕 **Kaali programme demo** — `ADN Paramedic`, `[0][0][0]`, ellaam dash.
Dinesh: *"admin oru programme create pani save pannum, name and semester all
zero — atha live UI-la irundha dev team and client-ku puriyum."*

**Avar sari** — pudhu install **antha nilaiyila thaan** aarambikkum, and adhu
**enga paakkavum mudiyaadha** nilaiyaa irundhadhu. `#43`-la *"3 semesters,
none taught yet — open it to add courses"*, `#44`-la oru Alert.

⚠️ **Demo data** — college idha odakkala. Developer antha naalu vari neekkuvaar.

---

## 🔑 Decisions made

| # | Mudivu | Yen |
|---|---|---|
| 1 | `#46` **semester-ku oru page**, mode illa | Thinamum nadakkura edit easy aaganum |
| 2 | Save-ku munnadi **confirmation popup** | Curriculum record illa — `#8` · ACEN · ABN thodum |
| 3 | `SemesterTable` **pirichaachu** | Thani screen-oda ore vilai: drift |
| 4 | Site **student count KANAKKU**, type illa | Type pannaa antha naal mattum sari |
| 5 | 🗑️ **Settings ratthu** | Naalu free, rendukku **value podhum, screen vendaam** |
| 6 | **Users & Access → Setup** | Oru page-ku oru rail section vendaam |
| 7 | 🔴 **Role = velai peru, permission illa** | Q9a *"same level of access"* |
| 8 | **Deactivate, delete illa** | Varalaaru antha aal peraa irukku |
| 9 | 🔄 **Invitation anuppuvom — LINK, password illa** | Email-la password **eppovum** irukkum |
| 10 | 🔴 **`NUR 209` = Bridge**, numbering 4-la aarambikkum | Betty badhil |
| 11 | **Alavu maaraadhu** — moonu term appadiye | Avanga numbering pathi pesinaanga |
| 12 | **Table header ellaam `bg-surface-sunk`** | `#8`-um `#10`-um eppove ippadi |
| 13 | Version history **seed client-ku theriyum** | Kaali tab-oda purpose puriyaadhu |
| 14 | Site address **dummy, dev team maathuvaanga** | Handover item |

---

## ⏸️ Pending / blocked

| Enna | Yaar |
|---|---|
| 🔴 **`New programme` button velai seiya mudiyaadhu** — ellaa serkkai-yum eppove irukku. **A** (button neekku) illa **B** (type panna vidu) | **Dinesh** |
| 📤 `designreview.md` **Section 4** thayaar — Betty-kku anuppanum | **Dinesh** |
| ⚠️ **ELA target faculty maathinaa developer vendum** — Betty oppukkanum | **Betty** |
| ⚠️ `#8` **evening = Stand-Alone vidhi-yaa?** | **Betty** |
| ❓ Q22 ACEN threshold | **Betty** |
| 🔬 **278 check** scratchpad-la — repo-la vekkalaamaa | **Dinesh** |
| 🔴 **Anju file + explain folder commit pannala** | **Dinesh** |
| ⚠️ **Setup · Users muzhusum kannaala paakkala** | **Dinesh** |

---

## ⏭️ Naalaikku — **REPORTS**

`#8` madhiri: **mudhalla pechu, appuram design.**

```
Analytics    #26–33   ~8 screen
ACEN         #34–38   ~5 screen    ELA target vendum
ABN          #39–42   ~4 screen    19 page
```

⚠️ **Rendu vishayam mudhalla:**

1. **ELA target** and **NCLEX program code** — Settings neekkumbodhu
   *"config-la, developer thaanguvaar"* nu mudivu pannom. Report-ku **antha
   rendum vendum**
2. **Numbers pass thirumba odaikkanum** — Setup-um Users-um **pudhu number**
   konduvandhirukku

---
# 📅 2026-09-12 (Day 11)

> **Design velai illa. Muzhu naalum CLIENT FEEDBACK.**
>
> Dinesh `docs/Clinet-Review/designreview.md` konduvandhaar — **Betty-oda
> paththu point**, namma share panna naalu menu-oda prototype-a paathu.
> Setup **nirutthi vechom**, #46 aarambikkala.
>
> **Vazhi:** paththaiyum ottraiyaa paakkaama, **ondru ondraa**. Ovvondrukkum —
> naan kaattuven → Dinesh mudivu → maathi, `Designer Comments:` reply. Paththu
> mudinjadhum file-a **appadiye client-ku copy-paste**.
>
> 🔴 **Rendu nejamaana thappu kedaichadhu**, rendum Betty kettadhaala mattum
> theriyudhu — ondru **mudicha semester-a "Not yet taken" nu sonnadhu**, ondru
> **avanga sondha cohort thappaana track-la irundhadhu**.
>
> ✅ `vite build` clean. Naalu commit Dinesh poattaar, **naalu file bakki**.

---

## PAGUDHI 1 — Paththu point, varisai easy → kashtam

| # | Betty | Enna aachu |
|---|---|---|
| 1 | Cohorts in Flight → **in Progress** | ✏️ **17 edam** |
| 3 | Eligible to **Apply** to Sit | ✏️ **5 edam**, ore source |
| 5 | *"belonged to more than one cohort"* — pidichadhu | ⚪ Velai illa |
| 6 | Embedded — vilakkinenaa? | 💬 Badhil |
| 4 | *"Ran before Easy Cohort"* — vilakkungo | 💬 Badhil |
| 10 | Tracker adiyila moonu status | 🗑️ **Adi muzhusaa** poachu |
| 2 | Dwayne-oda munnadi rendu semester | 🔴 **DEFECT** |
| 9 | NCLEX data enga irukkum | 💬 Badhil — Reports |
| 8 | Rendu PN Stand-alone | 🔴 **DATA THAPPU** |
| 7 | Transition semester **4** | ⏸️ **Betty badhil** |

---

## PAGUDHI 2 — 🔴 Thappu 1: *"Not yet taken"* *(#2)*

Betty: *"Dewayne Ferris-oda munnadi rendu semester grade enga?"*

**Naan mudhalla thappaa sonnen** — *"antha semester varave varaadhu"*.
`gradeRecord` adha **kaattudhu**, `state = "prior"` nu. Nejamaana prachanai
**vēra, and mōsam**:

```js
done = courses.filter(c => c.state === "passed").length   // prior ≠ passed
done > 0 ? `${done}/5 passed` : "Not yet taken"           // 🔴 inga vizhundhudhu
```

> **Ottha naalu vaarthai, rendu ethir artham:**
> *"Not yet taken"* = **innum poagala** · *"Not yet taken"* = **mudichitaar, vēra cohort-la**

Betty accordion **thirakkave illa** — **header padichaanga**, header **poi sonnadhu**.

**Moonu maatram:** header `Completed before this cohort` · icon grey → **pachai
tick** · panel-la **banner** *(enga padichaar, yen grade illa)*.

🔑 **`0/5 passed · 0 cr` nu podala** — antha credit **vēra edathula** kedaichadhu,
namma-aala **koottave mudiyaadhu**. Zero **rendaavadhu poi**.

⚠️ **Banner naalaikku poi aagum** — Easy Cohort **ullē** odina cohort-la irundhu
oruthar reinstated aanaa, grade **irukkum**. 🔴 code-la mark pannen, Betty-kitta
kettom.

---

## PAGUDHI 3 — 🔴 Thappu 2: avanga sondha cohort *(#8)*

Betty: *"Rendu PN Stand-alone. Ondru Bibb, ondru Martin, **rendum p.m.**"*

`demoData.js:17` solludhu — **moonu block avanga workbook-la irundhu**, and
`0825 PN Martin p.m.` **antha moonula ondru**. `0825 PN Martin a.m.` **namma
kandupidichadhu**.

| Cohort | Site · Sitting | Munnadi | Ippo |
|---|---|---|---|
| `1226-pn` | Bibb · p.m. | Stand-Alone | ✅ sari-yaave irundhadhu |
| **`0825-pn-pm`** ⭐ | **Martin · p.m.** | 🔴 Embedded | ✅ **Stand-Alone** |

**`#43 Programs`:** PN Stand-Alone **1 → 2 cohort**. Betty sonna *"rendu"*.

⚠️ **Oru vishayam poachu.** Antha rendu `0825` cohort *"SITTING IS THE ONLY
DISCRIMINATOR"* nu oru case-a **nirooபiccadhu** — identity chip-oda naalaavadhu
pagudhi. Ippo **track-lum vēra**, so antha case illa. **Comment-la muzhusaa
ezhudhiyaachu:** thirumba serkkanum, aana **avanga data vachu** — *"not by
keeping one of her cohorts mislabelled to make a point about our own component."*

---

## PAGUDHI 4 — 🗑️ Tracker-oda adi *(#10)*

Betty **moonu status** neekka sonnaanga. **Trap:** `ROW_STATUS_ORDER` **ondru**,
adi-la legend-um mēl-la filter-um **adhaiye** use pannuchu.

Mudhalla `LEGEND_STATUS_ORDER` (5) nu **pirichen**. Appuram **Dinesh mudivu:**
*"client sonnadhu table bottom — adi-la edhum vēnaam, dropdown mattum."* So
**`StatusLegend.jsx` DELETE**, `Drawer.jsx` poana adhē vazhi — **vaadham
`TrackerPage.jsx`-ku** thookkittu.

🔴 **Neekkumbodhu oru poi kedaichadhu.** `trackerData.js:287` sonnadhu:

> *"The chip carries its own status colour, **so it is still the legend**."*

**Thappu.** Filter oru `Select` — **label + count**, colour **illa**. Antha
vaakkiyam filter **chip-aa irundha kaalathu**; control vadivam maarina podhu
comment **maathala**. Adhu *"strip neekkuradhu paravaayilla"* nu **thappaana
aadhaaram** sollikittu irundhadhu. **Sari pannitten.**

✅ **Nejamaana aadhaaram: Notes column** — `TrackerGrid.jsx:536` ovvoru row-oda
status-a **vaarthaiyaa** print pannudhu, **screen-lum paper-lum**. Colour ippo
**rendaavadhu signal**.

---

## PAGUDHI 5 — 📄 `designreview.md` — moonu section

Dinesh-oda call: reply **chinnadhaa**, `**` symbol **vēnaam**, **question-aa**
pirikkanum.

| Section | Enna | Point |
|---|---|---|
| **1 · UI Design Changes** | *"maathiyaachu, paarunga"* | 1 · 2 · 3 · 8 · 10 |
| **2 · Our Explanations** | *"ippadi velai seiyudhu"* | 4 · 5 · 6 · 9 |
| **3 · Question for You** | *"idha sollunga"* | **7** |

🔑 **Ellaa kelviyaiyum section 3-ku** thookkinen — mudhal rendu section **summa
padikkalaam**, badhil sollavēndiyadhu **oru edam** mattum.

**Reply neelam `904 → 498` vaarthai (−45%).** Vidhi: *Betty-kku **onnu maathum**
vaakkiyam vekkanum, **namma velai** pathi pēsuna vaakkiyam neekkanum.*

🔑 **Anju kelvi-ya ondraa kuraichen** — Dinesh sonnaar *"idhu namma extra"*, and
avar sari. **Dwayne/Dewayne** *(namma sondha demo peru)*, **#10 filter**
*(avanga "bottom" nu thelivaa sonnaanga)*, **#2 naalaiku** *(Q8 = start fresh)*,
**#3 NAC exam** *(chinna vaarthai)* — **naalum neekkinen**. Meedhi **ondru**:
`#8`-oda *"evening = Stand-Alone vidhi-yaa?"* — adhu **namma ennikitta**
vishayam, **thappaanaa moonu screen thappu**.

> **Ottha alavu velai. Vēra alavu nambikkai.** Anju kelvi = *"naan paththu
> sonnen, avanga anju thirumba kekkuraanga"*. Oru kelvi = *"kavanamaa
> pannirukkaanga."*

---

## 🔑 Decisions made

| # | Mudivu | Yen |
|---|---|---|
| 1 | **Ondru ondraa**, paththum ottraiyaa illa | Dinesh: *"paththu sērndhu paakkumbodhu confusion"* |
| 2 | `in flight` **ellaa edathulum**, Setup serthu | Product-la **oru vaarthai rendu artham koodaadhu** |
| 3 | `COHORTS_IN_FLIGHT` · `CohortsInFlight.jsx` **maathala** | **Ulle irukkura peru**. 09-11-oda `nocohort` mudivu-oda adhē vazhi |
| 4 | `#2`-la **`0/5 passed` podala** | Credit **vēra edathula**. Zero **rendaavadhu poi** |
| 5 | 🔴 **`StatusLegend.jsx` DELETE**, anju chip illa | Dinesh: client *"table bottom"*. **Adi-la edhum vēnaam** |
| 6 | Neekkina file-oda **vaadham `TrackerPage.jsx`-ku** | `Drawer`→`Dialog` (09-11) adhē vidhi |
| 7 | `0825-pn-pm` → **Stand-Alone**, pudhu cohort serkkala | Betty-oda **nejamaana cohort**. Pudhu cohort **unmai sari pannaadhu** |
| 8 | `#7` **code thoda-la** | `NUR 209`-ku **enna number** nu theriyaadhu. #8 Tracker column asaiyum — **oru murai** sari pannanum |
| 9 | Reply-la `**` **vēnaam**, chinnadhaa | Client-ku **copy-paste**. Markdown symbol **tholaichal** |
| 10 | **Anju kelvi → ondru** | Naalum **namma extra**. Kelvi kammi = nambikkai jaasthi |

---

## ⏸️ Pending / blocked

| Enna | Yaar |
|---|---|
| 📤 **Doc client-ku poachu** — Betty-oda badhil-ku **kaathirukkom** | **Betty** |
| 🔴 **`#7` Transition semester 4** — badhil vandha odane. **#8 Tracker column · #9 · #10 · #7 Dashboard** asaiyum | **Betty** |
| ⚠️ **`#8`** — *evening = Stand-Alone* **vidhi-yaa?** Thappaanaa `0825-pn-am`-um thappu | **Betty** |
| 🔴 **Naalu file commit pannala** | **Dinesh** |
| ⚠️ **`#2` banner naalaikku poi aagum** — system-la irukkura cohort-la irundhu reinstated aanaa | Betty badhil |
| ⚠️ **"Sitting alone" demo case poachu** — thirumba vēnum, **avanga data vachu** | **Dinesh** |
| ⚠️ **Moonu naal-oda screen innum kannaala paakkala** (09-09 · 09-10 · 09-11) | **Dinesh** |
| ❓ Check script repo-la · page subtitle size · `#7` date live | **Dinesh** |

**Design velai block aagala** — Betty badhil varum varaikkum `#46` poalaam.
---
# 📅 2026-09-11 (Day 10)

> **Periya naal. Kaalaila sari panradhu, madhiyam katturadhu.**
>
> **Kaalaila** — rendu pending mudivu (`Drawer.jsx` poidichu · `No cohort` →
> `Not studying`), appuram **numbers pass**: demo-la irukkura ovvoru number-um
> data-la irundhu thirumba kanakku poatton. 🔴 **Aaru thappu.**
>
> **Madhiyam** — 🆕 **#57 My Profile** *(naalu version)* and ⚙️ **SETUP
> aarambichaachu**: #43 · #44 · #45 · #47 · #48, **anju screen**.
>
> 🔑 **Rendu periya IA mudivu:**
> 1 · Sidebar-la **Setup-ku moonu child** — catalogue oru programme-oda
> sondham illa, adhu **college-oda oru list**
> 2 · **#44-oda exit point DERIVE aagudhu** — hard-code illa
>
> 🔬 **Aaru test suite, 1,980 check, 0 fail.** Test **ennaiye rendu thadava**
> pidichadhu — ondru document-a nyaabagathula irundhu ezhudhinadhu, ondru
> duplicate check-a muzhusaa off vechadhu.
>
> ✅ `vite build` clean. 🔴 **Commit pannala.**

---

## PAGUDHI 1 — Rendu pending mudivu

### 1 · `Drawer.jsx` — **delete**

#14 page aana pinnadi adhukku consumer illama poachu. `Modal.jsx` 2026-09-07-la
poana adhē vazhi.

Aana mukkiyam **enna neekkinom** nu illa, **yen** nu:

> Vēlai-ya vachukkura sheet ellaame page aagiduchu — #11 · #12 · #13,
> appuram #18-oda **pannirendu event**, appuram #14. Ondru ondraa illa,
> **ondrē kaaranathukku**: indha product-la ovvoru write-um oru impact
> preview-a thookkittu varudhu, and antha preview **ACEN varaikkum** poagum.
> Andha alavu neelamaana mudivu sheet-la aagaadhu.

Antha vaadham **`Dialog.jsx`-oda thalைppu comment-la** ezhudhiyaachu, kaaranam
adhu thaan meedhi irukkura ondru — and adhu **vēlai illa, mudivu** kaatudhu
(*"indha student ippo irukkaar, idhu avanga number"*). Reports/Setup
**page-la aarambikkanum**; nejamaave *short* aana oru vēlai kedaicha,
git history-la irundhu thirumba edukkalaam.

### 2 · `No cohort` → **`Not studying`**

14 per antha lens-la, **12 per-ku thaan cohort illa**. Marcus Teague
(`0527 RN`) and Priya Nandan (`0527 Transition`) — rendu perukkum
**cohort column-la cohort theriyum**, avanga vittu poana cohort. Antha row
venumnu vechirukkom: adhu thaan cohort-oda **denominator**.

**Rendu peru irundhadhu.** *Left / unplaced* edukkala, and kaaranam idhu:

> Lens-oda **rule kazhikkiradhu** (active illa + graduated illa). Peru-um
> **kazhikkiradhu maadhiriye** irukkanum.

*Left / unplaced* innikku irukkura **rendu group-a** list pannudhu. Naalaikku
**moonaavadhu madhiri** oru aal inga vandhaa antha peru pazhasaa aagidum —
adhē thappu thaan **mudhal "Left" tab-a** kondu poachu (Georgia, Perpetua
moonu tab-lum illaama kaanaama poanaanga). *"Not studying"* **eppadi
vandhaanga** nu onnume solladhu, so pazhasaa aaga vazhiye illa.

⚙️ **`nocohort` KEY maathala** — adhu ulle irukkura peru, `matchesLens` mattum
padikkum. Screen-la onnume maaraadhu, aana aaru file-la rename varum.

🪤 **Oru chinna vishayam:** `#15`-oda empty state *"No students in
{lens}"* nu irundhadhu. *"No students in Not studying"* **vaakkiyame illa**.
Ippo `"{lens} is empty"` — naalu peyar-kum velை seiyum, quote thevaiyilla.

---

## PAGUDHI 2 — 🔢 Numbers pass *(roadmap #33)*

### Eppadi pannen — **kannaala illa, script vachu**

`esbuild` vachu data module-a bundle panni `node`-la odaichen, and **472
check** ezhudhinen. Kanna vachu paathirundhaa **onnu kooda** kedaichirukkaadhu:
ellaa number-um *sari maadhiriye* theriyudhu.

| Enna check pannen | Ethana |
|---|---|
| Dashboard stat naalu-um, avanga sondha data-oda | 7 |
| Ovvoru cohort-oda headcount · exception · reinstated, **adhoda sondha roster-oda** | ~50 |
| `TERM_HISTORY` arithmetic — `ended = started − exits − held`, and chain `next started = ended + held + joined` | ~60 |
| Licensure — `confirmed ≤ sat`, `passedFirst ≤ confirmed`, `sat ≤ nadandhavanga`, rate = `passedFirst ÷ confirmed` | 13 |
| Student lens partition, duplicate id, semester ≤ programme length | ~260 |
| Queue row-gal ovvondrum roster-oda | 8 |
| 🆕 **Enga course code sonnaalum** adhu nejamaana course-aa, and **antha student-oda curriculum-la** irukkaa | ~40 |
| Tracker row · column · exception count | 18 |

**Mudivu: 472 pass, 0 fail.** Aana adhukku munnadi —

### 🔴 Aaru thappu

| # | Enga | Enna irundhadhu | Enna irukkanum |
|---|---|---|---|
| **1** 🔴 | `#7` queue, **mudhal row** | *"earliest **Oct 2**"* · Ashley Rowe · Talia Brennan · Hollis Barnwell | *"earliest **Sep 18**"* · **Sunni Aldridge** · Ashley Rowe · Talia Brennan |
| **2** | `#7` academic row | Errol Mbeki · **BIO 201** | Errol Mbeki · **SPH 106** |
| **3** | `#7` Recent changes | Ashley Rowe · **NUR 204** | **NUR 211** |
| **4** | `#7` Recent changes | Reuben Ortiz · **NUR 210** | **NUR 221** |
| **5** | `#7` stat card | On-time completion **78%** | **77%** |
| **6** | `cohorts/demoData.js` comment | *"0825 PN p.m. … **14** students actually walked"* | **13** |

### 🔴 Thappu 1 — idhu thaan mikka mukkiyam

Anju Incomplete-oda deadline:

```
Sep 18   11 naal   Sunni Aldridge     1226 PN   NUR 113
Oct  2   25 naal   Ashley Rowe        0527 RN   NUR 211
Oct  4   27 naal   Talia Brennan      1226 RN   NUR 221
Oct  9   32 naal   Hollis Barnwell    0527 Tr   NUR 211
Oct 16   39 naal   Wren Halloway      1227 RN   NUR 113
```

Row *"earliest Oct 2"* nu sonnadhu, and Rowe · Brennan · Barnwell nu peyar
sonnadhu. **Sunni Aldridge rendu edathula-yum illa.**

> Yaaroda deadline **pathinoru naal-la** irukkodho, **avanga peyar mattum**
> antha alert-la illa. And row urgency-ya **rendu vaaram kuraichu** sonnadhu.

Idhu **product-oda ore internal alerting channel**. Inga miss aanaa,
product-la mothamaa miss aagum — bell icon illa, email illa, **idhu mattum thaan**.

⚠️ **09-07-la panna reconciliation-um idhē thappu pannirukku:** count-a
naalu-la irundhu anju-nu sari pannitu, *"the earliest deadline is Oct 2"* nu
ezhudhirukku. **Enni paakkuradhum, vaisaiyaa poduradhum vēra vēra vēlai** —
mudhaladhu mattum thaan aagirukku.

### Thappu 2–4 — course code

`NUR 204`-um `NUR 210`-um **course-ē kidaiyaadhu**. College-la **pathinanju**
course thaan irukku.

🪤 **Idhu already kandupidichirundhom** — `STUDENTS.md`-la #16 grades tab
section-la *"ezhu course name thappu"* nu ezhudhiyirukku (2026-09-08). Aana
antha fix `courses.js`-la mattum poidichu; **`dashboard/demoData.js`-ku
poagalaye.**

> **Padam:** oru thappu-oda *vagai* kandupidichaa, antha vagaiya **repo
> muzhusum** thedanum — kandupidicha antha oru file-la mattum illa.

Sari-yaana code **oohikkala** — ovvoru student-oda **sondha roster note**-la
adhu irukku, and curriculum adha **urudhi** pannudhu:

```
Ashley Rowe      0527 RN, sem 4    "NUR 211 · due Oct 2"       NUR 211 = RN sem 4  ✔
Reuben Ortiz     1226 RN, sem 5    "Unsuccessful · NUR 221"    NUR 221 = RN sem 5  ✔
Errol Mbeki      1226 PN, sem 3    "Unsuccessful · SPH 106"    SPH 106 = PN sem 3  ✔
```

**BIO 201 PN-oda semester 1** — Errol adha **rendu varusham munnadi** pass
pannirukkaar. Row sari-yaana row-dhaan (rendume nursing illaadha course), aana
**antha course fail aagi indha row varave vaaydhilla**.

Ippo check ellaa course code-aiyum **rendu vishayathukku** paakkudhu: nejamaana
course-aa, and **antha student-oda curriculum-la, avanga semester-ukkulla** irukkaa.

### Thappu 5 — `78%`

78% **edhoda-yum porundhala**. Naalu 2025 cohort-oda number:

```
0825 PN a.m.   14 / 16
0825 PN p.m.   11 / 12
0525 RN trad   36 / 54
0525 RN mob    14 / 16
               ─────── 75 / 98  =  76.5%  →  77%
```

⚠️ **Weighted, naalu percentage-oda average illa.** Average pannaa **84%** —
adhu thappu: 12 per irukkura cohort-um 54 per irukkura cohort-um samamaa
izhukkidum. **ACEN judge panra number oru average of rates illa.**

Numerator ovvondrum **census intake-la irundhu mudichavanga** — nadandhavanga
illa. 0825 PN p.m.-la **pathimoonu per nadandhaanga**, aana rendu per
reinstated joiners, avanga **sondha cohort-ku** poavaanga.

**"On-time" nu solradhu inga nyaayam-aa?** ✅ — `TERM_HISTORY`-la **entha
term-um yaaraiyum nirutthala** (`held` ellaa edathulaiyum 0), so mele ennina
ovvoruthanum **neraa poayirukkaar**. Oru `held` term serntha odane indha
figure **rendaa pirikkanum**, illaati label thappaagidum. Adhu comment-la
ezhudhiyaachu.

### Thappu 6 — `14` vs `13`

`cohorts/demoData.js`-oda thalைppu comment *"0825 PN p.m. reads 11 of 12 while
14 students actually walked"* nu sonnadhu. `TERM_HISTORY` **13** solludhu —
census 12, sem 1-la oruthar withdrew, sem 2-la rendu reinstated joiners.
status.md-la irukkura namma sondha worked example-um **13** thaan.

---

## PAGUDHI 3 — Doc-la irundha stale number

Code sari pannina pinnadi, **adhē number-a doc-la** thedinen. DASHBOARD.md
**reconciliation-ukku munnadi irundha நிலைமையில்** irundhadhu:

| Enga | Irundhadhu | Ippo |
|---|---|---|
| Wireframe | `160` · `78%` · queue `(5)` · *"4 Incompletes … 6 days"* | `158` · `77%` · `(6)` · *"5 Incompletes · Oct 2"* → **Sep 18** |
| Wireframe date | *Thursday, 4 September 2026* | *Monday, September 7, 2026* — demo-oda `TODAY` |
| §2.1 | Active `160` · *of 172 at census* | `158` · *of 175* |
| §2.2 | *3 graduate in December* | *2* — `Graduate` milestone **rendu** mattum |
| §2.4 | `78%`, formula illa | `77%`, **muzhu arithmetic-oda** |
| §3 row 1 · 2 | *"4 Incomplete … 7 days"* · *"11 days open"* | sari pannaachu |
| `AdvanceExplain.md` · `GraduateExplain.md` · `DineshExplain.md` | `NUR 204` · `NUR 210` | `NUR 211` · `NUR 221` |
| `Dashboardteaching.md` | `78%` | `77%` |
| `CohortsTable.jsx` comment | *"160, of 172 at census"* | *"158, of 175"* |
| `StudentIdentity.jsx` comment | *"a 239-student list"* | **251** — 239 roster-oda sum, list illa |
| `dev/DashboardGuide.jsx` · `topics.js` | `78%` | `77%` |

### 🗺️ `DESIGN-ROADMAP.md` — **onnume mark aagala**

Roadmap *"4 / 59"* nu sonnadhu, and **#8 · #15 · #16 · #17 · #18 ellaam ⬜**
nu irundhadhu — ellaame build aana pinnadi-yum. #10 `🟡`, aana adhoda sondha
note *"COMPLETE"* nu solludhu.

Ippo **16 / 59**, ovvoru row-kum build note-oda. #17 `Modal` → **Page**,
#18 `Status Change Drawer · Drawer ×12` → **Status Change · Page**.

⚠️ **status.md-la `23 done` nu irundhadhu.** Roadmap-oda row-a ennittu paathaa
**16** thaan varudhu: Auth 3 + Shell 1 + #7 + #8 + Cohorts 6 + Students 4.
**23 edhula irundhu vandhudhu-nu theriyala** — 16-ku maathiyaachu, ennina
vidham-um ezhudhiyaachu. Dinesh, nee 23 nu ennumbodhu vēra edhaiyaavadhu
serthu ennirundhaa sollu.

---
---

## PAGUDHI 4 — 🆕 #57 My Profile *(+ Change password popup)*

`#/admin/profile`. Account menu vazhiyaa varum.

### 🔴 Naalu version — moonu thadava thooki erinjaachu

| | Enna irundhadhu | Yen thoathadhu |
|---|---|---|
| **v1** | Rendu card, 720px column, ovvondrukkum sondha Save | Rendu card *"ivai samam"* nu sonnadhu — aana peyar maathuradhum password maathuradhum **ottha velai illa**. 1440-la 720px **layout panname illa** nu padichadhu |
| **v2** | Oru full-width card, ulle hairline-la pirichu | 🔴 Dinesh: *"very worst layout and wireframe feel."* Sari. Kaaranam `AppShell`-oda sondha note-la: *"every screen became a **box of boxes** with no room left to say which part mattered."* Naan adhaiye page alavula thirumba katti-ten |
| **v3** | Moonu thani panel, aside valadhu pakkam | Dinesh: *"lots of border border border, less border type design"* — moonu outer border, naduvula 24px |
| **v4** ✅ | Identity card **idadhu**, record **valadhu**, **rendu border mattum** | |

### Enna kathukiten

> **Wireframe-nu solradhu** — edhuvum edhaiyum vida mukkiyam illaadha oru padam. Anju grey rectangle ottha edai-la, ovvondrilum oru paragraph. Adhu thaan v2.

### v4-oda mudivugal

| | |
|---|---|
| **Identity idadhu, record valadhu** | #11/#17-oda edhir. Anga aside **nee kattikittu irukkura record-a** preview pannum, so adhu **pinnadi** varum. Inga card **page-oda subject** — profile-la subject **mudhalla** |
| **Card draft-a kaattum** | Valadhu pakkam peyar type pannaa **card udane maarum**. Photo · peyar · email **oru transaction**, adhaan Save-um antha card-le |
| 🎨 **`identity-surface`** | `index.css`-la pudhu `@utility`. `hero-surface`/`rail-surface`-oda **adhe rendu-layer recipe** — azure-400 bloom + azure-50 → white wash. **Oru linear gradient podhaadhu**, 360px-la band-aa theriyum. 🔑 Wash **card-oda sondha vellai-la mudiyudhu**, so **keezhe hairline thevaiyilla** — seam thaanaave moodikkum |
| **Role read-only** | Q9a: role-ku access illa, adhu oru **job title**. #55 adha sotthaa vekkanum |
| **Password popup-la** | `Dialog.jsx`-oda *"short and consequential"* test-a **nejamaave thaandina rendaavadhu vishayam**. Moonu field, oru checklist, 448px-la muzhusaa varum |

### 🔴 Rendu defect

**1 · `Change password` → `#/forgot-password`-ku poyittu irundhadhu.** Adhu **thodaraadha saavi** path — email ketkum, link anuppum, kaaranam antha aal yaar nu **nirubikka vera vazhi illa**. Sign in aagi irukkuravan **already nirubichaachu**. Ippo `#/admin/profile?section=password`.

**2 · Photo/peyar maathina header maaraadhu.** `session.js` oru **module constant** — re-render aagaadhu. Page-la pudhu photo, header-la pazhasu, **ettu pixel idaiveli-la**. 🆕 `config/profile.js` — `useSyncExternalStore` *(React-oda sondhadhu, dependency illa)* + sessionStorage.

### Pudhu file

```
src/config/profile.js                      live profile store
src/components/auth/passwordRules.jsx      #3-um #57-um pagirum policy
src/screens/admin/MyProfilePage.jsx        #57
src/screens/admin/ChangePasswordDialog.jsx popup
```

`Dialog.jsx`-ku **`size="lg"`** serthaachu, and **header ippo `surface-sunk` + hairline** — footer-oda adhe jodi. Panel ippo **sunk / white / sunk**.

---

## PAGUDHI 5 — ⚙️ SETUP: **anju screen**

Mudhalla **purinjukkura file** — [`docs/05-pages-explanation/Setup/PROGRAMS.md`](docs/05-pages-explanation/Setup/PROGRAMS.md). Dinesh kelvi: *"indha menu edhukku, yaaru use panuvaanga, munnadi mudinja naalu menu-kkooda eppadi serum?"*

🔑 **Badhil: Setup MELE irukku.** Antha naalu menu Setup-ku edhuvum kudukkala — **Setup thaan avangalukku kudukkudhu**. Ippo `terms.js`/`courses.js`-la **hard-code** aagirukkura value-ye Setup **record-aa** aakkum.

### 🅒 Step 0 — `CourseIdentity` primitive

`StudentIdentity`-oda Setup version. **Moonu screen** use pannum (#47 · #44 · #46), so moonum thani-thaniyaa kandupidikkaadhu. Code mudhalla mono-la; **nursing marked, academic illa** — #8-oda column header vidhi, *onnu mattum thaan fail aanaa vilaivu maathudhu*.

### 📋 #47 Course Catalogue

**Indha app-la rows invent pannaadha ore screen.** Pathinanju course, avanga document-la irundhu.

🔥 **Header avanga document-e** — `Contact hours per week` nu span aana thalaippu, adhukku keezhe theory / lab / clinical / weekly. Avanga aaru curriculum table-um adhe shape.

🆕 **Contact hours `courses.js`-la serthaachu** — theory · lab · clinical, avanga PDF-la irundhu. **Weekly store pannala, kanakku poadudhu** — and **15-lum avanga printed number-oda porundhudhu**.

**"Used in" column derive aagudhu** (`CURRICULUM`-la irundhu) — so #8-oda grid-oda **marupada mudiyaadhu**. Orphan course-um idhu thaan kaattum.

**All lens neekkiyaachu** (Dinesh) — #15-la 09-08-la panna adhe deletion. ⚠️ Aana **inga adhukku oru vilai irundhadhu**: Nursing lens-la *"microbiology"* thedunaa onnume varaadhu, BIO 220 innoru segment-la. Empty state ippo **antha pakkathai peyar solli** button kudukkum.

### ✏️ #48 Add / Edit Course

🔑 **Type-a kekkave illa.** Badhil `NUR` prefix-la irukku. Ketta, **prefix ondru sollum dropdown ondru sollum** nu oru record varum, and #8-oda cell colour-ku **rendu source**. Form derive panni **enna derive pannadho solludhu** — `NUP 112` type pannaa *"academic"* nu udane kaattum.

**Moonu step** (Dinesh): form → **confirm** → done. Confirm **form-a echo pannala** — **kandupidicha vishayathai** kaattudhu (type · pass mark · weekly). *"Ezhudhinadhai thirumba padi"* nu solradhu payanillaadha confirmation.

🔴 **Rendu defect test pidichadhu:**
- `HUM ELE` shape check-a **thaandiduchu** — regex `[A-Z0-9]{3}` nu thalarvaa irundhadhu. **Namma sondhamaa kandupidicha code-e** flag pannaadha check onnume check pannala. Ippo `\d{3}`
- **Edit-la duplicate check muzhusaa off** irundhadhu — `NUR 211` thirandhu `NUR 221` nu maathina thaandi poidum. Ippo dialog **edhula thorandhadho** adhoda oppidum

✅ **ABN verify pannaachu** — description **must**, avanga sondha vaarthai: *"...and Course Description for courses WITH EXCEPTION OF ELECTIVE COURSES."*
🆕 Adhe paragraph elective row-aiyum solludhu: **`ELEC` · `Humanities` · `Miscellaneous Electives`** — namma `HUM ELE` **illa**. `HUM ELE` curriculum pakkam, `ELEC` report pakkam.

### 📚 #43 Programs List

**Anju row, moonu illa.** Page list *"ADN Traditional, ADN Mobility, PN Stand-Alone"* nu sonnadhu; **PN Embedded** (moonu cohort) and **Transition** (ondru odudhu) vittupoachu.

🔑 **Semester strip** — programme-a *"3 semesters"* nu solli puriya vaikka mudiyaadhu; **moonu programme moonum** "3 semesters" nu irukkum, aana ondrum ottha maadhiri illa.

```
ADN Traditional   ③④③②②           anju, mudhalle bhaaram
PN Embedded       ③④③             ADN-oda mudhal moonu, appadiye
ADN Mobility      ⟨6 pre⟩· ①②②     prereq block veliye, appuram moonu
```

🔴 **Indha page kandupidichadhu:** `RN + Mobility` and `Transition` — **ottha curriculum, ottha neelam**. Q2: *"Transition and Mobility are the same thing."* #9 rendaiyum vaarangalaa kaattittu irundhadhu, aana **cohort list cohort-a kaattum** — inga **programme thaan row**, adhaan theriyudhu.

*(Mudhal version PN Embedded/Stand-Alone-aiyum flag pannichu — thappu. Avai ottha curriculum, aana **adhu thaan avanga vilakkam**. Test pidichadhu.)*

### 🔥 #44 Program Detail — module-oda idhayam

Avanga curriculum table-gal, **accordion**-aa, ovvondrukkum **Total row kanakku poattu**.

🔑 **PN exit point DERIVE aagudhu.** *"ADN semester 3-ku appuram"* nu hard-code panna mudiyum. Panname illa — `exitPoint()` **oru kelvi** kekkudhu:

> Indha programme-oda **mudhal N semester**, vera oru programme-oda **muzhu curriculum-aa** irukkaa?

ADN-oda mudhal moonu **PN-oda muzhusum**. So marker **curriculum solradhaala** varudhu, and #46-la semester maathina **adhuvaave nagarum**.

**Prerequisite number-podda block-ukku veliye** — avanga document adha **programme aarambikkaradhukku munnadi** vekkudhu, and **ACEN antha length-a vachu thaan** on-time alakkum.

**Version history tab kaali** — aana kaaranam-oda: *pazhaya curriculum-la graduate aana cohort-a pazhaya-dhaiye vachu thaan alakkanum*.

### ➕ #45 Add / Edit Program

🔑 **Page list-oda anju field nejamaave naalu.** *"Number of semesters"* and *"advertised length in terms"* **ottha number** — rendu field-aa ketta adhu thaan verupada oru vazhi. Antha oru number: cohort code (#11) · expected graduation · on-time (#13) · Tracker column (#8).

**Peru kekkala, derive** (type + track). **Track free text illa** — *"Stand Alone"* / *"Stand-Alone"* nu rendu programme oru curriculum-oda varum, adhe thappu #43 already kandupidichadhu.

### 🔴 Sidebar pirinjadhu — Dinesh-oda call

Page list `Programs & Curriculum` nu **oru child**, catalogue adhukkulla. **Katti paathaa velai seiyala:**

- Catalogue-ku **sondha address illa**, so ovvoru Program Detail page-lum oru button vandhadhu
- Antha button *"indha programme-ku oru catalogue irukku"* nu sonnadhu
- **Adhu illa.** Catalogue **college-oda oru list** — anju programme-um adhula irundhu **point** pannum

```
Setup
├── Programs            #/setup
├── Course catalogue    #/setup/courses
└── Sites               #/setup/sites
```

**Onnukkulla onnu illaadha rendu vishayathukku rendu vari.** `QUICK-SCREEN-LIST` Part 1-la `⚠️ AMENDED` nu pathivu pannaachu, muzhu vaadham `navigation.js`-la.

### ⚠️ Innoru defect — route

`/setup/:id/:tab?` **`/setup/sites` placeholder-a vizhungiyadhu** — Sites click pannaa *"programme could not be found"* vandhirukkum. Literal route serthu sari pannaachu.

---

## PAGUDHI 6 — 🎨 Design system-la moonu maatram

**Idhu moonum ella screen-kum poagum**, so thirumba paakkanum.

| Enna | Engellaam |
|---|---|
| **Input border oru padi light** (`fieldClass` + `TextField`) | #11 · #13 · #17 · #18 · #57 · Login · Forgot · Reset · **ellaa Select-um** |
| **Dialog header `surface-sunk` + hairline** | Ellaa dialog-um. Panel ippo **sunk / white / sunk** |
| 🆕 **`Dialog size="lg"`** (672px) | #48 · #45. Theory·Lab·Clinical **oru vari-la** varanum |

⚠️ Border light aana podhu **oru number** sonnen: kaali field **vellai mele vellai**, so border mattum thaan control-a varaiyudhu. slate-200 **1.17:1**, slate-100 **1.07:1** — **rendumae** WCAG 1.4.11-oda 3:1-a thaandala. **Pudhu prachanai illa, irukkura kurai-ya konjam kootudhu.** Focus · invalid · hover ellaam strong-aa irukku, and ovvoru field-kum **nirandhara label** irukku.

---

## 🔬 Test — **1,980 check, 0 fail**

| Suite | Enna paakkudhu |
|---|---|
| `numbers` 472 | Innikku kaalaila panna numbers pass |
| `nav` 142 | Sidebar — spec, wiring, href, `activeNavId`, child mark |
| `catalogue` 703 | **15 course-um avanga PDF-oda**, and avanga **semester total namma data-la irundhu thirumba varudhu** |
| `courseform` 342 | Duplicate · type derive · shape · edit round-trip |
| `programmes` 106 | Anju row, length · curriculum · cohort · student ellaam sondha module-oda |
| `programdetail` 215 | **Ovvoru semester total-um document-oda**, `Program Totals` row, exit point |

🔴 **Test ennaiye pidichadhu:** ADN semester 3-oda total-a **nyaabagathula irundhu** `13│9│3│12│24` nu ezhudhinen. Document `13│9│0│12│21` — **antha semester-la lab-e illa**. **App sari, test thappu.** Comment-la pathivu pannen: *"read the source, do not remember it."*

---
## 🔑 Decisions made

| # | Mudivu | Yen |
|---|---|---|
| 1 | **`Drawer.jsx` delete** | Consumer illa, and adhoda vagai-ye (velai vachukkura sheet) indha product-la thoathu poidichu |
| 2 | **Vaadham `Dialog.jsx`-la vekkanum**, `Drawer`-oda kooda poagakkoodaadhu | Neekkina file-oda paadam neekkapadakkoodaadhu |
| 3 | **`Not studying`**, `Left / unplaced` illa | Rule kazhikkiradhu, so peru-um. Enumerate pannina peru pazhasaa aagum |
| 4 | **`nocohort` key maathala** | Ulle irukkura peru. Rename = aaru file, screen-la onnume maaraadhu |
| 5 | **Completion weighted, average illa** | 12 per-um 54 per-um samamaa izhukka koodaadhu |
| 6 | **`77%` hard-code, derive illa** | `cohorts/demoData.js` `dashboard/demoData.js`-a import pannudhu — derive pannaa **circular import** |
| 7 | **Course code check-a script-la nirandharam-aa vekkanum** | Idhe vagai thappu **rendaavadhu thadava** vandhadhu |
| 8 | **Roadmap-oda status column-a nambakkoodaadhu** | Anju screen build aagi **moonu naal** kazhichum ⬜ nu irundhadhu |
| 9 | **#57-la identity idadhu, record valadhu** | #11/#17-oda edhir, and kaaranam irukku: anga aside **record-a preview** pannum so pinnadi varum; inga card **page-oda subject**, so mudhalla |
| 10 | **Password popup-la, page-la illa** | Peyar maathuradhum password maathuradhum **ottha velai illa**. `Dialog`-oda *"short and consequential"* test-a nejamaave thaandudhu |
| 11 | **`identity-surface` `index.css`-la, page-la illa** | `hero-surface`/`rail-surface`-oda adhe recipe. Gradient card-oda vellai-la mudiyudhu, so **oru hairline kammi** |
| 12 | 🔑 **Course type-a kekkave koodaadhu** | `NUR` prefix-e vidhi. Ketta prefix ondru dropdown ondru sollum, and #8-oda cell colour-ku **rendu source** |
| 13 | 🔑 **Exit point derive, hard-code illa** | *"Mudhal N semester vera programme-oda muzhusaa irukkaa?"* — #46 curriculum maathina **adhuvaave nagarum** |
| 14 | **#45-la length oru field, rendu illa** | *"Semesters"*-um *"advertised length"*-um ottha number. Rendu field = rendu badhil, and ACEN-ku vera Tracker-ku vera |
| 15 | 🔴 **Sidebar-la Setup-ku moonu child** | Catalogue oru programme-oda **sondham illa** — college-oda oru list. Onnukkulla onnu illaadha rendu vishayathukku **rendu vari** |
| 16 | **Confirm step form-a echo pannaadhu** | Kandupidicha vishayathai kaattum — type · pass mark · weekly. *"Ezhudhinadhai thirumba padi"* nu solradhu payanillaadha confirmation |
| 17 | **Input border oru padi light** | Dinesh-oda call. ⚠️ Number sollittu panniten — kaali field-oda border **1.17:1 → 1.07:1**, rendumae 3:1-a thaandala |

---

## ⏸️ Pending / blocked

| Enna | Yaar |
|---|---|
| 🔴 **INNAIKKU ONNUME COMMIT PANNALA** — ettu naal velai uncommitted | **Dinesh** sonna odane podiren |
| ⚠️ **Moonu naal-oda screen kannaala paakkanum** (09-09 + 09-10 + 09-11) | **Dinesh** |
| 🆕 **#47-oda "Used in" chip (`RN 4` `TR 2`) — #44-ku link pannalaamaa?** Rendu menu thani aana pinnadi, idhu thaan **ore** thevai padura cross-link | **Dinesh** |
| 🆕 **Meedhi ezhu page subtitle `text-sm`-ku maathavaa?** Ippo #47 mattum 13.5px, meedhi 12px — **porundhaadhu** | **Dinesh** |
| ❓ **Check script-a repo-la vekkalaamaa?** Ippo scratchpad-la, **aaru suite 1,980 check**. `npm run check` nu podalaam | **Dinesh** |
| ⚠️ **`#7`-oda date live, meedhi frozen.** `new Date()` vs `TODAY = 2026-09-07`. Indha maasam prachanai illa, December-la thirandhaa vidhyaasam theriyum | **Dinesh** |
| ❓ status.md-la irundha **`23 done`** edhula irundhu vandhudhu | **Dinesh** |
| ⚠️ **#46-oda vagai open** — page list *drawer* solludhu, `Drawer.jsx` poidichu. **#44-ukkulla inline** nu thonudhu | **Dinesh** |
| 📤 **Client-ku moonu kelvi** — Q22 ACEN threshold · **course description enga irukku** (15-la ondrukkum illa, ABN kekkum) · **Humanity elective-ku code irukkaa** | Client. **Onnume block pannaadhu** |

**Blocked-aa irukkuradhu onnume illa.**

---

# 📅 2026-09-10 (Day 9)

> **Rendu vishayam.** #14 **drawer-la irundhu PAGE** aachu — module-la kadaisi
> drawer poidichu. And **pudhusaa oru vishayam**: `#/dev`, product-ku veLiye
> oru **Developer guide**, naalu menu-kkum varaiyappatta map.
>
> 🔴 **Antha guide-oda mudhal version-a naan thooki erinjen.** Dinesh:
> *"suthma puriyathu… ithu physics subject maari"*. Avar sonnadhu correct,
> and antha kaaranam indha naal-oda mikka mukkiyamaana paadam.
>
> ✅ Ellaame commit aagiduchu — working tree clean.

---

## PAGUDHI 1 — #14 Add Students: **drawer → PAGE**

Module-oda kadaisi drawer. #11 · #12 · #13 ellaam idhe vazhiyaa poidichu, and
vidhi ondrudhaan:

> **Drawer-oda interruption-ku vilai irukku. Decision SHORT-aa irundhaa mattum
> adhu worth.**

#14 short illa: **permanent membership choice** + pool search + multi-select +
per-student entry semester + **regulatory denominator-a nagarthura impact
preview**. 520px sheet-la ellaame oru box-ukkulla scroll aagum — and adhu
nagarthura **rendu headcount-um** kooda scroll aagi maraiyum. Adhaavadhu
*theра vendiya edam-um, vilaivu paakka vendiya edam-um rendu vera scroll
position*. **Antha thappu thaan indha screen thaduka vandhadhu.**

### Enna kedaichadhu — page aana pinnadi

| Enna | Vivaram |
|---|---|
| **Sticky aside** | #12/#13 madhiri — count · arithmetic · commit **epavum** thiraiyila |
| **URL** | `#/cohorts/:id/add-students` — link anuppalaam, refresh thaangum, Back velila kondu varum |
| **Table** | Pool ippo **column**. *"From 0526 RN · left Sem 2 · tested through 2"* — moonu wrap aana line **moonu column** aachu |
| 🔥 **Step 3** | Drawer-ku edame illa. Keezhe |
| **Select all** | Q8 — client-ku history illa, so go-live-nnaa **vaaram kanakkula** student ஏற்றuvaanga |

Moonu **numbered step**, wizard illa — ella step-um thurandhe. Student select
panna pinnadi door maathuradhu oru **sagaja correction**; adha "back"-ku
pinnadi maraikkuradhu adha **velை-yaa** aakkidum.

### 🔥 Step 3 — per-student entry semester *(Q7)*

Drawer-la **motha selection-ukkum oru** control. Adhu **width kaaranamaa vandha
compromise**, and adhu **thappu** — entry semester oru **manushan** pathina
fact, oru **batch** pathinadhu illa.

```
default  =  testedThrough == null
              ? cohort.semester
              : min(testedThrough + 1, cohort.semester)
```

Q7: reinstatement exam pass pannaa antha semester **complete aagiduchu**. Oru
naal-la reinstate aagura rendu per **sagajamaa vera vera semester-la**
nuzhaivaanga. Testing-a thaandi select pannalaam — **Director-oda mudivu** —
aana antha row-la **mancha vaarthai-la sollidum**.

### Pudhu file, and oru neekkam

```
src/screens/cohorts/
├── AddStudentsPage.jsx    🆕  #14, page-aa
├── cohortAdds.js          🆕  serthadhu #10-ku eppadi poagudhu
└── AddStudentsDrawer.jsx  ❌  neekkiyaachu
```

`cohortAdds.js` yen thani module: #14 ippo **navigate** pannudhu, so #10
**remount** aagum — `setState` velை seiyaadhu. `sessionStorage` vazhiyaa,
#12/#13 already use panra adhe channel.

⚠️ **`Drawer.jsx`-ku ippo consumer illa.** `Modal.jsx`-a delete panna adhe
kaaranam idhukkum poruththum. **Naan neekkala** — Dinesh mudivu edukka
vendiyadhu.

### 🔴 DEFECT — `<StrictMode>` state initializer-a **rendu thadava** kootudhu

#12/#13-oda confirmation message ippadi irundhadhu:

```js
useState(() => { const raw = read(); remove(); return raw; })
```

Mudhal call message-a eduthu **delete** pannum · rendaavadhu `null`
thiruppum · React **rendaavadhadha** vachukkum.

> **Adhaavadhu Advance/Graduate confirmation production build-la varum,
> `npm run dev`-la varaadhu** — and namma review panradhe dev-la thaan.

🔧 **Read pure, clear oru effect.** #14-kkum #12/#13-kkum sari pannaachu.
`cohortAdds.js`-la muzhu note.

### Innoru chinna vishayam

`TODAY` #14-la rendaavadhu thadava hard-code aagirundhadhu. Ippo
`timeline.js`-la irundhu import — `timeline.js`-oda note **#16-la irundhu**
adha pathi sollikittu irundhadhu, ippo mudinjadhu.

---

## PAGUDHI 2 — 🎤 `#/dev` — **Developer guide** 🆕

Dinesh-oda kēlvi: *"developers auth flow, and first menus start pana poranga —
naan evlo sonaalum puriyaathu. Indha project UI enakke confusion aa iruku."*

### Enga irukku, and yen anga

**Profile photo → dropdown → Sign out-ku keezhe.** Header-la button **illa**.

> Client **idhe prototype** thirakkuraanga. Header-la label pota button-a
> avanga **design review naduvula** thattuvaanga, and anga irukkuradhu internal
> schema and open question — **screen pathi peசura pechula sattham**.

Build-la **appadiye irukkum**, demo-ku munnadi neekka maattom (Dinesh-oda
mudivu). Ovvoru handover-ku munnadi thirumba serkka vendiya guide-nnaa, adhu
**thevaippadura antha oru nerathula pazhasaa** irukkum.

### Shell illa, canvas

App shell **illave illa** — #8 full view madhiri, muzhu window. Idhu
product-ukkulla irukkura page illa; app-oda rail podhu *"idhu app-oda oru
part"* nu solli vidum.

**Dot grid on white** — ellorum *"velை seiyura mesai, mudincha page illa"* nu
padikkura oru convention. Adhu thaan sari: idhu **thiruthapadura padam**.

Canvas **full width**, **32px padding**. Rail-la `← Back to the app` + **peyar
mattum** — screen number neekkiyaachu (`#7`, `#9–14`): **adhu namma** page
list-la irundhu varudhu, devs-ku adhu **theriyaadha oru code**.

### 🔴 MUDHAL VERSION THOATHADHU — and idhu thaan indha naal-oda paadam

Naan mudhalla ovvoru menu-vaiyum **anju abstract block**-aa organise pannen:
*Purpose · Screens & routes · Data · Flow · Rules & arithmetic* — formula,
client question number (`Q13`, `Q20`), function peru (`rowTone precedence`).

Dinesh: **"suthma puriyathu bro — ithu physics subject maari."**

**Yen thoathadhu:**

> Naan **namma model**-a vachu organise pannen, **avanga velை**-ya vachu illa.
>
> Oru developer indha guide-a thirakkumbodhu avar **oru SCREEN kattа** poraar.
> Avaroda mananela irukkuradhu **screen** — indha box, appuram andha panel.
> *"Block 3: Data"* nu kuduthaa, avar **kaanaadha oru screen-ku** antha
> abstraction-a thirumba map pannanum. Kathukkuradhukku munnadi **rendu
> translation**.
>
> Adhu podhaadhunu `Q13` `Q20` — **namakku mattum** artham. Devs namma question
> log padikkalaye. Adhu vilakkam illa, **avanga-kitta illaadha oru
> document-oda reference**.

### Enna badhilaa vandhadhu — **wireframe + number**

Ulagathula **pazhaya, ellorukkum puriyura** handover format. Screen-a varai.
Part-a number podu. Ovvoru number-aiyum vilakku.

Ovvoru part-um **adhe moonu vari, adhe varisai**:

| | |
|---|---|
| **Data** | Data enga irundhu varudhu |
| **Click** | Click pannaa enga poagum |
| **Careful** | Theriyaadha oru vishayam — **irundhaa mattum** |

Rendu part padicha odane, moonaavadhu part-la **label-ye padikka maattaanga**.

Sketch **idadhu pakkam ottikkum** (`sticky`), number-oda vilakkam valadhu
pakkam scroll aagum — number 4 edha kaattudhu nu **nyaabagam vekka
vendiyadhilla**. Antha oru vishayathukkaaga thaan canvas full width.

⚠️ **Edhuvum LAYOUT-a describe pannaadhu.** Layout vaaram-thoRum maarum;
oru panel-a edhu ஊட்டுdho adhu maaraadhu. Sketch **venumnu grey-aa**
varainjirukku — nejamaana screen maadhiri theriya aarambichaa, devs adha
layout spec-aa padippaanga.

### Naalu topic, ovvondrum vera shape

| Topic | Adhoda sondha padam |
|---|---|
| **Dashboard** | *"Idhu **onnum ezhudhaadhu**"* — anju part, ellaame vera edathula irundhu padikkudhu. **Mudhalla idhu** — index-a padikkiradhu maadhiri |
| **Progression Tracker** | 🎨 **Aaru step (Excel) vs rendu step (#8)**. Oru paarvai-la muzhu screen-oda kaaranam |
| **Cohorts** | 🎨 **0825 PN p.m.** — client-oda sondha cohort, sondha number. Aaru screen **accordion**-aa |
| **Students** | 🎨 **Marcus Teague-oda payanam** + panniru event **status colour**-oda |

### 🔥 Cohorts — worked example

Nee ketta kelvi *"reinstated student count varuvaanaa, illa enga povaan"* —
antha badhil **client-oda sondha number**-la irukku:

```
Semester 1   Started 12    1 withdrew     Ended 11     92%
   │  11 thodarraanga  +  RENDU per reinstatement-la
Semester 2   Started 13    —              Ended 13    100%
Semester 3   Started 13    —              Ended 13    100%
   ▼
GRADUATION   13 per nadanthaanga
             Completion rate   11 ÷ 12 = 92%
```

> **13 nadanthaanga. Rate 11 nu solludhu. Idhu thaan muzhu module.**
> Antha rendu per **avanga original cohort-ku** poagum. So ovvoru
> student-kum **rendu cohort** nyaabagam vekkanum.

Aaru screen **accordion**-aa (`<details>`, React state illa — **Ctrl+F**-la
browser thaanaave thirakkum). Moodi irukkumbodhu **antha aaru thalaippe flow**.

### 🔥 Students — and idhu-vum **rendaavadhu version**

Marcus Teague-oda payanam, ovvoru event-ku appuram avar **endha list lens**-la
poagraar nu column-oda. Panniru event **moonu group**-la, ovvondrukkum
**`BECOMES` status chip** — `STATUS_TOKENS` import pannirukken, so guide-la
paakkura colour **app-la irukkura adhe colour**.

🔴 **Rendu section thirumba ezhudhinen** — Dinesh: *"first 3 section suthma
purila, kolapputhu"*:

| Munnadi | Ippo |
|---|---|
| *"What makes an event available"* — **ettu abstract kelvi** | *"Which of the twelve you actually see"* — **oru saadhaarana student**-la aarambichu, **naalu real moment**, ovvondrilum **enna maarudhu** mattum |
| *"After you record one"* — **rendu column**, naduvula onnume illa | *"Recording one, start to finish"* — **oru kadhai**, Marcus-oda Sep 1 event, **anju step**, kadaisi-la enna nagarnthadhu |

Mudhal thappe thirumba: **abstract**. Kaanaadha oru student-a manasula vachu
ettu test nadathi paakka sonnen.

### Files

```
src/screens/dev/
├── pieces.jsx          drawing vocabulary + YEN mudhal version thoathadhu
├── topics.js           naalu topic, oru list rendu consumer-ku
├── DashboardGuide.jsx
├── TrackerGuide.jsx
├── CohortsGuide.jsx
└── StudentsGuide.jsx
```

`FlowIcon` `icons.jsx`-la serthaachu — **rail-la epavum varaadhu**, guide-ku
mattum.

---

## PAGUDHI 3 — Doc update *(#14 page aanadhaala)*

| File | Enna |
|---|---|
| `COHORTS.md` §14 | Muzhusaa thirumba ezhudhinaachu — yen page, Q7 per-student, StrictMode defect |
| `COHORTS.md` build log | Oru pudhu row — and `Drawer.jsx` consumer illa nu flag |
| `DESIGN-ROADMAP.md` | #14 row: Drawer → **Page** |
| `QUICK-SCREEN-LIST.md` · `COMPLETE-PAGE-LIST.md` | Type maathiyaachu |
| `DineshExplain.md` | #14 section — page, table, select-all, per-student entry semester |
| `timeline.js` | `TODAY` duplication note **mudinjadhu** |

---

## 🔑 Decisions made

| # | Mudivu | Yen |
|---|---|---|
| 1 | **#14 page** | Module-la kadaisi drawer. Decision short illa |
| 2 | **Entry semester per student** | Q7 — adhu oru **manushan** pathina fact |
| 3 | **Developer guide profile dropdown-la**, header-la illa | Client idhe prototype thirakkuraanga |
| 4 | **Guide build-la thangum**, demo-ku munnadi neekka maattom | Thirumba serkka vendiyadhu = pazhasaa irukkum |
| 5 | 🔴 **Anju abstract block → wireframe + number** | Devs **screen** kattа poraanga. Guide avanga velை-ya vachu irukkanum |
| 6 | **Q-number, formula, function peru guide-la illa** | Devs namma question log padikkalaye |
| 7 | **Screen number rail-la illa** | Adhu namma numbering, avangalukku theriyaadha code |
| 8 | **Canvas full width, 32px** | Inga irukkuradhu diagram, prose illa |
| 9 | **Diagram library illa** | Repo-la thevaiyillaadha dependency onnum illa. Box + CSS podhum |
| 10 | **`<details>` accordion**, React state illa | Ctrl+F thaanaave thirakkum |
| 11 | **Read pure, clear effect-la** | StrictMode initializer-a rendu thadava kootudhu |

---

## ⏸️ Pending / blocked

| Enna | Yaar |
|---|---|
| ⚠️ **Rendu naal-oda screen kannaala paakkanum** (09-09 + 09-10) | **Dinesh** |
| ❓ `Drawer.jsx` neekkava? | **Dinesh** |
| ❓ `No cohort` lens-oda peru | **Dinesh** |
| ⏭️ **Reports · Setup · Admin** | Adutha periya velை |
| ⏭️ **Numbers pass** (roadmap #33) | Demo-la ellaa number-um thirumba |
| 📤 Q22 — ACEN threshold | Client. **Block pannaadhu** |
| 🖥️ Dev server memory kammiyaal kill aachu | Thirumba `npm run dev` |

**Blocked-aa irukkuradhu onnume illa.**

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
> idhe paadam: *substring illa, sari-yaana vishayathai check pannu.*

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
> yenna sari-yaa irundhadhum adhe maadhiri thaan theriyudhu.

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
fix pannachu (keezhe paakka). #7-oda **structure edhuvum maarala**; figures,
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
| 🟠 **`withdrawing`-a reinstatement pool-la** vachirundhen | **Innum veLiye pogala** — reinstate panna mudiyaadhu. #12-um adhē kaaranathula advance panna maattadhu |
| 🟠 **Rendu student endha lens-lum illa** — Georgia and Perpetua, demo-ku veLiye irukkura cohort-la irundhu ponavanga | Coverage check. Ippo kadaisi lens **subtraction-la** define aagum, so **gap varave mudiyaadhu** |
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

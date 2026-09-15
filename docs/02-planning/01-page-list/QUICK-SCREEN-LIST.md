# Easy Cohort — Quick Screen List

> The **simple, flat view**. Every screen from the first auth screen to the last, in order, with a short list of what goes inside each one.
> For the detailed version — flows, purposes, confidence ratings, exclusions — see [`COMPLETE-PAGE-LIST.md`](COMPLETE-PAGE-LIST.md).
> **Date:** 2026-09-03 · **PHASE 1: 58 numbered screens + Global Search = 59 design targets**
> *(65 original − 2 deferred − 1 folded + 6 import − 2 auth removed − 9 deferred to Phase 2)*
>
> ✅ **The review checklist is closed** — see section 22 of [`COMPLETE-PAGE-LIST.md`](COMPLETE-PAGE-LIST.md) for every answer.
> Screen numbers below are **deliberately not renumbered**, so existing references stay valid. Removed screens are struck through in place; the six new import screens are appended as 66–71.

---

> ## ⏸️ Phase 1 scope, 2026-09-03
>
> Three sidebar entries were deferred to Phase 2 so a 6-week design phase can
> finish **one complete end-to-end flow** instead of a shallow pass over
> everything. **Hidden, not cancelled** — and screen numbers are NOT
> renumbered, so every existing cross-reference stays valid.
>
> | Deferred | Screens |
> |---|---|
> | Graduates & Outcomes | 19–24 |
> | Academic Terms *(folded into Cohorts)* | 51, 52 |
> | Audit Log | 65 |
>
> 🔴 **Three requirements survive the cut** and are recorded in
> [`DESIGN-ROADMAP.md`](../../../DESIGN-ROADMAP.md): a corrected grade must not
> erase the original (#8, #16); `census_date` + first day of classes move to
> #46; on-time vs late graduation is captured at #13.

---

# PART 1 — The Sidebar

## The menu, in order

```
┌─────────────────────────────────┐
│  ⬢  Easy Cohort                 │
├─────────────────────────────────┤
│                                 │
│  1  Dashboard                   │
│                                 │
│  DAILY WORK                     │
│  2  Progression Tracker    🔥   │
│                                 │
│  RECORDS                        │
│  3  Cohorts                     │
│  4  Students                    │
│                                 │
│  REPORTING                      │
│  5  Reports                     │
│       ├ Analytics               │
│       ├ ACEN Annual Report      │
│       └ ABN Annual Report       │
│                                 │
│  CONFIGURATION                  │
│  6  Setup                       │
│       ├ Programs                │
│       ├ Course catalogue        │
│       └ Sites                   │
│                                 │
│  SYSTEM                         │
│  7  Administration              │
│       ├ Users & Access          │
│       └ Settings                │
│                                 │
├─────────────────────────────────┤
│  ◀  Collapse                    │
└─────────────────────────────────┘
```

> ⚠️ **AMENDED 2026-09-11 — Setup has THREE children, not two.**
> Part 1 wrote `Programs & Curriculum` as one line with the course catalogue
> living inside it. Built that way, the catalogue had no address of its own,
> so every Program Detail page grew a "Course catalogue" button — which said
> the catalogue belongs to a programme. It does not: it is ONE college-wide
> list of fifteen courses that all five programmes point at. Dinesh's call.
> Two things that are not inside each other get two lines.
>
> The full argument is in `src/config/navigation.js`.

## Why this exact order

The order follows **three rules at once**, and they all agree — which is how we know it's right.

### Rule 1 — Most used at the top

Frequency drops steadily as you go down. Nothing frequently used sits below something rarely used.

| # | Menu | How often it's used |
|---|---|---|
| 1 | Dashboard | **Every sign-in** |
| 2 | Progression Tracker | **Daily** — and very heavily at every term end |
| 3 | Cohorts | Weekly, plus every term boundary |
| 4 | Students | Weekly |
| ~~5~~ | ~~Graduates & Outcomes~~ | ⏸️ deferred to Phase 2 |
| 5 | Reports | Term end, and annually |
| 6 | Setup | Once a year |
| 7 | Administration | Rarely |

### Rule 2 — It follows the student's life

Read the menu top to bottom and you are walking through a student's journey:

```
Dashboard        →  where is everything today?
Progression      →  students moving through semesters
Cohorts          →  the group they travel with
Students         →  the individual person
Reports          →  what does it all add up to?
Setup            →  the structure it all sits on
Administration   →  who runs the system
```

### Rule 3 — Work above configuration

Everything in positions **1–5 produces data**. Position **6 reads** that data. Positions **7–8 configure** the system.

That's a clean break, and it's why Setup sits near the bottom even though, logically, programs and courses are created *first*. Setup is touched once a year. The Tracker is touched every day. **In a daily tool, frequency beats hierarchy.**

## Three specific ordering decisions

**Why the Progression Tracker is #2, not lower**
It is the reason this product exists — the direct replacement for the client's main spreadsheet, and where the heaviest work happens. It gets its own section so it stands apart visually, and sits one click from the landing page.

**Why Cohorts comes before Students**
Three reasons:
1. **It matches the client's own mental model.** Their entire workbook is organised by cohort — one worksheet per cohort. They think cohort-first.
2. **Group before individual** is the natural hierarchy.
3. **The Tracker is cohort-scoped**, so Cohorts sits naturally right beneath it — they are two views of the same thing, the grid and the summary.

Individual student lookup is mostly handled by **global search** in the header, which is faster than any menu.

*(Note: the detailed page list originally had Students before Cohorts. I changed it here after thinking it through properly. Both are defensible — but cohort-first matches how the staff already work, and reducing their learning curve is the whole point.)*

**Why Reports sits below all the data-entry areas**
Reports consumes everything above it. Placing it after the last data-entry menu makes that relationship obvious: *everything above creates data, this reads it.*

## Always-visible header

| Element | Purpose |
|---|---|
| **Global search** | Find a student by name or ID from anywhere — the single most common action |
| ~~**Academic term context**~~ | ⏸️ **Removed 2026-09-03** with Academic Terms — the PM's DB schema has no institution-wide terms table, so the chip had nothing behind it. Reasoning kept in `Header.jsx`. |
| **User menu** | Profile, change password, sign out |
| **Sidebar collapse** | Collapses to icons, giving the Tracker maximum width |

---

# PART 2 — All Screens, First to Last

---

## 🔐 AUTHENTICATION

### 1. Login
- Email field
- Password field
- "Keep me signed in"
- Forgot password link
- Error states: wrong credentials, deactivated account

### 2. Forgot Password
- Email field
- Send reset link button
- "Check your email" confirmation state
- Back to login

### 3. Reset Password
- New password + confirm
- Password requirement hints
- Expired / invalid link state
- Success → redirect to login

### ~~4. Set Password~~ *(removed 2026-09-03 · reasoning corrected 2026-09-15)*

Newly invited staff reach a password through **3**, and the screen stays
removed — but **not** for the reason recorded here until 2026-09-15.

**What this said:** "the admin creates the account in #54, the person uses
*Forgot password*." Built that way, #54 told the Director to go and tell the
new secretary the account existed. Dinesh reversed it while designing #53–56:
*"invitation is needed to be sent to that person so that person can get
email."* Right — it made a system event into a human errand, and a secretary
added on Friday would arrive Monday to a product she could not open and no
reason to think she had an account.

**So #54 does send an invitation**, which is what its own line below always
said. #4 is still not needed, because the invitation carries a **one-time
link** and **#3 Reset Password already receives one** — it takes a `?token=`,
is built around *choose a new password*, and has an expired-link state written
for it. A separate Set Password screen would be #3 drawn twice.

⚠️ **The link is not a password.** "Email with credentials" would leave a
working password sitting in a mailbox — forwardable, searchable, valid for
months. That is the trade-off being made deliberately, not an omission.

### ~~5. Session Expired~~ *(removed from design 2026-09-03 — handled in development)*

The re-authentication modal is trivial. The part that mattered —
**unsaved work preserved** during long Tracker sessions — is **TR8**, a
requirement of screen #8, and is now load-bearing on its own.

---

## 🧱 APP SHELL

### 6. App Shell
- Sidebar navigation (the **7** items above — 8 when Graduates & Outcomes returns), collapsible
- Global search
- Academic term switcher
- User menu
- Page header area: title, subtitle, primary actions
- Content region

---

## 1️⃣ DASHBOARD

### 7. Dashboard
- Stat cards: total students, active, delayed, reinstated, graduated, cohorts
- Rate cards: completion %, graduation %, retention % with trend
- Cohort summary table: per cohort — total, on track, delayed, exited
- **Needs Attention** queue: incompletes nearing deadline, withdrawals in process, planned reinstatements, missing licensure data
- Recent status changes feed
- Quick actions
- Every number drills through to the students behind it

---

## 2️⃣ PROGRESSION TRACKER 🔥

### 8. Progression Tracker
- Cohort selector + filters: program, track, site, sitting, semester
- Semester group banners across the top
- Frozen identity columns: student number, last name, first name
- Course columns — **nursing** and **required academic** visually distinct
- Grade cells: letter grades, `I`, and the non-grade "requirement met" value
- Row-level status colour (the client's 8 colours)
- Notes column pinned right
- **Inline cell editor** — keyboard driven: arrows, Tab, Enter
- **Bulk entry mode** — work down a column, whole cohort in one pass
- **Row status drawer** — set a student's status from the grid
- Status legend panel
- ~~Saved views~~ ⏸️ *deferred post-v1 — the cohort selector already holds filter state*
- Unsaved changes indicator + recovery
- Print view
- ⚠️ No cell ever locked or greyed out — academic courses are taken out of order

---

## 3️⃣ COHORTS

### 9. Cohorts List
- Filters: program, track, site, sitting, status
- Table: cohort name *(identified by expected graduation month/year)*, program, site, current semester, headcount, progression %
- Create cohort button

### 10. Cohort Detail
- Header: cohort identity, current semester, key stats
- **Tab — Overview:** headcount now vs at census, progression rate, exception counts
- **Tab — Roster:** students, with **original members vs reinstated joiners** clearly marked
- **Tab — Progress by semester:** Started / Ended / % per semester, with reason breakdown
- **Tab — Planned reinstatements:** students expected to join next term

### 11. Create / Edit Cohort *(modal)*
- Program, track, site, sitting
- Intake term
- Expected graduation term
- Census date + census headcount

### 12. Advance Cohort to Next Semester *(modal)*
- Who advances / repeats / has exited / joins as reinstatement
- Effective term
- Confirm — **replaces the manual worksheet-renaming ritual**

### 13. Graduate Cohort *(modal)*
- List of students completing
- Actual completion dates
- **On-time vs late** flag per student
- Confirm

### 14. Add Students to Cohort *(page)*
- Mark as original intake or reinstated joiner — chosen first, two panels side by side
- Search / select students, with select-all
- Entry semester — **per student**, defaulted from their own testing (Q7)
- Sticky aside: selection, the two headcounts it moves, commit

---

## 4️⃣ STUDENTS

### 15. Students List
- Search by name or ID
- Filters: program, track, site, cohort, status, entry term
- Dense sortable table: ID, name, program, cohort, semester, status
- Add student button

### 16. Student Profile
- Identity header strip: name, ID, program, current cohort, current status
- **Tab — Overview:** details, current position, expected and actual completion dates, notes
- **Tab — Course & Grade Progress:** every requirement by semester, with repeat attempts shown side by side
- **Tab — Timeline & Cohort History:** 🔥 the full dated journey; original, current and graduating cohort all linked
- **Tab — Post-Graduation Outcomes:** licensure result, employment follow-up response

### 17. Add / Edit Student *(modal)*
- Student number / A number
- Name
- Program, track, site
- Cohort, start term
- Administrative fields

### 18. Status Change Drawer
Shared shell for every status event:
- Student being changed
- Event type
- **Effective date** *(always required)*
- **Reason / note** *(always required)*
- **Impact preview** — what this does to their timeline and their cohort's numbers

The 12 events it handles:
- Mark Unsuccessful — nursing course
- Mark Unsuccessful — required academic course
- Record Incomplete *(with resolution deadline)*
- Resolve Incomplete
- Apply Grade Appeal outcome
- Start Withdrawal *(Withdrawal In Process)*
- Complete Withdrawal *(Withdrew)*
- Opt Out — Temporary *(with intended return term)*
- Opt Out — Permanent
- **Reinstate Student** *(same or different cohort)*
- Transfer Cohort
- Graduate Student

---

## ~~5️⃣ GRADUATES & OUTCOMES~~ ⏸️ *(deferred to Phase 2 in full — 2026-09-03)*

> Graduation as an **event** is not deferred. It stays at **#13 Graduate Cohort**
> under Cohorts, and 🔴 it must capture **on-time vs late** — ACEN requires the
> distinction and it cannot be derived afterwards.

### ~~19. Graduated Cohorts List~~ ⏸️
- Cohort, program, graduation term
- Completion rate
- Flags for missing licensure or employment data

### ~~20. Cohort Outcomes Detail~~ ⏸️
- Completion summary: total, on-time, late
- Licensure block: tested, passed, pass rate
- Employment survey progress
- Link to the graduate roster

### ~~21. Record Licensure Results~~ ⏸️ *(modal)*
- Number of graduates who have tested
- Number who passed
- Computed pass rate
- NCLEX-RN / NCLEX-PN selection

### ~~22. Record Official State Pass Rate~~ ⏸️ *(modal)*
- Program
- Calendar year
- Rate as published by the **Alabama Board of Nursing**
- Source + date obtained
- *(Kept separate from #21 — different number, different purpose)*

### ~~23. Employment Follow-Up Survey~~ ⏸️
- Graduate roster for one cohort
- Per graduate: contact attempted · responded · employed in a nursing role
- Running totals of the three counts
- Computed placement rate

### ~~24. Record Graduate Employment Outcome~~ ⏸️ *(modal)*
- Contact attempts
- Responded yes/no
- Employed in a relevant nursing role yes/no
- Notes

### ~~25. Missing Outcomes Queue~~ ↩️ *folded into screen 19*
- Screen 19 already flags cohorts with missing licensure or employment data
- A saved "incomplete only" view on that list does the whole job
- The gap stays visible — it just doesn't need its own route

---

## 6️⃣ REPORTS — Analytics

### 26. Reports Home
- Report cards, each showing its period and what it answers
- Grouped: operational analytics vs regulatory

### 27. Term Progression Report
- Term selector
- Per cohort: Started / Ended / progression %
- **Structured reason breakdown** — withdrew, failed nursing, failed academic, pending reinstatement
- Every figure drills through to students
- *(Replaces the client's Program Data workbook term tabs)*

### 28. Cohort Completion Report
- **On-time** completions vs census-date intake
- Per cohort, per program, per track
- Reinstated joiners correctly excluded

### 29. Graduation Rates Report
- **Disaggregated:** Traditional, Mobility
- **Aggregated:** ADN overall
- Embedded PN and Stand-Alone PN
- Multi-year view

### 30. Retention & Progression Report
- Term-over-term retention
- By cohort, program, site

### 31. Attrition & Exit Reasons Report
- Counts by structured exit reason
- By program, cohort, term

### 32. Enrolment As-At-Date Report
- Date picker — **any** date
- By program, site, nursing course band
- Unduplicated head count
- *(Needed because the two regulators count enrolment at three different moments)*

### 33. Report Filters & Export
- Filters panel: date range, term, program, track, site, cohort
- Export modal: Excel, PDF

---

## 6️⃣ REPORTS — ACEN Annual Report

### 34. ACEN Reports List
- One row per academic year *(Jul 1 – Jun 30)*
- Status: in progress · complete · submitted

### 35. ACEN Report Builder
- Program type selector: Associate · Practical
- Field rows, each labelled with **its own reporting period** and **source** *(computed · configured · external · entered)*
- Enrolment
- Program completion rate + ELA + Yes/No verdict
- Licensure pass rate + verdict
- Job placement: 3 counts + computed rate + verdict
- Validation panel

### 36. Field Source & Trace *(drawer)*
- The formula used
- The cohorts and students behind the number
- Click through to any of them

### 37. ACEN Preview & Print
- The report in ACEN's field order
- Print / export

### 38. ACEN Submitted Archive
- Immutable record of what was submitted, and when

---

## 6️⃣ REPORTS — ABN Annual Report

### 39. ABN Reports List
- One row per fiscal year *(Oct 1 – Sep 30)*
- Due date, days remaining, status

### 40. ABN Module Navigator
- All 17 modules in **the portal's exact order**
- Completeness indicator per module
- ⚠️ This is a **copy-ready worksheet**, not a PDF — ABN is a web portal

### 41. ABN Module Screens
In portal order:
- Institution *(carried forward)* 🔵
- Nursing Program *(carried forward)* 🔵
- **Institutional Sites** — name, address, administrator, student count
- 1plus1 faculty split 🔵
- Budget allocations / FTEs 🔵
- Faculty identifiers by degree 🔵
- Faculty-to-student ratios 🔵
- Personnel vacancies 🔵
- **Nursing student enrolment** — by NUR course band, first day of Fall
- **Admissions constraints** — qualified applicants not admitted
- **Curriculum** — full catalogue in ABN's format
- Standardized testing 🔵
- Out-of-state clinical sites 🔵
- **Graduation rate** + declared method of calculation
- **Job placement rate** + method, total or sampling
- Substantive changes
- Attestation — preparer, administrator, 8 items

🔵 = conditional on the ABN scope decision

### 42. ABN Preview & Submission Record
- Full worksheet for checking and printing
- Immutable record after submission

---

## 7️⃣ SETUP — Programs

### 43. Programs List
- All programs and tracks: ADN Traditional, ADN Mobility, PN Stand-Alone
- Semester count, advertised length, current students

### 44. Program Detail
- Semester structure with courses per semester
- **PN exit point** marker for 1plus1 programs
- Advertised program length
- Tab: curriculum version history

### 45. Add / Edit Program *(modal)*
- Name, type, track
- Number of semesters
- Advertised length in terms

### 46. Semester Requirements Editor *(drawer)*
- Nursing courses for this semester
- Required academic courses for this semester
- Add / remove / reorder

### 47. Course Catalogue
- Search
- Filter: nursing vs academic
- Table: number, title, credits, contact hours

### 48. Add / Edit Course *(modal)*
- Course Number
- Course Title
- Total Credit
- Theory Clock/Contact hours
- Lab Clock/Contact hours
- Course Description
- *(Exactly the fields ABN requires; also handles the electives aggregate row)*

---

## 7️⃣ SETUP — Sites

### 49. Sites List
- Name, address, administrator / coordinator
- Current nursing student count per site

### 50. Add / Edit Site *(modal)*
- Site name
- Full address
- Nursing Program Administrator or Site Coordinator

---

## ~~7️⃣ SETUP — Academic Terms~~ ⏸️ *(deferred; fields move to #46)*

### ~~51. Academic Terms List~~ ⏸️
- Term code and name *(FA 24, SPR 25, SUM 25)*
- Dates
- Which terms are open for data entry

### ~~52. Add / Edit Term~~ ⏸️ *(modal)*
- Term code + name
- Start and end dates
- **First day of classes** *(ABN's enrolment count point)*
- **Census date** *(anchors ACEN's completion rate)*

---

## 8️⃣ ADMINISTRATION — Users & Access

### 53. Users List
- Name, email, role, status, last sign-in

### 54. Invite / Add User *(modal)*
- Name, email
- Role: Director · Associate Dean · Administrative Secretary — ⚠️ a **job
  title, not a permission**. Client Q9a: *"same level of access"*
- Sends the first-sign-in invitation, carrying a link to **#3** rather than a
  password. See the note under the removed #4

### 55. Edit User & Role *(modal)*
- Details and role

### 56. Deactivate User *(modal)*
- Confirm
- History retained in the audit trail

### 57. My Profile
- Own details
- Change password

---

## 8️⃣ ADMINISTRATION — Settings

### 58. Settings Home
- Entry point to the sections below

### 59. Institution Profile
- Institution and program names
- **NCLEX program codes** *(the ABN portal login identifier)*
- Accreditation body, status, last and next visit

### 60. Statuses & Colours
- The 8 status labels and their colours
- Editing here propagates through the whole app, including the Tracker grid
- The white-label lever for another college's vocabulary

### 61. ELA Targets
- Expected Level of Achievement per program, per outcome
- Completion · licensure · job placement

### 62. Completion Rules
- Advertised program length per program and track
- Census date rule
- *(The two inputs ACEN's completion rate cannot be computed without)*

### ~~63. Branding~~ ⏸️ *deferred post-v1*
- White-label is a *future* possibility, not a v1 requirement
- Building the config screen now designs for a customer we don't have
- Design tokens make the eventual swap cheap

### 64. Data Export
- Full data export, so records are never trapped in the system

---

## ~~8️⃣ ADMINISTRATION — Audit Log~~ ⏸️ *(deferred; trail still written)*

### ~~65. Audit Log~~ ⏸️
- Every change: what, who, when, previous value
- Filters: student, cohort, user, date range
- The mechanism that makes "never lose history" actually true

---

## 9️⃣ DATA IMPORT & FIRST-RUN 🆕

> Added 2026-09-03. The list previously assumed the system starts empty. It won't — on go-live the college has live cohorts sitting in semesters 2, 3 and 4 with two years of history behind them.

### 66. First-Run Setup Checklist
- The guided path a new installation walks: institution → programs & semesters → courses → sites → terms → users → import
- Each step shows done / not-done and links to the real screen
- A wrapper around Setup, not a duplicate of it
- Four staff, no IT department — the empty state has to lead somewhere

### 67. Import Wizard — Upload & Scope
- What is being imported: students, cohort rosters, historical grades
- Upload the workbook
- Source files are the very spreadsheets in `03-client-docs/` — we already know their shape

### 68. Column Mapping *(wizard step)*
- Map spreadsheet columns to system fields
- Their sheets already carry ID, last name, first name, course columns and Notes
- Most of it pre-matched and merely confirmed

### 69. Validation & Conflict Resolution *(wizard step)* 🔥
- Unknown course codes
- Students appearing in two cohorts
- Colour-coded exception rows carrying no structured reason
- ⚠️ **Reinstated students whose two unlinked rows must be recognised as one person**
- This is where the severed-history problem gets fixed — or reproduced inside our own database
- Plain language, one decision at a time, and an obvious way to defer a row rather than guess

### 70. Preview & Commit *(wizard step)*
- Exactly what will be created — students, cohorts, enrolments, events
- Nothing written until confirmed

### 71. Import History & Rollback
- Every import run and what it created
- Reverse one wholesale
- A bad import found on day three must be undoable without hand-deleting 200 students

---

## Plus — Global

### Global Search Results
- Students, cohorts and programs matching a search
- Reachable from any screen via the header

---

# Summary

| Section | Screens | Change |
|---|---|---|
| 🔐 Authentication | 5 | |
| 🧱 App Shell | 1 | |
| 1️⃣ Dashboard | 1 | |
| 2️⃣ Progression Tracker | 1 | *saved views dropped from within it* |
| 3️⃣ Cohorts | 6 | |
| 4️⃣ Students | 4 | |
| ~~5️⃣ Graduates & Outcomes~~ | ⏸️ 6 | deferred to Phase 2 in full |
| 6️⃣ Reports — Analytics | 8 | |
| 6️⃣ Reports — ACEN | 5 | |
| 6️⃣ Reports — ABN | 4 | |
| 7️⃣ Setup | 10 | |
| 8️⃣ Administration | 12 | −1 *(63 deferred)* |
| 9️⃣ Data Import & First-Run 🆕 | 6 | **+6** |
| **Total** | **69** | **+4** |

Plus **Global Search Results** (unnumbered) = **59 Phase 1 design targets**. Tracked in [`DESIGN-ROADMAP.md`](../../../DESIGN-ROADMAP.md).

*The detailed version breaks these down further into tabs, panels and states — around 117 designable pieces in total. See [`COMPLETE-PAGE-LIST.md`](COMPLETE-PAGE-LIST.md).*

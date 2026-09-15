# Easy Cohort — Complete Page List

> **Step 2 of our process.** Every screen in the web app, start to end, organised by flow.
> **Date:** 2026-09-02
> **Based on:** [`COMPLETE-PROJECT-UNDERSTANDING.md` v2](../../01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) and the four client-material deep-dives in [`03-client-docs/`](../../03-client-docs/)
> **Status:** ✅ **AGREED — checklist closed 2026-09-03.** Design has started. Section 22 records the answer to every review point.

**Scope discipline:** this list contains **only** screens our analysis established a need for. Nothing speculative, nothing borrowed from other products. Section 20 records what was deliberately left out and why.

---


> ## ⏸️ Phase 1 scope, 2026-09-03
>
> **Deferred to Phase 2:** Graduates & Outcomes (flow 5 in full), Academic
> Terms (folded into Cohorts), and the Audit Log. Nothing is renumbered and
> nothing is deleted — see [`DESIGN-ROADMAP.md`](../../../DESIGN-ROADMAP.md)
> for the reasoning and for the **three requirements that survive the cut**:
>
> 1. A corrected grade must not erase the original *(this file, line ~171:
>    "repeat attempts side by side rather than overwriting")*
> 2. `census_date` + first day of classes move onto the cohort semester
> 3. On-time vs late graduation is captured at the graduation event
>
> Also removed from the shell: the header's academic-term chip, and the
> notification bell — the latter restoring this file's own rule at line 490.

## How to read this document

**Screen types**

| Type | Meaning |
|---|---|
| **Page** | Its own route/URL. A destination. |
| **Tab** | A section within a page — same route, switched view. |
| **Modal** | Focused overlay for a short task. Blocks the page behind it. |
| **Drawer** | Side panel for a task done *alongside* the page — you can still see context. |
| **Panel** | An in-page region that opens/closes (filters, legend). |
| **State** | Not a separate screen, but a distinct visual condition that must be designed. |

**Confidence** — how sure we are this screen is right, and its contents correct

| | Meaning |
|---|---|
| 🟢 **High** | Directly evidenced in client files or research |
| 🟡 **Medium** | Derived from evidence, but the details need client confirmation |
| 🔵 **Conditional** | Depends on the open ABN scope decision (section 19) |

---

# 1. Navigation — the menu structure

Eight top-level items. Grouped so the daily workflow sits at the top and configuration stays out of the way.

| Menu item | Why it exists | Who uses it most |
|---|---|---|
| **Dashboard** | The morning orientation screen — program health, and what needs attention today. | Director, Dean |
| **Progression Tracker** 🔥 | The hero screen. The direct replacement for the client's Semesterly Progression Tracking workbook, and where the heaviest work happens each semester. | Secretaries |
| **Cohorts** | Cohort rosters, per-semester progress, and the cohort lifecycle — create, advance, graduate. | Dean, Secretaries |
| **Students** | Every student record, and each student's complete preserved history. | Secretaries |
| **Graduates & Outcomes** | Graduated cohorts, and the post-graduation data both regulators require: licensure results and employment follow-up. | Secretaries, Director |
| **Reports** | Operational analytics, plus the two annual regulatory reports. Sub-items: *Analytics · ACEN Annual Report · ABN Annual Report* | Director, Dean |
| **Setup** | The academic structure the whole system depends on. Sub-items: *Programs · Course catalogue · Sites* — ⚠️ **three, amended 2026-09-11**; the catalogue is a sibling of Programs, not a page inside it, and Academic Terms was deferred to Phase 2 | Dean |
| **Administration** | Who can use the system, how it's configured, and what changed. Sub-items: *Users & Access · Settings · Audit Log* | Director |

**Why this order:** three rules that all agree — frequency of use descends steadily top to bottom; the sequence traces a student's life (progression → cohort → individual → after graduation); and everything above Reports *produces* data while Reports *reads* it, with configuration last. The Tracker sits second because it's the reason the product exists. **Cohorts sits above Students** because the client's own workbook is organised cohort-first, the Tracker is cohort-scoped, and individual lookup is served faster by global search.

📄 See [`QUICK-SCREEN-LIST.md`](QUICK-SCREEN-LIST.md) for the sidebar diagram and the full ordering rationale.

**Persistent shell elements** (present on every page after login)

| Element | Purpose |
|---|---|
| Sidebar navigation | The seven items above *(eight when Graduates & Outcomes returns in Phase 2)*, collapsible to icons to give the Tracker maximum width |
| Global search | Find a student by name or ID from anywhere — the most common single action |
| Academic term context | Which term the app is "as of". Staff already think this way. |
| Current user menu | Profile, change password, sign out |

---

# FLOW 1 — Authentication & Account Access

**What it is:** getting the four internal staff securely into the app.
**When:** daily, plus rare account events.
**Note:** students never log in. There is no public-facing side to this app at all.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **A1** | **Login** | Page | Email and password entry for internal staff. Includes the "wrong credentials" and "account deactivated" error states. | 🟢 |
| **A2** | **Forgot Password** | Page | Request a reset link by email. Confirmation state after submitting. | 🟢 |
| **A3** | **Reset Password** | Page | Set a new password from an emailed link. Includes the expired/invalid-link state. | 🟢 |
| ~~**A4**~~ | ~~**Set Password (first sign-in)**~~ | ↩️ | **Removed 2026-09-03 · reasoning corrected 2026-09-15.** Still removed, but **#54 does send an invitation** — reinstated by Dinesh while designing #53–56, because the old route made a system event into a human errand. The invitation carries a **one-time link**, never a password, and **A3 already receives one** (it takes a `?token=` and is built around *choose a new password*). A separate Set Password screen would be A3 drawn twice. Full note under #4 in QUICK-SCREEN-LIST. | — |
| ~~**A5**~~ | ~~**Session Expired**~~ | ↩️ | **Removed from design 2026-09-03**, handled in development. The re-authentication modal is trivial; the part that mattered — not losing a half-entered cohort — now rests entirely on **TR8**. | — |

---

# FLOW 2 — Daily Orientation

**What it is:** the screen staff land on, answering "what's the state of things, and what needs me today?"
**When:** every sign-in.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **D1** | **Dashboard** | Page | Headline counts (total students, active, delayed, reinstated, graduated, cohorts), progression and completion rates, a per-cohort summary table, recent status changes, and a **Needs Attention** queue. | 🟢 |
| **D2** | **Needs Attention queue** | Panel | The actionable list on the dashboard: unresolved Incompletes approaching their deadline, withdrawals in process, planned reinstatements for next term, graduated cohorts missing licensure or employment data. | 🟡 |

**Design note:** every number on this page must drill through to the students behind it. A dashboard figure nobody can verify is a figure nobody trusts — and these numbers eventually feed regulatory submissions.

---

# FLOW 3 — Programs & Curriculum Setup

**What it is:** defining the academic structure — programs, their tracks, their semesters, and the course catalogue. Everything else in the system depends on this being right.
**When:** once at setup, then rarely — but reviewed annually because ABN requires the curriculum in its report.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **P1** | **Programs list** | Page | All programs and tracks — ADN (Traditional, Mobility) and PN (Stand-Alone) — with semester count, advertised length, and current student numbers. | 🟢 |
| **P2** | **Program detail** | Page | One program's full structure: its semesters, the courses required in each, the advertised program length, and its PN exit point if it's a 1plus1 program. | 🟢 |
| **P3** | **Add / Edit Program** | Modal | Name, type, track, number of semesters, advertised length in terms. | 🟢 |
| **P4** | **Semester requirements editor** | Drawer | Assign courses to one semester slot, separating **nursing courses** from **required academic courses** — the client treats these differently and so must we. | 🟢 |
| **P5** | **Course catalogue** | Page | Every course, nursing and academic, with the fields ABN mandates. Searchable, since this is where NUR 114, NUR 115, NUR 209, BIO 201 and the rest live. | 🟢 |
| **P6** | **Add / Edit Course** | Modal | Course Number, Course Title, Total Credit, Theory Clock/Contact hours, Lab Clock/Contact hours, Course Description — **exactly ABN's required field list**. Also handles the electives aggregate row (`ELEC` / Humanities / Miscellaneous Electives). | 🟢 |
| **P7** | **Curriculum version history** | Tab | Past versions of a program's curriculum, so editing this year's structure never rewrites what an older cohort actually studied. | 🟡 |

**Why P7 exists:** cohorts span years, and "never lose history" applies to curriculum as much as to students. If a course is added in 2026, a 2024 cohort's record must still show what they were actually required to take.

---

# FLOW 4 — Sites Setup

**What it is:** the physical locations where programs are delivered — Martin, Bibb, and any others.
**When:** rarely. But required annually, because ABN asks for each site by name with its student count.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **S1** | **Sites list** | Page | All institutional sites with name, address, the Nursing Program Administrator or Site Coordinator, and current nursing student count per site. | 🟢 |
| **S2** | **Add / Edit Site** | Modal | Site name, full address, administrator/coordinator name. | 🟢 |

---

# ~~FLOW 5 — Academic Terms Setup~~ ⏸️

> ⏸️ **DEFERRED TO PHASE 2 — 2026-09-03.** Folded into Cohorts. The PM's DB schema has **no institution-wide
> terms table** — semesters belong to a single cohort — so a top-level Academic
> Terms menu had nothing distinct to manage, and the header's term chip went
> with it.
>
> 🔴 **T2's two fields do NOT go away.** The **first day of classes** and the
> **census date** move onto the cohort semester, edited at **#46 Semester
> Requirements Editor**. The paragraph below says exactly why: without them
> stored as real data, neither regulatory number can be reproduced or
> defended. `COHORTSEMESTERS` already carries `start_date`/`end_date`, so
> `census_date` is the one column to add.

**What it is:** the calendar the whole system runs on — Fall, Spring and Summer terms, and critically, the **three different counting dates** each regulator needs.
**When:** once a year, when terms are set.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| ~~**T1**~~ | ~~**Academic Terms list**~~ ⏸️ | Page | Every term (FA 24, SPR 25, SUM 25…) with its dates, and which terms are open for data entry. | 🟢 |
| ~~**T2**~~ | ~~**Add / Edit Term**~~ ⏸️ 🔴 | Modal | Term code and name, start and end dates, **first day of classes** (ABN's enrolment count point), and the **census date** — the point at which 100% tuition refund lapses, which anchors ACEN's completion rate. | 🟢 |

**Why this is its own flow:** we found three separate enrolment counting points across the two regulators. Without terms and census dates stored as real data, neither regulatory number can be reproduced or defended.

---

# FLOW 6 — Cohort Lifecycle

**What it is:** creating cohorts, watching them progress, moving them forward each semester, and graduating them. This flow replaces the client's most damaging spreadsheet habit — **renaming worksheets each term**.
**When:** intake a few times a year; advancement every term; graduation three times a year (May, August, December).

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **C1** | **Cohorts list** | Page | All cohorts, filterable by program, track, site, sitting and status. Each identified by **expected graduation month/year** — the client's own convention, and stable across terms. | 🟢 |
| **C2** | **Create Cohort** | Modal | Program, track, site, sitting (a.m./p.m.), intake term, and expected graduation term. | 🟢 |
| **C3** | **Cohort detail — Overview** | Page + Tab | One cohort at a glance: current semester, headcount now vs at census, progression rate, and its exception counts. | 🟢 |
| **C4** | **Cohort detail — Roster** | Tab | The students in this cohort, with **original members clearly distinguished from reinstated joiners** — a distinction the ACEN completion formula depends on permanently. | 🟢 |
| **C5** | **Cohort detail — Progress by semester** | Tab | Started / Ended / progression % for each semester this cohort has passed through, with the reason breakdown for every drop. This is the per-cohort version of the client's Program Data workbook. | 🟢 |
| **C6** | **Edit Cohort & census headcount** | Modal | Cohort details, and the frozen census-date headcount that becomes the denominator for its completion rate. | 🟢 |
| **C7** | **Advance Cohort to next semester** | Modal | Move the whole cohort forward one semester, showing who advances, who repeats, who has exited, and who joins as a reinstatement. **This single button replaces the manual worksheet-renaming ritual.** | 🟢 |
| **C8** | **Graduate Cohort** | Modal | Mark the cohort's completions, record actual completion dates, and flag who finished **on-time** versus late — the distinction ACEN requires. | 🟢 |
| **C9** | **Add students to cohort** | **Page** | Add students to a cohort, either as original intake or as reinstated joiners entering mid-programme. *(Built as a drawer 2026-09-07; rebuilt as a page 2026-09-10 — see COHORTS.md §14.)* | 🟢 |
| **C10** | **Planned reinstatements** | Panel | Students expected to join this cohort next term. The client already tracks this in free text — *"4 will join as reinstaters"* — so next term's roster can be planned. | 🟢 |

---

# FLOW 7 — Student Records

**What it is:** the individual student — their details, their grades, and above all their **complete preserved journey**.
**When:** constantly. The "what actually happened to this student?" question is asked often, and today it cannot be answered reliably.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **ST1** | **Students list** | Page | Every student: ID, name, program, current cohort, current semester, status. Dense, sortable, filterable by program, track, site, cohort, status and entry term. | 🟢 |
| **ST2** | **Add Student** | Modal | Create a student record and assign program, track, site, cohort and start term. | 🟢 |
| **ST3** | **Edit Student details** | Modal | Amend identity and administrative details. | 🟢 |
| **ST4** | **Student profile — Overview** | Page + Tab | Who they are, where they are now, their current status, expected and actual completion dates, and their notes. | 🟢 |
| **ST5** | **Student profile — Course & Grade progress** | Tab | Every course requirement with its grade and outcome, grouped by semester. Shows repeat attempts side by side rather than overwriting. | 🟢 |
| **ST6** | **Student profile — Timeline & Cohort history** | Tab | 🔥 **The heart of the product.** The complete dated journey — joined, semester outcomes, failures, incompletes, withdrawal, opt-out, reinstatement, cohort transfers, graduation — with original, current and graduating cohort all visible and permanently linked. | 🟢 |
| **ST7** | **Student profile — Post-graduation outcomes** | Tab | Licensure exam attempt and result, and employment follow-up response. Only meaningful once graduated. | 🟢 |

**Why ST6 matters most:** in the client's spreadsheets there is **no link** between a student's row in their old cohort's worksheet and their row in the new one. That is the precise mechanism by which their history is lost. This tab is the answer to it — and "never lose history" is only solved if staff can actually *see* the journey, not merely trust it's stored somewhere.

---

# FLOW 8 — Progression Tracker 🔥 *(the hero screen)*

**What it is:** the spreadsheet replacement. Students as rows, individual courses as columns grouped under semester banners, edited inline.
**When:** continuously through the term, and very heavily at the end of every semester.
**The bar it must clear:** if a secretary keeps Excel open alongside this screen, the project has failed.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **TR1** | **Progression Tracker grid** | Page | One cohort at a time. Frozen identity columns (ID, last name, first name); course columns scrolling horizontally across the program's full width; nursing and required academic courses visually distinct; row-level status colour; Notes pinned at the far right. | 🟢 |
| **TR2** | **Filters & cohort selector** | Panel | Choose program, track, site, cohort and semester. The app equivalent of the workbook's tabs — but the cohort's position is data, not a name. | 🟢 |
| **TR3** | **Inline cell editor** | State | Enter a grade directly in the cell. Must accept letter grades, `I` for Incomplete, and the non-grade "requirement met" value. Keyboard-driven: arrows, Tab, Enter. | 🟢 |
| **TR4** | **End-of-semester bulk entry mode** | State | 🔥 Work down a whole column entering an entire cohort's outcomes in one pass, without leaving the grid. **This is the single most important interaction in the product.** | 🟡 |
| **TR5** | **Row status change** | Drawer | Set a student's status from the grid, colouring the row — matching the client's mental model exactly. Opens the relevant Flow 9 form. | 🟢 |
| **TR6** | **Status legend** | Panel | The eight colour codes with their meanings, mirroring the workbook's `COLOR CODES` tab. Eight pale fills are not self-explanatory. | 🟢 |
| ~~**TR7**~~ | ~~**Saved views**~~ | — | ⏸️ **Deferred post-v1.** Four users, one grid, and TR2’s cohort selector already carries the filter state. No evidence anyone needs to name and save a combination. | — |
| **TR8** | **Unsaved changes state** | State | Clear indication of what is saved and what isn't, plus recovery if a session drops mid-entry. | 🟡 |

**Locked design constraints, from the real workbook:**
- **Never enforce sequence.** Any cell editable at any time, no greying out "future" columns — academic courses are genuinely taken out of order.
- **Only exceptions get colour.** Active students stay plain white. This is the client's own instinct and it's correct.
- **Colour + label, never colour alone.** These sheets get printed and emailed.
- **Show the program's full width**, with the current semester emphasised rather than the rest hidden.

---

# FLOW 9 — Status Changes & Exceptions

**What it is:** recording the events that make up a student's real journey. Around **30–50% of rows** in the client's worksheets carry an exception marker, so this is the main event, not a side path.
**When:** continuously.
**Shared shape:** every one of these is a **drawer** with the same skeleton — who, what, **effective date**, **reason/note**, and an **impact preview** before saving. Only the middle fields differ.

| ID | Event | Type | Purpose & distinguishing fields | Conf. |
|---|---|---|---|---|
| **SC1** | **Mark Unsuccessful — nursing course** | Drawer | Records a failed nursing course. Breaks the cohort sequence; prompts the repeat-or-exit decision. Maps to the client's **red**. | 🟢 |
| **SC2** | **Mark Unsuccessful — academic course** | Drawer | Records a failed required academic course. Tracked separately because the consequence differs. Maps to **orange**. | 🟢 |
| **SC3** | **Record Incomplete** | Drawer | Course-level `I`, **with a resolution deadline** (the client works to roughly 30 days). | 🟢 |
| **SC4** | **Resolve Incomplete** | Drawer | Records the outcome once requirements are completed, before or after the deadline. | 🟢 |
| **SC5** | **Apply Grade Appeal outcome** | Drawer | Reverses a recorded failure when an appeal succeeds — **without erasing the original grade**. | 🟢 |
| **SC6** | **Start Withdrawal** | Drawer | Sets *Withdrawal In Process* — the client's first withdrawal stage (**pale peach**). | 🟢 |
| **SC7** | **Complete Withdrawal** | Drawer | Sets *Withdrew* (**yellow**), with effective date. | 🟢 |
| **SC8** | **Opt Out — Temporary** | Drawer | Voluntary exit **with an intended return term**, which the client already records. | 🟢 |
| **SC9** | **Opt Out — Permanent** | Drawer | Voluntary permanent exit. | 🟢 |
| **SC10** | **Reinstate Student** | Drawer | 🔥 Brings a student back, into the **same or a different cohort**, at the right semester, with their remaining requirements worked out — while preserving their original cohort permanently. **The single most consequential form in the app.** | 🟢 |
| **SC11** | **Transfer Cohort** | Drawer | Moves a student between cohorts for pacing, keeping the previous cohort membership as history. | 🟢 |
| **SC12** | **Graduate Student** | Drawer | Individual graduation with actual completion date and on-time determination. | 🟢 |
| **SC13** | **Impact preview** | State | Shared across all of the above: shows what this change does to the student's timeline, their cohort's numbers, and their completion-rate attribution — **before** it is saved. | 🟡 |

**Why SC13 exists:** these are irreversible, life-affecting records. Routine grade edits should be frictionless, but withdrawing, reinstating, transferring or graduating a student deserves a moment of deliberate confirmation showing exactly what will happen.

---

# ~~FLOW 10 — Graduates & Post-Graduation Outcomes~~ ⏸️

> ⏸️ **DEFERRED TO PHASE 2 — 2026-09-03.** Three independent reasons agreed: the client is **not doing this today**
> (the licensure fields in their own workbook are blank), our own plan flagged
> the employment survey as *"nothing in any client file supports this"* with
> client **Q10** unanswered, and the PM's DB schema has **no tables for any of
> it**.
>
> 🔴 **Graduation as an EVENT is not deferred.** It stays at **C7 / #13
> Graduate Cohort** under Cohorts — and it must capture **on-time vs late**,
> which ACEN requires and which cannot be derived afterwards without knowing
> the programme's advertised length at the time.

**What it is:** the lifecycle stage after graduation. Both regulators require it, and **nothing in the client's current materials supports it** — the licensure fields in their workbook exist but sit empty, and employment follow-up has no home at all.
**When:** after each exam window, and annually for the employment survey.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **G1** | **Graduated cohorts list** | Page | Every cohort that has graduated, with its completion rate, and clear flags for missing licensure or employment data. | 🟢 |
| **G2** | **Cohort outcomes detail** | Page | One graduated cohort's full outcome picture: completions, on-time rate, licensure results, employment survey progress. | 🟢 |
| **G3** | **Record licensure results** | Modal | Cohort-level: number of graduates who have tested, number who passed, computed pass rate — separately for **NCLEX-RN** and **NCLEX-PN**. These are exactly the fields sitting blank in the client's workbook. | 🟢 |
| **G4** | **Record official state pass rate** | Modal | The **Alabama Board of Nursing's** published figure for first-time test takers, per program, per calendar year, with its source noted. **This is the ACEN-reportable number and is not ours to calculate** — it must be stored separately from G3's internal counts. | 🟢 |
| **G5** | **Employment follow-up survey** | Page | The graduate roster for one cohort, tracking per person: contact attempted, responded, and employed in a nursing role. Produces ACEN's three counts and ABN's percentage. | 🟢 |
| **G6** | **Record graduate employment outcome** | Modal | One graduate's follow-up result. | 🟢 |
| ~~**G7**~~ | ~~**Missing outcomes queue**~~ | — | ↩️ **Folded into G1.** G1 already flags missing licensure and employment data; a saved “incomplete only” filter on that list does the whole job. The gap still gets surfaced — it just doesn’t need its own route. | — |

**Why G3 and G4 are separate screens:** they are two genuinely different numbers. G3 is the college's own per-cohort tracking; G4 is the state board's official annual figure for first-time takers. Conflating them would put a wrong number on an accreditation submission.

---

# FLOW 11 — Reports & Analytics

**What it is:** the operational reporting layer. This flow replaces the client's hand-maintained **Program Data Example** workbook entirely.
**When:** term-end, and whenever leadership asks a question.
**Governing principle:** every figure computed, never typed. We found hand-computed totals that don't reconcile in two of three term sheets — and these numbers feed regulatory submissions.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **R1** | **Reports home** | Page | The available reports, with each one's period and what it answers. | 🟢 |
| **R2** | **Term Progression Report** | Page | Per term, per cohort: Started / Ended / progression %, with a **structured breakdown** replacing free-text notes — *"7 withdrew · 3 failed nursing · 1 failed academic · 4 pending reinstatement"* — each figure clicking through to the students. The direct replacement for their term tabs. | 🟢 |
| **R3** | **Cohort Completion Report** | Page | **On-time** completions measured against each cohort's census-date intake, per ACEN's definition, excluding reinstated joiners from the receiving cohort's rate. | 🟢 |
| **R4** | **Graduation Rates Report** | Page | Completion by track, both **disaggregated** (Traditional, Mobility) and **aggregated** (ADN overall), plus Embedded PN and Stand-Alone PN — mirroring their `Graduation Rates` tab. | 🟢 |
| **R5** | **Retention & Progression Report** | Page | Term-over-term retention across cohorts, programs and sites. | 🟢 |
| **R6** | **Attrition & Exit Reasons Report** | Page | Why students leave, counted by structured reason rather than read out of a Notes column. | 🟢 |
| **R7** | **Enrolment As-At-Date Report** | Page | 🔥 Headcount on **any** given date, by program, site and nursing course band — because the two regulators count enrolment at three different moments. | 🟢 |
| **R8** | **Report filters** | Panel | Shared across reports: date range, term, program, track, site, cohort. | 🟢 |
| **R9** | **Export** | Modal | Excel and PDF export of the report as displayed. | 🟢 |

---

# FLOW 12 — ACEN Annual Report

**What it is:** the accreditation submission. Three outcomes per program type, each compared against a faculty-set target.
**Period:** July 1 – June 30 academic year — with enrolment counted at a fixed October date and licensure on a calendar year. **Three different periods on one form.**

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **AC1** | **ACEN reports list** | Page | One entry per academic year, with status: in progress, complete, submitted. | 🟡 |
| **AC2** | **ACEN report builder** | Page | Per program type (Associate, Practical): enrolment, program completion rate, licensure pass rate, job placement, each with its **ELA target and a Yes/No "at or above?" verdict**. Every field labelled with **its own reporting period** and its **source** — computed, configured, external or entered. | 🟢 |
| **AC3** | **Field source & trace** | Drawer | Click any computed figure to see the cohorts and students behind it. This is what makes the report defensible to an accreditor. | 🟢 |
| **AC4** | **Validation & missing data** | Panel | Enforces ACEN's own rules — number formats, the ELA lower bound, and the containment rule that employed ≤ responded ≤ total graduates — plus what's still missing. | 🟢 |
| **AC5** | **Preview & print** | Page | The report as it will be submitted, in ACEN's field order. | 🟢 |
| **AC6** | **Submitted report archive** | Page | An immutable record of exactly what was submitted, and when. | 🟡 |

---

# FLOW 13 — ABN Annual Report

**What it is:** the **legally required** submission under ABN Administrative Code 610-X-3-.03(6).
**Period:** October 1 – September 30 fiscal year. **30 days** to submit from notification.
**🔥 Critical design decision:** ABN's report is typed into **their own web portal**, module by module, and is **frozen once submitted**. So we do **not** build a PDF. We build a **copy-ready worksheet mirroring the portal's exact 17-module order**, with every value computed and validated beforehand — so staff fill the portal in one confident pass instead of hunting for figures against a session timeout.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **AB1** | **ABN reports list** | Page | One entry per fiscal year, with status and due date. | 🟡 |
| **AB2** | **Module navigator** | Page | The 17 modules in portal order, each showing completeness. The spine of this flow. | 🟢 |
| **AB3** | **Institution & Program** | Page | Accreditation body, status, last and next visit; concept-based curriculum; program type. Carried forward from last year for review. *(ABN modules 1–2)* | 🔵 |
| **AB4** | **Institutional Sites** | Page | Each site's name, address, administrator and **student count** — the count computed by us. *(module 3)* | 🟢 |
| **AB5** | **1plus1 faculty split** | Page | Counts of faculty teaching only PN, only ADN, or both. *(module 4)* | 🔵 |
| **AB6** | **Budget allocations / FTEs** | Page | Total FTEs and the breakdown: administrative, faculty, clinical supervisor, support. *(module 5)* | 🔵 |
| **AB7** | **Faculty identifiers** | Page | Faculty counts by highest nursing degree held, split by whether they supervise clinicals. *(module 6)* | 🔵 |
| **AB8** | **Faculty-to-student ratios** | Page | Min/max ratios across didactic, skills lab, simulation, acute care clinical and long-term care. *(module 7)* | 🔵 |
| **AB9** | **Personnel vacancies** | Page | Faculty and clinical supervisor vacancies, plus recruiting barriers. *(module 8)* | 🔵 |
| **AB10** | **Nursing student enrolment** | Page | Enrolment **as of the first day of Fall classes**, per nursing course band (NUR 100/200/300/400). Computed. *(module 9)* | 🟢 |
| **AB11** | **Admissions constraints** | Page | Qualified applicants **not** admitted, and which program constraints prevented it. *(module 9)* | 🟡 |
| **AB12** | **Curriculum** | Page | The full course catalogue in ABN's format, drawn from our Course Catalogue (P5) — number, title, credits, theory and lab contact hours, description, plus the electives row. *(module 10)* | 🟢 |
| **AB13** | **Standardized testing** | Page | Whether and how standardized specialty and NCLEX-predictor testing is used. *(module 11)* | 🔵 |
| **AB14** | **Out-of-state clinical sites** | Page | Which states students are sent to, including preceptorships. *(module 12)* | 🔵 |
| **AB15** | **Graduation rate** | Page | The percentage **plus the declared method of calculation** — stored and reused, because ABN asks for a method where ACEN prescribes a formula. | 🟢 |
| **AB16** | **Job placement rate** | Page | The percentage for graduates employed as LPN/RN within 6–12 months, plus method, including whether it is a total or a sample. Drawn from the same survey data as ACEN's, computed differently. | 🟢 |
| **AB17** | **Substantive changes** | Page | The checklist of changes in the period, with specifics where required. *(module 15)* | 🟡 |
| **AB18** | **Attestation** | Page | Preparer and Nursing Program Administrator details, and the eight attestation items. *(module 16)* | 🟡 |
| **AB19** | **Preview & submission record** | Page | The full worksheet for checking and printing before submission, then an immutable record of what was submitted. *(module 17)* | 🟢 |

🔵 **Conditional screens** (AB3, AB5–AB9, AB13, AB14) depend on the scope decision in section 19.

---

# FLOW 14 — Users & Access

**What it is:** managing the four internal staff accounts.
**When:** rarely.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **U1** | **Users list** | Page | Name, email, role, status, last sign-in. | 🟢 |
| **U2** | **Invite / Add user** | Modal | Create an account and assign a role. ~~Triggers the A4 first-sign-in flow~~ — A4 was removed, so the invitee reaches a password via A2 → A3. | 🟢 |
| **U3** | **Edit user & role** | Modal | Change details or role. | 🟢 |
| **U4** | **Deactivate user** | Modal | Revoke access while keeping the person's history in the audit trail. | 🟡 |
| **U5** | **My profile** | Page | Own details and password change. | 🟢 |

**Open:** whether the three roles (Director, Associate Dean, Administrative Secretary) need genuinely different permissions, or all four users can do everything. Affects U2/U3 but not the screen list.

---

# FLOW 15 — Settings

**What it is:** the configuration the rest of the app reads from — including several values the regulatory reports cannot be computed without.
**When:** once at setup, then reviewed annually.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **SE1** | **Settings home** | Page | Entry point to the sections below. | 🟢 |
| **SE2** | **Institution profile** | Page | Institution and program names, **NCLEX program codes** (the ABN portal login identifier), accreditation details. | 🟢 |
| **SE3** | **Statuses & colours** | Page | The eight status labels and their colours. Editing here propagates through the entire app — including the Tracker grid. Also the white-label lever for another college's vocabulary. | 🟢 |
| **SE4** | **ELA targets** | Page | The faculty-set Expected Level of Achievement per program per outcome. Configured once, not retyped each year. | 🟢 |
| **SE5** | **Completion rules** | Page | Advertised program length per program and track, and the census-date rule — the two inputs ACEN's completion rate cannot be computed without. | 🟢 |
| ~~**SE6**~~ | ~~**Branding**~~ | — | ⏸️ **Deferred post-v1.** Section 20 records white-label as a *future* possibility. Building the config screen now designs for a customer we don’t have. The design-system tokens make the swap cheap whenever it does arrive. | — |
| **SE7** | **Data export** | Page | Full data export, so the institution's records are never trapped in the system. | 🟡 |

---

# ~~FLOW 16 — Audit & History~~ ⏸️

> ⏸️ **DEFERRED TO PHASE 2 — 2026-09-03.** Never a client requirement — our own understanding doc says of audit
> logs, *"we assume yes"*. The history users actually need is the **Student
> Profile timeline (ST2 / #16)**, which stays and which this file calls the
> emotional core of "never lose history".
>
> 🔴 **The TRAIL must still be written from day one.** The client docs are
> specific: *"the audit trail must handle a corrected grade without erasing the
> original"* — and this file, line ~171, requires *"repeat attempts side by
> side rather than overwriting"*. The PM's `STUDENTCOURSEGRADES` currently
> overwrites; flagged to him. History that is not captured cannot be added
> back later, which is why this one survives the screen being deferred.

**What it is:** the append-only record of everything that changed. Not a nice-to-have — it's the mechanism by which "never lose history" is actually true.

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| ~~**X1**~~ | ~~**Audit log**~~ ⏸️ 🔴 | Page | Every change: what, who, when, and the previous value. Filterable by student, cohort, user and date. | 🟡 |
| **X2** | **Global search results** | Page | Students, cohorts and programs matching a search, from anywhere in the app. | 🟢 |

---

# FLOW 17 — Data Import & First-Run Setup 🆕

**What it is:** getting the college's existing reality *into* the system on day one — and getting a brand-new installation to a working state without an IT department.
**When:** once, at go-live. Then never again — which is exactly why it gets forgotten.
**Why it was missing:** open question #23 asked *"do the existing spreadsheets need importing, or does the system start fresh?"* — and the page list was drafted as though the answer might be "fresh". It cannot be. On the day this launches, the college has live cohorts sitting in semester 2, semester 3 and semester 4, each with two years of accumulated grades and exceptions behind them. **A system that can only be populated by typing 5 semesters of history for every active student, one cell at a time, will not be adopted.**

| ID | Screen | Type | Purpose | Conf. |
|---|---|---|---|---|
| **IM1** | **First-run setup checklist** | Page | The guided path a brand-new installation walks: institution profile → programs & semesters → course catalogue → sites → academic terms → users → import. Each step shows done/not-done and links to the real screen — it is a wrapper around Flows 3–5, not a duplicate of them. Four staff, no IT department: the empty state must lead somewhere. | 🟡 |
| **IM2** | **Import wizard — upload & scope** | Page | Choose what is being imported (students, cohort rosters, historical grades) and upload the workbook. Their source files are the very spreadsheets in `03-client-docs/` — we already know the shape. | 🟡 |
| **IM3** | **Column mapping** | State | Map spreadsheet columns to system fields. Their sheets already carry ID, last name, first name, course columns and Notes — so most of this can be pre-matched and merely confirmed. | 🟡 |
| **IM4** | **Validation & conflict resolution** | State | 🔥 Where the real work happens. Unknown course codes, students appearing in two cohorts, colour-coded exception rows with no structured reason, and the reinstated students whose two rows *must* be recognised as one person. **The severed-history problem has to be resolved at the moment of import, not after** — once two rows land as two students, the damage we exist to prevent has been re-created inside our own system. | 🟡 |
| **IM5** | **Preview & commit** | State | Exactly what will be created — students, cohorts, enrolments, events — before anything is written. | 🟡 |
| **IM6** | **Import history & rollback** | Page | Every import run, what it created, and the ability to reverse one wholesale. A bad import discovered on day three must be undoable without hand-deleting 200 students. | 🟡 |

**Design note — why IM4 is the screen that matters:** every other screen in this list protects history going *forward*. IM4 is the one that recovers history *backward*, out of the spreadsheets. It is also the only screen in the product a user meets exactly once, while knowing nothing about the system. It has to be unusually explicit — plain language, one decision at a time, and an obvious way to defer a row rather than guess at it.

**Confidence is 🟡 across this flow, deliberately.** The screens are certainly needed; their exact contents depend on the real source files. That is a *content* unknown, not a *structural* one — the wizard shape is standard and does not change with the answer.

---

# 17. Cross-cutting states

Not separate screens, but conditions every relevant screen must handle. They are listed here so they aren't forgotten during design — this is where most prototypes quietly cheat.

| State | Why it matters here |
|---|---|
| **Empty** | Four users, no training department. A first-run cohort list must explain what to do next — and now has somewhere to point (IM1). |
| **Loading** | Long grids and computed reports need honest progress, not a frozen screen. |
| **Error** | Save failures during bulk entry must never lose typed work. |
| **Partial / missing data** | Central to this product — missing completion dates, blank licensure figures, unanswered survey responses. Regulatory reports must show their own gaps. |
| **Read-only** | Submitted reports and graduated cohorts are historical records, and must look it. |
| **Confirmation & impact preview** | The shared pattern for irreversible events (SC13). |
| **Not found / no access** | Standard, but needed. |
| **Print view** | These sheets and reports get printed and emailed. Status must survive black and white. |

---

# 18. Summary counts

| Flow | Pages | Tabs | Modals / Drawers | Panels / States |
|---|---|---|---|---|
| 1. Authentication | 4 | — | 1 | — |
| 2. Dashboard | 1 | — | — | 1 |
| 3. Programs & Curriculum | 3 | 1 | 3 | — |
| 4. Sites | 1 | — | 1 | — |
| ~~5. Academic Terms~~ ⏸️ | 1 | — | 1 | — |
| 6. Cohort Lifecycle | 1 | 3 | 5 | 1 |
| 7. Student Records | 2 | 4 | 2 | — |
| 8. Progression Tracker | 1 | — | 1 | 5 |
| 9. Status Changes | — | — | 12 | 1 |
| ~~10. Graduates & Outcomes~~ ⏸️ | 3 | — | 3 | — |
| 11. Reports & Analytics | 7 | — | 1 | 1 |
| 12. ACEN Report | 4 | — | 1 | 1 |
| 13. ABN Report | 19 | — | — | — |
| 14. Users & Access | 2 | — | 3 | — |
| 15. Settings | 6 | — | — | — |
| 16. Audit & History | 2 | — | — | — |
| 17. Data Import & First-Run 🆕 | 3 | — | — | 3 |
| **Total** | **60** | **8** | **34** | **13** |

**≈ 115 designable screens and states**, of which **8 are conditional** on the scope decision in section 19.

🟢 High confidence: **~80%** · 🟡 Medium: **~13%** · 🔵 Conditional: **~7%**

> ⚙️ **Arithmetic note (2026-09-03).** The draft's own totals didn't reconcile — the Tabs column summed to 8 but was stated as 12, and Panels/States summed to 11 but was stated as 12. Corrected above. Given that this project exists partly because *the client's hand-computed totals don't reconcile in two of three term sheets*, we are not the ones who get to type a total by hand.

---

# 19. ✅ The one open scope decision — **resolved for design purposes**

Eight ABN screens (**AB3, AB5, AB6, AB7, AB8, AB9, AB13, AB14**) hold **faculty and institutional data**, not student progression data.

**The question for the client:** should Easy Cohort be the home of record for the **whole** ABN report, or only the **student-data modules**?

| Option | What it means | Trade-off |
|---|---|---|
| **A. Full report** *(our lean)* | Store the non-student answers as simple annual fields with prior-year carry-forward, mirroring ABN's own auto-populate behaviour | Turns a 17-module annual scramble into a review exercise. Adds 8 straightforward form screens — **not** an HR system. |
| **B. Student modules only** | Easy Cohort supplies enrolment, sites, graduation and job placement; the rest stays wherever it lives today | Smaller scope, but staff still assemble most of the report by hand each year |

## 🔥 Why this no longer blocks design *(added 2026-09-03)*

The draft treated this as a gate. It isn't one, for a reason worth stating plainly:

**All eight conditional screens are the same screen.** Every one of them is an annual form that (a) pre-fills from last year's submission, (b) asks the user to confirm or amend, and (c) reports its own completeness to the module navigator. AB5 counts faculty by teaching split; AB8 records min/max ratios; AB14 lists states used for clinicals — different *fields*, identical *pattern*.

So we design **one pattern** — the *Carry-Forward Annual Form* — and instantiate it eight times. The client's answer changes **how many instances we build**, not **what we design**. That is a build-scope question, not a design-scope question.

Two further points that de-risk it:

- Even under Option B, **AB2 (module navigator) is still required**, because staff still need to see which of the 17 modules are ours and which they assemble elsewhere. The delta between A and B is genuinely small.
- The pattern is reusable regardless: **SE2, SE4 and SE5 are also configure-once-review-annually forms.** We were building this pattern anyway.

**Decision for our purposes:** proceed as **Option A**, design the pattern once, keep the eight instances clearly marked 🔵 so they can be dropped without touching anything else. **The client's answer remains outstanding and still affects the estimate — it just no longer holds up design.**

---

# 20. Deliberately excluded

Recorded so the boundary is explicit and stays that way in client review. None of these are in our scope, and none appear in the list above.

| Excluded | Why |
|---|---|
| Student login, student portal, self-service | Students never use this system |
| Notifications to students | Client explicitly said not needed |
| LMS features — classes, assignments, homework, course content | Not an LMS; instructors teach elsewhere |
| Instructor / coursework management | Handled outside this system |
| Faculty management as a module (records, contracts, scheduling) | Only the **aggregate counts** ABN asks for, and only under Option A |
| Admissions application processing | Only the **count** of qualified applicants not admitted, which ABN requires |
| Tuition, billing, financial aid | Never mentioned; census date is the only tuition-adjacent concept, and only as a date |
| Attendance, timetabling, room scheduling | Not mentioned anywhere |
| Clinical placement management | ABN asks only which **states** are used |
| Multi-institution / tenant switching | White-label is a *future* possibility; today it means configurable branding and vocabulary, nothing more |
| Mobile app | Desktop administrative tool. See the responsive clarification below. |
| Public-facing pages | Entirely internal |

## Two clarifications *(added 2026-09-03)*

The exclusions are correct. Two of them were phrased loosely enough to promise something we shouldn't.

**1. "Responsive, but not a separate app" — too generous. Replace it with a stated target.**
The hero screen is a grid that must show a 5-semester program's **full course width** with frozen identity columns. That is structurally incompatible with a 390px phone. Promising "responsive" invites someone to open it on a phone and conclude it's broken.

> **The commitment:** desktop-first, designed at **1440px**, fully functional down to **1280px**. Tablet landscape (1024px) supported for **reading** — dashboards, student profiles, reports. The Tracker's bulk-entry mode is **explicitly desktop-only**, and says so rather than degrading silently. Below 1024px: a plain "use a larger screen" message, not a broken grid.

**2. "Notifications" excludes student notifications — but internal alerting is real and needs a stated home.**
Three things in this product are genuinely time-critical: the **ABN 30-day submission window**, **Incomplete resolution deadlines** (~30 days), and **planned reinstatements** for next term.

> **The commitment:** internal alerting means **the Needs Attention queue (D2), and nothing else.** No email, no push, no notification centre, no bell icon with a badge. Anything time-critical earns a row in that queue. This keeps a real need satisfied without a notifications subsystem creeping in through the side door.

---

# 21. Recommended design order *(revised 2026-09-03)*

Sequenced so that each screen we design informs the next, and so the riskiest thing gets attention while there's still time to change it.

| Stage | What | Why here |
|---|---|---|
| **0** | **Design system** — ✅ *unblocked* | Structure, scale, spacing, density, and the **eight semantic status colours** (which come from the client's workbook, **not** from brand). Brand primary, typeface and logo remain three swap-in token values. See section 22, point 7. |
| **1** | **App shell + Progression Tracker** (Flow 8 & the shell) — **designed together as one pass** | 🔥 **The revision that matters.** The shell exists to serve the Tracker: how thin the header can be, whether the sidebar collapses to icons, where term context lives — every one of those is decided *by* the grid's need for horizontal width. Designing the shell first in the abstract, then discovering the Tracker needs different chrome, costs a full cycle. Design the hero and its frame in the same breath. |
| **2** | **Status Changes** (Flow 9) | Opens directly from the Tracker; exceptions are 30–50% of rows. Establishes the drawer pattern used across the app. |
| **3** | **Students** — list, profile, timeline (Flow 7) | The timeline is the emotional core of "never lose history" |
| **4** | **Cohorts** (Flow 6) | Advance and Graduate close the operating loop |
| **5** | **Dashboard** (Flow 2) | Design it *after* the detail screens, so its numbers link somewhere real |
| **6** | **Setup** — Programs, Courses, Sites, Terms (Flows 3–5) | Simpler forms, and now informed by what the Tracker needs |
| **7** | **Data Import & First-Run** (Flow 17) 🆕 | Deliberately *after* Setup and Students: the import wizard maps onto fields those screens define, so designing it earlier would mean guessing at its own targets |
| **8** | **Reports & Analytics** (Flow 11) | Replaces the Program Data workbook |
| **9** | **Graduates & Outcomes** (Flow 10) | Feeds both regulatory reports |
| **10** | **ACEN Report** (Flow 12) | Now that its inputs all exist |
| **11** | **ABN Report** (Flow 13) | Largest module count, but — per section 19 — mostly one repeating form pattern |
| **12** | **Auth, Users, Settings, Audit** (Flows 1, 14–16) | Conventional screens, safely last |

**Two deliberate departures from the original research**, both now settled: the Tracker is designed **early**, not at step 6 (we have the real workbook, so the reason to delay is gone); and the app shell is designed **with** it rather than before it.

---

# 22. ✅ Review checklist — **CLOSED 2026-09-03**

> Reviewed and answered on Dinesh's instruction. Where a point was a judgement call, the call is recorded here with its reasoning, so it doesn't get re-litigated. Where a point required the *client*, that is stated rather than papered over.

---

### 1. ❓ Does the menu structure match how the staff work? Particularly the Tracker sitting second.

**✅ Yes — the order stands, with one amendment.**

The eight-item order survives scrutiny. Three independent rules — frequency, student lifecycle, produce-above-read-above-configure — all produce the same sequence, and that agreement is real evidence rather than a coincidence.

**But there is a mismatch the ordering rules hide.** The menu is ordered by *aggregate* frequency. The users are not aggregate. The **two administrative secretaries** are the heavy daily users, and their day is the Tracker; the Director and Dean are the ones who want the Dashboard. Putting Dashboard at #1 means the two people who decide whether this project succeeds land, every single morning, on a screen built for someone else — and click away from it.

> **✅ Decision: keep the menu order; make the *default landing page* role-dependent.**
> Secretaries land on the **Progression Tracker**. Director and Associate Dean land on the **Dashboard**. It's one setting, it changes no navigation, and it gives the heavy users their screen without demoting the overview for the people who actually read it.

**Two smaller judgements, both recorded so they don't get reopened:**

- **"Graduates & Outcomes" staying top-level** rather than collapsing into Cohorts. A graduated cohort *is* technically just a cohort with a status — but the work is genuinely different (licensure results after each exam window, an annual employment survey), it happens on a different rhythm, and it is **the data the client currently doesn't collect at all** — their licensure fields sit blank and employment follow-up has no home anywhere. Burying a capability gap inside a filter is how it stays a gap. Top-level makes it visible. **Keep.**
- **Eight items expanding to fourteen destinations** via sub-items under Reports, Setup and Administration. Fine. The three parents are the three least-frequent areas, so the extra click lands exactly where it costs least.

---

### 2. ❓ Any screen missing that you know the client needs?

**⚠️ Yes — one, and it's significant. Now added as Flow 17.**

**Data Import & First-Run Setup was entirely absent.** The list assumed a system that begins empty. It won't.

On go-live day this college has live cohorts mid-flight — students sitting in semester 2, 3 and 4 with two years of grades and exceptions already behind them. Without import, populating Easy Cohort means hand-typing five semesters of history for every active student, cell by cell, *before the system does anything useful at all*. That is the single most likely way this project quietly fails: not rejected, just never fully populated, with the spreadsheet kept open alongside "until we finish loading it." Which is precisely the failure condition Flow 8 already names.

There is a sharper reason still. **The severed-history problem must be solved at the moment of import.** A reinstated student appears in the source spreadsheets as two unlinked rows in two different worksheets — that is the exact mechanism of data loss this product exists to fix. If those two rows import as two students, we have faithfully reproduced the bug inside our own database on day one. **IM4 (validation & conflict resolution) is where that gets caught, and there was no screen for it.**

Six screens added (IM1–IM6). Open question #23 — *"do the spreadsheets need importing?"* — should be treated as answered **yes** and confirmed with the client, not asked as though "no" were plausible.

**Checked and found genuinely covered** (recorded so we don't re-hunt): print/export of the Tracker (section 17 print view), repeat grade attempts (ST5), global search (X2), planned reinstatements (C10), curriculum versioning (P7), session recovery mid-bulk-entry (~~A5 +~~ **TR8 only**, since A5 was removed on 2026-09-03 — so TR8 is now load-bearing on its own).

**One thing that is covered but under-specified:** the **Notes column**. It carries heavy real use in the client's workbook, and TR1 lists it as "pinned at the far right." But under "never lose history," notes cannot be an overwritable cell — they need to be **append-only entries with author and timestamp**. Not a missing screen; a design constraint to carry into stage 1.

---

### 3. ❓ Any screen here that shouldn't be — anything that feels like scope creep?

**⚠️ Yes — three. All now removed or folded.**

| Screen | Verdict | Reasoning |
|---|---|---|
| **TR7 Saved views** | ⏸️ **Deferred** | Four users, one grid. TR2's cohort selector already holds the filter state. Nothing in any client material suggests anyone wants to *name and save* a filter combination. This is a product-instinct feature, not an evidenced one. |
| **SE6 Branding** | ⏸️ **Deferred** | Section 20 explicitly calls white-label a *future* possibility. Building its configuration screen now is designing for a customer who doesn't exist. Proper design tokens make the eventual swap cheap. |
| **G7 Missing outcomes queue** | ↩️ **Folded into G1** | G1 already flags cohorts with missing licensure or employment data. A saved "incomplete only" view on that list does the entire job. The gap stays visible; it just doesn't need its own route. |

**Deliberately kept, having been challenged:**
- **X1 Audit log** — open question #24 asks whether audit logs are required. Given "never lose history" is the product's *reason for existing*, and given both regulatory submissions must be defensible to an outside body, the answer is yes. Not creep.
  - ⏸️ **Updated 2026-09-03:** the audit *screen* is deferred to Phase 2; the audit *trail* is not. The distinction matters because a screen can be added whenever, and history that was never captured cannot. See FLOW 16 above.
- **G3 and G4 as separate screens** — they look duplicative and are not. G3 is the college's own per-cohort tracking; G4 is the Alabama Board of Nursing's published figure for first-time takers. Merging them would put a wrong number on an accreditation submission.
- **The 19 ABN screens** — not creep, and per section 19 they are one pattern repeated, not nineteen designs.

**Net effect:** −3 screens removed, +6 added. Section 18's totals updated — and corrected, since the draft's own column sums didn't reconcile.

---

### 4. ❓ Do you agree with the ABN scope recommendation (Option A, section 19)?

**✅ Yes — and more importantly, it should never have been a blocker.**

Option A is right on the merits: the value of Easy Cohort holding the whole ABN report is that a **30-day statutory window against an immutable portal** becomes a review exercise instead of an annual scramble. Prior-year carry-forward mirrors what ABN's own portal already does. The cost is eight simple annual forms — which is emphatically not an HR system.

**But the reframing matters more than the recommendation.** All eight conditional screens are *the same screen with different fields*: pre-fill from last year → confirm or amend → report completeness. So Option A costs **one pattern design**, not eight screen designs. The client's answer determines how many instances get built — a build-scope question, not a design-scope one. And that same Carry-Forward Annual Form pattern is needed for SE2, SE4 and SE5 regardless, so we were designing it either way.

Section 19 has been rewritten accordingly. **The question stays open with the client and still affects the estimate. It no longer holds up design.**

---

### 5. ❓ Do you agree with designing the Tracker early (stage 2) rather than late?

**✅ Yes — strongly. And it should move earlier still, merged with the app shell.**

The case for early is settled: highest risk, highest value, the reason the product exists, and the bar it must clear is absolute — *if a secretary keeps Excel open alongside it, the project has failed.* You cannot discover that in the final week.

There's a second reason the draft doesn't state: **the Tracker is where this product's entire visual vocabulary gets invented.** Table density, cell states, inline editing, the eight status colours in situ, the drawer pattern, keyboard affordances, how a computed number invites a click — every one of those is settled by the Tracker and then borrowed by twenty other screens. Design it late and you retrofit twenty screens to it, or worse, you don't.

**The amendment:** stages 1 and 2 should be **one pass, not two.** The shell exists to serve the grid. Whether the sidebar collapses to icons, how thin the header can be, where term context sits — those are all answers to *how much horizontal room does the Tracker need*. Design the shell first in the abstract and we'll rework it the moment the grid appears. Section 21 updated.

---

### 6. ❓ Are the exclusions in section 20 correct — nothing there that's actually wanted?

**✅ Yes, all twelve are correct and well-evidenced. Two needed tightening rather than changing.**

**"Responsive, but not a separate app" was over-promising.** A grid showing a five-semester program's full course width with frozen identity columns is structurally incompatible with a phone. Say what we'll actually deliver: **designed at 1440px, fully functional to 1280px, tablet landscape for reading only, Tracker bulk entry explicitly desktop-only, and an honest "use a larger screen" below 1024px rather than a broken grid.** "Responsive" unqualified is a promise that gets tested on a phone and judged as a bug.

**"Notifications" correctly excludes students — but internal alerting is real and needed a home.** The ABN 30-day window, ~30-day Incomplete deadlines, and next-term planned reinstatements are all genuinely time-critical. They belong in the **Needs Attention queue (D2) and nowhere else** — no email, no bell icon, no notification centre. Stated explicitly, because "we need reminders" is exactly how a notifications subsystem arrives uninvited.

Both clarifications added to section 20.

---

### 7. ❓ Send brand details so stage 0 can begin.

**⚠️ Still outstanding — but it blocks far less than we assumed.**

The draft treated brand as an all-or-nothing gate on the design system. It isn't, for one specific reason:

> 🔥 **The eight status colours are not brand colours.**

Red, orange, yellow, pale peach, light blue, grey, light plum, light green come from the client's own `COLOR CODES` worksheet. They are **semantic and already in use** — staff read them fluently today, and section 15 commits us to keeping their meanings exactly. No brand palette gets to overrule them. Which means **the most colour-critical surface in the entire product — the Tracker grid — is not blocked by brand at all.**

What brand actually gates is three token values: **primary/action colour, typeface, logo.** Everything else in stage 0 — spacing scale, type scale, density, grid, elevation, focus states, table anatomy, form anatomy, the semantic status palette — is structural and can be built today.

> **✅ Decision: stage 0 starts now** on a complete token architecture, with those three values as neutral, clearly-marked placeholders in a single file. Swapping them later is a token change, not a redesign.

**Two things still genuinely needed:**
- 🔴 **Brand primary, typeface, logo** — from Dinesh. Not blocking, but the longer they're placeholders, the more screens get reviewed in the wrong skin.
- 🟡 **The real `COLOR CODES` hex values** — ours are estimated from screenshots. Worth requesting, though pale spreadsheet fills will need accessibility adjustment regardless, so this changes our starting point rather than our outcome.

---

## ✅ Checklist status: CLOSED

| # | Point | Outcome |
|---|---|---|
| 1 | Menu structure | ✅ Agreed · amended with role-based landing page |
| 2 | Anything missing | ⚠️ Flow 17 — Data Import & First-Run added (6 screens) |
| 3 | Anything that's creep | ⚠️ TR7 & SE6 deferred · G7 folded into G1 |
| 4 | ABN scope (Option A) | ✅ Agreed · reframed as one pattern · no longer blocks design |
| 5 | Tracker early | ✅ Agreed · moved earlier, merged with app shell |
| 6 | Exclusions | ✅ Correct · responsive target and internal-alerting home made explicit |
| 7 | Brand details | ⚠️ Outstanding · stage 0 proceeds on placeholder tokens |

**Design has started. Step 3 is open.**

---

## 📌 What remains outstanding — and why none of it blocks

Recorded honestly, so nobody is surprised later.

| Outstanding | Owner | Real impact on design |
|---|---|---|
| Brand primary, typeface, logo | Dinesh | Three token values. Screens get reviewed in a neutral skin until they arrive. |
| Real course catalogue | Client | Column *labels* and *count* in the Tracker. Mitigated by designing the grid for the worst realistic width (40+ columns) rather than a comfortable one. |
| Blank ABN form | Client | Dropdown options and checklist items — field-level content inside a form pattern that doesn't change. |
| ACEN "Section 1: General Information" | Client | Additional fields on AC2. Additive. |
| Client video | Client | The only genuine unknown-unknown. Outstanding since day 1; waiting further buys nothing. |
| Exact `COLOR CODES` hex values | Client | Starting point for the status palette. Needs accessibility adjustment either way. |
| Full ABN report vs student modules | Client | Instance count, not design. See section 19. |
| Role permissions (Q25) | Client | U2/U3 field content. Doesn't change the screen list. |

**The six questions the understanding doc rated 🔴 "would change the design" were, on inspection, all data questions rather than design questions** — what `*` means, whether D/F grades are recorded, what happens to a reinstated row today, the declared ABN graduation method, the ABN scope, and the advertised program length + census rule. Every one of them is a *value* that lands in a screen we can already draw: a cell value with a tooltip, a permitted-grades list, a stored method string, a settings field. None of them changes a layout or an interaction.

That distinction — **structural unknowns block design; content unknowns don't** — is the reason this checklist can close today.

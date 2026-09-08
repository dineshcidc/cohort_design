# Easy Cohort — Complete Project Understanding (A–Z)

> **Version 2** · Updated **2026-09-02**, after reviewing all four sets of client materials.
> **Version 1** was written from the research notes alone, before any client file had been seen. Several things in it were wrong. Section 16 lists exactly what changed and why.

---

## How to read this document

| Tag | Meaning |
|---|---|
| ✅ **Confirmed** | Seen in the client's own files, or stated directly in the research |
| 🤔 **Our reading** | Our interpretation or design conclusion — reasonable, but ours |
| ❓ **Open** | Genuinely unknown, needs the client |

**Where the detail lives.** This document is the overview. Each client file has its own deep-dive:

| Topic | Deep-dive document |
|---|---|
| 1. Semesterly Progression Tracking Excel | [Topic 1 →](../04-client-docs/Semesterly%20Progression%20Tracking%20Excel/UNDERSTANDING.md) |
| 2. Program Data Example Excel | [Topic 2 →](../04-client-docs/Program%20Data%20Example%20Excel/UNDERSTANDING.md) |
| 3. ACEN Annual Report Information | [Topic 3 →](../04-client-docs/ACEN%20Annual%20Report%20Information/UNDERSTANDING.md) |
| 4. Alabama Board of Nursing Annual Report | [Topic 4 →](../04-client-docs/Alabama%20Board%20of%20Nursing/UNDERSTANDING.md) |

---

    # 1. The project in plain words

    **A community college runs nursing programs. Staff track every student's journey — from the day they start, through every semester and every course, including everyone who fails, leaves, comes back or changes cohort, until they graduate. Today all of this lives in Excel. Easy Cohort replaces those spreadsheets with one system that never loses a student's history and produces the reports two regulators demand each year.** ✅

    ## What it is not

    | Not this | Why it matters to us |
    |---|---|
    | **Not an LMS** | No classes, assignments, homework or course content. Instructors handle teaching elsewhere. ✅ |
    | **Not student-facing** | Students never log in. No portal, no self-service, no notifications to students. ✅ |
    | **Not a big system** | Around 4 users, low traffic. A small MVP. Simplicity is a requirement. ✅ |

    ## Why it exists — the one-sentence version

    The client's students **don't finish at the same pace**, and a spreadsheet can only hold a straight line. Every student who fails, pauses or returns forces staff to either **overwrite** their old record (history gone) or **duplicate** them onto a second row (counted twice, reports wrong). There is no good option in Excel. 🤔

    ---

    # 2. Where our understanding comes from

    | Source | Status |
    |---|---|
    | 3 research/meeting notes | ✅ Read |
    | **Semesterly Progression Tracking Excel** — 11 tab screenshots | ✅ **Reviewed** |
    | **Program Data Example Excel** — 4 tab screenshots | ✅ **Reviewed** |
    | **ACEN Annual Report Information** — text | ✅ **Reviewed** (marked "partial" by ACEN; references a Section 1 we don't have) |
    | **Alabama Board of Nursing Annual Report** — instructions text | ✅ **Reviewed** (references a blank form we don't have) |
    | **Client video** | ❌ **Not seen** — expected to cover current process, pain points, expectations |

    🤔 We now have real structural knowledge of the workflow and both reports. What remains missing is mostly **values, not structure**: real course names, dropdown options, and the exact figures behind formulas.

    ---

    # 3. Who uses it

    Around **4 internal staff**. Nobody else. ✅

    | User | Role | What they do |
    |---|---|---|
    | **Director of Nursing Programs** | Oversight | Reads dashboards, reviews cohort performance, signs off regulatory reports |
    | **Associate Dean** | Program administration | Monitors progression, handles the exceptions |
    | **Administrative Secretaries (×2)** | Daily data entry | The heavy users — students, grades, statuses, reports |

    🤔 **The two secretaries decide whether this project succeeds.** They're the ones typing all day. The Director and Dean mostly read. Design for the typists; give the readers clarity.

    ❓ Do the roles need different permissions, or can all four do everything?

    ---

    # 4. The problem, concretely

    The research gave us this exact case: ✅

    > **Student A** started January 2025 in Cohort 1 → failed Semester 2 → left the program temporarily → re-entered January 2026 into Cohort 3 → graduation date changed.

    **And in Topic 1 we found the precise mechanism of failure:** when a student is reinstated into a different cohort, **there is no link between their row in the old cohort's worksheet and their row in the new one.** ✅ The two records simply have no relationship. That is where the history is lost — not through carelessness, but because a spreadsheet cannot express it.

    Three problems follow: 🤔
    1. **Data entry corrupts history** — the only ways to record a change are overwrite or duplicate
    2. **The numbers can't be trusted** — we found hand-computed totals that don't reconcile in 2 of 3 term sheets (Topic 2)
    3. **Reports are rebuilt by hand every year** — for two different regulators with different rules

    ---

    # 5. The program model ✅ *(new — this was not understood in Version 1)*

    This is foundational, and we now know it properly.

    ```
    ADN — Associate Degree Nursing  ("1plus1" program type)
    │
    ├── Semesters 1–3 ──► 🎓 PN EXIT POINT
    │                     Eligible to sit NCLEX-PN and practise as an LPN
    │                     These students are the "Embedded PNs"
    │
    └── Semesters 4–5 ──► 🎓 ADN completion, eligible to sit NCLEX-RN
        ├── Traditional track
        └── Mobility track  (LPN → RN entry route)

    PN — Practical Nursing  ("Stand-Alone PN")
    └── 3 semesters, delivered at the Martin and Bibb sites
    ```

    **How we know:** the ABN instructions describe a **`1plus1`** program type that *"allows student(s) the option to test for LPN after completion of the third semester"*. ✅

    🤔 And it explains four things we'd seen separately and couldn't connect:

    | Clue | Where we found it | What it actually was |
    |---|---|---|
    | Two `Semester 3 course` columns — **NUR 114, NUR 115** | Topics 1 & 2 | They sit **exactly at the PN exit point** |
    | An `Embedded PNs` headcount bucket | Topic 2 | ADN students who qualify for the PN credential |
    | ACEN's warning about **unduplicated head count** | Topic 3 | Precisely the double-counting risk a 1plus1 program creates |
    | A `Semester 1 - Transition` worksheet with a "Transition Course" | Topic 1 | 🤔 Most likely the **Mobility** track |

    ## The structural hierarchy

    Reports need to slice by all of these, so all of them are real: ✅

    ```
    Program  (ADN · PN)
    └── Track  (Traditional · Mobility  /  Embedded · Stand-Alone)
            └── Site  (Martin · Bibb · …)
                └── Sitting  (a.m. · p.m.)
                        └── Cohort  — identified by expected graduation month/year
                            └── Students  (original members + reinstated joiners)
    ```

    ❓ Is "Mobility" the same as the tracker's "Transition"? Are `PN a` / `PN b` the Martin and Bibb sites?

    ---

    # 6. Core concepts — our shared vocabulary

    **Program** — a qualification with a fixed semester structure. ADN = 5 semesters, PN = 3, Mobility = 2 or 3. ✅

    **Semester** — a stage in a program, containing required courses. ✅

    **Course** — and there are **two distinct kinds**, which the client treats very differently: ✅

    | | **Nursing courses** | **Required academic courses** |
    |---|---|---|
    | Example | NUR 114, NUR 115, NUR 209 | BIO 201 |
    | Taken in strict order? | ✅ Yes | ❌ **No — taken whenever they fit** |
    | Failure marked | 🔴 Red | 🟠 Orange |

    🤔 That second column is important: we saw a student who had completed a **semester-3 academic course** while their **semester-2 nursing course was still blank**. General-education courses get taken whenever they fit a timetable. **Our design must never enforce left-to-right completion.**

    **Cohort** — students who started the same program in the same period. ✅

    🔥 **Cohorts are identified by their expected graduation month and year** — `0825` = August 2025, `1224` = December 2024. ✅ This is the client's own convention from Topic 2, and it's far better than the tracker's approach of naming worksheets after the current semester. **We should adopt it.** Graduation happens three times a year: **May, August, December.** ✅

    **Census date** — the moment 100% tuition refund lapses on a student's **first nursing course**. ✅ This defines the denominator for ACEN's completion rate. A student who leaves before it is never counted at all.

    **Event** — 🤔 our term for a dated, reasoned record of something that happened ("Aug 2026 — transferred to Cohort B"). We're confident this is the real backbone of the system, and everything else is a view onto it. Section 7 explains why this is now proven rather than assumed.

    ---

    # 7. 🔥 Why history must be an event log — now proven, not assumed

    In Version 1 this was our strongest hunch. The client files turned it into a hard requirement, for two independent reasons. ✅

    ## Reason 1: the ACEN completion formula needs original cohort, forever

    ACEN's definition: completion means finishing **within the advertised program length (on-time)**, measured from the census date. ✅

    We saw this in action in Topic 2. A PN cohort recorded **Started 14, Ended 14** — yet its stated completion rate was **11 ÷ 12 = 91.6%**. Two of the 14 had *joined by reinstatement*; they graduated, but they are **excluded** from this cohort's rate, because completion is measured against the cohort's *original* intake. ✅

    🤔 So for every student we must know permanently: **which cohort did you originally start in, and which cohort did you graduate with?** Lose the first and the headline accreditation number cannot be produced at all.

    ## Reason 2: three different census dates

    Each regulator counts enrolment at a different moment: ✅

    | Purpose | Counting point |
    |---|---|
    | ACEN completion rate | Census date — 100% refund lapse on the first nursing course |
    | ACEN enrolment | A specific October date (Oct 13 in 2025) |
    | ABN enrolment | **First day of Fall classes** |

    🤔 To answer all three we must be able to reconstruct **who was enrolled on any given past date**. That is only possible with dated, append-only events. **This settles the data model.**

    ## The relationships

    Configuration flows down: ✅
    ```
    PROGRAM → SEMESTERS → COURSES → COHORT → STUDENTS → PROGRESS → REPORTS
    ```

    A student's life flows forward: ✅
    ```
    Student → Original cohort → Semester progress → Pass / Fail / Delay
            → Reinstatement (if any) → New cohort → Completion / Graduation
            → Licensure exam → Employment follow-up
    ```

    🤔 The key point: **a student's cohort, status and semester are each a list over time, not a single value.** The moment we store "current cohort" as one field, we've lost the project.

    ---

    # 8. Student statuses — the client's real vocabulary ✅

    The tracker has a `COLOR CODES` worksheet. This is their actual, in-use status language — and it differs from the nine statuses we'd assembled from the research.

    | Colour | Client's exact wording | Level |
    |---|---|---|
    | 🔴 Bright red | **UNSUCCESSFUL IN SEMESTER COURSE** | Student |
    | 🟠 Orange | **UNSUCCESSFUL IN REQUIRED ACADEMIC COURSE** | Student |
    | 🟡 Yellow | **WITHDREW** | Student |
    | 🩹 Pale peach | **WITHDRAWAL IN PROCESS** | Student |
    | 🔵 Light blue | **INCOMPLETE GRADE** | **Course** |
    | ⚪ Grey | **REINSTATED** | Student |
    | 🟣 Light plum | **OPTED OUT OF PROGRAM TEMPORARILY** | Student |
    | 🟢 Light green | **OPTED OUT OF PROGRAM PERMANENTLY** | Student |
    | — no fill — | *Active* (normal) | Student |
    | — moved to a "grads" worksheet — | *Graduated* | Student |

    ❓ Exact hex values need reading off the real file — ours are estimates from screenshots.

    ## Five things this tells us

    **1. "Unsuccessful" is two statuses, not one.** ✅ Failing a **nursing** course (red) is different from failing a **required academic** course (orange). We saw it live in a note: *"5 failed, 1 failed BIO 201"* — counted separately. 🤔 They almost certainly have different consequences, since a failed nursing course breaks the sequence.

    **2. Withdrawal is a two-stage pipeline.** ✅ *Withdrawal In Process* → *Withdrew*. Staff need to see who is currently mid-process.

    **3. "Incomplete" is course-level, not student-level.** ✅ It has both a colour **and** a cell value (`I`). This resolves a confusion from Version 1: **we need statuses at two levels** — course outcomes, and student status.

    **4. Their word is "Reinstated", not "Re-entered".** ✅ "Re-entered" appears in the research but never in their working files. Lead with their vocabulary.

    **5. 🔥 Only exceptions get colour.** ✅ Active students are plain white. That instinct is exactly right and we must keep it — a grid where every row is coloured would be unreadable. **Normal is quiet; exceptions are loud.**

    ## Status is permanent history, not current state

    ✅ On the graduate archive worksheets, students who were reinstated years earlier are **still marked grey**. A student who was reinstated is marked reinstated forever.

    🤔 The client is already treating status as permanent history. That's our "never lose history" requirement showing up in their own behaviour — and it means a graduate's record must still carry the marks of their journey.

    ## Exceptions are not edge cases

    ✅ On one worksheet, **roughly half the visible rows were coloured** — 4 red, 1 yellow, 1 grey out of ~13. Another showed 5 red and 6 grey out of ~26.

    🤔 **Exception handling is the main event, not a side path to hide in a menu.** A design optimised only for the happy path would fail on the first real cohort.

    ---

    # 9. The student lifecycle, start to end

    ## The happy path ✅
    ```
    Added → Assigned to a cohort → Semester 1 → Semester 2 → … → 🎓 Graduated
    ```

    ## The exception paths — where the real work is ✅

    | | What happens | Consequence |
    |---|---|---|
    | **A. Fails a nursing course** | Marked Unsuccessful (red) | Breaks the cohort sequence; must repeat; expected completion date shifts |
    | **B. Fails an academic course** | Marked Unsuccessful (orange) | 🤔 May not break the sequence |
    | **C. Withdraws** | In Process → Withdrew | Still counts in the cohort's starting numbers and in attrition |
    | **D. Opts out** | Temporarily or permanently | ✅ Temporary opt-out records an **intended return term** |
    | **E. Reinstated** | Returns, often into a **different cohort** | ✅ Joins mid-programme; original cohort must be preserved |
    | **F. Gets an Incomplete** | Course-level `I` | ✅ Has a **~30-day resolution deadline** and an outcome |
    | **G. Wins a grade appeal** | A failure is reversed | ✅ Grades change retroactively; the original must not be erased |

    ## 🔥 The lifecycle continues after graduation ✅ *(new in Version 2)*

    Version 1 stopped at "Graduated". It can't — both regulators require post-graduation outcomes.

    ```
    🎓 Graduated
        ↓
    Sat the licensure exam  (NCLEX-RN or NCLEX-PN, first-time takers)  →  passed / failed
        ↓
    Contacted for employment follow-up
        ↓
    Responded?  →  Employed in a nursing role the program prepared them for?
    ```

    🤔 This is a new lifecycle stage with a small set of new fields. Cheap to build — and **impossible to report without.**

    ---

    # 10. The operational rhythm of a year 🤔

    ```
    SETUP (once)          Programs → semesters → courses → sites → users
                                    ↓
    INTAKE                Create cohort → add students   (Fall and Spring only — no Summer intake ✅)
                                    ↓
    TERM IN PROGRESS      Students active. Little data entry.
                                    ↓
    END OF SEMESTER 🔥    Bulk-enter outcomes for the whole cohort
                        Most pass → advance.  Some fail / withdraw → exceptions
                                    ↓
    EXCEPTIONS            Repeat · transfer · opt out · reinstate
                        Each one dated, reasoned, history preserved
                                    ↓
    COHORT ADVANCES       Repeat per semester (5× ADN, 3× PN)
                                    ↓
    GRADUATION            May · August · December ✅
                                    ↓
    POST-GRADUATION       Licensure results, then employment follow-up
                                    ↓
    ANNUAL REPORTING 🔥   ABN: Oct 1 – Sep 30, submitted within 30 days of notification
                        ACEN: Jul 1 – Jun 30
    ```

    🤔 **The app has two peak moments** — end-of-semester bulk entry, and annual reporting. Everything else is quiet. Design for the peaks.

    ---

    # 11. What the app must do

    | # | Module | Purpose |
    |---|---|---|
    | 1 | **Dashboard** | Program health: headcounts, progression, cohort summaries, what needs attention |
    | 2 | **Students** — list + profile | Records, and each student's full preserved journey |
    | 3 | **Cohorts** — list + detail | Cohort rosters, progress, incoming reinstatements |
    | 4 | **Programs & Curriculum** | Programs, tracks, semesters, course catalogue |
    | 5 | **Progression Tracker** 🔥 | The spreadsheet replacement — the hero screen |
    | 6 | **Status changes & transfers** | Guided actions, each with effective date + reason |
    | 7 | **Student history / timeline** | The journey, visible and continuous across cohorts |
    | 8 | 🆕 **Post-graduation outcomes** | Licensure results + employment follow-up survey |
    | 9 | **Reports & analytics** | Progression, completion, graduation, retention, exports |
    | 10 | 🆕 **ACEN report builder** | Separate from ABN — different rules entirely |
    | 11 | 🆕 **ABN report builder** | 17 modules, portal-ordered worksheet |
    | 12 | 🆕 **Sites** | Name, address, administrator, student counts |
    | 13 | **Users & access** | The 4 internal accounts |
    | 14 | **Settings** | Terms, statuses, ELAs, program lengths, census dates, branding |

    🆕 = new in Version 2, discovered from the client files.

    ---

    # 12. The user flows

    | # | Flow | Frequency |
    |---|---|---|
    | 1 | Sign in → dashboard | Daily |
    | 2 | Set up a program: semesters, courses, credit and contact hours | Rare |
    | 3 | Create a cohort for a program, track, site and intake | A few times a year |
    | 4 | Add students and assign them to a cohort | In admission batches |
    | 5 | 🔥 **Record a whole cohort's semester outcomes** | **End of every semester — the heaviest flow** |
    | 6 | Handle a failure — nursing or academic | Ongoing |
    | 7 | Withdraw or opt out a student, with date and reason | Ongoing |
    | 8 | Reinstate a student into a cohort, working out remaining requirements | Ongoing |
    | 9 | Transfer a student between cohorts | Ongoing |
    | 10 | Resolve an Incomplete before its deadline | Ongoing |
    | 11 | Apply a grade appeal outcome | Occasional |
    | 12 | Advance a cohort to its next semester | Per term |
    | 13 | Graduate a cohort; record actual completion dates | 3× a year |
    | 14 | 🆕 Record licensure results for a graduated cohort | After each exam window |
    | 15 | 🆕 Run the graduate employment follow-up survey | Annual |
    | 16 | Look up one student's full story | Ongoing |
    | 17 | Review cohort / program performance | Weekly–monthly |
    | 18 | Generate and export an operational report | Periodic |
    | 19 | 🔥 **Produce the ACEN annual report** | **Annual, high-stakes** |
    | 20 | 🔥 **Produce the ABN annual report** | **Annual, legally required, 30-day window** |
    | 21 | Manage users and settings | Rare |

    🤔 **Flow 5 is a bulk operation.** At the end of a semester a secretary sits with 50 students' results and enters them all. If we design it as "open student → edit → save → back → next student", we've built something **worse than the spreadsheet**. This single realisation should shape the hero screen.

    ---

    # 13. Regulatory reporting — two different reports ✅

    This is the part Version 1 understood least. The two regulators are **genuinely different**, and one screen for both would produce wrong submissions.

    | | **ACEN** (accreditation) | **ABN** (legal requirement) |
    |---|---|---|
    | Basis | Accreditation body | **Admin Code 610-X-3-.03(6)** |
    | **Reporting period** | **Jul 1 – Jun 30** | **Oct 1 – Sep 30** |
    | Enrolment counted | Specific October date, **unduplicated head count**, excludes pre-nursing | **First day of Fall classes**, per nursing course band, and per site |
    | Completion / graduation | **Prescribed formula** — on-time only | **You declare your own method** in free text |
    | Licensure pass rate | From the **state board**, first-time takers, calendar year | Not in our excerpt |
    | Job placement window | ~1 year | **6–12 months** |
    | Job placement input | **Three raw counts**; rate = employed ÷ **respondents** | **One percentage** + method + total-or-sampling |
    | Targets | **ELA** per outcome, with a Yes/No verdict | None |
    | Faculty data | Not in our excerpt | **Extensive** — FTEs, degrees, ratios, vacancies |
    | Curriculum data | Not in our excerpt | **Full catalogue** with credit and contact hours |
    | Submission | ❓ Unknown | **Online portal**, module by module, **frozen once submitted** |
    | Window | ❓ Unknown | **30 days** from notification |
    | Sign-off | — | **Attestation of 8 items** by the Program Administrator |

    ## Three consequences

    **1. 🔥 It's a portal, so we don't build a PDF.** ✅ ABN's report is typed into their web form across 17 modules, entries are lost if you don't save each one, and it's immutable after submission. 🤔 **Our job is a module-by-module, copy-ready worksheet in the portal's exact order**, with every number computed and validated beforehand — so staff fill the portal in one confident pass instead of hunting for figures against a session timeout.

    **2. 🔥 The same college legitimately reports two different graduation rates.** ✅ ACEN prescribes the formula; ABN asks the program to state its own method. 🤔 We must store their declared method as reusable text, show both figures clearly labelled, and **never try to reconcile them**.

    **3. One survey, two different answers.** ✅ Job placement is computed differently by each regulator from the same underlying data. 🤔 So capture the survey at **student level** and derive each regulator's figure separately.

    ## ACEN's key definitions, exactly ✅

    - **Completion rate** — students who finish **within the advertised program length**, measured from the census date (100% refund lapse on the first nursing course) to conferral of the award
    - **Enrolment** — unduplicated head count on a fixed October date, all program options, **excluding pre-nursing students**
    - **Licensure pass rate** — the **state board's** published figure for **first-time test takers** in a calendar year. **Not ours to calculate.**
    - **Job placement** — three counts: total graduates → responded to contact → reported relevant employment. Rate = third ÷ **second**
    - **ELA** (Expected Level of Achievement) — a faculty-set target per outcome, with a Yes/No "at or above?" verdict and follow-up questions. Minimum value 2.
    - **Formatting** — no `%` symbol; `XX`, `X.XX`, `XX.XX`, `XX.X`; never `0.XX`

    🤔 Those formatting and containment rules are a gift: the research asked for *"validation / missing-data indicators"*, and here is a real ruleset we can implement.

    ---

    # 14. ✅ The scope gap from Version 1 — now resolved

    Version 1 flagged a risk: *the regulatory reports need data the system doesn't hold.* Three options were listed. With all four topics reviewed, here is the answer:

    | Data | Verdict | Why |
    |---|---|---|
    | Student progression, cohorts, enrolment, graduation | 🖥️ **Compute it** | Core system. Non-negotiable. |
    | **Licensure results** | ✍️ **Capture it** | ✅ Already in the client's model — the Program Data workbook has *"Number tested / Number passed / NCLEX Pass Rate"* fields, **currently blank** |
    | **Job placement survey** | ✍️ **Capture it** | ✅ Both regulators need it; **nothing in any client file supports it today**. A genuine new need. |
    | **Program sites** | 📋 **Hold as data** | ✅ Already in their model — Martin and Bibb; ABN requires name, address, administrator and student count per site |
    | **Course catalogue** | 📋 **Hold as configuration** | ✅ ABN mandates the exact fields — a free specification for our Programs module |
    | **ELA targets, program lengths, census dates** | ⚙️ **Settings** | Configured once, reused annually |
    | **Faculty, FTEs, ratios, vacancies, accreditation visits** | ❓ **A client decision** | See below |

    ## ❓ The one genuine scope decision

    Of ABN's 17 modules, only about **four** are student-progression data. The majority is faculty establishment, institutional facts and narrative. ✅

    **The question for the client:** does Easy Cohort become the home of record for the **whole** ABN report — gaining the year-over-year carry-forward that makes the 30-day window painless — or only for the **student modules**, leaving the rest wherever it lives today?

    🤔 Our lean: store the non-student answers as **simple annual fields with prior-year carry-forward**, mirroring ABN's own auto-populate behaviour. That delivers most of the value and stops well short of building an HR system. But it's their call, and it affects the estimate.

    ---

    # 15. What matters from a UI/UX perspective

    ## The principles the research states ✅

    Simple · Administrative · Data-focused · Easy to scan · Familiar to spreadsheet users · Fast for repetitive work · Clear about status · Safe when editing critical data.

    And the governing rule: ✅ **they're leaving Excel — don't make common tasks harder than the spreadsheet was.**

    ## What the client files taught us 🤔

    **On the hero screen**

    1. **Keep their grid.** Students as rows, courses as columns, grouped under semester banners. They know this shape — don't reinvent it.
    2. **Show the full program width**, all 5 or 3 semesters, with the current semester emphasised rather than the rest hidden.
    3. **Freeze the identity columns** (ID, last name, first name) while course columns scroll sideways.
    4. **Distinguish the two course types visually** — nursing vs required academic. They fail differently, so they should read differently.
    5. **Never enforce sequence.** Any cell editable at any time. No greying out "future" columns.
    6. **Design for bulk entry** — keyboard down and across, a whole cohort in one pass.
    7. **Cells need non-grade values** — `I` for Incomplete, and whatever `*` turns out to mean.
    8. **Cohort advancement is a button, not a rename.** This replaces their manual worksheet-renaming ritual each term.
    9. **Graduating is a status change, not a move.** Their "grads" worksheets become a filter.

    **On colour and status**

    10. **Keep their colour meanings** — red, orange, yellow, blue, grey, plum, green, peach. Instant familiarity, zero cost.
    11. **Only exceptions get colour.** Normal students stay quiet.
    12. **Colour + label, never colour alone** — eight pale fills are hard to tell apart, and these get printed.
    13. **A visible legend**, like their `COLOR CODES` worksheet.

    **On safety and trust**

    14. **Frictionless routine edits; deliberate confirmation for irreversible, life-affecting events** — withdraw, graduate, transfer. Plus undo, plus visible history.
    15. **History must be visible, not just stored.** A student's timeline should be a first-class view.
    16. **Computed numbers must be traceable** — click a rate, see the students behind it.
    17. **Label every reported field by source** — computed / configured / external / entered. That's what makes a regulatory report defensible.
    18. **Show what's missing** before someone submits — missing completion dates, absent licensure figures, unanswered survey responses.

    **On the product overall**

    19. **Nothing hard-coded to this college** — white-label future. Program names, statuses, colours, branding all configurable.
    20. **It should feel calm.** These are administrators, not power users. Orderly and unambiguous beats clever.

    ---

    # 16. What changed from Version 1

    Worth reading, because it shows where assumptions were wrong.

    ## ✏️ Corrections

    | Version 1 said | Reality |
    |---|---|
    | Reporting period is *"Oct 1 → July"* | **Two periods**: ABN Oct 1 – Sep 30, ACEN Jul 1 – Jun 30. V1 had them conflated. |
    | Programs: RN, PN, maybe Transition | **ADN (1plus1: Traditional + Mobility)** and **PN (Embedded + Stand-Alone)**, across **sites** and **sittings** |
    | 9 statuses we assembled ourselves | **8 real colour codes** from the client's own legend |
    | One "Unsuccessful" status | **Two** — nursing course vs academic course |
    | One "Withdrawn" status | **Two-stage** — In Process → Withdrew |
    | "Incomplete" — grade or status? | **Course-level**, with a `I` cell value and a ~30-day deadline |
    | "Re-entered" | Their word is **Reinstated** |
    | Tracking might be per semester | Definitively **per course** |
    | Students progress left to right | **Academic courses are taken out of order** |
    | Completion = graduates ÷ intake | **On-time** completers ÷ **census-date** headcount |
    | We'd compute the NCLEX pass rate | It comes **from the Alabama Board of Nursing** |
    | Job placement = a percentage | **Three counts**, rate = employed ÷ **respondents** |
    | One regulatory reports screen | **Two separate builders** |
    | Lifecycle ends at graduation | **Continues** through licensure and employment |
    | Certification exam pass rate might apply | **Does not apply** — graduate/APRN programs only |

    ## ➕ New in Version 2

    1. The **1plus1 program model** with a PN exit at semester 3 — explains "Embedded PN" ✅
    2. **Cohort identity = expected graduation month/year** ✅
    3. The **progression chain**: next term's Started = this term's Ended + reinstated joiners — verified on 5 cohorts ✅
    4. **Census date** as the completion-rate anchor ✅
    5. **Three different enrolment counting points** ✅
    6. **Sites** as a real dimension — Martin, Bibb ✅
    7. **Real course codes** — NUR 114, NUR 115, NUR 209, BIO 201 ✅
    8. **Post-graduation stage** — licensure + employment ✅
    9. **ABN is a portal**, immutable after submission, 30-day window ✅
    10. **ABN asks for a method, not a formula** ✅
    11. **ABN's mandated course fields** — a spec for our curriculum module ✅
    12. **Grade appeals** reverse failures retroactively ✅
    13. **Opt-outs carry an intended return term** ✅
    14. **Planned reinstatements** are tracked in advance ("4 will join as reinstaters") ✅
    15. **Qualified-but-not-admitted** applicants + constraints — admissions data we hold nowhere ✅
    16. **Hand-computed totals don't reconcile** in 2 of 3 term sheets ✅

    ## ✅ Confirmed — the three calls from Version 1 all held

    1. **End-of-semester entry is a bulk operation** — confirmed by the grid's shape
    2. **Events/history are the backbone** — now *proven* by the completion formula and the three census dates
    3. **The regulatory data gap was real** — and is now resolved (section 14)

    ---

    # 17. Open questions

    Consolidated across all four topics, ordered by impact. The topic documents hold the full lists.

    ## 🔴 Would change the design

    1. **What does `*` mean** in the tracker's nursing-course cells? Credit, advanced standing, transfer, pass/fail?
    2. **Are D or F grades ever recorded?** We only ever saw A, B, C, `I` — is a fail recorded *only* as a row colour?
    3. **When a student is reinstated into a different cohort, what happens to their row today?** The crux of the data-loss problem.
    4. **What graduation-rate method does the client declare to ABN?** Determines whether we can compute their ABN figure at all.
    5. **Does Easy Cohort hold the full ABN report, or only the student modules?** (Section 14)
    6. **What is the advertised program length** for each route, and the **census date** rule?

    ## 🔴 Structure and definitions

    7. Is **Mobility** the same as the tracker's **Transition**?
    8. Are **`PN a` / `PN b`** the Martin and Bibb sites?
    9. **ADN or RN** — which term should the app use?
    10. What are the **real course names** for all nursing and academic requirements?
    11. What are the two **Semester 3 courses** — confirmed as NUR 114 and NUR 115?
    12. **Reinstated vs Re-entered** — one concept or two?
    13. **Withdrawn vs Opted Out Permanently** — what distinguishes them?
    14. What does **"not returning"** mean, as distinct from both?
    15. Under **unduplicated head count**, are Embedded PN students counted under Associate or Practical?
    16. Whose completion rate does a **reinstated student** count toward?
    17. Does a student who graduates **late** appear in any rate?

    ## 🔴 Data we may not have

    18. Do they track **qualified applicants not admitted**, and why?
    19. Do they run any **graduate employment follow-up** today?
    20. Where does the **course catalogue** live — credits, theory and lab contact hours, descriptions?
    21. Where do **faculty, FTE, ratio and vacancy** figures live?
    22. Are **pre-nursing students** tracked at all?
    23. **Do the existing spreadsheets need importing**, or does the system start fresh?

    ## 🔴 Process

    24. **Are audit logs required?** Given "never lose history", we assume yes.
    25. **Do user roles need different permissions?**
    26. **What happens when a student repeats a semester** — is the old grade overwritten? *(If so, history is being lost in the grade cells too, and cells need to hold multiple attempts.)*
    27. How do they obtain the **official NCLEX pass rate** from the Board?
    28. Who maintains the Program Data workbook, and when?

    ## 🔴 Materials still wanted

    29. **The blank ABN report form** — would settle most ABN dropdown and checklist questions
    30. **ACEN's "Section 1: General Information"** — referenced but not supplied
    31. **The client video** — not yet seen
    32. 🎨 **Brand details: colour codes, fonts, logo** — blocks the design system entirely

    ---

    # 18. Summary

    > **Easy Cohort is an admin-only web application for around four nursing-program staff at a community college, replacing the Excel workbooks they use today. Its heart is recording each student's complete journey — progress, delay, failure, withdrawal, opt-out, reinstatement into a different cohort, graduation, and then licensure and employment — without ever losing what came before. Its hero screen is a spreadsheet-familiar Semesterly Progression Tracker: students as rows, individual courses as columns grouped by semester, built for bulk end-of-semester entry, with the client's own eight colour codes marking only the exceptions. Its highest-stakes outputs are two annual regulatory reports with different periods, different definitions and different submission mechanisms — ACEN's prescribed on-time completion formula, and the Alabama Board of Nursing's legally required 17-module portal submission. And it must be simpler than the spreadsheets it replaces, or staff will go back to the spreadsheets.**

    ## The three things Easy Cohort must fix

    1. **A cohort's position must be data, not a worksheet name** — so nothing needs renaming each term
    2. **A student must be one continuous record across cohorts** — so reinstatement stops severing their history, and the accreditation completion rate becomes computable
    3. **Events must be structured and dated** — so a free-text Notes column stops being the only record of what happened

    ## The three things Easy Cohort must not break

    1. **The grid** — students as rows, courses as columns, semester groups
    2. **The colours, and their meanings**
    3. **Quiet normality, loud exceptions** — only problems get colour

    ---

    ## Where we are in the process

    | Step | What | Status |
    |---|---|---|
    | **1. Project understanding** | This document + 4 topic deep-dives | ✅ **Complete** — all four client materials reviewed |
    | **2. Complete page list** | Every page in the web app, A–Z | ⏭️ **Next** |
    | **3. UI/UX design** | Page by page, flow by flow | ⏸️ After Step 2 sign-off — and needs brand details |

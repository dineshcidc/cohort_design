# Alabama Board of Nursing Annual Report — Complete Understanding

> **Topic 4 of 4** of the client materials review.
> **Source:** [`abn.md`](abn.md) — the ABN's **"Nursing Education Annual Report Instructions"** for pre-licensure programs.
> **Reviewed:** 2026-09-02
> **Legal basis:** 🟢 **ABN Administrative Code 610-X-3-.03(6)** requires nursing programs to complete this report in a Board-specified format within a specified time. **This is a legal obligation, not a voluntary accreditation exercise** — which sets its tone apart from ACEN.

Tags: 🟢 **stated in the source** · 🟡 **inference** · 🔴 **open question**

---

# 1. 🔥 The single most important structural fact: it's a portal, not a document

🟢 The report is completed **online**, module by module, at `www.abn.alabama.gov` → Nursing Education → Annual Report → Prelicensure Programs Annual Report Login.

🟢 Portal mechanics, verbatim in substance:

| Behaviour | Detail |
|---|---|
| **Multi-sitting** | *"You will not have to finish the report in one sitting"* — close and return where you left off |
| **Save per module** | Must use **SAVE & CONTINUE** after each module |
| **Save per entry** | ⚠️ Modules with multiple site/curriculum entries: *"YOU MUST SAVE AFTER EVERY ENTRY then use NEXT. If you do not save after an entry and hit NEXT, your entry will not save."* |
| **Going back is risky** | *"if you go back a page prior to finishing and saving a module, the data will not be retained once you proceed forward again"* |
| **Timeout** | Prolonged inactivity times out, but data up to the last SAVE survives |
| **EDIT/UPDATE** | Make changes, then SAVE or CANCEL |
| **PREVIEW / PRINT** | Available before submission |
| **⚠️ Immutable after submit** | *"once a submission is made you will not be able to make further changes"* — view/print only. Corrections require contacting ABN Education Programs. |

## 🔥 What this means for our design

**Easy Cohort's job is NOT to produce a PDF of this report.** It cannot be — the report is typed into someone else's web form, and once submitted it's frozen.

🟡 Our job is to produce a **module-by-module, copy-ready worksheet that mirrors the portal's exact order**, with every number computed, sourced and validated *before* anyone logs in. Then the staff member fills the portal in one confident pass instead of hunting for figures while fighting a session timeout and a form that loses unsaved entries.

🟡 That reframes the Regulatory Reports screen substantially — and it's a far more useful thing to build than an export. It also answers the open question I raised at the end of Topic 3: for ABN at least, **submission is definitively a portal**.

## 1.1 Timing and access

🟢 **Reporting period: October 1, 20XX – September 30, 20XX** (federal fiscal year)
🟢 Program Administrators are **notified when reports become available**
🟢 **30 days to submit**; ABN provides a due date
🟢 Login = full **NCLEX program code including the `US78` prefix**
🟢 Password = full NCLEX code + fiscal year, no space — e.g. code `US78000000`, password `US780000002023`
🟢 Contact: `abn-educationprograms@abn.alabama.gov` · 334-293-5200

🟡 The 30-day window is the operational pressure point. A system that has the answers ready when the notification arrives is worth a great deal.

---

# 2. ✅ Two long-standing mysteries, now solved

## 2.1 The "Oct 1" in our research finally makes sense

🟢 **ABN's reporting period is October 1 → September 30.**
🟢 ACEN's is July 1 → June 30 (Topic 3).

🟡 Our original research note said *"flexible date ranges (e.g., Oct 1 → July)"*. That was a **conflation of the two regulators' periods** — ABN's October 1 start and ACEN's June/July year-end. There is no single "Oct 1 → July" period. There are two different regulatory years, and now we have both exactly.

## 2.2 🔥 "Embedded PN" explained — the 1plus1 program

🟢 From the login instructions:

> *If your program has both an active NCLEX-PN® program code and an active NCLEX-RN® program code **and allows student(s) the option to test for LPN after completion of the third semester**, LOG IN WITH YOUR ADN NCLEX PROGRAM CODE and complete the areas in the report that prompt for PN information.*

🟢 And ABN's own name for this program type: **`1plus1`** — with a dedicated module titled *"Information About ADN with One-plus-one PN Option"*.

🟡 **This is what "Embedded PN" means.** The ADN program has a PN exit point at the **end of the third semester**: students who complete three semesters may sit the NCLEX-PN and practise as an LPN, then continue two more semesters for the ADN/RN.

🟡 **And look how cleanly everything now fits together:**

| Evidence | Source | Fits how |
|---|---|---|
| Two `Semester 3 course` columns (**NUR 114, NUR 115**) | Topic 1 + 2 | They sit **exactly at the PN exit point** |
| An `Embedded PNs` headcount bucket | Topic 2 | The ADN students who qualify for PN |
| A `Stand Alone PN` bucket, at Martin and Bibb | Topic 2 | The separate, dedicated PN program |
| ACEN's **unduplicated head count** warning | Topic 3 | Exactly the double-counting risk a 1plus1 program creates |
| ABN's `1plus1` type + *"test for LPN after the third semester"* | **Topic 4** | 🔥 The explanation |

🟡 So the program model is:

```
ADN (1plus1)
├── Semesters 1–3  ──► PN exit point: eligible to sit NCLEX-PN  ("Embedded PN")
└── Semesters 4–5  ──► ADN completion: eligible to sit NCLEX-RN
      ├── Traditional track
      └── Mobility track (LPN→RN entry)

PN (Stand-Alone) — 3 semesters, at Martin and Bibb sites
```

🟡 **One report covers both.** ABN says log in with the **ADN** code and fill the PN sections within the same report — so it is a **single combined submission**, not two. 🔴 Worth confirming, but that's what the instruction says.

---

# 3. Module-by-module specification

🟢 The report's modules, in the portal's order. I've marked where each answer comes from:
🖥️ **computed by Easy Cohort** · 📋 **config held in Easy Cohort** · 🏢 **institutional/HR data (outside student progression)** · ✍️ **narrative** · 🔄 **auto-populated by ABN**

| # | Module | Fields | Source |
|---|---|---|---|
| 1 | **Institution** | Institution info 🔄 auto-populates. Then: accredited? (Y/N) · by which organization (dropdown) · accreditation status (dropdown) · last visit · next visit | 🏢 📋 |
| 2 | **Nursing Program** | Program info 🔄 auto-populates. Then: accredited? · organization · status · last visit · next visit · **Concept-Based Curriculum? (Y/N)** · **Program Type** (dropdown) | 🏢 📋 |
| 3 | **Institutional Sites** | For **each** site: name · address · Nursing Program Administrator or Site Coordinator · **total number of nursing students at that site**. Save after each. | 🖥️ + 📋 |
| 4 | **ADN with One-plus-one PN Option** *(1plus1 only)* | Count of faculty/clinical supervisors teaching **ONLY PN** · **ONLY ADN** · **BOTH** | 🏢 |
| 5 | **Budget Allocations (FTEs)** | Total FTEs, then: **Administrative** · **Faculty** (graduate-degreed) · **Clinical Supervisor** (clinical associates, adjuncts) · **Support** (advisors, tutors, clerical). Uses ABN's *Resource Tool: FTE Matrix*. | 🏢 |
| 6 | **Faculty & Clinical Supervisor Identifiers** | Count by **highest nursing degree currently held**, split into those **who supervise clinicals** and those **who do not**. ⚠️ Exclude in-progress degrees. | 🏢 |
| 7 | **Ratios — Faculty to Students** | min/max students per 1 faculty for: **Didactic/Classroom · Skills Lab · Simulation · In-patient Acute Care Clinical · Long Term Care** | 🏢 📋 |
| 8 | **Personnel Vacancies** | Faculty vacancies · Clinical Supervisor vacancies · checklist of **recruiting/retention barriers** | 🏢 |
| 9 | **Nursing Students** | Enrolment **as of the first day of classes for FALL term**, per nursing course band: **NUR 100/1000 · 200/2000 · 300/3000 · 400/4000**. Plus: **number of qualified students NOT admitted** due to program constraints, and a checklist of which constraints. | 🖥️ + 🔴 new |
| 10 | **Curriculum** | 🔄 Auto-populates from prior year — review, edit, add/delete. Per course (excluding electives): **Course Number · Course Title · Total Credit · Theory Clock/Contact hours · Lab Clock/Contact hours · Course Description**. Decimal contact hours → whole number only. Final entry for electives: number `ELEC`, title `Humanities`, credits + contact hours, description `Miscellaneous Electives`. Save after each. | 📋 |
| 11 | **Curriculum — Standardized Testing** | Uses standardized testing/reference material? (Y/N) · if yes, checkboxes · how the information is used · one option best describing **Standardized Specialty Testing** · one describing **NCLEX Predictor Testing** · are external exam scores used as **sole criterion**? (Y/N) | 🏢 ✍️ |
| 12 | **Clinical Sites Outside Alabama** | Y/N · if yes, check **all states** students are sent to, including preceptorships | 🏢 📋 |
| 13 | **Graduation Rate** | **Percentage** for the reporting period (Oct 1 – Sep 30) · **plus a brief method of calculation** | 🖥️ + ✍️ |
| 14 | **Job Placement Rate** | **Percentage** of graduates employed as **LPN/RN within 6–12 months** of the reporting period · **plus method of calculation, including whether it is total or a sampling** of survey respondents | 🖥️ + ✍️ |
| 15 | **Substantive Changes** | Checklist of changes during the period. Left-column boxes require **brief specifics**; right-column boxes do not. | ✍️ |
| 16 | **Attestation** | Preparer should be the Nursing Program Administrator on record at ABN. If not, the preparer must obtain the Administrator's **attestation of eight (8) items** on the signature page, fill in the Administrator's details, then their own. | ✍️ |
| 17 | **Preview & Submit** | PREVIEW, optionally PRINT, then SUBMIT. Immutable thereafter. | — |

## 3.1 Definitions ABN supplies

🟢 **Standardized Specialty Tests** — *"Any standardized tests constructed by a company outside the education institution that assess knowledge in a particular subject area or specialty."*

🟢 **NCLEX Predictor** — *"A standardized test constructed by a company outside the educational institution whose purpose is stated as predicting success on the national licensing exam (NCLEX). The test is usually given during the last term of a nursing education program."*

---

# 4. 🔥 ABN vs ACEN — they are genuinely different reports

Putting Topics 3 and 4 side by side. 🟡 The differences are substantive, not cosmetic, and designing one screen for "regulatory reports" without respecting them would produce wrong submissions.

| | **ACEN** (Topic 3) | **ABN** (Topic 4) |
|---|---|---|
| **Nature** | Accreditation | 🟢 **Legal requirement** (Admin Code 610-X-3-.03(6)) |
| **Reporting period** | Jul 1 – Jun 30 (academic year) | 🟢 **Oct 1 – Sep 30** (fiscal year) |
| **Enrollment census** | 🟢 Specific date (Oct 13), **unduplicated head count**, excl. pre-nursing | 🟢 **First day of Fall classes**, counted **per NUR course band**, and **per site** |
| **Completion / graduation** | 🟢 **Prescriptive formula** — on-time only, from the census date | 🟢 **You declare your own method** in free text |
| **Licensure pass rate** | 🟢 From the state agency, first-time takers, calendar year | Not in this excerpt 🔴 |
| **Job placement window** | 🟢 *"typically within one (1) year"* | 🟢 *"within **6–12 months**"* |
| **Job placement input** | 🟢 **Three raw counts**; ACEN computes ÷ respondents | 🟢 **One percentage** + method + total-or-sampling |
| **Targets** | 🟢 **ELA** per outcome + Yes/No verdict | None 🟢 |
| **Faculty data** | Not in this excerpt | 🟢 **Extensive** — FTEs, degrees, ratios, vacancies, barriers |
| **Curriculum data** | Not in this excerpt | 🟢 **Full catalogue** with credit and contact hours |
| **Sites** | Not in this excerpt | 🟢 Name, address, administrator, **student count each** |
| **Submission** | 🔴 Unknown | 🟢 **Online portal**, module by module, **immutable after submit** |
| **Window** | 🔴 Unknown | 🟢 **30 days** from notification |
| **Sign-off** | None mentioned | 🟢 **Attestation of 8 items** by the Program Administrator |
| **Prior year** | Not mentioned | 🟢 Institution, program and **curriculum auto-populate from last year** |

## 4.1 🔥 The graduation-rate divergence is the sharpest difference

**ACEN prescribes the formula.** On-time completion, measured from a census date defined as the lapse of 100% tuition refund on the first nursing course.

**ABN asks you to state your own.** *"Enter the percentage… Enter a brief method of calculation."*

🟡 **Three consequences:**

1. **The same college can legitimately report two different graduation percentages** in the same year, to two different regulators. That is not an error, and our app must not "helpfully" reconcile them.
2. ABN says **"graduation rate"**, not "completion rate". 🟡 A method that counts late graduates would be perfectly acceptable to ABN and unacceptable to ACEN. 🔴 We need to know what method the client actually declares.
3. **The method-of-calculation text must be stored and reused**, not rewritten each year from memory. Consistency year over year is what a regulator looks for, and an inconsistent method invites questions.

🟡 The same applies to job placement: ABN wants a percentage plus a method statement including whether it's a **total or a sample**. ACEN wants three raw counts. **One graduate survey feeds two differently-computed answers** — so the underlying survey data must be captured at student level, and each regulator's figure derived from it separately.

---

# 5. 🔥 The scoping conclusion — most of the ABN report is not student data

Counting the 17 modules by where the answer comes from: 🟡

| Source | Modules | Share |
|---|---|---|
| 🖥️ **Student/progression data** (our core) | 3 (site counts), 9 (enrolment by course band), 13 (graduation rate), 14 (job placement) | **~4 of 17** |
| 📋 **Curriculum configuration** | 10 (course catalogue) — ours if we hold the catalogue | ~1 |
| 🏢 **Faculty / HR / institutional** | 1, 2, 4, 5, 6, 7, 8, 11, 12 | **~9 of 17** |
| ✍️ **Narrative / sign-off** | 15, 16 | ~2 |
| 🔴 **New data we hold nowhere** | 9 (qualified-but-not-admitted + constraints) | part of 1 |

🟡 **So roughly a quarter of the ABN report comes from student progression data.** The majority is faculty establishment, institutional facts, curriculum configuration and narrative.

## 5.1 This finally answers my Section 14 question

Back in the project understanding I flagged that the regulatory reports need data the system doesn't hold, and listed three options. With all four topics reviewed, here is my recommendation: 🟡

| Data | Recommendation | Why |
|---|---|---|
| **Student progression, sites, enrolment, graduation** | 🖥️ **Compute it** | This is the system's core. Non-negotiable. |
| **Licensure results, job placement survey** | ✍️ **Capture it** — new post-graduation records | Both regulators need it; nothing currently holds it; it's student-level |
| **Course catalogue** (number, title, credits, theory/lab hours, description) | 📋 **Hold it as configuration** | ABN requires these exact fields, and our Programs module needs a catalogue anyway. **ABN's field list is a free specification for our curriculum screens.** |
| **Faculty, FTEs, ratios, vacancies, accreditation visits, testing policy, out-of-state sites** | 📋 **Store as annually-reviewed answers**, ideally — but this is **a scope decision for the client** | See below |
| **Substantive changes, attestation** | ✍️ **Narrative fields with prior-year carry-forward** | Cheap, and removes an annual scramble |

🟡 **On the faculty/institutional modules — the honest trade-off:**

ABN's own portal **auto-populates institution, program and curriculum from the prior year**. If Easy Cohort mirrored that behaviour — storing last year's answers, presenting them for review, flagging what needs updating — it would turn a 17-module annual scramble into a review exercise. That is genuinely valuable, and it's what the client would probably love.

But it **expands scope well beyond student tracking**: faculty records, FTE matrices, degree inventories, vacancy tracking. 🔴 **This is a client decision, and a significant one for the estimate.** I'd put it to them as: *does Easy Cohort become the home of record for the whole ABN report, or only for the student-data modules, with the rest staying in whatever spreadsheet holds it today?*

🟡 My own lean: **store the non-student modules as simple year-over-year answer fields** (not full faculty-management features). That's cheap, delivers the carry-forward benefit, and stops short of building an HR system.

---

# 6. New data requirements introduced by ABN

Things nothing in Topics 1–3 required: 🟢

## Sites — now a hard requirement
1. Site **name**
2. Site **address**
3. **Nursing Program Administrator or Site Coordinator** per site
4. 🖥️ **Total nursing students per site** — computed from our data

🟡 This confirms **Site** as a first-class dimension (the Martin/Bibb finding from Topic 2), and it needs per-site enrolment counts.

## Course catalogue — a precise field spec
5. Course Number · Course Title · Total Credit · **Theory Clock/Contact hours** · **Lab Clock/Contact hours** · Course Description
6. Electives handled as one aggregate row (`ELEC` / `Humanities` / `Miscellaneous Electives`)

🟡 **This is a gift for our Programs/Curriculum module** — a regulator-mandated field list, so we know these fields must exist.

## Enrolment counted a new way
7. **Per nursing course number band** — NUR 100 / 200 / 300 / 400 level
8. **As of the first day of Fall classes** — a third distinct census point, different from ACEN's October date

🟡 Note the coherence: we've seen **NUR 114, NUR 115** (100-level) and **NUR 209** (200-level). Consistent with an ADN using 100- and 200-level nursing courses. 🟡 The 300/400 bands presumably stay empty for this client.

## Admissions — entirely new
9. **Number of qualified students NOT admitted** due to program constraints
10. **Which constraints** applied (checklist)

🟡 This is admissions data. Nothing in the tracker or program workbook holds it. 🔴 Do they even record it today?

## Faculty establishment — entirely new
11. Faculty/clinical supervisor counts: PN-only / ADN-only / both
12. FTE breakdown: total, administrative, faculty, clinical supervisor, support
13. Faculty counts by highest nursing degree, split by clinical supervision
14. Faculty:student ratios across five instruction types
15. Vacancies + recruiting/retention barriers

## Institutional facts
16. Accreditation organization, status, last visit, next visit — at **both** institution and program level
17. Concept-Based Curriculum (Y/N)
18. Program Type (ABN's dropdown — likely `1plus1`)
19. **NCLEX program code(s)** — `US78…`, an institutional identifier worth storing
20. Standardized testing / NCLEX predictor policy answers
21. Out-of-state clinical sites, by state

## Process
22. **Method of calculation** text for graduation rate — stored, reused
23. **Method of calculation** text for job placement, incl. total-vs-sampling
24. Substantive changes checklist + specifics
25. Attestation: preparer, Program Administrator, the eight items

---

# 7. What this means for our design

## The Regulatory Reports screen

1. **Two separate report builders, not one.** ABN and ACEN differ in period, definitions, granularity and submission mechanism. Sharing one form would produce wrong numbers.
2. **Mirror ABN's module order exactly** — 17 modules, in the portal's sequence, so staff can work down our screen while working across their portal.
3. **A copy-ready worksheet, not a PDF.** Each field displayed with its value, its source, and a one-click copy. This is the correct primary output for a portal submission.
4. **Label each field's origin** — computed / configured / institutional / narrative. Trust comes from knowing where a number came from.
5. **Completeness indicator per module** — because they have 30 days and 17 modules, and the portal loses unsaved entries.
6. **Warn about the portal's quirks** where it matters: save after every site and every course entry.
7. **Carry prior-year answers forward**, mirroring ABN's own auto-populate, with a "review this" flag.
8. **Store method-of-calculation statements** as reusable, versioned text.
9. **Show both regulators' graduation figures side by side, clearly labelled**, with an explanation of why they differ. Do not attempt to reconcile them.
10. **A print/preview view** matching what they'll submit, since ABN offers print-before-submit.
11. **Record the attestation** — who prepared, who attested, when.

## Elsewhere in the app

12. **Programs/Curriculum module** must carry ABN's exact course fields: number, title, total credit, theory contact hours, lab contact hours, description — plus the electives aggregate.
13. **Sites** need name, address and administrator, with enrolment computable per site.
14. **The 1plus1 structure must be modelled**: a PN exit point at the end of semester 3 within the ADN program, with NCLEX-PN eligibility, without double-counting the student.
15. **Three different census points** must all be reconstructable: ACEN's October date, ABN's first-day-of-Fall, and the completion-rate census (100% refund lapse). 🟡 This is decisive: **enrolment must be answerable "as at any date"**, which means the append-only event model isn't optional.
16. **Post-graduation records** — licensure attempts and employment survey — feed both reports differently.
17. **Settings** grows: NCLEX program codes, accreditation details, ELAs, program lengths, census dates, ratios, method statements.

---

# 8. Open questions

## Program identity 🔴

1. **Is the client's ABN Program Type `1plus1`?** Everything points to yes.
2. **Do they hold both an NCLEX-PN and an NCLEX-RN program code?** What are they?
3. **Is the semester-3 PN option the same as "Embedded PN"?** (I'm confident, but confirm.)
4. **Is the Stand-Alone PN program covered in the same ABN report, or a separate submission?** The login note implies one combined report via the ADN code.
5. **Does the program use a Concept-Based Curriculum?**

## Formulas and methods 🔴

6. 🔥 **What method of calculation do they declare to ABN for graduation rate?** This is the most important question in this document — it determines whether Easy Cohort can compute their ABN figure at all.
7. **What is their job placement method — total or sampling?**
8. **Do they reconcile their ABN and ACEN figures today, or report them independently?**
9. **How is "employed as LPN/RN within 6–12 months" evidenced?**

## Data availability 🔴

10. **Do they track qualified applicants who were not admitted, and the constraints?**
11. **Where does the course catalogue live today** — credits, theory and lab contact hours, descriptions?
12. **Where do faculty, FTE, ratio and vacancy figures live today?**
13. **Who is the Nursing Program Administrator of record at ABN**, and who coordinates each site?
14. **What are the institutional sites** — names, addresses? (Martin and Bibb, plus others?)
15. **What is the first day of Fall classes**, and does it differ per site?

## Scope decision 🔴

16. 🔥 **Should Easy Cohort hold the full ABN report, or only the student-data modules?** See section 5.1. This materially affects scope and estimate.
17. **Do they want prior-year answers stored for carry-forward?**
18. **Should the app store submitted reports as an immutable historical record?** 🟡 Given ABN freezes submissions, keeping our own copy of exactly what was submitted seems clearly worthwhile.

## Report detail 🔴

19. **What are the eight attestation items?**
20. **What are the substantive-change categories** (left vs right column)?
21. **What are the program-constraint options** for non-admitted students?
22. **What are the recruiting-barrier options?**
23. **Are the faculty:student ratios per program, per site, or institution-wide?**
24. **We don't have the blank report itself** — the instructions reference *"the blank report you have printed"*. Getting it would settle most of the above.

---

# 9. Summary

> **The Alabama Board of Nursing Annual Report is a legally required submission under ABN Administrative Code 610-X-3-.03(6), completed through the Board's own online portal in seventeen modules, covering the fiscal year October 1 to September 30, with a thirty-day window from notification and no possibility of correction once submitted. Only about a quarter of it is student-progression data — enrolment per nursing course band as of the first day of Fall classes, student counts per institutional site, a graduation rate and a job placement rate. The remainder is faculty establishment (FTEs, degrees, ratios, vacancies, recruiting barriers), institutional facts (accreditation status and visits, concept-based curriculum, program type), a complete course catalogue with credit and contact hours, standardized-testing policy, out-of-state clinical sites, substantive changes, and an eight-item attestation by the Nursing Program Administrator. Crucially, unlike ACEN, ABN does not prescribe how to calculate the graduation or job placement rate — it asks the program to declare its own method in free text, which means the same college can legitimately report different figures to the two regulators in the same year.**

**The four things that matter most:**

1. **It's a portal, so we build a copy-ready worksheet, not a PDF.** Mirroring ABN's 17-module order is the single most useful design decision available here.
2. **"Embedded PN" is finally explained** — the `1plus1` program with an NCLEX-PN exit at the end of semester 3. This ties together the two NUR 114/115 columns, the Embedded PN bucket, and ACEN's unduplicated-head-count warning into one coherent program model.
3. **The Oct 1 mystery is solved** — ABN runs Oct 1–Sep 30, ACEN runs Jul 1–Jun 30. Our original "Oct 1 → July" note was the two conflated.
4. **ABN asks for the method, not the formula.** We must store the client's declared method as reusable text, and never try to reconcile the ABN and ACEN numbers.

**And one scope decision to put to the client:** most of this report is faculty and institutional data, not student data. Does Easy Cohort become the home of record for the whole thing — gaining the year-over-year carry-forward that makes the 30-day window painless — or only for the student modules? I'd lean toward storing the non-student answers as simple annual fields, which delivers most of the value without building an HR system. But it's their call, and it affects the estimate.

**A practical ask:** the instructions repeatedly reference *"the blank report you have printed."* Obtaining that blank form would settle most of the twenty-four open questions above, including every dropdown and checklist option we currently can't see.

---

*All four client-material topics are now reviewed. Next: consolidate findings into the project understanding, then Step 2 — the complete page list.*

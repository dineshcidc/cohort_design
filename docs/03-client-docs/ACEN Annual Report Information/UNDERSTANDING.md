# ACEN Annual Report Information — Complete Understanding

> **Topic 3 of 4** of the client materials review.
> **Source:** [`acen.md`](acen.md) — text shared by the client, headed **"ACEN Program Guidelines (partial)"**. Extracts from ACEN's own Annual Report help pages, last updated late September 2025.
> **Reviewed:** 2026-09-02
> **⚠️ Explicitly partial.** It covers four sections — Program Outcomes, Enrollment, Program Completion Rate, Licensure/Certification Pass Rate, Job Placement Rate. It references a **"Section 1: General Information"** that we do **not** have.

**ACEN** = Accreditation Commission for Education in Nursing. **NEU** = Nursing Education Unit (ACEN's term for the accredited body).

Tags: 🟢 **stated in the source** · 🟡 **inference** · 🔴 **open question**

---

# 1. What ACEN actually requires

🟢 ACEN requires assessment of **three program outcomes** for undergraduate programs:

1. **Program completion rate**
2. **Licensure examination pass rate**
3. **Job placement rate**

🟡 Our client runs **Associate** (ADN) and **Practical** (PN) programs — both undergraduate, both **pre-licensure**. So all three apply, and the graduate-program items do not.

🟢 **Certification examination pass rate is NOT applicable to us.** It applies only to post-licensure graduate/APRN programs (Direct Entry Master's with APRN, Generic Master's, Generic Master's/PMC, Clinical Doctorate). 🟡 We can ignore it entirely — worth stating so nobody designs a screen for it.

🟢 **Data is required "by overall program type only"** — and *"if your NEU has multiple programs you will be required to fill out the requested information for each individual program."*

🟡 So the report is filled **once per program type** (Associate, Practical), each with its own set of the three outcomes.

---

# 2. 🔥 Three different reporting periods — not one

This is the most important structural finding, and it corrects our earlier understanding. 🟢

| Metric | Period | Type |
|---|---|---|
| **Program completion rate** | **July 1, 2024 – June 30, 2025** | Academic year |
| **Enrollment** | **as of October 13, 2025** | Point-in-time census |
| **Licensure pass rate** | **calendar year 2024**, first-time test takers | Calendar year |
| **Job placement** | the reporting period; graduates *"typically within one (1) year of graduation"* | 🔴 Presumably the same academic year |

## ✏️ This corrects our earlier note

Our research summary said the reporting period was *"Oct 1 → July"*. 🟡 That now looks like a garbled recollection of **two separate dates**: the **October census date** for enrollment and the **July 1 – June 30 academic year** for completion. They are different things and neither is "Oct 1 → July".

🟡 **Design consequence:** the Regulatory Reports screen **cannot have a single global date-range picker** driving everything. Each metric carries its own period, and at least one (licensure) is a calendar year while another is an academic year. The screen must show which period each figure is drawn from, per field.

---

# 3. 🔥 Program completion rate — the exact ACEN definition

This is the single most valuable paragraph in the document. 🟢 Verbatim substance:

> Program completion rate is the percentage of students who enter a program of study and complete the program of study **in the advertised program length (i.e., on-time)**.
>
> Calculation **begins** with a student's enrollment in the **first nursing course**, and at the time when a student **can no longer receive a 100% tuition refund** for that first nursing course, regardless of the source of funds used to pay tuition. This moment may be referred to as the **census date**.
>
> The calculation **ends** with the student's completion of all requirements for conferral of a certificate, diploma, or degree.

## 3.1 Three consequences, each significant

**① Completion must be ON-TIME.** 🟢
A student who takes 7 semesters to finish a 5-semester program has **completed**, but has **not completed on-time** — so they do not count toward this rate.

🟡 This is a genuinely important finding. A naive "graduates ÷ intake" calculation would be **wrong** for ACEN. Every reinstated or delayed student who eventually graduates still counts *against* the completion rate.

🟡 **And it explains what we observed in Topic 2.** The Program Data Excel computes completion against the cohort's *original* intake and **excludes reinstated joiners** — for example *"Original 12 started, 1 failed, 11 Grad, completion rate 91.6%"* on a cohort that actually ended with 14 students. That isn't sloppiness; it is the ACEN on-time rule applied correctly. The client already understands this. Our system must too.

**② The denominator is set at the CENSUS DATE, not the first day of class.** 🟢
The cohort is counted at the tuition-refund cutoff for the first nursing course. A student who leaves before that date is never counted at all.

🟡 So **census date and census headcount are first-class cohort fields.** Without them the denominator cannot be reproduced, and the rate cannot be defended to an accreditor.

**③ The clock starts at the FIRST NURSING COURSE.** 🟢
Not the first academic/general-education course.

🟡 This matters a great deal given what we learned in Topic 1 — that **required academic courses are taken out of sequence**, often before nursing courses. A student may have BIO 201 completed long before they enrol in NUR 111. The completion clock ignores all of that and starts at the first `NUR` course.

🔴 For the **Mobility / Transition** route, does the clock start at the Transition Course, or at the first regular nursing course? This changes the rate.

## 3.2 What we must store to compute this

🟡 To produce a defensible completion rate we need, per cohort and per student:

| Needed | Why |
|---|---|
| **Advertised program length** per program/track | Defines "on-time" |
| **Census date** per cohort | Anchors the calculation start |
| **Headcount at census** per cohort | The denominator |
| **Which nursing course was the first**, and when the student enrolled in it | The per-student start anchor |
| **Actual completion date** per student | The end point |
| **Original cohort**, permanently | To attribute the student to the right denominator |

🟡 Note how neatly this maps onto the research's mention of **"expected completion date"** and **"actual completion date"** — we now know exactly *why* both are needed. Expected completion = census date + advertised program length. On-time = actual ≤ expected.

---

# 4. Enrollment — a precise counting rule

🟢 *"the total number of students enrolled in the nursing program(s) offered **as of October 13, 2025** by **unduplicated head count**, inclusive of **all program options**, but **NOT including pre-nursing students**."*

Three rules, each with a design consequence: 🟡

| Rule | Consequence |
|---|---|
| **Point-in-time census** (Oct 13) | We need enrollment *as at a given date* — historical state, not just "current". Reinforces the append-only event model: we must be able to reconstruct who was enrolled on any past date. |
| **Unduplicated head count** | 🔥 A student must be counted **once**, even if they appear in more than one program option. See below. |
| **Excludes pre-nursing students** | Implies a distinction between pre-nursing and enrolled-in-nursing. 🔴 Does the client track pre-nursing students at all? |

## 4.1 🔥 The "unduplicated" rule collides with Embedded PN

🟡 In Topic 2 we found the client counts an **"Embedded PNs"** bucket alongside ADN, Mobility and Stand-Alone PN. Embedded PN students appear to be **ADN students who also earn/qualify for the PN credential**.

🟡 Under an unduplicated head count, such a student must be counted in **one** program, not both. 🔴 **Which one?** If this is being got wrong today, the enrollment figure submitted to ACEN is inflated — and this is exactly the sort of error the hand-maintained totals in Topic 2 hinted at.

🟡 This is a real, concrete thing our system can get right by construction: one student, one enrollment, with program options as attributes rather than as separate rows.

---

# 5. Licensure (NCLEX) pass rate — an externally sourced number

🟢 *"Annual performance on the licensure examination for **all first-time test takers** during the same 12-month period."*
🟢 *"please report the pass rate for **2024** as defined by your **State Regulatory Agency for Nursing**."*
🟢 *"In most cases this information is accessible via your state regulatory agency for nursing (e.g., board of nursing) website, however, some state agencies do not publish publicly accessible data online, and as such, they will need to be contacted."*

Four things follow: 🟡

1. **First-time test takers only** — repeat sitters are excluded.
2. **Calendar year**, not academic year.
3. 🔥 **The number is not ours to calculate.** ACEN wants the figure *as defined and reported by the Alabama Board of Nursing*. Our system should **store the officially reported rate**, tagged with its year and source, rather than compute it.
4. If a program has both pre- and post-licensure options, report **only the pre-licensure** rate. 🟡 Not applicable to us.

## 5.1 🔥 So there are TWO pass-rate numbers, and they are different

| | Source | Nature |
|---|---|---|
| **The college's own tracking** | The `FA 24` tab's *"Number of graduates who have tested / passed"* fields (currently blank) | Internal, per graduating cohort |
| **The ACEN-reportable figure** | Alabama Board of Nursing, calendar year, first-time takers | Official, per program type |

🟡 **Our design must hold both, and not confuse them.** The internal counts are operationally useful (and are what the client half-built in the Program Data workbook); the official figure is what goes on the Annual Report. Presenting only one would be a mistake.

🟡 This also refines what I recommended after Topic 2. The "missing licensure data" prompt is still right — but the app should prompt for *both*: the internal cohort counts, and the official annual figure once the Board publishes it.

---

# 6. 🔥 Job placement rate — an entirely new data need

🟢 Definition: *"Percentage of graduates, typically within one (1) year of graduation, who are employed in a position for which a nursing program prepared them."*

🟢 ACEN asks for **three numbers**, all whole numbers:

1. Total number of graduates during the reporting period
2. The number of those graduates **who responded to contact attempts**
3. The number of those respondents **who reported employment** in a role the program prepared them for

🟢 The rate is calculated as **③ ÷ ②** — *not* ③ ÷ ①.

🟢 ACEN's own worked example:

```
Total graduates:                    100
Responded to contact attempts:       50
Respondents employed in nursing:     45
→ Job placement rate = 45 / 50 = 90%
```

🟢 Explicit warning: field ③ must be an actual count, and **must not exceed** field ②.

## 6.1 What this means for us

🔥 **Nothing in any client material we have seen tracks this.** Not the tracker, not the Program Data workbook. This is a genuine gap — and unlike NCLEX (where at least the labels existed), here there is nothing at all.

🟡 To produce these three numbers, the college must run a **graduate follow-up process**, and per graduate record:

- Was contact attempted? (and when / how many attempts)
- Did they respond?
- If they responded, are they employed in a nursing role the program prepared them for?

🟡 That is **student-level data collected after graduation** — a new lifecycle stage beyond "Graduated". Our earlier lifecycle model ended at graduation; it needs a **post-graduation outcomes** stage covering licensure and employment.

🟡 The nesting matters: ③ ⊆ ② ⊆ ①. The design should make that containment visually obvious and validate it, precisely because ACEN warns people get it wrong.

---

# 7. Expected Level of Achievement (ELA) — target vs actual

🟢 ACEN's definition, given twice:

> *A measurable index identified by the faculty that reflects a desired outcome. An ELA should be high enough as to be genuine and encourage continuous improvement but not so high as to be idealistic and, thus, unachievable.*

🟢 The mechanic, per outcome:

1. Enter the program's **ELA** as a percentage
2. Answer **Yes / No**: was the actual rate **at or above** the ELA for the reporting period?
3. Answer **subsequent questions** pertaining to that rate 🟡 (presumably an explanation/action plan when below)

🟢 ELA instructions are given explicitly for **program completion** and **job placement**. 🔴 The text doesn't spell out an ELA for licensure pass rate, though "Program Outcomes" lists all three as requiring assessment — 🔴 confirm whether an ELA is needed there too.

🟢 *"the lower bound of the box is 2"* — minimum enterable ELA value is 2.

🟡 **Design pattern this establishes:** every ACEN outcome is a **target-vs-actual comparison with a pass/fail verdict and a conditional follow-up.** That's a clean, repeatable UI block — and ELAs are faculty-set configuration, so they belong in Settings, not typed into the report each year.

---

# 8. Number formatting rules — build these as validation

🟢 Stated explicitly, and worth honouring exactly:

| Rule | Detail |
|---|---|
| **No percent symbol** | *"Do NOT try and enter the % symbol"* |
| **Accepted formats** | `XX` · `X.XX` · `XX.XX` · `XX.X` — e.g. `92` · `9.20` · `92.00` · `92.0` |
| **Rejected formats** | `0.XX` and `XX%` |
| **Rates** | Completion and licensure: percentage **up to 2 decimal places** |
| **Job placement inputs** | **Whole numbers** |
| **ELA lower bound** | 2 |
| **Containment** | ③ ≤ ② ≤ ① for job placement |

🟡 These are gifts. The research asked for *"validation / missing-data indicators"* on regulatory reports, and here is a concrete, real ruleset we can implement and show. A field that formats itself as `92.00` and refuses `0.92` prevents a genuine, easy-to-make submission error.

---

# 9. The ACEN report — field-by-field specification

🟡 Assembled from the source. **Per program type** (Associate, Practical):

| # | Field | Type | Period | Source | Notes |
|---|---|---|---|---|---|
| 1 | Enrollment | Integer | As of Oct census date | 🖥️ **Computed** | Unduplicated headcount, all options, excl. pre-nursing |
| 2 | Program completion rate | % (2dp) | Jul 1 – Jun 30 AY | 🖥️ **Computed** | On-time completers ÷ census headcount |
| 3 | Completion ELA | % (min 2) | — | ⚙️ **Config** (faculty-set) | Stored in Settings |
| 4 | Completion at/above ELA? | Yes / No | — | 🖥️ **Computed** | From #2 vs #3 |
| 5 | Completion follow-up questions | Text | — | ✍️ **Manual** | 🔴 Exact questions unknown |
| 6 | Licensure pass rate | % (2dp) | Calendar year, first-time takers | 🌐 **External** — Alabama BON | Entered, not computed |
| 7 | Licensure ELA | % | — | ⚙️ **Config** | 🔴 Confirm if required |
| 8 | Licensure at/above ELA? | Yes / No | — | 🖥️ **Computed** | |
| 9 | Total graduates in period | Integer | Reporting period | 🖥️ **Computed** | |
| 10 | Graduates who responded to contact | Integer | — | ✍️ **Manual / survey** | ≤ #9 |
| 11 | Respondents employed in nursing role | Integer | — | ✍️ **Manual / survey** | ≤ #10 |
| 12 | Job placement rate | % | — | 🖥️ **Computed** | #11 ÷ #10 |
| 13 | Job placement ELA | % | — | ⚙️ **Config** | |
| 14 | Placement at/above ELA? | Yes / No | — | 🖥️ **Computed** | |

**Legend:** 🖥️ computed from our data · ⚙️ configured once in Settings · 🌐 sourced externally · ✍️ entered by staff

🟡 **The shape of this table is the shape of the screen.** Roughly half the fields we can compute and prove; the rest are configuration, an external figure, or survey data. That mix is exactly why designing the *wrapper* — period, source, computed-vs-entered, validation, missing-data flags, export — is the right approach, and why inventing a fake form would have been wrong.

---

# 10. What this changes about our understanding

## ✅ Confirmed

- ACEN needs completion rate, licensure pass rate, job placement rate 🟢
- ELA is a real, required concept 🟢
- Reports are per program type 🟢
- Export/validation matters 🟢

## ✏️ Corrected

| We thought | Actually |
|---|---|
| Reporting period is "Oct 1 → July" | **Three different periods**: AY Jul 1–Jun 30 (completion), Oct census (enrollment), calendar year (licensure) |
| Completion rate = graduates ÷ intake | **On-time** completers ÷ **census-date** headcount. Late graduates don't count. |
| We'd compute the NCLEX pass rate | It comes **from the Alabama Board of Nursing**, first-time takers, calendar year. We store it. |
| Job placement = a percentage to record | **Three counts**, rate = employed ÷ **respondents** (not ÷ graduates) |
| One global reporting-period picker | Per-metric periods |
| Certification exam pass rate might apply | **Does not apply** — graduate/APRN programs only |

## ➕ New

1. **On-time completion** is the rule — the biggest single finding 🟢
2. **Census date** = the 100%-tuition-refund cutoff for the first nursing course 🟢
3. The completion clock starts at the **first nursing course**, not the first academic course 🟢
4. **Unduplicated head count** — collides with the Embedded PN bucket 🟢
5. **Pre-nursing students excluded** from enrollment 🟢
6. **First-time test takers only** for licensure 🟢
7. **Job placement needs a graduate follow-up survey** — completely absent from all client materials 🟢
8. **Target-vs-actual Yes/No plus follow-up** is the report's repeating structure 🟢
9. **Concrete number-format rules** we can validate against 🟢
10. **"NEU"** is ACEN's term for the accredited unit 🟢

---

# 11. What this means for our design

## The lifecycle extends past graduation

🔥 **Our student lifecycle model ended at "Graduated". It cannot.** ACEN requires post-graduation outcomes:

```
… → Final semester → 🎓 Graduated
                        ↓
                   Sat licensure exam (first-time)  → passed / failed
                        ↓
                   Contacted for employment follow-up
                        ↓
                   Responded? → Employed in nursing role?
```

🟡 That's a new stage with its own small set of screens or profile sections. Cheap to build; impossible to report without.

## Regulatory Reports screen

1. **Per program type**, not per cohort — ACEN aggregates at program level.
2. **Show each field's period explicitly.** Three different periods on one form will otherwise confuse.
3. **Label every field by source** — computed / configured / external / entered. This is what makes the report trustworthy and auditable.
4. **Computed fields must be traceable** — click the completion rate, see the cohorts and students behind it.
5. **Validate to ACEN's own rules** — formats, the 2 lower bound, the ③ ≤ ② ≤ ① containment.
6. **Missing-data indicators** — the research asked for these; now we have a real list of what can be missing: licensure figures, survey responses, ELAs, completion dates.
7. **Target vs actual with a Yes/No verdict**, as a repeating block per outcome.
8. **Export** in ACEN's required formats.

## Settings

9. **ELA targets** per program per outcome — faculty-set config, not annual data entry.
10. **Advertised program length** per program and track — required for on-time computation.
11. **Census date** per term or per cohort.

## Data model

12. **Census headcount** per cohort, permanently frozen once set.
13. **Expected completion date** = census + advertised length; **actual completion date** recorded; **on-time flag** derived.
14. **Enrollment reconstructable as at any past date.**
15. **One student = one unduplicated enrollment**, with program options as attributes.
16. **Post-graduation records**: licensure attempt (first-time flag, result), employment follow-up (contacted, responded, employed).
17. **Official licensure rate** stored per program per calendar year, with source and date obtained.

---

# 12. Open questions

## Blocking the completion-rate calculation 🔴

1. **What is the advertised program length** for each route — ADN Traditional, ADN Mobility, PN? In semesters or months?
2. **What is the census date rule** at this college — the 100% refund cutoff date, per term?
3. **For Mobility/Transition students, when does the clock start** — the Transition Course, or the first regular nursing course?
4. **Is a student who graduates late counted anywhere**, or simply lost from the rate?

## Enrollment counting 🔴

5. **Under unduplicated head count, where do Embedded PN students belong** — Associate or Practical? Is this being done correctly today?
6. **Are pre-nursing students tracked at all?**
7. **Is the October census date fixed by ACEN each year**, or does it move?

## Licensure 🔴

8. **How does the client currently obtain the official pass rate** from the Alabama Board of Nursing?
9. **Is a licensure ELA required?** The text specifies ELAs for completion and placement only.
10. **Do they want to track individual graduates' exam results**, or only the official aggregate?

## Job placement 🔴

11. **Does the client run any graduate employment follow-up today?** Nothing in the materials suggests it.
12. **How is "a position for which the program prepared them" judged** — self-reported, or assessed?
13. **What is job placement's reporting period** — the same July–June academic year?
14. **How are contact attempts recorded** — calls, emails, a survey tool?

## Report scope 🔴

15. **What is in "Section 1: General Information"?** Referenced but not supplied.
16. **What other ACEN sections exist?** This is explicitly partial.
17. **Does ACEN want ADN Traditional and Mobility separately?** This text says "by overall program type only", yet the client's own `Graduation Rates` tab has disaggregated columns. 🟡 The disaggregation may be required by a different ACEN standard not included here.
18. **Are the "subsequent questions"** after each Yes/No narrative, and do they need storing year over year?
19. **Is multi-year trend data required?**
20. **What is the actual submission mechanism** — an online portal? If so, our "export" may really be "a screen you read values off while typing them into ACEN's portal", which changes the design.

🟡 Question 20 matters more than it looks. If submission is via ACEN's web portal, the most useful thing we can build is not a PDF but a **clean, copy-ready, field-by-field review screen** ordered exactly as ACEN's form asks.

---

# 13. Summary

> **ACEN's Annual Report requires three outcomes per program type — program completion rate, licensure examination pass rate, and job placement rate — each compared against a faculty-set Expected Level of Achievement with a Yes/No verdict and follow-up questions. The definitions are strict and unforgiving. Completion counts only students who finish within the advertised program length, measured from a census date defined as the moment 100% tuition refund lapses on the student's first nursing course — so any student who is reinstated, delayed or repeats a semester and finishes late does not count as a completer, which is exactly why the client's own Program Data workbook computes completion against original cohort intake and excludes reinstated joiners. Enrollment is an unduplicated head count at a fixed October census date excluding pre-nursing students. The licensure pass rate is not ours to calculate — it is the Alabama Board of Nursing's published figure for first-time test takers in a calendar year. And job placement requires three counts from a graduate follow-up survey, with the rate computed against respondents rather than graduates — a process no client material we have seen currently supports.**

**The four things that matter most:**

1. **On-time completion is the rule.** This reshapes the whole completion metric and vindicates what the client's Program Data sheet was already doing.
2. **Census date and advertised program length are required data** we hadn't identified before. Without them the headline accreditation number cannot be produced.
3. **The lifecycle extends past graduation** — licensure results and employment follow-up are in scope, and job placement has no existing support anywhere.
4. **Three different reporting periods on one form.** No single global date picker.

**And a caution:** this document is explicitly partial and references a General Information section we don't have. We should design the ACEN screen as a **structured, validated, source-labelled wrapper** — the periods, the computed-vs-entered distinction, the ELA comparisons, the validation, the missing-data flags — and treat the exact field list as data to be completed when the full form is available. Now that we have real ACEN definitions, that wrapper can be genuinely accurate rather than invented.

---

*Next: Topic 4 — Alabama Board of Nursing Annual Report.*

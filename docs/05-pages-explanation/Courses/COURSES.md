# 📚 The Course List — read, cross-checked, and what it changes

> **Source:** [`../../03-client-docs/Client-Courses/nursing-program-information.md`](../../03-client-docs/Client-Courses/nursing-program-information.md)
> Received **2026-09-08**. This is the Q4 deliverable — the last thing blocking
> ⛔ **#8 Progression Tracker**.
>
> **Read 2026-09-08.** It was not just absorbed: it was checked line by line
> against the answers Betty had already given, because it is the first document
> capable of **contradicting** something we already believe. It does, in places.

---

# 🎯 THE HEADLINE

| | |
|---|---|
| ⛔ **#8 is unblocked** | The columns exist. We know every course, its semester, and whether it is nursing or academic. |
| 🔴 **Four things we believed are wrong** | See [§3](#3--what-it-contradicts). Two of them affect screens already built. |
| 🟢 **Three answers got sharper** | Q1, Q2 and Q7 are all confirmed *and* extended. |
| 🟠 **Three new questions** | See [§6](#6--new-questions-this-raised). None blocks #8. |

---

# 1 · THE CATALOGUE — fifteen courses, and that is all

The page list guessed **"40+ course columns"** for #8. The real number is
**fourteen** for ADN. That is the single biggest scope correction in this
document: a grid of fourteen columns is a table, a grid of forty is a problem.

## 🩺 Nursing courses — 7

| Course | Credits | Appears in |
|---|---|---|
| **NUR 112** Fundamental Concepts of Nursing | 7 | ADN 1 · PN 1 |
| **NUR 113** Nursing Concepts I | 8 | ADN 2 · PN 2 |
| **NUR 114** Nursing Concepts II | 8 | ADN 3 · PN 3 |
| **NUR 115** Evidence Based Clinical Reasoning | 2 | ADN 3 · PN 3 |
| **NUR 209** Concepts for Healthcare Transition | 10 | Mobility — **prerequisite** |
| **NUR 211** Advanced Nursing Concepts | 7 | ADN 4 · Mobility 1 |
| **NUR 221** Advanced Evidence Based Clinical Reasoning | 7 | ADN 5 · Mobility 2 |

## 📖 Academic courses — 8

| Course | Credits | Appears in |
|---|---|---|
| **MTH 100** Intermediate Algebra or higher | 3 | ADN 1 · PN 1 · Mobility prereq |
| **BIO 201** Anatomy & Physiology I | 4 | ADN 1 · PN 1 · Mobility prereq |
| **BIO 202** Anatomy & Physiology II | 4 | ADN 2 · PN 2 · Mobility prereq |
| **ENG 101** English Composition I | 3 | ADN 2 · PN 2 · Mobility prereq |
| **PSY 210** Human Growth and Development | 3 | ADN 2 · PN 2 · Mobility prereq |
| **SPH 106 / 107** Speech | 3 | ADN 3 · PN 3 · Mobility prereq |
| **BIO 220** General Microbiology | 4 | ADN 4 · Mobility 1 |
| **Humanity Elective** (Ethics preferred) | 3 | ADN 5 · Mobility 2 |

> 📌 **The nursing/academic split is no longer a guess.** It is the `NUR` prefix.
> Every nursing course is `NUR ###`; every academic course is not. That matters
> because #12 Advance already treats the two differently — a failed nursing
> course repeats the semester, a failed academic one does not — and until now
> that classification had no source.

---

# 2 · THE SEQUENCES

## ADN / RN — 5 semesters, 66 credits

| Sem | Courses | Credits |
|---|---|---|
| **1** | NUR 112 · MTH 100 · BIO 201 | 14 |
| **2** | NUR 113 · ENG 101 · PSY 210 · BIO 202 | 18 |
| **3** | NUR 114 · NUR 115 · SPH 106/107 | 13 |
| **4** | NUR 211 · BIO 220 | 11 |
| **5** | NUR 221 · Humanity Elective | 10 |

🎓 **After semester 3** a student may sit NCLEX-PN and leave as an LPN.
🎓 **After semester 5**, NCLEX-RN.

## PN — 3 semesters, 45 credits

**Course for course, PN is ADN semesters 1–3.** Identical. Not similar — identical.

| Sem | Courses |
|---|---|
| **1** | NUR 112 · MTH 100 · BIO 201 |
| **2** | NUR 113 · ENG 101 · PSY 210 · BIO 202 |
| **3** | NUR 114 · NUR 115 · SPH 106/107 |

> 📌 **This is what "Embedded" means, and now we can prove it.** A PN-Embedded
> cohort sits in the same classroom as the ADN cohort because it is the same
> curriculum. PN Stand-Alone is the same courses run as their own evening
> section. 45 credits = ADN's 14 + 18 + 13. The arithmetic closes.

## Mobility / Health Transition — 2 semesters + prerequisites

| Stage | Courses |
|---|---|
| **Prerequisites** | MTH 100 · BIO 201 · BIO 202 · ENG 101 · PSY 210 · SPH 106/107 — **and NUR 209** |
| **Sem 1** | NUR 211 · BIO 220 |
| **Sem 2** | NUR 221 · Humanity Elective |

⚠️ **NUR 209 is listed as a PREREQUISITE, not a semester.** See §3.4 — this is
the contradiction with our code.

---

# 3 · WHAT IT CONTRADICTS

## 3.1 🔴 "C" is not one number. It is three.

> *"To progress in the program, a grade of **C (75% or above)** must be
> maintained in each **nursing** course and a grade of **C (70% or above)** in
> each **general education** course. Courses with a **dosage calculation
> component require an 85%** grade in that component to pass the entire course."*

Client **Q1** told us the tracker records **the letter grade**, and that a
failing grade is entered *and* the row coloured red. True, and we built to it.

But behind that single letter are **three different thresholds**:

| | Pass mark |
|---|---|
| Nursing course | **75%** |
| Academic course | **70%** |
| Dosage-calculation component | **85%** — and it fails the *whole course* |

**Why this matters.** A "C" in BIO 201 and a "C" in NUR 112 are not the same
achievement, and a student can hold a passing course grade while failing the
dosage component inside it. Any screen that shows a grade cell as pass/fail has
to know which kind of course it is looking at — which it now can, from the `NUR`
prefix.

The dosage rule is the sharp one: **it is a hidden gate inside a course**, not a
course of its own, so it has no column to live in.

## 3.2 🔴 Withdrawal is a CUMULATIVE rule across terms

> *"Failure of one or more courses in a semester **or withdrawal for any reason
> from one or more courses in two separate semesters** will result in
> non-progression."*

We model withdrawal as an **exit** — the student leaves, and #12 Advance moves
them to the *gone* group. This says something we do not model at all: **two
course-withdrawals in two different semesters ends the student's progression**,
even though neither one alone did.

That is a rule that looks across a student's whole history, and the only screen
that will ever see a student's whole history is **#16's Timeline**. Worth
knowing before that tab is designed.

## 3.3 🔴 Reinstatement has three hard limits we never encoded

> *"must apply for reinstatement **within one (1) year** from the term of
> non-progression"*
> *"Students dismissed for disciplinary reasons and/or unsafe client care are
> **ineligible for reinstatement**"*
> *"Students who are unsuccessful in the **first semester** must apply as a
> **new student**"*

The third is the one with teeth. **A first-semester failure is not a
reinstatement candidate at all** — they re-apply from scratch. #14 Add Students
offers a reinstatement door with no such check, and #12 Advance lists planned
reinstatements without it either.

It also **confirms Q16 from a second direction**: reinstated students are
*"considered for the program option to which they originally applied"* — the
college itself treats the original cohort as the student's home.

## 3.4 🟠 Mobility length — our code says 3, this says 2 + prerequisite

`terms.js` has `TRACK_SEMESTERS = { Mobility: 3 }`, derived from Q12 route A:
NUR 209 → NUR 211 → NUR 221.

This document counts the programme as **two semesters**, with NUR 209 sitting in
the **prerequisite** block alongside the academic courses.

**Both are defensible and Q12 already said so** — *"the length depends on the
individual student"*: route A takes NUR 209 (3 terms of attendance), route B is
an LPN who skips it (2 terms). What is wrong is only that our code hard-codes
**3** for every Mobility cohort.

⚠️ `SemesterTrack.jsx` already carries a comment saying Mobility runs *"2 OR 3"*.
So the code contradicts its own comment. Recorded, not yet fixed.

---

# 4 · WHAT IT CONFIRMS

| Answer | The document says |
|---|---|
| **Q2 — the asterisk** | Betty: NUR 209 is *"a 10-hour course"* combining *"the main concepts of the first three semesters"*. The curriculum lists **NUR 209 at exactly 10 credits**, and Mobility does indeed begin at NUR 211 — skipping semesters 1–3. **Exact match.** |
| **Q7 — reinstatement testing** | *"considered for the program option to which they originally applied"* — consistent with per-semester testing decided by the Director and Associate Dean. |
| **Q5 — the two campuses** | *"Martin Campus in Tuscaloosa"* and *"Bibb Medical Center Campus in Centreville"*. Confirms PN A / PN B = sites. |
| **Q12 — Transition length** | *"Students may bridge into the ADN Health Transition option from other health programs, i.e., paramedic to RN and LPN to RN"* — the two routes, in their own words. |
| **Programme lengths** | ADN *"21 months, or five consecutive semesters"* ✓ · PN *"12 months, or three consecutive semesters"* ✓. Matches `PROGRAMME_SEMESTERS`. |

---

# 5 · WHAT #8 AND #16 CAN NOW BE

## #8 Progression Tracker — the grid is buildable

| | |
|---|---|
| **Columns** | **14** for ADN, 10 for PN, 11 for Mobility — not 40+ |
| **Grouping** | By semester, which the curriculum already gives us |
| **Cell** | A letter grade (Q1) · red row on failure (Q1) · asterisk for mobility (Q2) |
| **Pass rule** | 75% nursing · 70% academic — derivable from the `NUR` prefix |
| **Still open** | Where the **dosage-calculation** component shows. It has no column |

## #16 Course & Grade Progress — buildable in the same pass

Requirements by semester, repeat attempts side by side (Q3: *replace the grade
but keep both attempts visible*). Same catalogue, one student instead of many.

---

# 6 · NEW QUESTIONS THIS RAISED — ✅ **ALL THREE ANSWERED 2026-09-09**

> Sent as questions 4, 5 and 6 in a batch of six on 2026-09-08. Answered the
> next day. Full text in
> [`../../04-client-questions/CLIENT-ANSWERS.md`](../../04-client-questions/CLIENT-ANSWERS.md)
> — they have **moved** there, and are not duplicated here.

| # | Q | Question | Answer | What it did |
|---|---|---|---|---|
| **A** | **Q19** | Where should the **dosage-calculation** result appear? | **B — nowhere.** *"The course grade on its own is enough. If they fail dosage they fail the course, and that is what gets recorded."* | 🟢 **Simplifies #8** — a cell holds a letter grade and nothing beside it. The marker slot being reserved in case of "A" is not needed. 🔴 And it made a line on #16 **wrong**: *"a passing grade alone does not always mean a pass"* is false under B, since the grade IS the outcome. Corrected |
| **B** | **Q20** | Does the platform need to **watch for the two-withdrawals rule**? | **A — warn**, as soon as the second lands in a different semester | 🟠 **A new concept.** This is a **COURSE** withdrawal, and the twelve events only ever modelled leaving the **programme**. It lives in the grid as a `W` cell. ⚠️ And the obvious build is wrong — two in the SAME semester do **not** trigger it, which is why Imogen Castellanos is in the demo data with exactly that shape |
| **C** | **Q21** | Should reinstatement **block** ineligible students, or just warn? | **B — warn** | ✅ **Already built that way.** Recorded rather than left silent: *"we guessed and were lucky"* and *"the client confirmed it"* are different states |

> ### 👉 The reading was worth it, and this table is the evidence.
> Three questions came out of one document read carefully. One **removed** work
> (Q19), one **found a concept the system did not have** (Q20), and one
> **confirmed** a judgement call. None of the three would have been asked by
> looking at the screens.

## 🟠 And one question is still open — from a different answer

Q13's answer said the director tracks the NCLEX first-time pass rate *"against
the expected level of achievement"* for ACEN, without saying what that level
is. Carried as **Q22** in
[`../../04-client-questions/OPEN-QUESTIONS.md`](../../04-client-questions/OPEN-QUESTIONS.md).
It blocks nothing — the rate prints plain, with no colour, because colouring it
against a threshold we picked would be inventing an accreditation verdict.

---

*Written 2026-09-08 (Day 7), immediately after reading the course document and
before any screen was designed against it. The order was deliberate: a
contradiction found now costs a paragraph, and the same contradiction found
after #8 is built costs the screen.*

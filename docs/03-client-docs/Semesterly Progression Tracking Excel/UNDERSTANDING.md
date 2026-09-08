# Semesterly Progression Tracking Excel — Complete Understanding

> **Topic 1 of 4** of the client materials review.
> **Source:** 11 screenshots in this folder (`1.png` – `11.png`), covering all 11 worksheet tabs.
> **Reviewed:** 2026-09-02
> **Why this matters:** this workbook **is** the client's daily workflow. It is the single most important input for the Progression Tracker — the hero screen of Easy Cohort.
> **Data note:** the screenshots are **anonymised**. Student names are blanked and students appear as "Student 032", "Student 117" etc. Course names are generic placeholders ("Semester 1 course", "Required academic course 1"), so we see the *structure* but not the real course catalogue.

Tags used below: 🟢 **observed directly in the screenshots** · 🟡 **inference** · 🔴 **open question**

---

# 1. The single most important discovery

**This is not one big tracker. It is one worksheet tab per cohort — and the tab is named after the semester that cohort is currently in.** 🟢

That one fact explains the entire workbook, and it is also the client's biggest structural problem:

- A tab called **"Semester 1 - RN"** is *not* "students in semester 1". It is **the RN cohort that is currently sitting in semester 1**.
- Next term, that same cohort is in semester 2 — so **the tab has to be renamed**, and the header cell that reads "(1 of 5)" has to be edited to "(2 of 5)".
- 🟡 So every semester, somebody manually renames tabs and edits headers to move the whole workbook forward in time. The cohort's *position in the program* is encoded in a **tab name and a header label** rather than in data.

🟡 **This is the single clearest thing Easy Cohort can fix.** In our app, "which semester is this cohort in" must be *data* — derived, filterable, sortable — never a location. Everything else in this document follows from that.

---

# 2. Tab inventory — all 11 tabs

| # | Tab name | Start term (cell B1) | Position label (cell C1) | Program | Type |
|---|---|---|---|---|---|
| 1 | `COLOR CODES` | — | — | — | **Legend** |
| 2 | `Semester 1 -RN` | FALL START | GRADS after 5 semesters (1 of 5) | RN (5 sem) | Active cohort |
| 3 | `Semester 1 - PN a` | FALL START | GRADS after 3 semesters (1 of 3) | PN (3 sem) | Active cohort |
| 4 | `Semester 3 - RN` | SPR START | Semester 3 of 5 | RN (5 sem) | Active cohort |
| 5 | `Semester 3 - PN b` | SPR START | Semester 3 of 3 | PN (3 sem) | Active cohort |
| 6 | `Semeter 4 - RN` *(typo in original)* | FALL START | Semeter 4 of 5 | RN (5 sem) | Active cohort |
| 7 | `Semester 1 - Transition` | SPR START (next yr) | GRADS in either 2 or 3 semesters | Transition | Active cohort |
| 8 | `Semester 5 -RN pm` | SUM START (prior year) | Semester 5 of 5 | RN (5 sem) | Active cohort |
| 9 | `RN grads - Prior Yr transition` | SPR START | GRADS in either 2 or 3 semesters | Transition | **Graduate archive** |
| 10 | `RN grads-Prior Yr` | SPR START (Prior Year) | RN GRADS from Prior semester | RN (5 sem) | **Graduate archive** |
| 11 | `PN a grads - Prior Yr` | FA START (Previous Year) | PN previous semester GRADS | PN (3 sem) | **Graduate archive** |

**So: 1 legend + 7 active cohorts + 3 graduate archives.** 🟢

## What the tab names tell us

**Three programs confirmed** 🟢 — this settles an earlier open question:

| Program | Semesters | Evidence |
|---|---|---|
| **RN** (Associate Degree Nursing) | 5 | "GRADS after 5 semesters", 5 semester groups |
| **PN** (Practical Nursing) | 3 | "GRADS after 3 semesters", 3 semester groups |
| **Transition** | **2 or 3** | "GRADS in either 2 or 3 semesters" + extra Transition Course column |

**Cohorts have section / sitting identifiers** 🟢 — `PN a`, `PN b`, `RN pm`.
🟡 `a` / `b` look like parallel sections of the same intake; `pm` looks like an evening/afternoon sitting. 🔴 Needs confirming.

**Start terms are FALL / SPR / SUM** 🟢 — with relative-year notes like *(next yr)*, *(prior year)*, *(Previous Year)*.
🟡 These relative notes are another symptom of the same problem: the year is described in words relative to "now" instead of being stored as a date.

**Graduated cohorts are physically moved to a separate "grads" tab.** 🟢
🟡 This is how the client preserves history today — by copying rows to another sheet. It works, but it means a graduate's record is disconnected from the cohort they travelled with, and there's no link back. **In Easy Cohort, graduating must be a status change, not a relocation.**

---

# 3. Column structure

The columns are **course-level**, grouped under **semester** banners. This answers one of my biggest open questions: **tracking is per course, not per semester.** 🟢

## 3.1 RN layout (5 semesters) — 18 columns

| Col | Header (row 2) | Semester group (row 1) |
|---|---|---|
| A | Student Number | — |
| B | Last Name | *(also holds `FALL START` in row 1)* |
| C | First Name | *(also holds the position label in row 1)* |
| D | Semester 1 course | **1st Semester Requirements** |
| E | Required acad. Course 1 | 1st Semester Requirements |
| F | Required acad. Course 2 | 1st Semester Requirements |
| G | Semester 2 course | **2nd Semester Requirements** |
| H | Required acad. course 3 | 2nd Semester Requirements |
| I | Required acad. course 4 | 2nd Semester Requirements |
| J | Required acad. Course 5 | 2nd Semester Requirements |
| K | Semester 3 course | **3rd Semester Requirements** |
| L | Semester 3 course *(second one)* | 3rd Semester Requirements |
| M | Required acad. course 6 | 3rd Semester Requirements |
| N | Semester 4 course | **4th Semester Req** |
| O | Required acad. Course 7 | 4th Semester Req |
| P | Semester 5 course | **5th Semester Req** |
| Q | Required acad. Course 8 | 5th Semester Req |
| R | Notes | — |

## 3.2 PN layout (3 semesters) — 14 columns

Same shape, stopping after the 3rd semester group:

`A` ID · `B` Last Name · `C` First Name · `D` Semester 1 course · `E` Required academic course 1 · `F` Required acad. Course 2 · `G` Sem. 2 course · `H` Required acad. course 3 · `I` Required acad. Course 4 · `J` Required acad. Course 5 · `K` Sem. 3 course · `L` Sem. 3 course · `M` Required acad. course 6 · `N` Notes

## 3.3 Transition layout — RN layout **plus** one extra column

Column **D** becomes **`Transition Course`**, with its own peach-coloured banner reading **`FALL`** (or **`Transition course prior fall`** on the grads tab). Everything else shifts one column right. 🟢

🟡 So the Transition program = a bridge course taken first (typically the prior fall), then the student joins the RN sequence with advanced standing.

## 3.4 The critical structural pattern

**Two kinds of course sit side by side in every semester group** 🟢 — and the client treats them as genuinely different things:

| | **Nursing / semester courses** | **Required academic courses** |
|---|---|---|
| Column header | "Semester N course" | "Required acad. course N" |
| Numbering | Restarts per semester | **Runs 1→8 continuously across the whole program** |
| RN count | 6 (Sem1:1, Sem2:1, **Sem3:2**, Sem4:1, Sem5:1) | 8 |
| PN count | 4 (Sem1:1, Sem2:1, **Sem3:2**, ) | 6 |
| Failure colour | 🔴 **Red** | 🟠 **Orange** |
| Taken in strict order? | 🟢 Yes, appears sequential | 🟢 **No — taken out of order** |

**Two observations that matter a lot for design:**

**(a) Semester 3 has TWO nursing course columns** in both RN and PN, with identical headers ("Semester 3 course" twice). 🟢 🔴 We don't know the two real course names.

**(b) Academic courses are completed out of sequence.** 🟢 On the `Semester 1 - PN a` tab, Student 052 has:

| Sem 1 course | Acad 1 | Acad 2 | **Sem 2 course** | Acad 3 | Acad 4 | Acad 5 | Sem 3 course | Sem 3 course | **Acad 6** |
|---|---|---|---|---|---|---|---|---|---|
| B | A | C | *(blank)* | A | A | B | *(blank)* | *(blank)* | **A** |

They have finished a **semester-3 academic course (Acad 6)** while their **semester-2 nursing course is still blank**. 🟡 **Design implication: we must never enforce left-to-right completion, and never grey out "future" cells.** General-education courses get taken whenever they fit the student's timetable; nursing courses run in sequence. A tracker that assumes strict progression would actively obstruct them.

---

# 4. Cell values — what actually gets typed in

🟢 Observed in the screenshots:

| Value | Meaning | Where seen |
|---|---|---|
| **A**, **B**, **C** | Letter grades | Throughout |
| **I** | **Incomplete grade** — matches the "INCOMPLETE GRADE" colour code | `PN a grads`, Student 275, Semester 3 course = `I` |
| **\*** (asterisk) | 🔴 **Meaning unknown** — see below | Nursing course columns, mostly Transition tabs |
| *(blank)* | Not yet taken / not yet recorded | Throughout |

🔴 **No D or F grades appear anywhere in the 11 screenshots.** Only A, B, C, I and `*`.
🟡 Likely because nursing programs typically require **C or better** to progress — so a failing grade may be recorded as a *row colour* (red/orange) rather than as a letter. But this is a guess and needs confirming, because it changes how we design the grade cell.

## 4.1 The asterisk `*` — my best reading

This is the one value I genuinely cannot decode. What I observed: 🟢

| Tab | Student | Pattern |
|---|---|---|
| `Semester 1 - Transition` | 176 | `*` in Sem 1, Sem 2, **both** Sem 3 nursing courses — real letter grades in every academic course and in the Transition Course (B) |
| `Semester 1 - Transition` | 182, 184 | `*` in Sem 1, Sem 2, both Sem 3 nursing courses — nothing else filled |
| `RN grads - Prior Yr transition` | 261 | `*` in the **Transition Course**, but real letter grades A–C in all 5 semesters of nursing + academic courses |
| `RN grads - Prior Yr transition` | 262 | `*` in Sem 1, Sem 2, both Sem 3 nursing courses only |

🟡 The pattern that fits best: **`*` = "requirement satisfied without a letter grade"** — i.e. credit awarded, advanced standing, transfer credit, or a pass/fail course. It clusters in exactly the nursing courses a Transition (LPN→RN bridge) student would be exempt from.

But Student 261 breaks a simple "exempt" reading: they have `*` in the Transition Course itself while having earned real grades right through the RN sequence. 🟡 So `*` may be more general than "transition exemption" — possibly "credit granted, no grade on file".

🔴 **This must be confirmed.** It matters because it determines whether our grade cell needs a *non-grade* value type ("credit / waived / met") alongside letter grades — which is a real design decision on the hero screen, not a cosmetic one.

---

# 5. The COLOR CODES legend — the client's real status vocabulary

Tab 1 is a legend of **8 colour-coded statuses**. 🟢 This is the client's actual, in-use status language, and it differs meaningfully from the 9 statuses we had assembled from the research documents.

| # | Client's exact wording | Colour | Approx. hex 🟡 |
|---|---|---|---|
| 1 | **UNSUCCESSFUL IN SEMESTER COURSE** | Bright red | `#FF0000` |
| 2 | **WITHDRAWAL IN PROCESS** | Pale peach | `#FCE4D6` |
| 3 | **WITHDREW** | Yellow | `#FFFF00` |
| 4 | **INCOMPLETE GRADE** | Light blue | `#BDD7EE` |
| 5 | **REINSTATED** | Grey | `#BFBFBF` |
| 6 | **OPTED OUT OF PROGRAM TEMPORARILY** | Light plum / pink | `#E4C6E8` |
| 7 | **OPTED OUT OF PROGRAM PERMANENTLY** | Light green | `#C6E0B4` |
| 8 | **UNSUCCESSFUL IN REQUIRED ACADEMIC COURSE** | Orange / amber | `#FFC000` |

*(Hex values are my visual estimate from the screenshots — they should be read off the real file before we commit them to the design system.)* 🔴

## 5.1 What this changes about our status model

This is the most important correction to our earlier understanding: 🟢

**① "Unsuccessful" is TWO statuses, not one.**
The client distinguishes **failing a nursing course** (red) from **failing a required academic course** (orange). Our earlier model had a single "Unsuccessful". 🟡 This distinction is almost certainly there because the two have different consequences — failing a nursing course typically breaks the cohort sequence, failing a general-ed course may not. **Our design must carry both.**

**② Withdrawal is a two-stage pipeline.**
**WITHDRAWAL IN PROCESS** (peach) → **WITHDREW** (yellow). Our earlier model had only "Withdrawn". 🟡 There's an administrative process with a middle state, and staff need to see who is currently *in* that process.

**③ "INCOMPLETE GRADE" is a grade-level fact, not a student-level status.**
It has both a colour *and* a cell value (`I`). 🟡 This resolves the confusion I flagged earlier: Incomplete belongs to a **course cell**, whereas Withdrew / Opted Out belong to the **student**. Our model needs statuses at both levels.

**④ The legend uses REINSTATED — and never "Re-entered".**
🟡 In practice the client's word is **Reinstated**. "Re-entered" appears in the research documents but not in their working file. We should lead with their vocabulary.

**⑤ There is no colour for Active or Graduated.**
🟢 Active = no fill (white). Graduated = moved to a "grads" tab. 🟡 So the colour system only marks **exceptions**. That's a genuinely good instinct we should keep: **normal students should be visually quiet, exceptions should be loud.** A tracker where every row is coloured would be useless.

---

# 6. How colour is applied — and why it matters

🟢 Observed:

- Colour is applied to **the whole student row**, not to individual cells — e.g. `Semester 1 -RN` row 42 (Student 040) is entirely red; row 44 (Student 042) entirely yellow.
- On some tabs the fill **starts at column D** rather than column A, leaving the ID and name columns white — e.g. `RN grads-Prior Yr` rows 11 and 15, `Semester 1 - Transition` rows 7 and 10.
- 🟡 That inconsistency looks like manual formatting drift rather than intent.

**Two important consequences:**

**(a) Status is a student-level attribute, applied across the whole row.** 🟢 Even though the *cause* is a single course, the *marking* is on the student. 🟡 So in our app: a course-level outcome should be able to *drive* a student-level status, and both need to be visible.

**(b) The colour survives into the archive.** 🟢 On `RN grads-Prior Yr`, Students 227 and 231 are still grey (**REINSTATED**) even though they have graduated. On `PN a grads`, Students 281–282 the same.
🟡 **This is a big one: the client is already treating status as permanent history, not current state.** A student who was reinstated is marked as reinstated forever. That's exactly the "never lose history" requirement showing up in their real behaviour — and it tells us a graduate's record must still carry the marks of their journey.

## 6.1 Attrition is heavy — the exceptions are not edge cases

🟢 On `Semeter 4 - RN`, of ~13 visible rows: **4 red**, 1 yellow, 1 grey — roughly **half the visible rows are exceptions**.
🟢 On `Semester 3 - RN`, of ~26 visible rows: at least **5 red**, **6 grey**, 1 yellow.

🟡 **Design implication:** exception handling is not a rare side-path to tuck into a menu. It is the main event. A tracker optimised only for the happy path would fail on the first real cohort.

---

# 7. The `Notes` column — where all the "why" lives today

🟢 Every tab has a single free-text **Notes** column at the far right. Observed content: **"WITHDREW FA 24"**.

🟡 Two things this tells us:

1. **Term codes are used as dates** — `FA 24` = Fall 2024. Also seen: `SPR`, `SUM`, `FA`. So the client's time unit is **the term**, not the calendar date.
2. **This one column is carrying the entire event history** — what happened, and when. It's free text, so it can't be filtered, counted, or reported on.

🟡 This is the second big thing Easy Cohort fixes: replace one free-text Notes column with **structured events (what · when · why)** — while still keeping a notes field, because staff will always have something to write that doesn't fit a form.

---

# 8. What is completely absent from this workbook

Worth stating explicitly, because these gaps define much of what our app has to add: 🟢

| Missing | Consequence today | What Easy Cohort adds |
|---|---|---|
| **Any date column at all** | No start dates, no status-change dates, no completion dates. Time is only in tab names and Notes text. | Real dated events |
| **Expected vs actual completion date** | Can't be derived from this sheet | 🟡 Probably lives in the Program Data Excel — to check in Topic 2 |
| **Cohort identity as data** | Cohort = a tab name that gets renamed each term | Cohort as a record |
| **Any link between a student's old and new cohort** | 🟡 If a student is reinstated into a different cohort, I can see **no mechanism connecting their two rows.** This looks like the actual point of data loss. | One student, one continuous timeline |
| **Real course names** | Generic placeholders in this anonymised copy | 🔴 Need the real catalogue |
| **Student status as a field** | Status exists only as a cell colour | Status as data — filterable, reportable |
| **Any totals or counts** | No summary rows on these tabs | 🟡 Presumably the Program Data Excel's job — Topic 2 |
| **Audit trail** | None. An overwritten cell is simply gone. | Append-only history |

🟡 **The "no link between rows" point is the most important item in this table.** It's the concrete mechanical reason the client's history gets lost, and it's the thing the research documents kept describing in the abstract. Now we can see exactly how it happens.

---

# 9. What this confirms, corrects and adds to our understanding

## ✅ Confirmed

- Students as **rows**, courses as **columns**, grouped by semester 🟢
- **Colour-coded** status, already in daily use 🟢
- RN = 5 semesters, PN = 3 semesters 🟢
- A **Transition** program exists (previously only hinted at) 🟢
- Letter grades are the grade format 🟢
- Free-text notes per student 🟢
- History preservation is a genuine, already-felt need 🟢

## ✏️ Corrected

| We thought | Actually |
|---|---|
| One "Unsuccessful" status | **Two** — nursing course (red) vs academic course (orange) |
| One "Withdrawn" status | **Two-stage** — Withdrawal In Process → Withdrew |
| "Incomplete" — grade or status, unclear | **Both**: a cell value `I` *and* a colour. It's course-level. |
| "Re-entered" is the term | Client says **Reinstated** |
| Tracking might be per semester | Definitively **per course** |
| Students progress left to right | **Academic courses are taken out of order** |
| 9 statuses | **8 colour codes** for exceptions + Active (no fill) + Graduated (separate tab) |

## ➕ New, not in any research document

1. **One tab per cohort, named by current semester** — the core structural problem 🟢
2. **Graduate archive tabs** — history preserved by copying rows 🟢
3. **Sections / sittings** — `PN a`, `PN b`, `RN pm` 🟢
4. **Three start terms** — Fall, Spring, Summer 🟢
5. **The `*` value** — an unexplained non-grade value 🟢
6. **The Transition Course column** — an extra pre-program course 🟢
7. **Term codes (FA 24) used instead of dates** 🟢
8. **Colour persists into the graduate archive** — status as permanent history 🟢
9. **Exceptions are ~30–50% of rows** — not edge cases 🟢
10. **Academic course numbering runs 1→8 across the whole program**, not per semester 🟢

---

# 10. What this means for the Progression Tracker screen

Concrete design conclusions, now grounded in the real file rather than assumption. 🟡

**Structure**
1. **One cohort at a time**, selected from a dropdown — the app equivalent of a tab. Not all students at once.
2. **Show the full program width** (all 5 or 3 semesters), because that's what the client sees today. Emphasise the cohort's current semester rather than hiding the rest.
3. **Freeze the identity columns** (ID, Last Name, First Name) so they stay visible while scrolling the course columns horizontally.
4. **Two visually distinct column types** within each semester group — nursing course vs required academic course. They fail differently, so they should read differently.
5. **Semester group banners** above the course columns, as they have now.
6. **Notes column pinned at the far right**, as they have now.

**Behaviour**
7. **Never enforce sequence.** Any cell must be editable at any time. No greying out "future" columns.
8. **Inline cell editing** with grade entry — and the cell must accept a non-grade value (`I`, and whatever `*` turns out to mean).
9. **Built for bulk entry.** Keyboard down/across a column, entering a whole cohort's outcomes in one pass. This is the end-of-semester reality.
10. **Row-level status** set from a dropdown, visually colouring the row — matching their mental model exactly.
11. **Cohort advancement must be a button, not a rename.** "Advance cohort to Semester 4" replaces the manual tab-rename ritual.
12. **Graduating must be a status change, not a move.** The "grads" tabs become a filter.

**Visual**
13. **Keep their colour meanings.** Red = failed nursing course, orange = failed academic course, yellow = withdrew, grey = reinstated, and so on. Matching what staff already know costs nothing and buys instant familiarity. 🔴 Read the exact hex values off the real file.
14. **Keep normal students visually quiet.** Only exceptions get colour — their existing instinct is correct.
15. **Colour + label, never colour alone.** Eight fills of similar lightness are hard to tell apart, and these sheets get printed.
16. **A visible legend**, like their COLOR CODES tab — status colours are not self-explanatory.

**What we add that they don't have**
17. **Dates on every change**, replacing term codes buried in Notes.
18. **Structured events**, replacing free-text Notes as the record of what happened.
19. **A continuous student timeline across cohorts** — the thing the spreadsheet fundamentally cannot do.
20. **A student's row remains one student**, no matter how many cohorts they pass through.

---

# 11. Open questions from this workbook

Numbered for the client, ordered by how much they'd change the design.

## Blocking design decisions 🔴

1. **What does `*` mean?** Credit awarded, advanced standing, transfer credit, pass/fail, or something else? Determines whether the grade cell needs a non-grade value type.
2. **Are D and F grades ever recorded?** We only see A, B, C, I. What is the passing threshold — C or better?
3. **What are the two "Semester 3 course" columns?** Two distinct nursing courses with identical headers — what are they?
4. **What are the real course names** behind "Semester 1 course" and "Required academic course 1–8"? Is there a fixed catalogue per program?
5. **When a student is reinstated into a different cohort, what happens to their row?** Copied to the new cohort's tab? Left in the old one? Both? **This is the crux of the data-loss problem.**

## Structural 🔴

6. **What is the difference between `PN a` and `PN b`?** Sections, intakes, or something else?
7. **What does `pm` mean in `Semester 5 - RN pm`?** Evening sitting?
8. **What triggers moving a cohort to a "grads" tab** — and what happens to students in that cohort who did *not* graduate?
9. **For the Transition program, what decides 2 semesters vs 3?**
10. **Is the Transition Course always taken in the prior Fall?** ("FALL", "Transition course prior fall")
11. **`Student Number` or `A Number`?** Different tabs use different header names for column A — which is the real identifier, and are they the same thing?

## Process 🔴

12. **Where are dates recorded today?** Nothing in this workbook holds a real date. Is there another sheet, or is the term code in Notes genuinely all there is?
13. **Who edits this workbook, and do they work on it simultaneously?**
14. **Is there a separate copy per academic year**, or does this one file get renamed forward forever?
15. **What happens to a student who fails and repeats the same semester** — does their old grade get overwritten in the cell?

🟡 Question 15 matters a great deal: if repeating a semester overwrites the previous grade, then **the client is losing history in the grade cells too**, not just in cohort moves. Our design would then need a cell that can hold multiple attempts.

---

# 12. Summary

> **The Semesterly Progression Tracking workbook is a set of per-cohort worksheets — one tab per active cohort, named after the semester that cohort currently occupies — where students are rows and individual courses are columns, grouped under semester banners. Each cohort tab spans the program's full length (5 semesters for RN, 3 for PN, 2–3 plus a bridge course for Transition). Staff type letter grades into course cells, and mark exceptions by colouring the whole student row using an 8-colour legend that distinguishes failing a nursing course from failing an academic course, and a withdrawal in progress from a completed one. Graduated cohorts are copied to separate archive tabs, where the exception colours persist permanently. There are no dates anywhere, no cohort identity beyond a tab name, and no link between a student's row in one cohort and their row in another — which is precisely where their history is being lost.**

**The three things Easy Cohort must fix, in priority order:**
1. **Cohort position must be data, not a tab name** — so nothing needs renaming each term.
2. **A student must be one continuous record across cohorts** — so reinstatement stops severing their history.
3. **Events must be structured and dated** — so the Notes column stops being the only record of what happened.

**The three things Easy Cohort must NOT break:**
1. **The grid.** Students as rows, courses as columns, semester groups — they know this shape.
2. **The colours, and their meanings.**
3. **Quiet normality, loud exceptions.** Only problems get colour.

---

*Next: Topic 2 — Program Data Example Excel.*

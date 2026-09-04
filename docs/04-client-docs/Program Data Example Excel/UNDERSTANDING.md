# Program Data Example Excel — Complete Understanding

> **Topic 2 of 4** of the client materials review.
> **Source:** 4 screenshots in this folder (`p1.png`, `P2.png`, `p3.png`, `p4.png`), covering 4 of the 5 worksheet tabs.
> **Reviewed:** 2026-09-02
> **Relationship to Topic 1:** where the [Semesterly Progression Tracking Excel](../Semesterly%20Progression%20Tracking%20Excel/UNDERSTANDING.md) holds **one row per student**, this workbook holds **one summary block per cohort per term**. It is the aggregate layer sitting on top of the tracker — and it is the direct source of the numbers that go into the regulatory reports.

Tags: 🟢 **observed directly** · 🟡 **inference** · 🔴 **open question**

---

# 1. What this workbook is

**A term-by-term progression and completion summary, maintained by hand.** 🟢

Structure: **one tab per academic term**, plus a graduation-rates tab.

| Tab | Contents |
|---|---|
| `SPR 24` | Spring 2024 — every cohort's Started / Ended / % for that term |
| `SUM 24` | Summer 2024 — same |
| `FA 24` | Fall 2024 — same, **plus NCLEX pass-rate rows** |
| `Graduation Rates` | Multi-year completion rates, aggregated & disaggregated |
| `Sheet2` | 🔴 Not screenshotted — contents unknown |

🟡 **The key realisation: every single number in this workbook is derivable from the student-level tracker — if the tracker had dates and statuses as data.** This entire file exists only because the tracker can't be queried. In Easy Cohort, **this workbook should be a generated report, not a maintained document.**

---

# 2. The per-term block structure

Each term tab is a stack of cohort blocks. Every block has the same shape: 🟢

```
┌─ Semester 2 -: ADN (graduates 0825)  ← cohort label, colour-coded
│  Started    Ended    Percentage        ← three metrics
│     60        50          83           
└─ Progression Notes: "7 withdrew, 3 failed, 4 will join as reinstaters"
```

Plus, at the bottom of each tab:
- A **left-hand notes block** with headcount by track, freshmen intake, and graduates 🟢
- A **term-level rollup**: e.g. *"Completion Rate for SP 2024: 274/239 = 87.2%"* 🟢

## 2.1 The cohort label — a much better identifier than the tracker uses

🟢 Observed labels, verbatim:

| Label | Decoded |
|---|---|
| `Semester 1 ADN (graduates 0825)` | ADN cohort, in semester 1, expected to graduate **August 2025** |
| `Semester 1 PN (graduates 1224)` | PN cohort, semester 1, graduating **December 2024** |
| `Semester 2 ADN (0525)` | ADN, semester 2, graduating **May 2025** |
| `Semester 1- PN -A p.m. (graduates 0824)` | PN section A, **p.m. sitting**, graduating August 2024 |
| `Semester 3- ADN p.m. (graduates 1224)` | ADN p.m. sitting, semester 3, graduating December 2024 |
| `Semester 5: Trad ADN 0824 GRADS` | ADN **Traditional** track, final semester, **graduating now** |
| `Semester 5: Mobility ADN 0824 GRADS` | ADN **Mobility** track, final semester, graduating now |
| `Semester 2: PN-b (starting 1224)` | PN section b — note: *"starting"*, not *"graduates"* 🔴 inconsistent |
| `Semester 3 PN-b (1224) GRADS` | PN section b, final semester, graduating |

🟢 **The cohort is identified by its expected graduation month + year (MMYY).** `0825` = Aug 2025, `1224` = Dec 2024, `0525` = May 2025.

🟡 **This is a significantly better convention than the tracker's tab names, and it's the client's own.** Expected graduation date is *stable* — it doesn't change as the cohort advances, so nothing needs renaming each term. **We should adopt this as Easy Cohort's cohort identity**, e.g. *"ADN Traditional — graduates Aug 2025"*.

🟢 The `GRADS` suffix (in red) marks a cohort in its final semester.

## 2.2 Graduation happens three times a year

🟢 From the `Graduation Rates` tab: **May Cohort · August Cohort · December Cohort**. Consistent with the MMYY codes seen (05, 08, 12).

---

# 3. 🔥 The progression chain — and it ties exactly

This is the most valuable thing in the workbook. Tracking one cohort across two term tabs: 🟢

**ADN cohort graduating 0825:**

| Term | Block | Started | Ended | % | Notes |
|---|---|---|---|---|---|
| SPR 24 | Semester 1 ADN (graduates 0825) | 51 | 50 | 98.00% | *1 failed, **10 join as reinstated*** |
| SUM 24 | Semester 2 ADN (graduates 0825) | **60** | 50 | 83 | *7 withdrew, 3 failed, 4 will join as reinstaters* |

**50 ended + 10 reinstated joiners = 60 started.** ✅

Verified across every cohort I could trace: 🟢

| Cohort | Chain | Ties? |
|---|---|---|
| ADN 0525 | SPR24 Sem2: 56→46 · +1 reinstate → SUM24 Sem3 started **47** | ✅ |
| ADN p.m. 1224 | SPR24 Sem3: →28 → SUM24 Sem4 started **28** | ✅ |
| Trad ADN 0824 | SPR24 Sem4 Trad: 48→44 → SUM24 Sem5 started **44** → ended 42 | ✅ |
| Mobility ADN 0824 | SPR24 Sem4 Mob: 16→14 → SUM24 Sem5 Mobility started **14** → ended 14 | ✅ |

🟡 **So the formula is:**

```
Next term's Started  =  This term's Ended  +  Reinstated students joining
```

**Two conclusions that matter enormously for our data model:**

**① A cohort's headcount grows as well as shrinks.** Reinstated students *join* an existing cohort mid-programme. Our model must support a student entering a cohort at semester 3, not only at semester 1.

**② We must permanently distinguish original cohort members from reinstated joiners** — because the completion-rate formula (section 4) depends on that distinction. This is a hard requirement, not a nicety.

---

# 4. 🔥 Two completely different rates — and we must not confuse them

The workbook computes **two** different percentages that both get loosely called "completion rate". 🟢 Getting these mixed up would produce wrong regulatory numbers.

## 4.1 Semester progression rate — per cohort, per term

```
Progression % = Ended ÷ Started   (within one term)
```
🟢 Examples: 50/51 = 98.0% · 42/47 = 89.4% · 29/46 = 63.0%

This is the **retention/progression** figure. It's what the `Percentage` column holds.

## 4.2 Program completion rate — measured against the ORIGINAL intake

🟢 The yellow-highlighted notes carry a different calculation entirely:

| Cohort | Yellow note | Maths |
|---|---|---|
| Semester 5 Trad ADN 0824 | *"Original SPR 23-start 54, Grad 36, completion rate 66.6%"* | 36/54 = 66.7% |
| Semester 5 Mobility ADN 0824 | *"Original SPR 23 - start 16, Grad 14, completion rate 87.5%"* | 14/16 = 87.5% |
| Semester 3 PN A p.m. 0824 | *"Original 12 started, 1 failed. 11 Grad, completion rate 91.6%"* | 11/12 = 91.7% |
| Semester 4 ADN p.m. 1224 | *"Original start SU 2023-34, Grads - 23 =67.6%"* | 23/34 = 67.6% |
| Semester 3 PN-b 1224 | *"Original start SP 24- 21, Grads -11 = 52.4%"* | 11/21 = 52.4% |
| Semester 5 ADN 0524 | *"Original: FA 22 Start 52, Graduated 39 = .75%"* | 39/52 = 75.0% |

```
Completion % = Graduates from the original cohort ÷ Original intake headcount
```

🔥 **The critical detail:** look at `Semester 3- PN A p.m. (0824) GRADS` — **Started 14, Ended 14**, yet the completion rate is stated as **11/12 = 91.6%**.

🟡 Two students had *joined by reinstatement*. They graduated too — but they are **excluded from this cohort's completion rate**, because completion is measured against the cohort's *original* intake only. (Presumably those students count toward their own original cohort's rate instead.)

🟡 **This single fact justifies a whole piece of our data model.** We need, forever, per student: *which cohort did you originally start in, and which cohort did you graduate with?* Without both, the regulatory completion rate cannot be computed. **This is exactly the "never lose history" requirement expressed as arithmetic.**

## 4.3 Aggregated vs disaggregated — an ACEN requirement

🟢 On `SUM 24`, in a cyan box: **"Aggregate ADN: start 70, Grad 50 = 71.4%"**

Which is Traditional + Mobility combined: (54+16) started → (36+14) graduated → 50/70 = 71.4% ✅

🟢 The `Graduation Rates` tab formalises this with columns:
**Traditional Completion · Traditional Disagregateted [sic] · Mobility disaggregated · Aggregated ADN Completion**

🟡 So accreditation wants completion rates reported **both** per-track (disaggregated) **and** combined (aggregated). Our reports need both views, from the same data.

## 4.4 The term-level rollup — and a terminology trap

🟢 `SPR 24`: *"Completion Rate for SP 2024: 274/239 = 87.2%"*
🟢 `FA 24`: *"Completion Rate FA 24 : 209/163 = 77.9%"*

🟡 Note: written as `started/ended` but **computed as ended ÷ started** (239/274 = 87.2% ✅, 163/209 = 78.0% ✅). The fraction is written upside down.

🟡 And it's mislabelled: this is an **aggregate term progression rate across all cohorts**, not a completion rate. 🔴 **We should not reuse the client's label here** — we'd be baking a naming error into the product. Worth gently raising with them.

---

# 5. 🔥 NCLEX licensure tracking — this closes a scope gap

In my earlier project understanding I flagged a risk: **ACEN needs licensure pass rates and the system has nowhere to hold them.** This workbook answers it. 🟢

On `FA 24`, under each graduating cohort:

```
Semester 4 ADN p.m. (1224) GRADS
   Started 23    Ended 23
   Number of graduates who have tested:     ← blank
   Number of graduates who have passed:     ← blank
   NCLEX-RN Pass Rate:                      ← blank

Semester 3 PN-b (1224) GRADS
   Started 13    Ended 11
   Number of graduates who have tested:     ← blank
   Number of graduates who have passed:     ← blank
   NCLEX-PN Pass Rate:                      ← blank
```

🟢 **The labels exist. The values are empty.**

🟡 Three conclusions:

1. **Licensure tracking belongs inside Easy Cohort's scope** — it's already part of the client's own model, attached to a graduating cohort. It resolves that open question in favour of *"we build fields to capture it."*
2. It's **cohort-level, not student-level** — a count tested and a count passed, per graduating cohort. That's a small, cheap thing to build.
3. **They aren't filling it in.** 🟡 Probably because results arrive months after graduation, long after attention has moved on. A system that *prompts* for it — showing graduated cohorts with missing licensure data — would deliver real value. This connects directly to the research's requirement for **"validation / missing-data indicators"** on reports.

🟢 Separate rates for **NCLEX-RN** and **NCLEX-PN**.

---

# 6. The program taxonomy — much richer than we thought

Combining the term-tab notes with the `Graduation Rates` tab: 🟢

```
ADN (Associate Degree Nursing)
├── Traditional  ("Trad.")     ← standard 5-semester route
└── Mobility     ("Mob.")      ← 🟡 LPN→RN bridge

PN (Practical Nursing)
├── Embedded PN                ← 🟡 PN qualification earned inside the ADN programme
└── Stand-Alone PN             ← dedicated PN programme
```

🟢 The `Graduation Rates` tab has three separate report sections: **ADN (Traditional & Mobility)**, **Embedded PN Completion Rates**, **Stand-Alone PN Completion**.

🟢 Every term tab's left notes block counts these four buckets:

| Term | Embedded PNs | ADN | Mobility | Stand-Alone PN | Freshmen | Graduates |
|---|---|---|---|---|---|---|
| SPR 24 | 137 | 87 | 16 | 34 | 72 | 39 |
| SUM 24 | 107 | 72 | 14 | 30 | 0 | 56 AD + 14 PN = 70 |
| FA 24 | 105 | 69 | 0 | 24 | 62 | AD 23 + PN 11 = 34 |

🟡 **Note `Freshmen: 0` in Summer** — no new intake in the summer term. Intakes are Fall and Spring.

## 6.1 ⚠️ The hand-maintained totals don't tie

🟡 In `SPR 24`, the buckets sum exactly: 87 + 16 + 34 = **137** ✅
But in `SUM 24`: 72 + 14 + 30 = 116, against a stated **107** ❌
And in `FA 24`: 69 + 0 + 24 = 93, against a stated **105** ❌

🔴 Either "Embedded PNs" isn't the total (and Spring is a coincidence), or these are **hand-calculation errors**.

🟡 Either way, this is one of the strongest arguments in the whole project for building Easy Cohort: **manually maintained aggregate numbers drift, and these particular numbers feed regulatory submissions.** Every figure in this workbook should be computed, not typed.

---

# 7. Real course codes — finally

The `Progression Notes` mention actual course codes. 🟢

| Code | Where | 🟡 What it tells us |
|---|---|---|
| **NUR 114** | *"2 failed NUR 114. 1 failed NUR 115"* — Semester 3 ADN | 🔥 **These are the two "Semester 3 course" columns** from the tracker — answering Topic 1's open question #3 |
| **NUR 115** | same, plus *"NUR 115 46/46"* | The second semester-3 nursing course. `46/46` = 🟡 all 46 passed |
| **NUR 209** | FA 24 notes: *"NUR 209 = 11"* | 🟡 A later-semester nursing course |
| **BIO 201** | *"5 failed, 1 failed BIO 201, 1 w/d"* | 🔥 A **required academic course** — and note it's listed *separately from* the 5 nursing failures. This confirms the tracker's red-vs-orange distinction in live use |

🟡 So courses have real catalogue codes (`NUR nnn` for nursing, `BIO nnn` etc. for academic). The tracker's generic "Semester 1 course" / "Required academic course 1" headers are placeholders — either from anonymisation, or because the sheet is reused across programmes. 🔴 We still need the full catalogue.

---

# 8. New statuses and events found only here

The `Progression Notes` are free text, but they reveal outcomes **absent from the tracker's 8-colour legend**: 🟢

| Phrase observed | 🟡 What it implies |
|---|---|
| *"1 not returning"* | An exit distinct from withdrew / opted out — 🔴 what is it? |
| *"1 opted out for Fall-eligible to reinstate SP 25"* | 🔥 Opt-out carries an **intended return term**. Our opt-out flow needs an expected-return field. |
| *"1 received Incomplete>Title IX"*, *"1 Title 9 =I"* | Incomplete arising from a **Title IX** matter. 🟡 Sensitive; may need restricted visibility. |
| *"13 failed (1 failed won grade appeal)"* | 🔥 **Grade appeals reverse failures retroactively.** Our audit trail must handle a corrected grade without erasing the original. |
| *"3 received incompletes, but completed requirements within 30 days"* | 🔥 Incompletes have a **resolution deadline** (~30 days) and an outcome. Needs a due date + resolution, not just a flag. |
| *"7 received Incomplete - all 7 completed required course work"* | Same pattern — incompletes are commonly resolved, not terminal. |
| *"4 will join as reinstaters"* / *"2 will join as reinstate"* | 🔥 **Future tense.** Staff record a *planned* reinstatement before it happens. Implies a pending/expected state. |
| *"w/d"* | Their shorthand for withdrew |

🟡 The "will join as reinstate" pattern is worth dwelling on: staff are tracking an **intention** — a student expected to rejoin next term. Today that lives in a text note. In our app it should be a real pending record, so the next term's roster can be planned.

---

# 9. Cross-workbook reconciliation with Topic 1

Terminology differs between the two workbooks — worth settling before we design. 🔴

| Concept | Tracker (Topic 1) | Program Data (Topic 2) | 🟡 Reading |
|---|---|---|---|
| The 5-semester programme | **RN** | **ADN** | Same thing, two names. ADN is the formal one. |
| The bridge route | **Transition** (tab + "Transition Course" column) | **Mobility** ("Mob.") | 🟡 Very likely the same population. 🔴 Confirm. |
| Section naming | `PN a`, `PN b` | **`Martin PN`**, **`Bibb PN`** | 🔥 See below |
| Evening sitting | `RN pm` | `ADN p.m.`, `PN -A p.m.` | Same — a p.m. sitting |
| Cohort identity | Tab name = current semester | **Expected graduation MMYY** | 🟡 Adopt the Topic 2 convention |
| Status | 8 fill colours | Free-text Progression Notes | Two views of the same events |

## 9.1 🔥 `Martin PN` and `Bibb PN` are program SITES

🟢 The `Graduation Rates` tab has columns headed **`Martin PN`** and **`Bibb PN`**.

🟡 These are **campuses / program sites** (Bibb County and Martin are Alabama locations) — which means:

1. **This answers the Alabama BON report's "program sites" requirement.** Like NCLEX, it's already in the client's model.
2. 🟡 The tracker's `PN a` / `PN b` are probably **not** sections a/b but **these two sites** — note `b` ↔ **B**ibb. 🔴 Needs confirming, but if true, our model needs a **Site** dimension, not just a section letter.

🟡 So the full hierarchy looks like:

```
Program (ADN / PN)
  └── Track (Traditional / Mobility · Embedded / Stand-Alone)
        └── Site (Martin / Bibb / …)
              └── Sitting (a.m. / p.m.)
                    └── Cohort (identified by expected graduation MMYY)
                          └── Students (original members + reinstated joiners)
```

That is materially more structure than "cohort belongs to a program", and it's driven by what the *reports* need to slice by.

---

# 10. What this means for our design

## Reports & Dashboard

1. **This entire workbook is a report we generate.** Nothing here should be hand-maintained. That's the headline.
2. **Per cohort, per term: Started / Ended / Progression %** — this is the core report table. Build it exactly in this shape; it's what they already read.
3. **Progression Notes become a computed breakdown**, not free text: *"7 withdrew · 3 failed nursing · 1 failed academic · 4 pending reinstatement"* — each figure clickable through to the students.
4. **Two clearly separated metrics**, never conflated: **semester progression %** and **program completion % (vs original intake)**.
5. **Aggregated and disaggregated views** of completion, per ACEN.
6. **Term rollup** across all cohorts.
7. **Headcount by track** per term (ADN / Mobility / Embedded PN / Stand-Alone PN), plus freshmen intake and graduates.
8. **Don't reuse their mislabelled "Completion Rate for SP 2024"** — call it what it is, and mention the discrepancy to them.

## Data model requirements this imposes

9. **Cohort identity = expected graduation month/year** — stable, no renaming.
10. **A student's original cohort and graduating cohort must both be permanent** — the completion formula requires it.
11. **Reinstated joiners must be flagged as such, forever**, and excluded from the receiving cohort's completion rate.
12. **Site and track are first-class dimensions**, because reports slice by them.
13. **Pending/planned reinstatements** need to exist as records ("4 will join next term").
14. **Opt-out needs an intended return term.**
15. **Incompletes need a resolution deadline and outcome**, not just a flag.
16. **Grade changes (appeals) need an audit trail** that preserves the original.

## Regulatory capture — new screens implied

17. **NCLEX results per graduating cohort**: number tested, number passed, computed pass rate, separately for RN and PN.
18. **A "graduated cohorts with missing licensure data" prompt** — the gap they're currently living with.
19. **Program sites** as configurable data.

---

# 11. Open questions from this workbook

## Formula definitions — must be exact 🔴

1. **Is "Ended" a headcount at term end, or a count of those who progressed?** (i.e. does a student with an unresolved Incomplete count as ended?)
2. **Are reinstated joiners counted in "Started"?** The arithmetic says yes. Confirm.
3. **Whose completion rate does a reinstated student count toward** — their original cohort, or the one they graduate with? (The PN A p.m. block implies original.)
4. **What is "Embedded PNs"** — the total of the other three buckets, or an independent count? *(It ties in SPR 24 but not SUM 24 or FA 24.)*
5. **Are the SUM 24 / FA 24 totals errors**, or a definition I've misread?
6. **Is "Freshmen" new intake only**, excluding reinstated joiners?
7. **Which rate does ACEN want, and which does the Alabama BON want?** They are different numbers.

## Terminology 🔴

8. **RN or ADN** — which term should the app use?
9. **Is "Mobility" the same as the tracker's "Transition"?**
10. **Are `PN a` / `PN b` the Martin and Bibb sites?**
11. **What does "not returning" mean**, as distinct from withdrew and opted out?
12. **Why does one block read "(starting 1224)"** where all others read "(graduates …)"?
13. **One block on FA 24 has no programme name at all** — just "(graduates 0825)". Which cohort is it?

## Process 🔴

14. **Who maintains this workbook, and when** — at term end, or continuously?
15. **Is it rebuilt each year**, or do tabs accumulate forever?
16. **Why are the NCLEX fields empty** — is the data unavailable, or just not entered?
17. **How are grade appeals recorded** once won? Is the original failure kept anywhere?
18. **What's on `Sheet2`?** Not screenshotted.
19. **How far back does this history go?** Relevant to whether we need data migration.

---

# 12. Summary

> **The Program Data Example Excel is a hand-maintained aggregate layer sitting on top of the student tracker: one tab per academic term, and within each term one block per cohort showing Started, Ended, a progression percentage, and a free-text note explaining the difference. Cohorts are identified by their expected graduation month and year — a far more stable convention than the tracker's renamed tabs. The blocks chain across terms exactly: each term's Started equals the previous term's Ended plus reinstated students joining. Two different rates are computed and casually given the same name — a per-term progression rate, and a program completion rate measured strictly against the cohort's original intake, excluding anyone who joined later by reinstatement. The workbook also reveals the fuller program taxonomy (ADN Traditional and Mobility, Embedded and Stand-Alone PN), the program sites (Martin, Bibb), real course codes (NUR 114, NUR 115, NUR 209, BIO 201), and — crucially — empty NCLEX pass-rate fields showing that licensure tracking already belongs to this system's remit.**

**The three biggest takeaways:**

1. **This workbook should not exist.** Every figure in it is derivable from student-level data. It is a report, and we should generate it.
2. **The completion-rate formula is the strongest technical argument for never losing history.** You cannot compute it without knowing, permanently, which cohort each student originally started in — regardless of where they finished.
3. **The scope gap I flagged earlier is closed.** NCLEX pass rates and program sites are already in the client's own model, just unfilled. We build fields for them — and we prompt when they're missing.

**And one uncomfortable finding worth raising with the client:** the hand-computed track totals don't reconcile in two of the three term tabs, and the term rollup fraction is written upside down. These numbers feed accreditation submissions. It's a strong, concrete case for the product — presented carefully.

---

*Next: Topic 3 — ACEN Annual Report Information.*

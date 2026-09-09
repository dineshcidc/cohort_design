# Easy Cohort — Questions still open

> **One question for Betty, and it blocks nothing.**
> Answers, once they come back, go in [`CLIENT-ANSWERS.md`](CLIENT-ANSWERS.md)
> — never here. A question lives in one file at a time.

| | |
|---|---|
| **Open** | **1** — and it did not exist yesterday. It came out of answering Q13 |
| **Blocking** | ❌ **Nothing.** #8 Progression Tracker is clear to design |
| **Last batch** | ✅ **All six answered 2026-09-09** — Q9b, Q13, Q18, Q19, Q20, Q21 |

---

## 🎉 The six-question batch is closed

Sent 2026-09-08, answered 2026-09-09. Every one has **moved** to
[`CLIENT-ANSWERS.md`](CLIENT-ANSWERS.md) — nothing is duplicated here.

| # | Question | Answer | What it did |
|---|---|---|---|
| **Q18** | Where a resolved Incomplete lands | **A** | 🔴 Big. `ended` is no longer immutable — and it exposed a defect in #18 |
| **Q13** | NCLEX figures | **A** | 🔴 Big, and **richer than the question** — the rate is *first-time*, on two report clocks |
| **Q9b** | Landing screen | **A** | 🟢 Cancelled the role-based landing. A deletion, not a build |
| **Q19** | Dosage calculation | **B** | 🟢 Cheap — and it corrected a line on #16 that was quietly wrong |
| **Q20** | Two course withdrawals | **A** | 🟠 New concept: a **course** withdrawal, which we had never modelled |
| **Q21** | Reinstatement bars | **B** | ✅ Already built that way. Confirmed, not changed |

> **Three of the six were answered the way we had guessed**, and saying so is
> the point: *"we guessed and were lucky"* and *"the client confirmed it"* are
> different states, and only one of them lets a future reader stop wondering.

---

# 📤 THE ONE OPEN QUESTION

## Q22 — What is the expected NCLEX first-time pass rate?

**Where it came from.** Q13's answer, verbatim:

> *These reports are reviewed by the program director to track first-time pass
> rates **against the expected level of achievement** for our annual
> accreditation report to ACEN.*

So there **is** a benchmark, and she did not say what it is.

**Why it is not blocking.** The licensure card prints the rate plain — no
colour, no verdict — which is the same rule #10 already applies to progression,
where the college has no published threshold either. Inventing a number and
colouring 86% red or green against it would be inventing an accreditation
judgement. The card is complete and correct without the answer; what the answer
adds is the ability to say *"below expectation"* rather than leaving a director
to know it.

**When to send it.** Not on its own. It is one question and she has just
answered six — batch it with whatever the Progression Tracker discussion turns
up, exactly as the last three came out of reading her course document.

### ✂️ Draft, for when there is a batch to put it in

```text
One small follow-up on the NCLEX figures.

You mentioned tracking first-time pass rates "against the expected level
of achievement" for ACEN. What is that expected level - is it a fixed
percentage ACEN sets, or one your programme sets for itself?

If you tell us the number, Easy Cohort can show at a glance whether a
cohort met it, rather than leaving you to remember the threshold.
```

---

## 🧭 What is NOT on this list, and why

| Item | Where it lives |
|---|---|
| **`original_cohort_id`** in the schema | **PM**, not the client. Q16 needs it |
| **`student_events` table** (12 events) | **PM.** #18 depends on it |
| **`first_name` / `last_name`** as separate columns | **PM.** #17's surname sort |
| **`census_date`** in the schema | **PM.** Pending since Day 3 |
| **Q16 credit-back to the original cohort** | **Ours** — a design decision, not a question. See [`CLIENT-ANSWERS.md`](CLIENT-ANSWERS.md) |
| **`terms.js` Mobility hard-coded to 3** | **Ours.** Q12 already answered it: *"depends on the student"* |

**None of these is a client question.** Mixing schema requests to the PM into a
file addressed to Betty is how a question ends up sent to the wrong person, or
to nobody.

---

## ✅ Course list — read 2026-09-08, and now fully exploited

The Q4 deliverable arrived, was read and cross-checked
([`COURSES.md`](../05-pages-explanation/Courses/COURSES.md)), and produced
Q19, Q20 and Q21 — **all three now answered**.

⛔ **#8 Progression Tracker is not blocked by anything.** The grid is 14
columns, not the 40+ the page list assumed; the nursing/academic split is the
`NUR` prefix; the cell holds a letter grade with **no dosage marker beside it**
(Q19 = B); and it carries a **non-progression row flag** (Q20 = A) that is
reserved and waiting for the grid to exist.

---

*Split out of the former `ENGLISH-QUESTIONS.md` on 2026-09-08. Emptied of its
original six on 2026-09-09, when every one of them was answered.*

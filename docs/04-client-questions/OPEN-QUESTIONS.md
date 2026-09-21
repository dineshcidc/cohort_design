# Easy Cohort — Questions still open

> **Fourteen questions for Betty, and none of them blocks the design.**
> Answers, once they come back, go in [`CLIENT-ANSWERS.md`](CLIENT-ANSWERS.md)
> — never here. A question lives in one file at a time.

| | |
|---|---|
| **Open** | **14** — Q22, plus 🆕 **thirteen ACEN questions** added 2026-09-17 |
| **Blocking** | ❌ **Nothing.** The ACEN screens can be designed without them |
| **Last batch** | ✅ **All six answered 2026-09-09** — Q9b, Q13, Q18, Q19, Q20, Q21 |

🆕 **Q22 is no longer on its own.** It said *"not on its own — batch it with
whatever the next discussion turns up"*, and the ACEN discussion has turned up
thirteen. **That batch is now ready to send.**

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

# 🎓 ACEN QUESTIONS

> **Where these came from.** Reading ACEN's own Annual Report guidance
> (`docs/03-client-docs/ACEN Annual Report Information/`) against what Easy
> Cohort actually holds, 2026-09-17. Everything ACEN states plainly is already
> settled and is **not** on this list — these are only the things the document
> does not answer and we cannot work out for ourselves.
>
> ⚠️ **None of them blocks the design.** They change what the ACEN screens can
> show, not whether we can build them.

📤 **The version to send is
[`ACEN-QUESTIONS-FOR-BETTY.md`](ACEN-QUESTIONS-FOR-BETTY.md)** — the same
questions written for her, in her order, ready to copy and paste. This table
is ours: it keeps the `Q` numbers the rest of the repo refers to, and maps
them onto the numbers she will see.

| # | Sent as | Question |
|---|---|---|
| **Q23** | **1** | When you file the ACEN report, do you log in to their website and type the numbers in, or do you send them a file? |
| **Q35** | **2** | Can you send us **Section 1: General Information** from the ACEN report? We only have the Program Outcomes part. |
| **Q24** | **3** | What is your expected level of achievement (ELA) for the program completion rate? |
| **Q22** | **4** | What is your ELA for the NCLEX first-time pass rate? *(the question already open above)* |
| **Q25** | **5** | What is your ELA for the job placement rate? |
| **Q26** | **6** | Does ACEN ask for an ELA on the licensure pass rate too, or only on completion and job placement? |
| **Q30** | **7** | When a rate comes in below your ELA, what does ACEN ask you next? |
| **Q27** | **8** | Do you contact graduates after they leave to ask whether they found a nursing job? If you do, who does it and how? |
| **Q28** | **9** | For the job placement numbers, which period does ACEN want — the same July to June year as completion? |
| **Q29** | **10** | How do you get the official NCLEX pass rate from the Alabama Board of Nursing — is it on their website, or do you have to ask them for it? |
| **Q31** | **11** | A student in the Embedded PN programme — do you count them under ADN or under PN for ACEN? |
| **Q32** | **12** | Does ACEN want ADN Traditional and ADN Mobility reported separately, or added together as one Associate figure? |
| **Q33** | **13** | Do you keep records for pre-nursing students? ACEN says to leave them out of the enrolment count. |
| **Q34** | **14** | Is 13 October the enrolment census date every year, or does ACEN change it? |

> 🔑 **Q22 is sent as number 4**, not repeated as a new question. It has been
> open since 2026-09-09 saying *"not on its own — batch it with whatever the
> next discussion turns up"*, and this is that batch. When her answer comes
> back it retires under its own number, `Q22`.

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

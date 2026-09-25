# ACEN Annual Report — a few questions

Hi Betty,

We are building the part of Easy Cohort that prepares your ACEN Annual
Report. We have read the ACEN guidance you shared, and most of it we can
work from directly.

There are fourteen things it does not tell us, and only you can answer them.
Most are quick. **None of them holds up our work** — we are designing the
screens now, and your answers will make them accurate rather than make them
possible.

Please answer whichever ones you can, in any order. If you do not know one,
just say so and we will leave it.

---

## Sending the report

**1.** When you file the ACEN Annual Report, do you log in to ACEN's website
and type the numbers in, or do you send them a file?

Answer: I log in and type in the numbers

**2.** Could you send us **Section 1: General Information** from the report?
We have the Program Outcomes part, but not that one.

Answer: I will type that out and send to you after Wednesday

---

## Your expected levels of achievement

You mentioned tracking results *"against the expected level of achievement"*.
We do not have those numbers anywhere, so the app cannot yet tell you whether
a result met your target.

**3.** What is your expected level of achievement for the **program
completion rate**?

Answer: 50 % or greater for all program options


**4.** What is it for the **NCLEX first-time pass rate**?

Answer: 80% or greater for both RN and PN


**5.** What is it for the **job placement rate**?

Answer: 85% or greater of graduates will be employed within one year (For Registered Nurses (RNs) and

For embedded PNs the ELA is 20% or greater, because the majority of those students continue in the ADN program (RN)


**6.** Does ACEN ask for an expected level of achievement on the licensure
pass rate as well, or only on completion and job placement?

Answer: Yes, there is a required ELA for licensure. It is 80% or greater for all first-time test takers.


**7.** When a rate comes in **below** your expected level, what does ACEN ask
you next?

Answer: The nursing program will have to submit a plan for improvement

---     

## Job placement

ACEN asks for three numbers here: how many graduated, how many of them
replied when you contacted them, and how many of those replied that they are
working in nursing. We have the first one. We have nothing for the other two.

**8.** Do you contact graduates after they leave to ask whether they found a
nursing job? If you do, who does it, and how — phone, email, a survey?

Answer: Students complete a pre-employment survey at graduation asking if they have been offered a job. 98% of all students have contingent job offers before they take their respective board exam. The students are also asked to list their personal email addresses on the pre-employment survey so that six months post-graduation the Director of Nursing Programs can contact the graduates via an email survey to verify employment.


**9.** For the job placement numbers, which period does ACEN want — the same
July to June year as the completion rate?

Answer: Yes

---

## NCLEX results

**10.** How do you get the official pass rate from the Alabama Board of
Nursing — is it published on their website, or do you have to ask them for
it?

Answer: An annual report is sent to the Director of Nursing Programs in January. The ABN also publishes annual pass rates for all nursing programs on their website.

---

## Who gets counted

**11.** A student in the **Embedded PN** programme — do you count them under
ADN or under PN when you report to ACEN? ACEN wants each student counted
once, so we need to know which side they belong on.

Answer: We count embedded under PN


**12.** Does ACEN want **ADN Traditional** and **ADN Mobility** reported
separately, or added together as one Associate figure?

Answer: Added together as one Associate Degree figure


**13.** Do you keep records for **pre-nursing students**? ACEN says to leave
them out of the enrolment count, so we want to be sure we are not including
anyone we should not.

Answer: No, we do not count pre-nursing students

**14.** Is **13 October** the enrolment census date every year, or does ACEN
change it?

Answer : No, it is every October for ACEN

---

Thank you — these will make the ACEN screens accurate from the first day you
use them.

---

# 2026-09-22 — five more, after your answers

Hi Betty,

Thank you for these — they answered almost everything, and we have already
started changing the screens to match. Five things came out of your replies
that we would like to get right before we build them in.

As before, **none of these holds us up.** Answer whichever you can.

---

**15.** You said the census is **every October**. Which day in October should
the report use — the 1st, the 13th, the 31st, or whichever day ACEN's email
asks for that year?

*Why we ask:* the screen prints the date beside the enrolment number, and we
do not want to print a day you have never used.

Answer: This year, the report will launch October 12, 2026. We have two weeks to complete the report. The report must be completed and submitted by 11:59 EST on October 23, 2026.


**16.** Your job placement target is **85%**. Is that 85% of **everyone who
graduated**, or 85% of **the graduates who replied to your survey**?

*Why we ask:* ACEN works the rate out from the graduates who replied. If your
85% means all graduates, the two are different numbers and the app would tell
you that you missed a target you actually met.

Answer: 85% of the graduates who replied


**17.** Should Easy Cohort store each student's **personal email address**,
the one they give on the pre-employment survey?

*Why we ask:* you said the Director emails them six months after graduation.
If the app holds those addresses, it can give you the list when the time
comes. If you would rather keep them in your own file, we will leave them out.

Answer:Yes, let’s store the student’s personal email addresse


**18.** Section 1: General Information — you said you would type it out and
send it after Wednesday. Whenever it is ready, we will add it to the report.
No rush.

Answer:


**19.** You send the report to ACEN in **November**, and a student who
graduates in **June** would not get the six-month survey until **December** —
after the report has already gone.

When you fill in the job placement numbers, do you include **everyone who
graduated that year**, or only **the graduates you have already surveyed** by
the time you file?

*Why we ask:* the app can show you either, but it has to know which. If it
counts everyone and you only surveyed some of them, the rate it works out will
be lower than the one you actually report.

Answer: The reporting timeframe will cover July 1, 2025 – June 30, 2026. Therefore, I will report data for the Summer 2025, Fall 2025, and Spring 2026 semesters.

---

Thank you again — these five are the last of it.

---

## ✅ 2026-09-25 — what the four answers changed *(internal, not for Betty)*

| Q | Answer | Change |
|---|---|---|
| **15** | Form open **Oct 12**, due **Oct 23, 2026, 11:59 pm ET** | 🔴 Our "November" was wrong. `config/acen.js` → `ACEN_SUBMISSION_WINDOWS` (one entry a year). Deadline shown on the list card + sheet panel. Demo 2025 sent date **Nov 14 → Oct 20**. No census **day** given, so enrolment still says "October 2026" |
| **16** | 85% **of the graduates who replied** | ✅ Already built that way. Comment only |
| **17** | **Yes**, store personal email | ✅ Built. `personalEmail` on the student, **asked at Add student** (optional, shape-checked), corrected in Edit if it changes. Profile Overview **Student** card row. 🔴 **Survey list is on the graduated cohort's Overview** (`cohorts/survey.js`): due date = graduation + 6 months, count with / without email, **Copy emails** (`; `-separated, nothing sent from the app), list with an **Add** link per missing one. **Not in ACEN** — first build put it in card 4; moved because the email goes out in February and ACEN is October. Demo: every cohort student, ~1 in 12 blank |
| **18** | Sent the Section 1 item list (`docs/06-Dinesh-Explantion/Reports/acengenerelinfo.md`), 3 answered: SACSCOC · Alabama Board of Nursing · additional location = Practical | ✅ Built. New **S1 General information** row on each year card → `#/reports/acen/:year/general`: 4 cards (Institution 1–9 · CEO & nurse administrator 10, 15–16 · Locations 11–14 · Faculty 17), each **Confirm**ed (editing removes the tick). Starts from Betty's 3 answers (`config/acen.js` → `ACEN_GENERAL_DEFAULTS`) + Setup → Sites. Sheet + archive get a **General information** tab first. Option lists for items 2, 3, 4, 6 and location status are **our assumption** (`assumed: true` in `acenGeneral.js`). 2025 demo is isolated — 2026 does not carry it |
| **19** | Report covers **Summer 2025 · Fall 2025 · Spring 2026** | Card 4 hint names the three semesters. 🟡 Gap not asked again (Spring grads are not six months out by Oct 23): the hint gives the cutoff date (**April 23**) and tells her to count the replies she has |

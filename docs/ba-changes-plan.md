# BA review — changes plan

**Moolam:** [`bachnages.md`](bachnages.md) — Jessica Mobley (BA), 2026-09-29, 22:03 → 22:33
**Screens:** Course catalog · Cohorts · Students · Add student
**Analysis:** 2026-09-29 raathiri · **Velai aarambam: 2026-09-30**

---

## 🔑 Mudhalla — BA endha build-a paathaanga

BA paatha build **namma prototype design-la irundhu kattinadhu**, aana **pazhaya version + vera data**:

| BA paathadhu | Namma prototype-la |
|---|---|
| "10 of 10 academic, 17 in the catalogue" | "8 of 8 academic, 15 in the catalogue" — **adhe sentence** |
| 173 active · 26 in exception · 39 graduated | 198 · 12 · 79 |
| "Programme" | Already **Program** (09-28) |
| "Traditional ADN 78/102 · Aggregate ADN" | Code-la **illa** |
| Graduated cohort "0 graduated of 0" | 14 graduated of 16 |

👉 **Wording point ellaam namma design-kkum apply aagum.** Data bug mattum dev build-oda.

**Motham 24 point:** 🔴 4 dev bug · 🟢 16 maathanum · 🟡 4 Dinesh mudivu

---

## 🔴 A. Dev build bug — dev team-ku anuppanum *(namma prototype-la illa)*

| # | Point | Note |
|---|---|---|
| 1 | Cohorts header graduation summary **duplicate** — "1 graduate in May · 2 graduate in December · 1 graduate in May · 1 graduate in December" | Namma design: orey vari, month vaariyaa merge. Fix #10 wording-um serthu |
| 2 | "Traditional ADN 78/102 · Mobility ADN 43/55 · Aggregate ADN 121/157" | Namma design-la indha line illa. Dev team serthadhu, label illaama. Vendaam-na eduthudunga; venum-na "78 of 102 students", "Total ADN" |
| 3 | 🔴 Graduated cohort **"0 graduated of 0"** | Periya data bug — verify |
| 4 | "Programme", "Filter cohorts by programme", "All programmes" | Namma prototype-la already Program. Dev build pazhaya copy |

---

## 🟢 B. Valid — namma design-la maathanum

### Course catalog

| # | Maatram | Enga *(file)* |
|---|---|---|
| 5 | **US English:** Course catalogue → **Course catalog**. Kooda "catalogue" matha edam, **Enrolment → Enrollment** (ACEN card + Enrollment report) | `config/navigation.js` · `components/shell/Sidebar.jsx` · `setup/CourseCataloguePage.jsx` · `CoursesTable.jsx` · `CourseFormDialog.jsx` · `CourseIdentity.jsx` · `ProgramDetailPage.jsx` · `ProgramsListPage.jsx` · `SemesterEditPage.jsx` · `CurriculumImpact.jsx` · `curriculumEdit.js` · `reports/acen/AcenListPage.jsx` · `reports/reportsIndex.js` · dev guide |
| 6 | Description → *"All courses offered by the college. Courses must be added here before they can be assigned to a semester."* | `CourseCataloguePage.jsx` |
| 7 | Count → *"8 academic courses · 15 total courses"* (search pannum podhu mattum "3 of 8") | `CourseCataloguePage.jsx` |
| 8 | **Used in** chip hover tooltip — "ADN · Semester 1", "Mobility/Transition · prerequisite", "… · bridge" | `CoursesTable.jsx` (`UsedIn`) |
| 9 | Column **Weekly → Total** (mela "Contact hours per week" already irukku) | `CoursesTable.jsx` · `SemesterTable.jsx` · `CourseFormDialog.jsx` · `ProgramDetailPage.jsx` |

### Cohorts

| # | Maatram | Enga |
|---|---|---|
| 10 | "2 graduate in December · 6 advance in January" → **"2 cohorts graduate in December · 6 advance in January"** | `cohorts/CohortsHeader.jsx` (`horizon()`) |
| 11 | 🔴 **"which is the client's own rule"** eduthudu → *"Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded."* (optional: ⓘ icon) | `cohorts/CohortsTable.jsx` (MEASURE note) · `tabs/OverviewTab.jsx` (completion card) · `tabs/RosterTab.jsx` |
| 11b | Same category — Betty screen-la varra internal text: ACEN Section 1 *"Betty's answer: …"*, *"Some choices here are our reading of ACEN's list… tell us"* | `reports/acen/AcenGeneralPage.jsx` · `acenGeneral.js` |

### Students

| # | Maatram | Enga |
|---|---|---|
| 12 | "In exception" → **"With exceptions"** — **app muzhusum orey vaarthai** (Students tab + header, Dashboard card, cohort box "In exception") | `students/demoData.js` (STUDENT_LENSES) · `StudentsListPage.jsx` · `dashboard/demoData.js` (STATS) · `cohorts/CohortDetailHeader.jsx` · dev guide |
| 13 | Header summary "198 active · 12 in exception · 79 graduated" — **eduthudu** (tabs-la count irukku) | `StudentsListPage.jsx` (`StudentsHeader`) |

### Add student

| # | Maatram | Enga |
|---|---|---|
| 14 | Given name / Surname → **First name / Last name** (preview, hint, error ellaam) | `students/StudentFormPage.jsx` |
| 15 | Right panel "This student will be · New student" → **"Student status · Not yet assigned to a cohort"** + *"This student will remain unassigned until they are added to a cohort."* | `StudentFormPage.jsx` |
| 16 | Student number → *"Must be 6 digits and unique to each student."* | `StudentFormPage.jsx` |
| 17 | Contact → *"Optional. Used for post-graduation communication, including the six-month employment survey."* · hint *"Enter the student's personal email address rather than their college email."* | `StudentFormPage.jsx` |
| 18 | Placement note → *"Cohort assignment is optional. Students can be assigned to a cohort later."* | `StudentFormPage.jsx` |
| 19 | Cohort dropdown "Not placed yet · admitted, awaiting a cohort" → **"Not yet assigned to a cohort"** | `StudentFormPage.jsx` |
| 20 | Bottom → *"Last name and student number are required."* | `StudentFormPage.jsx` |

---

## 🟡 C. Dinesh mudivu venum

| # | Point | En suggestion | Mudivu |
|---|---|---|---|
| 21 | "New course" → "Add course" | Semester edit page-la **"+ Add course"** already vera artham (catalog-la irundhu semester-ku). **"Create course"** better. App-la ippo Create cohort / Add student / New program / New site / Add person kalandhu irukku → rule: **pudhusaa create = "Create …"**, **ulla podradhu = "Add …"** | ⬜ |
| 22 | "Not studying" → Not enrolled / Inactive | Idhula awaiting placement + poanavanga rendum. **"Inactive"** better. Add student right panel-lum adhe | ⬜ |
| 23 | Withdrew → Withdrawn | Betty Excel vaarthai "WITHDREW" (Q6). Maathalaam, **Betty confirm** | ⬜ |
| 24 | First name optional-aa? | **Required** pannalaam — US student record-la first name illaama irukkaadhu | ⬜ |

---

## ✅ Naalai (09-30) order

```
1  C-la 21–24 Dinesh mudivu
2  B 5–20 + C — orey thadavaiyaa code-la
3  Build + screenshot check (Catalog, Cohorts, Students, Add student)
4  Final-Explanation + Developer guide-la adhe vaarthai update
   (Course catalog, With exceptions, Inactive, First/Last name…)
5  A 1–4 → dev team-ku thani message
```

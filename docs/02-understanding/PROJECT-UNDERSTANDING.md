# Easy Cohort — Project Understanding (UI/UX)

> Prepared from the 3 research MD files in `/Project-Research` (CPM discussions, Client Kickoff Meeting, client Word/Excel documents).
> Author role: **UI/UX Designer**. Build target: **React + Tailwind**, designed to feel like a **real, production app**.

---

## 🎯 What Easy Cohort Is — In One Line

**An admin-only web application that replaces the client's Excel-based system for tracking nursing students' complete academic journey — from the day they join until they graduate or exit — while never losing their history.**

It is **NOT** an LMS (no classes, homework, assignments, course content). It is **NOT** student-facing. It is a purely **internal administrative tracking + reporting system**.

---

## 🏥 The Domain (Nursing College)

- The client runs **Community College Nursing Programs**.
- Two program types mentioned:
  - **Associate Degree Nursing (RN)** → **5 semesters**
  - **Practical Nursing (PN)** → **3 semesters**
- Each semester has **required courses** (e.g., Nursing Fundamentals, Anatomy, Physiology, Pharmacology…).

---

## 🧩 The Core Concept — "Cohort"

A **Cohort** = a group of students who start the same program in the same period (e.g., "Cohort A – 2026 January Batch").

**The critical problem:** Students in the same cohort **do NOT finish at the same pace**. A student can:
- Progress normally → Graduate ✅
- Fail a semester → Repeat ❌
- Withdraw / Opt out 🚪
- Leave and later **re-enter** into a *different* cohort 🔄
- Transfer between cohorts

👉 The **single most important requirement**: when a student moves cohorts or changes status, **the old history must NEVER be deleted**. The full timeline must be preserved permanently. This is the **heart ❤️ of the project**.

---

## 🔴 The Real Business Problem

Everything today lives in **multiple Excel spreadsheets with multiple tabs** — students, cohorts, semesters, grades, failures, re-entries, completion dates. Manually tracking all this movement and history is error-prone and hard to scale. Easy Cohort centralizes it into **one system: Data Entry + Dashboard + Reports**.

---

## 👥 Who Uses It (≈ 4 internal users only)

1. **Director of Nursing Programs** – full oversight
2. **Associate Dean** – program admin & progression monitoring
3. **Administrative Staff / Secretaries (2)** – daily data management

❌ Students do NOT log in. ❌ No student self-service. ❌ No student notifications (not needed now, since students don't use it).

---

## 📌 Student Statuses (to be finalized from the real spreadsheet)

Active · Incomplete · Unsuccessful · Withdrawn · Opted Out (Temporary / Permanent) · Reinstated · Re-entered · Graduated

These map to **color-coded visual indicators** (the client already uses color coding in Excel), e.g.:
🟢 On Track · 🟡 Delayed · 🔴 Failed/Academic Issue · 🔵 Re-entered · ⚪ Inactive

> ⚠️ Exact status names + business rules must be **confirmed from the client's actual spreadsheet.**

---

## 🔑 The Most Important Screen — Semesterly Progression Tracker

This is the **#1 priority** and the true replacement for their Excel file. It must feel **familiar to spreadsheet users**:
- **Spreadsheet-style table**: students as **rows**, semesters/courses as **columns**
- **Inline editing** (edit directly in the cell — dropdowns for status, no separate page)
- Visual **status colors**
- Filters by Program / Cohort / Semester
- Handles failure, withdrawal, re-entry, transfer — **while preserving history**

> This screen should be designed **only after seeing the client's real spreadsheet structure.**

---

## 🗂️ Core Modules / Pages

| # | Module | Purpose |
|---|--------|---------|
| 1 | **Dashboard** | Totals, active/delayed/re-entered counts, completion %, graduation %, retention %, cohort summary, recent status changes |
| 2 | **Students** (List + Profile) | Manage records + full academic/cohort/status history & timeline |
| 3 | **Cohorts** (List + Detail) | Create/manage cohorts, see per-cohort progress & summaries |
| 4 | **Programs / Curriculum** | Configure programs, semesters, required courses |
| 5 | **Progression Tracker** 🔥 | The spreadsheet-replacement core workflow |
| 6 | **Status Update / Transfer / Re-entry** | Record grade/status changes, transfers, reinstatement, graduation — with effective date + reason |
| 7 | **Student History / Timeline** | Preserved full journey |
| 8 | **Reports & Analytics** | Completion, graduation, retention, with date/program/cohort filters + export |
| 9 | **Regulatory Reports** | **ACEN** + **Alabama Board of Nursing** annual reports (export to PDF/Excel) |
| 10 | **Users & Access** + **Settings** | Manage the ~4 internal users, app config |

Plus a **Login** page (secure access, forgot password).

---

## 📊 Reporting (a major driver)

Two regulatory outputs matter a lot:
- **ACEN Annual Report** – completion rates, enrollment, licensure/pass rates, job placement, Expected Levels of Achievement (ELA)
- **Alabama Board of Nursing Annual Report** – enrollment, curriculum, faculty/FTE, program sites, graduation rates, job placement

Reports need **flexible date ranges** (e.g., Oct 1 → July). Exact fields/formats are **not final yet** — pending client's report samples.

---

## 🧭 Suggested Navigation

`Dashboard · Students · Cohorts · Programs · Progression Tracker · Reports · Users · Settings`

---

## 🎨 Design Principles (very important for us as designers)

The product must feel: **Simple · Administrative · Data-focused · Easy to scan · Familiar to Excel users · Fast for repetitive daily work · Clear about student status · Safe when editing critical progression data.**

Since they're leaving Excel, **don't make common tasks more complex than the spreadsheet was.**

---

## 🔮 Business Context

- **Client contact:** Betty
- **Timeline:** ~5 weeks (ROM estimate — may extend)
- **Team:** Senior Software Engineer-led, small scale (no full-time architect/PM/DevOps)
- **Scope:** Small **MVP / Pilot** first
- **Future:** Cloud-hosted (AWS/Google), **white-label** capable → could become a **SaaS product** sold to other community colleges / private schools

---

## 🧬 Core Data Relationship

```
PROGRAM → SEMESTERS → COHORT → STUDENTS → COURSES/REQUIREMENTS → PROGRESS STATUS → REPORTS
```

Student lifecycle:

```
Student → Original Cohort → Semester Progress → Pass/Fail/Delay
        → Re-entry (if applicable) → New Cohort → Completion/Graduation
```

**This history must never be lost.**

---

## ❓ Open Items Still To Confirm

Exact student fields · program types · semester/course structure · status rules · grade formats · transfer/re-entry rules · completion & graduation formulas · ACEN & ABN report formats · required exports · user roles/permissions · whether audit logs are needed.

---

## ✅ Final Summary

> **Easy Cohort = Excel replacement + Student Journey Tracking + Cohort Management + Progression + Regulatory Reporting** — an admin-only nursing student management system whose *soul* is accurately tracking a student's full lifecycle (progress → delay → fail → re-enter → transfer → graduate) **without ever losing history**, with a **spreadsheet-familiar Progression Tracker** as the hero screen and **ACEN/Board of Nursing reports** as key outputs.

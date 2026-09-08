# Easy Cohort — Documentation

All project documentation lives here, in the order we work through it.

| Folder | What's inside | Status |
|---|---|---|
| [`01-understanding/`](01-understanding/) | Our consolidated understanding of the project | ✅ **v2** — updated from all 4 client materials |
| [`02-planning/`](02-planning/) | The complete A–Z UI/UX plan: pages, features, flows, coverage | ✅ **Agreed** — checklist closed 2026-09-03 |
| [`03-client-docs/`](03-client-docs/) | **The client's actual material** — one folder per topic, each with our `UNDERSTANDING.md` | ✅ All 4 topics reviewed |
| *(status)* | Daily working status lives in [`../status.md`](../status.md) — one file, at the project root | 🔄 Ongoing |
| [`04-client-questions/`](04-client-questions/) | What we asked the client, and what they answered | ✅ **16 answered** · 🔄 **6 open**, sent 2026-09-08 |
| [`05-pages-explanation/`](05-pages-explanation/) | 📖 **One reference file per designed screen** — every section, why it's there, where its data comes from, and the schema dependencies behind it. Written in Tanglish. | 🔄 Dashboard · Cohorts · Students · Courses done |

> 🔢 **Renumbered 2026-09-08.** These folders were `02 · 03 · 04 · 06 · 07` — two holes, left behind by folders that were created and then dropped. They are now `01`–`05` with nothing missing. Every reference across the docs and the source was rewritten in the same pass, so no link points at an old number.
>
> 🗑️ **A research folder was removed on 2026-09-03** — it sat at `01-` under the old numbering, which is why understanding now holds that slot. It held three Tanglish explainer notes written for Dinesh's own orientation, not client-authored material. Everything in them is superseded by `COMPLETE-PROJECT-UNDERSTANDING.md` **v2**, which exists precisely because **v1**, written from those notes alone, got several things wrong (see its section 16). The genuine primary source — the client's own workbook screenshots and the two regulators' text — lives in [`03-client-docs/`](03-client-docs/) and is untouched. Client contact **Betty** is recorded in [`01-understanding/PROJECT-UNDERSTANDING.md`](01-understanding/PROJECT-UNDERSTANDING.md).

---

## 01 — Understanding

| File | Contents |
|---|---|
| [`COMPLETE-PROJECT-UNDERSTANDING.md`](01-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | ⭐ **Start here — v2.** The full A–Z understanding, rewritten after reviewing all four client materials: the 1plus1 program model, the client's real 8 status colours, the lifecycle through licensure and employment, 14 modules, 21 flows, both regulators compared, what changed from v1, and 32 open questions. |
| [`PROJECT-UNDERSTANDING.md`](01-understanding/PROJECT-UNDERSTANDING.md) | The earlier, shorter Day-1 summary. Superseded by the file above but kept for reference. |

Both are **drafts to be validated**, not settled documents. The complete version ends with a review checklist for Dinesh.

## 02 — Planning

| File | Contents |
|---|---|
| [`01-page-list/COMPLETE-PAGE-LIST.md`](02-planning/01-page-list/COMPLETE-PAGE-LIST.md) | ⭐ **Step 2 deliverable — agreed.** Every screen in the web app, organised into **17 flows** from authentication onward — **~115 screens and states**, each with its purpose and a confidence rating. Plus the menu structure, deliberate exclusions, the design order, and **section 22: the closed review checklist**. |
| [`PHASE-1-UNDERSTANDING-TA.md`](02-planning/PHASE-1-UNDERSTANDING-TA.md) | 🇮🇳 **Phase 1 முழு புரிதல் (தமிழ்).** The whole of Phase 1 in one place — purpose, deliverable, the nine flows, how they connect, and the design order. |
| [`01-page-list/QUICK-SCREEN-LIST.md`](02-planning/01-page-list/QUICK-SCREEN-LIST.md) | 📄 **The simple view.** The sidebar diagram with its ordering rationale, then all screens first to last (**59 in Phase 1**; nine struck through as deferred), each with a short list of what goes inside. Start here for a quick read; use the complete list for detail. |

### Design system — ✅ built

| File | Contents |
|---|---|
| [`02-design-system/DESIGN-SYSTEM.md`](02-planning/02-design-system/DESIGN-SYSTEM.md) | ⭐ **Stage 0 deliverable.** Why the palette is what it is, the eight status colours redrawn, the type scale, focus and print rules, and every decision recorded. |
| [`../src/index.css`](../src/index.css) | **The implementation** — the single source of truth. Every token, base rule, focus behaviour and print rule. Compiling. |

Primary is **Azure Blue `#2A58B2`** on a **cool near-white ground `#F6F7F9`**, set in **DM Sans** with **DM Mono** for data. The client asked us to propose the branding, so this is ours to present. *(Changed 2026-09-04 at the client's request, replacing deep teal `#0F6C68` on warm sand — colour only, no UI change. The neutral ramp went cool in the same pass and was renamed `sand-*` → `slate-*`.)*

## 03 — Client Docs

The client's real material. One folder per topic, each holding what they shared plus our written understanding of it.

| # | Topic | Material | Understanding |
|---|---|---|---|
| 1 | Semesterly Progression Tracking Excel | 11 (all tabs) | ✅ [`UNDERSTANDING.md`](03-client-docs/Semesterly%20Progression%20Tracking%20Excel/UNDERSTANDING.md) |
| 2 | Program Data Example Excel | 4 (SPR/SUM/FA 24 + Graduation Rates) | ✅ [`UNDERSTANDING.md`](03-client-docs/Program%20Data%20Example%20Excel/UNDERSTANDING.md) |
| 3 | ACEN Annual Report Information | Text (`acen.md`) | ✅ [`UNDERSTANDING.md`](03-client-docs/ACEN%20Annual%20Report%20Information/UNDERSTANDING.md) |
| 4 | Alabama Board of Nursing Annual Report | Text (`abn.md`) | ✅ [`UNDERSTANDING.md`](03-client-docs/Alabama%20Board%20of%20Nursing/UNDERSTANDING.md) |

### Still outstanding from the client

| Material | Needed for |
|---|---|
| **Blank ABN report form** | Would settle most ABN dropdown and checklist questions |
| **ACEN "Section 1: General Information"** | Referenced in their guidance but not supplied |
| **Client video** | Current process, pain points, expectations |
| **Real course catalogue** | Course names, credits, theory/lab contact hours |
| 🎨 **Brand details — primary colour, font, logo** | Three token values. Does **not** block the design system — answered — the client asked us to propose the branding |

All of the above are covered by the questions in [`04-client-questions/CLIENT-ANSWERS.md`](04-client-questions/CLIENT-ANSWERS.md).

## Status

Working status is **not** in this folder. It lives in a single file at the project root: [`status.md`](../status.md) — one entry per working day, newest at the top, updated once at the close of each day.

> 🗑️ **`05-status/` was removed on 2026-09-03.** It held two per-day files that duplicated what `status.md` already said. Keeping both meant two places to look and one of them silently going stale — the Day 1 file still listed a sidebar and a design order that the Day 2 course correction had already reversed. One file, one truth.

## 04 — Client Questions

| File | Contents |
|---|---|
| [`CLIENT-ANSWERS.md`](04-client-questions/CLIENT-ANSWERS.md) · [`OPEN-QUESTIONS.md`](04-client-questions/OPEN-QUESTIONS.md) | **Answers** (16, verbatim) and **what is still open** (4). Split 2026-09-08 — a question lives in exactly one of them. Was: **13 plain questions**, one after another, ready to send to the client as-is. |

**Q13 was added on 2026-09-04** — the NCLEX licensure counts their *Program Data Excel* leaves blank under every graduating cohort. It had been an open internal decision; Dinesh's call was that it is the client's data question, not ours to guess. The Dashboard's queue row for it is built and gated behind `PENDING_Q13_LICENSURE` until they answer.

## 05 — Pages Explanation

| File | Contents |
|---|---|
| [`README.md`](05-pages-explanation/README.md) | The index — one file per designed screen, and what each one must contain. |
| [`Dashboard/DASHBOARD.md`](05-pages-explanation/Dashboard/DASHBOARD.md) | 🎛️ **Screen #7 — full reference.** Every section with its purpose, data, source module and admin action; the design decisions and the rejected alternatives; what we deliberately left out; and **8 open PM/schema dependencies** at the bottom. |

Written **after** a screen is designed, not before — `02-planning/` holds the plan, this holds what was actually built and why. Every file ends with an **Open Questions / PM & Schema Dependencies** section, because a correct design and a schema that can feed it are two different things.

Two of the original 14 were dropped on 2026-09-03 because the client had already answered them via CPM: the app uses **RN** (not ADN), and **Transition** is her word (not Mobility). Her reinstatement answer — that a returning student may **test through the prior semesters**, and otherwise restarts the programme — was new to us and added a question.

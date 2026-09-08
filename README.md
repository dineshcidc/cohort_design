# Easy Cohort

Nursing student cohort management web app — an admin-only replacement for a nursing college's Excel-based system for tracking students from admission through every semester, failure, re-entry and transfer, all the way to graduation, **without ever losing history**.

**Current stage:** 🎨 **Step 3 — design, in progress.** Design system built; **Authentication (#1–3) and the App Shell (#6) signed off**. Rescoped to **Phase 1 = 59 screens** on 2026-09-03 — nine deferred so a six-week phase can finish one complete end-to-end flow. See the roadmap's *Phase 1 scope* section.

## 👋 Start here each morning

**[`DESIGN-ROADMAP.md`](DESIGN-ROADMAP.md)** — 🗺️ **the design progress map.** Every screen in the order we design them. Find the next ⬜, design it, mark it ✅.

**[`status.md`](status.md)** — where we stopped, what's next, decisions made, what's blocked. Updated once at the close of each working day.

**[`docs/03-planning/PHASE-1-UNDERSTANDING-TA.md`](docs/03-planning/PHASE-1-UNDERSTANDING-TA.md)** — 🇮🇳 **Phase 1 முழு புரிதல் (தமிழ்).** What Phase 1 is, why we are building it, all nine flows and how they connect, and the exact design order. Read this if the flow ever feels unclear.

## Documentation

Everything else lives in [`docs/`](docs/) — start with [`docs/README.md`](docs/README.md).

| | |
|---|---|
| [`docs/02-understanding/`](docs/02-understanding/) | Consolidated project understanding |
| [`docs/03-planning/`](docs/03-planning/) | The A–Z UI/UX plan — **agreed** |
| [`docs/04-client-docs/`](docs/04-client-docs/) | The client's real material — 4 topics, each with our understanding of it |
| [`docs/06-client-questions/`](docs/06-client-questions/CLIENT-ANSWERS.md) | **Client answers** (16, verbatim) · [**still open**](docs/06-client-questions/OPEN-QUESTIONS.md) (4) |
| [`docs/07-pages-explanation/`](docs/07-pages-explanation/) | 📖 **One reference file per designed screen** — every section, why it's there, where its data comes from, and the PM/schema dependencies behind it |

## App

React + Tailwind prototype. Design system, Authentication and the App Shell are built; hash routing covers every section, with content sheets deliberately empty until each screen is designed.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

**Note:** `src/index.css` **is** the design system — the single source of truth for every colour, size and token. Nothing in a component may invent a value that is not in it. Spec and rationale: [`DESIGN-SYSTEM.md`](docs/03-planning/02-design-system/DESIGN-SYSTEM.md).

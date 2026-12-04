import { useEffect, useState } from "react";
import LoginPage from "./screens/auth/LoginPage";
import ForgotPasswordPage from "./screens/auth/ForgotPasswordPage";
import ResetPasswordPage from "./screens/auth/ResetPasswordPage";
import AppShell from "./components/shell/AppShell";
import DashboardPage from "./screens/dashboard/DashboardPage";
import TrackerPage from "./screens/tracker/TrackerPage";
import CohortsListPage from "./screens/cohorts/CohortsListPage";
import CohortDetailPage from "./screens/cohorts/CohortDetailPage";
import CohortFormPage from "./screens/cohorts/CohortFormPage";
import AddStudentsPage from "./screens/cohorts/AddStudentsPage";
import AdvanceCohortPage from "./screens/cohorts/AdvanceCohortPage";
import GraduateCohortPage from "./screens/cohorts/GraduateCohortPage";
import StudentsListPage from "./screens/students/StudentsListPage";
import StudentProfilePage from "./screens/students/StudentProfilePage";
import StudentFormPage from "./screens/students/StudentFormPage";
import StatusChangePage from "./screens/students/StatusChangePage";
import ProgramsListPage from "./screens/setup/ProgramsListPage";
import ProgramDetailPage from "./screens/setup/ProgramDetailPage";
import SemesterEditPage from "./screens/setup/SemesterEditPage";
import SitesListPage from "./screens/setup/SitesListPage";
import UsersListPage from "./screens/setup/UsersListPage";
import CourseCataloguePage from "./screens/setup/CourseCataloguePage";
import MyProfilePage from "./screens/admin/MyProfilePage";
import ReportsHomePage from "./screens/reports/ReportsHomePage";
import TermProgressionPage from "./screens/reports/TermProgressionPage";
import CohortOutcomesPage from "./screens/reports/CohortOutcomesPage";
import AttritionPage from "./screens/reports/AttritionPage";
import EnrolmentPage from "./screens/reports/EnrolmentPage";
import ReportResultPage from "./screens/reports/ReportResultPage";
import AcenListPage from "./screens/reports/acen/AcenListPage";
import AcenGeneralPage from "./screens/reports/acen/AcenGeneralPage";
import AcenWorksheetPage from "./screens/reports/acen/AcenWorksheetPage";
import AcenSheetPage from "./screens/reports/acen/AcenSheetPage";
import AcenArchivePage from "./screens/reports/acen/AcenArchivePage";
import AbnListPage from "./screens/reports/abn/AbnListPage";
import AbnWorksheetPage from "./screens/reports/abn/AbnWorksheetPage";
import AbnSheetPage from "./screens/reports/abn/AbnSheetPage";
import DevGuidePage from "./screens/dev/DevGuidePage";
import QaReviewPage from "./screens/qa/QaReviewPage";
import SurveyTimelinePage from "./screens/guides/SurveyTimelinePage";
import { matchRoute } from "./router";
import { NAV, activeChildId, activeNavId, navItem } from "./config/navigation";
/* ⚠️ DEMO DATA, SEEDED ONCE AT START — 2026-09-25. The ACEN 2025 archive
   used to exist only after somebody had opened Reports → ACEN, because the
   list page was the one caller. A link shared straight to
   `#/reports/acen/archive/2025`, or a refresh on it, said "Nothing has been
   sent". Seeding here, before the first render, makes every ACEN address
   work on its own. Delete with `acenSeed.js`. */
import { seedAcen } from "./screens/reports/acen/acenSeed";

seedAcen();

/* ============================================================================
   ROUTING — a table, matched by specificity

   Hash routing, no dependency. Hash rather than the history API because this
   is served by `vite preview` and opened from the filesystem often enough that
   a path-based route would 404 on refresh.

   ── WHAT CHANGED, 2026-09-08 ────────────────────────────────────────────
   This used to be a chain of `if` blocks with a regex in each, and a comment
   in capitals warning that their ORDER was load-bearing: `/cohorts/new` had to
   be tested before `/cohorts/:id`, or the app would read "new" as a cohort id
   and show "that cohort could not be found" — a routing bug wearing a data
   bug's clothes.

   #16 Student Profile would have been the sixth such block. The old note said
   that was "the point at which this stops being cheaper than a dependency",
   but the cost was never the matching, it was the ordering — so the fix is a
   route TABLE sorted by specificity (see `router.js`), not react-router. The
   ordering rule is now enforced by code instead of remembered by a reader, and
   this file gained no dependency to make that true.

   Two other things fell out of it. Every route names its own shell section, so
   `<AppShell activeId="cohorts">` is written once rather than five times. And
   the nav sections stopped being a special case: they are rows in the same
   table as everything else.
   ========================================================================= */

/* ── THE SHELL-LESS SCREENS ───────────────────────────────────────────────
   Auth has no rail and no header, so these three sit outside the table: they
   are not "a page inside the app" but the thing you pass through to reach it.
   `/` is deliberately absent — an unrecognised hash falls through to Login,
   which is what an unauthenticated app should do with an address it does not
   know. */
const AUTH_ROUTES = {
  "/forgot-password": () => <ForgotPasswordPage />,
  /* Keyed on the token so arriving with a different link resets the form
     rather than keeping half-typed input from the previous one. */
  "/reset-password": (query) => (
    <ResetPasswordPage
      key={query.get("token") ?? "none"}
      token={query.get("token")}
    />
  ),
};

/* ── EVERY SCREEN INSIDE THE SHELL ────────────────────────────────────────
   `shell` is the nav section to light up. `render` receives the matched path
   parameters.

   Order here is for READING, not for matching — `router.js` sorts by literal
   segment count before it tries anything, so `/cohorts/new` beats
   `/cohorts/:id` however this list is arranged. Group by module and leave it
   grouped. */
   
const ROUTES = [
  { path: "/dashboard", shell: "dashboard", render: () => <DashboardPage /> },
  /* #8. The Dashboard's queue has linked here since 2026-09-04 — two of its
     rows are Tracker work — so this path existed as an empty section before
     the screen did. */
  {
    path: "/tracker",
    shell: "tracker",
    /* The second argument is the shell's state, not a route param. Only the
       Tracker reads it; every other `render` ignores it. */
    render: (params, view) => (
      <TrackerPage full={view?.full} cohortParam={view?.query?.get("cohort")} />
    ),
  },

  /* ── Cohorts #9–#14 ─────────────────────────────────────────────────── */
  { path: "/cohorts", shell: "cohorts", render: () => <CohortsListPage /> },
  { path: "/cohorts/new", shell: "cohorts", render: () => <CohortFormPage /> },
  {
    path: "/cohorts/:id/edit",
    shell: "cohorts",
    render: (p) => <CohortFormPage cohortId={p.id} />,
  },
  /* #14. A PAGE since 2026-09-10 — it was a drawer owned by #10, and the whole
     argument for the change is at the top of AddStudentsPage. Two literal
     segments, so it beats `/cohorts/:id/:tab?` without anyone having to
     remember to write it above that row. */
  {
    path: "/cohorts/:id/add-students",
    shell: "cohorts",
    render: (p) => <AddStudentsPage cohortId={p.id} />,
  },
  {
    path: "/cohorts/:id/advance",
    shell: "cohorts",
    render: (p) => <AdvanceCohortPage cohortId={p.id} />,
  },
  {
    path: "/cohorts/:id/graduate",
    shell: "cohorts",
    render: (p) => <GraduateCohortPage cohortId={p.id} />,
  },
  {
    path: "/cohorts/:id/:tab?",
    shell: "cohorts",
    render: (p) => <CohortDetailPage cohortId={p.id} tab={p.tab} />,
  },

  /* ── Students #15–#18 ───────────────────────────────────────────────── */
  { path: "/students", shell: "students", render: (p, ctx) => <StudentsListPage tab={ctx.query.get("tab")} /> },
  { path: "/students/new", shell: "students", render: () => <StudentFormPage /> },
  {
    path: "/students/:id/edit",
    shell: "students",
    render: (p) => <StudentFormPage studentId={p.id} />,
  },
  {
    path: "/students/:id/record",
    shell: "students",
    render: (p) => <StatusChangePage studentId={p.id} />,
  },
  {
    path: "/students/:id/:tab?",
    shell: "students",
    render: (p) => <StudentProfilePage studentId={p.id} tab={p.tab} />,
  },

  /* ── Setup #43–#50, and #53–56 ───────────────────────────────────────
     Complete as of 2026-09-15, and it grew a fifth address the same day:
     Users & Access moved in here when Administration left the rail, so
     `/setup/users` is now a Setup route. `navigation.js` holds that check.

     `/setup/courses` is the catalogue's permanent address — it is a SIBLING
     of Programs rather than a page inside it, which is the correction made on
     2026-09-11 and argued in `navigation.js`. */
  {
    path: "/setup/courses",
    shell: "setup",
    render: () => <CourseCataloguePage />,
  },
  /* #43, and the rail's own "Programs & Curriculum" line. It held a temporary
     pointer to the catalogue between 2026-09-11 morning and the same
     afternoon, because the menu item otherwise landed on an empty
     placeholder. That is over: `#/setup` is Programs, and Programs links to
     the catalogue. */
  { path: "/setup", shell: "setup", render: () => <ProgramsListPage /> },
  /* #49, built 2026-09-15. This row predates the screen: it existed rendering
     `null` because the wildcard below would otherwise have matched
     `/setup/sites` with `id` = "sites" and landed the rail's own Sites line
     on "that program could not be found". A literal row beats the wildcard
     on specificity, which is still why it is written out. */
  { path: "/setup/sites", shell: "setup", render: () => <SitesListPage /> },
  /* ⚠️ #53–56 USERS & ACCESS DOES NOT EXIST YET, AND IT STILL NEEDS THIS ROW.
     Exactly the trap `/setup/sites` fell into before #49 was built, and the
     reason it is written out again rather than left to `EMPTY_SECTIONS`:
     that set is only consulted when NOTHING in this table matches, and the
     `/setup/:id/:tab?` wildcard below matches `/setup/users` happily, with
     `id` = "users". The rail's own Users & Access line would have landed on
     "that program could not be found" — a routing bug wearing a data bug's
     clothes, which is the failure the route table was built to end.

     A literal row beats the wildcard on specificity, which is still why it
     is written out rather than left to `EMPTY_SECTIONS`. */
  { path: "/setup/users", shell: "setup", render: () => <UsersListPage /> },
  /* 🆕 #46, 2026-09-15. Reached from the pencil on a semester's header at #44
     and from nowhere else, which is why it is a URL rather than a mode: an
     admin can open two semesters in two tabs, bookmark the one they keep
     coming back to, and leave without saving using the browser's own Back.

     Two literal segments against #44's one, so `router.js` sorts it first
     without this table having to be read as a puzzle about precedence. */
  {
    path: "/setup/:id/semester/:n",
    shell: "setup",
    /* ⚠️ KEYED, so React remounts rather than reusing the component when the
       address changes from one semester to another. The page seeds its draft
       ONCE, from the curriculum as it stood when it opened — which is right,
       because a half-finished edit should not be thrown away by a save in
       another tab. Reused across a param change, that same `useState`
       initialiser would not re-run and semester 4 would open holding
       semester 3's draft. No link in the product does this today; a typed URL
       does, and one prop is cheaper than a note asking the next person to
       remember. */
    render: (p) => (
      <SemesterEditPage
        key={`${p.id}-${p.n}`}
        programmeId={p.id}
        semester={p.n}
      />
    ),
  },
  /* #44. Literal rows above win on specificity, so `/setup/courses` and
     `/setup/sites` are matched first without anyone having to order this
     table — which is the whole reason `router.js` sorts. */
  {
    path: "/setup/:id/:tab?",
    shell: "setup",
    render: (p) => <ProgramDetailPage programmeId={p.id} tab={p.tab} />,
  },

  /* ── Administration #53–#64 ─────────────────────────────────────────
     #57 only, so far. It lights Administration in the rail and marks no
     child, because My Profile is neither Users & Access nor Settings — it is
     reached from the account menu, which is the only place it belongs.

     🔴 `child: null` HAD TO BECOME EXPLICIT on 2026-09-15. It used to be true
     by accident: the submenu was matched on an EXACT path, `/admin/profile`
     matched nothing, and marking no child was what the bug happened to do.
     Fixing that bug — so a program detail page keeps Programs marked — made
     the default a URL prefix, and `/admin` is a prefix of `/admin/profile`,
     so Users & Access would have started claiming this page. The sentence
     above was always the intent; now it is also the code. */
  /* ── 🆕 #26 REPORTS HOME — 2026-09-16 ─────────────────────────────────
     The first Reports screen, and the first time `/reports` renders anything:
     until today it fell through to `EMPTY_SECTIONS`, which draws the rail and
     the header with no content sheet at all.

     ⚠️ `shell: "reports"` with no `child`, so the rail lights Reports AND its
     Analytics line — `navigation.js` gives Analytics the parent's own href,
     the same shape Setup uses for Programs. A `child` here would be naming a
     second thing to keep in step with that file. */
  { path: "/reports", shell: "reports", render: () => <ReportsHomePage /> },

  /* ── 🆕 #27 TERM PROGRESSION — 2026-09-16 ─────────────────────────────
     The workspace (filters, Generate, the list of what has been generated)
     and the result view, which is ONE component for all four reports — a
     saved report carries its own columns, so nothing about drawing it is
     specific to term progression.

     Two literal segments against one, so `router.js` sorts the result view
     ahead of the workspace without this table having to be read as a puzzle
     about precedence. */
  {
    path: "/reports/progression",
    shell: "reports",
    render: () => <TermProgressionPage />,
  },
  {
    path: "/reports/progression/:savedId",
    shell: "reports",
    render: (p) => <ReportResultPage reportId="progression" savedId={p.savedId} />,
  },

  /* ── 🆕 #28 COHORT OUTCOMES — 2026-09-16 ──────────────────────────────
     Same two addresses as #27 and the same two components behind them. The
     only thing that differs between the two reports is the module that counts
     the rows, which is the whole point of the split. */
  {
    path: "/reports/outcomes",
    shell: "reports",
    render: () => <CohortOutcomesPage />,
  },
  {
    path: "/reports/outcomes/:savedId",
    shell: "reports",
    render: (p) => <ReportResultPage reportId="outcomes" savedId={p.savedId} />,
  },

  /* ── 🆕 #31 ATTRITION & EXITS — 2026-09-16 ────────────────────────── */
  {
    path: "/reports/attrition",
    shell: "reports",
    render: () => <AttritionPage />,
  },
  {
    path: "/reports/attrition/:savedId",
    shell: "reports",
    render: (p) => <ReportResultPage reportId="attrition" savedId={p.savedId} />,
  },

  /* ── 🆕 #32 ENROLMENT SNAPSHOT — 2026-09-16. The last Analytics report. */
  {
    path: "/reports/enrolment",
    shell: "reports",
    render: () => <EnrolmentPage />,
  },
  {
    path: "/reports/enrolment/:savedId",
    shell: "reports",
    render: (p) => <ReportResultPage reportId="enrolment" savedId={p.savedId} />,
  },

  /* ── 🆕 ACEN SCREEN 1 — THE YEAR LIST — 2026-09-21 ────────────────────
     Step 1 of the six in `acen.md` §7.1, and the only one built. Until today
     `/reports/acen` fell through to `EMPTY_SECTIONS` — rail and header, no
     content sheet — which is what an undesigned section is supposed to look
     like. It now has a screen.

     ── 🆕 THE WORKSHEET ARRIVED 2026-09-21 — STEP A ─────────────────────
     `/:year/:programme` rendered `null` for about an hour, which was the
     scaffolding that kept a reviewer clicking a list row from being thrown
     out to `LoginPage`. It is a real screen now, carrying the three figures
     this app can count; steps B and C fill the same page.

     🆕 AND THE SHEET ARRIVED WITH STEP 5. `/:year/preview` carries three
     literal segments against the worksheet's two, so `router.js` sorts it
     ahead without this table having to be read as a puzzle about precedence —
     which is the whole reason that sort exists.

     ✅ AND THE ARCHIVE ARRIVED WITH STEP 6, which was the last of the six.
     Every ACEN address is now a real screen and none of this table renders
     `null` any more. */
  { path: "/reports/acen", shell: "reports", render: () => <AcenListPage /> },
  {
    path: "/reports/acen/:year/preview",
    shell: "reports",
    render: (p) => <AcenSheetPage year={p.year} />,
  },
  /* 🆕 SECTION 1: GENERAL INFORMATION — 2026-09-25. Two segments like the
     worksheet, but "general" is literal, so `router.js` tries this first and
     it is never read as a program type. */
  {
    path: "/reports/acen/:year/general",
    shell: "reports",
    render: (p) => <AcenGeneralPage year={p.year} />,
  },
  {
    path: "/reports/acen/:year/:programme",
    shell: "reports",
    render: (p) => (
      <AcenWorksheetPage year={p.year} programme={p.programme} />
    ),
  },
  {
    path: "/reports/acen/archive/:year",
    shell: "reports",
    render: (p) => <AcenArchivePage year={p.year} />,
  },

  /* ── 🆕 ABN — 2026-09-24 ─────────────────────────────────────────────
     Built one screen at a time, the way ACEN was: list, worksheet, sheet,
     archive — the same four addresses ACEN uses, so the two reports read as
     one product. `docs/06-Dinesh-Explantion/Reports/abn.md` is the plain
     walkthrough.

     🔴 `:report` IN EVERY ADDRESS — 2026-09-28. Betty, question 2: three
     reports a year (`adn`, `pn-martin`, `pn-bibb`; `config/abn.js`), so the
     worksheet, the sheet and the archive each open ONE of them. */
  { path: "/reports/abn", shell: "reports", render: () => <AbnListPage /> },
  {
    /* 🆕 THE ARCHIVE — the sheet page in its frozen state, reading the
       stored submission. Three literal segments, so it is tried before
       `/:year/:report/:module` and "archive" is never read as a year. */
    path: "/reports/abn/archive/:year/:report",
    bare: true,
    render: (p) => <AbnSheetPage year={p.year} reportId={p.report} archive />,
  },
  {
    /* More literal segments than `/:year/:report/:module`, so `router.js`
       tries it first — "preview" is never read as a module id. Bare for the
       same reason as the worksheet: it sits beside ABN's portal. */
    path: "/reports/abn/:year/:report/preview",
    bare: true,
    render: (p) => <AbnSheetPage year={p.year} reportId={p.report} />,
  },
  {
    path: "/reports/abn/:year/:report/:module",
    /* 🆕 `bare` — Dinesh, 2026-09-24: the worksheet opens as a page of its
       own, without the rail and header. It draws its own way back. */
    bare: true,
    render: (p) => (
      <AbnWorksheetPage year={p.year} reportId={p.report} moduleId={p.module} />
    ),
  },

  /* ── 🆕 GUIDES → SURVEY TIMELINE — 2026-09-25 ───────────────────────────
     A cohort's run from intake to the ACEN report, for Betty and the dev
     team. `?cohort=` picks the worked example, so a link can open on one. */
  {
    path: "/guides/survey-timeline",
    shell: "guides",
    render: (p, ctx) => <SurveyTimelinePage cohortId={ctx.query.get("cohort")} />,
  },

  {
    path: "/admin/profile",
    /* 🗑️ WAS `shell: "admin"` until 2026-09-15, when Administration left the
       rail — Settings was cut and Users & Access moved into Setup, and
       `navigation.js` holds the whole check. `null` lights nothing, which is
       the honest state: this page is reached from the account menu and the
       rail cannot take you to it.

       ⚠️ The ADDRESS stays. `#/admin/profile` is an account-menu address, not
       a rail one, so nothing about it depended on the section existing —
       `child: null` has said as much since #57 was built. Moving it would
       churn the Header's two links and the page's own note to rename a path
       nobody navigates by. */
    shell: null,
    child: null,
    render: (p, ctx) => <MyProfilePage section={ctx.query.get("section")} />,
  },

  /* ── Developer guide — NOT part of the product ───────────────────────
     `bare` renders it without the shell, the same reasoning as #8's full view:
     this is not a document inside the app, so wearing the app's rail and
     header would claim that it is. It draws its own way out.

     No `shell` key, because there is no nav section to light. Reached from one
     line in the account menu; deliberately absent from the rail. */
  {
    path: "/dev/:topic?",
    bare: true,
    render: (p) => <DevGuidePage topic={p.topic} />,
  },

  /* ── 🆕 QA BUGS REVIEW — 2026-09-30, NOT part of the product ─────────
     The BA review as one page for the QA call. Same `bare` reasoning as the
     guide; reached from the account menu, under Developer guide. */
  {
    path: "/qa-review",
    bare: true,
    render: () => <QaReviewPage />,
  },
];

/* The nav sections that have no screen yet. They render the rail and header
   with NO content sheet, because a placeholder card is a card nobody designed
   and everybody reviews — `AppShell` omits <main> entirely when children is
   falsy. Kept as a set so an undesigned section still lights its nav item
   instead of falling through to Login. */
const EMPTY_SECTIONS = new Set(
  NAV.flatMap((item) => [
    item.href.replace(/^#/, ""),
    ...(item.children ?? []).map((c) => c.href.replace(/^#/, "")),
  ])
    /* `/admin/profile` used to be concatenated here: it is linked from the
       account menu but is not a rail item, so nothing in NAV produced it.
       #57 gave it a real route on 2026-09-11, and the filter below now drops
       it on its own — a placeholder for a screen that exists would swallow
       the screen. */
    .filter((p) => !ROUTES.some((r) => r.path === p)),
);

function useHashRoute() {
  const read = () => window.location.hash.replace(/^#/, "") || "/";
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const [path, search = ""] = route.split("?");
  return { path, query: new URLSearchParams(search) };
}

/* ── FULL VIEW — a screen without the shell ──────────────────────────────
   Added 2026-09-09 on Dinesh's request, for #8 and only for #8.

   The Progression Tracker replaces a spreadsheet, and a spreadsheet is
   full-screen. The rail and the header cost about 88px of width and 88px of
   height — on any other screen that is the price of navigation and it is worth
   paying. On the one screen that is a fourteen-column grid, it is two course
   columns and two rows of students.

   ── IT IS IN THE URL, NOT IN STATE ──────────────────────────────────────
   `#/tracker?view=full`. Three things fall out of that and all three matter:
   a refresh keeps the view, the browser Back button leaves it, and a secretary
   can bookmark the way they actually work. A `useState` in App would have
   given none of the three.

   ── AND IT IS A LIST, NOT A FLAG ON THE ROUTE ───────────────────────────
   Only the Tracker earns this. Every other screen in the app is a document
   inside a shell, and a page that can hide the navigation is a page a person
   can get lost on — the way out has to be visible on the screen itself, which
   means designing one. #8 has that (the toggle sits where it was pressed, and
   Escape works). Nothing else does, so nothing else is in this set. */
const FULL_VIEW_ROUTES = new Set(["/tracker"]);

/* One place decides which nav item is lit and which child is marked, so a
   detail screen three levels deep still highlights its section. */
function Shell({ activeId, path, route, children }) {
  return (
    <AppShell
      activeId={activeId}
      /* 🔴 Was an exact path match here, which left the submenu unmarked on
         every detail screen — see the note on `activeChildId`. The rule now
         lives beside `activeNavId` in `navigation.js`, because the parent and
         the child are the same question asked of the same list.

         ⚠️ A ROUTE MAY OVERRIDE IT, and exactly one does. The rule is a URL
         prefix — `#/setup/rn-traditional` belongs to Programs because it is
         underneath it — and that is true of every page a section's own
         navigation leads to. It is not true of a page that arrives from
         somewhere else: My Profile lives at `#/admin/profile` and is reached
         from the account menu, so marking Users & Access would claim it is
         somewhere the rail can take you. A route that is not part of its
         section's navigation says `child: null` and this defers to it. */
      activeChildId={
        route && "child" in route
          ? route.child
          : activeChildId(navItem(activeId), path)
      }
    >
      {children}
    </AppShell>
  );
}

export default function App() {
  const { path, query } = useHashRoute();

  const auth = AUTH_ROUTES[path];
  if (auth) return auth(query);

  const found = matchRoute(path, ROUTES);
  if (found) {
    const full = FULL_VIEW_ROUTES.has(path) && query.get("view") === "full";
    /* `query` joined the render context on 2026-09-11, for #57's
       `?section=password`. It was already read here for #8's full view; a
       screen that wants its own parameter had no way to reach it and would
       otherwise have parsed `window.location.hash` a second time — two
       readers of one URL, which is the shape that drifts. */
    const page = found.route.render(found.params, { full, query });

    /* A `bare` route owns the whole window — no shell, and no ground or inset
       either, because it is not a page laid on the app's surface. The Developer
       guide is the only one. */
    if (found.route.bare) return page;

    /* The same page, without the shell around it. `h-screen` rather than the
       shell's `min-h`: in full view the whole point is that nothing outside
       the grid scrolls, so the height is fixed and the grid takes what is
       left. The ground and the 24px inset stay — a table flush against the
       window edge reads as a rendering fault, not as more room. */
    if (full) {
      return (
        <div className="flex h-screen flex-col bg-app-bg p-shell">{page}</div>
      );
    }

    return (
      <Shell activeId={found.route.shell} path={path} route={found.route}>
        {page}
      </Shell>
    );
  }

  if (EMPTY_SECTIONS.has(path)) {
    return <Shell activeId={activeNavId(path)} path={path} />;
  }

  return <LoginPage />;
}

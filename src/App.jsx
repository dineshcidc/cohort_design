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
import DevGuidePage from "./screens/dev/DevGuidePage";
import { matchRoute } from "./router";
import { NAV, activeNavId, navItem } from "./config/navigation";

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
   the eight nav sections stopped being a special case: they are rows in the
   same table as everything else.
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
    render: (params, view) => <TrackerPage full={view?.full} />,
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
  { path: "/students", shell: "students", render: () => <StudentsListPage /> },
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
    .concat(["/admin/profile"])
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
function Shell({ activeId, path, children }) {
  const parent = navItem(activeId);
  const child = parent?.children?.find(
    (c) => c.href.replace(/^#/, "") === path,
  );
  return (
    <AppShell activeId={activeId} activeChildId={child?.id}>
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
    const page = found.route.render(found.params, { full });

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
      <Shell activeId={found.route.shell} path={path}>
        {page}
      </Shell>
    );
  }

  if (EMPTY_SECTIONS.has(path)) {
    return <Shell activeId={activeNavId(path)} path={path} />;
  }

  return <LoginPage />;
}

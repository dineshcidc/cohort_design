import { useEffect, useState } from "react";
import LoginPage from "./screens/auth/LoginPage";
import ForgotPasswordPage from "./screens/auth/ForgotPasswordPage";
import ResetPasswordPage from "./screens/auth/ResetPasswordPage";
import AppShell from "./components/shell/AppShell";
import DashboardPage from "./screens/dashboard/DashboardPage";
import CohortsListPage from "./screens/cohorts/CohortsListPage";
import CohortDetailPage from "./screens/cohorts/CohortDetailPage";
import CohortFormPage from "./screens/cohorts/CohortFormPage";
import AdvanceCohortPage from "./screens/cohorts/AdvanceCohortPage";
import GraduateCohortPage from "./screens/cohorts/GraduateCohortPage";
import StudentsListPage from "./screens/students/StudentsListPage";
import { NAV, activeNavId, navItem } from "./config/navigation";

/* ============================================================================
   ROUTING — deliberately minimal, and still temporary.

   Hash routing, no dependency. Hash rather than the history API because this
   is served by `vite preview` and opened from the filesystem often enough
   that a path-based route would 404 on refresh.

   ⚠️ IT IS NOW ON BORROWED TIME. The note here used to read "it earns its keep
   for exactly as long as the shell has no deep-linked detail screens" — and
   #10 is the first one, added 2026-09-07. It got ONE hand-parsed parameterised
   route rather than a router, because swapping the router out in the middle of
   designing a module is a change with no design content. #16 Student Profile
   will want the same shape; a second hand-parsed path is the point at which
   this stops being cheaper than a dependency.

     #/                              Login
     #/forgot-password               Forgot Password
     #/reset-password?token=demo     Reset Password  (valid link)
     #/dashboard  #/tracker  …       the eight app sections, in the shell
     #/cohorts/new                   #11 Create cohort
     #/cohorts/<id>/edit             #11 Edit cohort
     #/cohorts/<id>/advance          #12 Advance to next semester
     #/cohorts/<id>/graduate         #13 Graduate cohort
     #/cohorts/<id>[/<tab>]          #10 Cohort Detail
     #/students                      #15 Students List
   ========================================================================= */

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

/* Every app path, parents and children alike, so an unknown hash still falls
   through to Login rather than rendering an empty shell. */
const APP_PATHS = new Set(
  NAV.flatMap((item) => [
    item.href.replace(/^#/, ""),
    ...(item.children ?? []).map((c) => c.href.replace(/^#/, "")),
  ]).concat(["/admin/profile"]),
);

export default function App() {
  const { path, query } = useHashRoute();

  if (path === "/forgot-password") return <ForgotPasswordPage />;

  if (path === "/reset-password") {
    /* key on the token so arriving with a different link resets the form
       rather than keeping half-typed input from the previous one. */
    return (
      <ResetPasswordPage
        key={query.get("token") ?? "none"}
        token={query.get("token")}
      />
    );
  }

  /* THE FIRST DEEP-LINKED RECORDS IN THE APP.
     `APP_PATHS` is a set of exact strings, so `/cohorts/0527-rn/roster` is not
     in it and would have fallen through to Login — the hash router was built
     when every route was a fixed section. #10 is the deep-linked detail screen
     the comment above predicted, so rather than replacing the router mid-module
     it gained parameterised routes.

     ⚠️ ORDER MATTERS HERE. `/cohorts/new`, `/cohorts/<id>/edit`,
     `/cohorts/<id>/advance` and `/cohorts/<id>/graduate` are all matched
     BEFORE the detail route, because the detail pattern would otherwise
     swallow every one of them — reading "new" as a cohort id, and "edit",
     "advance" and "graduate" as tab names. Literal segments first, wildcards
     after, which is the one rule a hand-rolled router has to keep for itself.

     The real router is still owed. #16 Student Profile wants this same shape,
     and a fourth hand-parsed path is the point at which this stops being
     cheaper than a dependency. */
  if (path === "/cohorts/new") {
    return (
      <AppShell activeId="cohorts">
        <CohortFormPage />
      </AppShell>
    );
  }

  const editMatch = path.match(/^\/cohorts\/([^/]+)\/edit$/);
  if (editMatch) {
    return (
      <AppShell activeId="cohorts">
        <CohortFormPage cohortId={editMatch[1]} />
      </AppShell>
    );
  }

  const advanceMatch = path.match(/^\/cohorts\/([^/]+)\/advance$/);
  if (advanceMatch) {
    return (
      <AppShell activeId="cohorts">
        <AdvanceCohortPage cohortId={advanceMatch[1]} />
      </AppShell>
    );
  }

  const graduateMatch = path.match(/^\/cohorts\/([^/]+)\/graduate$/);
  if (graduateMatch) {
    return (
      <AppShell activeId="cohorts">
        <GraduateCohortPage cohortId={graduateMatch[1]} />
      </AppShell>
    );
  }

  const cohortMatch = path.match(/^\/cohorts\/([^/]+)(?:\/([^/]+))?$/);
  if (cohortMatch) {
    return (
      <AppShell activeId="cohorts">
        <CohortDetailPage cohortId={cohortMatch[1]} tab={cohortMatch[2]} />
      </AppShell>
    );
  }

  if (APP_PATHS.has(path)) {
    const activeId = activeNavId(path);
    const parent = navItem(activeId);
    const child = parent?.children?.find(
      (c) => c.href.replace(/^#/, "") === path,
    );

    /* Sections are wired in as they are designed, in roadmap order. Anything
       not listed here still renders the rail and header with NO content
       sheet — a placeholder card is a card nobody designed and everybody
       reviews. AppShell omits <main> entirely when children is falsy. */
    return (
      <AppShell activeId={activeId} activeChildId={child?.id}>
        {path === "/dashboard" ? <DashboardPage /> : null}
        {path === "/cohorts" ? <CohortsListPage /> : null}
        {path === "/students" ? <StudentsListPage /> : null}
      </AppShell>
    );
  }

  return <LoginPage />;
}

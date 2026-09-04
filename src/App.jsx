import { useEffect, useState } from "react";
import LoginPage from "./screens/auth/LoginPage";
import ForgotPasswordPage from "./screens/auth/ForgotPasswordPage";
import ResetPasswordPage from "./screens/auth/ResetPasswordPage";
import AppShell from "./components/shell/AppShell";
import DashboardPage from "./screens/dashboard/DashboardPage";
import { NAV, activeNavId, navItem } from "./config/navigation";

/* ============================================================================
   ROUTING — deliberately minimal, and still temporary.

   Hash routing, no dependency. It earns its keep for exactly as long as the
   shell has no deep-linked detail screens; the real router arrives when
   student profiles and cohort details need URLs that survive a refresh.

   Hash rather than the history API because this is served by `vite preview`
   and opened from the filesystem often enough that a path-based route would
   404 on refresh.

     #/                              Login
     #/forgot-password               Forgot Password
     #/reset-password?token=demo     Reset Password  (valid link)
     #/dashboard  #/tracker  …       the eight app sections, in the shell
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
      </AppShell>
    );
  }

  return <LoginPage />;
}

import {
  DashboardIcon,
  TrackerIcon,
  CohortsIcon,
  StudentsIcon,
  ReportsIcon,
  SetupIcon,
  AdminIcon,
} from "../components/icons";

/* ============================================================================
   NAVIGATION
   ----------------------------------------------------------------------------
   The SEVEN items and five groups exactly as agreed in Part 1 of
   QUICK-SCREEN-LIST. Not re-derived here — that order was settled against
   three rules at once (most-used first, follows the student's life, work above
   configuration) and they all agreed, which is how we knew it was right.

   Two things about it that look wrong and are not:

     · Setup sits near the bottom even though programmes and courses are
       created FIRST. It is touched once a year; the Tracker is touched every
       day. In a daily tool frequency beats hierarchy.

     · Cohorts sits above Students. The client's entire workbook is organised
       by cohort — one worksheet each — so they think cohort-first, and the
       Tracker is cohort-scoped. Individual lookup is what global search is
       for, and that is faster than any menu.

   `section` is the group eyebrow shown when the rail is expanded. In the
   collapsed rail it becomes a hairline separator instead — the grouping still
   has to be legible when the words are gone.

   -- HIDDEN FOR PHASE 1 (Dinesh's call, 2026-09-03) ------------------------
   Three entries were removed from this list to keep a 6-week design phase on
   one complete end-to-end flow. They are DEFERRED, not cancelled; the roadmap
   holds the full reasoning and the data requirements that survive:

     Graduates & Outcomes  (#19-24)  The client is not doing this today: the
                                     licensure fields in their own workbook
                                     are blank, #23 was flagged in our own
                                     plan as a habit we were asking them to
                                     form, and the PM's schema has no tables
                                     for any of it. Graduation as an EVENT
                                     stays -- it lives at #13 under Cohorts.

     Academic Terms        (#51-52)  Folded into Cohorts. The census date and
                                     first day of classes still have to be
                                     stored or neither regulator's number is
                                     defensible, so they move onto the cohort
                                     semester (#46) -- which the PM's schema
                                     already carries dates on.

     Audit Log             (#65)     Never a client requirement: our own
                                     understanding doc says "we assume yes".
                                     The history users actually need is the
                                     Student Profile timeline (#16), which
                                     stays. The TRAIL must still be written.
   ========================================================================= */

export const NAV = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "#/dashboard",
    icon: DashboardIcon,
    section: null,
  },
  {
    id: "tracker",
    label: "Progression Tracker",
    href: "#/tracker",
    icon: TrackerIcon,
    section: "Daily work",
  },
  {
    id: "cohorts",
    label: "Cohorts",
    href: "#/cohorts",
    icon: CohortsIcon,
    section: "Records",
  },
  {
    id: "students",
    label: "Students",
    href: "#/students",
    icon: StudentsIcon,
  },
  {
    id: "reports",
    label: "Reports",
    href: "#/reports",
    icon: ReportsIcon,
    section: "Reporting",
    children: [
      { id: "reports-analytics", label: "Analytics", href: "#/reports" },
      { id: "reports-acen", label: "ACEN Annual Report", href: "#/reports/acen" },
      { id: "reports-abn", label: "ABN Annual Report", href: "#/reports/abn" },
    ],
  },
  {
    id: "setup",
    label: "Setup",
    href: "#/setup",
    icon: SetupIcon,
    section: "Configuration",
    /* ── THREE CHILDREN, NOT TWO — Dinesh, 2026-09-11 ────────────────────
       Part 1 of QUICK-SCREEN-LIST wrote this as "Programs & Curriculum" plus
       "Sites", with the course catalogue living UNDER Programs. Built that
       way, it was wrong in a way only the built screen could show:

         · clicking Programs & Curriculum landed on programmes, and the
           catalogue was reachable only through a button on that page
         · so every Program Detail page grew a "Course catalogue" button,
           which said the catalogue belonged to a programme
         · and it does not. It is ONE college-wide list of fifteen courses,
           shared by all five programmes. A programme POINTS AT courses; it
           does not own them, which is what #47's "Used in" column shows from
           the other side.

       Two things that are not inside each other get two lines. Dinesh:
       "Program and Course Catalogue rendum thani thani right — so sidebar
       keep two menu." Yes.

       Order is dependency order, and it is also the order somebody sets the
       college up in: courses exist, then programmes arrange them, then sites
       say where they are taught. Programs leads because it is the one opened
       most — the catalogue is a once-a-year screen. */
    children: [
      { id: "setup-programs", label: "Programs", href: "#/setup" },
      { id: "setup-courses", label: "Course catalogue", href: "#/setup/courses" },
      { id: "setup-sites", label: "Sites", href: "#/setup/sites" },
    ],
  },
  {
    id: "admin",
    label: "Administration",
    href: "#/admin",
    icon: AdminIcon,
    section: "System",
    children: [
      { id: "admin-users", label: "Users & Access", href: "#/admin" },
      { id: "admin-settings", label: "Settings", href: "#/admin/settings" },
    ],
  },
];

/* Longest match wins, so #/setup/sites resolves to Setup rather than falling
   through to the first prefix that happens to fit. */
export function activeNavId(path) {
  let best = null;
  for (const item of NAV) {
    const base = item.href.replace(/^#/, "");
    if (path === base || path.startsWith(base + "/")) {
      if (!best || base.length > best.length) best = base;
    }
  }
  return NAV.find((i) => i.href.replace(/^#/, "") === best)?.id ?? "dashboard";
}

export function navItem(id) {
  return NAV.find((i) => i.id === id);
}

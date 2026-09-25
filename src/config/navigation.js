import {
  DashboardIcon,
  TrackerIcon,
  CohortsIcon,
  StudentsIcon,
  ReportsIcon,
  SetupIcon,
  TimelineIcon,
} from "../components/icons";

/* ============================================================================
   NAVIGATION
   ----------------------------------------------------------------------------
   SIX items and four groups.

   ── THE ORDER, AND THE ONE PLACE IT CHANGED ─────────────────────────────
   Part 1 of QUICK-SCREEN-LIST settled it against three rules at once —
   most-used first, follows the student's life, work above configuration —
   and all three agreed, which is how we knew it was right.

   🔄 REPORTS AND SETUP SWAPPED on 2026-09-16, Dinesh: "move Reporting menu as
   last, move Setup above it."

   ⚠️ That contradicts the third rule as written, so the reading has to change
   with it — and it does, honestly. "Work above configuration" was about the
   DAILY tools: a secretary opens the Tracker every day and Setup once a year,
   so Setup sits low. Reports is not daily work. It is the OUTPUT — two annual
   submissions and an analytics screen read at the end of a term.

   So the rail now reads as the order the year actually runs in:

     daily work  ->  records  ->  what the college teaches  ->  what it files

   Setup above Reports also puts them in DEPENDENCY order, which is the same
   argument the Setup children are already in: programmes and courses exist,
   then the reports are computed from them. ACEN's completion rate is a
   fraction of a programme's length; ABN's site module counts students against
   a curriculum. Reports cannot be right if Setup is wrong, and a rail that
   lists the input above the output says so without a word.

   ⚠️ It was SEVEN items until 2026-09-15, when Administration left the rail —
   Settings cut, Users & Access folded into Setup. The note at the foot of this
   file carries the check that was run before agreeing to it.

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
    id: "setup",
    label: "Setup",
    href: "#/setup",
    icon: SetupIcon,
    section: "Configuration",
    /* ── CHILDREN — the catalogue split out, Dinesh, 2026-09-11 ──────────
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
    /* ── 🆕 A FOURTH CHILD — Users & Access, 2026-09-15, Dinesh ──────────
       "Move Users & Access to Setup inside, remove Administration for now."

       Administration was a top-level section holding two lines. One of them
       (Settings) is gone — see the note below — and a whole rail section, a
       group heading and an icon standing over ONE remaining page is a menu
       describing itself rather than the product.

       🔑 It sits under Setup rather than becoming its own top-level line
       because of who does it and when. Setup is everything a person
       configures once and then lives with: which programmes exist, which
       courses they require, where they are taught — and, now, who can sign in
       to keep all that true. At a college with four staff and no IT
       department, the Dean who adds the third campus is the same person who
       adds the secretary who will type into it.

       ⚠️ THE ARGUMENT AGAINST, recorded because it is real: Setup elsewhere
       means ACADEMIC structure, owned by the Dean, and user accounts are not
       academic. If Users & Access ever grows roles, permissions and an audit
       trail, it has outgrown this menu and should take its own line back. */
    children: [
      { id: "setup-programs", label: "Programs", href: "#/setup" },
      { id: "setup-courses", label: "Course catalogue", href: "#/setup/courses" },
      { id: "setup-sites", label: "Sites", href: "#/setup/sites" },
      { id: "setup-users", label: "Users & Access", href: "#/setup/users" },
    ],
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
  /* ── 🆕 GUIDES — Dinesh, 2026-09-25 ────────────────────────────────────
     "Sidebar bottom-la oru new menu add panu … dev team and Betty ku
     puriyanum." One page today: how a cohort's run ends in the six-month
     employment survey and the ACEN report — a flow that crosses Cohorts,
     Students and Reports, so it cannot live inside any one of them.

     ⚠️ LAST, UNDER ITS OWN EYEBROW. It is reading, not work: nothing is
     entered here. Below Reporting it sits past everything a secretary does,
     where a daily user never has to step over it. */
  {
    id: "guides",
    label: "Survey timeline",
    href: "#/guides/survey-timeline",
    icon: TimelineIcon,
    section: "Guides",
  },
];

/* ── 🗑️ ADMINISTRATION STOOD HERE UNTIL 2026-09-15 ──────────────────────
   Two children — Users & Access and Settings. Users & Access moved up
   into Setup; Settings was CUT, on Dinesh's proposal, and the check
   before agreeing to it is worth keeping because the cut is not free in
   the way it first looks.

   ── WHAT SETTINGS HELD, AND WHAT HAPPENS TO EACH ──────────────────
     #58 Settings Home       a door to the other five. Nothing of its own
     #60 Statuses & Colours  the white-label lever. Not a v1 requirement —
                             #63 Branding was already deferred saying so
     #62 Completion Rules    🔑 FREE. Its two inputs had already left:
                             programme length lives at #44/#45, and the
                             census date moved onto the cohort earlier the
                             same day. It was describing a home that no
                             longer existed
     #64 Data Export         requirement 18 is "generate and export an
                             operational report" — that is Reports' job

   ⚠️ AND TWO THAT CARRY DATA THE REGULATORS NEED:

     #59 Institution Profile  the NCLEX program code. `abn.md` step 6:
                              "Enter your complete NCLEX program code,
                              including US78" — it is the ABN portal's
                              identifier for this college. Plus the
                              institution name, blank in `institution.js`
                              to this day
     #61 ELA Targets          the ACEN report builder prints a target and
                              a Yes/No "at or above?" verdict per outcome,
                              and its validation panel enforces the ELA
                              lower bound. No targets, no ACEN report

   🔑 NEITHER NEEDS A SCREEN — both need VALUES. Both are "configured
   once, reused annually" in the client's own understanding doc, so a
   config file the developer holds serves the two reports exactly as well
   as a form would.

   🔴 ONE THING FOR BETTY, and it is not blocking: an ELA target is
   FACULTY-SET and can be revised after an accreditation review. Held in
   config, that revision needs a developer. Once a year, at a college with
   four staff, that is a reasonable trade — but it is her trade to accept,
   not ours to make quietly.

   ── #57 MY PROFILE IS UNAFFECTED ──────────────────────────────────
   It keeps `#/admin/profile` and it never belonged to this menu anyway —
   it is reached from the account menu and its route has always carried
   `child: null` saying so. What changes is that it now lights no rail
   section at all, which is the honest state for a page the rail cannot
   take you to.

   `AdminIcon` stays in `icons.jsx` with no caller, the same way the rail
   kept a Graduates glyph through that section's deferral. */

/* ── 🔴 WHICH CHILD IS MARKED — fixed 2026-09-15, Dinesh ─────────────────
   This used to live in `App.jsx` as an EXACT path comparison, and it was
   wrong on every detail screen in the app:

     #/setup                   → Programs marked      ✅
     #/setup/rn-traditional    → nothing marked       🔴
     #/setup/courses           → Course catalogue     ✅

   Open a programme and the submenu went blank. The rail still lit Setup, so
   the section was right and the line inside it simply lost its mark — which
   reads as "you have left Programs" at the exact moment you are deepest
   inside it. Dinesh: "keep all time as Programs as selected one."

   The rule is the one `activeNavId` below already uses on the parents, and
   the reason it has to be the same rule is that Programs sits at the SECTION
   ROOT: `#/setup` is a prefix of `#/setup/courses` and of `#/setup/sites`
   too, so a plain "starts with" would mark Programs on all three. Longest
   match wins, so each of the three keeps its own pages and Programs keeps
   everything else in the section — including every programme detail page.

   Both functions live here rather than in the router because they answer the
   same question about the same list, and a nav that disagrees with itself
   about which item is current is worse than one that is wrong twice. */
export function activeChildId(parent, path) {
  let best = null;
  for (const child of parent?.children ?? []) {
    const base = child.href.replace(/^#/, "");
    if (path === base || path.startsWith(base + "/")) {
      if (!best || base.length > best.href.replace(/^#/, "").length) best = child;
    }
  }
  return best?.id ?? null;
}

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

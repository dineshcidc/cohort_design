import {
  DashboardIcon,
  TrackerIcon,
  CohortsIcon,
  StudentsIcon,
  SetupIcon,
  ReportsIcon,
  GraduatesIcon,
  TermIcon,
  EditIcon,
  AdminIcon,
  UserIcon,
} from "../../components/icons";
import DashboardGuide from "./DashboardGuide";
import TrackerGuide from "./TrackerGuide";
import CohortsGuide from "./CohortsGuide";
import StudentsGuide from "./StudentsGuide";
import SetupProgramsGuide from "./SetupProgramsGuide";
import SetupCatalogueGuide from "./SetupCatalogueGuide";
import SetupSitesGuide from "./SetupSitesGuide";
import SetupUsersGuide from "./SetupUsersGuide";
import ReportsAcenGuide from "./ReportsAcenGuide";
import ReportsAbnGuide from "./ReportsAbnGuide";

/* ============================================================================
   DEVELOPER GUIDE — the topics

   ── WHY FOUR AND NOT EIGHT ──────────────────────────────────────────────
   Dinesh's call, and the reasoning is about where developers get things WRONG
   rather than about coverage:

     Auth        a form, a token, a redirect. Nobody builds it wrong.
     Reports     not designed yet. A map of an undesigned screen is fiction.
     Setup       configuration. It follows whatever the schema settles on.

   What is left is the four that carry the system: three that OWN the rules —
   the grid that replaces the spreadsheet, the cohort lifecycle that holds both
   rates, the student record that must never lose its history — and the
   Dashboard, which owns none of them.

   ── 🔴 SETUP WAS ADDED ON 2026-09-16, AND THE LINE ABOVE WAS WRONG ──────
   "Configuration. It follows whatever the schema settles on." That sentence
   was written on 2026-09-10, before Setup was designed, and designing it
   turned the claim inside out.

   🔑 SETUP DOES NOT FOLLOW THE SCHEMA. IT IS WHAT THE OTHER FOUR MEASURE
   AGAINST. The Tracker's columns are a program's semesters; a cohort's
   graduation term is derived from a program's length; on-time is judged
   against it; ACEN's completion rate is a fraction of it; ABN's course table
   is the catalogue. A developer who builds Setup last builds four menus on
   top of numbers they invented, and every one of them looks right.

   Dinesh asked for it as ONE menu with its own four, mirroring the product's
   own rail, and that shape is right for a second reason: these four are not
   peers of Cohorts and Students. They are the layer underneath all of them.

   ⚠️ ALL FOUR ARE DRAWN as of 2026-09-16. Reports is the only menu left, and
   it stays out until it is designed — a map of an undesigned screen is
   fiction.

   ── 🆕 REPORTS OPENED ON 2026-09-23, WITH ONE CHILD ─────────────────────
   The rule above is intact: ACEN was designed on 2026-09-21 and corrected
   against the client's answers on 09-22, so it is no longer fiction. Analytics
   and ABN stay out — ABN is not designed yet, and Analytics is five screens
   that report figures the other menus already explain.

   🔑 IT IS A GROUP FROM DAY ONE, HOLDING A SINGLE CHILD. A flat "ACEN" item
   promoted to the top level would have to be demoted the week ABN lands, and
   the guide's own URLs would change under anybody who bookmarked one. The
   group also mirrors the product's rail, which is the same argument Setup was
   given: a developer with the app open in the next tab should not have to
   work out that "ACEN" here is "Reports › ACEN" there.

   ⚠️ AND IT IS DRAWN IN A DIFFERENT VOCABULARY FROM THE OTHER EIGHT. Dinesh's
   call, and the reasoning is in `mapPieces.jsx`: the other menus explain a
   screen somebody is about to build, and ACEN has to explain a PURPOSE before
   anybody is allowed near the screen. Wireframes for those; maps and a spoken
   script for this one. If a second Reports child arrives, judge it on the same
   question rather than defaulting to either style.

   ── DASHBOARD IS FIRST, AND THAT WAS A CORRECTION ───────────────────────
   It was left out on the first pass, on the argument that it "has no rules of
   its own — every figure on it is somebody else's arithmetic". Added at the
   front on 2026-09-10, and that same sentence is the reason:

     A screen that writes nothing and reads from everywhere IS the index.

   Reading it first hands a developer the map of the whole system before they
   touch any of it. It is also the cheapest place to establish the habit this
   guide exists to teach — that on this product, no number means what it looks
   like. 158 is not the roster size, 12 is not everyone with a status, 77% is
   not the progression rate, and all three are one query away from wrong.

   ── ONE LIST, TWO CONSUMERS ─────────────────────────────────────────────
   The rail and the canvas both read from here. Written twice, they drift —
   and a guide that disagrees with itself is worse than no guide.

   `guide` is the drawn map. A topic without one falls back to the empty
   canvas, which is how the ones still to be drawn behave: honestly empty
   rather than half-filled.
   ========================================================================= */

export const TOPICS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: DashboardIcon,
    app: "#/dashboard",
    line: "The morning screen. Shows how the college is doing today, and changes nothing.",
    guide: DashboardGuide,
  },
  {
    id: "tracker",
    label: "Progression Tracker",
    icon: TrackerIcon,
    /* Where the real thing lives, so every map can hand the reader over to it.
       A diagram nobody can check against the screen is a diagram nobody
       trusts. */
    app: "#/tracker",
    line: "The grade spreadsheet, inside the app. In progress for grades, Graduated for NCLEX.",
    guide: TrackerGuide,
  },
  {
    id: "cohorts",
    label: "Cohorts",
    icon: CohortsIcon,
    app: "#/cohorts",
    line: "A cohort from start to finish — list, view, create, add students, advance, graduate.",
    guide: CohortsGuide,
  },
  {
    id: "students",
    label: "Students",
    icon: StudentsIcon,
    app: "#/students",
    line: "Every student, one student’s whole story, and the one place their status changes.",
    guide: StudentsGuide,
  },

  /* ── 🆕 A GROUP, NOT A TOPIC — 2026-09-16 ─────────────────────────────
     `children` and no `guide` of its own, which is what makes the rail draw
     "Setup" as a heading with four items under it rather than as a fifth
     clickable name.

     🔑 No overview page behind the heading, deliberately. The obvious move is
     a "Setup" landing map saying "these four configure the college", and that
     page would carry one sentence of content and one more click between a
     developer and the thing they came for. The heading already says the four
     belong together; the sentence belongs at the top of the first child,
     where somebody is actually reading. */
  {
    id: "setup",
    label: "Setup",
    icon: SetupIcon,
    children: [
      {
        id: "setup-programs",
        label: "Programs",
        icon: TermIcon,
        app: "#/setup",
        line: "The curriculum. Four screens that decide what every other menu measures against.",
        guide: SetupProgramsGuide,
      },
      {
        id: "setup-courses",
        label: "Course catalogue",
        icon: EditIcon,
        app: "#/setup/courses",
        line: "Fifteen courses, one college-wide list. A program points at them, it does not own them.",
        guide: SetupCatalogueGuide,
      },
      {
        id: "setup-sites",
        label: "Sites",
        icon: AdminIcon,
        app: "#/setup/sites",
        line: "Where teaching happens. Four fields ABN asks for, one of them a count rather than an entry.",
        guide: SetupSitesGuide,
      },
      {
        id: "setup-users",
        label: "Users & Access",
        icon: UserIcon,
        app: "#/setup/users",
        line: "Four people, one level of access. Role is a job title, not a permission.",
        guide: SetupUsersGuide,
      },
    ],
  },

  /* ── 🆕 REPORTS — 2026-09-23 ──────────────────────────────────────────
     Last in the rail, and last is right: every figure ACEN asks for is counted
     by one of the menus above it. A developer who opens this first meets four
     cards full of numbers whose provenance is explained somewhere they have
     not been yet.

     Analytics is deliberately absent rather than listed as a greyed-out name.
     A rail that advertises what does not exist is a rail people learn to
     distrust. ABN joined on 2026-09-24, once it was designed. */
  {
    id: "reports",
    label: "Reports",
    icon: ReportsIcon,
    children: [
      {
        id: "reports-acen",
        label: "ACEN",
        icon: GraduatesIcon,
        app: "#/reports/acen",
        line: "Fourteen figures a year, from four places. Only three of them are ours.",
        guide: ReportsAcenGuide,
      },
      /* 🆕 2026-09-24. Designed and reviewed the same day, so the rule at the
         top of this file lets it in. Same map vocabulary as ACEN, for the
         same reason: the thing to get right is where each answer comes from
         and what carries forward, not what the form looks like. */
      {
        id: "reports-abn",
        label: "ABN",
        icon: EditIcon,
        app: "#/reports/abn",
        line: "Three reports a year, typed into the Board's own site. Four modules are counted here; the rest come from Setup or the college.",
        guide: ReportsAbnGuide,
      },
    ],
  },
];

/* Flat list of everything that can be OPENED — every topic and every child,
   minus the group headings. The router hands us one id and has no idea about
   nesting, so the lookup cannot either. */
export const OPENABLE = TOPICS.flatMap((t) =>
  t.children ? t.children : [t],
);

export const topicById = (id) => OPENABLE.find((t) => t.id === id) ?? null;

/* ── THE SHAPE EVERY TOPIC FOLLOWS ───────────────────────────────────────
   ⚠️ EVERY TOPIC EXCEPT `reports-acen`, since 2026-09-23. That one answers a
   different question — not "what does this screen look like" but "why does
   this module exist and where does each figure come from" — and it is drawn
   with its own vocabulary in `mapPieces.jsx`. The shape below is still the
   default and still right for anything screen-shaped.

   Not a data structure any more — a habit, and it is short enough to hold:

     1  ONE SENTENCE          what this screen is
     2  FOUR FACTS            who uses it, how often, what it replaces
     3  A WIREFRAME + NUMBERS every part explained in three lines —
                              where the data comes from, where a click goes,
                              what to be careful of
     4  THE RULES             only the ones a developer would get wrong
     5  WHAT WILL BLOCK YOU   what the database does not have yet

   ⚠️ The five ABSTRACT blocks that used to live here — Purpose, Screens &
   routes, Data, Flow, Rules & arithmetic — were deleted on 2026-09-10. They
   organised the guide around our model instead of around the reader's job,
   and the result read like a specification nobody could enter. The long
   version of why is at the top of `pieces.jsx`; the short version is that a
   developer is about to build a SCREEN, so the guide has to start by drawing
   one.

   ⚠️ And nothing in a guide describes LAYOUT. Layout changes every week; what
   feeds a panel does not. The wireframe is deliberately drawn as a grey
   sketch so nobody mistakes it for a spec. */

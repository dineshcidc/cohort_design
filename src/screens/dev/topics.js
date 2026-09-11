import {
  DashboardIcon,
  TrackerIcon,
  CohortsIcon,
  StudentsIcon,
} from "../../components/icons";
import DashboardGuide from "./DashboardGuide";
import TrackerGuide from "./TrackerGuide";
import CohortsGuide from "./CohortsGuide";
import StudentsGuide from "./StudentsGuide";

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
   canvas, which is how the three still to be drawn behave: honestly empty
   rather than half-filled.
   ========================================================================= */

export const TOPICS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: DashboardIcon,
    app: "#/dashboard",
    line: "Writes nothing, reads from everywhere. Start here — it is the index.",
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
    line: "The grid that replaces the spreadsheet. One cell per student per course.",
    guide: TrackerGuide,
  },
  {
    id: "cohorts",
    label: "Cohorts",
    icon: CohortsIcon,
    app: "#/cohorts",
    line: "The lifecycle, and the home of BOTH rates — progression and completion.",
    guide: CohortsGuide,
  },
  {
    id: "students",
    label: "Students",
    icon: StudentsIcon,
    app: "#/students",
    line: "One person’s whole record, and the history that must never be lost.",
    guide: StudentsGuide,
  },
];

export const topicById = (id) => TOPICS.find((t) => t.id === id) ?? null;

/* ── THE SHAPE EVERY TOPIC FOLLOWS ───────────────────────────────────────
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

import {
  TrendIcon,
  GraduatesIcon,
  BanIcon,
  StudentsIcon,
} from "../../components/icons";

/* ============================================================================
   #26 REPORTS HOME — the four reports

   A list of four, and nothing else. No figures are computed in this file and
   none are drawn on the screen.

   ── 🗑️ THE SCOPE LINE IS GONE — 2026-09-16, Dinesh ─────────────────────
   Each card carried a foot: "8 cohorts · 24 terms", and under it the limit of
   that report — "2 started before go-live and carry no term history", "1
   cohort awaiting NCLEX figures". Dinesh cut all of it: "card title and indha
   card report edukkura purpose Betty-ku puriyura maari subtext irundhaa
   podhum."

   🔑 He is right, and the reason is what this screen is FOR. Somebody arrives
   at Reports asking one question — *which report do I want?* — and a title
   plus one plain sentence answers it completely. The scope line answered a
   different question, *is it worth opening?*, which is a question nobody has
   until they already know which report they mean. It was me being thorough on
   the reader's behalf, and the cost is that four cards each grew a two-line
   grey foot that has to be read past on the way to the thing they came for.

   ⚠️ AND THE FACTS ARE NOT LOST, they are in the wrong place here. "Eight of
   the ten cohorts have term history" belongs ON the Term progression report,
   where a reader is looking at those eight and can be told why there are not
   ten. "One cohort is awaiting NCLEX figures" belongs on Cohort outcomes, and
   is already a row on #7's queue, which is the screen that can clear it.
   Each report states its own limits. The menu does not state them all.

   ── SO THIS FILE HOLDS NO DATA IMPORTS ──────────────────────────────────
   It imported cohorts, students, licensure and sites to build those figures.
   All four imports went with them, which is the right shape for a menu: it
   knows the names of the reports and where they live, and nothing about what
   is in them.
   ========================================================================= */

export function reportCards() {
  return [
    {
      id: "progression",
      href: "#/reports/progression",
      icon: TrendIcon,
      title: "Term progression",
      /* ── THE SUBTEXT IS THE WHOLE CARD NOW ────────────────────────────
         One sentence, and it is the QUESTION the report answers rather than a
         description of the table inside it. A Director scanning four cards is
         matching them against something she already wants to know — so the
         line has to sound like the thing she would have said out loud.

         ⚠️ Plain words on purpose. Not "retention analysis by term" — that is
         the name of a technique, and it makes a reader work out whether it is
         what they meant. "How many carried on" cannot be misread. */
      line: "How many students carried on from one term to the next, and how many did not.",
    },
    {
      id: "outcomes",
      href: "#/reports/outcomes",
      icon: GraduatesIcon,
      title: "Cohort outcomes",
      line: "Which cohorts finished on time, and how their graduates did on the NCLEX.",
    },
    {
      id: "attrition",
      href: "#/reports/attrition",
      icon: BanIcon,
      title: "Attrition & exits",
      line: "How many students left, when in the programme they left, and by what route.",
    },
    {
      id: "enrolment",
      href: "#/reports/enrolment",
      icon: StudentsIcon,
      title: "Enrolment snapshot",
      line: "How many students are studying today, in which programme and at which site.",
    },
  ];
}

/* ── 🗑️ THE ACEN AND ABN LINKS WERE HERE, AND THEY WERE WRONG ───────────
   Removed 2026-09-16, Dinesh: "ACEN and ABN namma already sidebar-la
   kaattrom, appo Regulatory reports section vendaam."

   🔑 He is right, and it is the same mistake I made once already. #44 carried
   a "Course catalogue" button on every programme page until he asked the same
   question — "every view page-la Course catalogue irukku, anga en catalogue
   varudhu?" The rail already goes there. A second door to the same room, one
   screen away, is not convenience: it is the page claiming a relationship it
   does not have.

   ⚠️ And here it cost something specific. Reports has THREE children in the
   rail — Analytics, ACEN, ABN — and this page is the Analytics one. Listing
   its two siblings at the bottom made a sibling look like a child, which is
   exactly the shape the rail is there to be truthful about.

   The distinction those rows carried — that ABN is required by law and ACEN
   is accreditation — is real, and it belongs on those screens, where somebody
   is about to do the work. It was never this page's to announce. */

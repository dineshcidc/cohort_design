import {
  Calc,
  Guide,
  Key,
  OneLine,
  P,
  Points,
  QA,
  Section,
  Steps,
  Sub,
  Table,
  Words,
} from "./explain";

/* ============================================================================
   DEVELOPER GUIDE — DASHBOARD

   🆕 REWRITTEN 2026-09-29 — Dinesh. The English version of
   docs/Final-Explanation/Dashboard/Dashboard.md, in the new explain.jsx
   shape: one line, the five parts in order, where every number comes from,
   the words, and the questions a developer asks. It replaces the 2026-09-10
   wireframe page, whose figures (158 active, 6 cohorts) had gone stale.

   Every number on this page was run against the app's own data on
   2026-09-29. If a figure here and the Dashboard ever disagree, the Dashboard
   is right and this page is out of date.
   ========================================================================= */

const CONTENTS = [
  ["dash-parts", "The five parts"],
  ["dash-header", "Header"],
  ["dash-cards", "Four number cards"],
  ["dash-attention", "Needs attention"],
  ["dash-changes", "Recent changes"],
  ["dash-cohorts", "Cohorts in progress"],
  ["dash-sources", "Where it all comes from"],
  ["dash-words", "Words"],
  ["dash-qa", "Questions"],
];

export default function DashboardGuide() {
  return (
    <Guide contents={CONTENTS}>
      <OneLine
        who={[
          ["Who opens it", "Director · Associate Dean"],
          ["When", "Every working morning"],
          ["Changes anything?", "No — it only shows"],
        ]}
      >
        The screen the Director opens every morning to answer one question:
        &ldquo;How is the college doing today?&rdquo;
      </OneLine>

      {/* ── 1 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-parts"
        n={1}
        title="The five parts"
        lead="Top to bottom, this is what the Director sees."
      >
        <Steps
          items={[
            <><b className="text-ink">Header</b> — the word Dashboard and today&rsquo;s date.</>,
            <><b className="text-ink">Four number cards</b> — active students, cohorts running, students with a problem, on-time completion.</>,
            <><b className="text-ink">Needs attention</b> — a to-do list of work that is waiting.</>,
            <><b className="text-ink">Recent changes</b> — who changed what about a student, most recent first.</>,
            <><b className="text-ink">Cohorts in progress</b> — one row for every group still studying.</>,
          ]}
        />
        <Key>
          Nothing on this screen is typed here. Every number is counted from
          the other menus — Tracker, Cohorts, Students — at the moment the page
          opens.
        </Key>
      </Section>

      {/* ── 2 ─────────────────────────────────────────────────────────── */}
      <Section id="dash-header" n={2} title="Header">
        <Points
          items={[
            <>&ldquo;Dashboard&rdquo; and today&rsquo;s date — for example <b className="text-ink">Tuesday, September 29, 2026</b>.</>,
            "The date comes from the computer's clock, not from the database.",
            "Nothing else. No buttons, no greeting.",
          ]}
        />
      </Section>

      {/* ── 3 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-cards"
        n={3}
        title="Four number cards"
        lead="Each card is one number, with a small line under it that says what the number is measured against. Clicking a card opens the list that proves it."
      >
        <Table
          head={["Card", "Shows", "Small line", "Click opens"]}
          rows={[
            ["Active students", "198", "of 215 at census", "Students"],
            ["Cohorts in progress", "8", "2 cohorts graduate in December", "Cohorts"],
            ["With exceptions", "12", "delayed, withdrawing or repeating", "Students"],
            ["On-time completion", "77%", "ACEN definition · 2025 cohorts", "Reports"],
          ]}
        />

        <Sub>Active students — 198 of 215 at census</Sub>
        <Points
          items={[
            <><b className="text-ink">215</b> is the census headcount of the 8 cohorts still running, added together. Census is the student count taken a few days after a cohort starts, and then frozen.</>,
            <><b className="text-ink">198</b> is how many of those are studying today.</>,
            "The 17 in between left after the census — withdrew, opted out, or failed and left.",
            "Graduated cohorts are not in either number. Only the 8 running cohorts count.",
          ]}
        />
        <Calc
          lines={[
            "Census of the 8 running cohorts",
            "34 + 20 + 41 + 12 + 44 + 24 + 16 + 24  =  215",
            "",
            "Studying today                          =  198",
          ]}
        />

        <Sub>Cohorts in progress — 8</Sub>
        <Points
          items={[
            "Every cohort that has not graduated yet.",
            "The small line looks ahead: 2 cohorts graduate in December (both 1226 cohorts). It is counted from the cohorts, never typed.",
          ]}
        />

        <Sub>With exceptions — 12</Sub>
        <P>Students who are still studying, but have a problem this semester.</P>
        <Table
          head={["Problem", "Students"]}
          rows={[
            ["Incomplete — work not finished yet, has a due date", "5"],
            ["Unsuccessful — failed a nursing course", "4"],
            ["Withdrawal in process — leaving, not finished", "2"],
            ["Unsuccessful — failed an academic course", "1"],
            ["Total", "12"],
          ]}
        />
        <P>These 12 are part of the 198 — they are still active.</P>

        <Sub>On-time completion — 77%</Sub>
        <P>
          Of the students who started a cohort, how many graduated within the
          program&rsquo;s normal length. This is the figure the accreditor
          (ACEN) judges. Today it covers the four cohorts that graduated in
          2025.
        </P>
        <Table
          head={["Cohort", "Graduated on time", "Census", "Rate"]}
          rows={[
            ["0825 PN Bibb", "14", "16", "88%"],
            ["0825 PN Martin p.m.", "11", "12", "92%"],
            ["0525 ADN Traditional", "36", "54", "67%"],
            ["0525 ADN Mobility", "14", "16", "88%"],
            ["All four", "75", "98", "77%"],
          ]}
        />
        <Key>
          Students are added up first, then divided — 75 ÷ 98 = 77%. It is not
          the average of the four percentages (that would be 84%). A cohort of
          54 students must count more than a cohort of 12.
        </Key>
      </Section>

      {/* ── 4 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-attention"
        n={4}
        title="Needs attention"
        lead="A to-do list. Each row is work that is waiting, and clicking it opens the screen where that work is done."
      >
        <Table
          head={["Row today", "Click opens"]}
          rows={[
            ["5 Incomplete grades are still unresolved — earliest due Sep 18", "Progression Tracker"],
            ["2 withdrawals in process are awaiting a final status", "Students"],
            ["1 student was unsuccessful in a required academic course", "Progression Tracker"],
            ["2 students have withdrawn from a course in two separate semesters", "Students"],
            ["1 graduated cohort is missing its NCLEX results", "Tracker, on that cohort"],
          ]}
        />
        <Points
          items={[
            "Urgent rows come first — the ones with a deadline.",
            "When there is nothing waiting, the list says: Nothing needs your attention.",
            "Nothing here is stored. Each row is worked out from students, grades and cohorts when the page opens.",
          ]}
        />
        <Key>
          This list is the only alert in the product. There is no email, no
          bell, no notification. If a piece of work does not show here, nobody
          is told about it.
        </Key>
      </Section>

      {/* ── 5 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-changes"
        n={5}
        title="Recent changes"
        lead="Four staff share one set of records. This answers: what did someone else change while I was away?"
      >
        <P>Each row: the student · what changed · who changed it · when.</P>
        <Table
          head={["Student", "Change", "By", "When"]}
          rows={[
            ["Marcus Teague", "Withdrew", "Betty Wilson", "2h ago"],
            ["Dana Whitfield", "Reinstated", "Betty Wilson", "Yesterday"],
            ["Cole Bassett", "Withdrawal in process", "Anita Cross", "Yesterday"],
          ]}
        />
        <Sub>What shows here</Sub>
        <Points
          items={[
            "Changes to a student's status: withdrew, withdrawal started, reinstated, opted out, Incomplete recorded, failed a course.",
            "The last 6 changes. There is no “View all” — the full history is on each student's own page.",
          ]}
        />
        <Sub>What does not show here</Sub>
        <Points
          items={[
            "Setup changes — programs, courses, sites.",
            "Users & Access changes.",
            "Reports created or sent.",
            "Cohorts created or edited.",
          ]}
        />
        <P>Clicking a row opens that student&rsquo;s profile.</P>
      </Section>

      {/* ── 6 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-cohorts"
        n={6}
        title="Cohorts in progress"
        lead="All 8 running cohorts in one table — the same rows as the In progress list on the Cohorts menu."
      >
        <Table
          head={["Column", "Meaning", "Example"]}
          rows={[
            ["Cohort", "The group's name — graduation month and year, program, track", "1226 ADN · Traditional"],
            ["Site", "Which campus", "Martin"],
            ["Semester", "Which semester they are in now", "Semester 5"],
            ["Students", "Studying now", "31"],
            ["Exceptions", "How many have a problem", "3"],
            ["Next", "What happens next, and when", "Graduate · Dec 12"],
          ]}
        />
        <P>Clicking a row opens that cohort.</P>
      </Section>

      {/* ── 7 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-sources"
        n={7}
        title="Where it all comes from"
        lead="The Dashboard only reads. This is where each part is actually written."
      >
        <Table
          head={["On the Dashboard", "Written on"]}
          rows={[
            ["Active students, census", "Cohorts — Create cohort, Add students"],
            ["Cohorts in progress", "Cohorts — Create, Advance, Graduate"],
            ["With exceptions", "Students — Record a change"],
            ["On-time completion", "Cohorts — Graduate cohort"],
            ["Needs attention", "Tracker grades, Record a change, NCLEX results"],
            ["Recent changes", "Students — Record a change"],
          ]}
        />
        <Key>
          Build the Dashboard last. It needs the other menus to exist first —
          until they do, its numbers look wrong for reasons that are not
          Dashboard bugs.
        </Key>
      </Section>

      {/* ── 8 ─────────────────────────────────────────────────────────── */}
      <Section id="dash-words" n={8} title="Words">
        <Words
          items={[
            ["Cohort", "A group of students who start together and graduate together."],
            ["Cohort code", "The graduation month and year. 1226 = graduates December 2026."],
            ["Census", "The student count taken a few days after a cohort starts. Frozen — it never changes afterwards."],
            ["Active", "In a running cohort and has not left."],
            ["Exception", "Active, but with a problem: Incomplete, a failed course, or a withdrawal in process."],
            ["On-time completion", "Graduated within the program's normal length, out of the census count."],
            ["NCLEX", "The national licensing exam students sit after they graduate."],
          ]}
        />
      </Section>

      {/* ── 9 ─────────────────────────────────────────────────────────── */}
      <Section
        id="dash-qa"
        n={9}
        title="Questions"
        lead="What the team is likely to ask, and the answer."
      >
        <QA
          items={[
            {
              q: "Can the user edit anything on the Dashboard?",
              a: <p>No. It only shows and links. Every change happens on another screen.</p>,
            },
            {
              q: "Is any of this stored in its own table?",
              a: <p>No. The four numbers, the to-do list and the cohort table are all counted when the page opens. Recent changes reads the student status history.</p>,
            },
            {
              q: "198 of 215 — does the app have 215 students in total?",
              a: (
                <>
                  <p>No. 215 is the census count of the 8 running cohorts added together. 198 is how many of them are studying today.</p>
                  <p>Graduated students are not in either number.</p>
                </>
              ),
            },
            {
              q: "The cohort rosters add up to 200, but the card says 198. Why?",
              a: <p>Two students on those rosters have left — Marcus Teague withdrew and Priya Nandan opted out. A student who leaves stays on the roster so their history is kept, but they are not active. Count the student's state, not the rows.</p>,
            },
            {
              q: "Are the 12 with exceptions extra students on top of the 198?",
              a: <p>No. They are inside the 198. They are still studying — they just have a problem this semester.</p>,
            },
            {
              q: "Why is completion 77% and not the average of the four cohorts?",
              a: <p>Because students are added up first: 75 graduated on time out of 98 at census. Averaging the four percentages gives 84%, which would let a cohort of 12 count as much as a cohort of 54.</p>,
            },
            {
              q: "Which cohorts does the 77% cover?",
              a: <p>The cohorts that graduated in 2025 — four of them today. When a cohort graduates, it joins the figure.</p>,
            },
            {
              q: "Does Recent changes show every change?",
              a: <p>No — only changes to a student&rsquo;s status, and only the last 6. Setup, users, reports and cohort edits do not appear. The full history of one student is on their profile.</p>,
            },
            {
              q: "How does staff get told about urgent work?",
              a: <p>Only through Needs attention. There is no email or notification by design.</p>,
            },
            {
              q: "Why are there no charts?",
              a: <p>These numbers move once a semester, not every day. A chart of a number that barely moves adds nothing the card does not already say.</p>,
            },
            {
              q: "Where does 'With exceptions' click to?",
              a: <p>The Students list. Switch to its With exceptions tab to see the same 12 students.</p>,
            },
          ]}
        />
      </Section>
    </Guide>
  );
}

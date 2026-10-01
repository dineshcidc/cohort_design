import {
  Calc,
  Chapter,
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
   DEVELOPER GUIDE — STUDENTS

   🆕 REWRITTEN 2026-09-29 — Dinesh. The English version of the four files in
   docs/Final-Explanation/Students, in the grouped explain.jsx shape:

     0 Basics · 1 Student list · 2 Student profile · 3 Record a change ·
     4 Add student · 5 Words

   Basics come first because the whole menu stands on one idea — a student's
   STATUS — and the four tabs, the row colours and Record a change all follow
   from it. Then the screens in the order they are opened.

   Every figure was run against the app's data on 2026-09-29. If a figure
   here and the app disagree, the app is right and this page is out of date.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const GROUPS = [
  {
    id: "s-basics",
    n: 0,
    label: "Basics",
    items: [
      ["s0-status", "Status"],
      ["s0-in", "Still in class"],
      ["s0-out", "Left, finished, not started"],
      ["s0-same", "Same status, two places"],
      ["s0-grade", "Grade and status"],
      ["s0-qa", "Questions"],
    ],
  },
  {
    id: "s-list",
    n: 1,
    label: "Student list",
    items: [
      ["s1-page", "The page"],
      ["s1-tabs", "Four tabs"],
      ["s1-filters", "Filters"],
      ["s1-table", "The table"],
      ["s1-values", "Special values"],
      ["s1-qa", "Questions"],
    ],
  },
  {
    id: "s-profile",
    n: 2,
    label: "Student profile",
    items: [
      ["s2-header", "Header"],
      ["s2-cards", "Three cards"],
      ["s2-overview", "Overview tab"],
      ["s2-timeline", "Timeline & Cohort History"],
      ["s2-grades", "Course & Grade Progress"],
      ["s2-sources", "Where it comes from"],
      ["s2-qa", "Questions"],
    ],
  },
  {
    id: "s-change",
    n: 3,
    label: "Record a change",
    items: [
      ["s3-count", "“8 of 12”"],
      ["s3-actions", "The twelve actions"],
      ["s3-who", "Who can have what"],
      ["s3-form", "Filling one in"],
      ["s3-withdraw", "Example — a withdrawal"],
      ["s3-qa", "Questions"],
    ],
  },
  {
    id: "s-add",
    n: 4,
    label: "Add student",
    items: [
      ["s4-what", "Person, not placement"],
      ["s4-cards", "The four cards"],
      ["s4-save", "Saving"],
      ["s4-steps", "Betty's steps"],
      ["s4-qa", "Questions"],
    ],
  },
  { id: "s-words", n: 5, label: "Words", items: [] },
];

export default function StudentsGuide() {
  return (
    <Guide groups={GROUPS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director · staff"],
          ["When", "Admissions, and whenever something happens to a student"],
          ["Changes anything?", "Yes — creates students, records every change to them"],
        ]}
      >
        Every student in the college, and one student&rsquo;s whole story —
        who they are, which cohort, where they are now, and everything that
        has happened to them.
      </OneLine>

      {/* ══ 0 BASICS ═══════════════════════════════════════════════════ */}
      <Chapter id="s-basics" n={0} title="Basics" lead="One idea runs this whole menu: the student's status." />

      <Section id="s0-status" n="0.1" title="Status" lead="Every student has exactly one status — where they stand right now.">
        <Points
          items={[
            "It is set in one place: the student's profile → Record a change.",
            "It decides which tab of the Student list they appear in, whether their row is coloured, and what Notes says in the Tracker.",
            "Normal statuses (Active, Graduated, Awaiting placement) have no colour. Problem statuses have a coloured badge.",
          ]}
        />
      </Section>

      <Section id="s0-in" n="0.2" title="Still in class" lead="Studying in a running cohort. All of these are Active; the last four also count under With exceptions.">
        <Table
          head={["Status", "Meaning", "Set with"]}
          rows={[
            ["Active", "Studying. Nothing wrong", "— (the default)"],
            ["Incomplete", "Work in one course not finished yet; has a due date", "Record Incomplete"],
            ["Unsuccessful — nursing", "Failed a nursing course; still in the cohort", "Mark unsuccessful — nursing course"],
            ["Unsuccessful — academic", "Failed an academic course (English, SPH…); still in the cohort", "Mark unsuccessful — academic course"],
            ["Withdrawal in process", "Has started withdrawing; still on the roster", "Start withdrawal"],
          ]}
        />
      </Section>

      <Section id="s0-out" n="0.3" title="Left, finished, not started">
        <Sub>Left</Sub>
        <Table
          head={["Status", "Meaning", "Can come back"]}
          rows={[
            ["Withdrew", "The withdrawal is complete; left the program", "Yes — reinstatement"],
            ["Opted out — temporarily", "A break, with a return term (e.g. Returning Fall 2027)", "Yes — in the return term"],
            ["Opted out — permanently", "Not coming back", "Not normally"],
            ["Unsuccessful, and left", "Failed and is no longer on a cohort (e.g. Georgia)", "Yes — reinstatement exams"],
          ]}
        />
        <Sub>Finished</Sub>
        <P><B>Graduated</B> — the cohort has graduated.</P>
        <Sub>Not started</Sub>
        <P><B>Awaiting placement</B> — admitted, not yet put in a cohort.</P>
      </Section>

      <Section id="s0-same" n="0.4" title="Same status, two places" lead="Unsuccessful appears in two tabs. Where the student is decides which.">
        <Table
          head={["Student", "Status", "Still on a cohort?", "Tab"]}
          rows={[
            ["Beckett Lyle", "Unsuccessful — nursing", "Yes — 0527 ADN", "With exceptions"],
            ["Georgia Pemberton", "Unsuccessful — nursing", "No — left 1226 ADN", "Not studying"],
          ]}
        />
        <P>The Cohort column says which: <B>0527 ADN · Traditional…</B> or <B>Left 1226 ADN · Martin · Semester 4</B>.</P>
      </Section>

      <Section id="s0-grade" n="0.5" title="Grade and status" lead="Two different things.">
        <Table
          head={["", "Grade", "Status"]}
          rows={[
            ["About", "One course", "The whole student"],
            ["Set on", "Progression Tracker", "Student profile → Record a change"],
            ["Shows as", "A letter in a cell", "Badge, row colour, Notes"],
          ]}
        />
        <P>Typing D in the Tracker does not change the status. Betty records the failure with Record a change.</P>
      </Section>

      <Section id="s0-qa" n="0.6" title="Questions">
        <QA
          items={[
            { q: "Is a student with an Incomplete still Active?", a: <p>Yes. They are still in class; they just have a problem this semester. That is why With exceptions is part of Active.</p> },
            { q: "Can a student have two statuses?", a: <p>No. One at a time. The history of earlier statuses is on their Timeline.</p> },
            { q: "Is anything ever deleted?", a: <p>No. A student who leaves keeps their full record.</p> },
          ]}
        />
      </Section>

      {/* ══ 1 STUDENT LIST ═════════════════════════════════════════════ */}
      <Chapter id="s-list" n={1} title="Student list" lead="Every student in one list." where="Sidebar → Students · #/students" />

      <Section id="s1-page" n="1.1" title="The page" lead="Header, tabs and filters, table.">
        <Points
          items={[
            <><B>Students</B> — no summary line under it; the tabs already show the counts.</>,
            <><B>+ Add student</B> on the right.</>,
            "Clicking a row opens that student's profile.",
          ]}
        />
      </Section>

      <Section id="s1-tabs" n="1.2" title="Four tabs">
        <Table
          head={["Tab", "Count", "Who"]}
          rows={[
            ["Active", "198", "Studying in a running cohort — the default"],
            ["With exceptions", "12", "Active, with a problem"],
            ["Graduated", "79", "Finished"],
            ["Not studying", "14", "8 awaiting placement + 6 who left"],
          ]}
        />
        <Calc
          lines={[
            "Active 198  +  Graduated 79  +  Not studying 14  =  291   every student",
            "With exceptions 12 is inside Active 198",
          ]}
        />
        <Sub>With exceptions — the 12</Sub>
        <Table
          head={["Status", "Count", "Example"]}
          rows={[
            ["Incomplete", "5", "Talia Brennan · NUR 221 · due Oct 4"],
            ["Unsuccessful — nursing", "4", "Beckett Lyle · NUR 211"],
            ["Withdrawal in process", "2", "Cole Bassett · Started Sep 4"],
            ["Unsuccessful — academic", "1", "Errol Mbeki · SPH 106"],
          ]}
        />
        <P>The same 12 as the Dashboard&rsquo;s With exceptions card.</P>
        <Sub>Not studying — the 14</Sub>
        <Table
          head={["Kind", "Count", "Example"]}
          rows={[
            ["Awaiting placement", "8", "Freya Lindengard · Cohort —"],
            ["Left", "6", "Georgia Pemberton · Left 1226 ADN · Martin · Semester 4"],
          ]}
        />
        <P>There is no All tab: Active, Graduated and Not studying together hold everyone.</P>
      </Section>

      <Section id="s1-filters" n="1.3" title="Filters">
        <Table
          head={["Filter", "Options"]}
          rows={[
            ["Search name or ID", "e.g. Talia, 20264007"],
            ["Program", "Any · ADN · PN"],
            ["Track", "Any · Embedded · Mobility/Transition · Stand-Alone · Traditional"],
            ["Site", "Any · Bibb · Martin"],
            ["Cohort", "Any · each of the 12 cohorts"],
          ]}
        />
        <P>The tab counts are totals — they do not change with a filter.</P>
      </Section>

      <Section id="s1-table" n="1.4" title="The table">
        <Table
          head={["Column", "Shows", "Example"]}
          rows={[
            ["Student", "Last name, first name · ID", "Brennan, Talia · 20264007"],
            ["Program", "Program and track", "ADN · Traditional"],
            ["Cohort", "The cohort", "1226 ADN · Traditional · Martin · p.m."],
            ["Semester", "The college's semester number", "5 · Bridge · —"],
            ["Entry", "How they joined", "Original intake · Reinstated Sem 2"],
            ["Status", "Badge, and a short note", "Incomplete · NUR 221 · due Oct 4"],
          ]}
        />
      </Section>

      <Section id="s1-values" n="1.5" title="Special values">
        <Table
          head={["Where", "Value", "Meaning"]}
          rows={[
            ["Cohort", "—", "Awaiting placement — not in a cohort yet"],
            ["Cohort", "Left 0526 PN · Bibb · Semester 2", "Which cohort and semester they left"],
            ["Semester", "Bridge", "Mobility/Transition, on NUR 209"],
            ["Semester", "—", "Graduated, or no cohort"],
            ["Entry", "Reinstated · Sem 2", "Came back from another cohort into semester 2"],
            ["Status", "Awaiting placement", "Admitted, not placed"],
          ]}
        />
      </Section>

      <Section id="s1-qa" n="1.6" title="Questions">
        <QA
          items={[
            { q: "Why is the name last name first?", a: <p>The client&rsquo;s sheets are sorted by last name. The profile shows it the normal way.</p> },
            { q: "Where do the Awaiting placement students go next?", a: <p>Into a cohort, through Cohorts → Add students → Original intake.</p> },
            { q: "Where do the students who left go next?", a: <p>They appear in Cohorts → Add students → Reinstated joiner, ready to come back.</p> },
          ]}
        />
      </Section>

      {/* ══ 2 STUDENT PROFILE ══════════════════════════════════════════ */}
      <Chapter id="s-profile" n={2} title="Student profile" lead="One student's whole story." where="Student list → row · #/students/20264007" />

      <Section id="s2-header" n="2.1" title="Header" lead="Example: Talia Brennan.">
        <Table
          head={["Part", "Example"]}
          rows={[
            ["Initials", "TB"],
            ["Name", "Talia Brennan"],
            ["ID · program · track · site", "20264007 · ADN · Traditional · Martin"],
            ["Status badge", "Incomplete"],
            ["Reinstated tag (when it applies)", "Reinstated Sem 2"],
          ]}
        />
        <Points
          items={[
            <><B>Record a change</B> — the one main button.</>,
            <><B>⋯</B> — Edit student details · Open in Progression Tracker · Print record.</>,
          ]}
        />
      </Section>

      <Section id="s2-cards" n="2.2" title="Three cards">
        <Table
          head={["Student", "Position", "Started", "Completion"]}
          rows={[
            ["Talia — active", "Semester 5 · 1226 ADN · Graduate", "Summer 2025 · first term in this cohort", "Expected Fall 2026"],
            ["Corinne — reinstated", "Semester 4", "Spring 2026 · joined at semester 2", "Expected Spring 2027"],
            ["Percival — graduated", "Complete", "Summer 2024", "Completed May 9, 2025 · actual"],
            ["Left", "left in semester 4", "—", "no longer applies"],
            ["Not yet assigned", "Not assigned · not yet assigned to a cohort", "not yet assigned", "—"],
          ]}
        />
        <P>Position links to the cohort. It turns orange when the student has a problem.</P>
      </Section>

      <Section id="s2-overview" n="2.3" title="Overview tab" lead="Four parts, top to bottom.">
        <Steps
          items={[
            <><B>Problem banner</B> — only when there is one: Incomplete · NUR 221 · due Oct 4.</>,
            <><B>Program journey</B> — one dot per semester, the current one marked NOW, the terms under each (Summer 2025 … Fall 2026). Mobility starts with the bridge.</>,
            <><B>Student card</B> — ID, program, track, site, sitting, personal email (&ldquo;for the six-month employment survey&rdquo;).</>,
            <><B>Cohort placement card</B> — current cohort, how they joined, original cohort (reinstated only), expected completion, census date.</>,
          ]}
        />
        <Table
          head={["Journey dot", "Meaning"]}
          rows={[
            ["Filled", "Done"],
            ["Filled + NOW", "The semester they are in"],
            ["Dashed, ahead", "Not reached yet"],
            ["Dashed, before", "Reinstated — ran before they joined"],
            ["Red-edged", "Where they left"],
          ]}
        />
      </Section>

      <Section id="s2-timeline" n="2.4" title="Timeline & Cohort History" lead="What happened, and when — one card per cohort, oldest first.">
        <Sub>A normal student — Talia</Sub>
        <Calc
          lines={[
            "1226 ADN                               [ORIGINAL COHORT] [CURRENT COHORT]",
            "Joined the cohort       Semester 1 · Summer 2025        Jun 3, 2025",
            "Advanced to semester 2  Fall 2025                       Aug 27, 2025",
            "…",
            "Advanced to semester 5  Fall 2026                       Aug 27, 2026",
            "Incomplete              NUR 221 · due Oct 4",
          ]}
        />
        <Sub>A reinstated student — Corinne, two cards</Sub>
        <Calc
          lines={[
            "0526 ADN · Martin                      [ORIGINAL COHORT]",
            "  Ran before Easy Cohort, so the events inside it were never recorded.",
            "",
            "   ── Reinstated into semester 2 ──",
            "",
            "0527 ADN · Traditional                 [CURRENT COHORT]",
            "Reinstated into this cohort  Entered at semester 2 · Spring 2026",
            "Advanced to semester 3       Summer 2026",
            "Advanced to semester 4       Fall 2026",
          ]}
        />
        <Table
          head={["Badge", "Meaning"]}
          rows={[
            ["Original cohort", "Where they started — their completion counts here"],
            ["Current cohort", "Where they study now"],
            ["Graduating cohort", "Where they graduated"],
          ]}
        />
        <P>A Mobility student&rsquo;s first event reads &ldquo;The bridge · Summer 2024&rdquo;, then &ldquo;Advanced to semester 4&rdquo;.</P>
      </Section>

      <Section id="s2-grades" n="2.5" title="Course & Grade Progress" lead="Every course of their program, semester by semester.">
        <Table
          head={["At the top", "Talia"]}
          rows={[
            ["Credits earned", "56 / 66"],
            ["Courses passed", "12 / 14"],
            ["To resolve", "1"],
          ]}
        />
        <Points
          items={[
            "One box per semester, with a summary on the right — “3/3 passed · 14 cr”, or a badge such as Incomplete.",
            "The semester with a problem, or the one running, opens by itself.",
            "Inside: Course · Credits · Pass mark (nursing 75%, academic 70%) · Grade.",
          ]}
        />
        <Table
          head={["Grade", "Meaning"]}
          rows={[
            ["A · B · C", "Passed"],
            ["D (red row)", "Failed"],
            ["I", "Incomplete"],
            ["W", "Withdrew from the course"],
            ["E", "Exempt — NUR 209"],
            ["In progress", "The semester is running"],
            ["Not yet taken", "Not reached"],
            ["Completed before this cohort", "Reinstated — done in the earlier cohort"],
          ]}
        />
        <P>When a student has withdrawn from courses in two different semesters, an orange note appears: &ldquo;Two course withdrawals, in separate semesters&rdquo; — the handbook calls this non-progression.</P>
      </Section>

      <Section id="s2-sources" n="2.6" title="Where it comes from">
        <Table
          head={["On the profile", "Written on"]}
          rows={[
            ["Name, ID, email", "Students → Add student / Edit student"],
            ["Cohort, how they joined", "Cohorts → Add students"],
            ["Status, banner, timeline events", "Record a change"],
            ["Journey, cards", "The cohort's intake term and semester"],
            ["Course list", "Setup → Programs"],
            ["Grades", "Progression Tracker"],
          ]}
        />
      </Section>

      <Section id="s2-qa" n="2.7" title="Questions">
        <QA
          items={[
            { q: "Can grades be edited on the profile?", a: <p>No. Only in the Tracker. The profile shows them.</p> },
            { q: "Why does a reinstated student have two cohort cards?", a: <p>They belonged to two cohorts. The first one still owns their completion.</p> },
            { q: "Why is the original cohort card sometimes empty?", a: <p>That cohort ran before the app, so nothing was recorded inside it. The link is kept because it owns their completion.</p> },
            { q: "Where do timeline dates come from?", a: <p>From the cohort&rsquo;s term calendar — Spring starts Jan 8, Summer Jun 3, Fall Aug 27 — and from each recorded change.</p> },
          ]}
        />
      </Section>

      {/* ══ 3 RECORD A CHANGE ══════════════════════════════════════════ */}
      <Chapter id="s-change" n={3} title="Record a change" lead="Where anything that happens to a student is written down." where="Student profile → Record a change · #/students/:id/record" />

      <Section id="s3-count" n="3.1" title={'"8 of 12"'} lead="There are twelve things that can be recorded. Not every one applies to every student.">
        <P>The page says, for this student: <B>&ldquo;8 of 12 can happen right now. The rest say why not.&rdquo;</B></P>
        <Points
          items={[
            "The ones that apply can be clicked.",
            "The others are grey, with the reason underneath — for example: “No withdrawal is in process for this student.”",
          ]}
        />
      </Section>

      <Section id="s3-actions" n="3.2" title="The twelve actions">
        <Sub>Grades and coursework</Sub>
        <Table
          head={["Action", "When", "Status becomes"]}
          rows={[
            ["Mark unsuccessful — nursing course", "Failed a nursing course", "Unsuccessful — nursing"],
            ["Mark unsuccessful — academic course", "Failed an academic course", "Unsuccessful — academic"],
            ["Record Incomplete", "Work not finished; a due date is set", "Incomplete"],
            ["Resolve Incomplete", "The work is done — Passed or Not passed", "Active, or Unsuccessful"],
            ["Apply grade appeal outcome", "An appeal on a failing grade — Upheld or Denied", "—"],
          ]}
        />
        <Sub>Leaving the program</Sub>
        <Table
          head={["Action", "When", "Status becomes"]}
          rows={[
            ["Start withdrawal", "The student says they are leaving", "Withdrawal in process"],
            ["Complete withdrawal", "The paperwork is done", "Withdrew"],
            ["Opt out — temporary", "A break, with a return term", "Opted out — temporarily"],
            ["Opt out — permanent", "Not coming back", "Opted out — permanently"],
          ]}
        />
        <Sub>Moving between cohorts</Sub>
        <Table
          head={["Action", "When", "Status becomes"]}
          rows={[
            ["Reinstate student", "Coming back — pick the cohort and semester", "Reinstated"],
            ["Transfer cohort", "Move an active student to another cohort", "—"],
            ["Graduate student", "Graduate one student, from the last semester", "Graduated"],
          ]}
        />
      </Section>

      <Section id="s3-who" n="3.3" title="Who can have what" lead="Worked out from the student, every time the page opens.">
        <Table
          head={["Student", "Where they are", "Count", "What they can have"]}
          rows={[
            ["Ferdinand Achebe", "Active, semester 5", "8 of 12", "Fail ×2 · Incomplete · Start withdrawal · Opt out ×2 · Transfer · Graduate"],
            ["Talia Brennan", "Incomplete, semester 5", "8 of 12", "Same, with Resolve Incomplete instead of Record Incomplete"],
            ["Beckett Lyle", "Failed nursing, semester 4", "8 of 12", "Adds Grade appeal; no Graduate (not the last semester)"],
            ["Cole Bassett", "Withdrawal in process", "4 of 12", "Fail ×2 · Incomplete · Complete withdrawal"],
            ["Marcus Teague", "Withdrew", "1 of 12", "Reinstate"],
            ["Priya Nandan", "Opted out — temporarily", "1 of 12", "Reinstate"],
            ["Georgia Pemberton", "Failed and left", "2 of 12", "Reinstate · Grade appeal"],
            ["Freya Lindengard", "Awaiting placement", "0 of 12", "“Nothing applies until they are placed in a cohort.”"],
            ["Nial Achebe", "Graduated", "0 of 12", "“Nothing more can be recorded — they have graduated.”"],
          ]}
        />
        <Calc
          lines={[
            "In a cohort, studying      →  about 8",
            "Withdrawal in process      →  4",
            "Left                       →  1–2   (reinstate)",
            "Not placed / graduated     →  0",
          ]}
        />
      </Section>

      <Section id="s3-form" n="3.4" title="Filling one in">
        <Steps
          items={[
            "Click an action on the left. Its form opens on the right.",
            <>Fill its own fields, plus <B>Effective date</B> and <B>Reason</B> — both are needed for every action.</>,
            <>Read <B>What this will do</B> — the change to the student and to the cohort.</>,
            <>Click <B>Record change</B>. A popup — &ldquo;Record this change?&rdquo; — shows before → after. Confirm.</>,
            "The profile opens with a message naming what was recorded.",
          ]}
        />
        <Table
          head={["Action", "Its own fields"]}
          rows={[
            ["Mark unsuccessful", "Course — only this semester's"],
            ["Record Incomplete", "Course · Resolution deadline"],
            ["Resolve Incomplete", "Outcome — Passed / Not passed"],
            ["Grade appeal", "Appeal outcome — Upheld / Denied"],
            ["Opt out — temporary", "Intended return term"],
            ["Reinstate student", "Reinstate into (cohort) · Entering at semester"],
            ["Transfer cohort", "Transfer to (cohort)"],
            ["Graduate student", "Completion date · On time / Late"],
            ["Start / Complete withdrawal, Opt out — permanent", "None"],
          ]}
        />
        <P>&ldquo;Nothing here can be undone — a correction afterwards is a new event.&rdquo;</P>
      </Section>

      <Section id="s3-withdraw" n="3.5" title="Example — a withdrawal" lead="Two steps on two days, because the paperwork takes time.">
        <Calc
          lines={[
            "Step 1  START      →  Withdrawal in process   (still on the roster)",
            "Step 2  COMPLETE   →  Withdrew                (off the roster)",
          ]}
        />
        <Sub>Step 1 — Cole says he is leaving (Sep 4)</Sub>
        <Steps
          items={[
            "Students → Cole Bassett → Record a change → Start withdrawal.",
            "Effective date, reason → Record change.",
          ]}
        />
        <Points
          items={[
            "Status: Withdrawal in process. Still Active, and counted under With exceptions.",
            "Dashboard → Needs attention: “2 withdrawals in process are awaiting a final status”.",
            "Advance page → Not advancing: “Finish or cancel it first”.",
          ]}
        />
        <Sub>Step 2 — the paperwork is done</Sub>
        <Steps
          items={["Cole → Record a change → Complete withdrawal → Record change."]}
        />
        <Points
          items={[
            "Status: Withdrew. Off the roster; Active −1.",
            "Student list → Not studying.",
            "Cohorts → Add students → Reinstated joiner lists him, ready to come back.",
            "The census does not change — it was frozen.",
          ]}
        />
        <P>Complete withdrawal is grey until a withdrawal has been started.</P>
      </Section>

      <Section id="s3-qa" n="3.6" title="Questions">
        <QA
          items={[
            { q: "Why do some actions show as grey instead of being hidden?", a: <p>So staff can see every action exists, and learn why it does not apply right now.</p> },
            { q: "Graduate student here, or Graduate cohort?", a: <p>Graduate cohort graduates the whole class at once. Graduate student is for one person.</p> },
            { q: "Reinstate here, or Add students on the cohort?", a: <p>Both work. The profile is for one student; Add students can take several at once.</p> },
            { q: "Does Transfer cohort change whose completion they count for?", a: <p>No. Completion stays with the cohort they started in.</p> },
          ]}
        />
      </Section>

      {/* ══ 4 ADD STUDENT ══════════════════════════════════════════════ */}
      <Chapter id="s-add" n={4} title="Add student" lead="Creates a new student — the person. Putting them in a cohort can come later." where="Students → + Add student · #/students/new" />

      <Section id="s4-what" n="4.1" title="Person, not placement">
        <Table
          head={["Screen", "Does"]}
          rows={[
            ["Students → Add student", "Creates the person — name, number, email"],
            ["Cohorts → Add students", "Puts people into a cohort"],
          ]}
        />
        <P>The usual route: create the student with no cohort (&ldquo;Not yet assigned to a cohort&rdquo;), then place them from the cohort with Add students → Original intake.</P>
      </Section>

      <Section id="s4-cards" n="4.2" title="The four cards">
        <Table
          head={["Card", "Field", "Required", "Rule"]}
          rows={[
            ["Name", "First name", "Yes", "—"],
            ["", "Last name", "Yes", "Lists show “Lindengard, Freya” — sorted by last name"],
            ["Student number", "Student number", "Yes", "Eight digits, numbers only (Betty, 2026-10-01). Anything else is blocked — “Must be 8 digits, numbers only.” A number already used is blocked too — “Already used by Talia Brennan.”"],
            ["Contact", "Personal email", "No", "Their own email, not the college one. A malformed address is blocked. Used for the six-month survey"],
            ["Placement", "Cohort", "No", "Not yet assigned to a cohort, or one of the running cohorts"],
            ["", "Program", "No", "Not decided · ADN · PN — only when no cohort is chosen"],
          ]}
        />
        <Points
          items={[
            "Choosing a cohort locks the program to it (“Set by the cohort”) and shows its site, sitting, the semester they join at and its intake term.",
            <>The right side is headed <B>Student status</B>. The student preview appears once a name is typed — there is no &ldquo;New student&rdquo; placeholder card.</>,
            <>No cohort: &ldquo;Not yet assigned to a cohort — This student will remain unassigned until they are added to a cohort.&rdquo;</>,
            <>A cohort: &ldquo;Added to the roster at semester 1 as original intake, so census goes from 16 to 17.&rdquo; Past that cohort&rsquo;s census date an orange warning says it raises a frozen figure — it warns, it does not block, same as Cohorts → Add students → Original intake.</>,
          ]}
        />
      </Section>

      <Section id="s4-save" n="4.3" title="Saving">
        <Steps
          items={[
            <>Click <B>Add student</B> — it stays grey until it has them: &ldquo;First name, last name and student number are required.&rdquo;</>,
            <>Popup: <B>&ldquo;Add this student?&rdquo;</B> — &ldquo;A student number is typed once and lived with. Check it before the record is made.&rdquo;</>,
            <>Confirm. The student is really added (this session only — a reload brings back the demo set), and the list opens on their tab.</>,
            <>No cohort: <B>Not studying</B> tab, status <B>Awaiting placement</B>, Cohort cell &ldquo;—&rdquo;.</>,
            <>A cohort: <B>Active</B> tab and that cohort&rsquo;s Roster, as <B>Original intake</B>. The cohort&rsquo;s census goes +1 and its Active students +1.</>,
          ]}
        />
        <P>Editing: profile → ⋯ → Edit student details. The same page; button Save changes.</P>
      </Section>

      <Section id="s4-steps" n="4.4" title="Betty's steps — a new admission">
        <Steps
          items={[
            "Students → + Add student.",
            "First name, last name.",
            "Student number.",
            "Personal email, if known.",
            "Cohort: Not yet assigned to a cohort · Program: ADN.",
            "Add student → confirm.",
            "When the cohort is ready: Cohorts → the cohort → Add students → Original intake → tick the student.",
          ]}
        />
      </Section>

      <Section id="s4-qa" n="4.5" title="Questions">
        <QA
          items={[
            { q: "Can a student be created with no cohort?", a: <p>Yes. At go-live that is how everyone starts (client question 8).</p> },
            { q: "What if two students are given the same number?", a: <p>It is blocked as it is typed. Two students sharing a number cannot be untangled later.</p> },
            { q: "Why two name fields?", a: <p>Every list sorts by last name. Guessing the last name from one field would guess the sort order.</p> },
            { q: "Is the personal email required?", a: <p>No — but the six-month employment survey after graduation needs it.</p> },
          ]}
        />
      </Section>

      {/* ══ 5 WORDS ═════════════════════════════════════════════════════ */}
      <Section id="s-words" n={5} title="Words">
        <Words
          items={[
            ["Status", "Where the whole student stands right now. One at a time."],
            ["Active", "In a running cohort and has not left."],
            ["With exceptions", "Active, with a problem — Incomplete, a failed course, or a withdrawal in process."],
            ["Not studying", "Not active and not graduated — left, or not yet placed."],
            ["Awaiting placement", "Admitted, not in a cohort yet."],
            ["Original intake", "In the cohort from the start."],
            ["Reinstated", "Came back from an earlier cohort."],
            ["Record a change", "The one place a status is changed."],
            ["Effective date", "The day a change takes effect."],
          ]}
        />
      </Section>
    </Guide>
  );
}

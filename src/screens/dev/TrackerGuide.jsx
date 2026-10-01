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
   DEVELOPER GUIDE — PROGRESSION TRACKER

   🆕 REWRITTEN 2026-09-29 — Dinesh. The English version of
   docs/Final-Explanation/Progression-Tracker (inprogresstracker.md +
   graduatedtracker.md), in the explain.jsx shape. One page for both views,
   because they are one screen with a switch at the top.

   Labels and figures were read off the running app on 2026-09-29 — 0527 ADN
   for In progress, 0825 PN Bibb for Graduated. If this page and the Tracker
   disagree, the Tracker is right and this page is out of date.
   ========================================================================= */

const CONTENTS = [
  ["tr-what", "What it is"],
  ["tr-views", "Two views"],
  ["tr-top", "Top of the page"],
  ["tr-grid", "The grid"],
  ["tr-grade", "Entering a grade"],
  ["tr-save", "Saving"],
  ["tr-colour", "Row colour and Notes"],
  ["tr-bulk", "Bulk entry"],
  ["tr-filter", "Status filter"],
  ["tr-nclex", "Graduated — NCLEX"],
  ["tr-flow", "Where it goes"],
  ["tr-words", "Words"],
  ["tr-qa", "Questions"],
];

export default function TrackerGuide() {
  return (
    <Guide contents={CONTENTS}>
      <OneLine
        who={[
          ["Who uses it", "Secretaries · Betty"],
          ["When", "Every day, and at the end of each semester"],
          ["Changes anything?", "Yes — grades, and NCLEX results"],
        ]}
      >
        The college&rsquo;s grade spreadsheet, inside the app. One row per
        student, one column per course, one grade per cell.
      </OneLine>

      {/* ── 1 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-what"
        n={1}
        title="What it is"
        lead="Today Betty keeps an Excel sheet for every cohort. It looks like this:"
      >
        <Calc
          lines={[
            "              NUR 112   BIO 201   NUR 113",
            "Chidi            A         B         A",
            "Cole             B         A         D      ← failed",
            "Iris             A         A         I      ← not finished",
          ]}
        />
        <Points
          items={[
            <><b className="text-ink">Row</b> = a student</>,
            <><b className="text-ink">Column</b> = a course</>,
            <><b className="text-ink">Cell</b> = the grade</>,
          ]}
        />
        <Key>The Progression Tracker is that sheet, inside the app. That is all it is.</Key>
      </Section>

      {/* ── 2 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-views"
        n={2}
        title="Two views"
        lead="A switch at the top: In progress | Graduated."
      >
        <Table
          head={["", "In progress", "Graduated"]}
          rows={[
            ["Which cohorts", "Still studying", "Finished"],
            ["Grades", "Can be typed", "Read only — a record"],
            ["Extra column", "—", "NCLEX result"],
            ["Buttons", "Full view · Print · Bulk entry", "Full view · Print"],
            ["Example", "0527 ADN Traditional · Semester 4 of 5", "0825 PN Bibb · graduated Aug 8, 2025"],
          ]}
        />
        <P>
          On Graduated, the header says it plainly: <b className="text-ink">&ldquo;Graduated — grades are a record, NCLEX results can be added.&rdquo;</b>
        </P>
      </Section>

      {/* ── 3 ─────────────────────────────────────────────────────────── */}
      <Section id="tr-top" n={3} title="Top of the page">
        <Sub>Header</Sub>
        <Points
          items={[
            <>Title <b className="text-ink">Progression Tracker</b>, and under it the cohort: <b className="text-ink">0527 ADN Traditional · Martin · a.m. · Semester 4 of 5</b>.</>,
            <>Right side: <b className="text-ink">Full view</b> (the grid fills the screen, Esc closes it) · <b className="text-ink">Print</b> · <b className="text-ink">Bulk entry</b> (In progress only).</>,
          ]}
        />
        <Sub>The control row, left to right</Sub>
        <Steps
          items={[
            <><b className="text-ink">In progress | Graduated</b> — which kind of cohort.</>,
            <><b className="text-ink">Cohort selector</b> — pick one cohort. Example: 0527 ADN Traditional · Martin · a.m.</>,
            <><b className="text-ink">Status filter</b> — &ldquo;Everyone · 36 students&rdquo;, or one status only.</>,
            <><b className="text-ink">Counts</b> — 36 students · 14 courses.</>,
          ]}
        />
      </Section>

      {/* ── 4 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-grid"
        n={4}
        title="The grid"
        lead="Students down the side, every course of the program across the top, grouped by semester."
      >
        <Table
          head={["Part", "What it shows", "Example"]}
          rows={[
            ["Student column", "ID and name, last name first", "20274588 · Achterberg, Yannick"],
            ["Semester groups", "Courses grouped under their semester", "SEM 1 · SEM 2 · … · SEM 5"],
            ["Current semester", "Highlighted, marked NOW", "SEM 4 · NOW"],
            ["Course heading", "Code, and the pass mark under it", "NUR 112 · 75%  /  BIO 201 · 70%"],
            ["Cells", "The grade for that student in that course", "A · B · C · W"],
            ["Notes column", "The student's status in words", "Withdrawal in process · Started Sep 4"],
          ]}
        />
        <Points
          items={[
            "Semesters the cohort has not reached yet are empty.",
            <>A reinstated student has <b className="text-ink">—</b> in the semesters before they joined. Notes says: <b className="text-ink">Reinstated · Entered at semester 2</b>.</>,
            <>A Mobility/Transition cohort starts with the bridge: <b className="text-ink">On the bridge · NUR 209</b>, then Semester 4 and 5.</>,
          ]}
        />
      </Section>

      {/* ── 5 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-grade"
        n={5}
        title="Entering a grade"
        lead="It works like Excel."
      >
        <Steps
          items={[
            "Click a cell, or move to it with the arrow keys.",
            "Type a letter.",
            "Press Enter — the cursor moves down to the next student.",
            <>Click <b className="text-ink">Save changes</b> when done.</>,
          ]}
        />
        <Sub>What can be typed</Sub>
        <Table
          head={["Type", "Shows", "Meaning"]}
          rows={[
            ["A · B · C", "A · B · C", "Passed"],
            ["D · F", "D · F (red)", "Failed"],
            ["I", "I", "Incomplete — work not finished; usually about 30 days to finish"],
            ["W", "W", "Withdrew from this one course. Still in the program"],
            ["V", "✓", "Passed a course that has no letter grade"],
            ["E", "E", "Exempt — only in NUR 209, for Mobility/Transition students who do not need it"],
          ]}
        />
        <Key>
          Pass mark: nursing courses (NUR) 75%, every other course 70%. The
          college turns the mark into the letter — the app stores the letter.
        </Key>
      </Section>

      {/* ── 6 ─────────────────────────────────────────────────────────── */}
      <Section id="tr-save" n={6} title="Saving">
        <Points
          items={[
            <>As soon as one grade is typed, a bar appears: <b className="text-ink">&ldquo;3 unsaved&rdquo;</b> · <b className="text-ink">Discard</b> · <b className="text-ink">Save changes</b>.</>,
            "Each unsaved cell is marked in the grid.",
            "Save changes writes them all at once. Discard throws them away.",
            "The bar is only there when there is something to save.",
          ]}
        />
      </Section>

      {/* ── 7 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-colour"
        n={7}
        title="Row colour and Notes"
        lead="A coloured row means the student has a problem. The colour comes from the student's STATUS — not from a grade."
      >
        <Table
          head={["", "Grade", "Status"]}
          rows={[
            ["About", "One course", "The whole student, right now"],
            ["Where it is set", "Tracker cell", "Student profile → Record a change"],
            ["What you see", "The letter in the cell (D / F in red)", "Row colour + the word in Notes"],
          ]}
        />
        <Sub>Example — Cole fails NUR 211</Sub>
        <Steps
          items={[
            <>In the Tracker, Betty types <b className="text-ink">D</b> in Cole&rsquo;s NUR 211 cell. The cell shows a red D. The row stays white.</>,
            <>On Cole&rsquo;s profile, Betty uses <b className="text-ink">Record a change → Mark unsuccessful — nursing course</b>.</>,
            <>Now the row turns colour, and Notes says <b className="text-ink">Unsuccessful — nursing</b>.</>,
          ]}
        />
        <Points
          items={[
            <>Notes is never typed. It fills itself from the status. A student with no problem shows <b className="text-ink">—</b>.</>,
            "Hovering the Notes cell shows an arrow that opens Record a change for that student.",
            "Why a word as well as a colour: a printed page may be black and white — the word still shows.",
          ]}
        />
      </Section>

      {/* ── 8 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-bulk"
        n={8}
        title="Bulk entry"
        lead="At the end of a semester the faculty hands over one course's marks for the whole cohort. Bulk entry types them in without the mouse."
      >
        <Steps
          items={[
            <>Click <b className="text-ink">Bulk entry</b>. One course column is selected; the others dim.</>,
            <>Type <b className="text-ink">A</b> Enter <b className="text-ink">B</b> Enter <b className="text-ink">C</b> Enter … — each Enter moves to the next student.</>,
            <>A bar counts down: <b className="text-ink">&ldquo;NUR 211 · 24 left of 34&rdquo;</b>, until <b className="text-ink">&ldquo;Column complete&rdquo;</b>.</>,
            <><b className="text-ink">Next course</b> moves to the next column. <b className="text-ink">Done</b> leaves bulk mode.</>,
            <>Click <b className="text-ink">Save changes</b>.</>,
          ]}
        />
        <P>Students who have left the cohort are not counted, so &ldquo;of 34&rdquo; can be less than the 36 on the roster.</P>
      </Section>

      {/* ── 9 ─────────────────────────────────────────────────────────── */}
      <Section
        id="tr-filter"
        n={9}
        title="Status filter"
        lead="Shows everyone, or only the students with one status."
      >
        <Points
          items={[
            <>Default: <b className="text-ink">Everyone · 36 students</b>.</>,
            "All eight statuses are always listed, each with a count — including the ones at zero (“Withdrew · none”). The list never changes from cohort to cohort, so staff can learn it.",
            "While a filter is on, the counts say how many are hidden — a hidden student is never silent.",
          ]}
        />
      </Section>

      {/* ── 10 ────────────────────────────────────────────────────────── */}
      <Section
        id="tr-nclex"
        n={10}
        title="Graduated — NCLEX"
        lead="On a graduated cohort the grades are fixed. The one thing Betty adds is each graduate's NCLEX result."
      >
        <Sub>What NCLEX is</Sub>
        <Points
          items={[
            "The national nursing licence exam, taken after graduation.",
            "Pass it and the graduate can work as a nurse. Fail it and they can sit it again.",
            "Once passed, it is not taken again.",
          ]}
        />
        <Sub>Why the column exists</Sub>
        <P>
          The accreditor (ACEN) asks for the <b className="text-ink">first-time pass rate</b> — of the
          graduates who sat the exam, how many passed on the first attempt. The
          target is 80% or more. Betty asked for the result to live with the
          cohort (design review, question 3).
        </P>
        <Sub>Entering a result</Sub>
        <Steps
          items={[
            <>Switch to <b className="text-ink">Graduated</b> and pick the cohort.</>,
            <>Click the student&rsquo;s cell in the <b className="text-ink">NCLEX</b> column.</>,
            <>Choose from the list: <b className="text-ink">No result yet</b> · <b className="text-ink">P – 1st attempt</b>, P – 2nd … · <b className="text-ink">F – 1st attempt</b>, F – 2nd …</>,
            <>The cell shows <b className="text-ink">P – 1st</b>. Click <b className="text-ink">Save changes</b>.</>,
          ]}
        />
        <Table
          head={["Cell", "Meaning"]}
          rows={[
            ["P – 1st", "Passed first time — the only result that counts toward the rate"],
            ["P – 2nd", "Failed once, passed on the second attempt"],
            ["F – 1st", "Failed the first attempt (shown in red)"],
            ["—", "No result yet"],
          ]}
        />
        <P>Only the latest result is entered. &ldquo;P – 3rd&rdquo; already says the first two were fails.</P>
        <Sub>The line above the grid — counted, never typed</Sub>
        <Calc
          lines={[
            "NCLEX · First-time pass 92% · 11 of 12 with a result · 2 no result yet",
            "",
            "P – 1st            11",
            "With a result      12",
            "Rate               11 ÷ 12 = 92%",
            "No result yet       2   (not counted either way)",
          ]}
        />
      </Section>

      {/* ── 11 ────────────────────────────────────────────────────────── */}
      <Section
        id="tr-flow"
        n={11}
        title="Where it goes"
        lead="The Tracker is the one place grades and NCLEX results are typed. Everything else reads them."
      >
        <Table
          head={["Typed here", "Read by"]}
          rows={[
            ["Grades", "Student profile → Course & Grade Progress"],
            ["NCLEX results", "Cohort page → NCLEX card · Dashboard → Needs attention · Reports → Cohort outcomes · Reports → ACEN"],
          ]}
        />
        <Key>
          One place to type each figure. If NCLEX could also be typed on the
          cohort page, there would be two numbers and no way to know which is
          right.
        </Key>
        <P>What the Tracker does not change: a student&rsquo;s status. That is Record a change on the student&rsquo;s profile.</P>
      </Section>

      {/* ── 12 ────────────────────────────────────────────────────────── */}
      <Section id="tr-words" n={12} title="Words">
        <Words
          items={[
            ["Grade", "The result of one student in one course — a letter."],
            ["Status", "Where the whole student stands right now — Active, Incomplete, Withdrew…"],
            ["Incomplete (I)", "Work not finished. Resolves to a grade, usually within about 30 days."],
            ["W", "Withdrew from one course. Not the same as the status Withdrew, which means leaving the program."],
            ["Exempt (E)", "Does not need NUR 209. Mobility/Transition students only."],
            ["NCLEX", "The licence exam after graduation."],
            ["First-time pass rate", "P – 1st ÷ graduates with a result."],
            ["Bridge", "NUR 209 — the first term of a Mobility/Transition cohort, with no semester number."],
          ]}
        />
      </Section>

      {/* ── 13 ────────────────────────────────────────────────────────── */}
      <Section id="tr-qa" n={13} title="Questions" lead="What the team is likely to ask, and the answer.">
        <QA
          items={[
            {
              q: "Who uses this screen?",
              a: <p>The secretaries, every day, and Betty at the end of each semester. It replaces the Excel sheet they keep today.</p>,
            },
            {
              q: "Does typing D in a cell change the row colour?",
              a: <p>No. The row colour comes from the student&rsquo;s status. The grade is about one course; the status is about the whole student. Betty changes the status on the profile with Record a change.</p>,
            },
            {
              q: "Is the Notes column typed?",
              a: <p>No. It shows the status in words, automatically. There is nowhere to type in it.</p>,
            },
            {
              q: "What is the difference between W and Withdrew?",
              a: <p>W is one course — the student dropped that course but stays in the program. Withdrew is a status — the student left the program.</p>,
            },
            {
              q: "What happens if someone leaves without saving?",
              a: <p>The bar shows how many changes are unsaved, and each changed cell is marked. Nothing is written until Save changes.</p>,
            },
            {
              q: "Can grades be changed on a graduated cohort?",
              a: <p>No. They are a record. Only the NCLEX column can be filled in.</p>,
            },
            {
              q: "Why a list for NCLEX instead of typing?",
              a: <p>A result has two parts — pass or fail, and which attempt. One choice from a list sets both.</p>,
            },
            {
              q: "Why does only P – 1st count toward the rate?",
              a: <p>ACEN asks for the first-time pass rate. A student who passed on the second attempt passed, but not first time.</p>,
            },
            {
              q: "Are graduates with no result counted in the rate?",
              a: <p>No. The rate is over graduates who have a result. Those without one are shown separately — &ldquo;2 no result yet&rdquo;.</p>,
            },
            {
              q: "Can NCLEX be entered on the cohort page?",
              a: <p>No. Only in the Tracker. The cohort page, the Dashboard and the reports all count from what is typed here.</p>,
            },
            {
              q: "Why is the pass mark shown under every course?",
              a: <p>Because it differs — 75% for nursing courses, 70% for the rest — and the person typing needs it in front of them.</p>,
            },
            {
              q: "Why does the status filter list statuses nobody has?",
              a: <p>So the list is the same for every cohort and can be learned. &ldquo;Withdrew · none&rdquo; is an answer, not noise.</p>,
            },
          ]}
        />
      </Section>
    </Guide>
  );
}

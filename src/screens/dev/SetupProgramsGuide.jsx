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
   DEVELOPER GUIDE — SETUP › PROGRAMS

   🆕 REWRITTEN 2026-09-29 — Dinesh. Grouped explain.jsx shape:

     0 Basics · 1 Programs list · 2 Program page · 3 Edit a semester ·
     4 New / Edit program · 5 Where it is used · 6 Words

   Every screen and message was opened and read in the running app on
   2026-09-29, including a real semester edit (ADN Traditional semester 3,
   SPH 106 removed) to see the confirm, the impact and the new version. If
   this page and the app disagree, the app is right.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const GROUPS = [
  {
    id: "p-basics",
    n: 0,
    label: "Basics",
    items: [
      ["p0-what", "What a program is"],
      ["p0-five", "The five programs"],
      ["p0-shared", "Shared course lists"],
      ["p0-exit", "Exit points"],
      ["p0-mobility", "Mobility/Transition is different"],
    ],
  },
  {
    id: "p-list",
    n: 1,
    label: "Programs list",
    items: [
      ["p1-columns", "The table"],
      ["p1-strip", "The semester strip"],
      ["p1-qa", "Questions"],
    ],
  },
  {
    id: "p-page",
    n: 2,
    label: "Program page",
    items: [
      ["p2-header", "Header and cards"],
      ["p2-curriculum", "Curriculum tab"],
      ["p2-mobility", "The Mobility page"],
      ["p2-empty", "A program with no courses"],
      ["p2-history", "Version history tab"],
      ["p2-qa", "Questions"],
    ],
  },
  {
    id: "p-edit",
    n: 3,
    label: "Edit a semester",
    items: [
      ["p3-open", "Opening it"],
      ["p3-change", "Add, remove, reorder"],
      ["p3-save", "Saving — the impact check"],
      ["p3-after", "After saving"],
      ["p3-qa", "Questions"],
    ],
  },
  {
    id: "p-form",
    n: 4,
    label: "New / Edit program",
    items: [
      ["p4-fields", "The form"],
      ["p4-new", "Creating one"],
      ["p4-edit", "Editing one"],
      ["p4-qa", "Questions"],
    ],
  },
  { id: "p-used", n: 5, label: "Where it is used", items: [] },
  { id: "p-words", n: 6, label: "Words", items: [] },
];

export default function SetupProgramsGuide() {
  return (
    <Guide groups={GROUPS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director"],
          ["When", "Rarely — when the college changes what it teaches"],
          ["Changes anything?", "Yes — the course list every other menu measures against"],
        ]}
      >
        What the college teaches, and how long each program takes. Every
        cohort, every Tracker column and every completion rate is measured
        against these.
      </OneLine>

      {/* ══ 0 BASICS ═══════════════════════════════════════════════════ */}
      <Chapter id="p-basics" n={0} title="Basics" lead="Five ideas that make the rest of this menu read easily." />

      <Section id="p0-what" n="0.1" title="What a program is">
        <Points
          items={[
            <>A <B>program</B> is a program + track — for example <B>ADN Traditional</B>.</>,
            <>It has a <B>length</B> in semesters, and a <B>curriculum</B>: which courses are taught in each semester.</>,
            <>Courses are not created here. They come from <B>Setup → Course catalog</B>; a program only points at them.</>,
          ]}
        />
        <Key>
          The length is also the advertised length ACEN measures on-time
          completion against. The same number builds a cohort&rsquo;s code and
          its expected graduation.
        </Key>
      </Section>

      <Section id="p0-five" n="0.2" title="The five programs">
        <Table
          head={["Program", "Length", "Courses", "Credits", "Cohorts in progress", "Students"]}
          rows={[
            ["ADN Traditional", "5 semesters", "14", "66", "3 (4 total)", "108"],
            ["ADN Embedded", "5 semesters", "14", "66", "2", "46"],
            ["PN Stand-Alone", "3 semesters", "10", "45", "2 (4 total)", "34"],
            ["ADN Mobility/Transition", "3 semesters, after 6 prerequisites", "4", "21 (+20 pre)", "1 (2 total)", "10"],
            ["Example program", "3 semesters, none taught yet", "0", "—", "—", "—"],
          ]}
        />
        <P>108 + 46 + 34 + 10 = <B>198</B> — the Dashboard&rsquo;s active students.</P>
        <P><B>Example program</B> is not real. It shows what a brand-new program looks like before courses are added. It never appears in the cohort form.</P>
      </Section>

      <Section id="p0-shared" n="0.3" title="Shared course lists" lead="Some programs teach exactly the same courses.">
        <Table
          head={["Program", "Uses the course list of"]}
          rows={[
            ["ADN Traditional", "ADN"],
            ["ADN Embedded", "ADN — the same list"],
            ["PN Stand-Alone", "PN"],
            ["ADN Mobility/Transition", "Transition"],
          ]}
        />
        <P>
          So ADN Traditional says: <B>&ldquo;Same course list as ADN Embedded — a change to a semester here changes both.&rdquo;</B>
        </P>
      </Section>

      <Section id="p0-exit" n="0.4" title="Exit points" lead="Where a student can stop and leave qualified.">
        <Calc
          lines={[
            "          ADN                           PN",
            "Sem 1     NUR 112 · MTH 100 · BIO 201   NUR 112 · MTH 100 · BIO 201   same",
            "Sem 2     NUR 113 · ENG 101 · PSY 210   NUR 113 · ENG 101 · PSY 210   same",
            "          · BIO 202                     · BIO 202",
            "Sem 3     NUR 114 · NUR 115 · SPH 106   NUR 114 · NUR 115 · SPH 106   same",
            "Sem 4     NUR 211 · BIO 220             —",
            "Sem 5     NUR 221 · HUM ELE             —",
          ]}
        />
        <Points
          items={[
            "ADN semesters 1–3 are the whole PN program, course for course.",
            <>So ADN semester 3 carries the note <B>&ldquo;Eligible to apply to sit for the NCLEX-PN and leave as an LPN after this semester.&rdquo;</B></>,
            "The app works this out by comparing the lists — it is not typed. Change a course in one of those semesters and the exit point can disappear (see 3.3).",
          ]}
        />
        <Table
          head={["Semester note", "Where"]}
          rows={[
            ["Eligible for the Nursing Assistant Certification Exam after this semester", "ADN semester 1"],
            ["Eligible to apply to sit for the NCLEX-PN and leave as an LPN", "ADN semester 3"],
            ["Eligible to apply to sit for the NCLEX-RN", "ADN semester 5"],
          ]}
        />
      </Section>

      <Section id="p0-mobility" n="0.5" title="Mobility/Transition is different" lead="Students are already LPNs, so the program starts part-way.">
        <Calc
          lines={[
            "Before the program     Prerequisites — 6 academic courses, done before admission",
            "Before semester 4      Bridge — NUR 209",
            "Semester 4             NUR 211 · BIO 220     (the ADN class)",
            "Semester 5             NUR 221 · HUM ELE     (the ADN class)",
          ]}
        />
        <Points
          items={[
            "Prerequisites are an admission requirement, not teaching. They sit outside the length.",
            "The bridge is taught, but has no semester number.",
            "Length is 3 — bridge, semester 4, semester 5.",
            "Semesters 4 and 5 are the ADN program's own; these students sit in that room.",
          ]}
        />
      </Section>

      {/* ══ 1 LIST ═════════════════════════════════════════════════════ */}
      <Chapter id="p-list" n={1} title="Programs list" lead="Every program in one table." where="Setup → Programs · #/setup" />

      <Section id="p1-columns" n="1.1" title="The table" lead={'Under the title: "Programs offered by the college, including their semester structure, courses, and credit requirements." Right: + Create program.'}>
        <Table
          head={["Column", "Shows", "Example"]}
          rows={[
            ["Program", "Name, and program · track", "ADN Traditional · ADN · Traditional"],
            ["Semesters · courses per semester", "One chip per semester, with its course count; the length under it", "3 4 3 2 2 · 5 semesters"],
            ["Courses", "Courses in the program", "14"],
            ["Credits", "Credits to graduate (+ prerequisites)", "66  ·  21 +20 pre"],
            ["In progress", "Cohorts running now (and in total)", "3 · 4 total"],
            ["Students", "Active students on it", "108"],
          ]}
        />
        <P>Clicking a row opens the program page.</P>
      </Section>

      <Section id="p1-strip" n="1.2" title="The semester strip">
        <Table
          head={["Program", "Strip", "Reads as"]}
          rows={[
            ["ADN Traditional", "3 4 3 2 2", "Five semesters with 3, 4, 3, 2 and 2 courses"],
            ["PN Stand-Alone", "3 4 3", "Three semesters"],
            ["ADN Mobility/Transition", "6 pre · NUR 209 · 2 2", "6 prerequisites, the bridge, then semesters 4 and 5"],
            ["Example program", "0 0 0", "Three semesters, nothing in them — “open it to add courses”"],
          ]}
        />
        <P>Dashed chips are outside the numbered semesters.</P>
      </Section>

      <Section id="p1-qa" n="1.3" title="Questions">
        <QA
          items={[
            { q: "What does “4 total” mean?", a: <p>3 cohorts are running now; 4 have ever been on this program, including one that has graduated.</p> },
            { q: "Why +20 pre on Mobility?", a: <p>Its 6 prerequisites carry 20 credits. They are required, but taken before the program, so they are shown apart.</p> },
          ]}
        />
      </Section>

      {/* ══ 2 PROGRAM PAGE ═════════════════════════════════════════════ */}
      <Chapter id="p-page" n={2} title="Program page" lead="One program's curriculum, and every version it has had." where="Programs → row · #/setup/adn-traditional" />

      <Section id="p2-header" n="2.1" title="Header and cards">
        <Points
          items={[
            <><B>ADN Traditional</B> · ADN · Traditional · <B>curriculum version 3</B>.</>,
            "“Same course list as ADN Embedded — a change to a semester here changes both.” (linked)",
            <><B>Edit program</B> on the right (see chapter 4).</>,
          ]}
        />
        <Table
          head={["Card", "ADN Traditional"]}
          rows={[
            ["Advertised length", "5 · semesters"],
            ["Courses", "14 · in the program"],
            ["Credits", "66 · to graduate"],
            ["Students", "108 · across 3 cohorts"],
          ]}
        />
        <P>Two tabs: <B>Curriculum 14</B> · <B>Version history 3</B>.</P>
      </Section>

      <Section id="p2-curriculum" n="2.2" title="Curriculum tab" lead="One card per semester. Semester 1 opens; click any header to open it.">
        <Table
          head={["Part", "Example — Semester 1"]}
          rows={[
            ["Header", "Semester 1 of 5 · 3 courses · 14 credits · 21 hours a week · ✏️"],
            ["Table", "Course · Credits · Theory · Lab · Clinical · Total"],
            ["Rows", "NUR 112 7 4 6 3 13 · MTH 100 3 3 0 0 3 · BIO 201 4 3 2 0 5"],
            ["Total", "14 · 10 · 8 · 3 · 21"],
            ["Note", "Eligible for the Nursing Assistant Certification Exam after this semester."],
          ]}
        />
        <P>The pencil ✏️ on an open semester&rsquo;s header opens the semester editor (chapter 3).</P>
        <P>At the bottom: <B>ADN Traditional — whole program · 66 credits · 44 theory · 17 lab · 45 clinical · 106 hours a week</B>.</P>
      </Section>

      <Section id="p2-mobility" n="2.3" title="The Mobility page" lead="ADN Mobility/Transition has four blocks instead of numbered semesters 1…N.">
        <Table
          head={["Block", "Contents", "Pencil"]}
          rows={[
            ["Before the program — Prerequisites", "MTH 100 · BIO 201 · BIO 202 · ENG 101 · PSY 210 · SPH 106 — 20 credits", "No"],
            ["Before the numbered semesters — Bridge — NUR 209", "NUR 209 — 10 credits", "No"],
            ["Semester 4 — the ADN program's own", "NUR 211 · BIO 220", "Yes"],
            ["Semester 5 — the ADN program's own", "NUR 221 · HUM ELE", "Yes"],
          ]}
        />
        <P>
          Prerequisites note: &ldquo;Taken before admission, and outside the advertised length… They are an admission requirement rather than a semester of teaching, so they are not edited here.&rdquo;
        </P>
        <P>Cards: Advertised length 3 · semesters, after 6 prerequisites · Courses 4 · Credits 21 · + 20 before it starts.</P>
      </Section>

      <Section id="p2-empty" n="2.4" title="A program with no courses" lead="Example program — what a newly created program looks like.">
        <Points
          items={[
            <>Alert: <B>&ldquo;This program has no courses yet.&rdquo;</B> — its semesters exist and are numbered, but nothing is taught in them. Open a semester with the pencil and add courses from the catalog.</>,
            "Each semester reads “No courses in this semester.”",
            "No cohort can start on it until every semester has some.",
          ]}
        />
      </Section>

      <Section id="p2-history" n="2.5" title="Version history tab" lead="Every version the curriculum has had, newest first.">
        <Table
          head={["Version", "Date", "What changed"]}
          rows={[
            ["Version 3 — Current", "Jun 24, 2026 · 2 changes", "Semester 4 + BIO 220 · Semester 5 − BIO 220"],
            ["Version 2 — Replaced", "Jan 6, 2026 · 1 change", "Semester 5 + HUM ELE"],
            ["Version 1 — Replaced", "Mar 11, 2025", "The curriculum this program started with — 13 courses across 5 semesters"],
          ]}
        />
        <Key>
          A cohort that graduated under an earlier version stays measured
          against it. Its completion rate has to be answered against the
          program it actually took, not the one taught after it left.
        </Key>
      </Section>

      <Section id="p2-qa" n="2.6" title="Questions">
        <QA
          items={[
            { q: "Why can the Mobility prerequisites not be edited?", a: <p>They are an admission requirement, not a semester the college teaches — a different question with a different owner. The page says so instead of offering a pencil.</p> },
            { q: "Why does changing ADN Traditional change ADN Embedded?", a: <p>They use one course list. There is one list to keep right, not two to keep in step.</p> },
            { q: "Why keep old versions?", a: <p>So a graduated cohort is always measured against what it was taught.</p> },
          ]}
        />
      </Section>

      {/* ══ 3 EDIT A SEMESTER ══════════════════════════════════════════ */}
      <Chapter id="p-edit" n={3} title="Edit a semester" lead="Add, remove or reorder the courses one semester requires." where="Program page → ✏️ on a semester · #/setup/adn-traditional/semester/3" />

      <Section id="p3-open" n="3.1" title="Opening it">
        <Points
          items={[
            <>Title <B>Semester 3</B> · ADN Traditional · semester 3 of 5 · 3 courses, 13 credits, 21 hours a week.</>,
            "The semester's table, with ↑ ↓ ✕ on each row.",
            <><B>+ Add course</B> under the table.</>,
            "Footer: “Add, remove or reorder the courses this semester requires. ADN Embedded uses this course list too — saving changes both.” · Cancel · Save curriculum.",
          ]}
        />
      </Section>

      <Section id="p3-change" n="3.2" title="Add, remove, reorder">
        <Sub>Add</Sub>
        <Steps
          items={[
            <>Click <B>+ Add course</B>. A panel opens: &ldquo;Add a course to semester 3&rdquo;, with a search box.</>,
            "Every catalog course, grouped Nursing / Academic. Each says where it already is — “Already in semester 1”, “Already in this semester” — or offers + Add.",
            <>Click <B>+ Add</B>. <B>Done</B> closes the panel.</>,
          ]}
        />
        <Sub>Remove</Sub>
        <P>
          ✕ asks first: <B>&ldquo;Remove SPH 106 from semester 3?&rdquo;</B> — &ldquo;It stays in the catalog and is still taught in PN semester 3, TR semester pre. Nothing changes until you save.&rdquo; · Keep it · Remove.
        </P>
        <Sub>Reorder</Sub>
        <P>↑ and ↓ move a course. The order is the column order in the Tracker.</P>
        <P>Each change is counted in the footer: &ldquo;1 change in this semester — nothing moves anywhere else until you save.&rdquo;</P>
      </Section>

      <Section id="p3-save" n="3.3" title="Saving — the impact check" lead="Save curriculum opens a check of everything the change will touch.">
        <P>Example: SPH 106 removed from ADN Traditional semester 3.</P>
        <Calc
          lines={[
            "Save this change to the curriculum?",
            "Semester 3 of ADN Traditional",
            "",
            "Semester 3    − SPH 106",
            "",
            "⚠ One thing to weigh before you save",
            "  students can no longer stop after semester 3 and leave qualified —",
            "  those semesters are no longer the whole PN program.",
            "  Semester 3 would still read “Eligible to apply to sit for the NCLEX-PN…”",
            "",
            "This also moves the tracker grid, 14 → 13 columns, for 5 cohorts and 155 students",
            "· credits to graduate, 66 → 63 — ACEN's completion rate divides by this",
            "· 1 graduated cohort stays on the version it took.",
            "",
            "                                         [Go back]  [Save curriculum]",
          ]}
        />
        <Sub>What the check can warn about</Sub>
        <Table
          head={["Warning", "When"]}
          rows={[
            ["An exit point is lost, gained or moves", "The first semesters stop (or start) matching another whole program"],
            ["A course is left in no program", "The last semester using it lets it go — still in the catalog, taught by nobody"],
            ["A semester would be empty", "It still counts toward the advertised length"],
          ]}
        />
        <Sub>What it always reports</Sub>
        <Points
          items={[
            "Tracker columns before → after, and how many cohorts and students that touches.",
            "Credits to graduate before → after.",
            "How many graduated cohorts stay on their old version.",
          ]}
        />
      </Section>

      <Section id="p3-after" n="3.4" title="After saving">
        <Points
          items={[
            <>Back on the program page: <B>curriculum version 4</B> · Courses 13 · Credits 63.</>,
            <>Version history gains a row: <B>Version 4 · Current · Sep 29, 2026 · 1 change · Semester 3 − SPH 106</B>. Version 3 becomes Replaced.</>,
            "ADN Embedded changes with it.",
          ]}
        />
      </Section>

      <Section id="p3-qa" n="3.5" title="Questions">
        <QA
          items={[
            { q: "Does removing a course delete it?", a: <p>No. It stays in the catalog. Only this semester stops requiring it.</p> },
            { q: "Does a change reach graduated cohorts?", a: <p>No. They stay on the version they took.</p> },
            { q: "Why ask before saving if the change is already on screen?", a: <p>Because its effects are elsewhere — the Tracker, credits, exit points, another program. The check shows those before anything moves.</p> },
            { q: "Can I edit a semester that belongs to two programs?", a: <p>Yes. The page says so in the footer, and saving changes both.</p> },
          ]}
        />
      </Section>

      {/* ══ 4 NEW / EDIT PROGRAM ═══════════════════════════════════════ */}
      <Chapter id="p-form" n={4} title="Create / Edit program" lead="Name and length. Courses come afterwards." where="Programs → + Create program · Program page → Edit program" />

      <Section id="p4-fields" n="4.1" title="The form">
        <Table
          head={["Field", "Required", "Rule"]}
          rows={[
            ["Program", "Yes", "ADN — Associate Degree Nursing · PN — Practical Nursing"],
            ["Track", "When the program has tracks", "ADN: Traditional · Embedded · Mobility/Transition. PN: Stand-Alone. Changing the program clears it"],
            ["Length", "Yes", "Semesters, 1 to 5 — only those digits can be typed"],
          ]}
        />
        <Points
          items={[
            <>The name is never typed: &ldquo;It will be listed as <B>ADN Traditional</B> — the name is the program and the track.&rdquo;</>,
            <>Length note: &ldquo;Semesters — and this is also the advertised length ACEN measures on-time completion against. The same number builds a cohort&rsquo;s code, sets its expected graduation term, and draws the Tracker&rsquo;s columns.&rdquo;</>,
            "A program + track that already exists is blocked: “ADN Traditional already exists.”",
          ]}
        />
      </Section>

      <Section id="p4-new" n="4.2" title="Creating one">
        <Steps
          items={[
            "Programs → + Create program (the popup is titled Create program).",
            "Choose program, track, length.",
            <>An info box: <B>&ldquo;Courses come next — creating this makes 3 empty semesters.&rdquo;</B></>,
            <><B>Create program</B> → &ldquo;ADN … created — 3 empty semesters, waiting for their courses.&rdquo;</>,
            "Open it and add courses to each semester (chapter 3).",
          ]}
        />
      </Section>

      <Section id="p4-edit" n="4.3" title="Editing one">
        <Points
          items={[
            "“Changing the length changes what on-time graduation means for every cohort on it.”",
            <>If cohorts are running on it, a warning says how many and how many students: their expected term was worked out from this number.</>,
            <>Button: <B>Update program</B>.</>,
          ]}
        />
      </Section>

      <Section id="p4-qa" n="4.4" title="Questions">
        <QA
          items={[
            { q: "Why only 1 to 5 semesters?", a: <p>The longest program the college runs is ADN, at five.</p> },
            { q: "Why is there one length field, not “semesters” and “advertised length”?", a: <p>They are the same number. Two fields is how they end up different.</p> },
            { q: "Can a program be deleted?", a: <p>No. A program with cohorts on it cannot be removed without deciding what happens to those students.</p> },
          ]}
        />
      </Section>

      {/* ══ 5 WHERE IT IS USED ═════════════════════════════════════════ */}
      <Section id="p-used" n={5} title="Where it is used" lead="Almost everything else in the product reads this menu.">
        <Table
          head={["Screen", "Uses"]}
          rows={[
            ["Cohorts → Create cohort", "Length → suggested graduation term and the cohort code"],
            ["Progression Tracker", "The columns — one per course, grouped by semester"],
            ["Student profile → Course & Grade Progress", "The course list and credits"],
            ["Advance / Graduate", "Which semester is the last one"],
            ["Reports → ACEN", "The advertised length for on-time completion"],
            ["Reports → ABN", "Credits and total clock hours per course"],
            ["Course catalog → Used in", "Which program and semester each course is in"],
          ]}
        />
      </Section>

      {/* ══ 6 WORDS ════════════════════════════════════════════════════ */}
      <Section id="p-words" n={6} title="Words">
        <Words
          items={[
            ["Program", "Program + track — e.g. ADN Traditional."],
            ["Curriculum", "The courses each semester requires."],
            ["Length", "Semesters in the program. Also the advertised length for on-time completion."],
            ["Exit point", "A semester after which a student can leave qualified — ADN semester 3 → LPN."],
            ["Prerequisite", "A course needed before admission. Mobility/Transition only."],
            ["Bridge", "NUR 209, taught before Mobility's semester 4, with no number."],
            ["Version", "A saved state of the curriculum. Graduated cohorts keep theirs."],
          ]}
        />
      </Section>
    </Guide>
  );
}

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
   DEVELOPER GUIDE — SETUP › COURSE CATALOGUE

   🆕 REWRITTEN 2026-09-29 — Dinesh. The English version of
   docs/Final-Explanation/Setup/coursecatalogue.md, in the explain.jsx shape,
   including the answers to Dinesh's own doubts that day (nursing vs
   academic, credits, "Used in", TR / TR pre / TR bridge, Embedded).

   Figures were read off the running app on 2026-09-29.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const CONTENTS = [
  ["cc-what", "What it is"],
  ["cc-tabs", "Nursing and Academic"],
  ["cc-notes", "The two lines at the bottom"],
  ["cc-columns", "The table"],
  ["cc-credits", "Credits"],
  ["cc-used", "Used in"],
  ["cc-tr", "TR, TR pre, TR bridge"],
  ["cc-embedded", "Why Embedded works"],
  ["cc-list", "All fifteen courses"],
  ["cc-search", "Search"],
  ["cc-form", "Create / Edit course"],
  ["cc-where", "Where it is used"],
  ["cc-words", "Words"],
  ["cc-qa", "Questions"],
];

export default function SetupCatalogueGuide() {
  return (
    <Guide contents={CONTENTS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director"],
          ["When", "When a course is added or its hours change"],
          ["Changes anything?", "Yes — the courses every program points at"],
        ]}
      >
        Every course the college teaches, in one list. A semester can only
        require a course that exists here.
      </OneLine>

      <Section id="cc-what" n={1} title="What it is">
        <P>Think of a menu card. A program is a meal; it can only be made from dishes on the menu.</P>
        <Steps
          items={[
            <>Course catalog → <B>+ Create course</B>.</>,
            <>Programs → a program → a semester&rsquo;s ✏️ → <B>+ Add course</B> → pick it.</>,
            <>Back in the catalog, <B>Used in</B> now shows that program and semester — worked out, not typed.</>,
          ]}
        />
      </Section>

      <Section id="cc-tabs" n={2} title="Nursing and Academic" lead="Two tabs — both ADN and PN students take both kinds.">
        <Table
          head={["", "Nursing", "Academic"]}
          rows={[
            ["What", "The nursing subjects", "General subjects — science, English, maths, speech"],
            ["Taught by", "The nursing department", "Other departments"],
            ["Code", "NUR 112, NUR 113 …", "BIO, ENG, MTH, PSY, SPH, HUM"],
            ["Pass mark", "75%", "70%"],
            ["Count", "7", "8"],
          ]}
        />
        <P>ADN semester 1 is NUR 112 (nursing) + BIO 201 and MTH 100 (academic). PN semester 1 is the same three.</P>
        <P>Which tab a course is in comes from its code: <B>NUR</B> = nursing, anything else = academic.</P>
        <P>Under the title: &ldquo;All courses offered by the college. Courses must be added here before they can be assigned to a semester.&rdquo; Above the table, the count names the tab: <B>&ldquo;8 academic courses · 15 total courses&rdquo;</B> (or 7 nursing courses on the Nursing tab).</P>
      </Section>

      <Section id="cc-notes" n={3} title="The two lines at the bottom">
        <Table
          head={["Line", "Meaning"]}
          rows={[
            ["“A nursing course passes at 75%, an academic course at 70% — their handbook sets both.”", "The pass marks. Shown under every course code in the Tracker too"],
            ["“Failing a nursing course repeats the semester; failing an academic one does not, because academic courses are taken out of sequence.”", "Why the Advance page defaults a nursing failure to Repeats and an academic failure to advance"],
          ]}
        />
      </Section>

      <Section id="cc-columns" n={4} title="The table">
        <Table
          head={["Column", "Meaning", "NUR 112"]}
          rows={[
            ["Course", "Code · pass mark · title", "NUR 112 · pass 75% · Fundamental Concepts of Nursing"],
            ["Credits", "The course's weight", "7"],
            ["Theory", "Classroom hours a week", "4"],
            ["Lab", "Lab hours a week", "6"],
            ["Clinical", "Hospital hours a week", "3"],
            ["Total", "Theory + Lab + Clinical", "13"],
            ["Used in", "Which program and semester", "ADN 1 · PN 1"],
          ]}
        />
        <P>Theory, Lab, Clinical and Total sit under one heading — <B>Contact hours per week</B>. A zero shows grey.</P>
      </Section>

      <Section id="cc-credits" n={5} title="Credits" lead="How much a course counts toward the degree. Typed from the college's course document; this is the pattern behind the numbers.">
        <Table
          head={["Kind of hour", "Hours per credit"]}
          rows={[
            ["Theory", "1 hour = 1 credit"],
            ["Clinical", "3 hours = 1 credit"],
            ["Nursing lab", "3 hours = 1 credit"],
            ["Science lab", "2 hours = 1 credit"],
          ]}
        />
        <Calc
          lines={[
            "NUR 112   Theory 4 → 4   Lab 6 ÷ 3 → 2   Clinical 3 ÷ 3 → 1   =  7 credits",
            "BIO 201   Theory 3 → 3   Lab 2 ÷ 2 → 1                        =  4 credits",
          ]}
        />
      </Section>

      <Section id="cc-used" n={6} title="Used in" lead={'"Who takes this course, and when?" — program + semester.'}>
        <Table
          head={["Chip", "Meaning"]}
          rows={[
            ["ADN 1", "ADN students, semester 1 (Traditional and Embedded — they share one course list)"],
            ["PN 2", "PN students, semester 2"],
            ["TR 4", "Mobility/Transition students, semester 4"],
            ["TR bridge", "Mobility/Transition, the bridge term"],
            ["TR pre", "Mobility/Transition — needed before admission"],
          ]}
        />
        <Table
          head={["Course", "Used in", "Reads as"]}
          rows={[
            ["BIO 201", "ADN 1 · PN 1 · TR pre", "ADN and PN take it in semester 1; Mobility students must have it before they start"],
            ["NUR 211", "ADN 4 · TR 4", "ADN and Mobility sit the same semester 4 class"],
            ["NUR 209", "TR bridge", "Mobility students only, first term"],
          ]}
        />
        <Key>Used in is never typed. It is read from the programs&rsquo; curricula.</Key>
      </Section>

      <Section id="cc-tr" n={7} title="TR, TR pre, TR bridge" lead="TR is the ADN Mobility/Transition program — students who are already LPNs.">
        <Calc
          lines={[
            "Before admission     Term 1          Term 2          Term 3",
            "TR pre               TR bridge       TR 4            TR 5",
            "MTH 100 · BIO 201    NUR 209         NUR 211         NUR 221",
            "BIO 202 · ENG 101                    BIO 220         HUM ELE",
            "PSY 210 · SPH 106",
          ]}
        />
        <Points
          items={[
            <><B>TR pre</B> — six academic courses they must already have. Like a school certificate needed to enter college: done before, not taught here.</>,
            <><B>TR bridge</B> — NUR 209, their first term, with no semester number.</>,
            <><B>TR 4 / TR 5</B> — they join the ADN semester 4 and 5 classes.</>,
          ]}
        />
        <P>These come from the Mobility/Transition program page, which shows Prerequisites and the Bridge as their own blocks. Those two blocks are fixed — they have no pencil (see Programs).</P>
      </Section>

      <Section id="cc-embedded" n={8} title="Why Embedded works" lead="ADN semesters 1–3 and PN semesters 1–3 are the same courses.">
        <Calc
          lines={[
            "          ADN                              PN",
            "Sem 1     NUR 112 · MTH 100 · BIO 201      same",
            "Sem 2     NUR 113 · ENG 101 · PSY 210 ·    same",
            "          BIO 202",
            "Sem 3     NUR 114 · NUR 115 · SPH 106      same",
            "Sem 4     NUR 211 · BIO 220                —",
            "Sem 5     NUR 221 · HUM ELE                —",
          ]}
        />
        <P>An ADN student who finishes semester 3 has finished every PN course — so they may sit the LPN exam and carry on. That is what the Embedded track is. The chips show it: NUR 112 → <B>ADN 1 · PN 1</B>.</P>
      </Section>

      <Section id="cc-list" n={9} title="All fifteen courses">
        <Sub>Nursing — 7</Sub>
        <Table
          head={["Course", "Title", "Cr", "T", "L", "C", "Tot", "Used in"]}
          rows={[
            ["NUR 112", "Fundamental Concepts of Nursing", "7", "4", "6", "3", "13", "ADN 1 · PN 1"],
            ["NUR 113", "Nursing Concepts I", "8", "4", "3", "9", "16", "ADN 2 · PN 2"],
            ["NUR 114", "Nursing Concepts II", "8", "5", "0", "9", "14", "ADN 3 · PN 3"],
            ["NUR 115", "Evidence Based Clinical Reasoning", "2", "1", "0", "3", "4", "ADN 3 · PN 3"],
            ["NUR 209", "Concepts for Healthcare Transition", "10", "6", "3", "9", "18", "TR bridge"],
            ["NUR 211", "Advanced Nursing Concepts", "7", "4", "0", "9", "13", "ADN 4 · TR 4"],
            ["NUR 221", "Advanced Evidence Based Clinical Reasoning", "7", "3", "0", "12", "15", "ADN 5 · TR 5"],
          ]}
        />
        <Sub>Academic — 8</Sub>
        <Table
          head={["Course", "Title", "Cr", "T", "L", "C", "Tot", "Used in"]}
          rows={[
            ["BIO 201", "Anatomy & Physiology I", "4", "3", "2", "0", "5", "ADN 1 · PN 1 · TR pre"],
            ["BIO 202", "Anatomy & Physiology II", "4", "3", "2", "0", "5", "ADN 2 · PN 2 · TR pre"],
            ["BIO 220", "General Microbiology", "4", "2", "4", "0", "6", "ADN 4 · TR 4"],
            ["ENG 101", "English Composition I", "3", "3", "0", "0", "3", "ADN 2 · PN 2 · TR pre"],
            ["HUM ELE", "Humanity Elective (Ethics preferred)", "3", "3", "0", "0", "3", "ADN 5 · TR 5"],
            ["MTH 100", "Intermediate Algebra or higher", "3", "3", "0", "0", "3", "ADN 1 · PN 1 · TR pre"],
            ["PSY 210", "Human Growth and Development", "3", "3", "0", "0", "3", "ADN 2 · PN 2 · TR pre"],
            ["SPH 106", "Speech (SPH 106 or 107)", "3", "3", "0", "0", "3", "ADN 3 · PN 3 · TR pre"],
          ]}
        />
      </Section>

      <Section id="cc-search" n={10} title="Search">
        <Points
          items={[
            <>The <B>Code or title</B> box searches the tab you are on — e.g. <B>NUR 2</B>, <B>anatomy</B>.</>,
            "If nothing matches here but something matches on the other tab: “It is an academic course” with a button to switch.",
            "If nothing matches anywhere: “Nothing in the catalog is called …” with Clear the search.",
          ]}
        />
      </Section>

      <Section id="cc-form" n={11} title="Create / Edit course" lead={'Click a row to edit it, or + Create course (the popup is titled “Create a course”). "Every field here goes to the Alabama Board of Nursing."'}>
        <Table
          head={["Field", "Required", "Notes"]}
          rows={[
            ["Course number", "Yes", "e.g. BIO 201. Any prefix is accepted — NUR goes to Nursing, anything else to Academic"],
            ["Course title", "Yes", "—"],
            ["Credits", "Yes", "A whole number"],
            ["Theory · Lab · Clinical", "No", "Hours a week. Total is added up for you"],
            ["Course description", "No", "“The Alabama Board of Nursing asks for this on every course.”"],
          ]}
        />
        <Points
          items={[
            <>Under the number, the app says what kind it is: &ldquo;An academic course — passes at 70%. Failing it does not repeat the semester.&rdquo; That comes from the prefix, not a choice.</>,
            <>At the top when editing: <B>&ldquo;Used in ADN 1 · PN 1 · TR pre — what you change here changes what those cohorts see.&rdquo;</B></>,
            <>Save asks first — <B>&ldquo;Save BIO 201?&rdquo;</B> or <B>&ldquo;Create BIO 230?&rdquo;</B>, with the button <B>Create course</B> (<B>Creating…</B> while it saves). The confirm step says where it lands: &ldquo;It will be added to the Academic tab of the course catalog.&rdquo; (Nursing for a NUR code.)</>,
            <>Then <B>&ldquo;BIO 230 created&rdquo;</B> — &ldquo;It is in the catalog. Nobody is taking it yet — a semester has to require it first.&rdquo; · <B>Create another</B> · Done.</>,
            <>The row really appears (this session only): in the Nursing tab if the code starts with NUR (pass 75%), otherwise Academic (70%) — and that tab opens. A new course joins the catalog only; no semester requires it until someone adds it.</>,
          ]}
        />
      </Section>

      <Section id="cc-where" n={12} title="Where it is used">
        <Table
          head={["From the catalog", "Used by"]}
          rows={[
            ["The course list", "Programs → semester editor → + Add course"],
            ["Pass marks 75 / 70", "Tracker column headings · student Grades tab"],
            ["Nursing / academic", "Record a change → Mark unsuccessful (two separate actions) · Advance defaults"],
            ["Hours", "Programs totals · ABN report (total clock hours = weekly Total × 15)"],
            ["Description", "ABN report — course descriptions"],
          ]}
        />
      </Section>

      <Section id="cc-words" n={13} title="Words">
        <Words
          items={[
            ["Catalog", "Every course the college teaches."],
            ["Nursing course", "Code starts with NUR. Pass mark 75%."],
            ["Academic course", "Any other code. Pass mark 70%."],
            ["Credits", "A course's weight toward the degree."],
            ["Contact hours", "Theory, lab and clinical hours a week."],
            ["Used in", "The program + semester chips, worked out from the curricula."],
            ["TR", "ADN Mobility/Transition."],
            ["TR pre", "Needed before a Mobility student is admitted."],
            ["TR bridge", "NUR 209, Mobility's first term."],
          ]}
        />
      </Section>

      <Section id="cc-qa" n={14} title="Questions">
        <QA
          items={[
            { q: "Is Nursing for ADN and Academic for PN?", a: <p>No. Both programs take both. The split is the kind of course, not the program.</p> },
            { q: "Can the pass marks be changed here?", a: <p>No. They are fixed by the handbook — 75 and 70.</p> },
            { q: "Is Total typed?", a: <p>No. It is Theory + Lab + Clinical.</p> },
            { q: "Why is there no ADN Embedded chip?", a: <p>ADN Traditional and ADN Embedded share one course list, so both are &ldquo;ADN&rdquo;.</p> },
            { q: "Where does TR pre come from?", a: <p>The Prerequisites block on the Mobility/Transition program page.</p> },
            { q: "Does adding a course here put it in a program?", a: <p>No. It only joins the catalog. A semester has to be edited to require it.</p> },
          ]}
        />
      </Section>
    </Guide>
  );
}

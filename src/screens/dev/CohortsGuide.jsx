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
   DEVELOPER GUIDE — COHORTS

   🆕 REWRITTEN 2026-09-29 — Dinesh. The English version of the seven files
   in docs/Final-Explanation/Cohorts, in the explain.jsx shape, grouped into
   chapters so the left rail reads as the module's own map:

     0 Basics · 1 Cohort list · 2 View cohort · 3 Create cohort ·
     4 Add students · 5 Advance · 6 Graduate · 7 Reinstated journey

   The order is the one a developer meets the module in: the words first,
   then the screen that opens first, then the cohort's life in order, and the
   one flow that crosses every screen last.

   Every figure was run against the app's data on 2026-09-29. If a figure
   here and the app disagree, the app is right and this page is out of date.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const GROUPS = [
  {
    id: "c-basics",
    n: 0,
    label: "Basics",
    items: [
      ["c0-code", "A cohort and its code"],
      ["c0-programs", "Programs and tracks"],
      ["c0-site", "Site and sitting"],
      ["c0-terms", "Terms and semesters"],
      ["c0-census", "Census"],
      ["c0-rates", "Progression and completion"],
      ["c0-joined", "Original and reinstated"],
      ["c0-qa", "Questions"],
    ],
  },
  {
    id: "c-list",
    n: 1,
    label: "Cohort list",
    items: [
      ["c1-page", "The page"],
      ["c1-tabs", "Two tabs"],
      ["c1-filters", "Filters"],
      ["c1-flight", "In progress table"],
      ["c1-grad", "Graduated table"],
      ["c1-qa", "Questions"],
    ],
  },
  {
    id: "c-view",
    n: 2,
    label: "View cohort",
    items: [
      ["c2-top", "Header and buttons"],
      ["c2-boxes", "Four boxes"],
      ["c2-overview", "Overview tab"],
      ["c2-roster", "Roster tab"],
      ["c2-progress", "Progress by semester"],
      ["c2-grad", "A graduated cohort"],
      ["c2-sources", "Where it comes from"],
      ["c2-qa", "Questions"],
    ],
  },
  {
    id: "c-create",
    n: 3,
    label: "Create cohort",
    items: [
      ["c3-story", "Betty creates a cohort"],
      ["c3-fields", "The three cards"],
      ["c3-length", "Length warning"],
      ["c3-dupes", "Duplicate check"],
      ["c3-edit", "Edit cohort"],
      ["c3-qa", "Questions"],
    ],
  },
  {
    id: "c-add",
    n: 4,
    label: "Add students",
    items: [
      ["c4-doors", "Two ways in"],
      ["c4-original", "Original intake"],
      ["c4-reinstated", "Reinstated joiner"],
      ["c4-after", "After adding"],
      ["c4-qa", "Questions"],
    ],
  },
  {
    id: "c-adv",
    n: 5,
    label: "Advance to next semester",
    items: [
      ["c5-page", "The page"],
      ["c5-pass", "Everyone passes"],
      ["c5-fail", "Some students fail"],
      ["c5-numbers", "The numbers"],
      ["c5-qa", "Questions"],
    ],
  },
  {
    id: "c-grad",
    n: 6,
    label: "Graduate cohort",
    items: [
      ["c6-page", "The page"],
      ["c6-groups", "Four groups"],
      ["c6-rate", "Completion and on time"],
      ["c6-steps", "Betty's steps"],
      ["c6-qa", "Questions"],
    ],
  },
  {
    id: "c-rein",
    n: 7,
    label: "Reinstated journey",
    items: [
      ["c7-normal", "A normal cohort"],
      ["c7-georgia", "Georgia's journey"],
      ["c7-counted", "Where she is counted"],
      ["c7-qa", "Questions"],
    ],
  },
  { id: "c-words", n: 8, label: "Words", items: [] },
];

export default function CohortsGuide() {
  return (
    <Guide groups={GROUPS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director · staff"],
          ["When", "Start of a cohort, end of every semester, graduation"],
          ["Changes anything?", "Yes — creates cohorts, adds students, closes semesters"],
        ]}
      >
        A cohort is one group of students who start together and graduate
        together. This menu follows a cohort through its whole life — created,
        filled, advanced term by term, graduated.
      </OneLine>

      {/* ══ 0 BASICS ═══════════════════════════════════════════════════ */}
      <Chapter
        id="c-basics"
        n={0}
        title="Basics"
        lead="The words every other part of this menu uses. Read these first."
      />

      <Section id="c0-code" n="0.1" title="A cohort and its code">
        <P>A cohort is named by when it <B>graduates</B> — month and year.</P>
        <Calc
          lines={[
            "1226 ADN · Traditional · Martin · p.m.",
            "",
            "1226         graduates December 2026   (12 = month, 26 = year)",
            "ADN          program",
            "Traditional  track",
            "Martin       site",
            "p.m.         sitting",
          ]}
        />
        <Table
          head={["Code", "Graduates"]}
          rows={[
            ["1226", "December 2026"],
            ["0527", "May 2027"],
            ["0827", "August 2027"],
            ["0525", "May 2025 — already graduated"],
          ]}
        />
        <Key>
          The code alone is not unique. 1226 ADN and 1226 PN both graduate in
          December 2026. Code and program always travel together.
        </Key>
      </Section>

      <Section id="c0-programs" n="0.2" title="Programs and tracks">
        <Sub>Two programs</Sub>
        <Table
          head={["Program", "Leads to", "Length"]}
          rows={[
            ["ADN — Associate Degree in Nursing", "RN — Registered Nurse (the senior nurse)", "5 semesters · about 2 years"],
            ["PN — Practical Nursing", "LPN — Licensed Practical Nurse (works under an RN)", "3 semesters · about 1 year"],
          ]}
        />
        <Sub>Tracks — different routes through a program</Sub>
        <Table
          head={["Track", "Program", "Route"]}
          rows={[
            ["Traditional", "ADN", "New student. Semester 1 → 5 → RN"],
            ["Embedded", "ADN", "Same 5 semesters. After semester 3 they may sit the LPN exam, then carry on to RN"],
            ["Mobility/Transition", "ADN", "Already an LPN. Bridge (NUR 209) → Semester 4 → Semester 5 → RN. Three terms"],
            ["Stand-Alone", "PN", "PN on its own, 3 semesters. Evening classes"],
          ]}
        />
        <Key>
          Why Embedded works: ADN semesters 1–3 are the entire PN course list,
          course for course. An ADN student who finishes semester 3 has
          finished PN.
        </Key>
      </Section>

      <Section id="c0-site" n="0.3" title="Site and sitting">
        <Points
          items={[
            <><B>Site</B> — the campus. Martin or Bibb. Comes from Setup → Sites.</>,
            <><B>Sitting</B> — a.m. (day class) or p.m. (evening class). Left empty when a program runs one sitting at a site.</>,
          ]}
        />
      </Section>

      <Section id="c0-terms" n="0.4" title="Terms and semesters" lead="The college runs three terms a year. One term is one semester.">
        <Table
          head={["Term", "Months", "Month in the code"]}
          rows={[
            ["Spring", "January – May", "05"],
            ["Summer", "June – August", "08"],
            ["Fall", "August – December", "12"],
          ]}
        />
        <Sub>Example — 1226 ADN Traditional</Sub>
        <Calc
          lines={[
            "Summer 2025   Fall 2025   Spring 2026   Summer 2026   Fall 2026",
            "  Sem 1        Sem 2        Sem 3         Sem 4         Sem 5   → graduates Dec 2026",
            "  ▲                                                    ▲",
            "  intake term                                          now (Sep 2026)",
          ]}
        />
        <Calc
          lines={[
            "Graduation term  =  intake term + (length − 1) terms",
            "Code             =  graduation month + year",
          ]}
        />
      </Section>

      <Section id="c0-census" n="0.5" title="Census" lead="The number every completion rate divides by.">
        <Points
          items={[
            <>A few days after the first semester starts — the last day of a full fee refund — the college counts who is in class. That count is the <B>census headcount</B>.</>,
            "Students who try the first week and leave are not counted.",
            <>After that the number is <B>frozen</B>. Whoever leaves or joins later, it does not change.</>,
          ]}
        />
        <Table
          head={["When", "In class", "Census"]}
          rows={[
            ["Jun 4, 2025 — census date", "34", "34"],
            ["Semester 3", "32", "34"],
            ["Today, semester 5", "31", "34"],
            ["Graduation", "—", "34 — completion = graduates ÷ 34"],
          ]}
        />
      </Section>

      <Section id="c0-rates" n="0.6" title="Progression and completion" lead="Two different rates. Never mix them.">
        <Table
          head={["", "Progression", "Completion"]}
          rows={[
            ["Question", "Did they finish this semester?", "Did they finish the whole program, on time?"],
            ["Divide by", "Students who started the semester", "The census headcount"],
            ["When", "End of every semester", "Once, at graduation"],
            ["Shown on", "In progress cohorts", "Graduated cohorts"],
          ]}
        />
        <Calc
          lines={[
            "Progression — 1226 ADN, semester 4",
            "started 33 · 1 withdrew · 1 opted out · ended 31      31 ÷ 33 = 94%",
            "",
            "Completion — 0525 ADN Traditional",
            "census 54 · graduated on time from the original intake 36      36 ÷ 54 = 67%",
          ]}
        />
      </Section>

      <Section id="c0-joined" n="0.7" title="Original and reinstated" lead="Every student joined a cohort in one of two ways.">
        <Table
          head={["", "Original intake", "Reinstated"]}
          rows={[
            ["Who", "In the cohort from its first day", "Left an earlier cohort and came back into this one"],
            ["In the census", "Yes", "No"],
            ["Their completion counts toward", "This cohort", "The cohort they originally started in"],
          ]}
        />
        <P>Example: Nadia Sowell started in 1225 ADN, left, and came back into 1226 ADN at semester 4. She studies with 1226 — but her completion belongs to 1225.</P>
      </Section>

      <Section id="c0-qa" n="0.8" title="Questions">
        <QA
          items={[
            { q: "Why is the code the graduation date and not the start date?", a: <p>It is how the college already names cohorts. The code never changes as the cohort moves from semester to semester.</p> },
            { q: "Is Embedded a separate program?", a: <p>No. It is an ADN track. The student studies ADN; the LPN exam after semester 3 is an option on the way.</p> },
            { q: "Why does Mobility/Transition start at semester 4?", a: <p>The students are already LPNs, so they have the knowledge of ADN semesters 1–3. They take the NUR 209 bridge, then join the ADN semester 4 class.</p> },
            { q: "Does the census ever change?", a: <p>No. It is counted once and frozen. It can only be corrected by editing the cohort, and the app warns when that happens.</p> },
            { q: "Why do reinstated students not count toward this cohort's completion?", a: <p>They were not in this cohort's census. The client&rsquo;s rule (question 16) is that completion belongs to the cohort a student started in.</p> },
          ]}
        />
      </Section>

      {/* ══ 1 COHORT LIST ══════════════════════════════════════════════ */}
      <Chapter
        id="c-list"
        n={1}
        title="Cohort list"
        lead="Every cohort in one list — where each one is right now."
        where="Sidebar → Cohorts · #/cohorts"
      />

      <Section id="c1-page" n="1.1" title="The page" lead="Three parts: header, filter strip, table.">
        <Points
          items={[
            <><B>Cohorts</B>, and under it what is coming up: <B>&ldquo;2 cohorts graduate in December · 6 advance in January&rdquo;</B> — counted from the cohorts, not typed.</>,
            <><B>+ Create cohort</B> on the right.</>,
            "No number cards here — they are on the Dashboard already.",
            "Clicking any row opens that cohort.",
          ]}
        />
      </Section>

      <Section id="c1-tabs" n="1.2" title="Two tabs">
        <Table
          head={["Tab", "Count", "Shows"]}
          rows={[
            ["In progress", "8", "Cohorts still studying — the default"],
            ["Graduated", "4", "Cohorts that have finished"],
          ]}
        />
        <Points
          items={[
            "Every cohort is in exactly one of the two, so there is no “All” tab.",
            "The count in each tab is the total — it does not change when a filter is on.",
            "Graduated cohorts stay forever. Their census is the base of every report after them.",
          ]}
        />
      </Section>

      <Section id="c1-filters" n="1.3" title="Filters">
        <Table
          head={["Filter", "Options"]}
          rows={[
            ["Find a cohort", "Type a code, program, track or site — e.g. 1226, martin"],
            ["Program", "Any · ADN · PN"],
            ["Track", "Any · Embedded · Mobility/Transition · Stand-Alone · Traditional"],
            ["Site", "Any · Bibb · Martin"],
            ["Sitting", "Any · a.m. · p.m."],
          ]}
        />
        <Points
          items={[
            <>A filter in use shows its value — <B>Program: PN</B> — and a <B>Clear filter</B> button appears.</>,
            <>No match: &ldquo;No cohorts match these filters&rdquo; with <B>Clear filters</B>.</>,
          ]}
        />
      </Section>

      <Section id="c1-flight" n="1.4" title="In progress table">
        <Table
          head={["Column", "Meaning", "Example"]}
          rows={[
            ["Cohort", "Code, program, then track · site · sitting", "1226 ADN · Traditional · Martin · p.m."],
            ["Semester", "Where they are now, as a bar and a word", "▮▮▮▮▮ Semester 5 · Bridge for Mobility"],
            ["Headcount", "Studying now, of the census", "31 · of 34 at census"],
            ["Exceptions", "Students with a problem", "3"],
            ["Progression", "The last semester that closed", "94%  ( — if none has closed yet)"],
            ["Next", "What happens next, and when", "Graduate · Dec 12"],
          ]}
        />
        <Table
          head={["Cohort", "Semester", "Headcount", "Exc.", "Progression", "Next"]}
          rows={[
            ["1226 ADN Traditional Martin p.m.", "5", "31 / 34", "3", "94%", "Graduate · Dec 12"],
            ["1226 PN Stand-Alone Martin p.m.", "3", "18 / 20", "2", "85%", "Graduate · Dec 12"],
            ["0527 ADN Traditional Martin a.m.", "4", "36 / 41", "4", "88%", "Sem 5 · Jan 5"],
            ["0527 ADN Mobility/Transition Martin", "Bridge", "11 / 12", "2", "—", "Sem 4 · Jan 5"],
            ["0827 ADN Traditional Martin a.m.", "3", "42 / 44", "1", "—", "Sem 4 · Jan 5"],
            ["0827 ADN Embedded Martin a.m.", "3", "22 / 24", "—", "—", "Sem 4 · Jan 5"],
            ["0827 PN Stand-Alone Bibb p.m.", "1", "16 / 16", "—", "—", "Sem 2 · Jan 5"],
            ["0528 ADN Embedded Martin a.m.", "1", "24 / 24", "—", "—", "Sem 2 · Jan 5"],
          ]}
        />
        <P>A dash in Progression means no semester of that cohort has closed inside the app yet — the college starts fresh, with no history (client question 8).</P>
      </Section>

      <Section id="c1-grad" n="1.5" title="Graduated table" lead="Switching to Graduated changes three columns.">
        <Table
          head={["Column", "In progress", "Graduated"]}
          rows={[
            ["Semester", "Semester 5", "Complete"],
            ["Headcount", "31 · of 34 at census", "14 · graduated of 16"],
            ["Rate", "Progression", "Completion"],
            ["Last column", "Next — Graduate · Dec 12", "Graduated — Aug 8, 2025"],
          ]}
        />
        <Table
          head={["Cohort", "Graduated / census", "Completion", "Graduated on"]}
          rows={[
            ["0825 PN Stand-Alone Bibb p.m.", "14 / 16", "88%", "Aug 8, 2025"],
            ["0825 PN Stand-Alone Martin p.m.", "11 / 12", "92%", "Aug 8, 2025"],
            ["0525 ADN Traditional Martin a.m.", "36 / 54", "67%", "May 9, 2025"],
            ["0525 ADN Mobility/Transition Martin a.m.", "14 / 16", "88%", "May 9, 2025"],
          ]}
        />
        <P>11/12, 36/54 and 14/16 are the client&rsquo;s own figures from their workbook.</P>
        <P>The note under the table: &ldquo;Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded.&rdquo;</P>
      </Section>

      <Section id="c1-qa" n="1.6" title="Questions">
        <QA
          items={[
            { q: "Why is the header line not typed?", a: <p>It counts the cohorts&rsquo; next milestones, so it updates itself when a cohort is added or moves on.</p> },
            { q: "Why does Mobility show Bridge instead of Semester 1?", a: <p>Its first term is NUR 209, which is not one of ADN&rsquo;s numbered semesters. After it, the cohort shows Semester 4.</p> },
            { q: "Are graduated cohorts ever archived or deleted?", a: <p>No. They stay on the list for good.</p> },
            { q: "Why is Exceptions not coloured?", a: <p>It mixes several statuses. One colour would say something untrue about most of them.</p> },
          ]}
        />
      </Section>

      {/* ══ 2 VIEW COHORT ══════════════════════════════════════════════ */}
      <Chapter
        id="c-view"
        n={2}
        title="View cohort"
        lead="One cohort's whole story. The same page has two shapes — in progress and graduated."
        where="Cohort list → row · #/cohorts/1226-rn"
      />

      <Section id="c2-top" n="2.1" title="Header and buttons" lead="Example: 1226 ADN · Traditional · Martin · p.m.">
        <Table
          head={["Button", "What it does", "When it shows"]}
          rows={[
            ["+ Add students", "Put students into this cohort", "Not graduated"],
            ["Advance to Sem N", "Close this semester, move to the next", "Any semester but the last"],
            ["Graduate cohort", "Finish the cohort", "Last semester only"],
            ["⋯", "Edit cohort details · Open in Progression Tracker · Print roster", "Always"],
          ]}
        />
        <P>Only one of Advance and Graduate is ever shown. 1226 ADN is in its last semester, so it shows Graduate cohort.</P>
      </Section>

      <Section id="c2-boxes" n="2.2" title="Four boxes">
        <Table
          head={["Box", "In progress — 1226 ADN", "Graduated — 0525 ADN"]}
          rows={[
            ["1", "Semester · ▮▮▮▮▮ Semester 5 · Graduate · Dec 12", "Semester · Complete · May 9, 2025"],
            ["2", "Active students · 31 of 34 at census", "Graduates · 36 of 54 at census"],
            ["3", "Progression · 94% · semester 4", "Completion · 67% · against original intake"],
            ["4", "With exceptions · 3", "With exceptions · —"],
          ]}
        />
      </Section>

      <Section id="c2-overview" n="2.3" title="Overview tab">
        <Sub>Exceptions card — who has a problem</Sub>
        <Table
          head={["Status", "Count"]}
          rows={[
            ["Unsuccessful — nursing", "1 of 31"],
            ["Incomplete", "1 of 31"],
            ["Withdrawal in process", "1 of 31"],
          ]}
        />
        <Sub>Census record card — the cohort's fixed facts</Sub>
        <Table
          head={["Row", "1226 ADN"]}
          rows={[
            ["Program · Track", "ADN · Traditional"],
            ["Site", "Martin · p.m. sitting"],
            ["Intake term", "Summer 2025"],
            ["Census date", "Jun 4, 2025"],
            ["Census headcount", "34 — the completion-rate denominator"],
            ["Expected graduation", "12/2026 — the cohort code is this date"],
          ]}
        />
      </Section>

      <Section id="c2-roster" n="2.4" title="Roster tab" lead="Every student on this cohort.">
        <Calc
          lines={[
            "29 original members still active  +  2 reinstated joiners  =  31 on this roster",
            "Census intake was 34. Reinstated joiners are excluded from this cohort's completion rate.",
          ]}
        />
        <Table
          head={["Column", "Example"]}
          rows={[
            ["Student ID", "20264021"],
            ["Name", "Dwayne Ferris"],
            ["Entry", "Original intake  ·  Reinstated · Sem 3"],
            ["Status", "Active · Incomplete · Withdrawal in process …"],
          ]}
        />
        <P>34 at census, 5 have left since, 29 of the original students remain, and 2 have joined by reinstatement — 31 in the class today.</P>
      </Section>

      <Section id="c2-progress" n="2.5" title="Progress by semester" lead="One row per closed semester — the shape of the client's Program Data workbook.">
        <Table
          head={["Semester", "Started", "Ended", "Progression", "Why it dropped"]}
          rows={[
            ["Semester 1", "34", "34", "100%", "—"],
            ["Semester 2", "34", "33", "97%", "1 withdrew"],
            ["Semester 3", "34", "32", "94%", "2 withdrew"],
            ["Semester 4", "33", "31", "94%", "1 withdrew, 1 opted out permanently"],
            ["Semester 5", "31", "—", "Running now", "Closing it on Graduate writes this row"],
          ]}
        />
        <Points
          items={[
            <>Between rows: <B>&ldquo;33 ended + 1 reinstated = 34 started&rdquo;</B> — why the next semester started with more.</>,
            <>Below: <B>&ldquo;If semester 5 closed today — 94% · 29 of 31. A projection, not a record.&rdquo;</B></>,
            "A row is written only when Advance or Graduate closes that semester.",
          ]}
        />
      </Section>

      <Section id="c2-grad" n="2.6" title="A graduated cohort" lead="Example: 0525 ADN Traditional. The buttons go; result cards arrive.">
        <Table
          head={["Where", "In progress", "Graduated"]}
          rows={[
            ["Buttons", "Add students · Advance / Graduate · ⋯", "⋯ only"],
            ["Overview", "Exceptions + Census record", "Completion rate · NCLEX · Six-month survey · Census record"],
            ["Roster", "Still active", "Graduated — 36 original + 2 reinstated = 38"],
            ["Progress", "Last row running", "Every row closed"],
          ]}
        />
        <Sub>Completion rate card</Sub>
        <P><B>67%</B> · 36 of 54. 38 graduated, but 2 joined by reinstatement — so the rate is 36/54, not 38/54.</P>
        <Sub>NCLEX licensure card</Sub>
        <P><B>86%</B> first-time pass rate · 31 of 36 with a result. Graduates 38 · with a result 36 · passed first time 31. Results are typed in the Progression Tracker; this card counts them.</P>
        <Sub>Six-month employment survey card</Sub>
        <P>Due <B>November 9, 2025</B> (graduation + 6 months). 36 of 38 graduates have a personal email. <B>See list</B> · <B>Copy emails</B>.</P>
        <Sub>Progress by semester</Sub>
        <Table
          head={["Semester", "Started", "Ended", "Progression"]}
          rows={[
            ["1", "54", "48", "89%"],
            ["2", "48", "43", "90%"],
            ["3", "44", "40", "91%"],
            ["4", "41", "38", "93%"],
            ["5", "38", "38", "100%"],
          ]}
        />
      </Section>

      <Section id="c2-sources" n="2.7" title="Where it comes from">
        <Table
          head={["On this page", "Written on"]}
          rows={[
            ["Name, census, intake", "Create cohort / Edit cohort"],
            ["Students", "Add students"],
            ["Statuses, exceptions", "Student profile → Record a change"],
            ["Progress rows", "Advance / Graduate"],
            ["NCLEX", "Progression Tracker — NCLEX column"],
            ["Survey emails", "Add student form — personal email"],
          ]}
        />
      </Section>

      <Section id="c2-qa" n="2.8" title="Questions">
        <QA
          items={[
            { q: "Why is there no Add students on a graduated cohort?", a: <p>The cohort is finished. Nobody can join it.</p> },
            { q: "Progression says 94% · semester 4, but they are in semester 5. Why?", a: <p>Progression is the last semester that closed. Semester 5 is still running, so it has no rate yet.</p> },
            { q: "Why is the Progress tab empty for some cohorts?", a: <p>The college starts fresh. A cohort already running at go-live has no closed semesters inside the app until the next one closes.</p> },
            { q: "Why can the projection and the table disagree?", a: <p>The projection is &ldquo;if it closed today&rdquo;. The table is what was recorded when it closed.</p> },
          ]}
        />
      </Section>

      {/* ══ 3 CREATE COHORT ════════════════════════════════════════════ */}
      <Chapter
        id="c-create"
        n={3}
        title="Create cohort"
        lead="Betty picks a few things; the app works out the code."
        where="Cohorts → + Create cohort · #/cohorts/new"
      />

      <Section id="c3-story" n="3.1" title="Betty creates a cohort" lead={'Today is September 29, 2026. Betty: "A new ADN class starts in January at Martin, day class."'}>
        <Steps
          items={[
            <>Program <B>ADN</B> · Track <B>Traditional</B> · Site <B>Martin</B> · Sitting <B>a.m.</B></>,
            <>Intake term <B>Spring 2027</B> (January).</>,
            <>The app suggests graduation: ADN is 5 semesters → <B>Summer 2028</B>.</>,
            <>The code appears on the right: <B>0828 ADN</B> · Traditional · Martin · a.m.</>,
            <>Census date is filled in: <B>Jan 8, 2027</B>. Headcount is left empty for now.</>,
            <>Click <B>Create cohort</B>.</>,
          ]}
        />
        <Calc
          lines={[
            "Spring 2027 → Summer 2027 → Fall 2027 → Spring 2028 → Summer 2028",
            "   Sem 1         Sem 2        Sem 3       Sem 4          Sem 5",
            "",
            "Summer = 08 · 2028 = 28   →   0828",
          ]}
        />
        <Table
          head={["Program", "Intake", "Length", "Graduates", "Code"]}
          rows={[
            ["ADN Traditional", "Summer 2025", "5", "Fall 2026", "1226"],
            ["ADN Mobility/Transition", "Fall 2026", "3", "Summer 2027", "0827"],
            ["PN Stand-Alone", "Spring 2027", "3", "Fall 2027", "1227"],
          ]}
        />
      </Section>

      <Section id="c3-fields" n="3.2" title="The three cards">
        <Table
          head={["Card", "Field", "Required", "Notes"]}
          rows={[
            ["Identity", "Program", "Yes", "ADN (5 semesters) · PN (3). Changing it clears the track"],
            ["", "Track", "No", "The program's tracks. Mobility shows 3 semesters"],
            ["", "Site", "Yes", "From Setup → Sites"],
            ["", "Sitting", "No", "a.m. · p.m. · No separate sitting"],
            ["Dates", "Intake term", "Yes", "Spring / Summer / Fall, 2023–2031 — old years for cohorts entered at go-live"],
            ["", "Expected graduation", "Yes", "Suggested from intake + length. Can be changed"],
            ["Census", "Census date", "No", "Suggested: Spring Jan 8 · Summer Jun 3 · Fall Aug 28"],
            ["", "Census headcount", "No", "Typed later, once the census day has passed"],
          ]}
        />
        <P>Create cohort needs Program, Site and both terms. Otherwise: &ldquo;Program, site and both terms are needed.&rdquo;</P>
      </Section>

      <Section id="c3-length" n="3.3" title="Length warning" lead="Shown when Betty changes the graduation term so it no longer matches the program's length.">
        <Calc
          lines={[
            "ADN = 5 semesters. Intake Spring 2027. Betty picks Spring 2028:",
            "Spring 2027 → Summer 2027 → Fall 2027 → Spring 2028   = 4 terms",
          ]}
        />
        <P>&ldquo;That is 4 terms from Spring 2027, and Traditional normally runs 5. Fine if this cohort is held back, running short, or being entered retrospectively — just worth checking.&rdquo;</P>
        <P>It is a reminder, not a block.</P>
      </Section>

      <Section id="c3-dupes" n="3.4" title="Duplicate check">
        <Table
          head={["Case", "Result"]}
          rows={[
            ["Every part the same as an existing cohort", "Red — blocked. “A cohort with this exact identity already exists”"],
            ["Same code, one part different", "Blue — allowed. “1226 is already in use … told apart only by sitting”"],
          ]}
        />
      </Section>

      <Section id="c3-edit" n="3.5" title="Edit cohort">
        <Points
          items={[
            "Cohort page → ⋯ → Edit cohort details. The same page, filled in. Button: Save changes.",
            "This is where the census headcount is typed after the census day.",
            <>Changing the headcount warns: <B>&ldquo;This changes the denominator from 34 to …&rdquo;</B>. On a graduated cohort it also says the reported rate will no longer match what went to ACEN.</>,
          ]}
        />
      </Section>

      <Section id="c3-qa" n="3.6" title="Questions">
        <QA
          items={[
            { q: "Can the code be typed?", a: <p>No. It is always worked out from the graduation term.</p> },
            { q: "Why is the census headcount optional?", a: <p>At creation the census day has not happened. It is counted and entered afterwards.</p> },
            { q: "Can a cohort be deleted?", a: <p>No. A cohort holds regulatory history and stays for good.</p> },
          ]}
        />
      </Section>

      {/* ══ 4 ADD STUDENTS ═════════════════════════════════════════════ */}
      <Chapter
        id="c-add"
        n={4}
        title="Add students"
        lead="Puts students into a cohort — as original intake, or as reinstated joiners."
        where="Cohort page → + Add students · #/cohorts/:id/add-students"
      />

      <Section id="c4-doors" n="4.1" title="Two ways in" lead="Chosen first, because it decides the numbers.">
        <Table
          head={["", "Original intake", "Reinstated joiner"]}
          rows={[
            ["Who", "New — part of the cohort from the start", "Returning from another cohort"],
            ["Chosen from", "Students not yet in a cohort", "Students who left a cohort — same program only"],
            ["Enters at", "Semester 1", "The semester they left (can be changed)"],
            ["Census", "Goes up", "Unchanged"],
            ["Completion counts toward", "This cohort", "Their original cohort"],
          ]}
        />
        <P>The page has three steps: 1 How are they joining? · 2 Choose students · 3 Review / Where each enters. The right side shows what will change before anything is saved.</P>
      </Section>

      <Section id="c4-original" n="4.2" title="Original intake" lead="Example: 0827 PN Stand-Alone Bibb (semester 1, 16 students) + Freya Lindengard and Gaspard Mwangi.">
        <Steps
          items={[
            <>Choose <B>Original intake</B>. Card: &ldquo;Census headcount increases · Chooses from 8 students not yet in a cohort.&rdquo;</>,
            <>Tick students. Columns: Student · <B>Entered</B> (the term they were admitted).</>,
            <>Review: &ldquo;All 2 enter at semester 1 and join the census headcount.&rdquo;</>,
            <>Right side: Active students <B>16 → 18</B> · Census headcount <B>16 → 18</B>.</>,
            <>Click <B>Add 2 to cohort</B>.</>,
          ]}
        />
        <P>The 8 are the students created on Students → Add student without a cohort — the ones shown as &ldquo;Awaiting placement&rdquo;.</P>
        <P>After the census day, adding original intake raises a frozen number, so an orange note says so: &ldquo;Census closed on Sep 2, 2026, so this raises a frozen figure by 2…&rdquo;. It warns; it does not block — loading existing students at go-live needs exactly this.</P>
        <P>Students → Add student with a cohort chosen is the same door for one person: original intake, Active students +1, census +1, and the same warning past the census date.</P>
      </Section>

      <Section id="c4-reinstated" n="4.3" title="Reinstated joiner" lead="Example: 0527 ADN Traditional (semester 4, 36 students, census 41) + Georgia Pemberton.">
        <Steps
          items={[
            <>Choose <B>Reinstated joiner</B>. Card: &ldquo;Excluded from this cohort&rsquo;s completion rate, permanently.&rdquo;</>,
            <>Tick students. Columns: Student · <B>Came from</B> (1226 ADN · Martin · left Sem 4 · May 15, 2026) · <B>How they left</B> (Unsuccessful — nursing).</>,
            <>Where each enters: <B>Semester 4</B> — the semester she left. The dropdown marks &ldquo;where they left&rdquo; and &ldquo;where this cohort is now&rdquo;.</>,
            <>Right side: Active students <B>36 → 37</B> · Census <B>41 → 41</B>.</>,
            <>Click <B>Add 1 to cohort</B>.</>,
          ]}
        />
        <P>The list only offers students from the same program — an ADN cohort shows ADN students (the handbook: reinstatement is to the program the student first applied to).</P>
      </Section>

      <Section id="c4-after" n="4.4" title="After adding">
        <Points
          items={[
            "The page opens the Roster tab.",
            "A message names the door: “2 students added as original intake — counted in the census headcount…”",
            <>New rows are highlighted with a <B>New</B> tag. Entry shows Original intake or Reinstated · Sem 4.</>,
            "No confirm popup — the right side already showed exactly what would change.",
          ]}
        />
      </Section>

      <Section id="c4-qa" n="4.5" title="Questions">
        <QA
          items={[
            { q: "Why can original intake not pick a semester?", a: <p>Original intake means from the start — semester 1.</p> },
            { q: "Why does a reinstated student not raise the census?", a: <p>The census is the first-day count. They were not there.</p> },
            { q: "Can the door be changed later?", a: <p>Not without correcting the cohort&rsquo;s reported figures — which is why it is step 1.</p> },
            { q: "Is there another way to reinstate one student?", a: <p>Yes — the student&rsquo;s profile → Record a change → Reinstate student, choosing the cohort and semester.</p> },
          ]}
        />
      </Section>

      {/* ══ 5 ADVANCE ══════════════════════════════════════════════════ */}
      <Chapter
        id="c-adv"
        n={5}
        title="Advance to next semester"
        lead="At the end of a semester: close it, record its numbers, move the cohort on."
        where="Cohort page → Advance to Sem N · #/cohorts/:id/advance"
      />

      <Section id="c5-page" n="5.1" title="The page" lead="Students on the left in groups; summary, button and what will be written on the right.">
        <Table
          head={["Group", "Shows when", "Comes from"]}
          rows={[
            ["Needs a decision", "Someone failed a course or has an Incomplete", "Record a change"],
            ["Not advancing", "Someone withdrew or opted out", "Record a change"],
            ["Joining as reinstatement", "Reinstated students are due to come in", "Planned joiners"],
            ["Advancing to Semester N", "Always — everyone else", "—"],
          ]}
        />
        <Points
          items={[
            "A group appears only when it has someone in it.",
            <><B>Effective term</B> — the term the next semester runs in, filled in automatically (&ldquo;Semester 4 ran in Fall 2026&rdquo; → Spring 2027). The button needs it.</>,
            <>&ldquo;This cannot be undone. A correction afterwards is recorded as a new event.&rdquo;</>,
          ]}
        />
      </Section>

      <Section id="c5-pass" n="5.2" title="Everyone passes" lead="Example: 0827 ADN Embedded — semester 3 → 4, 22 students, no problems.">
        <Steps
          items={[
            <>Cohort page → <B>Advance to Sem 4</B>.</>,
            <>Effective term <B>Spring 2027</B> is already set.</>,
            <>Left: one group — <B>Advancing to Semester 4 · 22</B>, folded. <B>Review</B> opens the list; each row has a Sem 4 / Repeats switch.</>,
            <>Right: To Semester 4 <B>22</B> · Repeating 0 · Not advancing 0.</>,
            <>What this will write: Cohort position Sem 3 → Sem 4 · Roster next term 22 → 22 · Semester 3 closes started 22 · ended 22 · <B>100%</B>.</>,
            <>Click <B>Advance 22 students</B>.</>,
          ]}
        />
        <P>Afterwards the cohort page says: &ldquo;Advanced to Semester 4, effective Spring 2027 — 22 advanced. The closing semester was recorded as 22/22 = 100%.&rdquo;</P>
      </Section>

      <Section id="c5-fail" n="5.3" title="Some students fail" lead="Example: 0527 ADN Traditional — semester 4 → 5, 36 students.">
        <Table
          head={["Student", "What happened", "Group", "Default"]}
          rows={[
            ["Odalys Vergara", "Failed NUR 211", "Needs a decision", "Repeats"],
            ["Beckett Lyle", "Failed NUR 211", "Needs a decision", "Repeats"],
            ["Ashley Rowe", "Incomplete in NUR 211, due Oct 2", "Needs a decision", "Sem 5 — not counted yet"],
            ["Cole Bassett", "Withdrawal in process", "Not advancing", "— “Finish or cancel it first”"],
            ["Marcus Teague", "Withdrew", "Not advancing", "—"],
            ["Jonah Pruitt, Maribel Ocasio", "Coming back from 0526 ADN, entering Sem 5", "Joining", "Ticked"],
            ["31 others", "Passed", "Advancing", "Sem 5"],
          ]}
        />
        <Sub>The defaults — Betty can change any of them</Sub>
        <Table
          head={["Status", "Default", "Why"]}
          rows={[
            ["Failed a nursing course", "Repeats", "Nursing courses are taken in order"],
            ["Failed an academic course", "Advances", "Academic courses can be taken out of order"],
            ["Incomplete", "Advances", "Moves on, but is left out of this semester's count until finished"],
          ]}
        />
        <P>Not advancing has no switch — the decision was made on the student&rsquo;s profile. Joining has a tick box per student; Betty unticks anyone who is not coming.</P>
      </Section>

      <Section id="c5-numbers" n="5.4" title="The numbers — 0527 ADN">
        <Table
          head={["This transition", "", "Who"]}
          rows={[
            ["To Semester 5", "32", "31 passed + Ashley"],
            ["Repeating Semester 4", "2", "Odalys, Beckett"],
            ["Not advancing", "2", "Cole, Marcus"],
            ["Joining", "2", "Jonah, Maribel"],
          ]}
        />
        <Calc
          lines={[
            "Started the semester              36",
            "Cole, Marcus left                − 2",
            "Still in class                    34",
            "Ashley not counted yet           − 1",
            "Ended                             33      33 ÷ 36 = 92%   (provisional)",
            "",
            "When Ashley finishes              34      34 ÷ 36 = 94%",
            "",
            "Roster next term    34 still in + 2 joining = 36",
          ]}
        />
        <P>The button reads <B>Advance 32 students</B> — the number moving to semester 5.</P>
      </Section>

      <Section id="c5-qa" n="5.5" title="Questions">
        <QA
          items={[
            { q: "Can an advance be undone?", a: <p>No. A correction is recorded as a new event.</p> },
            { q: "Why can withdrawn students not be chosen here?", a: <p>Leaving was already decided on the student&rsquo;s profile, with a date and a reason. This screen only reports it.</p> },
            { q: "Why is Ashley advancing but not counted?", a: <p>Client question 14: an Incomplete is left out of Ended until it is finished. When it is, this semester&rsquo;s figure is restated (question 18).</p> },
            { q: "Why do repeaters count in Ended?", a: <p>They sat the semester and stay in the cohort — repeating is not leaving.</p> },
            { q: "What about the last semester?", a: <p>There is no Advance there. The cohort page shows Graduate cohort instead.</p> },
          ]}
        />
      </Section>

      {/* ══ 6 GRADUATE ═════════════════════════════════════════════════ */}
      <Chapter
        id="c-grad"
        n={6}
        title="Graduate cohort"
        lead="At the end of the last semester: finish the cohort and record its completion rate."
        where="Cohort page → Graduate cohort · #/cohorts/:id/graduate"
      />

      <Section id="c6-page" n="6.1" title="The page" lead="Example: 1226 ADN Traditional — census 34, roster 31.">
        <Points
          items={[
            <><B>Completion date</B> — filled in from the cohort: Dec 12, 2026. Applies to everyone; a student can be given their own date in their row.</>,
            "Left: students in groups. Right: Completion rate · This graduation · the button.",
            <>An orange note: <B>&ldquo;On time versus late is recorded only here.&rdquo;</B> After graduation it cannot be worked out again, and ACEN asks for it.</>,
          ]}
        />
        <P>When everyone has passed, the left side has only one group — Finishing on time.</P>
      </Section>

      <Section id="c6-groups" n="6.2" title="Four groups">
        <Table
          head={["Group", "Who", "Students", "Choice", "Comes from"]}
          rows={[
            ["Finishing beyond the advertised length", "Reinstated students — they started with an earlier cohort", "Dwayne Ferris (Reinstated Sem 3) · Nadia Sowell (Reinstated Sem 4)", "On time / Late — default Late", "Add students"],
            ["Cannot complete", "A failed course or an unfinished Incomplete", "Talia Brennan (NUR 221 · due Oct 4) · Reuben Ortiz (NUR 221)", "Not graduating / Graduating — default Not graduating", "Record a change"],
            ["Not graduating", "Withdrew or opted out", "Iris Kovacs (Withdrawal in process)", "None", "Record a change"],
            ["Finishing on time", "Everyone else", "26 students", "On time / Late — default On time", "—"],
          ]}
        />
        <Table
          head={["", "Cannot complete", "Not graduating"]}
          rows={[
            ["The student is", "Still in the program", "Gone"],
            ["Can graduate later", "Yes — finish the Incomplete, or pass the course", "Only by being reinstated"],
            ["Switch", "Yes", "No"],
          ]}
        />
      </Section>

      <Section id="c6-rate" n="6.3" title="Completion and on time">
        <Calc
          lines={[
            "Completion  =  original students finishing on time  ÷  census",
            "            =  26 ÷ 34  =  76%",
            "",
            "Graduating              28   (26 on time + Dwayne + Nadia)",
            "On time                 26",
            "Beyond advertised length 2",
            "Not graduating           3   (Talia, Reuben, Iris)",
          ]}
        />
        <P>28 graduate, but 2 joined by reinstatement — they are excluded from this cohort&rsquo;s fraction and count toward the cohort they started in.</P>
        <Sub>How the switches move the rate</Sub>
        <Table
          head={["Betty does", "Completion", "Graduating", "Not graduating"]}
          rows={[
            ["Nothing — defaults", "26/34 = 76%", "28", "3"],
            ["Marks one original student Late", "25/34 = 74%", "28", "3"],
            ["Opts Talia in — her Incomplete is done", "27/34 = 79%", "29", "2"],
          ]}
        />
        <P>An original student marked Late is not counted — &ldquo;1 original student is marked late, so not counted — ACEN counts on-time completion only.&rdquo;</P>
      </Section>

      <Section id="c6-steps" n="6.4" title="Betty's steps">
        <Steps
          items={[
            "Check the completion date.",
            "Finishing beyond — Dwayne and Nadia are Late. Correct.",
            "Cannot complete — has Talia finished her Incomplete? If yes, switch her to Graduating.",
            "Not graduating — nothing to do.",
            "Check the right side.",
            <>Click <B>Graduate 28 students</B>.</>,
          ]}
        />
        <P>Afterwards: &ldquo;Cohort graduated — 28 students, Dec 12, 2026 — 26 on time, 2 beyond the advertised length. Completion rate recorded as 26/34 = 76%.&rdquo; The cohort moves to the Graduated tab; NCLEX results are then entered in the Progression Tracker.</P>
      </Section>

      <Section id="c6-qa" n="6.5" title="Questions">
        <QA
          items={[
            { q: "Why are reinstated students Late by default?", a: <p>They started with an earlier cohort, so they have taken longer than the program&rsquo;s length.</p> },
            { q: "An academic fail can advance — why can it not graduate?", a: <p>Advancing asks &ldquo;can they carry on?&rdquo;. Graduating asks &ldquo;is everything finished?&rdquo;. An unmet course is unmet.</p> },
            { q: "Why keep Cannot complete and Not graduating apart?", a: <p>One has a decision to make and the students are still in the program; the other has no decision and the students have left.</p> },
            { q: "Can graduation be undone?", a: <p>No. The cohort is closed and stays on the list for good.</p> },
          ]}
        />
      </Section>

      {/* ══ 7 REINSTATED JOURNEY ═══════════════════════════════════════ */}
      <Chapter
        id="c-rein"
        n={7}
        title="Reinstated journey"
        lead="One student who leaves and comes back — the flow that crosses every screen above."
      />

      <Section id="c7-normal" n="7.1" title="A normal cohort, start to finish" lead="1226 ADN, nobody leaving.">
        <Steps
          items={[
            "Create cohort — intake Summer 2025, the app names it 1226.",
            "Add students — Original intake, 34.",
            "Census day, Jun 4, 2025 — 34, frozen.",
            "Each semester — grades in the Tracker; problems through Record a change.",
            "End of each semester — Advance. The semester's numbers are saved.",
            "End of semester 5 (Dec 2026) — Graduate cohort. Completion = on-time graduates ÷ 34.",
            "After graduation — NCLEX results in the Tracker.",
          ]}
        />
      </Section>

      <Section id="c7-georgia" n="7.2" title="Georgia's journey" lead="Georgia Pemberton — a real student in the app.">
        <Calc
          lines={[
            "1226 ADN   Sem 1 → Sem 2 → Sem 3 → Sem 4 ✗ failed (May 15, 2026)",
            "                                      │",
            "                           reinstatement exams, semesters 1–3",
            "                                      │",
            "0527 ADN                            Sem 4 → Sem 5 → graduates May 2027",
          ]}
        />
        <Steps
          items={[
            <>She fails a nursing course. Betty records it on her profile: <B>Record a change → Mark unsuccessful — nursing course</B>. She leaves 1226.</>,
            "She sits a reinstatement exam for each earlier semester. The Director of Nursing Programs and the Associate Dean decide she is eligible; passing counts those semesters as complete (client question 7).",
            <>She must repeat semester 4. The cohort in semester 4 now is <B>0527 ADN</B>.</>,
            <>Betty adds her: <B>0527 ADN → Add students → Reinstated joiner → Georgia</B>. Entry semester 4. (Or: her profile → Record a change → Reinstate student.)</>,
            "She studies and graduates with 0527. Her NCLEX result is entered on 0527 in the Tracker.",
          ]}
        />
        <P>The college&rsquo;s handbook: reinstatement must be applied for within one year; it is to the same program; a student who fails semester 1 applies again as a new student.</P>
      </Section>

      <Section id="c7-counted" n="7.3" title="Where she is counted">
        <Table
          head={["", "1226 ADN — where she started", "0527 ADN — where she finishes"]}
          rows={[
            ["In the census", "Yes — one of the 34", "No"],
            ["In the completion rate", "No — she finishes late (May 2027, after Dec 2026)", "No — she is not original intake"],
            ["On the roster", "As a student who left", "Reinstated · Sem 4"],
            ["Grades", "Semesters 1–4", "Semesters 4–5"],
            ["NCLEX", "—", "Entered here"],
          ]}
        />
        <Key>
          Completion only counts students who finish on time. Georgia finishes
          after 1226&rsquo;s graduation, so she would not count for 1226 even if
          she were credited back — nothing on the graduated 1226 page needs to
          change.
        </Key>
      </Section>

      <Section id="c7-qa" n="7.4" title="Questions">
        <QA
          items={[
            { q: "Is there a move button between cohorts?", a: <p>For a student who failed: no — they leave, then are reinstated, because an exam and an approval sit in between. For an active student: Record a change → Transfer cohort.</p> },
            { q: "If she comes back immediately, is it different?", a: <p>No. Semester 4 has to be repeated, and the next semester-4 class is always a later cohort.</p> },
            { q: "Does Betty need to open the graduated 1226 cohort for her?", a: <p>No. Everything for Georgia after she returns happens on 0527.</p> },
            { q: "Can she be reinstated into a PN cohort?", a: <p>No. The list only offers students of the same program.</p> },
          ]}
        />
      </Section>

      {/* ══ WORDS ═══════════════════════════════════════════════════════ */}
      <Section id="c-words" n={8} title="Words">
        <Words
          items={[
            ["Cohort", "A group who start together and graduate together."],
            ["Cohort code", "Graduation month and year — 1226 = December 2026."],
            ["Track", "A route through a program: Traditional, Embedded, Mobility/Transition, Stand-Alone."],
            ["Bridge", "NUR 209 — the first term of Mobility/Transition. No semester number."],
            ["Census", "The first-days headcount. Frozen. Every completion rate divides by it."],
            ["Progression", "Ended ÷ started, for one semester."],
            ["Completion", "Original students graduating on time ÷ census."],
            ["Original intake", "In the cohort from the start. In its census."],
            ["Reinstated joiner", "Came back from another cohort. Not in this census; counts toward the cohort they started in."],
            ["Effective term", "The term the next semester runs in, set when advancing."],
            ["On time / Late", "Whether a graduate finished within the program's length. Recorded only at graduation."],
          ]}
        />
      </Section>
    </Guide>
  );
}

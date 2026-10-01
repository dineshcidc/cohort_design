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
   DEVELOPER GUIDE — REPORTS › ABN

   🆕 REWRITTEN 2026-09-29 — Dinesh. Replaces the 2026-09-24 map page
   (mapPieces.jsx) with the grouped explain.jsx shape. Source:
   docs/06-Dinesh-Explantion/Reports/abn.md, brought up to date with Betty's
   answers of 2026-09-28 — three reports a year, due in April, the ABN login
   removed, graduation-day survey for placement, module numbers per report,
   total clock hours.

   Every screen was opened and read in the running app on 2026-09-29 (ADN,
   PN Bibb, the sheet, FY 2025 archive). If this page and the app disagree,
   the app is right.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const GROUPS = [
  {
    id: "b-basics",
    n: 0,
    label: "Basics",
    items: [
      ["b0-what", "What it is"],
      ["b0-acen", "ABN and ACEN"],
      ["b0-three", "Three reports a year"],
      ["b0-when", "Year and due date"],
      ["b0-kinds", "Four kinds of module"],
      ["b0-carry", "Last year's answers"],
    ],
  },
  {
    id: "b-list",
    n: 1,
    label: "Report list",
    items: [
      ["b1-open", "The open year"],
      ["b1-older", "Older years"],
    ],
  },
  {
    id: "b-work",
    n: 2,
    label: "Worksheet",
    items: [
      ["b2-layout", "The page"],
      ["b2-modules", "The 17 modules"],
      ["b2-confirm", "Confirm, not save"],
    ],
  },
  {
    id: "b-counted",
    n: 3,
    label: "Counted modules",
    items: [
      ["b3-sites", "3 Institutional sites"],
      ["b3-students", "9 Nursing students"],
      ["b3-grad", "13 Graduation rate"],
      ["b3-place", "14 Job placement rate"],
    ],
  },
  {
    id: "b-setup",
    n: 4,
    label: "Curriculum (from Setup)",
    items: [
      ["b4-table", "Module 10"],
      ["b4-hours", "Clock hours"],
    ],
  },
  {
    id: "b-facts",
    n: 5,
    label: "College facts and writing",
    items: [
      ["b5-facts", "College facts"],
      ["b5-written", "Changes and attestation"],
    ],
  },
  {
    id: "b-sheet",
    n: 6,
    label: "Sheet to copy",
    items: [
      ["b6-sheet", "The sheet"],
      ["b6-submit", "Module 17 — submit"],
    ],
  },
  {
    id: "b-archive",
    n: 7,
    label: "What was sent",
    items: [["b7-frozen", "FY 2025, as it went"]],
  },
  { id: "b-words", n: 8, label: "Words", items: [] },
  { id: "b-qa", n: 9, label: "Questions", items: [] },
];

export default function ReportsAbnGuide() {
  return (
    <Guide groups={GROUPS}>
      <OneLine
        who={[
          ["Who uses it", "Betty — the Director of Nursing Programs"],
          ["When", "Once a year — due in April"],
          ["Changes anything?", "It prepares the answers; Betty types them into ABN's website"],
        ]}
      >
        Once a year the college reports to the Alabama Board of Nursing — 17
        modules, typed into ABN&rsquo;s own website. This menu has every answer
        ready, in ABN&rsquo;s order.
      </OneLine>

      {/* ══ 0 BASICS ═══════════════════════════════════════════════════ */}
      <Chapter id="b-basics" n={0} title="Basics" lead="What ABN is, and the six ideas the screens are built on." />

      <Section id="b0-what" n="0.1" title="What it is">
        <Points
          items={[
            "ABN — the Alabama Board of Nursing — is the state regulator. It licenses nurses and approves nursing programs.",
            "The annual report is required by law (Alabama Administrative Code 610-X-3-.03(6)).",
            "Betty logs in to ABN's website and fills 17 modules, saving each one. Once submitted, it cannot be changed.",
          ]}
        />
        <Key>
          Like ACEN, this is a preparation tool. The app sends nothing to ABN.
          It gives Betty the answers in ABN&rsquo;s order, to copy across.
        </Key>
      </Section>

      <Section id="b0-acen" n="0.2" title="ABN and ACEN">
        <Table
          head={["", "ACEN", "ABN"]}
          rows={[
            ["Who", "Private accreditor", "State government"],
            ["Why", "Accreditation", "The law — required to run the program"],
            ["Year", "July 1 – June 30", "October 1 – September 30"],
            ["Size", "About 14 figures a program type", "17 modules, mostly college facts"],
            ["Targets", "Yes — faculty ELA", "None"],
            ["Graduation method", "Fixed by ACEN (on time)", "The college states its own method"],
            ["Reports a year", "One", "Three"],
          ]}
        />
      </Section>

      <Section id="b0-three" n="0.3" title="Three reports a year" lead={'Betty, 2026-09-28: "the Martin and Bibb PN Stand-alone programs require separate reports for a total of three reports."'}>
        <Table
          head={["Report", "Covers", "Program type", "Modules"]}
          rows={[
            ["ADN, with the Embedded PN", "ADN Traditional · Embedded · Mobility/Transition · Martin", "1plus1", "17"],
            ["PN Stand-Alone, Martin", "Evening PN · Martin campus", "PN", "16"],
            ["PN Stand-Alone, Bibb", "Evening PN · Bibb campus", "PN", "16"],
          ]}
        />
        <Points
          items={[
            <><B>1plus1</B> is ABN&rsquo;s name for an ADN with a PN exit — our Embedded track. Its extra module, 4 (one-plus-one PN option), is on the ADN report only — so the PN reports number their modules 1–16.</>,
            "Each student is on exactly one report.",
          ]}
        />
        <Calc lines={["ADN 164  +  PN Martin 18  +  PN Bibb 16  =  198   (the Dashboard's active students)"]} />
      </Section>

      <Section id="b0-when" n="0.4" title="Year and due date">
        <Points
          items={[
            <>The ABN year runs <B>October 1 – September 30</B>. FY 2026 = October 1, 2025 – September 30, 2026.</>,
            <>It is due the <B>following April</B>, and ABN gives <B>two weeks</B> to complete and submit (Betty, 2026-09-28).</>,
            "The report list card shows neither the period nor the due date — only FY 2026 and its status. No exact due date is kept — ABN announces it.",
          ]}
        />
      </Section>

      <Section id="b0-kinds" n="0.5" title="Four kinds of module" lead="Only four of the seventeen are student data.">
        <Table
          head={["Kind", "Badge", "Modules", "Who fills it"]}
          rows={[
            ["Counted", "Counted here", "3 Sites · 9 Nursing students · 13 Graduation · 14 Job placement", "The app, from student data"],
            ["From Setup", "From Setup", "10 Curriculum", "The app, from the course catalog"],
            ["College facts", "From the college", "1, 2, 4, 5, 6, 7, 8, 11, 12", "Betty"],
            ["Writing", "From the college", "15 Substantive changes · 16 Attestation", "Betty"],
          ]}
        />
        <P>Module 17, Preview &amp; submit, happens on ABN&rsquo;s website.</P>
      </Section>

      <Section id="b0-carry" n="0.6" title="Last year's answers" lead="College facts rarely change. So each year starts from the last one.">
        <Points
          items={[
            "From the second year, each report opens with its own last year's answers as a draft — the ADN report from the ADN report, Bibb from Bibb.",
            "Nothing is copied until Betty acts: her first edit, or Confirm, makes the module this year's.",
            "One-year counts — survey replies, applicants turned away — never come forward.",
            "The very first year opens empty (the college starts fresh, client question 8).",
          ]}
        />
        <P>ABN&rsquo;s own portal also opens with some answers from last year — this does the same for every module.</P>
      </Section>

      {/* ══ 1 LIST ═════════════════════════════════════════════════════ */}
      <Chapter id="b-list" n={1} title="Report list" lead="One card per ABN year, three reports inside." where="Reports → ABN · #/reports/abn" />

      <Section id="b1-open" n="1.1" title="The open year">
        <P>&ldquo;Three reports a year to the Alabama Board of Nursing — the ADN (1plus1, because its Embedded track can leave with a PN) and one for each Stand-Alone PN. The answers are typed into ABN&rsquo;s own website, module by module.&rdquo;</P>
        <Table
          head={["Row", "Status"]}
          rows={[
            ["Open report year · FY 2026", "Not started"],
            ["ADN · ADN, with the Embedded PN", "Not started"],
            ["PN · PN Stand-Alone, Martin", "Not started"],
            ["PN · PN Stand-Alone, Bibb", "Not started"],
          ]}
        />
        <P>Each report row opens its worksheet. <B>Sheet to copy into ABN&rsquo;s form</B> has a link per report: ADN · PN Martin · PN Bibb.</P>
        <P>🆕 <B>Download PDF</B> at the right of each year card&rsquo;s foot, the same button as ACEN (Betty, 2026-10-01). One file holds the year&rsquo;s three reports — ADN · PN Martin · PN Bibb — each on a new page with its own band: an unsent report shows today&rsquo;s answers marked <B>Draft</B>, a sent one what was sent.</P>
      </Section>

      <Section id="b1-older" n="1.2" title="Older years">
        <P>Report year · FY 2025 · <B>Sent April 15, 2026</B> — ADN sent Apr 14, PN Martin Apr 15, PN Bibb Apr 15. Each opens what was sent.</P>
      </Section>

      {/* ══ 2 WORKSHEET ════════════════════════════════════════════════ */}
      <Chapter id="b-work" n={2} title="Worksheet" lead="One report's 17 modules, one at a time, in ABN's order." where="#/reports/abn/2026/adn/institution" />

      <Section id="b2-layout" n="2.1" title="The page" lead="A full-width page — Betty keeps it beside ABN's website.">
        <Table
          head={["Part", "Shows"]}
          rows={[
            ["Header", "FY 2026 · ADN, with the Embedded PN · October 1, 2025 – September 30, 2026 · Back to ABN reports"],
            ["Left rail", "“Modules, in ABN's order” — all 17 numbered, each marked Confirmed or Not started · “0 of 16 confirmed”"],
            ["Module", "Module 3 of 17 · title · source badge · status"],
            ["Fields", "The questions, in ABN's wording"],
            ["Footer", "‹ previous module · “1 left blank” · Confirm and continue"],
          ]}
        />
        <P>The address carries the report and module: <B>#/reports/abn/2026/pn-bibb/sites</B>.</P>
      </Section>

      <Section id="b2-modules" n="2.2" title="The 17 modules">
        <Table
          head={["#", "Module", "Kind"]}
          rows={[
            ["1", "Institution — accreditation, status, last and next visit", "College fact"],
            ["2", "Nursing program — accreditation, concept-based curriculum, program type", "College fact"],
            ["3", "Institutional sites", "Counted"],
            ["4", "ADN with one-plus-one PN option — faculty teaching only PN / only ADN / both (ADN report only)", "College fact"],
            ["5", "Budget allocations (FTEs) — total, administrative, faculty, clinical, support", "College fact"],
            ["6", "Faculty & clinical supervisor degrees", "College fact"],
            ["7", "Ratios — faculty to students", "College fact"],
            ["8", "Personnel vacancies", "College fact"],
            ["9", "Nursing students", "Counted"],
            ["10", "Curriculum", "From Setup"],
            ["11", "Curriculum — standardized testing", "College fact"],
            ["12", "Clinical sites outside Alabama", "College fact"],
            ["13", "Graduation rate", "Counted"],
            ["14", "Job placement rate", "Counted"],
            ["15", "Substantive changes", "Writing"],
            ["16", "Attestation", "Writing"],
            ["17", "Preview & submit", "On ABN's website"],
          ]}
        />
        <P>Questions appear only when they apply — &ldquo;By which organization?&rdquo; shows after &ldquo;Is your institution accredited? Yes&rdquo;.</P>
      </Section>

      <Section id="b2-confirm" n="2.3" title="Confirm, not save">
        <Points
          items={[
            "Typing is kept as it is typed — there is no Save button.",
            <><B>Confirm and continue</B> means &ldquo;I have checked this module&rdquo; — ABN&rsquo;s SAVE &amp; CONTINUE. It ticks the module and opens the next.</>,
            "A counted module needs a Confirm too: a figure the app worked out still has to be looked at before it goes to a regulator.",
            "Editing a confirmed module takes its tick away.",
          ]}
        />
      </Section>

      {/* ══ 3 COUNTED ══════════════════════════════════════════════════ */}
      <Chapter id="b-counted" n={3} title="Counted modules" lead="The four the app works out from student data." />

      <Section id="b3-sites" n="3.1" title="3 Institutional sites">
        <Table
          head={["Report", "Site", "Address", "Coordinator", "Nursing students"]}
          rows={[
            ["ADN", "Martin", "1801 Campus Drive, Martin, AL 35045", "Dr. Yolanda Prewitt", "164"],
            ["PN Bibb", "Bibb", "410 Cahaba Street, Centreville, AL 35042", "Annette Kirkland", "16"],
          ]}
        />
        <P>Name, address and coordinator come from Setup → Sites — &ldquo;A site, address or coordinator wrong? Change it in Setup.&rdquo; The count has Show working.</P>
      </Section>

      <Section id="b3-students" n="3.2" title="9 Nursing students" lead="Students counted by the level of the nursing course they are in.">
        <Table
          head={["Field", "ADN", "PN Bibb"]}
          rows={[
            ["Students in NUR 100 or NUR 1000 courses", "88", "16"],
            ["Students in NUR 200 or NUR 2000 courses", "76", "0 — no NUR 200-level courses"],
            ["NUR 300 / NUR 400", "0 — none in this curriculum", "0"],
            ["Qualified applicants not admitted because of program limits", "Typed — “Nothing in the student records holds this”", "Typed"],
            ["What stopped them being admitted?", "Not enough faculty · clinical placements · space · budget", "Same"],
          ]}
        />
        <P>88 + 76 = 164, the ADN report&rsquo;s students.</P>
      </Section>

      <Section id="b3-grad" n="3.3" title="13 Graduation rate">
        <Points
          items={[
            <>ADN FY 2026: <B>79.27% — 65 of 82</B>. &ldquo;Fiscal year · October 1, 2025 – September 30, 2026. Cohorts that finished in the year, from the 3 that started them.&rdquo; With Show working.</>,
            <><B>Method of calculation</B> — typed: &ldquo;ABN asks for your own method, in a sentence or two. Kept from year to year so it stays the same.&rdquo;</>,
          ]}
        />
        <Key>
          ABN lets the college state its own method, so this rate can differ
          from ACEN&rsquo;s on-time completion for the same year. Both are
          right — the app does not try to make them match.
        </Key>
      </Section>

      <Section id="b3-place" n="3.4" title="14 Job placement rate">
        <P>&ldquo;From the survey graduates fill in on graduation day. The six-month email survey gets too few replies to give ABN a rate.&rdquo; (Betty, 2026-09-28)</P>
        <Table
          head={["Field", "Filled by"]}
          rows={[
            ["Graduates who answered the graduation-day survey", "Betty"],
            ["Of those, with a job as an LPN or RN", "Betty"],
            ["Is the rate from all graduates, or from those who replied?", "Betty"],
            ["Job placement rate", "Worked out once both counts are in"],
            ["Method of calculation", "Betty — “ABN wants the method, and whether it is a total or a sample”"],
          ]}
        />
        <P>Different from ACEN, which takes the six-month survey.</P>
      </Section>

      {/* ══ 4 SETUP ════════════════════════════════════════════════════ */}
      <Chapter id="b-setup" n={4} title="Curriculum (from Setup)" lead="Module 10 — every course, read from the course catalog." />

      <Section id="b4-table" n="4.1" title="Module 10">
        <Table
          head={["Course", "Title", "Credit", "Theory hrs", "Lab hrs", "Clinical hrs", "Description"]}
          rows={[
            ["NUR 112", "Fundamental Concepts of Nursing", "7", "60", "90", "45", "On ABN's form from last year"],
            ["NUR 113", "Nursing Concepts I", "8", "60", "45", "135", "On ABN's form from last year"],
            ["BIO 201", "Anatomy & Physiology I", "4", "45", "30", "—", "On ABN's form from last year"],
            ["ELEC", "Humanities — all electives as one row", "3", "45", "0", "—", "Miscellaneous Electives"],
          ]}
        />
        <Points
          items={[
            "Course descriptions stay on ABN's form from last year (Betty, 2026-09-28), so a missing description here is not a gap.",
            "“A course, credit or hour wrong? Change it in Setup.”",
          ]}
        />
      </Section>

      <Section id="b4-hours" n="4.2" title="Clock hours">
        <P>ABN asks for total hours for the course, not hours a week.</P>
        <Calc
          lines={[
            "Total hours  =  hours a week  ×  15 weeks",
            "",
            "NUR 112   theory 4 × 15 = 60   lab 6 × 15 = 90   clinical 3 × 15 = 45",
          ]}
        />
      </Section>

      {/* ══ 5 FACTS ════════════════════════════════════════════════════ */}
      <Chapter id="b-facts" n={5} title="College facts and writing" lead="What only the college knows. Betty types these." />

      <Section id="b5-facts" n="5.1" title="College facts">
        <Table
          head={["Module", "Asks for"]}
          rows={[
            ["1 Institution", "Accredited? By whom, status, last visit, next visit"],
            ["2 Nursing program", "Program accreditation, concept-based curriculum, program type"],
            ["4 One-plus-one PN option", "Faculty and clinical supervisors teaching only PN · only ADN · both (ADN only)"],
            ["5 Budget (FTEs)", "Total, administrative, faculty, clinical supervisors, support — counted as ABN's FTE Matrix says"],
            ["6 Degrees", "Faculty and supervisors by degree — doctorate, master's, bachelor's…"],
            ["7 Ratios", "Faculty to students"],
            ["8 Vacancies", "Open posts and why"],
            ["11 Standardized testing", "Tests such as ATI or HESI"],
            ["12 Clinical sites outside Alabama", "Whether students go out of state"],
          ]}
        />
        <P>Each shows how many answers are still blank. From the second year they open with last year&rsquo;s answers (0.6).</P>
      </Section>

      <Section id="b5-written" n="5.2" title="Changes and attestation">
        <Points
          items={[
            <><B>15 Substantive changes</B> — what changed in the program this year, in words.</>,
            <><B>16 Attestation</B> — is the person filling in the report the Nursing Program Administrator listed with ABN? Their name and title; and a tick that the administrator has attested to the eight items on ABN&rsquo;s signature page.</>,
          ]}
        />
      </Section>

      {/* ══ 6 SHEET ════════════════════════════════════════════════════ */}
      <Chapter id="b-sheet" n={6} title="Sheet to copy" lead="Every answer in ABN's order, one module at a time." where="#/reports/abn/2026/adn/preview" />

      <Section id="b6-sheet" n="6.1" title="The sheet">
        <Points
          items={[
            "“FY 2026 · ADN, with the Embedded PN — the sheet to copy. Every answer in the order ABN's form asks for it.”",
            "Left: the 17 modules. Right: one module's answers, each with Copy, and Edit in the worksheet.",
            "At the top, what is not ready: “16 of 16 modules are not confirmed yet, and 42 answers are blank” — with Continue with module 1.",
            "Module 1 notes: “The institution's name and address fill in by themselves on ABN's form. Only these answers are typed.”",
            "🆕 Download PDF, top right beside Back to the worksheet — all modules in one file, not just the one on screen (Betty, 2026-10-01).",
          ]}
        />
        <Calc lines={["Betty's screen:   [ this app — one module ]   [ ABN's website — the same module ]", "                  Copy → paste … SAVE & CONTINUE on ABN … next module"]} />
      </Section>

      <Section id="b6-submit" n="6.2" title="Module 17 — submit">
        <Steps
          items={[
            <>Readiness: <B>Modules confirmed</B> · <B>Nothing is blank</B> — &ldquo;Every module is confirmed&rdquo;.</>,
            <><B>Press PREVIEW on ABN&rsquo;s form.</B></>,
            <><B>Press SUBMIT on ABN&rsquo;s form.</B></>,
            <><B>Mark it as sent here</B> — &ldquo;Mark FY 2026 ADN, with the Embedded PN as sent? This records what the college told ABN, on today&rsquo;s date.&rdquo;</>,
          ]}
        />
        <P>Each of the three reports is marked sent on its own.</P>
      </Section>

      {/* ══ 7 ARCHIVE ══════════════════════════════════════════════════ */}
      <Chapter id="b-archive" n={7} title="What was sent" lead="A sent report, frozen." where="#/reports/abn/archive/2025/adn" />

      <Section id="b7-frozen" n="7.1" title="FY 2025, as it went">
        <Points
          items={[
            "“FY 2025 · ADN, with the Embedded PN — what was sent. October 1, 2024 – September 30, 2025 — exactly as it went to ABN.”",
            "“Sent April 14, 2026 by …”",
            "The same 17 modules, read only. Module 1: accredited Yes · SACSCOC · Full accreditation · last visit 2019 · next visit 2029.",
            "🆕 Download PDF, top right — the frozen answers, marked Sent with the date.",
          ]}
        />
        <Key>ABN cannot be changed after submit, so the app keeps exactly what went — and never recalculates it.</Key>
      </Section>

      {/* ══ 8 WORDS ════════════════════════════════════════════════════ */}
      <Section id="b-words" n={8} title="Words">
        <Words
          items={[
            ["ABN", "Alabama Board of Nursing — the state regulator."],
            ["Module", "One page of ABN's form. 17 on the ADN report, 16 on each PN report."],
            ["1plus1", "ABN's program type for an ADN with a PN exit — our Embedded track."],
            ["FY", "ABN's year, October 1 – September 30."],
            ["Confirm", "“I have checked this module” — ABN's Save & Continue."],
            ["Counted here", "Worked out by the app from student data."],
            ["From the college", "Only the college knows it — Betty types it."],
            ["Clock hours", "Total hours for a course — hours a week × 15."],
          ]}
        />
      </Section>

      {/* ══ 9 QUESTIONS ════════════════════════════════════════════════ */}
      <Section id="b-qa" n={9} title="Questions">
        <QA
          items={[
            { q: "Does the app submit to ABN?", a: <p>No. Betty types into ABN&rsquo;s website. The app gives her the answers in ABN&rsquo;s order.</p> },
            { q: "Why three reports?", a: <p>Betty: the Martin and Bibb Stand-Alone PNs each need their own report, beside the ADN. Each student is on exactly one.</p> },
            { q: "Why do the PN reports have 16 modules?", a: <p>Module 4, the one-plus-one PN option, is only for the ADN (1plus1). The PN reports number 1–16.</p> },
            { q: "Why can the graduation rate differ from ACEN's?", a: <p>ABN lets the college state its method; ACEN fixes on-time completion. Both are right.</p> },
            { q: "Which survey is job placement from?", a: <p>For ABN, the graduation-day survey. For ACEN, the six-month survey.</p> },
            { q: "Why is the curriculum description column empty?", a: <p>ABN keeps last year&rsquo;s descriptions on its own form.</p> },
            { q: "Why 60 hours for NUR 112 theory, when the catalog says 4?", a: <p>The catalog holds hours a week; ABN wants hours for the course — 4 × 15.</p> },
            { q: "Why Confirm instead of Save?", a: <p>Typing is kept as it is typed. Confirm records that someone checked the module — like ABN&rsquo;s own Save &amp; Continue.</p> },
            { q: "Does next year start empty?", a: <p>No. Each report opens with its own last year&rsquo;s answers as a draft — except one-year counts. Only the first year is empty.</p> },
            { q: "When is it due?", a: <p>The April after the year ends; ABN gives two weeks.</p> },
          ]}
        />
      </Section>
    </Guide>
  );
}

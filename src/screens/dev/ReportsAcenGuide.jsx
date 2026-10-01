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
   DEVELOPER GUIDE — REPORTS › ACEN

   🆕 REWRITTEN 2026-09-29 — Dinesh. Replaces the 2026-09-23 map page
   (mapPieces.jsx) with the grouped explain.jsx shape used by every other
   menu. Source: docs/06-Dinesh-Explantion/Reports/acenfull.md, brought up to
   date with everything after it — Betty's answers to Q15–Q19 (2026-09-25:
   the October 12–23 window, 85% of those who replied, personal email,
   Section 1) and the ADN rename.

   Every screen was opened and read in the running app on 2026-09-29. If this
   page and the app disagree, the app is right.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const GROUPS = [
  {
    id: "a-basics",
    n: 0,
    label: "Basics",
    items: [
      ["a0-what", "What it is"],
      ["a0-people", "Four parties"],
      ["a0-asks", "What ACEN asks"],
      ["a0-ela", "Expected level (ELA)"],
      ["a0-sources", "Where each figure comes from"],
      ["a0-periods", "Three periods — no date picker"],
      ["a0-when", "When it is due"],
    ],
  },
  {
    id: "a-list",
    n: 1,
    label: "Report list",
    items: [
      ["a1-open", "The open year"],
      ["a1-older", "Older years"],
    ],
  },
  {
    id: "a-general",
    n: 2,
    label: "General information",
    items: [
      ["a2-cards", "Four cards"],
      ["a2-confirm", "Filling and confirming"],
    ],
  },
  {
    id: "a-work",
    n: 3,
    label: "Program worksheet",
    items: [
      ["a3-shape", "Four cards, two programs"],
      ["a3-enrol", "1 Enrollment"],
      ["a3-completion", "2 Program completion"],
      ["a3-nclex", "3 NCLEX first-time pass rate"],
      ["a3-placement", "4 Job placement"],
      ["a3-verdict", "Met or not met"],
    ],
  },
  {
    id: "a-sheet",
    n: 4,
    label: "Sheet to send",
    items: [
      ["a4-sheet", "The sheet"],
      ["a4-sent", "Mark as sent"],
    ],
  },
  {
    id: "a-archive",
    n: 5,
    label: "What was sent",
    items: [
      ["a5-frozen", "Frozen"],
      ["a5-2025", "2025, as it went"],
    ],
  },
  { id: "a-words", n: 6, label: "Words", items: [] },
  { id: "a-qa", n: 7, label: "Questions", items: [] },
];

export default function ReportsAcenGuide() {
  return (
    <Guide groups={GROUPS}>
      <OneLine
        who={[
          ["Who uses it", "Betty — the Director of Nursing Programs"],
          ["When", "Once a year, in October"],
          ["Changes anything?", "It prepares the answers; Betty types them into ACEN's own form"],
        ]}
      >
        Once a year the college tells its accreditor, ACEN, how its programs
        did. This menu gathers every figure ACEN asks for, so Betty can copy
        them into ACEN&rsquo;s website.
      </OneLine>

      {/* ══ 0 BASICS ═══════════════════════════════════════════════════ */}
      <Chapter id="a-basics" n={0} title="Basics" lead="Read these first — the rest of ACEN follows from them." />

      <Section id="a0-what" n="0.1" title="What it is">
        <Key>
          It is a preparation tool, not a submission tool. The app sends
          nothing to ACEN. Betty types the answers into ACEN&rsquo;s own form.
          The app saves her the work of finding them.
        </Key>
        <P>Betty&rsquo;s own words (question 1): &ldquo;I log in and type in the numbers.&rdquo; So there is no PDF and no upload.</P>
      </Section>

      <Section id="a0-people" n="0.2" title="Four parties">
        <Table
          head={["Who", "What they do", "Inside or outside the college"]}
          rows={[
            ["Betty", "Director of Nursing Programs. The one who uses this menu", "Inside"],
            ["Faculty", "The college's own nursing teachers. They set the targets (ELA)", "Inside"],
            ["The Board", "Alabama Board of Nursing. Licenses nurses; sends NCLEX results", "Outside — state government"],
            ["ACEN", "The accreditor. Asks for this report", "Outside"],
          ]}
        />
        <P>The common mistake: faculty are not outsiders. They are the college&rsquo;s own team.</P>
      </Section>

      <Section id="a0-asks" n="0.3" title="What ACEN asks" lead="Three outcomes, and one headcount — for each program type (ADN and PN).">
        <Table
          head={["", "Question"]}
          rows={[
            ["Enrollment", "How many students are enrolled? (a headcount, not an outcome)"],
            ["1 · Completion", "How many finished the program on time?"],
            ["2 · Licensure", "What share passed NCLEX at the first attempt?"],
            ["3 · Placement", "How many graduates are working in nursing?"],
          ]}
        />
        <P>Plus <B>Section 1 — General information</B> about the college itself, answered once for both program types.</P>
      </Section>

      <Section id="a0-ela" n="0.4" title="Expected level (ELA)" lead="For each outcome ACEN asks: what was your target, what happened, did you meet it, and if not, what is your plan?">
        <Points
          items={[
            <><B>ELA — Expected Level of Achievement</B> — the target.</>,
            <>Set by the <B>faculty</B>, in their Systematic Evaluation Plan. Not by ACEN, not by the app.</>,
            "The app starts with the faculty's current targets; Betty changes them on the worksheet when the faculty moves one.",
          ]}
        />
        <Table
          head={["", "Completion", "Licensure", "Placement"]}
          rows={[
            ["ADN", "50%", "80%", "85%"],
            ["PN", "50%", "80%", "20%"],
          ]}
        />
        <P>PN placement is 20% on purpose — the screen says why: &ldquo;most PN graduates continue into the ADN program rather than take a nursing job.&rdquo;</P>
      </Section>

      <Section id="a0-sources" n="0.5" title="Where each figure comes from" lead="Every figure on the worksheet carries a badge naming its source.">
        <Table
          head={["Badge", "Meaning", "Where Betty gets it"]}
          rows={[
            ["Counted here", "The app counts it", "Nowhere — click Show working to see the sum"],
            ["From the Board", "Alabama Board of Nursing", "Their email each January, and their website"],
            ["From your faculty", "The faculty's target", "The evaluation plan"],
            ["From your graduates", "The six-month employment survey", "The survey replies"],
            ["Worked out above", "Calculated from two figures above it", "Nowhere — automatic"],
          ]}
        />
        <Key>
          Only three figures are the app&rsquo;s own: enrollment, completion and
          number of graduates. The badge says which file to open — Betty types
          everything.
        </Key>
      </Section>

      <Section id="a0-periods" n="0.6" title="Three periods — no date picker" lead="The figures for one report come from three different stretches of time.">
        <Table
          head={["Figure", "Period in the 2026 report"]}
          rows={[
            ["Completion, graduates", "Academic year · July 1, 2025 – June 30, 2026"],
            ["Enrollment", "Census date · October 2026"],
            ["NCLEX", "Calendar year · January 1 – December 31, 2025"],
          ]}
        />
        <Key>
          So there is no reporting-period date picker. One range would be right
          for one figure and silently wrong for the other two. Betty picks a
          year; each figure prints its own period underneath.
        </Key>
      </Section>

      <Section id="a0-when" n="0.7" title="When it is due">
        <Points
          items={[
            <>ACEN&rsquo;s form is open <B>October 12 – October 23, 2026</B>, due by <B>11:59 pm ET</B> (Betty, question 15).</>,
            "The window is kept per year in the app's ACEN settings. The report list card no longer shows it; the copy sheet still says when the form closes.",
          ]}
        />
      </Section>

      {/* ══ 1 LIST ═════════════════════════════════════════════════════ */}
      <Chapter id="a-list" n={1} title="Report list" lead="One report a year." where="Reports → ACEN · #/reports/acen" />

      <Section id="a1-open" n="1.1" title="The open year">
        <P>&ldquo;One report a year: general information about the college once, then each program type.&rdquo;</P>
        <Table
          head={["Row", "What it is", "Status"]}
          rows={[
            ["Open report · 2026", "The year ACEN is asking for now", "Not sent yet"],
            ["S1 · General information", "The college — once for both program types", "Not started"],
            ["ADN · Associate Degree Nursing", "ADN Traditional · ADN Embedded · ADN Mobility/Transition", "Not started"],
            ["PN · Practical Nursing", "PN Stand-Alone", "Not started"],
          ]}
        />
        <P>Each row opens its worksheet. <B>Sheet to send to ACEN</B> opens the copy sheet.</P>
        <P>🆕 <B>Download PDF</B> sits at the right of each year card&rsquo;s foot (Betty, 2026-10-01). An unsent year downloads today&rsquo;s sheet marked <B>Draft</B>; a sent year downloads what was sent.</P>
        <P>The row is a year, not a program, because ACEN takes one submission a year covering both.</P>
      </Section>

      <Section id="a1-older" n="1.2" title="Older years">
        <Points
          items={[
            "“What the college has already sent. These are held as they went and cannot be edited.”",
            <>2025 — <B>Sent October 20, 2025</B> — S1, ADN, PN all Sent. <B>See what was sent for 2025</B>.</>,
            "A search box finds a year once there are many.",
          ]}
        />
      </Section>

      {/* ══ 2 GENERAL ══════════════════════════════════════════════════ */}
      <Chapter id="a-general" n={2} title="General information" lead="Section 1 of ACEN's form — about the college, once for both program types." where="#/reports/acen/2026/general" />

      <Section id="a2-cards" n="2.1" title="Four cards">
        <Table
          head={["Card", "ACEN items", "Asks for"]}
          rows={[
            ["1 The institution", "1–9", "Governing organization and address, institution type, ownership, single-purpose, special focus, institutional accreditor, state nursing regulator"],
            ["2 CEO and nurse administrator", "10, 15–16", "Name, credentials, phone, email for each — and whether ACEN's copy is correct"],
            ["3 Locations", "11–14", "Main campus address; each additional location (Bibb): status, programs, start year, address, distance"],
            ["4 Nursing faculty", "17", "Full-time and part-time nursing faculty"],
          ]}
        />
        <P>A ring at the top counts progress: <B>0 of 4 cards checked</B>.</P>
      </Section>

      <Section id="a2-confirm" n="2.2" title="Filling and confirming">
        <Steps
          items={[
            "The first card is open. Every field starts empty.",
            <>Some fields show Betty&rsquo;s own earlier answer as a hint — e.g. &ldquo;Betty&rsquo;s answer: Southern Association of Colleges and Schools Commission on Colleges (SACSCOC).&rdquo;</>,
            <>The card counts what is left — &ldquo;8 still blank&rdquo;.</>,
            <><B>Confirm</B> ticks the card and opens the next one.</>,
            "Editing a confirmed card takes its tick away.",
          ]}
        />
        <P>The first card also says: &ldquo;Some choices here are our reading of ACEN&rsquo;s list. If their form offers different wording, pick the closest and tell us.&rdquo;</P>
      </Section>

      {/* ══ 3 WORKSHEET ════════════════════════════════════════════════ */}
      <Chapter id="a-work" n={3} title="Program worksheet" lead="One per program type. Four cards — ACEN's four questions." where="#/reports/acen/2026/adn · /pn" />

      <Section id="a3-shape" n="3.1" title="Four cards, two programs">
        <Table
          head={["", "ADN worksheet", "PN worksheet"]}
          rows={[
            ["Covers", "ADN Traditional · Embedded · Mobility/Transition", "PN Stand-Alone"],
            ["Card 3 title", "NCLEX-RN first-time pass rate", "NCLEX-PN first-time pass rate"],
            ["Placement target", "85%", "20% — with its reason on screen"],
          ]}
        />
        <P>Every counted figure has <B>Show working</B>: it opens the sum right there on the page, not on a new screen, so Betty can check each number as she goes.</P>
      </Section>

      <Section id="a3-enrol" n="3.2" title="1 Enrollment" lead="How many students are enrolled in the program? · Census date · October 2026 · Counted here.">
        <Table
          head={["ADN — 164 across 6 cohorts", "Studying"]}
          rows={[
            ["1226 ADN Traditional", "31"],
            ["0527 ADN Traditional", "35"],
            ["0527 ADN Mobility/Transition", "10"],
            ["0827 ADN Traditional", "42"],
            ["0827 ADN Embedded", "22"],
            ["0528 ADN Embedded", "24"],
            ["Total", "164"],
          ]}
        />
        <P>PN: <B>34 across 2 cohorts</B>. 164 + 34 = 198, the Dashboard&rsquo;s active students.</P>
        <P>Everyone on a running cohort who has not left is counted — including anyone with an Incomplete or a failed course, because they are still being taught.</P>
      </Section>

      <Section id="a3-completion" n="3.3" title="2 Program completion" lead="How many students completed the program on time? · Academic year · Counted here.">
        <Points
          items={[
            <><B>PN 2026:</B> 89.29% — 25 of 28. &ldquo;Finished within the advertised length, from the census intake of 2 cohorts.&rdquo;</>,
            <><B>ADN 2026:</B> &ldquo;No cohort finished inside this window.&rdquo; The two 0525 ADN cohorts finished May 9, 2025 — the screen lists them: &ldquo;These finished outside the window, so they are in another report: … 2025 report.&rdquo;</>,
          ]}
        />
        <Calc
          lines={[
            "Completion  =  graduates from the original intake who finished on time",
            "            ÷  census headcount of the cohorts that finished in the window",
          ]}
        />
        <P>Then the target (from your faculty, 50%) and the verdict.</P>
      </Section>

      <Section id="a3-nclex" n="3.4" title="3 NCLEX first-time pass rate" lead="What share of your graduates passed at the first attempt? · Calendar year · January 1 – December 31, 2025 · From the Board.">
        <Points
          items={[
            "“The Board emails this to the Director of Nursing Programs each January, and publishes it on their website. A graduate who passed on a retake does not count here.”",
            "Betty types the Board's figure.",
            "Target 80% — “ACEN requires a target on this one.”",
          ]}
        />
      </Section>

      <Section id="a3-placement" n="3.5" title="4 Job placement">
        <P>
          The card opens with: &ldquo;Both figures come from the survey the Director of Nursing Programs emails graduates six months after they leave — not the pre-employment survey they fill in on graduation day, which records job offers rather than employment.&rdquo;
        </P>
        <Table
          head={["Field", "Source", "PN 2026"]}
          rows={[
            ["How many graduates were there in total?", "Counted here", "27 — 25 on time, plus 2 who joined from another cohort"],
            ["How many replied to the six-month survey?", "From your graduates", "typed"],
            ["How many of those said they are working in nursing?", "From your graduates", "typed"],
            ["Job placement rate", "Worked out above", "working ÷ replied"],
          ]}
        />
        <Points
          items={[
            "The rate is out of those who replied (Betty, question 16).",
            "Hint under the survey count: “Graduates of Summer 2025, Fall 2025 and Spring 2026. Anyone who graduated after April 23, 2026 is not six months out by October 23 — count the replies you have when you file.”",
            "The graduated cohort page has a Six-month employment survey card with Copy emails, built from each student's personal email.",
          ]}
        />
        <P>Why graduates (27) differs from on-time completers (25): two students joined by reinstatement. They graduated, but they are not in this cohort&rsquo;s on-time completion.</P>
      </Section>

      <Section id="a3-verdict" n="3.6" title="Met or not met">
        <Points
          items={[
            <>Each card ends with <B>&ldquo;Did you meet your expected level?&rdquo;</B> — worked out: <B>Met — 89.29% against 50%</B>.</>,
            "Until the figure is in: “Waiting on the figure above.”",
            "Below target, a Plan for improvement box appears — ACEN asks for it.",
          ]}
        />
      </Section>

      {/* ══ 4 SHEET ════════════════════════════════════════════════════ */}
      <Chapter id="a-sheet" n={4} title="Sheet to send" lead="Every figure in the order ACEN's form asks for it, ready to copy." where="#/reports/acen/2026/preview" />

      <Section id="a4-sheet" n="4.1" title="The sheet">
        <Points
          items={[
            "Three tabs: General information · Associate Degree Nursing · Practical Nursing.",
            "One row per ACEN field, each with a Copy button.",
            "“The per cent signs are left off on purpose, because ACEN's form does not want them.”",
            "Anything still blank says so, with a link back to the worksheet.",
            "🆕 Download PDF, top right beside the title — every tab in one file (Betty, 2026-10-01).",
          ]}
        />
        <Calc
          lines={[
            "Betty's screen:   [ this app — the sheet ]   [ ACEN's website — their form ]",
            "                    Copy  →  paste   ·   Copy  →  paste   …   then SUBMIT on ACEN",
          ]}
        />
      </Section>

      <Section id="a4-sent" n="4.2" title="Mark as sent">
        <P>
          At the bottom, for the open year only: &ldquo;This app does not send anything to ACEN — you type these figures into their own form. Once you have done that, come back and mark 2026 as sent here.&rdquo; · &ldquo;ACEN&rsquo;s form closes at 11:59 pm ET on October 23, 2026.&rdquo; · <B>Mark 2026 as sent</B>.
        </P>
        <P>Marking it sent freezes the sheet as it is and moves the year to Older year reports.</P>
      </Section>

      {/* ══ 5 ARCHIVE ══════════════════════════════════════════════════ */}
      <Chapter id="a-archive" n={5} title="What was sent" lead="Last year's answers, exactly as they went." where="#/reports/acen/archive/2025" />

      <Section id="a5-frozen" n="5.1" title="Frozen">
        <Points
          items={[
            "“Sent October 20, 2025 by …” — the date and who marked it.",
            "The same three tabs, no Copy, nothing editable.",
            "🆕 Download PDF, top right — the frozen rows, marked Sent with the date.",
          ]}
        />
        <Key>
          The app keeps what was sent, and counts everything else. If a record
          is corrected later, today&rsquo;s count may differ — but what went to
          ACEN does not change. That is a fact, not a figure to recalculate.
        </Key>
      </Section>

      <Section id="a5-2025" n="5.2" title="2025, as it went">
        <Table
          head={["Figure", "ADN", "PN"]}
          rows={[
            ["Students currently enrolled", "164", "34"],
            ["Program completion rate", "71.43 · target 50 · Met", "82.14 · target 50 · Met"],
            ["NCLEX first-time pass rate", "78.26 · target 80 · Not met", "84.62 · target 80 · Met"],
            ["Graduates in the period", "52", "24"],
            ["Replied · employed in nursing", "31 · 27", "18 · 4"],
            ["Job placement rate", "87.10 · target 85 · Met", "22.22 · target 20 · Met"],
          ]}
        />
        <P>ADN NCLEX was not met, so it carries its plan: &ldquo;Two graduates sat in December after a delayed application. Review sessions have moved to the final term from the 2026 intake.&rdquo;</P>
      </Section>

      {/* ══ 6 WORDS ════════════════════════════════════════════════════ */}
      <Section id="a-words" n={6} title="Words">
        <Words
          items={[
            ["ACEN", "The accreditor. Asks for this report once a year."],
            ["The Board", "Alabama Board of Nursing. Sends NCLEX results."],
            ["Faculty", "The college's own nursing teachers. Set the targets."],
            ["Outcome", "Completion, licensure or placement."],
            ["ELA", "Expected level of achievement — the faculty's target."],
            ["Census date", "The day enrollment is counted."],
            ["First-time pass rate", "Passed NCLEX at the first attempt ÷ those who sat."],
            ["Six-month survey", "The Director's email to graduates, six months after they leave."],
            ["Section 1", "General information about the college."],
          ]}
        />
      </Section>

      {/* ══ 7 QUESTIONS ════════════════════════════════════════════════ */}
      <Section id="a-qa" n={7} title="Questions">
        <QA
          items={[
            { q: "Does the app send the report to ACEN?", a: <p>No. Betty types the figures into ACEN&rsquo;s website. The app gathers them and gives her a sheet to copy from.</p> },
            { q: "Which figures does the app work out itself?", a: <p>Enrollment, on-time completion and the number of graduates. Placement rate and the verdicts are calculated from figures on the page. The rest are typed from their source.</p> },
            { q: "Who sets the 50 / 80 / 85 targets?", a: <p>The faculty. They are defaults Betty can change on the worksheet.</p> },
            { q: "Why is there no date range to pick?", a: <p>Completion, enrollment and NCLEX each have a different period. One range would be wrong for two of them without anyone noticing.</p> },
            { q: "Why is ADN completion empty for 2026?", a: <p>No ADN cohort finished between July 1, 2025 and June 30, 2026. The 0525 cohorts finished in May 2025 — they are in the 2025 report.</p> },
            { q: "Why do graduates (27) and on-time completers (25) differ?", a: <p>Two graduates joined by reinstatement. They count as graduates, but not toward this cohort&rsquo;s on-time completion.</p> },
            { q: "Which survey is placement from?", a: <p>The six-month employment survey — not the graduation-day survey, which records job offers, not jobs.</p> },
            { q: "Why no PDF?", a: <p>ACEN takes the answers on its own form. A file would have nowhere to go.</p> },
            { q: "What if a number changes after it was sent?", a: <p>The archive keeps what was sent. It is never recalculated.</p> },
            { q: "Why is Section 1 empty the first time?", a: <p>Nothing about the college is invented. Betty fills it once; earlier answers show as hints.</p> },
          ]}
        />
      </Section>
    </Guide>
  );
}

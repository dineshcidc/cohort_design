import { Guide, Key, OneLine, P, Points, QA, Section, Steps, Table, Words } from "./explain";

/* ============================================================================
   DEVELOPER GUIDE — SETUP › SITES

   🆕 REWRITTEN 2026-09-29 — Dinesh, in the explain.jsx shape. Every dialog
   was opened in the running app that day.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const CONTENTS = [
  ["si-what", "What it is"],
  ["si-list", "The table"],
  ["si-view", "View and edit"],
  ["si-new", "New site"],
  ["si-delete", "Delete"],
  ["si-where", "Where it is used"],
  ["si-words", "Words"],
  ["si-qa", "Questions"],
];

export default function SetupSitesGuide() {
  return (
    <Guide contents={CONTENTS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director"],
          ["When", "Rarely — a new campus, a new coordinator"],
          ["Changes anything?", "Yes — the campuses every cohort is filed under"],
        ]}
      >
        Where the college teaches. Two campuses today — Martin and Bibb.
      </OneLine>

      <Section id="si-what" n={1} title="What it is">
        <P>
          Page line: <B>&ldquo;Where the college teaches. The Board of Nursing asks for each site by name, with its address, administrator and student count, once a year.&rdquo;</B>
        </P>
        <P>Every cohort belongs to one site. The site list here is the one the Create cohort form offers.</P>
      </Section>

      <Section id="si-list" n={2} title="The table">
        <Table
          head={["Site", "Address", "Administrator", "Students"]}
          rows={[
            ["Martin", "1801 Campus Drive, Martin, AL 35045", "Dr. Yolanda Prewitt", "182"],
            ["Bibb", "410 Cahaba Street, Centreville, AL 35042", "Annette Kirkland", "16"],
          ]}
        />
        <Points
          items={[
            "Students = active students at that site, counted from its cohorts — never typed. 182 + 16 = 198, the Dashboard's active students.",
            <>Each row has three actions: <B>View</B> · <B>Edit</B> · <B>Delete</B>.</>,
            <><B>+ New site</B> at the top.</>,
          ]}
        />
      </Section>

      <Section id="si-view" n={3} title="View and edit">
        <Table
          head={["Field", "Required", "Notes"]}
          rows={[
            ["Site name", "Yes", "“A site needs a name — it is the first thing the Board asks for.” Two sites cannot share a name"],
            ["Full address", "No", "As it should be posted — street, city, AL ZIP"],
            ["Nursing Program Administrator or Site Coordinator", "No", "The person the Board lists for the site"],
            ["Nursing students", "—", "Counted: “counted from 7 cohorts here” — 182 for Martin"],
          ]}
        />
        <P>View shows the site read-only, with <B>Edit site</B>. Edit has <B>Save site</B> · Cancel.</P>
      </Section>

      <Section id="si-new" n={4} title="New site">
        <Steps
          items={[
            "Sites → + New site.",
            "Site name, full address, administrator.",
            <><B>Add site</B>.</>,
            "It appears in the Create cohort form's Site list.",
          ]}
        />
      </Section>

      <Section id="si-delete" n={5} title="Delete" lead="Only a site nothing points at can be deleted.">
        <P>Delete on Martin says:</P>
        <Key>
          &ldquo;Martin cannot be deleted. It carries 182 nursing students across
          7 cohorts in progress, and every one of those records names this site.
          A site can be removed once nothing points at it — when its last cohort
          has graduated, or its cohorts have been moved to another campus.&rdquo;
        </Key>
      </Section>

      <Section id="si-where" n={6} title="Where it is used">
        <Table
          head={["Screen", "Uses"]}
          rows={[
            ["Cohorts → Create cohort", "The Site list"],
            ["Cohort list / Student list", "The Site filter"],
            ["Reports → ABN", "Each site's name, address, administrator and student count"],
          ]}
        />
      </Section>

      <Section id="si-words" n={7} title="Words">
        <Words
          items={[
            ["Site", "A campus — Martin or Bibb."],
            ["Administrator", "Nursing Program Administrator or Site Coordinator for that campus."],
            ["Students", "Active students on cohorts at the site."],
          ]}
        />
      </Section>

      <Section id="si-qa" n={8} title="Questions">
        <QA
          items={[
            { q: "Is the student count typed?", a: <p>No. It is counted from the site&rsquo;s running cohorts.</p> },
            { q: "Why can Martin not be deleted?", a: <p>Cohorts and students are filed under it. Deleting it would leave those records naming a site that does not exist.</p> },
            { q: "Where does the Create cohort form get Martin and Bibb?", a: <p>From this list. Add a site here and it appears there.</p> },
          ]}
        />
      </Section>
    </Guide>
  );
}

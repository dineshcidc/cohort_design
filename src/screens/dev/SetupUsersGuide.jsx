import { Guide, Key, OneLine, P, Points, QA, Section, Steps, Table, Words } from "./explain";

/* ============================================================================
   DEVELOPER GUIDE — SETUP › USERS & ACCESS

   🆕 REWRITTEN 2026-09-29 — Dinesh, in the explain.jsx shape. Every dialog
   was opened in the running app that day.
   ========================================================================= */

const B = ({ children }) => <b className="font-semibold text-ink">{children}</b>;

const CONTENTS = [
  ["us-what", "What it is"],
  ["us-roles", "Roles"],
  ["us-list", "The table"],
  ["us-add", "Add a person"],
  ["us-edit", "Edit"],
  ["us-off", "Deactivate"],
  ["us-on", "Give access again"],
  ["us-words", "Words"],
  ["us-qa", "Questions"],
];

export default function SetupUsersGuide() {
  return (
    <Guide contents={CONTENTS}>
      <OneLine
        who={[
          ["Who uses it", "Betty · Director"],
          ["When", "Someone joins or leaves the staff"],
          ["Changes anything?", "Yes — who can sign in"],
        ]}
      >
        Everyone who can sign in to the app. Four people today.
      </OneLine>

      <Section id="us-what" n={1} title="What it is">
        <P>
          Page line: <B>&ldquo;Everyone who can sign in. A role is a job title, not a permission — all staff reach every screen.&rdquo;</B>
        </P>
        <Key>
          There are no permission levels. Every person sees and can do
          everything (client question 9a). The role only says what their job
          is.
        </Key>
      </Section>

      <Section id="us-roles" n={2} title="Roles" lead="Three job titles.">
        <Table
          head={["Role", "Area", "Does"]}
          rows={[
            ["Director of Nursing Programs", "Oversight", "Reads dashboards, signs off regulatory reports"],
            ["Associate Dean", "Program administration", "Monitors progression, handles the exceptions"],
            ["Administrative Secretary", "Daily data entry", "Enters students, grades and statuses"],
          ]}
        />
      </Section>

      <Section id="us-list" n={3} title="The table">
        <Table
          head={["Person", "Role", "Status", "Last sign-in"]}
          rows={[
            ["Betty Wilson · YOU", "Director of Nursing Programs", "Active", "Signed in now"],
            ["Marcus Okonjo", "Associate Dean", "Active", "Sep 15, 8:12 AM"],
            ["Rhonda Bassett", "Administrative Secretary", "Active", "Sep 15, 7:41 AM"],
            ["Tyrell Vance", "Administrative Secretary", "Deactivated", "Aug 29, 4:03 PM"],
          ]}
        />
        <Table
          head={["Row", "Actions"]}
          rows={[
            ["You", "Edit only — you cannot deactivate yourself"],
            ["Active person", "Edit · Deactivate"],
            ["Deactivated person", "Edit · Give access again"],
          ]}
        />
        <P>A deactivated person stays on the list, marked Deactivated. Nobody is ever deleted.</P>
      </Section>

      <Section id="us-add" n={4} title="Add a person">
        <Steps
          items={[
            <>Users &amp; Access → <B>+ Add person</B>.</>,
            <><B>Full name</B> and <B>Email address</B> (both required). The email is what they sign in with; two people cannot share one.</>,
            <><B>Role</B> — defaults to Administrative Secretary.</>,
            <><B>Add person</B>. &ldquo;An invitation goes to this address, with a link to set their own password.&rdquo;</>,
          ]}
        />
      </Section>

      <Section id="us-edit" n={5} title="Edit">
        <P>The same fields — full name, email (&ldquo;This is what they sign in with&rdquo;), role. Button: <B>Save changes</B>. Everyone can be edited, including you.</P>
      </Section>

      <Section id="us-off" n={6} title="Deactivate" lead={'"Deactivate Marcus Okonjo?"'}>
        <Points
          items={[
            "Their sign-in stops working immediately. Any session they have open ends.",
            "Their record stays. They remain named on every grade, status change and cohort they entered — the history does not move.",
            "They stay on the list, marked deactivated, and access can be given back at any time.",
          ]}
        />
        <P>What they see at sign-in:</P>
        <Key>
          &ldquo;This account has been deactivated. Your password is not the
          problem. Someone with administrator access can turn it back on —
          contact the administrator.&rdquo;
        </Key>
        <P>Buttons: Cancel · <B>Deactivate</B>.</P>
      </Section>

      <Section id="us-on" n={7} title="Give access again" lead={'"Give Tyrell Vance access again?"'}>
        <Points
          items={[
            "They can sign in again, with the same password as before.",
            "Nothing was lost while the account was off — they stayed named on every record they entered.",
          ]}
        />
        <P>Buttons: Cancel · <B>Restore access</B>.</P>
      </Section>

      <Section id="us-words" n={8} title="Words">
        <Words
          items={[
            ["Role", "A job title. Not a permission."],
            ["Active", "Can sign in."],
            ["Deactivated", "Cannot sign in. Still on the list, still named on their records."],
            ["You", "The person signed in. Cannot deactivate themselves."],
          ]}
        />
      </Section>

      <Section id="us-qa" n={9} title="Questions">
        <QA
          items={[
            { q: "Does a Secretary see less than the Director?", a: <p>No. Everyone reaches every screen. The role is a job title.</p> },
            { q: "Why deactivate instead of delete?", a: <p>A person&rsquo;s name is on the grades and changes they entered. Deleting them would break that history.</p> },
            { q: "Can I deactivate myself?", a: <p>No. Your row only offers Edit.</p> },
            { q: "How does a new person get a password?", a: <p>From the invitation email — they set their own.</p> },
          ]}
        />
      </Section>
    </Guide>
  );
}

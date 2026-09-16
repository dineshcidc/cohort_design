import {
  Annotated,
  Facts,
  Fold,
  Headline,
  Heading,
  Missing,
  Part,
  Wire,
  Zone,
} from "./pieces";

/* ============================================================================
   DEVELOPER GUIDE — SETUP › USERS & ACCESS

   ── THE WARNING IS NOT A CAVEAT HERE. IT IS THE MODULE. ─────────────────
   Every other map in this guide opens with a wireframe and keeps its warnings
   inside the parts. This one puts a paragraph first, and it earns the place:

     🔑 A ROLE GRANTS NOTHING. Client Q9a, Betty's own words: "same level of
        access."

   A developer who does not read that sentence will build a permissions table,
   wire it to route guards, and ship a product where a Director believes she
   limited a secretary and did not. That is not a layout mistake that gets
   caught in review — it is a security model that reads as working.

   ⚠️ Which is also why this guide does NOT argue for the decision. It is the
   client's answer, recorded, and the job here is to make sure nobody builds
   past it by accident.
   ========================================================================= */

function ListSketch() {
  return (
    <Wire label="#/setup/users">
      <Zone n={1} label="Users & Access" sub="a role is a job title, not a permission" />
      <Zone label="Person | Role | Status | Last sign-in | ·" sub="the header" />
      <Zone n={2} label="BW  Betty Whitfield  YOU" sub="Director · Oversight · —" />
      <Zone label="MO  Marcus Okonjo" sub="Associate Dean · active · 8:12" />
      <Zone n={3} label="TV  Tyrell Vance" sub="Administrative Secretary · DEACTIVATED" />
      <Zone n={4} label="✏ 🚫" sub="edit · deactivate — no bin, no eye" />
    </Wire>
  );
}

function FormSketch() {
  return (
    <Wire label="dialog · Add user">
      <Zone n={1} label="Name" />
      <Zone label="Email" sub="checked for shape, and against the other three" />
      <Zone n={2} label="Role" sub="dropdown — with nine words under it" />
      <Zone n={3} label="An invitation will be sent" sub="a link, never a password" />
      <Zone label="Cancel · Save" />
    </Wire>
  );
}

function DeactivateSketch() {
  return (
    <Wire label="dialog · Deactivate Tyrell Vance?">
      <Zone n={1} label="They can no longer sign in" />
      <Zone label="Their name stays on everything they entered" />
      <Zone n={2} label="What they will see at the login screen" sub="quoted" />
      <Zone label="Cancel · Deactivate" />
    </Wire>
  );
}

export default function SetupUsersGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          Four staff accounts. Two screens — the list, and the form behind a
          row — plus the dialog that switches an account off.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who opens it", value: "Director" },
              { label: "How often", value: "When somebody joins or leaves" },
              { label: "How many rows", value: "4, and it stays 4" },
              { label: "Roles", value: "Director · Associate Dean · Administrative Secretary" },
            ]}
          />
        </div>
      </div>

      {/* ── THE ONE WARNING — and it is the module ────────────────────── */}
      <div className="rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
        <p className="text-label font-medium text-warn-600">
          Read this before you build anything here
        </p>
        <p className="mt-2 max-w-3xl text-body text-ink">
          <strong>A role grants nothing.</strong> The client was asked whether
          certain actions should be limited to certain people and answered:
          “same level of access.” All four staff can reach everything.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          So <span className="font-mono text-data">role</span> is a label — a
          job title, stored and displayed, wired to nothing. Do not build
          permissions behind it, and do not let the UI imply them.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          ⚠️ A list with a Role column looks exactly like an access-control
          screen. A Director setting somebody to “Administrative Secretary”
          would believe she had limited what they can reach — and she would not
          have. A permission system that does not exist is worse than none,
          because somebody relies on it. That is why the screens say so out
          loud, twice.
        </p>
      </div>

      {/* ── THE SCREENS ───────────────────────────────────────────────── */}
      <div>
        <Heading note="Open the one you are building.">The screens</Heading>

        <div className="flex flex-col gap-3">
          <Fold
            open
            n={1}
            title="List page"
            route="#/setup/users"
            line="Four rows. The line under the title is the most important thing on the screen."
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Title, and the sentence under it"
                sub="It says a role is a job title, not a permission, before the columns get a chance to imply otherwise."
                careful="Do not shorten this away. It is said here and again on the role field — the two moments the wrong belief can form are reading the list and choosing a role."
              />
              <Part
                n={2}
                title="Your own row"
                sub="Marked YOU. Built from the session at read time, not stored twice."
                data="Name, email and role come from the same live store the profile screen writes to, so renaming yourself moves this list."
                careful="No last-sign-in timestamp on your own row — the person reading it is signed in by definition, and printing 'now' in a history column is noise."
              />
              <Part
                n={3}
                title="A deactivated row"
                sub="Still listed, still named, still carrying its last sign-in."
                data="The date is the last time they COULD sign in. A deactivated account with a recent sign-in is what a leaver looks like the day after they leave."
              />
              <Part
                n={4}
                title="Two actions — edit and deactivate"
                sub="No eye, and no bin."
                careful="No eye because every fact about a person is already on the row. No bin because deactivation is not deletion — a secretary who entered two years of grades is named on every one of those changes. Your own row has no deactivate control at all, rather than one that refuses."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="Add / edit user"
            route="dialog, from Add user or the pencil"
            line="One dialog for both. Three fields: name, email, role."
          >
            <Annotated sketch={<FormSketch />}>
              <Part
                n={1}
                title="Name and email"
                sub="The email is checked for shape and against the other accounts."
                careful="Email is the sign-in identity. Changing it is changing how somebody gets in, not correcting a typo on a record."
              />
              <Part
                n={2}
                title="Role — a dropdown, with nine words under it"
                sub="Three job titles from the client's own table."
                data="Each role also carries one short clause about what that person does — on the list, that clause is the only content the column has."
                careful="This is the most misleading control in the product if it is left to speak for itself. The hint is short on purpose — three lines of prose here teaches people to skip the form's prose, including the sentence that matters. The long version lives once, on the list."
              />
              <Part
                n={3}
                title="Adding a user sends an invitation"
                sub="A link the person follows to set their own password."
                careful="A LINK, never a password. A password in an email is a password that stays in an inbox forever. This reversed an earlier decision to make the admin tell the new person by hand — that turned a system event into a human errand somebody forgets on a Friday."
              />
            </Annotated>
          </Fold>

          <Fold
            n={3}
            title="Deactivate"
            route="dialog, from the 🚫 on a row"
            line="Not a delete, and the dialog's job is to say so."
          >
            <Annotated sketch={<DeactivateSketch />}>
              <Part
                n={1}
                title="It states three things, in order"
                sub="They cannot sign in · their name stays on everything they entered · it can be undone."
                careful="A confirmation that only asks 'are you sure?' makes the reader guess the consequence — and the guess here is 'their work disappears', which is the opposite of true."
              />
              <Part
                n={2}
                title="It quotes what the person will see"
                sub="The login screen already has a deactivated state, written when Auth was designed."
                data="The administrator's name in that message comes from one place, so the two screens cannot name different people."
                careful="The person pressing this button is the person that colleague will ring. Reading their message first is the difference between a clean handover and a phone call at 8am."
              />
            </Annotated>
          </Fold>
        </div>
      </div>

      {/* ── BLOCKERS ──────────────────────────────────────────────────── */}
      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "There is no users table, and no auth. Sign-in, invitation tokens and password reset all have to exist before any of this is real.",
            "There is no audit trail, and deactivation only makes sense because of one. 'Their name stays on everything they entered' is a promise nothing currently keeps.",
            "Nothing records when an account was deactivated, or by whom — which is the one fact somebody asks for six months later.",
            "The role list is three fixed titles. Nobody has said whether the college can add a fourth, or what happens to the people holding a title that is removed.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          If permissions are ever introduced, that is a client decision and a
          new design — not a column quietly wired up behind this dropdown.
        </p>
      </div>
    </div>
  );
}

import {
  Annotated,
  Facts,
  Headline,
  Heading,
  Missing,
  Part,
  Row,
  Wire,
  Zone,
} from "./pieces";

/* ============================================================================
   DEVELOPER GUIDE — DASHBOARD

   Rewritten from scratch on 2026-09-10. The first version was five abstract
   blocks of rules and formulas; the reason it was thrown away is at the top of
   pieces.jsx and worth reading before adding anything here.

   The shape now is the oldest handover format there is: draw the screen,
   number the parts, explain each number in three lines. Nothing on this page
   asks the reader to hold an idea that does not have a box in the picture.
   ========================================================================= */

function Sketch() {
  return (
    <Wire label="#/dashboard">
      <Zone n={1} label="Dashboard" sub="title · today's date" />

      <Row cols={4}>
        <Zone n={2} label="158" sub="Active" />
        <Zone label="6" sub="Cohorts" />
        <Zone label="12" sub="Exception" />
        <Zone label="77%" sub="Complete" />
      </Row>

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-2">
        <Zone n={3} label="Needs attention" sub="the work queue" lines={4} />
        <Zone n={4} label="Recent changes" sub="who did what" lines={4} />
      </div>

      <Zone
        n={5}
        label="Cohorts in progress"
        sub="one row per cohort"
        lines={3}
      />
    </Wire>
  );
}

export default function DashboardGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          The morning screen. It shows numbers and lists that are produced by
          the other three menus — and it changes nothing itself.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who opens it", value: "Director · Associate Dean" },
              { label: "How often", value: "Every working morning" },
              {
                label: "Who does not",
                value: "Secretaries — they start on the Tracker",
              },
              { label: "Writes to the database", value: "Nothing at all" },
            ]}
          />
        </div>
      </div>

      <div>
        <Heading note="Five parts. The numbers match the sketch.">
          What is on the screen
        </Heading>

        <Annotated sketch={<Sketch />}>
          <Part
            n={1}
            title="Title and date"
            sub="Just the word Dashboard and today's date. No greeting, no term name."
            data="The date comes from the browser, not the database."
          />

          <Part
            n={2}
            title="Four number cards"
            sub="Active students · Cohorts in progress · In exception · On-time completion."
            data="None of the four is stored anywhere. Each one is counted at the moment the page loads, from students, cohorts and grades."
            click="Each card opens the list that proves its number — students, cohorts, or reports."
            careful="Active students is 158, but the cohort rosters add up to 160. A student who withdrew or opted out stays on their roster forever — that is the whole point of the product — but they are not active. Count the state, not the rows."
          />

          <Part
            n={3}
            title="Needs attention — the work queue"
            sub="Unresolved Incompletes, withdrawals in progress, reinstatements to decide, missing licensure figures."
            data="Every row is worked out on the fly. There is no notifications table — nothing here is stored as a row anywhere."
            click="Each row opens the screen where that work is actually done."
            careful="This queue is the only way the app tells anyone anything. There is no email, no bell, no notification centre — by design. If a row is missing from here, that work is invisible everywhere in the product."
          />

          <Part
            n={4}
            title="Recent changes"
            sub="Four people share one dataset, so this answers: what did someone else change while I was away?"
            data="Two different tables joined together — status changes and grade changes — sorted newest first. Every row names the person who made the change."
            click="Opens that student's record."
          />

          <Part
            n={5}
            title="Cohorts in progress"
            sub="One row per cohort still running. Code, site, semester, headcount, exceptions, what happens next."
            data="Straight from the cohorts table."
            click="Opens that cohort."
          />
        </Annotated>
      </div>

      <div>
        <Heading note="Read this before you build any of the four numbers.">
          The one idea behind this whole screen
        </Heading>

        <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <p className="max-w-3xl text-body text-ink">
            Nothing here belongs to the Dashboard. A grade typed in the Tracker,
            a student withdrawn in Students, a term closed in Cohorts — those
            are the events. This screen is a window that adds them up.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink-2">
            So build it <span className="font-medium">last</span>. Every query
            here needs the three menus underneath it to exist first, and the
            numbers will be wrong in ways that look like Dashboard bugs but are
            not.
          </p>
        </div>
      </div>

      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "There is no census date on a cohort. Two of the four cards divide by it, and both regulators measure the headcount on a fixed day — so it has to be stored, not guessed.",
            "An Incomplete has no deadline field. The queue's biggest row is 'these Incompletes are running out of time', and right now there is nothing to compare against.",
            "There is no sites table. The cohort table shows Martin and Bibb, and neither exists in the database.",
            "A planned reinstatement has nowhere to live. The database records what happened, not what is going to happen.",
            "Statuses are an enum with no listed values, so 'in exception' cannot be defined yet.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          These are questions for the PM, not gaps in the design. Where this
          guide and the real schema disagree, the schema wins — several fields
          named here are what the design assumes, not what has been agreed.
        </p>
      </div>
    </div>
  );
}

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
   DEVELOPER GUIDE — SETUP › SITES

   The smallest map in the guide, because it describes the smallest screen in
   the product: two rows, four fields, opened once a year.

   ⚠️ IT IS NOT PADDED TO MATCH ITS NEIGHBOURS. A guide is as long as the
   thing it describes; filling this one out to look like Programs would be
   the version-one mistake in a new costume.

   ── THE WARNING IS THE COMPUTED COUNT ───────────────────────────────────
   Three of the four fields are typed and the fourth is not, and a developer
   handed "name, address, administrator, student count" will build four
   inputs without pausing. That single input is the whole reason the college
   is replacing a workbook.
   ========================================================================= */

function ListSketch() {
  return (
    <Wire label="#/setup/sites">
      <Zone n={1} label="Sites" sub="title · New site" />
      <Zone label="Site | Address | Administrator | Students | ·" sub="the header" />
      <Zone n={2} label="Martin" sub="1801 Campus Drive… · Dr. Yolanda Prewitt · 98" />
      <Zone n={3} label="Bibb" sub="410 Cahaba Street… · Annette Kirkland · 62" />
      <Zone n={4} label="👁 ✏ 🗑" sub="view · edit · delete — the action column" />
    </Wire>
  );
}

function FormSketch() {
  return (
    <Wire label="dialog · New site">
      <Zone n={1} label="Site name" sub="Martin" />
      <Zone n={2} label="Address" sub="one textarea, not four fields" />
      <Zone label="Administrator" sub="or site coordinator" />
      <Zone n={3} label="98 students · 4 cohorts" sub="shown, never asked" />
      <Zone label="Cancel · Save" />
    </Wire>
  );
}

export default function SetupSitesGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          The college’s two campuses. Four facts about each, and the only
          reason the screen exists is the ABN annual report.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who opens it", value: "Director, before a submission" },
              { label: "How often", value: "Once a year" },
              { label: "How many rows", value: "2 — Martin and Bibb" },
              { label: "Read by", value: "ABN report · the cohort form’s site picker" },
            ]}
          />
        </div>
      </div>

      {/* ── THE ONE WARNING ───────────────────────────────────────────── */}
      <div className="rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
        <p className="text-label font-medium text-warn-600">
          One thing to know before you start
        </p>
        <p className="mt-2 max-w-3xl text-body text-ink">
          ABN asks for four things per site.{" "}
          <strong>Three are typed. The fourth is counted.</strong>
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          The student count has no input and must not get one. A typed
          headcount is right on the day somebody typed it — and a workbook full
          of numbers that disagree with each other is the exact problem this
          product is replacing. Count the students whose cohorts run at that
          site, the same way every other figure in Setup is counted.
        </p>
      </div>

      {/* ── THE TWO SCREENS ───────────────────────────────────────────── */}
      <div>
        <Heading note="Open the one you are building.">The two screens</Heading>

        <div className="flex flex-col gap-3">
          <Fold
            open
            n={1}
            title="List page"
            route="#/setup/sites"
            line="Two rows. It answers one question: can we file the ABN report yet?"
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Title and New site"
                sub="No search, no filter, no sort. Two rows."
                click="New site opens the form, blank — with both ABN fields empty."
              />
              <Part
                n={2}
                title="A site row"
                sub="Name, address, administrator, student count."
                data="Name, address and administrator are stored. The count is worked out from the cohorts taught there."
                careful="A blank field prints the words 'Not set' rather than being left empty. An empty cell reads as 'nothing to say'; the words read as 'this is owed' — which is the whole job of the screen."
              />
              <Part
                n={3}
                title="The student count"
                sub="Students on the roster of a cohort still running at that site, who have not exited."
                data="Same reading of 'active' the programmes list and the students list use."
                careful="Do not count graduates or unplaced students. That inflates the figure a regulator reads, which is the one direction this error must not go."
              />
              <Part
                n={4}
                title="View, edit, delete"
                sub="Three actions, and the third usually refuses."
                click="The eye opens the record read-only — the one thing the row cannot show is a long address in full."
                careful="A site with students cannot be deleted: Martin carries 98 across four cohorts, and removing it leaves every one of those records pointing at a campus that does not exist. The control stays visible and explains itself — a newly added site really can be deleted."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="Add / edit site"
            route="dialog, from New site or the pencil"
            line="Three fields. The fourth is printed beside them."
          >
            <Annotated sketch={<FormSketch />}>
              <Part
                n={1}
                title="Site name"
                sub="Checked against the other sites — two campuses cannot share a name."
                careful="The name is what cohorts and students are matched on today. Renaming a site is closer to a migration than an edit."
              />
              <Part
                n={2}
                title="Address — one field, not four"
                sub="A textarea, typed the way it is posted, line breaks kept."
                data="ABN asks for 'EACH Institutional Site Address' and files it as text."
                careful="Street / city / state / ZIP is the obvious build and it is wrong here. The first Alabama address that does not fit — a building name, a PO box — becomes a field somebody crams two lines into. Splitting a string later is easier than un-splitting four fields people filled in badly."
              />
              <Part
                n={3}
                title="The count is shown, never asked"
                sub="Students and cohorts in progress, printed beside the fields."
                data="The same figure the list draws."
                careful="This is the only place the administrator's name and the headcount that will be filed beside it appear together before they appear together on a submission."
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
            "There is no sites table. The two campuses are a constant in the code today, and cohorts point at them by NAME rather than by id.",
            "The addresses and administrator names in the prototype are invented. Only the names Martin and Bibb came from the client — the rest is a handover item for whoever wires real data.",
            "ABN counts students as at a date; we can only count them as at now. There are no term dates in the schema, so 'how many were enrolled on 1 October' cannot be answered yet.",
            "Nothing says a site has closed. A campus that stops teaching can only be deleted, which is exactly what its historic cohorts make impossible.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          The first is the one to settle first: give a site an id and match on
          that, before there are grades and reports pointing at a string.
        </p>
      </div>
    </div>
  );
}

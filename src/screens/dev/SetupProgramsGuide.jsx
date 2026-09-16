import {
  Annotated,
  Facts,
  Fold,
  Headline,
  Heading,
  Missing,
  Part,
  Row,
  Wire,
  Zone,
} from "./pieces";

/* ============================================================================
   DEVELOPER GUIDE — SETUP › PROGRAMS

   ── 🔴 THIS IS THE SECOND VERSION. THE FIRST WAS TOO LONG. ──────────────
   Written 2026-09-16 and rewritten the same day. Dinesh read version one and
   said the plain thing: "honestly ithe developer padikka kashtama irukkum."

   He was right, and the failure was the same one `pieces.jsx` already warns
   about, in a new costume. Version one did not open with our abstractions —
   it opened with a wireframe, correctly — but it put TWO essays in front of
   the four screens, a code block of data shapes, a four-card table of who
   reads what, a grid of four rules and seven blockers. All of it true. None
   of it what a developer opening this page needs in the first minute.

   🔑 A GUIDE IS NOT A DOCUMENT. It is the thing somebody reads with an empty
   editor open beside it. Everything that is true but not needed right now
   pushes the useful part further down the page — and a page that is long
   reads as a page that is hard, before a word of it is read.

   So: four screens, the numbers on each, three lines per number. One short
   warning, because it is the one thing that is actually easy to get wrong.
   Four blockers instead of seven. The rest lives in the module's own markdown
   and this guide does not repeat it.
   ========================================================================= */

/* ── SKETCHES ───────────────────────────────────────────────────────────── */

function ListSketch() {
  return (
    <Wire label="#/setup">
      <Zone n={1} label="Programs" sub="title · New programme" />
      <Zone n={2} label="ADN Traditional" sub="[3][4][3][2][2] · 14 · 72 · 94" />
      <Zone label="ADN Mobility" sub="(6 pre) (bridge) [2][2] · 4 · 20 · 11" />
      <Zone label="PN Embedded · PN Stand-Alone · ADN Transition" lines={2} />
      <Zone n={3} label="ADN Paramedic" sub="[0][0][0] · — · — · —" />
    </Wire>
  );
}

function ViewSketch() {
  return (
    <Wire label="#/setup/rn-traditional">
      <Zone label="< All programs · ADN Traditional" sub="Edit programme" />
      <Row cols={4}>
        <Zone n={1} label="5" sub="Length" />
        <Zone label="14" sub="Courses" />
        <Zone label="72" sub="Credits" />
        <Zone label="94" sub="Students" />
      </Row>
      <Zone n={2} label="Curriculum | Version history" sub="two tabs" />
      <Zone n={3} label="Prerequisites · Bridge" sub="dashed · Transition only" />
      <Zone n={4} label="Semester 1 ▸" sub="3 courses · 14 credits · ✏" lines={2} />
      <Zone label="Semester 2 … 5 ▸" sub="collapsed" />
      <Zone n={5} label="Whole programme" sub="the total row" />
    </Wire>
  );
}

function CourseSketch() {
  return (
    <Wire label="#/setup/rn-traditional/semester/3">
      <Zone label="< ADN Traditional · Semester 3" />
      <Zone n={1} label="Course rows" sub="▲▼ reorder · ✕ remove" lines={3} />
      <Zone label="TOTAL" sub="credits · theory · lab · clinical · weekly" />
      <Zone n={2} label="+ Add course" sub="picker opens here" />
      <Zone n={3} label="2 changes" sub="Cancel · Save curriculum" />
      <Zone n={4} label="Save this change?" sub="what it will do, before it does it" />
    </Wire>
  );
}

function ProgrammeSketch() {
  return (
    <Wire label="dialog · New programme">
      <Zone n={1} label="Type" sub="ADN · PN · ADN Transition" />
      <Zone n={2} label="Track" sub="depends on the type" />
      <Zone n={3} label="Length" sub="in semesters" />
      <Zone n={4} label="ADN Mobility" sub="the name, worked out for you" />
      <Zone label="Cancel · Save" />
    </Wire>
  );
}

/* ── THE GUIDE ──────────────────────────────────────────────────────────── */

export default function SetupProgramsGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          Where the college writes down what it teaches. Four screens — a list,
          a programme, the courses in one semester, and the form that creates a
          programme.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who opens it", value: "Program Director" },
              { label: "How often", value: "Once or twice a year" },
              { label: "What it replaces", value: "Curriculum tables in a Word document" },
              { label: "Read by", value: "Tracker · Cohorts · ACEN · ABN" },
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
          Transition’s semesters are numbered <strong>4 and 5</strong>, not 1
          and 2. A bridge student sits in the ADN classroom for those two terms,
          so they carry ADN’s numbers.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          Every other programme starts at 1, which is why{" "}
          <span className="font-mono text-data">index + 1</span> looks right and
          is wrong. Use{" "}
          <span className="font-mono text-data text-ink">firstSemester(key)</span>{" "}
          to turn a position into a number. Three places in this codebase got it
          wrong before anybody noticed.
        </p>
      </div>

      {/* ── THE FOUR SCREENS ──────────────────────────────────────────── */}
      <div>
        <Heading note="Open the one you are building.">The four screens</Heading>

        <div className="flex flex-col gap-3">
          <Fold
            open
            n={1}
            title="List page"
            route="#/setup"
            line="Six rows. Nothing here is stored — every column is counted when the page loads."
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Title and New programme"
                sub="No search, no filter, no paging. Six rows never needed them."
                click="Opens the Add programme dialog, blank."
                careful="It cannot succeed against today's demo data — every type-and-track pair already exists, so the form says 'already exists'. Kept so nobody thinks the button is missing."
              />
              <Part
                n={2}
                title="One row per programme"
                sub="Name · semester strip · courses · credits · students."
                data="Worked out from the curriculum, not read from a programmes table. There is no programmes table."
                click="The whole row opens the programme."
                careful="[3][4][3][2][2] is COURSES PER SEMESTER, not semester numbers. Three programmes are all '3 semesters' and only the strip tells them apart."
              />
              <Part
                n={3}
                title="A programme with nothing in it"
                sub="ADN Paramedic — three semesters, numbered, empty. Every figure is a dash."
                data="Empty arrays. This is the state a new installation starts in, so it has to render."
                careful="Demo data. Delete it when you wire real data."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="View page"
            route="#/setup/:id"
            line="One programme, read-only. The numbers here are what four other screens measure against."
          >
            <Annotated sketch={<ViewSketch />}>
              <Part
                n={1}
                title="Four figures"
                sub="Length · courses · credits · students."
                data="Length is in SEMESTERS, and it is the same number a cohort's graduation term comes from."
                careful="Do not add a second 'length in months'. Two fields for one fact is how they end up disagreeing."
              />
              <Part
                n={2}
                title="Two tabs"
                sub="Curriculum, and Version history."
                data="Saving a change adds a version, it does not overwrite. A cohort that graduated under an older curriculum stays measured against it."
              />
              <Part
                n={3}
                title="Prerequisites and bridge — dashed"
                sub="Transition only. Six courses before admission, then NUR 209, then the numbered semesters."
                data="Two separate lists, outside the curriculum. Required, they cost credits, but they are not semesters."
                careful="No edit control on either, on purpose — prerequisites are an admissions decision, not a curriculum one."
              />
              <Part
                n={4}
                title="Semester blocks"
                sub="An accordion. Closed, each line reads: n courses · n credits · n hours a week."
                data="One block per semester, totals computed from the courses."
                click="The pencil opens that semester's edit page."
                careful="The URL carries the number you SEE — /semester/4 for Transition. The edit page converts it back to a position."
              />
              <Part
                n={5}
                title="The programme total"
                sub="Credits, theory, lab, clinical, weekly hours."
                data="The sum of the blocks — which is also how we check the transcription is right."
              />
            </Annotated>
          </Fold>

          <Fold
            n={3}
            title="Add course to a semester"
            route="#/setup/:id/semester/:n"
            line="The only screen that changes a curriculum. One semester at a time."
          >
            <Annotated sketch={<CourseSketch />}>
              <Part
                n={1}
                title="The course table, editable"
                sub="Reorder with the arrows, remove with the ✕."
                data="A draft, seeded once when the page opens. Nothing is written until Save."
                careful="Remove asks first, reorder does not — after a reorder you can see what happened and undo it, after a remove you cannot."
              />
              <Part
                n={2}
                title="Add course"
                sub="The picker opens under the total row, grouped Nursing then Academic."
                data="The whole catalogue, every time. Only courses in the catalogue can be added — there is no free text."
                careful="Courses that cannot be chosen are greyed with a reason, never hidden. A missing row reads as a catalogue that lost it. The rule: no course twice inside one programme."
              />
              <Part
                n={3}
                title="Cancel and Save"
                sub="With a plain count of what has changed."
                careful="Leaving with unsaved work asks — from Cancel and from the breadcrumb. It stays silent when nothing has changed."
              />
              <Part
                n={4}
                title="Save asks, and says what it will do"
                sub="Not 'are you sure'. A list of what this change breaks, then a sentence of what simply follows."
                data="The curriculum is computed twice — as it is, and as it would be — and only the differences are shown."
                careful="It reports effects on programmes you never opened. Adding a course to PN semester 3 can remove ADN's LPN exit point, and nothing else in the product would tell you."
              />
            </Annotated>
          </Fold>

          <Fold
            n={4}
            title="Add programme"
            route="dialog, from the list or the view page"
            line="Three fields. It does not touch courses — the new semesters come out empty."
          >
            <Annotated sketch={<ProgrammeSketch />}>
              <Part
                n={1}
                title="Type"
                sub="ADN · PN · ADN Transition. A fixed list."
              />
              <Part
                n={2}
                title="Track"
                sub="ADN offers Traditional and Mobility, PN offers Embedded and Stand-Alone, Transition has none."
                careful="Never free text. 'Stand Alone' and 'Stand-Alone' would become two programmes sharing one curriculum."
              />
              <Part
                n={3}
                title="Length, in semesters"
                sub="One field, although the brief asked for two."
                data="Creates that many empty semesters, and it is what a cohort's graduation term is derived from."
              />
              <Part
                n={4}
                title="The name is worked out, not typed"
                sub="Type plus track gives 'ADN Mobility'. Shown back as you fill it in."
                careful="A typed name lets a programme be called one thing on the list and another on its own page."
              />
            </Annotated>
          </Fold>
        </div>
      </div>

      {/* ── THE IDEA ──────────────────────────────────────────────────── */}
      <div>
        <Heading>Why this menu is careful about saving</Heading>

        <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <p className="max-w-3xl text-body text-ink">
            Everything else in Setup edits a <strong>record</strong> — an
            address, a credit total, an email. Get one wrong, fix the record.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink-2">
            A curriculum is not a record. It is what the Tracker draws columns
            from, what a cohort’s graduation term is derived from, and what both
            regulator reports are a fraction of. A wrong one is not a wrong
            field — it is four screens quietly answering the wrong question. So
            the save explains itself first, and adds a version instead of
            replacing one.
          </p>
        </div>
      </div>

      {/* ── BLOCKERS ──────────────────────────────────────────────────── */}
      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "There is no programmes table. The programmes exist only as a track list crossed with curriculum arrays, so there is no id to hang a cohort's foreign key on.",
            "There is no curriculum versioning. It is built in memory today and gone when the tab closes — and a graduated cohort's completion rate depends on it.",
            "Nothing records which semester number a programme starts at. Transition starts at four; today that is a constant in the code.",
            "Nobody has decided whether a curriculum change applies to cohorts already running or only to the next intake. The two give different completion rates for the same students.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          The last one is the one worth settling early — it is cheap now and
          expensive after the first cohort graduates. The fields named on this
          page are what the prototype holds, not an agreed schema; where the two
          disagree, the schema wins.
        </p>
      </div>
    </div>
  );
}

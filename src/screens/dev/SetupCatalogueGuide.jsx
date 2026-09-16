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
   DEVELOPER GUIDE — SETUP › COURSE CATALOGUE

   Written 2026-09-16, straight to the short shape that Programs had to be
   rewritten into. Two screens, so this one is shorter again — a guide is as
   long as the thing it describes, and padding it to match its neighbours
   would be the same mistake in reverse.

   ── THE WARNING AT THE TOP IS THE OWNERSHIP ONE, NOT THE PREFIX ONE ─────
   Two things on this menu are easy to get wrong, and only one of them is
   expensive:

     a programme_id on a course   30 rows instead of 15, "Used in" impossible,
                                  ABN's course table double-counting
     a stored `type` column       drift between the prefix and the column

   The first is a data model that cannot be walked back once cohorts point at
   it; the second is a field to delete. So the first is the banner and the
   second is a `Careful` line inside the form fold, where somebody is actually
   building the thing.
   ========================================================================= */

/* ── SKETCHES ───────────────────────────────────────────────────────────── */

function ListSketch() {
  return (
    <Wire label="#/setup/courses">
      <Zone n={1} label="Course catalogue" sub="[Nursing 7] [Academic 8] · search · New course" />

      <Zone n={2} label="Course | Credits | Theory Lab Clinical Weekly | Used in" sub="the header" />

      <Zone n={3} label="NUR 112  pass 75%" sub="7 · 4 6 3 · 13 · RN 1 · PN 1" />
      <Zone label="NUR 113  pass 75%" sub="8 · 4 3 9 · 16 · RN 2 · PN 2" />
      <Zone label="… five more nursing" lines={2} />
      <Zone n={4} label="BIO 201  pass 70%" sub="4 · 3 3 0 · 6 · RN 1 · PN 1 · TR pre" />
      <Zone label="… seven more academic" lines={2} />
    </Wire>
  );
}

function FormSketch() {
  return (
    <Wire label="dialog · New course">
      <Zone n={1} label="Course number" sub="NUR 112 — and the line under it" />
      <Zone label="Course title" />
      <Row cols={4}>
        <Zone n={2} label="Credits" />
        <Zone label="Theory" />
        <Zone label="Lab" />
        <Zone label="Clinical" />
      </Row>
      <Zone label="Description" sub="ABN asks for one" />
      <Zone n={3} label="Add NUR 112?" sub="step two — what gets filed" />
      <Zone n={4} label="It is in the catalogue" sub="step three" />
    </Wire>
  );
}

/* ── THE GUIDE ──────────────────────────────────────────────────────────── */

export default function SetupCatalogueGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          Fifteen courses, one list for the whole college. Two screens — the
          list, and the form behind every row of it.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who opens it", value: "Program Director · whoever sets the college up" },
              { label: "How often", value: "Once at go-live, then rarely" },
              { label: "How many rows", value: "15 — seven nursing, eight academic" },
              { label: "Read by", value: "Programs · Tracker · ABN" },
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
          A course does not belong to a programme.{" "}
          <span className="font-mono text-data">BIO 201</span> is in ADN, in PN,
          and in Mobility’s prerequisites — <strong>one course, three
          programmes</strong>.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          So there is no{" "}
          <span className="font-mono text-data">programme_id</span> on a course.
          Put one there and the catalogue becomes thirty rows instead of
          fifteen, the “Used in” column is impossible to build, and ABN’s course
          table counts the same credits three times. The link lives in the
          curriculum — a programme <em>points at</em> courses.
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
            route="#/setup/courses"
            line="Fifteen rows, and the only list in this app whose data is real rather than invented."
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Two lenses, a search, and New course"
                sub="Nursing and Academic. Nursing is the default — it is the half that decides whether a student progresses."
                data="Seven plus eight is all fifteen, so there is no 'All' — a third segment could only mean 'stop filtering'."
                click="New course opens the form, blank. A row opens the form on that course."
                careful="Search matches the code AND the title — somebody looking for 'microbiology' does not know it is BIO 220. When a search finds nothing on this lens, say how many it would find on the other one, or an empty table reads as a bug."
              />
              <Part
                n={2}
                title="Eight columns, four of them grouped"
                sub="Theory · Lab · Clinical · Weekly sit under one header: contact hours per week."
                data="Weekly is theory + lab + clinical, computed. Their document prints it too — that the two agree is how we know the transcription is right."
                careful="Do not let Weekly be typed. Four numbers side by side, one of them copied, is four numbers that disagree within a year."
              />
              <Part
                n={3}
                title="A course row"
                sub="Code first, title under it, pass mark beside the code."
                data="The pass mark is 75% for nursing and 70% for academic — the college's own handbook sets both."
                careful="Nursing courses are marked, academic ones are not, because only one of the two changes what happens on a failure: a failed nursing course repeats the semester, a failed academic one does not."
              />
              <Part
                n={4}
                title="Used in"
                sub="Which programme and which semester need this course."
                data="Read out of the curriculum — never typed. Three places count: the semesters, Transition's prerequisites, and the bridge course."
                careful="Rows are sorted nursing first, then alphabetically. Plain alphabetical puts BIO, ENG, HUM and MTH above NUR, which pushes the seven courses that matter most below the eight that do not."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="Add / edit course"
            route="dialog, from New course or any row"
            line="Seven fields and three steps. Six of the fields are the regulator's, not ours."
          >
            <Annotated sketch={<FormSketch />}>
              <Part
                n={1}
                title="Course number and title"
                sub="The number is checked against a shape: three letters, a space, three digits."
                data="A line under the number says what the form worked out — 'A nursing course, passing at 75%'. It updates as you type."
                careful="It is a WARNING, not a block. One real row is not a course number at all: the humanities elective. A rule that rejects it would reject something the college actually teaches."
              />
              <Part
                n={2}
                title="Credits and three hour fields"
                sub="Theory, lab, clinical — on one row, because they are one measurement in three parts."
                data="Clinical is the client's own column, not ABN's. For a nursing course it is the biggest of the three — NUR 221 is 3 theory against 12 clinical."
                careful="Empty is not zero. An untouched hours field is unanswered; a typed 0 is a fact. Keep them apart or validation cannot tell a blank form from a lecture-only course."
              />
              <Part
                n={3}
                title="Step two — what gets filed"
                sub="Not 'are you sure'. Adding a course is not dangerous — nothing happens to any student until a semester requires it."
                data="It shows the three things nobody typed: the type, the pass mark and the weekly total. Those are the facts worth a second look."
                careful="There is no 'nursing or academic?' control anywhere in this form. The NUR prefix IS the rule. Add a dropdown and you get records where the prefix says one thing and the column says another — and the Tracker then has two sources for one cell."
              />
              <Part
                n={4}
                title="Step three — it is in the catalogue"
                sub="And that is all it is in. No semester requires it yet."
                careful="No delete, on purpose. A course sitting in three semesters cannot be removed without deciding what happens to those semesters — that is the Programs screen's question, not this form's."
              />
            </Annotated>
          </Fold>
        </div>
      </div>

      {/* ── THE IDEA ──────────────────────────────────────────────────── */}
      <div>
        <Heading>What the “Used in” column is really for</Heading>

        <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <p className="max-w-3xl text-body text-ink">
            It is the only place in the product where an{" "}
            <strong>orphan</strong> is visible — a course that exists, costs a
            row, and is taught to nobody.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink-2">
            Add a course here and never put it in a semester and that is exactly
            what you have. No other screen can show it: you cannot look at a
            programme and see a course that is <em>not</em> in it. Today none of
            the fifteen is an orphan — and being able to see that is worth the
            column on its own.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink-2">
            ⚠️ Which is why the column has to read <em>every</em> place a course
            can be required. It missed the bridge course for a few minutes on
            2026-09-15 and drew{" "}
            <span className="font-mono text-data">NUR 209</span> — a course the
            college teaches on purpose — as an orphan.
          </p>
        </div>
      </div>

      {/* ── BLOCKERS ──────────────────────────────────────────────────── */}
      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "A course cannot be retired. There is no active flag, so a course that stops being taught either stays in the list forever or is deleted out from under the cohorts that took it.",
            "The course code is the primary key. Renaming BIO 201 is a migration, not an edit — it is in the curriculum, in the grades, and in every report already filed.",
            "Credit hours have no history. Change a course from 4 credits to 3 and every past cohort's totals move with it, including ones already submitted to ACEN.",
            "ABN files the electives row under its own code, ELEC, not under the code we use in the curriculum. They are two records for one thing, and the report has to print the regulator's.",
            "None of the fifteen has a description. ABN asks for one on every course except electives, so this is incomplete data rather than an unused field.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          The first three are all the same question in different clothes: a
          course changes over time, and nothing here records when. Worth
          settling before the first ACEN submission, not after.
        </p>
      </div>
    </div>
  );
}

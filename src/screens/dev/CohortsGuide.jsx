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
   DEVELOPER GUIDE — COHORTS

   ── THE ONE THING THIS PAGE HAS TO ACHIEVE ──────────────────────────────
   Dinesh, 2026-09-10: *"final aa indha guide aa paatha developer — ohh, ithan
   cohort aa — apdinu therinjukanum"*. Not a list of six screens. The FLOW.

   So the page opens with a worked example and everything else is folded away
   behind it. One real cohort, the client's own, followed from its first
   semester to its graduation, with the numbers they themselves wrote down.

   ── WHY 0825 PN p.m. AND NOT AN INVENTED COHORT ─────────────────────────
   Because it contains the question every developer gets wrong, and it
   contains it as a FACT rather than as a rule we are asserting:

       12 started.  1 withdrew.  2 joined by reinstatement.  13 graduated.
       The client's own completion rate for this cohort:  11 / 12 = 92%.

   Thirteen people walked and the rate says eleven. Nothing explains the whole
   module faster than that, and nobody argues with it, because it is copied
   out of their workbook rather than derived from our design.

   ── SIX SCREENS, FOLDED ─────────────────────────────────────────────────
   Open, six wireframes are a page nobody reaches the end of. Collapsed, the
   six titles ARE the flow — the module is readable in six lines before
   anything is expanded. See `Fold` in pieces.jsx.
   ========================================================================= */

/* ── THE WORKED EXAMPLE ──────────────────────────────────────────────────
   A term row and the connector under it. Built here rather than in pieces.jsx
   because nothing else in the guide has this shape: it is not a flow diagram,
   it is a LEDGER — the same four columns down three terms, so the reader can
   see 11 become 13 and ask why. */
function Term({ semester, started, event, ended, pct, note }) {
  return (
    <div className="rounded-md border border-line bg-surface px-4 py-3">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="w-24 shrink-0 text-label font-medium text-ink">
          Semester {semester}
        </p>

        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <span className="text-sm text-ink-2">
            Started{" "}
            <span className="font-mono font-medium text-ink">{started}</span>
          </span>
          <span className="text-sm text-ink-muted">{event}</span>
          <span className="text-sm text-ink-2">
            Ended{" "}
            <span className="font-mono font-medium text-ink">{ended}</span>
          </span>
        </div>

        <span className="ml-auto shrink-0 font-mono text-body font-medium text-ink">
          {pct}%
        </span>
      </div>

      {note && <p className="mt-1.5 text-data text-ink-muted">{note}</p>}
    </div>
  );
}

function Between({ children, accent }) {
  return (
    <div className="flex items-center gap-3 py-2 pl-4" aria-hidden="false">
      <span className="h-6 w-px shrink-0 bg-line-strong" />
      <span
        className={[
          "text-data",
          accent ? "font-medium text-action" : "text-ink-muted",
        ].join(" ")}
      >
        {children}
      </span>
    </div>
  );
}

function Journey() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-mono text-body font-medium text-ink">0825 PN</p>
        <p className="text-sm text-ink-2">p.m. · Martin · 3 semesters</p>
        <p className="text-data text-ink-muted">
          — the client&rsquo;s own cohort, their own numbers
        </p>
      </div>

      <div className="mt-4">
        <Term
          semester={1}
          started={12}
          event="1 withdrew"
          ended={11}
          pct={92}
          note="12 is the census headcount. It is frozen on the census date and never changes again — every completion rate for this cohort will divide by it."
        />

        <Between accent>
          11 carry on &nbsp;+&nbsp; 2 students join by reinstatement from
          another cohort
        </Between>

        <Term
          semester={2}
          started={13}
          event="nobody left"
          ended={13}
          pct={100}
        />

        <Between>13 carry on</Between>

        <Term
          semester={3}
          started={13}
          event="nobody left"
          ended={13}
          pct={100}
        />

        <Between>13 finish the programme</Between>

        <div className="rounded-md border border-action-edge bg-action-wash px-4 py-3.5">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="w-24 shrink-0 text-label font-medium text-action">
              Graduation
            </p>
            <span className="text-sm text-ink">
              <span className="font-mono font-medium">13</span> students walked
            </span>
            <span className="ml-auto shrink-0 text-sm text-ink">
              Completion rate{" "}
              <span className="font-mono font-medium">11 ÷ 12 = 92%</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
        <p className="text-label font-medium text-warn-600">
          13 walked. The rate says 11. This is the whole module.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          The two who joined in semester 2 came from a different cohort. They
          graduated here, their names are on this graduation list, and they are
          on this roster forever — but their{" "}
          <span className="font-medium">
            completion belongs to the cohort they originally started in
          </span>
          , and it is counted there.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          So every student needs two cohorts remembered, always:{" "}
          <span className="font-medium">where they started</span> and{" "}
          <span className="font-medium">where they graduated</span>. Store only
          one and the college can never produce this number again.
        </p>
      </div>
    </div>
  );
}

/* ── TWO RATES, AND THEY ARE NOT THE SAME MEASURE ────────────────────── */
function TwoRates() {
  const box =
    "rounded-lg border border-line bg-surface px-5 py-4 flex flex-col gap-2";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className={box}>
        <p className="text-body font-medium text-ink">Progression rate</p>
        <p className="font-mono text-sm text-ink-2">
          ended ÷ started &nbsp;— inside ONE semester
        </p>
        <p className="text-sm text-ink-2">
          Written when someone advances the cohort to the next semester. Every
          semester gets its own, forever.
        </p>
        <p className="text-data text-ink-muted">
          0825 PN semester 1 &rarr; 11 ÷ 12 = 92%
        </p>
      </div>

      <div className={box}>
        <p className="text-body font-medium text-ink">Completion rate</p>
        <p className="font-mono text-sm text-ink-2">
          original graduates ÷ census &nbsp;— the WHOLE programme
        </p>
        <p className="text-sm text-ink-2">
          Written once, when the cohort graduates. This is the number the
          regulators judge the college on.
        </p>
        <p className="text-data text-ink-muted">0825 PN &rarr; 11 ÷ 12 = 92%</p>
      </div>

      <div className="lg:col-span-2 rounded-md border border-warn-500/30 bg-warn-50 px-4 py-3">
        <p className="text-sm text-ink-2">
          <span className="font-medium text-warn-600">
            The client calls both of them &ldquo;completion rate&rdquo;.
          </span>{" "}
          They are different measures, they are written at different moments,
          and mixing them puts a wrong number in a regulatory submission. A
          cohort that is still running has no completion rate at all — nobody
          has graduated yet.
        </p>
      </div>
    </div>
  );
}

/* ── WIREFRAMES ───────────────────────────────────────────────────────── */

const ListSketch = () => (
  <Wire label="#/cohorts">
    <Zone n={1} label="Still running  |  Graduated" sub="two lenses" />
    <Zone n={2} label="Programme ▾  Track ▾  Site ▾  Search" sub="filters" />
    <Zone n={3} label="Cohort table" sub="one row per cohort" lines={5} />
  </Wire>
);

const DetailSketch = () => (
  <Wire label="#/cohorts/:id">
    <Zone
      n={1}
      label="0825 PN · p.m. · Martin"
      sub="identity + the action buttons"
    />
    <Row cols={4}>
      <Zone n={2} label="Sem 3/3" />
      <Zone label="13" sub="students" />
      <Zone label="92%" sub="rate" />
      <Zone label="0" sub="exception" />
    </Row>
    <Zone
      n={3}
      label="Overview | Roster | Progress by semester"
      sub="three tabs"
    />
    <Zone n={4} label="the chosen tab" lines={5} />
  </Wire>
);

const FormSketch = () => (
  <Wire label="#/cohorts/new">
    <Zone
      n={1}
      label="Programme ▾  Track ▾  Site ▾  Sitting ▾"
      sub="identity"
    />
    <Zone n={2} label="Intake term ▾   Census date" sub="when" />
    <Zone n={3} label="Census headcount" sub="the frozen number" />
    <Zone n={4} label="What this will create" sub="preview + Save" />
  </Wire>
);

const AddSketch = () => (
  <Wire label="#/cohorts/:id/add-students">
    <Row cols={2}>
      <Zone n={1} label="Original intake" sub="counts in census" />
      <Zone label="Reinstated joiner" sub="does NOT" />
    </Row>
    <Zone n={2} label="Search + pick students" lines={4} />
    <Zone
      n={3}
      label="Entry semester per student"
      sub="reinstated only"
      lines={2}
    />
    <Zone n={4} label="Active 13 → 15 · Census 12 → 12" sub="impact + Add" />
  </Wire>
);

const AdvanceSketch = () => (
  <Wire label="#/cohorts/:id/advance">
    <Zone n={1} label="Effective term ▾" />
    <Zone
      n={2}
      label="Needs a decision"
      sub="advance or repeat, one each"
      lines={3}
    />
    <Zone
      n={3}
      label="Not advancing · Joining · Advancing"
      sub="grouped"
      lines={3}
    />
    <Zone
      n={4}
      label="Semester 1 closes  11 / 12 = 92%"
      sub="impact + Advance"
    />
  </Wire>
);

const GraduateSketch = () => (
  <Wire label="#/cohorts/:id/graduate">
    <Zone n={1} label="Completion date" sub="one for the cohort" />
    <Zone
      n={2}
      label="Graduating"
      sub="on time or late, per student"
      lines={3}
    />
    <Zone n={3} label="Cannot complete" sub="reported, not chosen" lines={2} />
    <Zone
      n={4}
      label="Completion rate  11 / 12 = 92%"
      sub="impact + Graduate"
    />
  </Wire>
);

export default function CohortsGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          A cohort is a group of students who start together and move through
          the programme together. This menu is that group&rsquo;s whole life —
          created, filled, moved forward one semester at a time, and finally
          graduated.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who uses it", value: "Director · Associate Dean" },
              {
                label: "What it replaces",
                value: "One Excel worksheet per cohort",
              },
              {
                label: "Their habit today",
                value:
                  "Rename the sheet each term — which erases the term before",
              },
              { label: "Screens", value: "Six" },
            ]}
          />
        </div>
      </div>

      <div>
        <Heading note="One real cohort, from first semester to graduation. Read this before anything else.">
          The whole module in one example
        </Heading>
        <Journey />
      </div>

      <div>
        <Heading note="Both are percentages. They are not the same percentage.">
          The two numbers this module produces
        </Heading>
        <TwoRates />
      </div>

      <div>
        <Heading note="Four things change data, two are places you look. Open the one you are building.">
          The six screens
        </Heading>

        <div className="flex flex-col gap-3">
          <Fold
            n={1}
            title="All cohorts"
            route="#/cohorts"
            line="The list. Where every visit to this module starts."
            open
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Two lenses — still running, graduated"
                sub="Not a filter you can clear. Every cohort is in exactly one of these."
                careful="The two lists show DIFFERENT columns. A running cohort shows its progression rate; a graduated one shows its completion rate. Same column position, different meaning — see the section above."
              />
              <Part
                n={2}
                title="Filters and search"
                sub="Programme, track, site, plus a search box."
                data="Options are built from the cohorts that exist, never a hard-coded list."
              />
              <Part
                n={3}
                title="The table"
                sub="Code, programme, track, site, sitting, semester, headcount, exceptions, what happens next."
                click="A row opens that cohort."
                careful="A cohort code alone is not an identifier. Two cohorts can share 1226 — an RN and a PN both graduating that December. Programme is part of the name, not decoration."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="One cohort"
            route="#/cohorts/:id/:tab"
            line="Everything about one group, in three tabs. Every action launches from here."
          >
            <Annotated sketch={<DetailSketch />}>
              <Part
                n={1}
                title="Identity and the action buttons"
                sub="Add students, then either Advance or Graduate — never both."
                data="Which button shows depends on where the cohort is in its life. A graduated cohort offers neither; it is a finished record."
              />
              <Part
                n={2}
                title="Four figures, always visible"
                sub="Semester · headcount now against census · rate · how many are in an exception state."
                careful="Headcount is never shown bare. '13' says nothing; '13, of 12 at census' is a fact — and it is the fact that explains why the two differ."
              />
              <Part
                n={3}
                title="The tab is in the URL"
                sub="#/cohorts/0825-pn-pm/roster, not local state."
                careful="This matters more than it looks. After advancing or graduating, the app has to bring the user back to the tab that changed — and it cannot do that if the tab lives in a component's memory."
              />
              <Part
                n={4}
                title="The three tabs"
                sub="Overview — what the figures are made of. Roster — every student, with how they joined. Progress by semester — the ledger from the example above, one row per closed term."
                careful="The running semester has no rate yet, and the Progress tab must show that gap honestly rather than invent a number. Closing the term is what creates the figure."
              />
            </Annotated>
          </Fold>

          <Fold
            n={3}
            title="Create a cohort"
            route="#/cohorts/new"
            line="Names the group and freezes the number every future rate divides by."
          >
            <Annotated sketch={<FormSketch />}>
              <Part
                n={1}
                title="Identity — four parts"
                sub="Programme, track, site, sitting. All four are needed: two cohorts can differ only by a.m. against p.m."
              />
              <Part
                n={2}
                title="Intake term and census date"
                sub="When the group starts, and the day the headcount is counted."
              />
              <Part
                n={3}
                title="Census headcount"
                sub="How many students were enrolled on the census date."
                careful="This is the most important field in the module. It is the denominator of the cohort's completion rate for the rest of time. In the example above it is 12 — and it stays 12 whether 11 or 13 students eventually walk."
              />
              <Part
                n={4}
                title="Preview before saving"
                sub="Shows the cohort code the identity produces, so nobody creates a duplicate by accident."
              />
            </Annotated>
          </Fold>

          <Fold
            n={4}
            title="Add students"
            route="#/cohorts/:id/add-students"
            line="Two ways in, and they are not the same act. This is where the example above is decided."
          >
            <Annotated sketch={<AddSketch />}>
              <Part
                n={1}
                title="Choose the door FIRST"
                sub="Original intake — part of the group from the start. Reinstated joiner — arriving mid-programme from another cohort."
                careful="Original intake joins the census headcount. A reinstated joiner never does, permanently. This choice is the 11 against the 13 in the example — get it wrong and a regulatory number is wrong years later, with nothing on screen to show why."
              />
              <Part
                n={2}
                title="The candidate list changes with the door"
                sub="Original intake offers students not yet in any cohort. Reinstated offers students who have exited one."
                data="You cannot be reinstated into a programme you were never in — so the two lists never overlap."
              />
              <Part
                n={3}
                title="Entry semester, per student"
                sub="Reinstated joiners only. Where each one re-enters."
                careful="Not one setting for the batch. Passing the reinstatement exams for earlier semesters completes them, so two students reinstated on the same day routinely enter at different semesters."
              />
              <Part
                n={4}
                title="Impact before you commit"
                sub="Both headcounts, always — active and census — even when one does not move."
                careful="The failure this screen exists to prevent is the census number moving while the person was only thinking about the active one."
              />
            </Annotated>
          </Fold>

          <Fold
            n={5}
            title="Advance to the next semester"
            route="#/cohorts/:id/advance"
            line="The screen this module exists for. It closes one term and opens the next."
          >
            <div className="mb-5 rounded-md border border-action-edge bg-action-wash px-4 py-3">
              <p className="text-sm text-ink">
                Today the college does this by{" "}
                <span className="font-medium">renaming the worksheet</span> —
                &ldquo;1226 Sem 3&rdquo; becomes &ldquo;1226 Sem 4&rdquo;. The
                previous term is written over and nothing links a
                student&rsquo;s old row to their new one. That is exactly how
                their history is lost, and this screen is the cure: advancing{" "}
                <span className="font-medium">adds</span> a term instead of
                replacing one.
              </p>
            </div>

            <Annotated sketch={<AdvanceSketch />}>
              <Part
                n={1}
                title="Effective term"
                sub="Which term this takes effect in."
              />
              <Part
                n={2}
                title="Only the exceptions need a decision"
                sub="A cohort of 36 should need three decisions, not 36. Students who failed a nursing course, or are carrying an unfinished Incomplete, appear here with a default already chosen."
                data="Defaults come from the college's own rules: a failed nursing course repeats the semester, a failed general-education course does not. All of them can be overridden."
              />
              <Part
                n={3}
                title="Everyone else is grouped and collapsed"
                sub="Not advancing — already left, reported not chosen. Joining — reinstatements starting next term. Advancing — everyone with no exception."
                careful="Leaving the programme is never a choice on this screen. It already happened somewhere else, with a date and a reason. Offering it here would create a withdrawal nobody can audit."
              />
              <Part
                n={4}
                title="What gets written"
                sub="The cohort moves to the next semester, AND the term behind it closes — started, ended, progression rate, recorded permanently."
                careful="A student with an unfinished Incomplete moves to the next semester but is NOT counted in this term's ended figure yet. When the Incomplete finishes, this closed term is corrected — its percentage genuinely changes after the fact, and the screen has to show what it changed from."
              />
            </Annotated>
          </Fold>

          <Fold
            n={6}
            title="Graduate the cohort"
            route="#/cohorts/:id/graduate"
            line="The last thing that ever happens to a cohort. It produces the number the regulators judge."
          >
            <Annotated sketch={<GraduateSketch />}>
              <Part
                n={1}
                title="One completion date for the cohort"
                sub="They graduate three times a year and a cohort walks on one day. Overridable per student where someone genuinely finished on another date."
              />
              <Part
                n={2}
                title="On time, or late — per student"
                sub="Did this student finish in the programme's advertised length?"
                careful="On-time is about the STUDENT. The completion rate is about the COHORT. A reinstated joiner is late AND excluded from the rate — two different exclusions for two different reasons, and they must not be collapsed into one flag."
              />
              <Part
                n={3}
                title="Who cannot complete"
                sub="A failed nursing course, an unmet required academic course, or an unfinished Incomplete."
                careful="A student who failed a general-education course was allowed to ADVANCE — that course does not gate the nursing sequence. They are not allowed to GRADUATE. Advancing asks 'can they carry on?'; graduating asks 'is everything finished?'"
              />
              <Part
                n={4}
                title="The completion rate is written here"
                sub="Graduates who started in this cohort, divided by the census headcount."
                careful="The example again: 13 walk, 11 of them started here, census was 12 — so 11 ÷ 12 = 92%. The two joiners are counted by their own original cohort, not here."
              />
            </Annotated>
          </Fold>
        </div>
      </div>

      <div>
        <Heading note="One rule underneath the whole module.">
          Never overwrite. Always add.
        </Heading>

        <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <p className="max-w-3xl text-body text-ink">
            Every screen here appends to a history instead of replacing a value.
            A cohort keeps every closed term. A roster keeps a student who
            withdrew two years ago. A corrected figure keeps what it was
            corrected from.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink-2">
            That is not a preference — it is the product. The college loses its
            history today because a rename overwrites the sheet, and every
            regulatory number they owe is a number about the past.
          </p>
        </div>
      </div>

      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "A cohort has a start date and an end date, but no census date — and the census headcount has nowhere to live either. Both are the denominator of every rate in this module.",
            "A student's status is an enum with no listed values, so there is no way yet to say which statuses count as 'in an exception'.",
            "There is no sites table. Martin and Bibb are on every screen here and in neither database.",
            "A planned reinstatement — someone expected to join next term — has nowhere to be stored. The database records what happened, not what is going to happen.",
            "An Incomplete has no deadline date, so nothing can tell when a closed term is about to be corrected.",
          ]}
        />

        <p className="mt-4 max-w-3xl text-sm text-ink-muted">
          These are questions for the PM. Where this guide and the real schema
          disagree, the schema wins — several fields named here are what the
          design assumes, not what has been agreed.
        </p>
      </div>
    </div>
  );
}

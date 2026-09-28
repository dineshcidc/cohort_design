import {
  Annotated,
  Facts,
  Headline,
  Heading,
  Missing,
  Part,
  Wire,
  Zone,
} from "./pieces";

/* ============================================================================
   DEVELOPER GUIDE — PROGRESSION TRACKER

   Rewritten from scratch on 2026-09-10, same reason as the Dashboard map. See
   the top of pieces.jsx.

   One extra picture earns its place here that the Dashboard did not need: the
   before-and-after of typing one column of grades. Six manual steps against
   two. It is the only thing on the page that explains WHY this screen exists,
   and it does it faster than any paragraph could.
   ========================================================================= */

function Sketch() {
  return (
    <Wire label="#/tracker">
      <Zone
        n={1}
        label="Cohort ▾   ·   Semester 4   ·   Status ▾"
        sub="pick what you are looking at"
      />

      <Zone
        n={2}
        label="12 changes not saved      [ Discard ]  [ Save ]"
        sub="appears only when you have typed something"
      />

      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)_minmax(0,0.9fr)] gap-2">
        <Zone n={3} label="Student" sub="pinned left" lines={4} />
        <Zone n={4} label="Course columns" sub="scrolls sideways" lines={4} />
        <Zone n={5} label="Notes" sub="pinned right" lines={4} />
      </div>

      <Zone n={6} label="Colour key" sub="what each row colour means" />
    </Wire>
  );
}

/* Six boxes against two. The whole argument for the screen, drawn. */
function BeforeAfter() {
  const item = "flex gap-2.5 text-sm";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-lg border border-line bg-surface-sunk px-5 py-4">
        <p className="text-label font-medium text-ink-2">
          Today — one column of grades, in Excel
        </p>
        <ol className="mt-3 flex flex-col gap-2">
          {[
            "Open the cohort's worksheet",
            "Find the right course column",
            "Type 36 grades down it",
            "Colour the failing rows by hand",
            "Count the passes on another sheet",
            "Copy that count into a second workbook",
          ].map((step, i) => (
            <li key={i} className={item}>
              <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-alt text-micro font-medium text-ink-muted">
                {i + 1}
              </span>
              <span className="text-ink-2">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
        <p className="text-label font-medium text-action">
          Here — the same column
        </p>
        <ol className="mt-3 flex flex-col gap-2">
          {["Pick the cohort", "Type down the column:  A ↵ B ↵ C ↵ …"].map(
            (step, i) => (
              <li key={i} className={item}>
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-action text-micro font-medium text-ink-invert">
                  {i + 1}
                </span>
                <span className="text-ink">{step}</span>
              </li>
            ),
          )}
        </ol>
        <p className="mt-4 text-sm text-ink-2">
          The other four steps stop existing. Rows colour themselves, counts
          re-add as you type, and the number for the second workbook comes out
          of closing the term in Cohorts.
        </p>
      </div>
    </div>
  );
}

export default function TrackerGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          A table of grades. One student per row, one course per column, a grade
          in the cell. It replaces a spreadsheet the college uses today.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who uses it", value: "The secretaries" },
              { label: "How often", value: "Daily, and heavily at term end" },
              {
                label: "Time spent here",
                value: "More than on any other screen",
              },
              { label: "What it replaces", value: "A real Excel workbook" },
            ]}
          />
        </div>
      </div>

      <div>
        <Heading note="This is the reason the screen exists.">
          What it is replacing
        </Heading>
        <BeforeAfter />
      </div>

      <div>
        <Heading note="Six parts. The numbers match the sketch.">
          What is on the screen
        </Heading>

        <Annotated sketch={<Sketch />}>
          <Part
            n={1}
            title="The control strip"
            sub="Pick a cohort, see which semester it is in, filter rows by status."
            data="The cohort list comes from the cohorts table — the ones still running first, finished ones after."
            careful="A finished cohort opens read-only. That is a property of the cohort, never a mode the user switches — nobody should be able to type into a term that closed two years ago by forgetting which cohort was open."
          />

          <Part
            n={2}
            title="The unsaved bar"
            sub="Shows up once you have typed anything. Says how many changes are waiting, and offers Save or Discard."
            data="Typed changes are held in the browser until Save, so nothing is written per keystroke."
            careful="Leaving the page with changes still waiting has to warn. At term end someone is 30 grades into a column and one stray click loses all of it."
          />

          <Part
            n={3}
            title="Student column — pinned"
            sub="Stays put while the course columns scroll sideways."
            data="The cohort's roster."
            careful="If it scrolled away, someone typing into column 12 could not tell whose row they were on."
          />

          <Part
            n={4}
            title="Course columns — the grid itself"
            sub="One column per course in that program, grouped under the semester they belong to."
            data={
              <>
                The columns come from the <strong>program</strong>, not from
                the student. ADN has 14, PN has 10, the Mobility/Transition route has 11.
                A cell holds a letter grade, or I for Incomplete, or W for
                withdrew-from-this-course, or a tick.
              </>
            }
            careful="An empty cell means two different things and both matter. White = the student is in that semester and the grade has not arrived. Greyed = the student has not reached that semester yet. At term end the secretary is hunting for the white ones."
          />

          <Part
            n={5}
            title="Notes column — pinned right"
            sub="Says in words what the row's colour means, and links to changing that student's status."
            data="The student's current status."
            click="Opens the student's status-change screen."
            careful="Never let this scroll away with the courses. A coloured row with no note tells you something is wrong but not what."
          />

          <Part
            n={6}
            title="Colour key"
            sub="The eight row colours, with their names. Always open, never a popover."
            careful="The colours are the college's own — they already use these eight in their spreadsheet. Do not invent new ones or change what they mean."
          />
        </Annotated>
      </div>

      <div>
        <Heading note="Four things that look like details and are not.">
          The rules behind the grid
        </Heading>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {[
            {
              title: "Typing is the whole product",
              body: "Press B and the grade is in — no clicking into the cell first, no Enter to start. The cursor then drops one row, same column. Thirty-six students, thirty-six keystrokes. Anything that adds a keypress here makes the screen slower than the spreadsheet it replaces.",
            },
            {
              title: "Never grey out a 'future' course",
              body: "Any cell can be edited at any time. Students take the general-education courses out of order, so a semester-4 student may still be sitting a semester-1 maths class. Locking cells by semester would be wrong on real data.",
            },
            {
              title: "Only colour the rows with a problem",
              body: "Thirty of thirty-six students are fine and stay plain white. If everyone is coloured, the six who need attention disappear. This is the client's own habit, not our idea.",
            },
            {
              title: "Colour is never the only signal",
              body: "These sheets get printed and emailed. Every coloured row also says what it is, in words, in the Notes column.",
            },
          ].map((rule) => (
            <div
              key={rule.title}
              className="rounded-lg border border-line bg-surface px-5 py-4"
            >
              <p className="text-body font-medium text-ink">{rule.title}</p>
              <p className="mt-1.5 text-sm text-ink-2">{rule.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "The grades table holds one attempt and overwrites it. The college needs a repeat attempt to sit beside the original, and a corrected grade must not erase what it replaced. This needs an attempt number before the screen can be built for real.",
            "An Incomplete has no deadline field, so nothing can say when one is running out.",
            "Which program a cohort follows cannot be read from its program name alone — a 'Mobility' cohort is on the transition curriculum, not the full one. Get this wrong and the grid shows nine courses those students never take.",
            "🆕 A graduated cohort has an NCLEX column (Betty, 2026-09-28): one result per student — P or F and the attempt, shown as 'P – 1st'. It needs its own table (student, result, attempt, entered by, entered on). The cohort's first-time pass rate is COUNTED from it (`licensure.js`) — never typed a second time.",
          ]}
        />
      </div>
    </div>
  );
}

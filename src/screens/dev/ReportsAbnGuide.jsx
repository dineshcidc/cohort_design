import {
  Arrow,
  Band,
  Beat,
  Lane,
  Node,
  Opening,
  Paper,
  Points,
  Script,
  Slab,
  Station,
  Step,
} from "./mapPieces";

/* ============================================================================
   DEVELOPER GUIDE — REPORTS › ABN
   ----------------------------------------------------------------------------
   Drawn in the ACEN guide's vocabulary (`mapPieces.jsx`) and held to its three
   rules: a shape or one line, no arithmetic, draw anything that can be drawn.
   Dinesh, 2026-09-24: "dev guide paatha udane developer-ku puriyanum."

   ── WHY MAPS AND NOT A WIREFRAME, AGAIN ─────────────────────────────────
   The screens are a list, a form and a table — nobody builds those wrong.
   What goes wrong on ABN is invisible in a review:

     "Seventeen modules" → seventeen hand-built pages. Every one looks right,
     and the first time ABN changes a dropdown it is seventeen edits.

     "The app has the data" → compute everything. Nine of the seventeen are
     facts about the college that exist in no table we hold.

     "Carry last year forward" → copy the rows when the year opens. Then a
     correction to last year silently never reaches the draft, and a count
     of ONE year (survey replies) turns up as this year's answer.

   ── FIVE MAPS, A WATCH LIST, A WAITING LIST, A SCRIPT ───────────────────
   One more map than ACEN — "how is a module built?" — because ABN's screens
   are generated from data, and a developer who does not know that will build
   them by hand.

   ⚠️ No figures. The worked numbers live in
   `docs/06-Dinesh-Explantion/Reports/abn.md`.
   ========================================================================= */

export default function ReportsAbnGuide() {
  return (
    <div className="flex flex-col gap-9">
      {/* ── THE ONE LINE ─────────────────────────────────────────────── */}
      <Opening>
        Every April the state Board opens a seventeen-module web form, and the
        college has two weeks — for three reports. Three modules are counted
        from our records; the rest the app remembers from last year.{" "}
        <strong className="font-medium">A preparation tool with a memory — never a submission tool.</strong>
      </Opening>

      {/* ── MAP 1 — WHO ──────────────────────────────────────────────── */}
      <Slab step="Map 1" title="Who is ABN, and why does it matter more than ACEN?">
        <Paper>
          <Band label="Outside the college" tone="away">
            <div className="grid gap-3 sm:grid-cols-2">
              <Node tone="away" name="ABN · Alabama Board of Nursing" line="State government. The report is the law." />
              <Node tone="away" name="ACEN" line="Accreditation. A certificate, chosen." />
            </div>
          </Band>

          <div className="grid sm:grid-cols-2">
            <Arrow label="3 reports · 17 modules · 2 weeks in April" />
            <Arrow label="14 figures · once a year" />
          </div>

          <Band label="Inside the college">
            <Node tone="focus" name="Betty · Director" line="Types both reports. The only user." />
          </Band>
        </Paper>

        <Points
          items={[
            "ABN is the “Board” on the ACEN map — the body that also sends the NCLEX results.",
            "Three ABN reports a year: ADN (1plus1, with the Embedded PN inside), PN Stand-Alone Martin, PN Stand-Alone Bibb.",
            "Each report has its own NCLEX code, its own login, its own sixteen modules. `config/abn.js` → ABN_REPORTS.",
          ]}
        />
        <Points
          tone="watch"
          items={[
            "ABN runs October to September, not ACEN's July to June. Never share a period helper.",
            "Due the April AFTER the year closes — FY 2026 is due April 2027. No day is known, so none is shown.",
          ]}
        />
      </Slab>

      {/* ── MAP 2 — WHERE THE ANSWERS COME FROM ──────────────────────── */}
      <Slab step="Map 2" title="Where does each module's answer come from?">
        <div className="grid gap-3 lg:grid-cols-4">
          <Lane
            ours
            title="Our app"
            badge="Counted here"
            items={["3 · Students at each site", "9 · Students by NUR level", "13 · Graduation rate"]}
          />
          <Lane title="Setup" badge="From Setup" items={["10 · The course table", "3 · Site address and coordinator"]} />
          <Lane
            title="The college"
            badge="From the college"
            items={[
              "1, 2 · Accreditation, program type",
              "4–8 · Faculty, FTEs, ratios, vacancies",
              "11, 12 · Testing, out-of-state sites",
              "15, 16 · Changes, attestation",
            ]}
          />
          <Lane title="The graduates" badge="From the college" items={["14 · Graduation-day survey replies"]} />
        </div>

        <Points
          items={[
            "Nine of seventeen are the college's own facts. That is why Betty asked for the full report (Q11).",
            "The app works out the job placement rate; the two counts under it are typed.",
            "A cohort counts in exactly one report — `cohorts` in ABN_REPORTS. Site rows across the three add up to #49.",
          ]}
        />
        <Points
          tone="watch"
          items={["Do not build an HR system. One answer per module per year — no faculty records, no profiles."]}
        />
      </Slab>

      {/* ── MAP 3 — CARRY-FORWARD ────────────────────────────────────── */}
      <Slab step="Map 3" title="What happens next April?">
        <Paper>
          <div className="grid gap-3 lg:grid-cols-4">
            <Step n="Year one" title="Betty types every answer" />
            <Step n="Then" title="She confirms each module" />
            <Step n="Then" title="She marks the year sent" />
            <Step n="Next year" title="Last year's answers open as a draft" />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Step muted n="Never carried" title="Counts of one year — survey replies, applicants turned away" />
            <Step muted n="Never carried" title="The attestation tick — it is signed again every year" />
          </div>
        </Paper>

        <Points
          items={[
            "Carry-forward is a READ of the latest earlier year, not a copy made when the year opens.",
            "The copy happens when Betty edits or confirms. From then on the module belongs to this year.",
            "`carry: false` on a field is what keeps it out of the draft.",
            "A report carries from its OWN last year only. PN Bibb never feeds ADN.",
          ]}
        />
        <Points
          tone="watch"
          items={["The demo's FY 2025 is `isolated` so it never feeds FY 2026. Real years are never isolated."]}
        />
      </Slab>

      {/* ── MAP 4 — THE ROUTE ────────────────────────────────────────── */}
      <Slab step="Map 4" title="What does Betty walk through?">
        <div className="flex flex-col gap-2 xl:flex-row xl:items-stretch">
          <Station
            n={1}
            route="#/reports/abn"
            title="Year list"
            points={["Three report rows per year.", "“Add login” per row — code only."]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={2}
            route="#/reports/abn/2026/adn/institution"
            title="Worksheet"
            points={["Full page — no rail, no header.", "Seventeen modules down the left, one on the right."]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={3}
            route="#/reports/abn/2026/adn/preview"
            title="Sheet"
            points={["One module at a time, portal order.", "Copy per line. Sites and courses are entries."]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={4}
            route="#/reports/abn/archive/2025/adn"
            title="Archive"
            points={["The stored sheet, frozen.", "No copy, no edit, no delete."]}
          />
        </div>

        <div className="mt-3">
          <Paper>
            <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
              <Node tone="focus" name="Sheet" line="Copy one box" className="lg:flex-1" />
              <Arrow dir="right" label="paste" />
              <Node tone="away" name="ABN's portal" line="Their site · save after every entry" className="lg:flex-1" />
              <Arrow dir="right" label="submit there, then" />
              <Node tone="focus" name="Mark the report as sent" line="Freezes the sheet" className="lg:flex-1" />
            </div>
          </Paper>
        </div>

        <Points
          items={[
            "Nothing is uploaded or attached. ABN's report is a web form, typed into.",
            "“Confirm and continue” mirrors the portal's SAVE & CONTINUE, so the two windows step together.",
          ]}
        />
        <Points
          tone="watch"
          items={["Confirm is not save. Answers save as typed; Confirm means “checked for this year”, and an edit removes it."]}
        />
      </Slab>

      {/* ── MAP 5 — HOW A MODULE IS BUILT ────────────────────────────── */}
      <Slab step="Map 5" title="How is a module built?">
        <Paper>
          <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
            <Node tone="focus" name="abnModules.js" line="17 definitions, portal order" className="lg:flex-1" />
            <Arrow dir="right" label="facts · written" />
            <Node name="AbnFields" line="Yes/no · choice · number · grid · ticks · text" className="lg:flex-1" />
          </div>
          <div className="mt-2 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
            <Node tone="focus" name="abnModules.js" line="kind: counted · setup" className="lg:flex-1" />
            <Arrow dir="right" label="3 · 9 · 10 · 13 · 14" />
            <Node name="AbnCounted" line="The figure, its working, then any typed box" className="lg:flex-1" />
          </div>
          <div className="mt-2 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
            <Node tone="focus" name="Every module" line="The same answers" className="lg:flex-1" />
            <Arrow dir="right" label="portal rows" />
            <Node name="abnSheet.js" line="Feeds the sheet and the archive" className="lg:flex-1" />
          </div>
        </Paper>

        <Points
          items={[
            "Four kinds, not seventeen pages: counted, setup, facts, written.",
            "When ABN changes a question, change the definition. The screen follows.",
          ]}
        />
        <Points
          tone="watch"
          items={["`assumed: true` marks option lists we guessed. No copy of last year's report came — match them to the real portal at build."]}
        />
      </Slab>

      {/* ── THE TRAPS ────────────────────────────────────────────────── */}
      <Slab step="Watch" title="Five that will bite">
        <Points
          tone="watch"
          items={[
            "ABN's graduation rate is the college's own method. A different figure from ACEN's in the same year is right.",
            "ABN counts enrolment on the first day of Fall. We store terms, not days — so we count today and say so.",
            "Module 4 is only for the 1plus1 report — read from ABN_REPORTS, not from module 2's answer.",
            "Job placement is the GRADUATION-DAY survey for ABN. The six-month survey is ACEN's — ~5% reply.",
            "Only the NCLEX code is stored. The password is the code plus the fiscal year, worked out each time.",
          ]}
        />
      </Slab>

      {/* ── WHAT IS STILL MISSING ────────────────────────────────────── */}
      <Slab step="Answered" title="What Betty told us — 2026-09-28">
        <Points
          items={[
            "Three reports, not one — ADN 1plus1, PN Martin, PN Bibb.",
            "Due in April, two weeks. Not October + 30 days.",
            "Job placement from the graduation-day survey.",
            "Course descriptions stay in ABN's form from last year — she only checks them.",
            "Yes to: typed in by her alone, carry-forward, NUR 100 / 200 bands, keep a sent copy.",
          ]}
        />
        <Points
          tone="watch"
          items={[
            "Not answered: the graduation-rate method. We keep ours (on-time ÷ census) — no second chance to ask.",
            "Not sent: last year's report. The `assumed: true` lists stay ours.",
          ]}
        />
        <Points
          items={[
            "All ten answers: docs/04-client-questions/ABN-QUESTIONS-FOR-BETTY.md.",
            "Not asked, on purpose: the NCLEX codes (Betty types them) and site addresses (real data, at build).",
          ]}
        />
      </Slab>

      {/* ── THE SCRIPT ───────────────────────────────────────────────── */}
      <Slab step="Say" title="Explaining it to the team">
        <Script
          title="Two minutes, out loud"
          note="The words on the right get said. The words on the left never do."
          minutes="≈ 2 min"
        >
          <Beat cue="What it is">
            ABN is the Alabama Board of Nursing — the state. Every nursing
            program must file this report by law, once a year, on the Board's
            own website.
          </Beat>

          <Beat cue="The pressure">
            Three reports — the ADN and two Stand-Alone PNs — seventeen modules
            each, two weeks in April, and once submitted nobody can change
            them. Their site also loses anything not saved before Next.
          </Beat>

          <Beat cue="What we do">
            We send nothing. We have every answer ready, in their order, with a
            Copy button — Betty keeps our sheet on the left and their form on
            the right.
          </Beat>

          <Beat cue="Where answers come from">
            Three modules we count from our own records. Nine are facts about the
            college that only Betty knows, and the rest are sentences and
            ticks.
          </Beat>

          <Beat cue="The memory">
            Those facts barely change. So next April last year's answers come
            back as a draft, and two weeks of typing becomes a review.
          </Beat>

          <Beat cue="The screens">
            Year list, worksheet, sheet, archive — the same four as ACEN. The
            worksheet is one module at a time; Betty confirms each one.
          </Beat>

          <Beat cue="How it is built">
            The modules are data, not pages. Four kinds of module, one list of
            definitions — when ABN changes a question, we change a line.
          </Beat>

          <Beat cue="Close">
            One sentence to remember: a preparation tool with a memory, never a
            submission tool.
          </Beat>
        </Script>
      </Slab>
    </div>
  );
}

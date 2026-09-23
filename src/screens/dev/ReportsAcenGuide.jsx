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
  Source,
  Station,
  Step,
} from "./mapPieces";

/* ============================================================================
   DEVELOPER GUIDE — REPORTS › ACEN

   ── DRAWN DIFFERENTLY FROM THE OTHER EIGHT MENUS, ON PURPOSE ────────────
   Dinesh's call. The others are wireframes, because a developer opening them
   is about to build a screen. This one is maps and a spoken script, because a
   developer opening ACEN is about to build four cards they will get visibly
   right and invisibly wrong:

     "The worksheet has fourteen figures" → fourteen inputs. Reviews
     beautifully. Ends the college's accreditation, because ACEN asks where
     each figure came from and nothing on that screen remembers.

     "The app has the data" → compute all fourteen. Four of them are decisions
     humans made in a meeting, and a computed target is not a target.

   ── 🔴 SECOND VERSION. THE FIRST ONE WAS TOO LONG, 2026-09-23 ───────────
   *"looks very large and lot of paragraph — this gives confusion."*

   The maps survived unchanged; everything bolted underneath them did not.
   Every map had carried two titled cards explaining in prose what the picture
   had just said in shapes — so the page taught each idea twice, and the
   second telling buried the first.

   WHAT CHANGED: prose cards → one-line bullets. Script paragraphs → two
   sentences a beat. Two whole blocks deleted — a five-item "carry this into
   the build" list that only repeated the script, and a sub-line under every
   heading that was already a question.

   🔑 THE TEST FOR ANYTHING ADDED HERE: it is a shape, or it is one line. A
   second sentence means the picture above it is not working — fix the
   picture.

   ── AND A THIRD PASS, SAME DAY ──────────────────────────────────────────
   Dinesh cut the "why is there no date picker" map — the three reporting
   periods drawn as three bars on one ruler — so there are four maps, not
   five. Its components are gone from `mapPieces.jsx` rather than left unused.

   🔑 THE POINT SURVIVES AS A SPOKEN BEAT, and that is the right place for it:
   it is an argument about a control we DID NOT build, which is a thing you
   say out loud when somebody asks, not a thing that earns a picture on a page
   about the ones we did.

   ⚠️ NO ARITHMETIC ANYWHERE ON THIS PAGE. Build against the source, never
   against the figure: the figures are the one part of ACEN that changes every
   year. The worked numbers live in
   `docs/06-Dinesh-Explantion/Reports/acenfull.md`.
   ========================================================================= */

export default function ReportsAcenGuide() {
  return (
    <div className="flex flex-col gap-9">
      {/* ── THE ONE LINE ─────────────────────────────────────────────── */}
      <Opening>
        Once a year ACEN opens a web form and the college types about fourteen
        figures into it. Only three are ours.{" "}
        <strong className="font-medium">
          Not a submission tool — a preparation tool.
        </strong>
      </Opening>

      {/* ── MAP 1 — THE PEOPLE ───────────────────────────────────────── */}
      <Slab step="Map 1" title="Who are these four?">
        <Paper>
          <Band label="Outside the college" tone="away">
            <div className="grid gap-3 sm:grid-cols-2">
              <Node tone="away" name="ACEN" line="Accredits the programme" />
              <Node tone="away" name="Alabama Board of Nursing" line="Runs the licence exam" />
            </div>
          </Band>

          <div className="grid sm:grid-cols-2">
            <Arrow label="wants the report" />
            <Arrow label="sends the pass rate" />
          </div>

          <Band label="Inside the college">
            <Node tone="focus" name="Betty · Director" line="The only person who opens this" />
            <Arrow label="set the targets" />
            <Node name="The faculty" line="The college's own nursing teachers" />
          </Band>
        </Paper>

        <Points
          tone="watch"
          items={["Faculty are insiders. The Board is the outsider. Everybody gets this backwards once."]}
        />
      </Slab>

      {/* ── MAP 2 — WHERE THE FIGURES COME FROM ──────────────────────── */}
      <Slab step="Map 2" title="Where does each figure come from?">
        <div className="grid gap-3 lg:grid-cols-4">
          <Lane
            ours
            title="Our app"
            badge="Counted here"
            items={["How many enrolled", "How many finished on time", "How many graduated"]}
          />
          <Lane title="The Board" badge="From the Board" items={["First-time exam pass rate"]} />
          <Lane title="The faculty" badge="From your faculty" items={["A target per outcome"]} />
          <Lane
            title="The graduates"
            badge="From your graduates"
            items={["Survey replies", "How many are working in nursing"]}
          />
        </div>

        <Paper className="mt-3">
          <div className="flex flex-wrap items-center gap-2">
            <Source ours>Counted here</Source>
            <Source>From the Board</Source>
            <Source>From your faculty</Source>
            <Source>From your graduates</Source>
            <Source>Worked out above</Source>
          </div>
        </Paper>

        <Points
          items={[
            "Every figure on the worksheet wears one of these.",
            "Blue says you already hold it. Grey says which file to go and open.",
          ]}
        />
        <Points
          tone="watch"
          items={[
            "The badge is a source, not an owner. Betty types all of them, blue included.",
            "No stated source is the thing that costs accreditation.",
          ]}
        />
      </Slab>

      {/* ── MAP 3 — THE TARGET ───────────────────────────────────────── */}
      <Slab step="Map 3" title="Who sets the target?">
        <Paper>
          <div className="grid gap-3 lg:grid-cols-4">
            <Step n="First" title="The faculty meet" />
            <Step n="Then" title="They agree a figure" />
            <Step n="Then" title="It goes in a plan document" />
            <Step n="Next year" title="Betty reads it and types it" />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Step muted n="Not them" title="ACEN only asks what yours is" />
            <Step muted n="Not us" title="Nothing to calculate it from" />
          </div>
        </Paper>

        <Points
          items={[
            "A target is a decision, not a calculation.",
            "Under the target, ACEN wants a written plan. There is a box for it.",
          ]}
        />
        <Points
          tone="watch"
          items={["Make it editable on screen. In config only, every faculty meeting is a dev ticket."]}
        />
      </Slab>

      {/* ── MAP 4 — THE ROUTE ────────────────────────────────────────── */}
      <Slab step="Map 4" title="What does Betty walk through?">
        <div className="flex flex-col gap-2 xl:flex-row xl:items-stretch">
          <Station
            n={1}
            route="#/reports/acen"
            title="Year list"
            points={["One row per YEAR, not per programme.", "Has this year gone yet?"]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={2}
            route="#/reports/acen/2026/adn"
            title="Worksheet"
            points={[
              "One per programme. Four cards, ACEN's four questions.",
              "Click a counted figure — the working opens underneath.",
            ]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={3}
            route="#/reports/acen/2026/preview"
            title="Sheet"
            points={["Everything in ACEN's own order.", "One Copy button per line."]}
          />
          <div className="flex items-center justify-center">
            <Arrow dir="right" />
          </div>
          <Station
            n={4}
            route="#/reports/acen/archive/2025"
            title="Archive"
            points={["The same sheet, frozen on the day it went.", "What did we tell them last year?"]}
          />
        </div>

        {/* ── THE DETOUR — the step that is not in our product ───────── */}
        <div className="mt-3">
          <Paper>
            <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
              <Node tone="focus" name="Sheet" line="Copy, line by line" className="lg:flex-1" />
              <Arrow dir="right" label="paste" />
              <Node
                tone="away"
                name="ACEN's portal"
                line="Their website — not our product"
                className="lg:flex-1"
              />
              <Arrow dir="right" label="comes back" />
              <Node tone="focus" name="Mark the year as sent" line="Freezes the sheet" className="lg:flex-1" />
            </div>
          </Paper>
        </div>

        <Points
          items={[
            "Nothing here submits anything. No integration, no PDF — she types into their site.",
            "So the sheet's job is to be easy to read aloud from.",
          ]}
        />
        <Points
          tone="watch"
          items={["The archive keeps what was sent and shows the difference. It never recomputes history."]}
        />
      </Slab>

      {/* ── THE TRAPS ────────────────────────────────────────────────── */}
      <Slab step="Watch" title="Three we already got wrong">
        <Points
          tone="watch"
          items={[
            "The exam name changes with the programme. It was hardcoded to one — a wrong label over a right box.",
            "Two graduate surveys exist. Graduation day records job offers; six months later records employment. Only the second counts.",
            "Finishers and graduates are different counts. Keep them on one card so the gap reads as a fact, not a bug.",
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
            ACEN accredits this nursing programme. Once a year the college types
            about fourteen figures into their web form. We do not send it — we
            stop Betty hunting for the figures.
          </Beat>

          <Beat cue="Who is involved">
            Betty is the only user. The faculty are her own teachers, inside the
            college. ACEN and the licensing Board are outside.
          </Beat>

          <Beat cue="The figures">
            Only three are ours — enrolled, finished on time, graduated. The
            rest come from the Board, the faculty and a graduate survey, so
            every figure carries a badge saying where it came from.
          </Beat>

          <Beat cue="Why the badge">
            ACEN asks where a figure came from. If the college cannot say, that
            is the part that costs them accreditation.
          </Beat>

          <Beat cue="The targets">
            ACEN also asks what the college was aiming for. Faculty decide that
            in a meeting — nobody calculates it. Miss it and ACEN wants a
            written improvement plan.
          </Beat>

          <Beat cue="No date picker">
            The three figures come from three different periods. One picker
            would be quietly wrong for two of them, so Betty picks a year and
            each figure prints its own period.
          </Beat>

          <Beat cue="The screens">
            Year list, worksheet, sheet, archive. The worksheet is the real
            work — click any figure we counted and the working opens underneath
            it.
          </Beat>

          <Beat cue="The archive">
            It keeps what was actually sent, frozen. If our figure moves later
            it shows the difference. Sending is an event, not a query.
          </Beat>

          <Beat cue="Close">
            One sentence to remember: preparation tool, not submission tool.
          </Beat>
        </Script>
      </Slab>
    </div>
  );
}

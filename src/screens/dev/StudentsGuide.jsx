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
import { STATUS_TOKENS } from "../dashboard/demoData";

/* ============================================================================
   DEVELOPER GUIDE — STUDENTS

   ── WHAT DINESH ASKED FOR ───────────────────────────────────────────────
   2026-09-10: the twelve status events on Record change — what makes each one
   visible, and where the student GOES after one is recorded. Those two
   questions are the module, so they get the middle of the page and everything
   else folds around them.

   ── THE STORY IS MARCUS TEAGUE, AND HE IS NOT INVENTED ──────────────────
   He is a real row in the demo set: 0527 RN, semester 3, withdrew on Sep 5,
   and he is currently sitting in the reinstatement candidate pool. So one
   student carries a withdrawal in two stages, an exit, a reinstatement into a
   different cohort, and the rule that his completion still belongs to 0527 RN.

   That last part is the same fact the Cohorts guide ends on — 13 walked, the
   rate says 11 — seen from the student's side instead of the cohort's. A
   developer who reads both should recognise it as one rule, not two.

   ── ⚠️ MAINTENANCE ──────────────────────────────────────────────────────
   The twelve events below are RE-WORDED, not imported from `events.js`. That
   is deliberate — the guide's job is to be readable by someone who has not
   opened the code — but it means this file has to be revisited when an event
   is added or a gate changes. `events.js` is the source of truth; this is the
   translation.
   ========================================================================= */

/* ── THE TWELVE ──────────────────────────────────────────────────────────
   Grouped exactly as the screen groups them.

     needs     the gate, in plain words — what has to be true of the student
     sets      the STATUS this event puts them into, keyed to the client's own
               eight colours
     setsNote  used instead, for the four events that set no status of their
               own — resolving, appealing, transferring, graduating

   ⚠️ `sets` is a key into STATUS_TOKENS, which is the product's real palette
   rather than a copy of it. Dinesh asked for the colour on the card, and the
   only version of that worth having is the SAME colour the grid and the
   roster use: staff read these eight fluently off their own spreadsheet, and
   a guide teaching a ninth shade of yellow would be teaching a lie. */
const GROUPS = [
  {
    title: "Grades and coursework",
    sub: "Something happened in a course.",
    events: [
      {
        label: "Mark unsuccessful — nursing course",
        line: "Breaks the sequence. They repeat the semester.",
        needs: "In a running cohort",
        sets: "nursing",
      },
      {
        label: "Mark unsuccessful — academic course",
        line: "Does not gate the nursing sequence. They still advance.",
        needs: "In a running cohort",
        sets: "academic",
      },
      {
        label: "Record Incomplete",
        line: "Carries a deadline, usually about 30 days.",
        needs: "In a running cohort, with no Incomplete already open",
        sets: "incomplete",
      },
      {
        label: "Resolve Incomplete",
        line: "The outstanding work is finished — passed or not.",
        needs: "Has an unresolved Incomplete",
        setsNote: "Active if passed · a failure if not",
      },
      {
        label: "Apply grade appeal outcome",
        line: "The result of an appeal against a recorded grade.",
        needs: "Has a recorded course failure",
        setsNote: "Active if upheld · unchanged if denied",
      },
    ],
  },
  {
    title: "Leaving the programme",
    sub: "Withdrawal is two events, not one.",
    events: [
      {
        label: "Start withdrawal",
        line: "Begins the process. They stay on the roster and stay counted.",
        needs: "In a running cohort, no withdrawal already started",
        sets: "withdrawing",
      },
      {
        label: "Complete withdrawal",
        line: "Finishes it. Now they have left.",
        needs: "A withdrawal is already in process",
        sets: "withdrew",
      },
      {
        label: "Opt out — temporary",
        line: "They intend to return in a named term.",
        needs: "In a running cohort, no withdrawal in process",
        sets: "optedtemp",
      },
      {
        label: "Opt out — permanent",
        line: "They are not coming back.",
        needs: "In a running cohort, no withdrawal in process",
        sets: "optedperm",
      },
    ],
  },
  {
    title: "Moving between cohorts",
    sub: "Where the student's history gets complicated.",
    events: [
      {
        label: "Reinstate student",
        line: "Back into a cohort after leaving one.",
        needs: "Has left a cohort — and has been in one before",
        sets: "reinstated",
      },
      {
        label: "Transfer cohort",
        line: "Same programme, different group.",
        needs: "In a running cohort, no withdrawal in process",
        setsNote: "Status unchanged — only the cohort moves",
      },
      {
        label: "Graduate student",
        line: "They have finished the programme.",
        needs: "In the FINAL semester of their cohort",
        setsNote: "Graduated",
      },
    ],
  },
];

/* The status chip, in the client's own colour. Same three tokens the roster
   and the Tracker grid use — border, fill, text — so a colour learned here is
   the same colour everywhere in the product. The name is always written out
   beside it: colour is never the only signal in this system, because these
   sheets get printed. */
function StatusChip({ status }) {
  const token = STATUS_TOKENS[status];
  if (!token) return null;
  return (
    <span
      data-status={status}
      className={[
        "inline-flex w-fit items-center rounded-sm border-l-2 py-0.5 pl-1.5 pr-1.5 text-label",
        token.border,
        token.fill,
        token.text,
      ].join(" ")}
    >
      {token.label}
    </span>
  );
}

function EventCard({ event }) {
  return (
    <li className="rounded-md border border-line bg-surface px-4 py-3">
      <p className="text-sm font-medium text-ink">{event.label}</p>
      <p className="mt-1 text-data text-ink-2">{event.line}</p>

      <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-micro uppercase text-ink-muted">Becomes</span>
        {event.sets ? (
          <StatusChip status={event.sets} />
        ) : (
          <span className="text-data text-ink-2">{event.setsNote}</span>
        )}
      </div>

      <p className="mt-2 text-data text-ink-muted">
        <span className="text-micro uppercase">Needs</span> &nbsp;
        {event.needs}
      </p>
    </li>
  );
}

function Twelve() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className="text-label font-medium text-ink">{group.title}</p>
          <p className="mt-0.5 text-data text-ink-muted">{group.sub}</p>
          <ul className="mt-3 flex flex-col gap-2">
            {group.events.map((event) => (
              <EventCard key={event.label} event={event} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ── THE STORY ───────────────────────────────────────────────────────────
   One student, four events, and the list lens he sits in after each. The
   lens column is the answer to "andha student enga povaan" — it is literally
   where he moves to on the list screen. */
function Step({ when, event, status, lens, note, accent }) {
  return (
    <div
      className={[
        "rounded-md border px-4 py-3",
        accent ? "border-action-edge bg-action-wash" : "border-line bg-surface",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="w-20 shrink-0 font-mono text-data text-ink-muted">
          {when}
        </p>
        <p className="min-w-0 flex-1 text-sm font-medium text-ink">{event}</p>
        <p className="text-sm text-ink-2">
          <span className="text-micro uppercase text-ink-muted">Status</span>{" "}
          {status}
        </p>
        <p className="text-sm text-ink-2">
          <span className="text-micro uppercase text-ink-muted">
            On the list
          </span>{" "}
          <span className="font-medium text-ink">{lens}</span>
        </p>
      </div>
      {note && <p className="mt-2 text-data text-ink-muted">{note}</p>}
    </div>
  );
}

function Arrow() {
  return (
    <div className="py-1.5 pl-6" aria-hidden="true">
      <span className="block h-5 w-px bg-line-strong" />
    </div>
  );
}

function Journey() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-body font-medium text-ink">Marcus Teague</p>{" "}
        <p className="text-sm text-ink-2">
          0527 RN · Martin — he left from semester 3
        </p>
      </div>

      <div className="mt-4">
        <Step
          when="—"
          event="Studying normally"
          status="Active"
          lens="Active"
        />

        <Arrow />

        <Step
          when="Sep 1"
          event="Start withdrawal"
          status="Withdrawal in process"
          lens="Active + In exception"
          note="He has NOT left. He is still on the roster, still counted in the cohort's active students, and the cohort cannot be advanced past him until this is finished or cancelled."
        />

        <Arrow />

        <Step
          when="Sep 5"
          event="Complete withdrawal"
          status="Withdrew"
          lens="Not studying"
          note="Now he has left. The cohort's active students drops by one. His row stays on 0527 RN's roster permanently — losing it is the failure this whole product exists to prevent."
        />

        <Arrow />

        <Step
          when="Later"
          event="Reinstate into 1227 RN, entering semester 3"
          status="Active"
          lens="Active"
          accent
          note="He tested through semester 2, so he re-enters at 3 — not wherever the new cohort happens to be."
        />
      </div>

      <div className="mt-5 rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
        <p className="text-label font-medium text-warn-600">
          He is now on two cohorts, and that is correct.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          0527 RN is where he <span className="font-medium">started</span>. 1227
          RN is where he is <span className="font-medium">now</span>, and where
          he will graduate. If he graduates, his name is on 1227 RN&rsquo;s
          graduation list — but his{" "}
          <span className="font-medium">completion counts toward 0527 RN</span>,
          the cohort he originally started in.
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink-2">
          This is the same rule the Cohorts guide ends on, seen from the
          student&rsquo;s side. A student record that stores only one cohort
          cannot support it.
        </p>
      </div>
    </div>
  );
}

/* ── WHICH OF THE TWELVE ARE OFFERED ─────────────────────────────────────
   ⚠️ SECOND VERSION. The first was a checklist of eight abstract questions
   ("Are they in a cohort? Is that cohort still running?") and Dinesh's verdict
   was that it did not land — *"suthma purila"*. He was right, and it is the
   same mistake as the first version of the whole guide: it asked the reader to
   hold an imaginary student in their head and mentally run eight tests.

   So it is concrete now. One ordinary student to start from, then FOUR REAL
   MOMENTS showing only what CHANGES at each. A developer reads down the cards
   and has the whole rule without ever being told there is a rule. */
const START_OPEN = [
  "Mark unsuccessful — nursing",
  "Mark unsuccessful — academic",
  "Record Incomplete",
  "Start withdrawal",
  "Opt out — temporary",
  "Opt out — permanent",
  "Transfer cohort",
];

const MOMENTS = [
  {
    when: "is carrying an Incomplete",
    opens: ["Resolve Incomplete"],
    closes: [["Record Incomplete", "they already have one open"]],
  },
  {
    when: "has a withdrawal in process",
    opens: ["Complete withdrawal"],
    closes: [
      ["Start withdrawal", "one is already running"],
      ["Opt out — either kind", "finish or cancel the withdrawal first"],
      ["Transfer cohort", "same reason"],
    ],
  },
  {
    when: "has left — withdrew, or opted out",
    opens: ["Reinstate student"],
    closes: [["Everything else", "they are not in a cohort any more"]],
  },
  {
    when: "is in the FINAL semester",
    opens: ["Graduate student"],
    closes: [],
  },
  {
    when: "has graduated",
    opens: [],
    closes: [["Everything", "the record is finished"]],
  },
];

function Chip({ tone, children }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-sm px-1.5 py-0.5 text-data",
        tone === "open"
          ? "bg-action-wash text-action"
          : "bg-surface-alt text-ink-muted",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

function Offered() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="rounded-lg border border-action-edge bg-action-wash px-5 py-4">
        <p className="text-label font-medium text-action">
          Start here — an ordinary active student
        </p>
        <p className="mt-1 text-sm text-ink-2">
          On a running cohort, nothing wrong, not in the final semester. Seven
          of the twelve are live.
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {START_OPEN.map((e) => (
            <Chip key={e} tone="open">
              {e}
            </Chip>
          ))}
        </div>

        <p className="mt-4 text-data text-ink-2">
          The other five are greyed, each with its reason written on the row —{" "}
          <span className="italic">
            &ldquo;They have no unresolved Incomplete to resolve.&rdquo;
          </span>{" "}
          <span className="italic">
            &ldquo;They are in semester 2 of 5. Graduating happens from the last
            one.&rdquo;
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-data text-ink-muted">
          The same student at four later moments. Only the difference is shown.
        </p>

        {MOMENTS.map((m) => (
          <div
            key={m.when}
            className="rounded-md border border-line bg-surface px-4 py-3"
          >
            <p className="text-sm font-medium text-ink">Now he {m.when}</p>

            {m.opens.length > 0 && (
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-micro uppercase text-action">Opens</span>
                {m.opens.map((e) => (
                  <Chip key={e} tone="open">
                    {e}
                  </Chip>
                ))}
              </div>
            )}

            {m.closes.length > 0 && (
              <div className="mt-2 flex flex-col gap-1.5">
                {m.closes.map(([e, why]) => (
                  <div key={e} className="flex flex-wrap items-baseline gap-2">
                    <span className="text-micro uppercase text-ink-muted">
                      Closes
                    </span>
                    <Chip>{e}</Chip>
                    <span className="text-data text-ink-muted">
                      &mdash; {why}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── RECORDING ONE, START TO FINISH ──────────────────────────────────────
   ⚠️ SECOND VERSION, and it replaces two sections rather than one. The first
   pass put "recording takes three steps" beside "one event, five places
   change" — two columns with nothing joining them, so the reader had to work
   out for themselves that the second was the CONSEQUENCE of the first.

   Now it is one story, using the student already on this page and the event
   already on his journey. Five steps in order, ending in what moved. Every
   line names a real thing on a real screen; nothing is abstract. */
const STEPS = [
  {
    n: 1,
    title: "Open Record change from his profile",
    body: "The twelve appear on the left in three groups. Nothing is selected and the right side is empty — on a screen where every event is permanent, a pre-filled form is the most dangerous thing that could be on it.",
  },
  {
    n: 2,
    title: "The list is already built for him",
    body: "He is active in a running cohort, so seven are live. Complete withdrawal is greyed and says why: no withdrawal is in process for this student.",
  },
  {
    n: 3,
    title: "Pick Start withdrawal — the form opens on the right",
    body: "An effective date and a reason. The twelve stay on the left the whole time, so what he chose never leaves the screen while the rest is filled in.",
  },
  {
    n: 4,
    title: "Review before anything is written",
    body: "A dialog says it plainly: Active becomes Withdrawal in process. Still on the roster. Still counted. Nothing is saved yet, and this is the last moment it can be stopped.",
    accent: true,
  },
  {
    n: 5,
    title: "Save — and land where it shows",
    body: "The app goes to his Timeline tab, because that is where a withdrawal is visible. A grade event lands on Course & grade instead. Never Overview, which shows neither.",
  },
];

const MOVED = [
  ["His profile", "the status chip now reads Withdrawal in process"],
  ["His timeline", "one new dated entry, naming who recorded it"],
  [
    "The students list",
    "he appears in the In exception lens as well as Active",
  ],
  [
    "0527 RN's figures",
    "in-exception count +1 — active students unchanged, because he has not actually left",
  ],
  [
    "Advance cohort",
    "0527 RN can no longer be advanced past him until this is finished or cancelled",
  ],
  ["The Dashboard queue", "a withdrawals-awaiting-a-final-status row appears"],
];

function Walkthrough() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="flex flex-col">
        {STEPS.map((s, i) => (
          <div key={s.n}>
            {i > 0 && (
              <div className="py-1.5 pl-[13px]" aria-hidden="true">
                <span className="block h-4 w-px bg-line-strong" />
              </div>
            )}

            <div
              className={[
                "flex items-start gap-3 rounded-md border px-4 py-3",
                s.accent
                  ? "border-action-edge bg-action-wash"
                  : "border-line bg-surface",
              ].join(" ")}
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-[26px] shrink-0 items-center justify-center rounded-full bg-action text-micro font-medium text-ink-invert"
              >
                {s.n}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{s.title}</p>
                <p className="mt-1 text-data text-ink-2">{s.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="rounded-lg border border-line bg-surface px-5 py-4">
          <p className="text-label font-medium text-ink">
            One save. Six places show it.
          </p>
          <p className="mt-1 text-data text-ink-muted">
            Not one of them is written by this screen. They all read the same
            record.
          </p>
          <dl className="mt-3 flex flex-col gap-2.5">
            {MOVED.map(([where, what]) => (
              <div key={where}>
                <dt className="text-sm font-medium text-ink">{where}</dt>
                <dd className="mt-0.5 text-data text-ink-2">{what}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 rounded-lg border border-warn-500/30 bg-warn-50 px-5 py-4">
          <p className="text-label font-medium text-warn-600">
            And there is no undo
          </p>
          <p className="mt-2 text-sm text-ink-2">
            Not on this screen, and not in the college. If Sep 1 turns out to be
            the wrong date, somebody records a{" "}
            <span className="font-medium">correcting event</span> — and the
            original stays on the timeline beside it. That is the product
            working, not a limitation of it.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── WIREFRAMES ───────────────────────────────────────────────────────── */

const ListSketch = () => (
  <Wire label="#/students">
    <Zone
      n={1}
      label="Active | In exception | Graduated | Not studying"
      sub="four lenses, with counts"
    />
    <Zone n={2} label="Programme ▾ Cohort ▾ Site ▾ Status ▾  ·  Search" />
    <Zone n={3} label="Student table" sub="surname order" lines={5} />
  </Wire>
);

const ProfileSketch = () => (
  <Wire label="#/students/:id">
    <Zone
      n={1}
      label="Marcus Teague · 0527 RN"
      sub="identity + status + Record change"
    />
    <Row cols={3}>
      <Zone n={2} label="Sem 3/5" />
      <Zone label="Withdrew" sub="status" />
      <Zone label="Aug 2027" sub="expected" />
    </Row>
    <Zone n={3} label="Overview | Timeline | Course & grade" sub="three tabs" />
    <Zone n={4} label="the chosen tab" lines={5} />
  </Wire>
);

const FormSketch = () => (
  <Wire label="#/students/new">
    <Zone n={1} label="Name · Student ID · contact" sub="who they are" />
    <Zone
      n={2}
      label="Programme ▾ Track ▾ Site ▾"
      sub="what they are studying"
    />
    <Zone n={3} label="Cohort ▾   Start term ▾" sub="where they are placed" />
    <Zone n={4} label="Save student" />
  </Wire>
);

const RecordSketch = () => (
  <Wire label="#/students/:id/record">
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-2">
      <Zone
        n={1}
        label="The twelve events"
        sub="grouped in three · greyed with reasons"
        lines={6}
      />
      <div className="flex flex-col gap-2">
        <Zone n={2} label="The form for the one you picked" lines={3} />
        <Zone
          n={3}
          label="What this changes"
          sub="timeline + cohort figures"
          lines={2}
        />
      </div>
    </div>
  </Wire>
);

export default function StudentsGuide() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Headline>
          One person&rsquo;s whole record. Everything that ever happens to a
          student is recorded here as a dated event — and no event is ever
          erased, only added to.
        </Headline>

        <div className="mt-5">
          <Facts
            items={[
              { label: "Who uses it", value: "Everybody — all four staff" },
              {
                label: "The critical screen",
                value: "Record change — twelve events",
              },
              { label: "Undo", value: "None. A correction is a new event." },
              { label: "Screens", value: "Four" },
            ]}
          />
        </div>
      </div>

      <div>
        <Heading note="One real student. Watch which list he moves to after each event.">
          A student&rsquo;s journey
        </Heading>
        <Journey />
      </div>

      <div>
        <Heading note="Three groups. This is the screen the whole module is built around.">
          The twelve things that can happen
        </Heading>
        <Twelve />
      </div>

      <div>
        <Heading note="Same student, four different moments. The list is not fixed — it is built for whoever is on screen.">
          Which of the twelve you actually see
        </Heading>
        <Offered />
      </div>

      <div>
        <Heading note="Marcus Teague, Sep 1. Following the second row of the journey above, click by click.">
          Recording one, start to finish
        </Heading>
        <Walkthrough />
      </div>

      <div>
        <Heading note="Open the one you are building.">
          The four screens
        </Heading>

        <div className="flex flex-col gap-3">
          <Fold
            n={1}
            title="All students"
            route="#/students"
            line="Every student in the system. Where you find someone."
            open
          >
            <Annotated sketch={<ListSketch />}>
              <Part
                n={1}
                title="Four lenses, with counts"
                sub="Active · In exception · Graduated · Not studying."
                data="Active means on a running cohort's roster and has not completed an exit. In exception is a SUBSET of active, never a sibling — a student carrying an Incomplete, a course failure or a withdrawal-in-process appears in BOTH."
                careful="The fourth lens is defined by subtraction — not active, not graduated — so nobody can fall through it however many statuses get added later. Do not read its name as 'has no cohort': two of the students standing in it show a cohort in their own row, the one they left. That row is kept on purpose, because the cohort still counts them in its denominator."
              />
              <Part
                n={2}
                title="Filters and search"
                sub="Programme, cohort, site, status, plus search by name or ID."
                data="Options are built from the students who exist, never a hard-coded list."
              />
              <Part
                n={3}
                title="The table"
                sub="Surname order, because that is how the college's own sheets are ordered and how people look someone up."
                click="Opens that student."
              />
            </Annotated>
          </Fold>

          <Fold
            n={2}
            title="One student"
            route="#/students/:id/:tab"
            line="Their whole record, in three tabs. Record change launches from here."
          >
            <Annotated sketch={<ProfileSketch />}>
              <Part
                n={1}
                title="Identity, status, and the Record change button"
                sub="Name, ID, the cohort they are in now, and their current status."
                click="Record change opens the twelve-event screen."
              />
              <Part
                n={2}
                title="The key figures"
                sub="Where they are in the programme, their status, when they are expected to finish."
              />
              <Part
                n={3}
                title="Three tabs, and the tab is in the URL"
                sub="Overview — the details. Timeline & cohort history — every dated event. Course & grade progress — every requirement, with repeat attempts side by side."
                careful="The tab has to be in the URL because Record change navigates BACK here, to a specific tab. It cannot do that if the tab lives in a component's memory."
              />
              <Part
                n={4}
                title="Timeline is the history that must never be lost"
                sub="Original cohort, current cohort, graduating cohort — all three linked, with the dated events between them."
                careful="This is the tab that answers 'why is this student here?' two years later. It is the reason nothing in this product overwrites."
              />
            </Annotated>
          </Fold>

          <Fold
            n={3}
            title="Create or edit a student"
            route="#/students/new · #/students/:id/edit"
            line="The record itself. Who they are and where they are placed."
          >
            <Annotated sketch={<FormSketch />}>
              <Part
                n={1}
                title="Who they are"
                sub="Name, student ID, contact details."
                careful="The student ID is the college's own number and it stays with the person forever — through a withdrawal, through a reinstatement into a different cohort, through graduation."
              />
              <Part
                n={2}
                title="What they are studying"
                sub="Programme, track, site."
              />
              <Part
                n={3}
                title="Where they are placed"
                sub="Cohort and start term."
                careful="This form places a student. It does NOT change their status — that is what Record change is for. Editing a record and recording an event are two different acts, and only one of them belongs on a timeline."
              />
              <Part n={4} title="Save" />
            </Annotated>
          </Fold>

          <Fold
            n={4}
            title="Record change"
            route="#/students/:id/record"
            line="The critical screen. Twelve events, every one of them permanent."
          >
            <div className="mb-5 rounded-md border border-action-edge bg-action-wash px-4 py-3">
              <p className="text-sm text-ink">
                Master–detail, not a form. The twelve stay on the left the whole
                time and the form fills the right, so nothing you have already
                decided leaves the screen while you work on what follows from
                it. See the three sections above for the events themselves.
              </p>
            </div>

            <Annotated sketch={<RecordSketch />}>
              <Part
                n={1}
                title="The twelve, on the left"
                sub="Grouped into grades, leaving, and moving between cohorts."
                data="Which are available comes from the student's own record — the eight questions above."
                careful="Unavailable ones are greyed with their reason, never hidden, and they are plain blocks rather than disabled buttons — a disabled button invites a click that does nothing."
              />
              <Part
                n={2}
                title="The form, on the right"
                sub="Different fields per event: a course, a deadline, a return term, a cohort to reinstate into, a completion date."
                data="Every event also takes an effective date and a reason."
                careful="It starts empty. No event is pre-selected."
              />
              <Part
                n={3}
                title="What this changes"
                sub="Two halves — what appears on the student's timeline, and which of their cohort's figures move."
                careful="The second half is where a number that reaches a regulator can change. It is the last moment before that happens, so it must state the figures, not just say 'this will update the cohort'."
              />
            </Annotated>
          </Fold>
        </div>
      </div>

      <div>
        <Heading note="Two pairs that look the same and are not.">
          Two distinctions worth getting right
        </Heading>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface px-5 py-4">
            <p className="text-body font-medium text-ink">
              Starting a withdrawal is not leaving
            </p>
            <p className="mt-2 text-sm text-ink-2">
              Between the two events the student is still on the roster, still
              counted, and still in the cohort. It is a state the college
              genuinely has, not a UI step — and a cohort cannot be advanced
              past someone sitting in it.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface px-5 py-4">
            <p className="text-body font-medium text-ink">
              Editing a record is not recording an event
            </p>
            <p className="mt-2 text-sm text-ink-2">
              Fixing a misspelled name is an edit. Withdrawing is an event. One
              corrects what was always true; the other says something happened
              on a date. Only the second belongs on a timeline, and only the
              second can move a cohort&rsquo;s figures.
            </p>
          </div>
        </div>
      </div>

      <div>
        <Heading>Things that will block you</Heading>

        <Missing
          items={[
            "The grades table holds one attempt and overwrites it. A repeat attempt has to sit beside the original, and an appeal that changes a grade must not erase what it replaced — the Course & grade tab is built on showing both.",
            "An Incomplete has no deadline field, so 'Record Incomplete' has nowhere to put the date it asks for.",
            "Student statuses are an enum with no listed values, so there is no agreed list of what the twelve events can set.",
            "A planned reinstatement — someone expected back next term — has nowhere to be stored. The database records what happened, not what is going to happen.",
            "Nothing yet says a student's ORIGINAL cohort separately from their current one. Both have to be kept, permanently, or the completion rate in the Cohorts guide cannot be produced.",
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

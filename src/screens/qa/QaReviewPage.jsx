import { CheckIcon, ChevronRightIcon } from "../../components/icons";
import { Guide, OneLine, Section } from "../dev/explain";

/* ============================================================================
   QA BUGS REVIEW — NOT part of the product

   🆕 2026-09-30, Dinesh. The BA review (Jessica Mobley, 2026-09-29) as one
   page Dinesh can open on the 9 am QA bug review call and walk top to bottom.
   Source: docs/bachnages.md · plan: docs/ba-changes-plan.md.

   Reached from the account menu, under Developer guide. Same `bare` shell
   idea as the guide: it is not a screen of the product.

   Three kinds, one colour each:
     dev      — seen in the dev team's build, not in our prototype
     ours     — valid, our design changes
     decision — Dinesh decides (or Betty confirms) before anything changes
   ========================================================================= */

const KIND = {
  dev: {
    label: "Dev build",
    chip: "border-danger-500/30 bg-danger-50 text-danger-600",
  },
  ours: {
    label: "Our design",
    chip: "border-action-edge bg-action-wash text-action",
  },
  decision: {
    label: "Decision",
    chip: "border-warn-500/30 bg-warn-50 text-warn-600",
  },
};

/* One row per BA point, in the order Jessica sent them. `now` is what the
   screen says today, `to` what she suggested. */
const SCREENS = [
  {
    id: "qa-catalog",
    title: "Course catalog",
    items: [
      { n: 1, kind: "ours", path: "Setup › Course catalog › Sidebar + page title · also Reports › Analytics › Enrollment · Reports › ACEN", point: "Use US English", now: "Course catalogue · programme · Enrolment", to: "Course catalog · program · Enrollment" },
      { n: 2, kind: "ours", path: "Setup › Course catalog › Page header › Description", point: "Rewrite the description", now: "Every course the college teaches. A semester can only require a course that exists here…", to: "All courses offered by the college. Courses must be added here before they can be assigned to a semester." },
      { n: 3, kind: "ours", path: "Setup › Course catalog › Table › Count line above the table", point: "Rewrite the count", now: "8 of 8 academic, 15 in the catalogue", to: "8 academic courses · 15 total courses" },
      { n: 4, kind: "decision", path: "Setup › Course catalog › Page header › New course button", point: "Button name", now: "New course", to: "✅ Decided 30 Sep — Create course (dialog: Create a course / Create course / created)" },
      { n: 5, kind: "ours", path: "Setup › Course catalog › Table › Used in column", point: "Explain the “Used in” chips", now: "ADN 1 · PN 1 · TR 2", to: "Hover shows the full name — e.g. “ADN · Semester 1”" },
      { n: 6, kind: "ours", path: "Setup › Course catalog › Table › Contact hours per week › Weekly · also Setup › Programs › Program page › Semester table · New course form", point: "Last hours column", now: "Weekly", to: "Total → Theory | Lab | Clinical | Total" },
    ],
  },
  {
    id: "qa-cohorts",
    title: "Cohorts",
    items: [
      { n: 7, kind: "dev", point: "Graduation summary is duplicated", now: "1 graduate in May · 2 graduate in December · 1 graduate in May · 1 graduate in December", to: "One line, merged by month" },
      { n: 8, kind: "ours", path: "Cohorts › Cohort list › Page header › Summary line", point: "Grammar of the summary", now: "2 graduate in December · 6 advance in January", to: "2 cohorts graduate in December · 6 advance in January" },
      { n: 9, kind: "dev", point: "Second summary line has no context", now: "Traditional ADN 78/102 · Mobility ADN 43/55 · Aggregate ADN 121/157", to: "Not in our design. If kept: “78 of 102 students” · “Total ADN”" },
      { n: 10, kind: "dev", point: "Graduated cohorts show zero", now: "0 graduated of 0", to: "Verify the data — biggest item" },
      { n: 11, kind: "ours", path: "Cohorts › Cohort list › Graduated tab › Note below the table + Completion column hover", point: "Remove internal wording from the completion note", now: "…excluded, which is the client's own rule.", to: "Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded. (ⓘ icon optional)" },
    ],
  },
  {
    id: "qa-students",
    title: "Students",
    items: [
      { n: 12, kind: "ours", path: "Students › Student list › In exception tab · also Dashboard › Stat card · Cohorts › Cohort view › Header box", point: "“In exception” sounds awkward", now: "In exception", to: "With exceptions — same word across the app" },
      { n: 13, kind: "dev", point: "Programme → Program", now: "PROGRAMME · Programme filter", to: "PROGRAM · Program (our prototype already says Program)" },
      { n: 14, kind: "decision", path: "Students › Student list › Not studying tab", point: "Tab name", now: "Not studying", to: "Not enrolled / Inactive — suggestion: Inactive" },
      { n: 15, kind: "decision", path: "Students › Student view › Record a change › Withdraw › Status", point: "Status name", now: "Withdrew", to: "Withdrawn — Betty to confirm (her Excel says WITHDREW)" },
      { n: 16, kind: "ours", path: "Students › Student list › Page header › Summary line", point: "Header summary repeats the tabs", now: "198 active · 12 in exception · 79 graduated", to: "Remove — the tabs already show the counts" },
    ],
  },
  {
    id: "qa-add-student",
    title: "Add student",
    items: [
      { n: 17, kind: "dev", point: "Programme wording", now: "Filter cohorts by programme · All programmes", to: "Filter cohorts by program · All programs" },
      { n: 18, kind: "ours", path: "Students › Add student › Right panel › Status note", point: "Right panel must match the Students tab", now: "…under the roster's Not studying tab", to: "Same word as #14" },
      { n: 19, kind: "decision", path: "Students › Add student › Name card", point: "Is first name optional?", now: "Given name is optional; surname is required.", to: "✅ Decided 30 Sep — First name required" },
      { n: 20, kind: "ours", path: "Students › Add student › Name card › Field labels", point: "US terms", now: "Given name · Surname", to: "First name · Last name" },
      { n: 21, kind: "ours", path: "Students › Add student › Right panel › Top card", point: "Right panel card", now: "This student will be · New student", to: "Student status · Not yet assigned to a cohort — “This student will remain unassigned until they are added to a cohort.”" },
      { n: 22, kind: "ours", path: "Students › Add student › Student number card › Helper text", point: "Student number helper", now: "Six digits. No two students can share one.", to: "Must be 6 digits and unique to each student." },
      { n: 23, kind: "ours", path: "Students › Add student › Contact card › Description + email hint", point: "Contact section text", now: "Used to reach them after they graduate… · Their own email, not the college one…", to: "Optional. Used for post-graduation communication, including the six-month employment survey. · Enter the student's personal email address rather than their college email." },
      { n: 24, kind: "ours", path: "Students › Add student › Placement card › Description", point: "Placement description", now: "Optional — a student can be created with no cohort at all and placed later.", to: "Cohort assignment is optional. Students can be assigned to a cohort later." },
      { n: 25, kind: "ours", path: "Students › Add student › Placement card › Cohort dropdown", point: "Cohort dropdown option", now: "Not placed yet · admitted, awaiting a cohort", to: "Not yet assigned to a cohort" },
      { n: 26, kind: "ours", path: "Students › Add student › Bottom bar › Message", point: "Bottom message", now: "A surname and a student number are needed.", to: "Last name and student number are required." },
    ],
  },
  {
    id: "qa-programs",
    title: "Setup › Programs",
    items: [
      { n: 27, kind: "dev", point: "“Explain all the 0 on this page”", now: "0 in several columns", to: "Our design shows “—” for zero — check the dev build's data" },
      { n: 28, kind: "ours", path: "Setup › Programs › Page header › Description", point: "Rewrite the description", now: "What the college teaches, and how long each one takes…", to: "Programs offered by the college, including their semester structure, courses, and credit requirements." },
      { n: 29, kind: "ours", path: "Setup › Programs › Table › In progress column", point: "“2 ever” does not read naturally", now: "2 · 2 ever", to: "2 active / 2 total" },
      { n: 30, kind: "dev", point: "PN Traditional looks incomplete", now: "Courses — · Credits — · Students — · 574 semesters", to: "Data issue in the dev build — our PN has courses" },
      { n: 31, kind: "decision", path: "Setup › Programs › Page header › New program button", point: "Button name", now: "New program", to: "✅ Decided 30 Sep — Create program (button + dialog title)" },
      { n: 32, kind: "ours", path: "Setup › Programs › Table › Semesters column (boxes)", point: "Semester boxes need a label", now: "3 | 4 | 3 | 2 | 2 (hover only)", to: "Visible label: Courses per semester" },
    ],
  },
];

/* 🆕 2026-09-30 — status, checked in the running app the same day. Every
   "Our design" point and three decisions (#4, #19, #31) are in; #14 and #15
   wait on Dinesh / Betty. Dev build points belong to the dev team. */
const PENDING = new Set([14, 15]);
const statusOf = (item) =>
  item.kind === "dev" ? "dev" : PENDING.has(item.n) ? "pending" : "done";

const ALL = SCREENS.flatMap((s) => s.items);
const countStatus = (st) => ALL.filter((i) => statusOf(i) === st).length;

function Status({ item }) {
  const st = statusOf(item);
  if (st === "dev") return null;
  return st === "done" ? (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-action bg-action px-2.5 py-0.5 text-micro font-medium text-ink-invert">
      <CheckIcon size={12} />
      Done
    </span>
  ) : (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-line bg-surface-alt px-2.5 py-0.5 text-micro font-medium text-ink-2">
      Pending
    </span>
  );
}
const count = (kind) => ALL.filter((i) => i.kind === kind).length;

function Chip({ kind }) {
  const k = KIND[kind];
  return (
    <span
      className={[
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-micro font-medium",
        k.chip,
      ].join(" ")}
    >
      {k.label}
    </span>
  );
}

function Item({ item }) {
  return (
    <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-3 py-4 first:pt-0 last:pb-0 xl:grid-cols-[2.5rem_minmax(0,1fr)_18rem]">
      <span className="inline-flex h-7 min-w-7 items-center justify-center self-start rounded-full bg-surface-alt px-1.5 font-mono text-data font-medium text-ink-2">
        {item.n}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <p className="text-body font-semibold text-ink">{item.point}</p>
          <Chip kind={item.kind} />
          <Status item={item} />
        </div>
        <dl className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
          <dt className="text-micro uppercase text-ink-muted sm:pt-0.5">Now</dt>
          <dd className="text-sm leading-relaxed text-ink-2">{item.now}</dd>
          <dt className="text-micro uppercase text-ink-muted sm:pt-0.5">Change to</dt>
          <dd className="text-sm leading-relaxed text-ink">{item.to}</dd>
        </dl>
      </div>
      {/* 🆕 2026-09-30 — where the text lives in our app, for the dev team. */}
      {item.path && (
        <div className="col-start-2 self-start rounded-md border border-line-soft bg-surface-sunk px-3 py-2.5 xl:col-start-3 xl:row-start-1">
          <p className="text-micro uppercase text-ink-muted">Path</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">{item.path}</p>
        </div>
      )}
    </li>
  );
}

export default function QaReviewPage() {
  const shown = SCREENS;

  return (
    <div className="flex h-screen flex-col bg-surface-sunk">
      <header className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 border-b border-line bg-surface px-6 py-3.5">
        <a
          href="#/dashboard"
          className={[
            "-ml-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-label",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-alt hover:text-ink",
          ].join(" ")}
        >
          <ChevronRightIcon size={13} className="rotate-180" />
          Back to the app
        </a>
        <h1 className="text-h3 font-semibold text-ink">QA Bugs Review</h1>
        <span className="text-sm text-ink-muted">BA review · Jessica Mobley · 29 Sep 2026</span>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
        <Guide contents={shown.map((s) => [s.id, `${s.title} (${s.items.length})`])}>
          <OneLine
            who={[
              ["Total points", ALL.length],
              [KIND.ours.label, `${count("ours")} — we change`],
              [KIND.dev.label, `${count("dev")} — dev team fixes`],
              [KIND.decision.label, `${count("decision")} — Dinesh / Betty decide`],
              ["✓ Done", `${countStatus("done")} of ${countStatus("done") + countStatus("pending")}`],
              ["Pending", `${countStatus("pending")} — #14, #15`],
            ]}
          >
            Every point from the BA review, screen by screen, in the order it
            was sent — what the screen says now, and what it changes to.
          </OneLine>


          {shown.map((s) => (
            <Section key={s.id} id={s.id} title={s.title} lead={`${s.items.length} points`}>
              <ul className="flex flex-col divide-y divide-line-soft">
                {s.items.map((item) => (
                  <Item key={item.n} item={item} />
                ))}
              </ul>
            </Section>
          ))}
        </Guide>
      </main>
    </div>
  );
}

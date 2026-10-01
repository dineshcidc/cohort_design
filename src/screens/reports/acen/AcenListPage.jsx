import { useState } from "react";
import Menu, {
  MenuItem,
  MenuLabel,
  MenuSeparator,
} from "../../../components/ui/Menu";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  CheckCircleIcon,
  CheckIcon,
  SearchIcon,
} from "../../../components/icons";
import { acenYearRows } from "./acenYears";
/* Demo data, and it announces itself: `acenSeed.js` states what it is and how
   it is removed. Called here because screen 1 is the way into the module, so
   the archive exists before anything can link to it. */
import { seedAcen } from "./acenSeed";
import { acenSheet } from "./acenSheet";
import { peekAcenState, submissionFor } from "./acenStore";
import DownloadPdfButton from "../DownloadPdfButton";
import { downloadAcenPdf } from "../reportPdf";

/* 🆕 Betty, 2026-10-01. A sent year downloads what WENT (the archive's
   frozen rows); an unsent one downloads today's sheet, marked Draft. Read at
   the click, so the file is the state at that moment. */
function downloadYear(row) {
  const state = peekAcenState();
  const submission = submissionFor(state, row.year);
  return row.state === "sent" && submission
    ? downloadAcenPdf({
        year: row.year,
        sections: submission.sheet ?? [],
        submission,
        frozen: true,
      })
    : downloadAcenPdf({ year: row.year, sections: acenSheet(row.year, state) });
}

/* ============================================================================
   ACEN SCREEN 1 — THE YEAR LIST
   ----------------------------------------------------------------------------
   `#/reports/acen`. The first of ACEN's three screens, and the front door to
   all of them. Built as step 1 of the six in
   `docs/05-pages-explanation/Reports/acen.md` §7.1 — one at a time, because
   the five screens built in one go on 2026-09-17 could not be read by anybody
   and were parked.

   ── IT ANSWERS ONE QUESTION ─────────────────────────────────────────────
   An email arrives from ACEN. Betty opens Reports → ACEN and wants to know:

       "This year — where are we?"

   A year, how far along it is, and a way into the work. Nothing else is on
   this page, and in particular NO FIGURE IS ON IT. Completion rates and
   enrolment counts belong on the worksheet, beside the period each one is
   drawn from — a rate printed on a menu is a rate with no window attached to
   it, which is exactly the misreading this whole module exists to stop.

   ── 🔑 WHY A YEAR IS THE ROW, AND NOT A PROGRAM ───────────────────────
   The alternative list is four rows — ADN 2026, PN 2026, ADN 2025, PN 2025 —
   and it is wrong because ACEN asks a college for ONE annual report. "Is 2026
   done?" is the question Betty actually holds, and in a flat program list
   there is no row that can answer it: she would have to find two rows and
   compare them herself.

   So the year is the container, its state is the weaker of its two halves,
   and the two program types are what is inside it.

   ── AND THIS IS ALSO THE ARCHIVE ────────────────────────────────────────
   There is no separate "past submissions" list. A sent year stays on this
   page and opens the frozen sheet instead of the worksheet. The plan had a
   second list until 2026-09-17; it came out for the reason `reportsIndex.js`
   already records about a second Course catalogue link — a second door into
   one room is not convenience, it is the product claiming a relationship it
   does not have.

   ── NO FILTERS, NO SEARCH, NO DOWNLOAD ──────────────────────────────────
   #26's rule, and #43's. Those controls act on a TABLE, and there is no table
   here — one row today, and a handful after a decade of filing. A Download
   button on a menu is a promise of something that was never going to happen.

   🆕 2026-10-01 — Betty asked for one, so each year card now has Download
   PDF in its foot. Filters and search on the open year are still out.
   ========================================================================= */

/* ── THE STATE OF A YEAR, AS ONE CHIP ────────────────────────────────────
   🔴 THE DATE CAME OFF AND WENT BACK ON, AND BOTH MOVES ARE WORTH KEEPING.

   It came off because it was printed three times in a card eight lines tall —
   once here and once on each row — and because a rolled-up date seemed to be
   standing in for two submissions that could go on different days.

   It went back on when step 5 showed that premise was false. ACEN takes ONE
   annual report from a college, typed into one form at one sitting, so there
   is exactly one send date and it belongs to the YEAR. The rows now carry the
   word and the year carries the date, so nothing is said twice and nothing is
   said in the wrong place.

   🔑 The rule that survived both versions: each thing states what it OWNS.

   ⚠️ COLOUR IS NEVER THE ONLY SIGNAL — `index.css`, and it is why each of
   these reads correctly in greyscale and on a printed page. Sent is the only
   one that takes the primary, because `index.css` settles that too:
   confirmation reuses the primary, and this product does not own a green that
   is not a student's status. */
function YearChip({ row }) {
  if (row.state === "sent") {
    return (
      /* 🔴 THE DATE IS BACK, AND THE REASON IS A CORRECTED MODEL. It came off
         on the morning of 2026-09-21 because "the two worksheets can go on
         different days" — they cannot. ACEN takes one submission per year, so
         the send date is a fact about the YEAR and there is exactly one of
         them. See `acenYears.js`. */
      <span className="inline-flex items-center gap-1.5 rounded-full border border-action-edge bg-action-wash px-3 py-1 text-label text-action">
        <CheckCircleIcon size={14} />
        Sent {formatDate(row.sentOn)}
      </span>
    );
  }

  const label = row.state === "progress" ? "In progress" : "Not sent yet";

  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-label",
        row.state === "progress"
          ? "border-line-strong bg-surface-alt text-ink-2"
          : "border-line-strong bg-surface text-ink-muted",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

/* Month first — "October 20, 2025". The correction #7 made on 2026-09-04 and
   the reason it gives is this screen's reason exactly: the college is in
   Alabama and files with ACEN, so a day-first date is the wrong convention on
   the page that records what was filed. */
function formatDate(iso) {
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return "";
  return new Date(parsed).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/* ── ONE PROGRAM TYPE ──────────────────────────────────────────────────
   A whole-row link taking its own padding, the idiom #26's cards use: the
   target is the row, not a word inside it. Middle-click opens a new tab and
   right-click copies the address, which is what somebody comparing ADN
   against PN actually does.

   ── THE SUB-LINE IS NOT DECORATION ──────────────────────────────────────
   🔑 ACEN wants figures "by overall program type only", so five of the
   college's programs collapse into two rows here — and a Director looking
   at a row called "Associate Degree Nursing" has a fair question about what
   went into it. The line names them, read straight out of Setup, so the list
   can never claim a grouping the worksheet will not use.

   ⚠️ It is also the place question 11 to Betty lands. If PN Embedded turns
   out to belong under ADN, it moves here and on the worksheet together. */
/* ── 🔴 A ROW ALWAYS OPENS ITS WORKSHEET, SENT OR NOT ────────────────────
   It used to fork: a sent program went to the archive instead. That made
   both rows of a sent year point at ONE address — the two-doors-to-one-room
   mistake `reportsIndex.js` already records, arrived at from the other
   direction.

   🔑 The two things are different objects, so they get different doors: a row
   is a WORKSHEET, and the year's card header carries the single link to the
   SHEET that was sent. A worksheet stays readable after its year has gone,
   which is what somebody wants when they are about to correct a figure and
   send again. */
function ProgrammeRow({ year, programme }) {
  const href = `#/reports/acen/${year}/${programme.id}`;

  return (
    <li className="border-b border-line-soft last:border-b-0">
      <a
        href={href}
        aria-label={`${programme.code} — ${programme.name}, ${statusLabel(programme)}`}
        className={[
          "group flex items-center gap-4 px-5 py-4",
          "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
        ].join(" ")}
      >
        {/* ACEN's own shorthand, in the same block the Setup table draws a
            semester with — this product has one way of printing a short code
            in a box, and a second one here would read as a different kind of
            thing. */}
        <span
          aria-hidden="true"
          className="inline-flex h-8 min-w-11 shrink-0 items-center justify-center rounded-[6px] bg-action-wash px-2 font-mono text-sm text-action ring-1 ring-action-edge ring-inset"
        >
          {programme.code}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">
            {programme.name}
          </span>
          <span className="mt-0.5 block text-data text-ink-muted">
            {programme.rolls.join(" · ")}
          </span>
        </span>

        <span
          className={[
            "shrink-0 text-sm",
            programme.status === "none" ? "text-ink-faint" : "text-ink-2",
          ].join(" ")}
        >
          {statusLabel(programme)}
        </span>

        <span
          aria-hidden="true"
          className="shrink-0 text-ink-faint transition-[color,transform] duration-quick ease-out-soft group-hover:translate-x-0.5 group-hover:text-action"
        >
          <ChevronRightIcon size={16} />
        </span>
      </a>
    </li>
  );
}

/* Written words, not a colour. "Not started" is the honest one for day one:
   three of the worksheet's figures can already be counted from the college's
   own rows, but nothing ACEN needs from BETTY has been entered yet, and the
   report has not begun until it has. */
/* No date on a row any more — the send date belongs to the year and is on its
   chip. A row says only how far the WORKSHEET has got. */
function statusLabel(programme) {
  if (programme.status === "sent") return "Sent";
  return programme.status === "progress" ? "In progress" : "Not started";
}

/* ── 🆕 SECTION 1: GENERAL INFORMATION — 2026-09-25 ──────────────────────
   The college's facts, asked once a year before the program sections. The
   same row shape as a program type, so the card reads as the form reads:
   Section 1, then ADN, then PN. "S1" in the code box because that is what it
   is on ACEN's form — the one label a reader can match to their screen. */
function GeneralRow({ year, general }) {
  const status =
    general.status === "sent"
      ? "Sent"
      : general.status === "progress"
        ? `${general.done} of ${general.total} checked`
        : "Not started";

  return (
    <li className="border-b border-line-soft">
      <a
        href={`#/reports/acen/${year}/general`}
        aria-label={`Section 1, General information, ${status}`}
        className={[
          "group flex items-center gap-4 px-5 py-4",
          "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="inline-flex h-8 min-w-11 shrink-0 items-center justify-center rounded-[6px] bg-action-wash px-2 font-mono text-sm text-action ring-1 ring-action-edge ring-inset"
        >
          S1
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">
            General information
          </span>
          <span className="mt-0.5 block text-data text-ink-muted">
            The college — once for both program types
          </span>
        </span>

        <span
          className={[
            "shrink-0 text-sm",
            general.status === "none" ? "text-ink-faint" : "text-ink-2",
          ].join(" ")}
        >
          {status}
        </span>

        <span
          aria-hidden="true"
          className="shrink-0 text-ink-faint transition-[color,transform] duration-quick ease-out-soft group-hover:translate-x-0.5 group-hover:text-action"
        >
          <ChevronRightIcon size={16} />
        </span>
      </a>
    </li>
  );
}

function YearCard({ row }) {
  return (
    <article
      aria-label={`${row.year} annual report`}
      className="overflow-hidden rounded-lg border border-line bg-surface"
    >
      {/* ── THE YEAR STRIP ──────────────────────────────────────────────
          Sunk, so the card reads as a year HOLDING two worksheets rather than
          as three rows of equal weight.

          The year is set in mono at the page title's size: it is the thing
          being scanned once there are several cards, and it is scanned as a
          number, so tabular figures keep 2026 and 2031 the same width down the
          left edge. Larger than the title was the first pass and it made the
          card shout over the page it sits on.

          ── AND THE EYEBROW IS NOT A LABEL FOR THE OBVIOUS ───────────────
          🔑 "Open report" marks the year ACEN is asking for NOW, which the
          chip beside it cannot say. The case is real and it arrives the first
          time the college runs late: 2025 unsent and 2026 open puts two cards
          on screen carrying the same "Not sent yet", and only this line says
          which one is this year's work. */}
      <header className="flex items-center gap-4 border-b border-line bg-surface-sunk px-5 py-4">
        <div className="min-w-0">
          <span className="block text-micro font-medium uppercase text-ink-muted">
            {row.isOpen ? "Open report" : "Report year"}
          </span>
          <span className="mt-0.5 block font-mono text-h1 tabular-nums text-ink">
            {row.year}
          </span>
          {/* ── 🆕 WHEN ACEN'S FORM CLOSES — question 15, 2026-09-25 ────────
              "We have two weeks to complete the report." The one date the open
              year's card could not say, and the one Betty is working against.

              🔑 Only on an unsent year with a window in `config/acen.js`. A
              sent year already carries its own date on the chip, and a
              deadline beside "Sent" is a deadline that no longer applies. */}
          {/* 🗑️ 2026-09-30, Dinesh — the "ACEN's form is open October 12 –
              October 23 · due by 11:59 pm ET" line was removed: "no need".
              The window stays in `config/acen.js`. */}
        </div>

        <span className="ml-auto shrink-0">
          <YearChip row={row} />
        </span>
      </header>

      {/* `flush` by hand rather than `Panel` — the panel header is 56px with a
          title inside it, and this header is a year, a label and a chip. A
          `title` prop bent into that shape would be the component pretending
          to fit. */}
      <ul>
        {row.general && <GeneralRow year={row.year} general={row.general} />}
        {row.programmes.map((programme) => (
          <ProgrammeRow
            key={programme.id}
            year={row.year}
            programme={programme}
          />
        ))}
      </ul>

      {/* ── THE SHEET — ONE LINK PER YEAR, AND THE ONLY WAY TO IT ─────────
          🔑 The rows above are the two worksheets; this is the one submission
          they feed. It sits at the FOOT rather than beside the year, because
          it is what happens after the rows are done — and a reader working
          top to bottom meets it in the order the work happens.

          A sent year keeps the link, and the wording changes: the live sheet
          stays reachable because a figure can be corrected and sent again,
          but somebody arriving at a filed year is almost always asking what
          went, not preparing to resend. */}
      <div className="flex flex-wrap items-center gap-3 border-t border-line-soft bg-surface-sunk px-5 py-3">
        <a
          href={
            row.state === "sent"
              ? `#/reports/acen/archive/${row.year}`
              : `#/reports/acen/${row.year}/preview`
          }
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {row.state === "sent"
            ? `See what was sent for ${row.year}`
            : `Sheet to send to ACEN`}
          <span
            aria-hidden="true"
            className="transition-transform duration-quick ease-out-soft group-hover:translate-x-0.5"
          >
            <ChevronRightIcon size={14} />
          </span>
        </a>
        <DownloadPdfButton className="ml-auto" build={() => downloadYear(row)} />
      </div>
    </article>
  );
}

/* ── 🆕 THE ARCHIVE, IN A CARD OF ITS OWN — Dinesh, 2026-09-21 ───────────
   Older years now sit inside one white surface with a heading and two
   controls, rather than running on down the page as more cards of the same
   weight as the open one.

   🔑 IT SEPARATES TWO DIFFERENT ERRANDS. The open year is WORK — Betty is
   here because ACEN emailed her. An older year is a REFERENCE, opened to
   settle "what did we say last time?". Drawn identically, the page asks a
   reader to work out which is which from a chip; drawn as a section with its
   own title, the answer is the layout.

   And it is the shape the archive needs in year six, not year two. This list
   only ever grows — one card a year, forever — and it is the one list in the
   product that can outgrow a screen without anybody noticing.

   ── THE TWO CONTROLS, AND WHAT EACH IS ACTUALLY FOR ─────────────────────
   The year select JUMPS; the search FINDS. They are not the same job even
   though today, with one archived year, either would do.

   ⚠️ #47 and #43 both say a control that narrows five rows costs more
   attention than it saves, and with a single 2025 card that objection is
   live. It is built anyway because this list is the exception those notes
   were not written about: fifteen courses is a ceiling, and an archive has
   none. If it is still one card at review time, the thing to judge is the
   SHAPE — a reviewer cannot judge a control that only appears in year six. */
/* ── THE YEAR FILTER ─────────────────────────────────────────────────────
   #15's `FilterChip`, narrowed to the one case this screen has: a flat list of
   years, no hints, no groups. It is a copy rather than an import because that
   component lives inside the Students module and carries three props this
   screen has no use for — and lifting it into `components/ui` is a change to a
   signed-off screen, which is not a thing to do on the way past.

   ⚠️ If a third screen needs it, that is the moment it moves. Two is a
   coincidence; three is a component. */
function FilterMenu({ label, value, onChange, options }) {
  const active = value !== "";

  return (
    <Menu
      align="left"
      width="w-40"
      label={label}
      trigger={(props) => (
        <button
          type="button"
          {...props}
          className={[
            "inline-flex h-9 items-center gap-1.5 rounded-field border px-3 text-sm",
            "transition-colors duration-quick ease-out-soft",
            active
              ? "border-action bg-surface text-action"
              : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
          ].join(" ")}
        >
          <span className={active ? "text-action" : "text-ink-muted"}>
            {label}
          </span>
          {active && (
            <>
              <span aria-hidden="true" className="-ml-1 text-action">
                :
              </span>
              <span className="font-medium tabular-nums text-action">
                {value}
              </span>
            </>
          )}
          <ChevronDownIcon
            size={14}
            className={active ? "ml-auto text-action" : "ml-auto text-ink-faint"}
          />
        </button>
      )}
    >
      <MenuLabel>{label}</MenuLabel>

      <MenuItem
        icon={!active ? CheckIcon : undefined}
        onClick={() => onChange("")}
      >
        <span className={!active ? "font-medium text-ink" : ""}>Any</span>
      </MenuItem>

      <MenuSeparator />

      {options.map((option) => (
        <MenuItem
          key={option}
          icon={value === option ? CheckIcon : undefined}
          onClick={() => onChange(option)}
        >
          <span
            className={[
              "tabular-nums",
              value === option ? "font-medium text-ink" : "",
            ].join(" ")}
          >
            {option}
          </span>
        </MenuItem>
      ))}
    </Menu>
  );
}

function OlderYears({ rows }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");

  const searching = query.trim().length > 0;

  /* ── WHAT THE SEARCH READS ──────────────────────────────────────────
     The year, both program types, and the date each half was sent — so
     "2025", "practical" and "october" all find the same card. Matching only
     the year would make the box a slower copy of the select beside it.

     Whole cards, never half of one. A year with its PN row hidden because the
     query said "ADN" is a 2025 report that appears to have been filed for one
     program, which is a different and much worse statement than "no match".
     🔑 The card is the unit because the SUBMISSION is the unit. */
  const filtered = rows.filter((row) => {
    if (year && String(row.year) !== year) return false;
    if (!searching) return true;

    const q = query.trim().toLowerCase();
    return [
      String(row.year),
      ...row.programmes.flatMap((p) => [
        p.code,
        p.name,
        p.sentOn ? formatDate(p.sentOn) : "",
      ]),
    ]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  const clear = () => {
    setQuery("");
    setYear("");
  };

  return (
    /* 20px all round — Dinesh's measure, and `Panel`'s side padding, so this
       section lines up with every other card in the product. Written as one
       padded surface rather than as `Panel` because `Panel`'s header is a 56px
       strip built for a title and a right-hand action, and a title with two
       controls UNDER it is not that shape. Bending the component to fit would
       have changed it for the nine screens already using it. */
    <section className="rounded-lg border border-line bg-surface p-5">
      <h2 className="text-h3 text-ink">Older year reports</h2>
      <p className="mt-1 text-sm text-ink-muted">
        What the college has already sent. These are held as they went and
        cannot be edited.
      </p>

      {/* ── THE CONTROL STRIP ────────────────────────────────────────────
          Left, under the heading, and nothing on the right. #47 puts search at
          the right-hand end of a strip because a lens control owns the left;
          there is no lens here, so a control pushed right would be floating
          away from the only thing it acts on. */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="relative w-full min-w-[200px] sm:w-72">
          <span className="sr-only">Search sent reports</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-faint"
          >
            <SearchIcon size={16} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            /* Names what it reads. "Search…" on its own makes a reader guess
               the field, and guessing wrong once teaches them the box is
               broken. */
            placeholder="Year, program or date sent"
            className={[
              "h-9 w-full rounded-field border pl-9 pr-3 text-sm",
              "border-line-soft bg-surface text-ink placeholder:text-ink-faint",
              "transition-colors duration-quick ease-out-soft",
              "hover:border-line",
              "focus:border-action focus:shadow-focus-ring focus:outline-none",
            ].join(" ")}
          />
        </label>

        {/* ── 🔑 A MENU, NOT `Select` — AND THE DIFFERENCE IS 8 PIXELS ────
            The design system draws the line by what a control DOES: 44px for
            something you fill in, 36px for something that acts on content
            already on screen. `Select` is hardwired to 44 through `fieldClass`
            because it was built for #11's form, so pairing it with a 36px
            search box would have put two different heights side by side and
            made one of them look broken.

            `Menu` behind a 36px trigger is what #15 and #9 already use for
            exactly this job, down to "Any" as the first item. Reaching for the
            form control here would have been a third way of writing a filter
            in one product. */}
        <FilterMenu
          label="Year"
          value={year}
          onChange={setYear}
          options={rows.map((row) => String(row.year))}
        />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 flex flex-col gap-shell">
          {filtered.map((row) => (
            <YearCard key={row.year} row={row} />
          ))}
        </div>
      ) : (
        /* ── NOTHING MATCHED ──────────────────────────────────────────────
           It names the query back and offers the way out. An archive that
           answers a search with blank space is indistinguishable from an
           archive that has lost its records — which, on the screen holding
           what was sent to a regulator, is the wrong thing to leave ambiguous
           for even a second. */
        <div className="mt-5 rounded-lg border border-dashed border-line bg-surface-sunk px-5 py-8 text-center">
          <p className="text-sm text-ink-2">
            No sent report matches{" "}
            {searching && <span className="font-medium text-ink">“{query}”</span>}
            {searching && year && " in "}
            {year && <span className="font-medium text-ink">{year}</span>}.
          </p>
          <button
            type="button"
            onClick={clear}
            className="mt-2 rounded-sm text-sm text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Clear the filters
          </button>
        </div>
      )}
    </section>
  );
}

export default function AcenListPage() {
  seedAcen();
  const rows = acenYearRows();

  /* The open year is the errand; everything else is the record of one. They
     are split here rather than inside the sections so that each piece of the
     page is handed exactly the rows it draws. */
  const open = rows.filter((row) => row.isOpen);
  const older = rows.filter((row) => !row.isOpen);

  return (
    <>
      <header>
        <h1 className="text-h1 font-bold text-ink">ACEN Annual Report</h1>
        {/* ── WHAT THIS MENU IS, IN ONE SENTENCE ────────────────────────
            #26's line says where its figures come from, because that is the
            most useful thing that page can say. The most useful thing THIS
            page can say is the shape of the work: it happens once a year, it
            is filled in twice, and it ends up on ACEN's form rather than in a
            file the app produces. Somebody who knows those three things is not
            surprised by any of the screens behind it. */}
        <p className="mt-1.5 text-sm text-ink-muted">
          One report a year: general information about the college once, then
          each program type. The finished answers are entered on ACEN’s own
          form.
        </p>
      </header>

      <section className="flex flex-col gap-shell">
        {open.map((row) => (
          <YearCard key={row.year} row={row} />
        ))}
      </section>

      {/* Absent, not empty, when nothing has been filed. A heading with two
          controls over a blank space is a section announcing that it has
          nothing to show — and on day one having sent nothing is the correct
          state, not a gap. */}
      {older.length > 0 && <OlderYears rows={older} />}

      {/* ── 🗑️ A CLOSING NOTE STOOD HERE UNTIL 2026-09-21 ────────────────
          "Earlier years are not listed — 2026 is the first report the college
          files from this system." It was there because the page had exactly
          one card on it, and the second question this screen answers — "what
          did we say last year?" — had nothing on screen to answer it with. The
          sentence stood in for the missing card.

          🔑 Dinesh cut it and seeded the card instead, which is the better
          half of the same trade: the archive state is now something a reviewer
          can OPEN rather than something the page apologises for. A line
          explaining an absence has to be read on every visit forever, and it
          goes stale the first time the absence ends.

          ⚠️ The Q8 point it was protecting has not gone away, it moved to
          where it belongs. `acenYears.js` holds the demo history in one marked
          constant, so a real installation starts empty by deleting DATA rather
          than by this page explaining itself. */}
    </>
  );
}

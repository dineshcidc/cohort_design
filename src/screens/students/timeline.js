import { COHORT_DETAIL } from "../cohorts/demoData";
import { parseTerm, addTerms, termLabel } from "../cohorts/terms";
import { semesterAt } from "../tracker/trackerData";

/* ============================================================================
   STUDENT TIMELINE — the events, and the cohorts they happened inside

   ⚠️ THIS IS NOT A FLAT LIST OF EVENTS, AND THAT IS THE WHOLE DESIGN.

   The obvious model for a timeline is one array sorted by date. It would work,
   it would be simpler, and it would lose exactly the thing the client came to
   us for. Betty, Client Q15, unprompted:

     "Students who reinstate are typically lost in the count because no one
      really goes back to see where they started and with which cohort they
      belong to for completion rates."

   What gets lost is not WHEN things happened. It is WHICH COHORT the student
   belonged to when they happened. So the structure here is CHAPTERS — one per
   cohort the student has been part of — and the events live inside them. The
   cohort is the spine; the dates are the content.

   That also makes the three roles renderable as what they are:

     ORIGINAL     where they began — Client Q16, this cohort owns their
                  completion rate for ever, even if they graduate elsewhere
     CURRENT      where they are now
     GRADUATING   where they finished

   For most students all three are one cohort and there is one chapter. For a
   reinstated student they differ, and the seam between chapters is the fact
   nobody could see before.

   ── WHAT THIS CANNOT KNOW, AND SAYS SO ──────────────────────────────────
   Client Q8: "start fresh, nothing historical." A student reinstated from a
   cohort that ran before go-live has an original cohort we can NAME but no
   events we can list. That chapter is rendered with the cohort and an honest
   line saying the detail predates the system — not silently dropped, because
   dropping it is what the client's spreadsheets already do.

   ── DATES ARE DERIVED FROM TERMS, AND THE TERM CALENDAR IS THEIRS ───────
   Checked against the client's own data rather than invented:

     Spring  starts Jan 8   ends May 9    (0525 RN graduated "May 9, 2025")
     Summer  starts Jun 3   ends Aug 8    (0825 PN graduated "Aug 8, 2025")
     Fall    starts Aug 27  ends Dec 12   (1226 RN graduates "Dec 12")

   The starts match three census dates on the cohort records — Jan 8 2026,
   Jun 3 2026, Aug 29 2025 — so a date on this screen lands where the college's
   own calendar puts it.
   ========================================================================= */

/* The demo's today. It used to be hard-coded a second time in #14's drawer —
   one copy too many, recorded here rather than fixed mid-#16 because the
   screens around it were signed off. #14 was rebuilt as a page on 2026-09-10
   and imports it from here now, so there is one copy again. */
export const TODAY = "2026-09-07";

const TERM_START = { Spring: [1, 8], Summer: [6, 3], Fall: [8, 27] };
const TERM_END = { Spring: [5, 9], Summer: [8, 8], Fall: [12, 12] };

const iso = (year, [m, d]) =>
  `${year}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export const termStart = (term) => (term ? iso(term.year, TERM_START[term.season]) : null);
export const termEnd = (term) => (term ? iso(term.year, TERM_END[term.season]) : null);

/* A date the client would recognise. Their worksheets use "Sep 5, 2026", so
   that is the shape — and `exitedOn` in the demo data is already written that
   way, which is why this parses both. */
export function prettyDate(value) {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const sortable = (value) => {
  if (!value) return "9999";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? "9999"
    : parsed.toISOString().slice(0, 10);
};

/* One comparator for every event on this tab, derived or just recorded.
   Exported because #18's hand-off has to obey it too — two sort rules is how
   Sep 8 ended up above Jun 3. */
export const byDate = (a, b) =>
  sortable(a.date).localeCompare(sortable(b.date));

/* Every event carries the status key it should be COLOURED by, or none. The
   client's eight colours are the only palette this screen uses, so an event
   with no status is deliberately neutral rather than given a colour of its
   own — "advanced to semester 3" is not one of their states. */
function event(date, kind, title, detail, status = null) {
  return { date, kind, title, detail, status };
}

/* ── THE CURRENT COHORT'S EVENTS ─────────────────────────────────────────
   Derived, never stored. Every one of them is already implied by the roster:
   the intake term says when the cohort started, `entrySemester` says where
   this student came in, and the cohort's own semester says how far it has run.
   Writing them into the data by hand would create a second source that drifts
   from the roster within a day — the exact failure that put one student in
   nine cohorts before #15 caught it. */
/* A withdrawal in process carries its own start date in the note the client
   writes — "Started Sep 4". Dating the event TODAY while the line beneath it
   said "Started Sep 4" put two different dates on one row, which on the app's
   only history screen is exactly the kind of small contradiction that makes a
   reader stop trusting the rest. The year comes from the term, because the
   note never carries one. */
function startedOn(note, term) {
  const match = /^Started ([A-Z][a-z]{2}) (\d{1,2})$/.exec(note ?? "");
  if (!match || !term) return null;
  const month =
    ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
      .indexOf(match[1]) + 1;
  if (month === 0) return null;
  return `${term.year}-${String(month).padStart(2, "0")}-${String(Number(match[2])).padStart(2, "0")}`;
}

function currentCohortEvents(student, cohort) {
  const detail = COHORT_DETAIL[cohort.id];
  const intake = parseTerm(detail?.intakeTerm);
  if (!intake) return [];

  const graduated = student.status === "graduated";
  const gone = ["withdrew", "optedtemp", "optedperm"].includes(student.status);
  const reinstated = student.membership === "reinstated";
  const entryAt = reinstated ? (student.entrySemester ?? 1) : 1;
  const reached = graduated ? cohort.of : cohort.semester;

  const out = [];
  const termOf = (semester) => addTerms(intake, semester - 1);
  /* The college's number for a run position — 2026-09-29. These labels said
     the POSITION, so a Mobility/Transition student read "Advanced to
     semester 2" for what the college calls Semester 4, and "Semester 1" for
     the NUR 209 bridge. Same rule as the cohort pages and the Tracker. */
  const nameAt = (position) => {
    const n = semesterAt(cohort, position);
    return n == null ? "the bridge" : `semester ${n}`;
  };
  const NameAt = (position) => {
    const name = nameAt(position);
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  /* 1 — how they arrived */
  out.push(
    event(
      termStart(termOf(entryAt)),
      reinstated ? "reinstated" : "joined",
      reinstated ? "Reinstated into this cohort" : "Joined the cohort",
      reinstated
        ? `Entered at ${nameAt(entryAt)} · ${termLabel(termOf(entryAt))}`
        : `${NameAt(1)} · ${termLabel(termOf(1))}`,
      reinstated ? "reinstated" : null,
    ),
  );

  /* 2 — one per term boundary they were carried through. A student who joined
     at semester 3 was never advanced out of 1 or 2, so the loop starts at
     their entry rather than at the cohort's. */
  for (let s = entryAt + 1; s <= reached; s += 1) {
    out.push(
      event(
        termStart(termOf(s)),
        "advanced",
        `Advanced to ${nameAt(s)}`,
        termLabel(termOf(s)),
      ),
    );
  }

  /* 3 — where they are now, if that is a state worth an entry. `active` is
     not an event; it is the absence of one. */
  if (!graduated && !gone && student.status !== "active") {
    /* DATED TODAY, NOT AT THE TERM START — and the difference is not pedantry.
       An unresolved Incomplete or a withdrawal in process is not something
       that happened on the first day of term; it is where the student STANDS
       now. Dating it to the term boundary would place it before events that
       came after it and put a fiction on the one screen whose whole value is
       being trustworthy about the past. */
    out.push(
      event(
        startedOn(student.note, termOf(reached)) ?? TODAY,
        student.status,
        null, // filled from the status token by the view
        student.note,
        student.status,
      ),
    );
  }

  /* 4 — the ending, if there is one */
  if (graduated) {
    out.push(
      event(
        cohort.when ?? termEnd(termOf(cohort.of)),
        "graduated",
        "Graduated",
        `Completed ${nameAt(cohort.of)} · ${termLabel(termOf(cohort.of))}`,
        null,
      ),
    );
  } else if (gone) {
    out.push(
      event(
        student.exitedOn ?? termStart(termOf(reached)),
        student.status,
        null,
        student.note,
        student.status,
      ),
    );
  }

  return out.sort((a, b) => sortable(a.date).localeCompare(sortable(b.date)));
}

/* ── THE CHAPTERS ────────────────────────────────────────────────────────
   Oldest first, because a journey is read forwards. #7's activity feed is
   newest-first and that is right for "what changed while I was away"; this
   answers "how did this person get here", which only reads one way. */
export function studentTimeline(student) {
  const chapters = [];
  const cohort = student.cohort;
  const graduated = student.status === "graduated";

  /* The original cohort, when it is not this one. Named even where its events
     are unknown — Client Q16 makes this link permanent, and a chapter that
     says "we cannot see inside this" is worth more than no chapter, which is
     what every spreadsheet the client has does today. */
  if (student.membership === "reinstated" && student.originalCohort) {
    chapters.push({
      key: "original",
      label: student.originalCohort,
      roles: ["original"],
      events: [],
      unknown:
        "Ran before Easy Cohort, so the events inside it were never recorded. The link is kept because this cohort still owns their completion rate.",
    });
  }

  if (cohort) {
    const roles = [];
    if (student.membership !== "reinstated") roles.push("original");
    if (graduated) roles.push("graduating");
    else roles.push("current");

    chapters.push({
      key: cohort.id,
      label: `${cohort.code} ${cohort.program}`,
      sub: [cohort.track, cohort.site, cohort.sitting].filter(Boolean).join(" · "),
      href: `#/cohorts/${cohort.id}`,
      roles,
      events: currentCohortEvents(student, cohort),
    });
  } else {
    /* No cohort at all: admitted and waiting, or left a cohort outside the
       demo set. Both are real records with real, short histories. */
    chapters.push({
      key: "none",
      label: student.status === "unassigned" ? "Not yet placed" : "No current cohort",
      roles: [],
      events: student.note
        ? [event(null, student.status, null, student.note, student.status)]
        : [],
      unknown:
        student.status === "unassigned"
          ? "Admitted and waiting for a cohort. The journey begins when they are placed."
          : "This student left a cohort that is not held in Easy Cohort. Their record is kept in full.",
    });
  }

  return chapters;
}

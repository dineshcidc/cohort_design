import { ALL_COHORTS, rosterFor } from "../cohorts/demoData";
import {
  COURSES,
  CURRICULUM,
  TRANSITION_PREREQ,
  TRANSITION_BRIDGE,
  SEMESTER_NOTE,
  firstSemester,
} from "../students/courses";
import { courseRows, usedIn } from "./courseCatalogue";
import { curriculumKey, exitPointFor } from "./programmes";

/* ============================================================================
   #46 SEMESTER REQUIREMENTS — the draft, the diff, and what it moves
   ----------------------------------------------------------------------------
   The page list writes this screen in eleven words:

     Nursing courses for this semester · Required academic courses for this
     semester · Add / remove / reorder

   Three of those words are the screen and the other eight are a table we
   already drew at #44. What the brief does not say — and what this file
   exists to answer — is the only hard question in the Setup module:

     🔴 A CURRICULUM IS NOT A SETTING. It is the thing four other screens are
        computed FROM, so editing one does not change a page. It changes what
        the product knows.

   Six things move when a semester's courses change, and only two of them are
   on the screen doing the editing:

     #44  this page       semester tables, totals, the exit point band
     #43  programs      course count, credit total, the semester strip
     #47  catalogue       "Used in", and whether a course becomes an ORPHAN
     #8   tracker         🔴 THE GRID'S COLUMNS. Every cohort on this
                             curriculum, every student in it
     ACEN completion      a rate is a fraction of a program; change the
                          program and the denominator moves
     ABN  annual report   course number, title, credit and hours, per
                          semester, filed as taught

   None of that is visible from inside a table of four rows. So this module
   computes it, `ProgramDetailPage` prints it before the Save, and the Director
   gets to decide having SEEN it — the same shape #14's aside took, and for the
   same reason: in this product nearly every write reaches a regulator.

   ── WHY THE DRAFT IS THE WHOLE CURRICULUM, NOT ONE SEMESTER ─────────────
   🔑 The decision that made the rest of the screen simple.

   The obvious build is an Edit button per semester block. It is wrong, and
   the case that breaks it is the commonest real edit there is: MOVING a
   course from one semester to the next. Per-semester editing makes that two
   saves, and between them the course sits in no semester at all — an orphan
   at #47, a missing column at #8, and a curriculum that briefly does not add
   up. A curriculum has to be saved whole or not at all.

   So edit mode covers the program, every semester is editable at once, and
   there is ONE Save. A move becomes remove-then-add inside a single draft,
   which never leaves the draft in a state the product would have to explain.

   And the accordion means that costs nothing: you still open only the
   semester you are working on. The summary of each closed block carries its
   own pending changes, so nothing you did can hide behind a collapsed row.

   ── AND IT DOES NOT WRITE TO `CURRICULUM` ───────────────────────────────
   Held in React state on the page, applied to a local copy, and gone on
   reload — the precedent `CohortFormPage` set and `CourseFormDialog` restated:
   "no persistence layer yet — the flow, the derivation and the validation are
   the deliverable at this stage."

   ⚠️ What is NOT deferred is the honesty. Every figure on the page recomputes
   from the draft, including the exit point, because those derivations are the
   thing being designed. What the page must not do is imply that #8's grid
   moved when it did not — so the impact says "will change", in words, and
   names the screens it would reach.
   ========================================================================= */

/* A curriculum key is not a program. `Transition` feeds two rows on #43 —
   ADN Mobility and Transition — which is the duplicate finding that screen
   exists to show, so naming it after either one here would take a side in a
   question the Director has not answered yet. */
const CURRICULUM_LABEL = {
  RN: "ADN",
  PN: "PN",
  /* One track since Betty's design review Q1 — "Mobility/Transition". */
  Transition: "ADN Mobility/Transition",
};

export const curriculumLabel = (key) => CURRICULUM_LABEL[key] ?? key;

/* ── THE DRAFT ───────────────────────────────────────────────────────────
   An array of arrays of codes — `CURRICULUM[key]`, copied. Nothing richer,
   because a draft that carried resolved courses would be a second place a
   course's credits are written down, and `COURSES` is the first. */

export function draftFrom(row, curriculum = CURRICULUM) {
  return (curriculum[row.curriculumKey] ?? []).map((codes) => [...codes]);
}

/* The draft put back among the other curricula, which is what every
   derivation actually needs. `exitPointFor` compares programs against EACH
   OTHER, so a draft on its own cannot answer "is ADN still three semesters of
   PN" — it has to be asked in the company of the PN it is compared to. */
export function curriculumWith(row, draft, base = CURRICULUM) {
  return { ...base, [row.curriculumKey]: draft };
}

const replace = (draft, index, codes) =>
  draft.map((c, i) => (i === index ? codes : c));

export function addCourse(draft, index, code) {
  if ((draft[index] ?? []).includes(code)) return draft;
  return replace(draft, index, [...draft[index], code]);
}

export function removeCourse(draft, index, code) {
  return replace(
    draft,
    index,
    draft[index].filter((c) => c !== code),
  );
}

/* Order is not decoration. `CURRICULUM[key]` flattened IS the column order of
   #8's grid, so moving a course up inside semester two moves a column on a
   screen the Director is not looking at. Hence buttons rather than drag: the
   action is small, exact and reversible, and a drag target in a table row
   that a keyboard cannot reach would put a grid column out of reach too. */
export function moveCourse(draft, index, code, delta) {
  const codes = [...draft[index]];
  const at = codes.indexOf(code);
  const to = at + delta;
  if (at < 0 || to < 0 || to >= codes.length) return draft;
  [codes[at], codes[to]] = [codes[to], codes[at]];
  return replace(draft, index, codes);
}

/* ── THE DIFF ────────────────────────────────────────────────────────────
   Per semester, because that is the unit a person edited in and the unit the
   impact is read in. A course that left semester 3 and arrived in semester 4
   shows as both — one removal and one addition — rather than as a "move",
   and that is deliberate: semester 3's total went down by three credits and
   semester 4's went up by three, and those are two facts about two semesters
   that two different cohorts are sitting in right now. */
export function diffSemesters(row, draft, base = CURRICULUM) {
  const was = base[row.curriculumKey] ?? [];
  /* The number a reader sees, not the array index — Transition starts at four
     since Betty's 2026-09-15 answer. Every message built from this diff names
     a semester, and naming the wrong one is worse than naming none. */
  const first = firstSemester(row.curriculumKey);

  return draft.map((codes, i) => {
    const before = was[i] ?? [];
    const added = codes.filter((c) => !before.includes(c));
    const removed = before.filter((c) => !codes.includes(c));

    /* Reorder only counts when the SET is unchanged. Otherwise every add
       would also report a reorder, since appending a course changes the
       sequence trivially and says nothing a reader needs. */
    const settled = added.length === 0 && removed.length === 0;
    const reordered = settled && codes.some((c, j) => before[j] !== c);

    return { semester: first + i, added, removed, reordered, codes, before };
  });
}

export const changeCount = (diff) =>
  diff.reduce(
    (a, s) => a + s.added.length + s.removed.length + (s.reordered ? 1 : 0),
    0,
  );

export const touched = (diff) =>
  diff.filter((s) => s.added.length || s.removed.length || s.reordered);

/* ── THE PICKER'S ROWS ───────────────────────────────────────────────────
   The whole catalogue, every time, with a reason attached to the ones that
   cannot be chosen — never a filtered list.

   🔑 A course missing from a list looks like a catalogue that lost it. A
   course present and greyed, reading "already in semester 2", answers the
   question the person actually had, which is where BIO 201 went. #47's empty
   state made the same call when a search found nothing on the current lens.

   ── THE RULE BEING ENFORCED IS THEIRS, NOT OURS ─────────────────────────
   No course appears twice within one program. That is not a policy we
   invented: it is true of all five curricula in their own document, and of
   the six Transition prerequisites against the three Transition semesters.
   A curriculum that listed BIO 201 in two semesters would give #8 two columns
   with one grade between them, and ABN a credit total that double-counts. */
export function pickable(row, draft, index, base = CURRICULUM) {
  const after = curriculumWith(row, draft, base);
  const here = new Set(draft[index] ?? []);

  /* 🔴 `firstSemester`, not `i + 1` — fixed 2026-09-16 alongside `usedIn()`.
     The picker's reason line is a SENTENCE A READER CHECKS AGAINST THE PAGE
     BEHIND IT: "Already in semester 4" has to name the semester whose header
     says Semester 4. On Transition it said "semester 1", naming a semester
     that program does not have. */
  const first = firstSemester(row.curriculumKey);

  const elsewhere = new Map();
  draft.forEach((codes, i) => {
    if (i !== index) codes.forEach((code) => elsewhere.set(code, first + i));
  });

  /* Everything this program already requires OUTSIDE its numbered
     semesters. Both blocks, since 2026-09-15 — without the bridge, #46 would
     happily let somebody add NUR 209 to Transition semester 4 and the grid
     would draw the same course twice, once as a bridge column and once as a
     numbered one. */
  const outside =
    row.curriculumKey === "Transition"
      ? new Set([...TRANSITION_PREREQ, ...TRANSITION_BRIDGE])
      : new Set();

  return courseRows().map((r) => ({
    ...r,
    usedIn: usedIn(r.code, after),
    blocked: here.has(r.code)
      ? "Already in this semester"
      : elsewhere.has(r.code)
        ? `Already in semester ${elsewhere.get(r.code)}`
        : outside.has(r.code)
          ? TRANSITION_BRIDGE.includes(r.code)
            ? "Already the bridge course for this program"
            : "Already a prerequisite for this program"
          : null,
  }));
}

/* ── WHAT IT MOVES ───────────────────────────────────────────────────────
   Everything below is computed twice — once against the live curriculum and
   once against the draft — and only the DIFFERENCES are returned. A panel
   listing everything a curriculum touches is a panel nobody reads by the
   third edit; a panel listing what changed is one that is empty until it
   matters. */

function cohortsOn(key) {
  return ALL_COHORTS.filter(
    (c) => curriculumKey(c.program, c.track ?? null) === key,
  );
}

export function impactOf(row, draft, base = CURRICULUM) {
  const diff = touched(diffSemesters(row, draft, base));
  const after = curriculumWith(row, draft, base);

  /* 🔴 EVERY curriculum, not this one. The finding that justifies this whole
     panel: `exitPointFor` asks whether a program's first N semesters are
     the WHOLE of some other program, so adding one course to PN semester 3
     deletes the exit point from ADN's page — a program the editor never
     opened, on a screen they are not looking at.

     Nothing else in the product would have said so. #44 would simply stop
     drawing the band, and the next person to look would find an ADN with no
     LPN exit and no record of when it lost one. */
  const exits = [];
  for (const key of Object.keys(base)) {
    const was = exitPointFor(key, base);
    const now = exitPointFor(key, after);
    if (
      was?.afterSemester === now?.afterSemester &&
      was?.programme === now?.programme
    ) {
      continue;
    }

    exits.push({
      key,
      label: curriculumLabel(key),
      mine: key === row.curriculumKey,
      was,
      now,
      /* Their document's licensure line is attached to a semester NUMBER, not
         to the exit point, so it stays on screen after the exit point that
         made it true has gone. Worth saying out loud: "eligible to apply to
         sit for the NCLEX-PN and leave as an LPN", printed under a semester
         that is no longer a whole PN program, is the kind of sentence a
         student plans a year around. */
      strandedNote:
        was && !now
          ? ((SEMESTER_NOTE[key] ?? {})[was.afterSemester] ?? null)
          : null,
    });
  }

  /* An orphan is a course in the catalogue that no program teaches. #47
     already shows them — this is the moment one is CREATED, which is the only
     moment anybody can still choose not to. */
  const orphans = diff
    .flatMap((s) => s.removed)
    .filter((code) => usedIn(code, after).length === 0);

  const emptySemesters = draft
    .map((codes, i) =>
      codes.length === 0 ? firstSemester(row.curriculumKey) + i : null,
    )
    .filter(Boolean);

  const cohorts = cohortsOn(row.curriculumKey);
  const inFlight = cohorts.filter((c) => c.status === "flight");
  const graduated = cohorts.filter((c) => c.status !== "flight");

  const creditsOf = (curr) =>
    (curr[row.curriculumKey] ?? [])
      .flat()
      .reduce((a, code) => a + (COURSES[code]?.credits ?? 0), 0);

  const columnsBefore = (base[row.curriculumKey] ?? []).flat();
  const columnsAfter = draft.flat();

  return {
    diff,
    changes: changeCount(diff),

    credits: { before: creditsOf(base), after: creditsOf(after) },
    columns: {
      before: columnsBefore.length,
      after: columnsAfter.length,
      /* A reorder alone still moves the grid, so the test is the sequence
         rather than the count. */
      changed: columnsBefore.join() !== columnsAfter.join(),
    },

    inFlight: inFlight.length,
    students: inFlight.reduce((a, c) => a + rosterFor(c).length, 0),
    /* Not a warning — a reassurance, and the one the Version history tab
       already promised in its empty state: a cohort that graduated under the
       old curriculum stays measured against the old curriculum, or its
       completion rate is answered against a program it never took. */
    graduated: graduated.length,

    exits,
    orphans,
    emptySemesters,
  };
}

/* ── A SAVED VERSION ─────────────────────────────────────────────────────
   What the Version history tab has been describing since 2026-09-11 without
   ever having one. It keeps the curriculum ITSELF rather than only the diff,
   because the tab's promise is that a graduated cohort can still be measured
   against the program it took — and a list of changes is not a program. */
export function versionFrom(row, draft, base, previous) {
  const diff = touched(diffSemesters(row, draft, base));
  return {
    n: previous.length + 1,
    at: new Date(),
    changes: changeCount(diff),
    diff,
    curriculum: draft.map((codes) => [...codes]),
  };
}

/* ============================================================================
   THE VERSION HISTORY THE TAB OPENS ON
   ----------------------------------------------------------------------------
   🆕 2026-09-15. Dinesh: "Version history tab why empty? if this is just a
   prototype, dummy UI add panalam thaane — dummy add panna thaan developer-ku
   tab purpose puriyum."

   He is right, and the tab was wrong in two different ways at once.

   ── FIRST: THERE WAS NEVER NOTHING TO SHOW ──────────────────────────────
   The tab rendered an empty state reading "One version, since go-live" — and
   "one version" is not zero. A program that has never been edited HAS a
   curriculum, and that curriculum is version 1. Drawing a placeholder in
   front of a real row was the actual mistake; the honest screen shows the
   one version it has and says nothing has replaced it yet.

   So `versionsFor()` never returns an empty list. Every program opens on at
   least its own version 1, and the intro line carries what the empty state
   used to say about graduated cohorts.

   ── SECOND: A PROTOTYPE HAS TO SHOW THE FULL STATE ──────────────────────
   One row still does not teach a developer what a history LOOKS like once it
   fills — how a change is written down, how the replaced versions stack, what
   "current" looks like against them. That is the whole argument for designing
   the populated state rather than the empty one, and it is Dinesh's point.

   ⚠️ SEEDED ON ONE PROGRAM ONLY, ON PURPOSE. ADN Traditional carries two
   prior versions; the other four carry none. So the product shows BOTH states
   at once — open ADN and the shape is obvious, open PN and the honest
   never-edited state is there too. Seeding all five would have hidden the
   state four fifths of the college is actually in.

   ⚠️ AND IT IS DEMO DATA, like every roster and every grade in this build.
   Client Q8 is "start fresh, nothing historical", so at real go-live every
   program here begins at version 1 with no history behind it. These two
   entries illustrate the screen; they are not the college's past.

   ✅ THE CLIENT SEES THEM — Dinesh, 2026-09-15, asked and answered: "client
   also see that, version history tab oda purpose UI la irundha thaan
   puriyum." So the seed stays in the build that goes to Betty. She is being
   shown what the tab DOES, in the only way a tab can show it; an empty
   history would have to be explained in a sentence instead, and a sentence
   about a screen is the thing this product keeps removing.

   The dates are ours. If she asks, the answer is the one written above: the
   history starts empty at go-live.
   ========================================================================= */

/* Two edits ending exactly where the shipped curriculum stands, so the newest
   entry below is not a story about the data — it IS the data.

   Chosen in semesters four and five deliberately: ADN's first three semesters
   ARE the whole PN program, so a seeded edit up there would have to be
   mirrored in PN or the history would describe a college where the embedded
   cohort quietly stopped matching. Both of these are believable on their own
   terms — the humanities elective arriving as a requirement, and microbiology
   moving a semester earlier to sit beside NUR 211. */
const SEED = {
  RN: {
    /* The versions this program has already been through, oldest first. The
       CURRENT one is not listed — it is whatever `CURRICULUM` ships today, so
       the newest row on the tab can never drift from the rest of the page. */
    prior: [
      {
        at: "2025-03-11",
        curriculum: [
          ["NUR 112", "MTH 100", "BIO 201"],
          ["NUR 113", "ENG 101", "PSY 210", "BIO 202"],
          ["NUR 114", "NUR 115", "SPH 106"],
          ["NUR 211"],
          ["NUR 221", "BIO 220"],
        ],
      },
      {
        at: "2026-01-06",
        curriculum: [
          ["NUR 112", "MTH 100", "BIO 201"],
          ["NUR 113", "ENG 101", "PSY 210", "BIO 202"],
          ["NUR 114", "NUR 115", "SPH 106"],
          ["NUR 211"],
          ["NUR 221", "BIO 220", "HUM ELE"],
        ],
      },
    ],
    /* When the shipped curriculum replaced the one above it. */
    currentAt: "2026-06-24",
  },
};

export function versionsFor(row, store = {}) {
  /* Once this session has saved, the saved chain IS the history — it already
     contains the seeded entries it was built from, so rebuilding them here
     would put the pre-edit curriculum back at the top of the list.

     ⚠️ Read by `curriculumKey`, not by program id, which is the whole point
     of how `curriculumStore` is keyed: open PN Embedded after editing PN
     Stand-Alone and the same history is there, because it is the same
     curriculum. */
  const saved = store?.[row.curriculumKey]?.versions;
  if (saved) return saved;

  const seed = SEED[row.curriculumKey] ?? null;
  const live = CURRICULUM[row.curriculumKey] ?? [];

  /* Oldest first, the shipped curriculum last — it is always the current one,
     whatever came before it. An unseeded program is a chain of ONE, which
     is the never-edited state drawn as the single real row it is rather than
     as a placeholder standing in front of it. */
  const chain = [
    ...(seed?.prior ?? []),
    { at: seed?.currentAt ?? null, curriculum: live },
  ];

  return chain.map((entry, i) => {
    /* Version 1 is the origin. It replaced nothing, so it has no diff, and a
       "0 changes" against it would be a number pretending to be a fact. */
    const diff =
      i === 0
        ? []
        : touched(
            diffSemesters(row, entry.curriculum, {
              [row.curriculumKey]: chain[i - 1].curriculum,
            }),
          );

    return {
      n: i + 1,
      /* `null` on version 1 where it has not been seeded: there is no date to
         give, because the product has not gone live. The tab prints "at
         go-live" rather than inventing one. */
      at: entry.at ? new Date(`${entry.at}T00:00:00`) : null,
      changes: changeCount(diff),
      diff,
      curriculum: entry.curriculum.map((codes) => [...codes]),
    };
  });
}

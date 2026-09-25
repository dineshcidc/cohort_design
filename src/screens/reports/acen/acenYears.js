import { programmeRows, programmeName } from "../../setup/programmes";
import { peekAcenState, submissionFor } from "./acenStore";
import { generalStatus } from "./acenGeneral";

/* ============================================================================
   ACEN — WHICH YEARS EXIST, AND WHICH TWO COLUMNS EACH ONE HAS
   ----------------------------------------------------------------------------
   Everything screen 1 needs, and nothing screen 2 will need. A year, its two
   programme types, and how far along each one is. No figure is counted in this
   file.

   ── 🔑 A REPORT YEAR IS NOT CREATED BY A CALENDAR ───────────────────────
   The obvious build is `new Date().getFullYear()`. It is wrong twice over.

   A report year exists because ACEN ASKED for it — an email arrives, and the
   college fills the form in. An app that invented a 2027 worksheet at midnight
   on 1 January would be asserting a deadline ACEN has not set, on the one
   screen in the product whose whole job is to be defensible. And in a
   prototype the clock is worse still: the demo would drift out of the story it
   was reviewed against, so a screenshot taken today and one taken in April
   would disagree with each other for no reason anybody could see.

   So the open year is ONE CONSTANT, written down, changed when the year turns.

   ── 🔑 A FRESH INSTALL HAS ONE ROW. THE DEMO HAS TWO ────────────────────
   Client Q8 — "start fresh, nothing historical" — is about an INSTALL. On the
   college's first day there is no 2025 card and no sample submission: the list
   is the open year, and every later year appears because THIS SYSTEM filed it.

   A PROTOTYPE is a different thing, and this file spent a day confusing the
   two. Dinesh, 2026-09-21: "add one last year card for history 2025 — just we
   show UI for now." He is right, and the reason is the reason `demoData.js`
   exists at all. Every cohort and every student in this product is invented,
   because a screen state nobody can open is a screen state nobody can review
   — and the archive is half of what screen 1 is FOR. Betty's own question in
   `acen.md` §6 is "2025-la enna sonnom?", and with one card on the page there
   is nothing on screen that answers it.

   ⚠️ SO THE LINE IS NOT "no seed", IT IS "the seed lives somewhere a developer
   will find and empty". That is `DEMO_HISTORY` in `acenStore.js` — one
   constant, marked, with no other caller. Set it to `[]` and the product is a
   fresh install.
   ========================================================================= */

export const CURRENT_REPORT_YEAR = 2026;

/* ── THE TWO PROGRAMME TYPES ACEN COUNTS IN ──────────────────────────────
   🟢 From ACEN's own material: data is reported "by overall program type
   only". Not per cohort, not per track — one set of figures for ADN and one
   for PN, which is why a year holds exactly two worksheets.

   `code` and `name` are ACEN's vocabulary. `id` is the URL segment, so the
   address a Director copies out of the bar reads `/2026/adn` rather than
   carrying an index nobody can check.

   ── 🔴 `exam` — AND IT IS HERE BECAUSE THE PAGE HAD IT WRONG ────────────
   Both the worksheet card and the sheet row read "NCLEX-RN first-time pass
   rate", hard-coded, for every programme type. So the PN worksheet asked Betty
   for a rate on an exam her PN students never sit: an ADN graduate sits the
   NCLEX-RN, a PN graduate sits the NCLEX-PN, and they are two different papers
   with two different pass rates published separately by the Board.

   🟢 Betty's answer to question 4 is what surfaced it — "80% or greater for
   both RN and PN". One target, two exams. The target was the thing we asked
   about; the two exams were sitting underneath the answer.

   ⚠️ The exam name belongs to the PROGRAMME TYPE and nowhere else. Written on
   the card it is a label; written here it is the fact that a type is defined
   by the licence it leads to — and the two screens that print it, plus the
   archive that freezes it, all read the one string. */
const TYPES = [
  {
    id: "adn",
    code: "ADN",
    name: "Associate Degree Nursing",
    exam: "NCLEX-RN",
  },
  { id: "pn", code: "PN", name: "Practical Nursing", exam: "NCLEX-PN" },
];

/* ── WHICH OF THE COLLEGE'S PROGRAMMES ROLL UP INTO EACH ─────────────────
   Read from `programmes.js` rather than listed here, and the reason is one
   this codebase keeps running into: a second list of the same five things is a
   list that will disagree with the first one. Setup owns what the college
   teaches; this file only says which ACEN column each one lands in.

   🔑 `row.family` is already that mapping — `RN → ADN`, `Transition → ADN`,
   `PN → PN` — and it was written for #43's table, where the client's own
   shorthand had to sit beside the programme code the data carries. It is the
   same question ACEN is asking, so it is the same answer.

   ⚠️ PN EMBEDDED IS AN ASSUMPTION, NOT A FACT. It is taught inside the ADN
   programme and exits with a PN licence, and question 11 to Betty asks which
   column those students belong in. It sits under PN here because that is what
   they LEAVE with. If the answer comes back the other way this grouping is the
   one place that changes — and because screen 2 will count through this same
   function, the worksheet moves with the list rather than a step behind it. */
export function acenProgrammeTypes() {
  const rolls = new Map();
  for (const row of programmeRows()) {
    const list = rolls.get(row.family) ?? [];
    list.push(programmeName(row));
    rolls.set(row.family, list);
  }

  /* Filtered, not padded. A college with no PN programme gets no PN column —
     an empty worksheet ACEN never asked for is a worksheet somebody will try
     to fill in. */
  return TYPES.filter((t) => rolls.has(t.code)).map((t) => ({
    ...t,
    rolls: rolls.get(t.code),
  }));
}

/* ── WHAT HAS BEEN FILLED IN SO FAR ──────────────────────────────────────
   Asked of `acenStore.js`, which owns the records and the one storage key
   they live under.

   🔴 THIS FILE READ THAT KEY ITSELF UNTIL 2026-09-21, and the demo history
   was declared here too. It worked, and it was two readers of one store — the
   shape this codebase has warned about repeatedly and the one that drifts:
   step B started writing, and a writer plus an independent reader is how a
   list ends up disagreeing with the page it links to.

   🔑 `peekAcenState` rather than the hook. This function is called from a
   render but is not itself a component, and a store read that pretends to be a
   hook is how a rule-of-hooks violation gets introduced by somebody reusing
   it. The list page subscribes properly through `useAcenState`. */

/* ── 🔴 SENDING IS A YEAR-LEVEL FACT — CORRECTED 2026-09-21 ──────────────
   A worksheet used to carry its own `sentOn`, so a year could be half-sent.
   It cannot: ACEN takes ONE annual report from a college with a section per
   programme type, typed into one form at one sitting. The submission belongs
   to the year, and a worksheet only ever knows whether somebody has started
   it.

   ⚠️ This reverses a smaller decision made the same morning — the year chip
   lost its date because "the two worksheets can go on different days". They
   cannot, and the date is back where it was always a fact about.

     none      nothing typed. Three figures can already be counted from the
               college's rows, but nothing ACEN needs from BETTY has been
               entered, so the report has not been started.
     progress  typed into, year not sent.
     sent      the YEAR went. What was sent is frozen; the worksheet behind it
               stays readable.

   ⚠️ NOT the student-status tokens, and not `step-done`/`step-now` either.
   `index.css` says both out loud: colour is never the only signal, and the
   timeline's two states must not appear in a dense list where the written
   labels are gone. These are a word first and a chip second. */
function statusOf(record, sent) {
  if (sent) return "sent";
  return record ? "progress" : "none";
}

export function acenYearRows() {
  const state = peekAcenState();

  /* The open year, plus any year this system has a worksheet or a submission
     for. Newest first: the year she was emailed about is the year she came
     here for. */
  const years = [
    ...new Set([
      CURRENT_REPORT_YEAR,
      ...state.worksheets.map((r) => r.year),
      ...state.submissions.map((s) => s.year),
      ...(state.general ?? []).map((r) => r.year),
    ]),
  ].sort((a, b) => b - a);

  const types = acenProgrammeTypes();

  return years.map((year) => {
    const submission = submissionFor(state, year);

    const programmes = types.map((type) => {
      const record = state.worksheets.find(
        (r) => r.year === year && r.programme === type.id,
      );
      return { ...type, status: statusOf(record, submission) };
    });

    /* ── THE YEAR'S STATE IS THE SUBMISSION, THEN THE WORKSHEETS ────────
       Sent is read off the submission, not inferred from the two rows below —
       that is the whole correction. Otherwise it is whether anybody has
       started: a year with one worksheet touched is in progress, because the
       work HAS begun even though half of it has not. */
    /* ⚠️ `yearState`, not `state` — the outer `state` is the store, and naming
       this one the same shadowed it for the whole callback. The read above it
       then hit the temporal dead zone and the list page crashed on open. */
    /* 🆕 Section 1 — the college's own facts, once a year (2026-09-25). */
    const general = generalStatus(state, year, Boolean(submission));

    const yearState = submission
      ? "sent"
      : general.status !== "none" || programmes.some((p) => p.status !== "none")
        ? "progress"
        : "none";

    return {
      year,
      state: yearState,
      /* Back on the year, where it was always a fact about. */
      sentOn: submission?.sentOn ?? null,
      programmes,
      general,
      isOpen: year === CURRENT_REPORT_YEAR,
    };
  });
}

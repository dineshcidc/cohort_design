import { acenProgrammeTypes } from "./acenYears";
import { acenFigures, acenPeriods } from "./acenFigures";
import { worksheetFor } from "./acenStore";
import { generalSheetSection } from "./acenGeneral";

/* ============================================================================
   THE SHEET — every figure ACEN asks for, in ACEN's order
   ----------------------------------------------------------------------------
   Screen 2 is arranged for BETTY: four cards, each holding an outcome and the
   target it is judged against, so she can check her way down. This file is
   arranged for ACEN: one flat run per programme type, in the order their form
   asks, because what happens next is a person reading a line here and typing
   it into a box there.

   🔑 TWO ORDERS FOR ONE SET OF FIGURES IS NOT A DUPLICATION — IT IS THE
   REASON SCREEN 3 EXISTS. A worksheet you can check and a sheet you can copy
   are different objects, and trying to be both is how a screen ends up doing
   neither. The figures themselves come from one place either way.

   ── 🔴 NO PER CENT SIGNS, AND THAT IS NOT A STYLE CHOICE ────────────────
   🟢 ACEN's own instructions, verbatim: "Do NOT try and ENTER the % symbol",
   and "It would be incorrect to INPUT 90 into the FIELD". So every value on
   this sheet is the bare characters that belong in their box — `71.43`, not
   `71.43%` — and what Betty copies is what they want.

   ⚠️ Screen 2 prints the sign, and should: there she is READING a rate, and
   a bare 71.43 beside a bare 70 is two numbers with no unit. Here she is
   TRANSCRIBING one. The same figure, formatted for what is about to happen
   to it.

   ── AND THE SHEET IS PER YEAR, NOT PER PROGRAMME ────────────────────────
   One submission covers the college, with a section per programme type — so
   both sections are on one page, because one page is what sits beside the
   portal window.
   ========================================================================= */

/* 🟢 ACEN asks for two decimals, and their worked example prints 71.43. A
   whole number stays whole: "40", not "40.00", because an enrolment count is
   not a rate and padding it invites somebody to type the decimals into a box
   that wants a headcount. */
const rate = (value) =>
  value == null ? null : Number(value).toFixed(2);

const count = (value) => (value == null ? null : String(value));

/* The verdict as ACEN wants it answered: a word, not a tick. A glyph is not
   something you can type into their form. */
const met = (actual, target) =>
  actual == null || target == null ? null : actual >= target ? "Yes" : "No";

/* 🆕 SECTION 1 FIRST — 2026-09-25. ACEN's form opens with General
   Information, so the sheet does too: one section for the college, then one
   per programme type. `acenGeneral.js` builds it in the same shape. */
export function acenSheet(year, state) {
  return [generalSheetSection(state, year), ...programmeSections(year, state)];
}

function programmeSections(year, state) {
  const periods = acenPeriods(year);

  return acenProgrammeTypes().map((type) => {
    const figures = acenFigures(year, type.code);
    const sheet = worksheetFor(state, year, type.id);

    const completionRate =
      figures.completion.rate == null ? null : figures.completion.rate;

    const placementRate =
      sheet.surveyEmployed != null &&
      sheet.surveyReplies != null &&
      sheet.surveyReplies > 0
        ? (sheet.surveyEmployed / sheet.surveyReplies) * 100
        : null;

    /* ── ONE FLAT RUN, IN THEIR ORDER ───────────────────────────────────
       `period` rides along on every row for the same reason it does on
       screen 2: three of these are drawn from three different windows, and a
       sheet that lists them one under another without saying so is the single
       easiest way for the wrong figure to end up in the right box. */
    const rows = [
      {
        key: "enrolment",
        label: "Students currently enrolled",
        period: periods.enrolment,
        fill: "counted",
        value: count(figures.enrolment.count),
      },
      {
        key: "completion",
        label: "Program completion rate",
        period: periods.completion,
        fill: "counted",
        blankNote:
          completionRate == null
            ? "No cohort of this programme type finished inside this window."
            : null,
        value: rate(completionRate),
      },
      {
        key: "completion-ela",
        label: "Expected level of achievement",
        gapLabel: "Expected level — program completion",
        indent: true,
        fill: "faculty",
        value: rate(sheet.ela.completion),
      },
      {
        key: "completion-met",
        label: "Expected level met",
        indent: true,
        value: met(completionRate, sheet.ela.completion),
        /* The explanation rides with the verdict it explains. ACEN asks for
           it in the same breath, and a sheet that carries the "No" without
           the reason is a sheet that has to be filled in twice. */
        note:
          met(completionRate, sheet.ela.completion) === "No"
            ? sheet.shortfall.completion
            : null,
      },

      {
        key: "licensure",
        /* 🔴 THE EXAM IS THE TYPE'S, NOT THE SHEET'S — 2026-09-22. This row
           said "NCLEX-RN" for both sections, so the PN half of a sheet Betty
           copies into ACEN's form named the wrong paper. `acenYears.js` owns
           the mapping; this row asks it. */
        label: `${type.exam} first-time pass rate`,
        period: periods.licensure,
        fill: "board",
        value: rate(sheet.nclexRate),
      },
      {
        key: "licensure-ela",
        label: "Expected level of achievement",
        gapLabel: `Expected level — ${type.exam} pass rate`,
        indent: true,
        fill: "faculty",
        value: rate(sheet.ela.licensure),
      },
      {
        key: "licensure-met",
        label: "Expected level met",
        indent: true,
        value: met(sheet.nclexRate, sheet.ela.licensure),
        note:
          met(sheet.nclexRate, sheet.ela.licensure) === "No"
            ? sheet.shortfall.licensure
            : null,
      },

      {
        key: "graduates",
        label: "Graduates in the reporting period",
        period: periods.completion,
        fill: "counted",
        blankNote:
          figures.graduates.count == null
            ? "Nobody graduated inside this window."
            : null,
        value: count(figures.graduates.count),
      },
      {
        key: "replies",
        label: "Graduates who responded",
        indent: true,
        fill: "graduates",
        value: count(sheet.surveyReplies),
      },
      {
        key: "employed",
        label: "Responding graduates employed in nursing",
        indent: true,
        fill: "graduates",
        value: count(sheet.surveyEmployed),
      },
      {
        key: "placement",
        label: "Job placement rate",
        value: rate(placementRate),
      },
      {
        key: "placement-ela",
        label: "Expected level of achievement",
        gapLabel: "Expected level — job placement",
        indent: true,
        fill: "faculty",
        value: rate(sheet.ela.placement),
      },
      {
        key: "placement-met",
        label: "Expected level met",
        indent: true,
        value: met(placementRate, sheet.ela.placement),
        note:
          met(placementRate, sheet.ela.placement) === "No"
            ? sheet.shortfall.placement
            : null,
      },
    ];

    return {
      id: type.id,
      code: type.code,
      name: type.name,
      rows,

      /* ── 🔴 A GAP IS SOMETHING A PERSON CAN GO AND GET ──────────────────
         The first version counted every blank row, and on an empty year that
         came to TWENTY-TWO — a list longer than the sheet it was summarising,
         and therefore not a summary at all.

         🔑 Most of those blanks are not jobs. "Expected level met" is blank
         because the rate above it is; the placement rate is blank because the
         two counts feeding it are. They fill themselves the moment their
         inputs arrive, so listing them is telling somebody to do six things
         when there are two.

         ⚠️ And a COUNTED blank is not a job either — it means no cohort
         finished in the window, which is a fact about the year rather than
         something Betty forgot. It carries `blankNote` and says so on its own
         row instead.

         What is left is exactly what a person has to fetch: the Board's rate
         and the two survey counts.

         🔴 THE FACULTY'S THREE TARGETS USED TO BE ON THAT LIST — 2026-09-22.
         They are not jobs any more: Betty gave us the levels, they arrive
         prefilled from `config/acen.js`, and a gap list that keeps naming them
         is sending her to fetch a number already on the page.

         ⚠️ The `faculty` test STAYS in the filter below, and deliberately. A
         target that has been cleared, or a programme type config has no entry
         for, is genuinely missing — and on that day it belongs on this list
         again. The filter asks whether the value is there, never whether it
         was typed. */
      missing: rows
        .filter(
          (row) =>
            row.value == null &&
            (row.fill === "graduates" ||
              row.fill === "board" ||
              row.fill === "faculty"),
        )
        /* 🔑 A gap names the JOB, not the row. On the sheet "Expected level
           of achievement" is unambiguous because the outcome it belongs to is
           the line above it; lifted into a summary it appears three times
           saying nothing. `gapLabel` carries the outcome with it. */
        .map((row) => row.gapLabel ?? row.label),
    };
  });
}

/* Everything a person still has to supply, across both programme types, as
   one list for the summary at the top of the sheet. */
export const sheetGaps = (sections) =>
  sections.flatMap((section) =>
    section.missing.map((label) => ({ code: section.code, label })),
  );

/* ============================================================================
   ABN — THE SEVENTEEN MODULES, IN THE PORTAL'S ORDER
   ----------------------------------------------------------------------------
   Every module the Board's portal asks for, in the order it asks. The
   worksheet's left list, the sheet, and the archive all read this one array,
   so the three can never disagree about what module 7 is.

   🟢 Source: `docs/03-client-docs/Alabama Board of Nursing/abn.md` — ABN's
   own instructions. Module titles are theirs, shortened only where the
   portal's "INFORMATION ABOUT …" prefix would repeat seventeen times.

   ── 🔑 FOUR KINDS OF MODULE, NOT SEVENTEEN DESIGNS ──────────────────────
   `docs/06-Dinesh-Explantion/Reports/abn.md` §4. The roadmap scoped #41 as
   "Pages ×17"; it is four patterns:

     counted   the app works the figure out from the college's own rows
     setup     already held in Setup — shown, and edited there
     facts     the college's own facts. Typed once, carried forward
     written   checkboxes and sentences, carried forward

   Plus module 17, which is the portal's Preview & Submit and lives on the
   sheet screen.

   ── ⚠️ SOME OPTION LISTS ARE OURS, NOT ABN's ────────────────────────────
   The instructions say "choose from drop down menu" and "check ALL boxes
   that apply" without listing the choices. Those lists are marked
   `assumed: true`. Question 1 asked Betty for last year's submitted report,
   which would have replaced every one of them with the portal's wording.

   ⚠️ NO COPY CAME — Betty, 2026-09-28: "The course descriptions all remain
   from the previous year's report. So, I just make sure everything is
   correct." That confirms carry-forward is how she works, but the lists
   stay ours. Whoever first logs in to the real portal matches each
   `assumed: true` list to it; this file is the only place to change.

   ── `carry: false` ──────────────────────────────────────────────────────
   Most answers carry forward to next year as a draft — that is the point of
   holding the full report (Betty, Q11). A few are counts OF THIS YEAR and
   must start empty: last year's survey replies are not this year's.
   ========================================================================= */

const YES_NO = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

/* Accreditors a nursing program or a community college in Alabama would
   plausibly name. Assumed — see the note above. */
const INSTITUTION_ACCREDITORS = [
  { value: "sacscoc", label: "SACSCOC — Southern Association of Colleges and Schools" },
  { value: "coe", label: "COE — Council on Occupational Education" },
];

const PROGRAM_ACCREDITORS = [
  { value: "acen", label: "ACEN — Accreditation Commission for Education in Nursing" },
  { value: "cnea", label: "CNEA — Commission for Nursing Education Accreditation" },
];

const ACCREDITATION_STATUS = [
  { value: "full", label: "Full accreditation" },
  { value: "conditions", label: "Accreditation with conditions" },
  { value: "warning", label: "Accreditation with warning" },
  { value: "candidate", label: "Candidacy" },
];

export const MODULES = [
  {
    n: 1,
    id: "institution",
    title: "Institution",
    kind: "facts",
    assumed: true,
    portalNote:
      "The institution's name and address fill in by themselves on ABN's form. Only these answers are typed.",
    fields: [
      { id: "accredited", label: "Is your institution accredited?", type: "yesno", options: YES_NO },
      { id: "organisation", label: "By which organization?", type: "select", options: INSTITUTION_ACCREDITORS, showIf: (v) => v.accredited === "yes" },
      { id: "status", label: "Accreditation status", type: "select", options: ACCREDITATION_STATUS, showIf: (v) => v.accredited === "yes" },
      { id: "lastVisit", label: "Last visit", type: "text", placeholder: "e.g. 2019", showIf: (v) => v.accredited === "yes" },
      { id: "nextVisit", label: "Next visit", type: "text", placeholder: "e.g. 2029", showIf: (v) => v.accredited === "yes" },
    ],
  },
  {
    n: 2,
    id: "program",
    title: "Nursing program",
    kind: "facts",
    assumed: true,
    portalNote:
      "The program's details fill in by themselves on ABN's form. Only these answers are typed.",
    fields: [
      { id: "accredited", label: "Is the nursing program accredited?", type: "yesno", options: YES_NO },
      { id: "organisation", label: "By which organization?", type: "select", options: PROGRAM_ACCREDITORS, showIf: (v) => v.accredited === "yes" },
      { id: "status", label: "Accreditation status", type: "select", options: ACCREDITATION_STATUS, showIf: (v) => v.accredited === "yes" },
      { id: "lastVisit", label: "Last visit", type: "text", placeholder: "e.g. 2021", showIf: (v) => v.accredited === "yes" },
      { id: "nextVisit", label: "Next visit", type: "text", placeholder: "e.g. 2029", showIf: (v) => v.accredited === "yes" },
      { id: "conceptBased", label: "Does the program use a concept-based curriculum?", type: "yesno", options: YES_NO },
      {
        id: "programType",
        label: "Program type",
        type: "select",
        /* 🟢 `1plus1` is ABN's own term, from the instructions. The others
           are the obvious neighbours and are assumed. */
        options: [
          { value: "1plus1", label: "1plus1 — ADN with a PN option" },
          { value: "adn", label: "ADN" },
          { value: "pn", label: "PN" },
        ],
        /* 🟢 Betty, question 2: the ADN is 1plus1, and each Stand-Alone PN
           files its own report — so the hint names both, and each report
           picks its own. */
        hint: "The ADN report is 1plus1 — its Embedded track can leave with a PN. Each Stand-Alone PN report is PN.",
      },
    ],
  },
  {
    n: 3,
    id: "sites",
    title: "Institutional sites",
    kind: "counted",
    portalNote:
      "ABN's form takes one site at a time. Save after each site before pressing Next, or the entry is lost.",
  },
  {
    n: 4,
    id: "oneplusone",
    title: "ADN with one-plus-one PN option",
    kind: "facts",
    /* 🟢 "only for 1plus1 program" — ABN. Read off module 2's own answer, so
       a college that changes its program type loses the module in step. */
    onlyFor1plus1: true,
    fields: [
      { id: "onlyPn", label: "Faculty and clinical supervisors who teach only PN courses", type: "number" },
      { id: "onlyAdn", label: "Faculty and clinical supervisors who teach only ADN courses", type: "number" },
      { id: "both", label: "Faculty and clinical supervisors who teach both", type: "number" },
    ],
  },
  {
    n: 5,
    id: "budget",
    title: "Budget allocations (FTEs)",
    kind: "facts",
    fields: [
      { id: "total", label: "Total FTEs", type: "number", decimal: true, hint: "Count part-time staff the way ABN's FTE Matrix, on their website, says." },
      { id: "admin", label: "Administrative", type: "number", decimal: true },
      { id: "faculty", label: "Faculty", type: "number", decimal: true, hint: "Your graduate-degreed faculty." },
      { id: "clinical", label: "Clinical supervisors", type: "number", decimal: true, hint: "Clinical associates, adjunct and clinical instructors." },
      { id: "support", label: "Support", type: "number", decimal: true, hint: "Advisors, tutors, clerical staff." },
    ],
    /* The four parts must add up to the total. A cross-field check the
       portal itself does not make, and the one mistake that gets past it. */
    sumCheck: { total: "total", parts: ["admin", "faculty", "clinical", "support"] },
  },
  {
    n: 6,
    id: "degrees",
    title: "Faculty & clinical supervisor degrees",
    kind: "facts",
    assumed: true,
    fields: [
      {
        id: "counts",
        label: "Count each person once, by the highest nursing degree they hold now.",
        type: "grid",
        hint: "Do not count a degree that was still in progress during this report's period.",
        rows: [
          { id: "doctorate", label: "Doctorate (DNP, PhD)" },
          { id: "masters", label: "Master's (MSN)" },
          { id: "bachelors", label: "Bachelor's (BSN)" },
          { id: "associate", label: "Associate (ADN)" },
        ],
        cols: [
          { id: "clinical", label: "Supervise clinicals" },
          { id: "classroom", label: "Do not" },
        ],
      },
    ],
  },
  {
    n: 7,
    id: "ratios",
    title: "Ratios — faculty to students",
    kind: "facts",
    fields: [
      {
        id: "ratios",
        label: "Students per one faculty member or clinical supervisor.",
        type: "grid",
        rows: [
          { id: "didactic", label: "Didactic / classroom" },
          { id: "skills", label: "Skills lab" },
          { id: "simulation", label: "Simulation" },
          { id: "acute", label: "In-patient acute care clinical" },
          { id: "ltc", label: "Long-term care" },
        ],
        cols: [
          { id: "min", label: "Min" },
          { id: "max", label: "Max" },
        ],
      },
    ],
  },
  {
    n: 8,
    id: "vacancies",
    title: "Personnel vacancies",
    kind: "facts",
    assumed: true,
    fields: [
      { id: "faculty", label: "Faculty vacancies", type: "number" },
      { id: "clinical", label: "Clinical supervisor vacancies", type: "number" },
      {
        id: "barriers",
        label: "Barriers to recruiting and keeping faculty and clinical supervisors",
        type: "checklist",
        options: [
          { value: "salary", label: "Salary not competitive with practice" },
          { value: "applicants", label: "Too few qualified applicants" },
          { value: "degree", label: "Master's degree requirement" },
          { value: "workload", label: "Workload" },
          { value: "location", label: "Rural location" },
          { value: "retirement", label: "Retirements" },
        ],
      },
    ],
  },
  {
    n: 9,
    id: "students",
    title: "Nursing students",
    kind: "counted",
    assumed: true,
    fields: [
      {
        id: "notAdmitted",
        label: "Qualified applicants not admitted because of program limits",
        type: "number",
        carry: false,
        hint: "Nothing in the student records holds this — it has to be typed each year.",
      },
      {
        id: "constraints",
        label: "What stopped them being admitted?",
        type: "checklist",
        options: [
          { value: "faculty", label: "Not enough faculty" },
          { value: "clinical", label: "Not enough clinical placements" },
          { value: "space", label: "Classroom or lab space" },
          { value: "budget", label: "Budget" },
        ],
      },
    ],
  },
  {
    n: 10,
    id: "curriculum",
    title: "Curriculum",
    kind: "setup",
    /* 🗑️ A portal note stood here — "ABN's form brings last year's courses
       forward. Check each one, and save after every course…". Cut on the
       sheet, Dinesh 2026-09-24: fifteen "Entry N of 15" blocks already say
       the courses go in one at a time, and the band above them was one more
       thing to read before the first Copy. Sites keeps its note — two
       entries do not make the pattern obvious the way fifteen do. */
  },
  {
    n: 11,
    id: "testing",
    title: "Curriculum — standardized testing",
    kind: "facts",
    assumed: true,
    fields: [
      { id: "uses", label: "Does the program use standardized testing or reference material?", type: "yesno", options: YES_NO },
      {
        id: "products",
        label: "Which?",
        type: "checklist",
        showIf: (v) => v.uses === "yes",
        options: [
          { value: "ati", label: "ATI" },
          { value: "hesi", label: "HESI (Elsevier)" },
          { value: "kaplan", label: "Kaplan" },
          { value: "uworld", label: "UWorld" },
        ],
      },
      {
        id: "use",
        label: "How is the information used?",
        type: "checklist",
        showIf: (v) => v.uses === "yes",
        options: [
          { value: "remediation", label: "To plan remediation for a student" },
          { value: "grade", label: "As part of a course grade" },
          { value: "progression", label: "As a condition of progression" },
          { value: "curriculum", label: "To evaluate the curriculum" },
        ],
      },
      {
        id: "specialty",
        label: "Which best describes your specialty testing?",
        type: "select",
        showIf: (v) => v.uses === "yes",
        hint: "A test written outside the college that checks one subject area.",
        options: [
          { value: "every", label: "Given at the end of every nursing course" },
          { value: "some", label: "Given in some nursing courses" },
          { value: "none", label: "Not used" },
        ],
      },
      {
        id: "predictor",
        label: "Which best describes your NCLEX predictor testing?",
        type: "select",
        showIf: (v) => v.uses === "yes",
        hint: "A test written outside the college that predicts NCLEX success, usually in the last term.",
        options: [
          { value: "last", label: "Given once, in the last term" },
          { value: "repeat", label: "Given more than once" },
          { value: "none", label: "Not used" },
        ],
      },
      /* 🟢 Hidden on "No" like the rest — ABN: "IF NO: Proceed to Clinical
         Sites Outside of Alabama module." It is question 6 of the same run,
         so a program that uses no external tests is never asked it. */
      { id: "sole", label: "Is an external exam score ever the only thing deciding a student's progression?", type: "yesno", options: YES_NO, showIf: (v) => v.uses === "yes" },
    ],
  },
  {
    n: 12,
    id: "outofstate",
    title: "Clinical sites outside Alabama",
    kind: "facts",
    fields: [
      { id: "any", label: "Do students go to clinical sites outside Alabama, including preceptorships?", type: "yesno", options: YES_NO },
      {
        id: "states",
        label: "Which states?",
        type: "checklist",
        showIf: (v) => v.any === "yes",
        /* The four neighbours. ABN's list is every state; four keeps a demo
           readable, and the real list arrives with question 1. */
        assumed: true,
        options: [
          { value: "FL", label: "Florida" },
          { value: "GA", label: "Georgia" },
          { value: "MS", label: "Mississippi" },
          { value: "TN", label: "Tennessee" },
        ],
      },
    ],
  },
  {
    n: 13,
    id: "graduation",
    title: "Graduation rate",
    kind: "counted",
    fields: [
      {
        id: "method",
        label: "Method of calculation",
        type: "textarea",
        hint: "ABN asks for your own method, in a sentence or two. Kept from year to year so it stays the same.",
      },
    ],
  },
  {
    n: 14,
    id: "placement",
    title: "Job placement rate",
    kind: "counted",
    /* 🔴 THE GRADUATION-DAY SURVEY — Betty, question 9, 2026-09-28: "For the
       most part, it has come from the graduation day survey for the last few
       years. We typically have around a 5% response rate to job surveys.
       Because of the on-going nursing shortage, every nursing student who
       graduates is always offered a job."

       These labels named the six-month survey until her answer. That survey
       stays where it is for ACEN (the graduated cohort's card, 2026-09-25);
       it is only ABN's rate that comes from graduation day. */
    fields: [
      { id: "replied", label: "Graduates who answered the graduation-day survey", type: "number", carry: false },
      { id: "employed", label: "Of those, with a job as an LPN or RN", type: "number", carry: false },
      {
        id: "basis",
        label: "Is the rate from all graduates, or from those who replied?",
        type: "select",
        options: [
          { value: "sample", label: "A sample — the graduates who replied" },
          { value: "total", label: "All graduates" },
        ],
      },
      {
        id: "method",
        label: "Method of calculation",
        type: "textarea",
        hint: "ABN wants the method, and whether it is a total or a sample.",
      },
    ],
  },
  {
    n: 15,
    id: "changes",
    title: "Substantive changes",
    kind: "written",
    assumed: true,
    fields: [
      {
        id: "changes",
        label: "Changes during this report's period",
        type: "checklist",
        /* ABN: boxes in the LEFT column need brief specifics, the right
           column does not. `specifics` marks which is which. */
        options: [
          { value: "administrator", label: "New nursing program administrator", specifics: true },
          { value: "curriculum", label: "Major curriculum change", specifics: true },
          { value: "site", label: "Site added or closed", specifics: true },
          { value: "accreditation", label: "Change in accreditation status", specifics: true },
          { value: "contact", label: "Change of phone or email" },
          { value: "name", label: "Change of institution name" },
        ],
      },
      { id: "specifics", label: "Brief specifics", type: "textarea", carry: false, showIf: (v) => (v.changes ?? []).some((c) => ["administrator", "curriculum", "site", "accreditation"].includes(c)) },
    ],
  },
  {
    n: 16,
    id: "attestation",
    title: "Attestation",
    kind: "written",
    fields: [
      { id: "preparerIsAdmin", label: "Is the person filling in the report the Nursing Program Administrator listed with ABN?", type: "yesno", options: YES_NO },
      { id: "adminName", label: "Nursing Program Administrator", type: "text" },
      { id: "adminTitle", label: "Their title", type: "text" },
      { id: "preparerName", label: "Prepared by", type: "text", showIf: (v) => v.preparerIsAdmin === "no" },
      { id: "preparerTitle", label: "Preparer's title", type: "text", showIf: (v) => v.preparerIsAdmin === "no" },
      {
        id: "attested",
        label: "The administrator has attested to the eight items on ABN's signature page",
        type: "checkbox",
        carry: false,
      },
    ],
  },
  {
    n: 17,
    id: "submit",
    title: "Preview & submit",
    kind: "submit",
  },
];

export const moduleById = (id) => MODULES.find((m) => m.id === id) ?? null;

/* The sixteen a person checks. Module 17 is the act of sending, not a module
   anybody fills in, so it never counts towards "how far along". */
export const WORK_MODULES = MODULES.filter((m) => m.kind !== "submit");

/* Module 4 exists only for a 1plus1 program — the ADN report.

   🔴 READ FROM THE REPORT, NOT FROM MODULE 2 — 2026-09-28. It used to follow
   whatever program type Betty picked in module 2, and treated an unanswered
   one as "still applies" — so a fresh Stand-Alone PN report would have asked
   the one-plus-one faculty question until she had picked "PN". Betty has now
   said which report is 1plus1 (question 2), so it is a fact in
   `config/abn.js`, and module 2's box is just what she types into ABN. */
export function moduleApplies(module, report) {
  return !module.onlyFor1plus1 || report?.programType === "1plus1";
}

/* ── 🆕 THE MODULES A REPORT HAS, AND WHAT EACH IS CALLED IN IT ──────────
   Dinesh, 2026-09-28, looking at the PN Bibb report: the worksheet listed
   module 4 and opened it on "Does not apply", while its sheet and archive
   skipped it and counted 1, 2, 3, 5 — "4 kanom, but 5 iruku". Both were
   wrong for the same reason: a Stand-Alone PN report does not HAVE the
   one-plus-one module. ABN's own PN form has no such section (the FY 2025
   Bibb report, docs/03-client-docs).

   🔑 So a report's list is the modules that apply to it, and a module's
   number is its place in THAT list. The ADN report runs 1–17 as before; a
   PN report runs 1–16, with no gap and no empty page. `n` on each module
   stays the ADN (1plus1) portal position — the file's order — and is
   never printed. */
export const modulesFor = (report) => MODULES.filter((m) => moduleApplies(m, report));

export const moduleNumber = (module, report) =>
  modulesFor(report).findIndex((m) => m.id === module?.id) + 1;

/* Whether a field is on screen, given the answers around it. */
export const fieldShown = (field, values) =>
  !field.showIf || field.showIf(values);

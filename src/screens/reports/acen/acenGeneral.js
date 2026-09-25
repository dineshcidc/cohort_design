import { SITES } from "../../setup/sites";
import { generalRecord, isIsolated } from "./acenStore";

/* ============================================================================
   ACEN SECTION 1: GENERAL INFORMATION — WHAT IT ASKS, IN ITS ORDER
   ----------------------------------------------------------------------------
   Betty sent the list on 2026-09-25 (`docs/06-Dinesh-Explantion/Reports/
   acengenerelinfo.md`): seventeen items, three of them answered. They are the
   college's facts, not figures — nothing here can be counted from the
   college's records, and almost nothing changes from one year to the next.

   🔑 DATA, NOT A SCREEN. The four cards are drawn by `AbnFields`, the renderer
   ABN's seventeen modules already use, from the definitions below. If ACEN
   renames an item or adds one, it changes here and nowhere else — and the
   two reports keep one look.

   ── THE FOUR CARDS, AND THE ITEMS IN EACH ───────────────────────────────
     institution   1–9    governing body, type, ownership, accreditor, Board
     people        10, 15–16   the CEO and the nurse administrator
     locations     11–14  the nursing unit's address + every other location
     faculty       17     full-time and part-time counts

   ⚠️ `assumed: true` MARKS AN OPTION LIST WE WROTE. Betty sent the questions,
   not ACEN's dropdowns, so items 2, 3, 4, 6 and a location's status carry our
   best reading of what their form offers. When somebody sees the real list,
   these are the lines to change. Items 7 and 8 are one question on ACEN's
   list — "select the agency", then the agency — so they are one field here.
   ========================================================================= */

const YES_NO = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const INSTITUTION_TYPES = [
  { value: "two-year", label: "Two-year college / community college" },
  { value: "four-year", label: "Four-year college or university" },
  { value: "hospital", label: "Hospital-based" },
  { value: "career", label: "Career or technical school" },
  { value: "other", label: "Other" },
];

const CONTROL = [
  { value: "public", label: "Public" },
  { value: "private", label: "Private" },
];

const PRIVATE_OWNERSHIP = [
  { value: "not-for-profit", label: "Not-for-profit" },
  { value: "for-profit", label: "For-profit" },
];

const SPECIAL_FOCUS = [
  { value: "none", label: "None" },
  { value: "hbcu", label: "Historically Black college or university" },
  { value: "hsi", label: "Hispanic-serving institution" },
  { value: "tribal", label: "Tribal college" },
  { value: "other", label: "Other" },
];

/* The six US institutional accreditors ACEN recognises by region, plus the
   two-year one for the West. SACSCOC first: it is Betty's answer. */
const ACCREDITORS = [
  { value: "sacscoc", label: "Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)" },
  { value: "hlc", label: "Higher Learning Commission (HLC)" },
  { value: "msche", label: "Middle States Commission on Higher Education (MSCHE)" },
  { value: "neche", label: "New England Commission of Higher Education (NECHE)" },
  { value: "nwccu", label: "Northwest Commission on Colleges and Universities (NWCCU)" },
  { value: "wscuc", label: "WASC Senior College and University Commission (WSCUC)" },
  { value: "accjc", label: "Accrediting Commission for Community and Junior Colleges (ACCJC)" },
];

const STATE_AGENCIES = [{ value: "abn", label: "Alabama Board of Nursing" }];

/* Betty's three answers, printed as hints — never filled in. See defaults(). */
const labelOf = (options, value) => options.find((o) => o.value === value)?.label ?? value;
const bettySaid = (text) => `Betty's answer: ${text}.`;

/* A multi-line address on one line, for a hint or a single-line box. */
const oneLine = (text) =>
  String(text)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(", ");

const LOCATION_STATUS = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "closing", label: "Closing" },
];

const LOCATION_PROGRAMS = [
  { value: "practical", label: "Practical" },
  { value: "associate", label: "Associate" },
];

/* A person ACEN keeps on file, and its "is this still correct?" check.
   🔑 ACEN's own wording tells us their form SHOWS last year's details and
   asks for a yes or no — so the question is kept, and the hint says what a
   "No" means. */
const person = (prefix, who, inSentence = who) => [
  { id: `${prefix}First`, label: `${who} — first name`, type: "text" },
  { id: `${prefix}Last`, label: `${who} — last name`, type: "text" },
  { id: `${prefix}Title`, label: "Credentials / job title", type: "text", placeholder: "e.g. PhD, President" },
  { id: `${prefix}Phone`, label: "Office phone", type: "text", placeholder: "(205) 555-0100" },
  { id: `${prefix}Email`, label: "Work email", type: "text", placeholder: "name@college.edu" },
  {
    id: `${prefix}Correct`,
    /* `inSentence` — "CEO / President" keeps its capitals mid-sentence,
       "Nurse administrator" does not. Lower-casing both printed "ceo". */
    label: `Is the ${inSentence} information on ACEN's form correct?`,
    type: "yesno",
    options: YES_NO,
    hint: "ACEN shows what it has on file. Answer No if anything above is different, and type the new details on their form.",
  },
];

/* The nursing unit sits at the MAIN site — the first one in Setup → Sites.
   Every other site is an "additional location" with six questions of its
   own. Read from Setup, so a site added there appears here. */
const mainSite = () => SITES[0] ?? null;
const otherSites = () => SITES.slice(1);

function locationFields() {
  const main = mainSite();
  const fields = [
    {
      id: "neuAddress",
      label: `Nursing education unit — address${main ? ` (${main.name})` : ""}`,
      type: "textarea",
      hint: main?.address
        ? `Street, city, country and postal code. Setup → Sites has: ${oneLine(main.address)}.`
        : "Street, city, country and postal code.",
    },
  ];

  for (const site of otherSites()) {
    const p = `loc_${site.id}_`;
    fields.push(
      { id: `${p}name`, label: `Additional location — name`, type: "text", hint: `Setup → Sites calls it ${site.name}.` },
      { id: `${p}status`, label: `${site.name} — status`, type: "select", options: LOCATION_STATUS, assumed: true },
      { id: `${p}programs`, label: `ACEN-accredited programs offered at ${site.name}`, type: "checklist", options: LOCATION_PROGRAMS, hint: bettySaid("Practical") },
      { id: `${p}since`, label: `When did ${site.name} begin offering nursing courses?`, type: "text", placeholder: "Year, e.g. 2012" },
      { id: `${p}address`, label: `${site.name} — address`, type: "textarea", hint: site.address ? `Street, city, country, state and postal code. Setup → Sites has: ${oneLine(site.address)}.` : "Street, city, country, state and postal code." },
      { id: `${p}distance`, label: `${site.name} — distance from main campus (miles)`, type: "number", decimal: true },
    );
  }
  return fields;
}

export function generalSections() {
  return [
    {
      id: "institution",
      items: "1–9",
      title: "The institution",
      fields: [
        { id: "governingName", label: "Governing organization — name", type: "text" },
        { id: "governingAddress", label: "Governing organization — address", type: "textarea", hint: "Street, city, state and postal code." },
        { id: "institutionType", label: "Institution type", type: "select", options: INSTITUTION_TYPES, assumed: true },
        { id: "control", label: "Institutional ownership / control", type: "select", options: CONTROL, assumed: true },
        { id: "privateOwnership", label: "Private ownership", type: "select", options: PRIVATE_OWNERSHIP, assumed: true, showIf: (v) => v.control === "private" },
        { id: "singlePurpose", label: "Is it a single-purpose institution?", type: "yesno", options: YES_NO, hint: "Yes only if nursing is the one thing the institution teaches." },
        { id: "specialFocus", label: "Special focus", type: "select", options: SPECIAL_FOCUS, assumed: true },
        { id: "accreditor", label: "ACEN-recognized institutional accrediting agency", type: "select", options: ACCREDITORS, hint: bettySaid(labelOf(ACCREDITORS, "sacscoc")) },
        { id: "stateAgency", label: "State regulatory agency for nursing", type: "select", options: STATE_AGENCIES, hint: bettySaid("Alabama Board of Nursing") },
      ],
    },
    {
      id: "people",
      items: "10, 15–16",
      title: "CEO and nurse administrator",
      fields: [...person("ceo", "CEO / President"), ...person("admin", "Nurse administrator", "nurse administrator")],
    },
    {
      id: "locations",
      items: "11–14",
      title: "Locations",
      fields: locationFields(),
    },
    {
      id: "faculty",
      items: "17",
      title: "Nursing faculty",
      fields: [
        { id: "facultyFullTime", label: "Full-time nursing faculty in the nursing education unit", type: "number", hint: "For the ACEN-accredited programs." },
        { id: "facultyPartTime", label: "Part-time nursing faculty in the nursing education unit", type: "number", hint: "For the ACEN-accredited programs." },
      ],
    },
  ];
}

/* ── WHERE A FRESH YEAR STARTS: EMPTY — Dinesh, 2026-09-25 ─────────────
   "All first time empty-aa thaan irukkanum." The first build filled in
   Betty's three answers and Setup's addresses, and the page opened looking
   half-done — a report nobody had touched showing answers, and the sheet
   showing some boxes filled and others as dashes.

   🔑 Betty types every answer. What the app knows is offered as a HINT under
   the field (`bettySaid`, "Setup → Sites has: …"), so she can see it and
   choose it, and nothing reaches ACEN that she has not put there herself. */
function defaults() {
  return {};
}

const filled = (v) =>
  v != null && v !== "" && !(Array.isArray(v) && v.length === 0);

/* ── WHAT A YEAR SHOWS ───────────────────────────────────────────────────
   Its own record if it has one. Otherwise last year's answers as a DRAFT —
   unless last year is isolated (the demo) — over the defaults.

   `fromLastYear` says the draft came from somewhere, so the page can say so
   rather than letting last year's CEO pass for this year's answer. */
export function generalValues(s, year) {
  const own = generalRecord(s, year);
  if (own) {
    return { values: own.values, confirmed: own.confirmed ?? {}, fromLastYear: false, started: true };
  }

  const prev = generalRecord(s, year - 1);
  const carry = prev && !isIsolated(s, year - 1) ? prev.values : {};
  return {
    values: { ...defaults(), ...carry },
    confirmed: {},
    fromLastYear: Object.keys(carry).length > 0,
    started: false,
  };
}

const shown = (field, values) => !field.showIf || field.showIf(values);

export function blanksIn(section, values) {
  return section.fields.filter((f) => shown(f, values) && !filled(values[f.id]));
}

/* ── THE YEAR'S STATE, FOR THE LIST PAGE ROW ─────────────────────────── */
export function generalStatus(s, year, sent) {
  const { confirmed, started } = generalValues(s, year);
  const total = generalSections().length;
  const done = generalSections().filter((sec) => confirmed[sec.id]).length;
  return {
    status: sent ? "sent" : started ? "progress" : "none",
    done,
    total,
  };
}

/* ── THE SHEET SECTION ───────────────────────────────────────────────────
   The same shape `acenSheet` gives each programme type, so the sheet, its
   gap line and the archive take it with no special case. First, because it
   is Section 1 of ACEN's form.

   Values are the words that go into ACEN's boxes: an option's label, never
   its code; an address on one line, the way a single-line box takes it. */
const words = (field, value) => {
  if (!filled(value)) return null;
  if (field.type === "select" || field.type === "yesno") {
    return field.options.find((o) => o.value === value)?.label ?? String(value);
  }
  if (field.type === "checklist") {
    return value
      .map((v) => field.options.find((o) => o.value === v)?.label ?? v)
      .join(", ");
  }
  if (field.type === "textarea") return String(value).split("\n").map((l) => l.trim()).filter(Boolean).join(", ");
  return String(value);
};

export function generalSheetSection(s, year) {
  const { values } = generalValues(s, year);
  const rows = [];
  const missing = [];

  for (const section of generalSections()) {
    section.fields.forEach((field, i) => {
      if (!shown(field, values)) return;
      const value = words(field, values[field.id]);
      rows.push({
        key: `general-${field.id}`,
        label: field.label,
        /* The first row of each card carries ACEN's item numbers, so a line
           here can be matched to a box there. */
        period: i === 0 ? { kind: "ACEN items", label: section.items } : null,
        indent: i > 0,
        fill: "general",
        value,
      });
      if (value == null) missing.push(field.label);
    });
  }

  return {
    id: "general",
    code: "General",
    name: "General information",
    rows,
    missing,
  };
}

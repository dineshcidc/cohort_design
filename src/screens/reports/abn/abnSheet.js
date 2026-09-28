import { abnReportById } from "../../../config/abn";
import { MODULES, fieldShown, moduleApplies } from "./abnModules";
import { abnCourses, abnFigures, placementRate } from "./abnFigures";
import { totalHours } from "../../students/courses";

/* 🔴 TOTAL HOURS, NOT WEEKLY — 2026-09-28. These rows printed the weekly
   hours (NUR 112 theory "4") under ABN's own label "Total theory
   clock/contact hours", which on the real FY 2025 form reads 60. Copied as
   it was, the sheet would have put the wrong number into ABN's form.

   A nursing course also carries its clinical hours: ABN's nursing table has
   Simulation and Direct Patient columns, and our clinical hours are those
   two together (NUR 112 clinical 3 × 15 = 45 = direct patient 45). ABN splits
   out simulation, sometimes from lab and sometimes from clinical, so that
   split is Betty's from the syllabus — the row says so.

   🔑 AND A BLANK DESCRIPTION IS NOT A BLANK ON ABN's FORM. Betty, ABN
   question 1: "The course descriptions all remain from the previous year's
   report." So a description Setup does not hold is `kept` — shown as on
   ABN's form already, never counted as a blank answer, never copied. */
const hourRows = (c) => [
  { key: "theory", label: "Total theory clock/contact hours", value: String(totalHours(c.theory)) },
  { key: "lab", label: "Total lab clock/contact hours", value: String(totalHours(c.lab)) },
  ...(c.nursing
    ? [{ key: "clinical", label: "Simulation + direct patient clock/contact hours", value: String(totalHours(c.clinical)), hint: "ABN splits simulation out — take it from the syllabus" }]
    : []),
];
const descriptionRow = (c) =>
  c.description
    ? { key: "description", label: "Course description", value: text(c.description), long: true }
    : { key: "description", label: "Course description", value: null, kept: true };
import { moduleValues } from "./abnStore";

/* ============================================================================
   THE SHEET — every answer ABN's portal asks for, in the portal's order
   ----------------------------------------------------------------------------
   The worksheet is arranged for Betty to CHECK; this is arranged for her to
   COPY, one box at a time, with ABN's portal open beside it. Same values,
   read from the same places — `acenSheet.js` makes the same split and says
   why at length.

   Each module becomes a section of rows. Modules that take several entries
   in the portal (sites, courses) become one GROUP per entry, because the
   portal saves them one at a time and so does she.

   Values are the text that goes in the box. No per cent sign: ABN's
   instructions do not ask for one, and a bare number pastes cleanly into a
   numeric field.
   ========================================================================= */

const text = (v) => (v == null || v === "" ? null : String(v));

function optionLabel(field, value) {
  return field.options?.find((o) => o.value === value)?.label ?? value;
}

/* A field's value as the words she types or ticks. */
function fieldRows(module, values) {
  const rows = [];
  for (const field of module.fields ?? []) {
    if (!fieldShown(field, values)) continue;
    const value = values[field.id];

    if (field.type === "grid") {
      for (const row of field.rows) {
        for (const col of field.cols) {
          rows.push({
            key: `${field.id}:${row.id}:${col.id}`,
            label: `${row.label} — ${col.label}`,
            value: text(value?.[row.id]?.[col.id]),
          });
        }
      }
      continue;
    }

    if (field.type === "checklist") {
      const picked = (value ?? []).map((v) => optionLabel(field, v));
      rows.push({
        key: field.id,
        label: field.label,
        value: picked.length > 0 ? picked.join("; ") : field.showIf ? null : "None",
        kind: "ticks",
      });
      continue;
    }

    if (field.type === "checkbox") {
      rows.push({ key: field.id, label: field.label, value: value ? "Yes" : null });
      continue;
    }

    rows.push({
      key: field.id,
      label: field.label,
      value:
        field.type === "yesno" || field.type === "select"
          ? text(value && optionLabel(field, value))
          : text(value),
      long: field.type === "textarea",
    });
  }
  return rows;
}

/* One of the three reports (`config/abn.js`) — each has its own sheet. */
export function abnSheet(year, reportId, state) {
  const figures = abnFigures(year, reportId);
  const report = abnReportById(reportId);

  return MODULES.filter(
    (m) => m.kind !== "submit" && moduleApplies(m, report),
  ).map((module) => {
    const { values } = moduleValues(state, year, reportId, module.id);
    let groups;

    if (module.id === "sites") {
      groups = figures.sites.map((site) => ({
        key: site.id,
        title: site.name,
        rows: [
          { key: "name", label: "Site name", value: site.name },
          { key: "address", label: "Address", value: text(site.address), long: true },
          { key: "admin", label: "Administrator or site coordinator", value: text(site.administrator) },
          { key: "students", label: "Total nursing students", value: String(site.students) },
        ],
      }));
    } else if (module.id === "curriculum") {
      /* 🟢 ABN: every course except electives, then ONE electives row —
         `ELEC` · `Humanities` · `Miscellaneous Electives`. Our `HUM ELE`
         is the elective, so it becomes that row rather than a course. */
      const { taught, elective } = abnCourses(reportId);
      groups = [
        ...taught.map((c) => ({
          key: c.code,
          title: c.code,
          rows: [
            { key: "number", label: "Course number", value: c.code },
            { key: "title", label: "Course title", value: c.name },
            { key: "credit", label: "Total credit", value: String(c.credits) },
            ...hourRows(c),
            descriptionRow(c),
          ],
        })),
        ...(elective
          ? [
              {
                key: "ELEC",
                title: "Electives — the last entry",
                rows: [
                  { key: "number", label: "Course number", value: "ELEC" },
                  { key: "title", label: "Course title", value: "Humanities" },
                  { key: "credit", label: "Total credit", value: String(elective.credits) },
                  ...hourRows(elective),
                  { key: "description", label: "Course description", value: "Miscellaneous Electives" },
                ],
              },
            ]
          : []),
      ];
    } else if (module.id === "students") {
      groups = [
        {
          key: "bands",
          rows: [
            ...figures.bands.map((b) => ({
              key: `nur${b.band}`,
              label: `Students in NUR ${b.band} or NUR ${b.band * 10} courses`,
              value: String(b.count),
            })),
            ...fieldRows(module, values),
          ],
        },
      ];
    } else if (module.id === "graduation") {
      groups = [
        {
          key: "rate",
          rows: [
            { key: "rate", label: "Graduation rate", value: text(figures.graduation.rate?.toFixed(2)) },
            ...fieldRows(module, values),
          ],
        },
      ];
    } else if (module.id === "placement") {
      const placement = placementRate(values, figures.graduates);
      const typed = fieldRows(module, values).filter(
        (r) => r.key === "method",
      );
      groups = [
        {
          key: "rate",
          rows: [
            { key: "rate", label: "Job placement rate", value: text(placement?.rate.toFixed(2)) },
            ...typed,
          ],
        },
      ];
    } else {
      groups = [{ key: "answers", rows: fieldRows(module, values) }];
    }

    return {
      id: module.id,
      n: module.n,
      title: module.title,
      portalNote: module.portalNote ?? null,
      groups,
    };
  });
}

/* Rows still blank across the whole sheet — what the warning line counts. */
export const sheetBlanks = (sections) =>
  sections.reduce(
    (a, s) =>
      a + s.groups.reduce((b, g) => b + g.rows.filter((r) => r.value == null && !r.kept).length, 0),
    0,
  );

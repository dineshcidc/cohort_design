import { courseRows } from "../../setup/courseCatalogue";
import { MODULES, fieldShown, moduleApplies } from "./abnModules";
import { abnFigures, placementRate } from "./abnFigures";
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

export function abnSheet(year, state) {
  const figures = abnFigures(year);
  const programType = moduleValues(state, year, "program").values.programType;

  return MODULES.filter(
    (m) => m.kind !== "submit" && moduleApplies(m, programType),
  ).map((module) => {
    const { values } = moduleValues(state, year, module.id);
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
      const courses = courseRows();
      const taught = courses.filter((c) => c.code !== "HUM ELE");
      const elective = courses.find((c) => c.code === "HUM ELE");
      groups = [
        ...taught.map((c) => ({
          key: c.code,
          title: c.code,
          rows: [
            { key: "number", label: "Course number", value: c.code },
            { key: "title", label: "Course title", value: c.name },
            { key: "credit", label: "Total credit", value: String(c.credits) },
            { key: "theory", label: "Theory clock/contact hours", value: String(c.theory) },
            { key: "lab", label: "Lab clock/contact hours", value: String(c.lab) },
            { key: "description", label: "Course description", value: text(c.description), long: true },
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
                  { key: "theory", label: "Theory clock/contact hours", value: String(elective.theory) },
                  { key: "lab", label: "Lab clock/contact hours", value: String(elective.lab) },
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
      a + s.groups.reduce((b, g) => b + g.rows.filter((r) => r.value == null).length, 0),
    0,
  );

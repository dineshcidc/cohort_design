import Checkbox from "../../../components/ui/Checkbox";
import Select from "../../../components/ui/Select";
import { AlertIcon } from "../../../components/icons";
import { fieldShown } from "./abnModules";
import { hasValue } from "./abnStore";

/* ============================================================================
   ABN — ONE RENDERER FOR EVERY TYPED ANSWER
   ----------------------------------------------------------------------------
   Eleven of the seventeen modules are a short run of questions — yes/no, a
   choice, a count, a sentence, a set of ticks. They are drawn by this one
   file from the definitions in `abnModules.js`, so a module that changes
   when last year's report arrives (question 1 to Betty) changes in data,
   never in a screen.

   ── THE LAYOUT RULE ─────────────────────────────────────────────────────
   Label above the control, one question per row, rows divided by a hairline
   — the ACEN worksheet's rhythm, so the two reports read alike. The control
   takes the width its answer needs: a count is a short box, a sentence is a
   full-width one. A form where every box is full width tells the reader
   nothing about what goes in it.

   ── EVERY CHANGE SAVES AS IT IS MADE ────────────────────────────────────
   No Save button — the ACEN worksheet's reason, and ABN's portal is the
   cautionary tale: it loses anything not saved before Next. Here the only
   button is Confirm, and it means "I have checked this", not "keep it".
   ========================================================================= */

const INPUT = [
  "block h-11 rounded-field border px-3 text-sm",
  "transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
  "focus:border-action focus:bg-surface focus:shadow-focus-ring focus:outline-none",
].join(" ");

/* The filled/empty treatment `Field.jsx` settled: an empty box is white, an
   answered one takes a light fill, so what is left is visible from across a
   desk. */
const fill = (value, invalid) =>
  invalid
    ? "border-danger-500 bg-surface text-ink"
    : hasValue(value)
      ? "border-line bg-surface-sunk font-medium text-ink hover:border-line-strong"
      : "border-line-soft bg-surface text-ink placeholder:text-ink-faint hover:border-line";

/* `undefined` for "not a number", `null` for empty — the two are different,
   and only the first is an error. */
export function numberProblem(text, decimal) {
  if (text == null || text === "") return null;
  const pattern = decimal ? /^\d+(\.\d+)?$/ : /^\d+$/;
  return pattern.test(String(text).trim())
    ? null
    : decimal
      ? "Enter a number, such as 4 or 4.5."
      : "Enter a whole number.";
}

function YesNo({ id, value, options, onChange, labelledBy }) {
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="inline-flex rounded-field border border-line bg-surface p-0.5">
      {options.map((option) => {
        const on = value === option.value;
        return (
          <button
            key={option.value}
            id={`${id}-${option.value}`}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(on ? null : option.value)}
            className={[
              "h-9 min-w-20 rounded-[6px] px-4 text-sm",
              "transition-colors duration-quick ease-out-soft",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus",
              /* 🆕 A LIGHT WASH, NOT THE SOLID PRIMARY — Dinesh, 2026-09-24:
                 "selected state keep light bg, no need theme dark". Solid
                 azure is this page's colour for the ONE action that moves
                 the work on — Confirm and continue. A form of eleven yes/no
                 answers in solid azure put that colour on every row and left
                 the real action nothing to stand out with. The wash is what
                 `create` and the rail's active item already use for "chosen". */
              on
                ? "bg-action-wash font-medium text-action ring-1 ring-action-edge ring-inset"
                : "text-ink-2 hover:bg-surface-sunk hover:text-ink",
            ].join(" ")}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function NumberBox({ id, value, onChange, decimal, labelledBy, wide = false }) {
  const problem = numberProblem(value, decimal);
  return (
    <input
      id={id}
      type="text"
      inputMode={decimal ? "decimal" : "numeric"}
      aria-labelledby={labelledBy}
      aria-invalid={problem ? true : undefined}
      value={value ?? ""}
      placeholder="—"
      onChange={(e) => onChange(e.target.value.trim() === "" ? null : e.target.value)}
      className={[INPUT, wide ? "w-32" : "w-20", "text-right font-mono tabular-nums", fill(value, problem)].join(" ")}
    />
  );
}

function Grid({ field, value, onChange, labelledBy }) {
  const cell = (rowId, colId) => value?.[rowId]?.[colId] ?? null;
  const set = (rowId, colId, v) =>
    onChange({
      ...(value ?? {}),
      [rowId]: { ...(value?.[rowId] ?? {}), [colId]: v },
    });

  return (
    <div className="overflow-x-auto">
      <table aria-labelledby={labelledBy} className="border-collapse text-left">
        <thead>
          <tr>
            <th scope="col" className="sr-only">
              Row
            </th>
            {field.cols.map((col) => (
              <th
                key={col.id}
                scope="col"
                className="px-2 pb-2 text-right text-micro font-medium uppercase text-ink-muted"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {field.rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className="py-1.5 pr-6 text-sm font-normal text-ink-2 whitespace-nowrap">
                {row.label}
              </th>
              {field.cols.map((col) => (
                <td key={col.id} className="px-2 py-1.5">
                  <NumberBox
                    id={`${field.id}-${row.id}-${col.id}`}
                    labelledBy={undefined}
                    value={cell(row.id, col.id)}
                    onChange={(v) => set(row.id, col.id, v)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function gridProblem(field, value) {
  for (const row of field.rows)
    for (const col of field.cols) {
      if (numberProblem(value?.[row.id]?.[col.id])) return "Every box takes a whole number.";
    }
  return null;
}

function Checklist({ field, value, onChange }) {
  const picked = value ?? [];
  const toggle = (v) =>
    onChange(picked.includes(v) ? picked.filter((x) => x !== v) : [...picked, v]);

  return (
    <div className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
      {field.options.map((option) => (
        <Checkbox
          key={option.value}
          id={`${field.id}-${option.value}`}
          label={option.label}
          description={option.specifics ? "Needs brief specifics" : undefined}
          checked={picked.includes(option.value)}
          onChange={() => toggle(option.value)}
        />
      ))}
    </div>
  );
}

/* A problem the confirm button has to respect. Budget's sum is a warning,
   not a problem — see `sumWarning`. */
export function fieldProblem(field, value) {
  if (field.type === "number") return numberProblem(value, field.decimal);
  if (field.type === "grid") return gridProblem(field, value);
  return null;
}

/* ── BUDGET: DO THE PARTS ADD UP? ────────────────────────────────────────
   ABN's portal takes the total and the four parts separately and never
   checks one against the other. A total of 17 over parts that make 16 goes
   to a regulator unnoticed. A warning, not a block: FTEs are fractions, and
   a college rounding differently from us is not wrong. */
export function sumWarning(module, values) {
  const check = module.sumCheck;
  if (!check) return null;
  const total = Number(values[check.total]);
  const parts = check.parts.map((p) => values[p]);
  if (!hasValue(values[check.total]) || parts.some((p) => !hasValue(p))) return null;
  const sum = parts.reduce((a, p) => a + Number(p), 0);
  if (!Number.isFinite(sum) || !Number.isFinite(total)) return null;
  return Math.abs(sum - total) > 0.001
    ? `The four parts add up to ${Number(sum.toFixed(2))}, not ${total}.`
    : null;
}

/* ── READ-ONLY, FOR A YEAR THAT HAS BEEN SENT ────────────────────────────
   A `fieldset disabled` rather than a flag on every control: the browser
   disables every input, button and checkbox inside it, keyboard included,
   and no control can be forgotten. The opacity override keeps the answers
   readable — this is a record to read, not a form that is switched off. */
export default function AbnFields({ module, values, onChange, readOnly = false }) {
  const warning = sumWarning(module, values);

  return (
    <fieldset
      disabled={readOnly}
      className="min-w-0 divide-y divide-line-soft [&_:disabled]:cursor-default [&_:disabled]:opacity-100"
    >
      {module.fields.map((field) => {
        if (!fieldShown(field, values)) return null;
        const id = `abn-${module.id}-${field.id}`;
        const labelId = `${id}-label`;
        const value = values[field.id];
        const problem = fieldProblem(field, value);
        const set = (v) => onChange(field.id, v);

        if (field.type === "checkbox") {
          return (
            <div key={field.id} className="px-5 py-5">
              <Checkbox
                id={id}
                label={field.label}
                description={field.hint}
                checked={!!value}
                onChange={(e) => set(e.target.checked || null)}
              />
            </div>
          );
        }

        return (
          <div key={field.id} className="px-5 py-5">
            <p id={labelId} className="max-w-[42rem] text-body font-medium text-ink">
              {field.type === "textarea" || field.type === "text" || field.type === "select" ? (
                <label htmlFor={id}>{field.label}</label>
              ) : (
                field.label
              )}
            </p>
            {field.hint && (
              <p className="mt-1 max-w-[42rem] text-sm leading-[1.65] text-ink-muted">
                {field.hint}
              </p>
            )}

            <div className="mt-3">
              {field.type === "yesno" && (
                <YesNo id={id} value={value} options={field.options} onChange={set} labelledBy={labelId} />
              )}
              {field.type === "select" && (
                <div className="max-w-md">
                  <Select id={id} value={value ?? null} onChange={set} options={field.options} />
                </div>
              )}
              {field.type === "number" && (
                <NumberBox id={id} value={value} onChange={set} decimal={field.decimal} labelledBy={labelId} wide />
              )}
              {field.type === "text" && (
                <input
                  id={id}
                  type="text"
                  value={value ?? ""}
                  placeholder={field.placeholder}
                  onChange={(e) => set(e.target.value === "" ? null : e.target.value)}
                  className={[INPUT, "w-full max-w-sm", fill(value)].join(" ")}
                />
              )}
              {field.type === "textarea" && (
                <textarea
                  id={id}
                  rows={3}
                  value={value ?? ""}
                  onChange={(e) => set(e.target.value === "" ? null : e.target.value)}
                  className={[
                    "block w-full max-w-[42rem] rounded-field border px-3 py-2.5 text-sm leading-[1.65]",
                    "transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
                    "focus:border-action focus:bg-surface focus:shadow-focus-ring focus:outline-none",
                    fill(value),
                  ].join(" ")}
                />
              )}
              {field.type === "checklist" && (
                <Checklist field={field} value={value} onChange={set} />
              )}
              {field.type === "grid" && (
                <Grid field={field} value={value} onChange={set} labelledBy={labelId} />
              )}
            </div>

            {problem && (
              <p className="mt-2 flex items-start gap-2 text-sm text-danger-500">
                <span aria-hidden="true" className="mt-0.5 shrink-0">
                  <AlertIcon size={14} />
                </span>
                {problem}
              </p>
            )}

            {/* The sum warning sits under the TOTAL, the number it is about. */}
            {warning && module.sumCheck?.total === field.id && (
              <p className="mt-2 flex items-start gap-2 text-sm text-warn-600">
                <span aria-hidden="true" className="mt-0.5 shrink-0">
                  <AlertIcon size={14} />
                </span>
                {warning}
              </p>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}

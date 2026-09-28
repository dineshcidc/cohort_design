import { useState } from "react";
import { AlertIcon, EyeIcon } from "../../../components/icons";
import { abnCourses, abnFigures, placementRate } from "./abnFigures";
import { totalHours } from "../../students/courses";
import AbnFields from "./AbnFields";

/* ============================================================================
   ABN — THE FIVE MODULES THE APP ANSWERS FROM ITS OWN RECORDS
   ----------------------------------------------------------------------------
     3   Institutional sites   each site from Setup, and its student count
     9   Nursing students      students in NUR 100- and 200-level courses
     10  Curriculum            the course table from Setup, in ABN's columns
     13  Graduation rate       the rate, its working, and ABN's method box
     14  Job placement rate    two counts Betty types, the rate worked out

   🔴 THIS FILE REPLACED A ONE-LINE PLACEHOLDER — Dinesh, 2026-09-24: "This
   text mattum vechaa dev team and client eppadi theriyum en inga ipdi
   irukku nu?" A prototype that says "comes in the next step" teaches
   nothing about what comes. These five now show exactly what Betty will see.

   ── WHAT BETTY DOES ON THESE ────────────────────────────────────────────
   Looks, then confirms. The figures are already worked out; what is missing
   is a person having looked before they go to a regulator — the ACEN
   worksheet's "Show working" rule. Where ABN asks for something the records
   do not hold (applicants turned away, the method sentence, the survey
   counts), the box sits in the same module, under the figure it belongs to.
   ========================================================================= */

const HEAD = "whitespace-nowrap px-3 py-2 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-3 py-2.5 align-top";
const NUM = "px-3 py-2.5 text-right font-mono text-sm tabular-nums align-top";

/* The rows a figure was built from, and their total. Summed from the rows,
   not passed down, so a disagreement would show here — ACEN's rule. */
function Working({ rows, columns, totals, equation, note }) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[24rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={HEAD}>Cohort</th>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={[HEAD, "text-right"].join(" ")}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-line-soft">
                <td className={CELL}>
                  <span className="block font-mono text-sm text-ink">{row.label}</span>
                  {row.detail && <span className="mt-0.5 block text-sm text-ink-muted">{row.detail}</span>}
                </td>
                {columns.map((c) => (
                  <td key={c.key} className={[NUM, "text-ink"].join(" ")}>{row[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className={CELL}><span className="text-sm font-medium text-ink">Total</span></td>
              {columns.map((c) => (
                <td key={c.key} className={[NUM, "font-bold text-ink"].join(" ")}>{totals[c.key]}</td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      {equation && <p className="mt-4 font-mono text-body tabular-nums text-ink">{equation}</p>}
      {note && (
        <p className="mt-3 flex items-start gap-2 text-sm leading-[1.65] text-ink-2">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint"><AlertIcon size={14} /></span>
          <span>{note}</span>
        </p>
      )}
    </div>
  );
}

/* ── ONE COUNTED FIGURE ──────────────────────────────────────────────────
   Question on the left, number on the right, the working folding open
   underneath — the ACEN worksheet's row, so the two reports read alike.
   The number is the button, with a labelled "Show working" badge, because
   Dinesh's call on ACEN was that a chevron alone gets missed. */
function Figure({ id, title, children, value, unit, sub, working }) {
  const [open, setOpen] = useState(false);
  const canOpen = working && value != null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-5">
        <div className="min-w-0 max-w-[42rem]">
          <p className="text-body font-medium text-ink">{title}</p>
          {children}
        </div>

        <div className="w-40 shrink-0 text-right">
          {value == null ? (
            <span className="font-mono text-display font-bold text-ink-faint">—</span>
          ) : canOpen ? (
            <button
              type="button"
              onClick={() => setOpen((was) => !was)}
              aria-expanded={open}
              aria-controls={id}
              className="group -m-1 block w-full rounded-md p-1 text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <span className="block font-mono text-display font-bold tabular-nums text-ink transition-colors duration-quick ease-out-soft group-hover:text-action">
                {value}
                {unit && <span className="text-h2 text-ink-muted">{unit}</span>}
              </span>
              {sub && <span className="mt-1 block font-mono text-sm tabular-nums text-ink-muted">{sub}</span>}
              <span
                className={[
                  "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-label font-medium ring-1 ring-inset",
                  "transition-colors duration-quick ease-out-soft",
                  open
                    ? "bg-action text-ink-invert ring-action"
                    : "bg-action-wash text-action ring-action-edge group-hover:bg-action group-hover:text-ink-invert group-hover:ring-action",
                ].join(" ")}
              >
                <EyeIcon size={13} />
                {open ? "Hide working" : "Show working"}
              </span>
            </button>
          ) : (
            <p className="font-mono text-display font-bold tabular-nums text-ink">
              {value}
              {unit && <span className="text-h2 text-ink-muted">{unit}</span>}
              {sub && <span className="mt-1 block font-mono text-sm font-normal tabular-nums text-ink-muted">{sub}</span>}
            </p>
          )}
        </div>
      </div>

      {canOpen && open && (
        <div id={id} className="border-t border-line-soft bg-surface-sunk px-5 py-5">
          {working}
        </div>
      )}
    </div>
  );
}

const Muted = ({ children }) => (
  <p className="mt-1.5 text-sm leading-[1.65] text-ink-muted">{children}</p>
);

/* "Change it in Setup" — the one place these figures can be corrected. A
   counted module has nothing to edit here, and saying where the edit lives
   stops Betty hunting for a pencil that does not exist. */
function SetupLink({ href, children }) {
  return (
    <div className="bg-surface-sunk px-5 py-3.5">
      <p className="text-sm text-ink-2">
        {children}{" "}
        <a
          href={href}
          className="font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          Change it in Setup
        </a>
      </p>
    </div>
  );
}

const COUNTED_TODAY =
  "Counted today. ABN asks for the count on the first day of Fall classes — the app stores a term, not the days in it, so it counts who is on a running cohort's roster now.";

/* ── 3 · SITES ───────────────────────────────────────────────────────── */
function Sites({ figures }) {
  return (
    <div className="divide-y divide-line-soft">
      {figures.sites.map((site) => (
        <Figure
          key={site.id}
          id={`abn-site-${site.id}`}
          title={site.name}
          value={site.students}
          sub="nursing students"
          working={
            site.rows.length > 0 && <Working
              rows={site.rows}
              columns={[{ key: "value", label: "Students" }]}
              totals={{ value: site.students }}
              note={COUNTED_TODAY}
            />
          }
        >
          <p className="mt-1.5 whitespace-pre-line text-sm leading-[1.65] text-ink-2">
            {site.address || <span className="text-danger-500">No address yet</span>}
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            {site.administrator ? (
              <>Coordinator · <span className="text-ink-2">{site.administrator}</span></>
            ) : (
              <span className="text-danger-500">No coordinator yet</span>
            )}
          </p>
          {/* 🆕 An honest zero — a report whose program has no class running
              at this site today, as the Martin Stand-Alone PN does in the
              demo. Said, so 0 does not read as a counting fault. */}
          {site.rows.length === 0 && (
            <Muted>No {figures.report.name} cohort is running here right now.</Muted>
          )}
        </Figure>
      ))}
      <SetupLink href="#/setup/sites">A site, address or coordinator wrong?</SetupLink>
    </div>
  );
}

/* ── 9 · NURSING STUDENTS ────────────────────────────────────────────── */
function Students({ module, figures, values, onChange, readOnly }) {
  return (
    <div className="divide-y divide-line-soft">
      {figures.bands.map((band) => (
        <Figure
          key={band.band}
          id={`abn-band-${band.band}`}
          title={`Students in NUR ${band.band} or NUR ${band.band * 10} courses`}
          value={band.count}
          working={
            band.rows.length > 0 ? (
              <Working
                rows={band.rows}
                columns={[{ key: "value", label: "Students" }]}
                totals={{ value: band.count }}
                note={COUNTED_TODAY}
              />
            ) : null
          }
        >
          {/* 🟢 Honest zero. The curriculum teaches only 100- and 200-level
              nursing courses, so these two are 0 because nothing exists at
              that level — which is different from nobody being enrolled. */}
          {band.rows.length === 0 && <Muted>This curriculum has no NUR {band.band}-level courses.</Muted>}
        </Figure>
      ))}

      <AbnFields module={module} values={values} onChange={onChange} readOnly={readOnly} />
    </div>
  );
}

/* ── 10 · CURRICULUM ─────────────────────────────────────────────────── */
function Curriculum({ figures }) {
  const { taught, elective } = abnCourses(figures.report.id);
  const noDescriptions = taught.every((c) => !c.description);

  /* 🟢 ABN: every course except electives, then ONE last row — `ELEC`,
     `Humanities`, `Miscellaneous Electives`. Built here in their words so
     the table reads exactly like the entries she is about to type. */
  const rows = [
    ...taught.map((c) => ({ ...c, elec: false })),
    ...(elective
      ? [{ code: "ELEC", name: "Humanities", credits: elective.credits, theory: elective.theory, lab: elective.lab, description: "Miscellaneous Electives", elec: true }]
      : []),
  ];

  return (
    <div className="divide-y divide-line-soft">
      <div className="overflow-x-auto px-5 py-5">
        <table className="w-full min-w-[44rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={HEAD}>Course</th>
              <th scope="col" className={HEAD}>Title</th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>Credit</th>
              {/* TOTAL clock hours for the course — what ABN's form asks
                  for — not the weekly figure Setup stores (× 15 weeks). */}
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>Theory hrs</th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>Lab hrs</th>
              <th scope="col" className={[HEAD, "text-right"].join(" ")}>Clinical hrs</th>
              <th scope="col" className={HEAD}>Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code} className={["border-b border-line-soft", c.elec ? "bg-surface-sunk" : ""].join(" ")}>
                <td className={[CELL, "whitespace-nowrap font-mono text-sm text-ink"].join(" ")}>{c.code}</td>
                <td className={[CELL, "text-sm text-ink-2"].join(" ")}>
                  {c.name}
                  {c.elec && <span className="mt-0.5 block text-sm text-ink-muted">Last entry — all electives as one row</span>}
                </td>
                <td className={[NUM, "text-ink"].join(" ")}>{c.credits}</td>
                <td className={[NUM, "text-ink"].join(" ")}>{totalHours(c.theory)}</td>
                <td className={[NUM, "text-ink"].join(" ")}>{totalHours(c.lab)}</td>
                <td className={[NUM, "text-ink"].join(" ")}>{c.nursing ? totalHours(c.clinical) : "—"}</td>
                <td className={[CELL, "text-sm", c.description ? "text-ink-2" : "text-ink-muted"].join(" ")}>
                  {c.description || "On ABN’s form from last year"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* The one gap in Setup that ABN will notice. Said once, under the
            table, rather than as a dash nobody explains. */}
        {/* 🔴 Softened — Betty, question 1, 2026-09-28: "The course
            descriptions all remain from the previous year's report. So, I
            just make sure everything is correct." ABN's own form keeps them,
            so a blank here is not a blank on ABN's form — it is a
            description Setup does not hold yet. */}
        {noDescriptions && (
          <p className="mt-4 flex items-start gap-2 text-sm leading-[1.65] text-ink-2">
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint"><AlertIcon size={14} /></span>
            <span>No course has a description in Setup yet. ABN’s form keeps last year’s — check each one there.</span>
          </p>
        )}
      </div>
      <SetupLink href="#/setup/courses">A course, credit or hour wrong?</SetupLink>
    </div>
  );
}

/* ── 13 · GRADUATION RATE ────────────────────────────────────────────── */
function Graduation({ module, figures, values, onChange, readOnly }) {
  const g = figures.graduation;
  return (
    <div className="divide-y divide-line-soft">
      <Figure
        id="abn-graduation"
        title="Graduation rate"
        value={g.rate}
        unit={g.rate == null ? null : "%"}
        sub={g.rate == null ? null : `${g.onTime} of ${g.census}`}
        working={
          <Working
            rows={g.rows}
            columns={[
              { key: "census", label: "Started" },
              { key: "onTime", label: "Graduated on time" },
            ]}
            totals={{ census: g.census, onTime: g.onTime }}
            equation={`${g.onTime} ÷ ${g.census} = ${g.rate}%`}
          />
        }
      >
        <Muted>
          {figures.period.kind} · {figures.period.label}.{" "}
          {g.rate == null
            ? "No cohort finished inside this year."
            : `Cohorts that finished in the year, from the ${g.rows.length} that started them.`}
        </Muted>
      </Figure>

      <AbnFields module={module} values={values} onChange={onChange} readOnly={readOnly} />
    </div>
  );
}

/* ── 14 · JOB PLACEMENT RATE ─────────────────────────────────────────── */
function Placement({ module, figures, values, onChange, readOnly }) {
  const counts = { ...module, fields: module.fields.filter((f) => f.id !== "method") };
  const method = { ...module, fields: module.fields.filter((f) => f.id === "method") };
  const placement = placementRate(values, figures.graduates);

  const replied = Number(values.replied);
  const employed = Number(values.employed);
  const tooMany =
    values.replied != null && values.employed != null && employed > replied;

  return (
    <div className="divide-y divide-line-soft">
      {/* ── 🔴 WHICH SURVEY — Betty, question 9, 2026-09-28 ──────────────
          This band said the opposite until her answer: "six months after,
          not the one on graduation day". Betty: "For the most part, it has
          come from the graduation day survey … around a 5% response rate to
          job surveys … every nursing student who graduates is always offered
          a job." The six-month survey stays ACEN's (the graduated cohort's
          card); ABN's rate is graduation day. */}
      <div className="flex items-start gap-2.5 bg-surface-sunk px-5 py-4">
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint"><AlertIcon size={15} /></span>
        <p className="text-sm leading-[1.65] text-ink-2">
          From the survey graduates fill in on graduation day. The six-month
          email survey gets too few replies to give ABN a rate.
        </p>
      </div>

      <AbnFields module={counts} values={values} onChange={onChange} readOnly={readOnly} />

      <Figure
        id="abn-placement"
        title="Job placement rate"
        value={placement?.rate ?? null}
        unit={placement ? "%" : null}
        sub={placement ? `${placement.employed} of ${placement.over}` : null}
      >
        <Muted>
          {tooMany
            ? null
            : placement
              ? values.basis === "total"
                ? `Out of all ${figures.graduates} graduates this year.`
                : "Out of the graduates who replied."
              : "Worked out once both counts are in."}
        </Muted>
        {tooMany && (
          <p className="mt-1.5 flex items-start gap-2 text-sm text-danger-500">
            <span aria-hidden="true" className="mt-0.5 shrink-0"><AlertIcon size={14} /></span>
            Only {replied} replied, so no more than {replied} can be working.
          </p>
        )}
      </Figure>

      <AbnFields module={method} values={values} onChange={onChange} readOnly={readOnly} />
    </div>
  );
}

export default function AbnCounted({ module, year, reportId, values, onChange, readOnly = false }) {
  const figures = abnFigures(year, reportId);
  const props = { module, figures, values, onChange, readOnly };

  if (module.id === "sites") return <Sites {...props} />;
  if (module.id === "students") return <Students {...props} />;
  if (module.id === "curriculum") return <Curriculum {...props} />;
  if (module.id === "graduation") return <Graduation {...props} />;
  if (module.id === "placement") return <Placement {...props} />;
  return null;
}

/* Blocks Confirm the way a red field does — more working than replied is
   an impossible number, not a style of answer. */
export function countedProblem(module, values) {
  if (module.id !== "placement") return 0;
  return values.replied != null &&
    values.employed != null &&
    Number(values.employed) > Number(values.replied)
    ? 1
    : 0;
}

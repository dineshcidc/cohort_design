import { useState } from "react";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Button from "../../../components/ui/Button";
import {
  AlertIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "../../../components/icons";
/* ABN's renderer, shared on purpose: both reports ask a college the same
   kinds of question, and one renderer keeps them one product. */
import AbnFields, { fieldProblem } from "../abn/AbnFields";
import { acenYearRows } from "./acenYears";
import { generalSections, generalValues, blanksIn } from "./acenGeneral";
import {
  useAcenState,
  submissionFor,
  setGeneralField,
  confirmGeneral,
} from "./acenStore";

/* ============================================================================
   ACEN — SECTION 1: GENERAL INFORMATION · `#/reports/acen/2026/general`
   ----------------------------------------------------------------------------
   Betty sent the seventeen items ACEN's Section 1 asks (2026-09-25). They
   are the college's facts — who runs it, where it is, who accredits it, how
   many faculty — asked once a year, before the ADN and PN sections.

   🔑 ONE PAGE FOR THE COLLEGE, NOT ONE PER PROGRAMME TYPE. Putting these
   inside the ADN worksheet would ask for the CEO twice, and the two answers
   would one day disagree on a regulator's form.

   🔑 FOUR CARDS, EACH CONFIRMED. The ABN worksheet's rule: typing saves,
   Confirm means "I have checked this card", and editing takes the tick away.
   ACEN's own form asks "is this information correct?" of the CEO and the
   nurse administrator — the same idea, and why the cards are checked rather
   than merely filled.

   🔑 NOTHING HERE IS COUNTED. Unlike the programme worksheets, the app cannot
   work any of this out. A card starts from what the app already knows —
   Betty's three answers and Setup → Sites — and a blank is a question the
   college has not answered yet.

   🔑 AN ACCORDION — Dinesh, 2026-09-25: "it goes too scroll". Four cards
   and thirty-odd questions is a long page, and Betty works one card at a
   time anyway. The first card opens; the others show their title, their
   state and how many answers are still blank, so the page still says where
   the year stands without being opened. Confirming a card closes it and
   opens the next one still to check — the order she would scroll in.

   ⚠️ A SENT YEAR IS READ-ONLY. ACEN takes one submission; the answers that
   went are the ones on the archive, and this page shows them without
   controls.
   ========================================================================= */

function StateChip({ confirmed }) {
  return confirmed ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-action-edge bg-action-wash px-2.5 py-0.5 text-label font-medium text-action">
      <CheckCircleIcon size={13} />
      Checked
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-line-strong bg-surface px-2.5 py-0.5 text-label text-ink-muted">
      To check
    </span>
  );
}

/* ── HOW MANY CARDS ARE CHECKED — A SMALL RING, NOT A BAND ───────────────
   Dinesh, 2026-09-25: "no need full width card — move to the right side,
   just text or a small circle". A full-width strip for two numbers pushed the
   first card down the page; beside the title it is read in the same glance
   as the title, which is when it is useful.

   Two strokes on one circle: the track, then the checked share over it.
   `pathLength` = 100 so the dash maths is a percentage, not a circumference. */
function ProgressRing({ done, total }) {
  const pct = total > 0 ? (done / total) * 100 : 0;
  return (
    <div className="flex shrink-0 items-center gap-3">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="-rotate-90">
        <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" className="stroke-line" />
        {/* Not drawn at zero: a round cap on a zero-length stroke still
            paints a dot, which read as one card already checked. */}
        {done > 0 && (
        <circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${pct} 100`}
          className="stroke-action transition-[stroke-dasharray] duration-panel ease-out-soft"
        />
        )}
      </svg>
      <p className="text-sm leading-tight">
        <span className="block font-mono font-semibold tabular-nums text-ink">
          {done} of {total}
        </span>
        <span className="text-ink-muted">cards checked</span>
      </p>
    </div>
  );
}

function SectionCard({ index, section, values, confirmed, readOnly, open, onToggle, onChange, onConfirm }) {
  const blanks = blanksIn(section, values);
  const problem = section.fields.some((f) => fieldProblem(f, values[f.id]));
  const assumed = section.fields.some((f) => f.assumed);
  const bodyId = `acen-general-${section.id}`;

  return (
    <article
      className={[
        "overflow-hidden rounded-lg border bg-surface transition-colors duration-quick ease-out-soft",
        open ? "border-line-strong" : "border-line hover:border-line-strong",
      ].join(" ")}
    >
      {/* ── THE HEADER IS THE TOGGLE ─────────────────────────────────────
          The whole strip, not a chevron in the corner — a 16px glyph is a
          hard thing to hit, and the title is what a reader points at. `h2`
          wraps the button so the page keeps its heading outline. */}
      <h2>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={bodyId}
          className={[
            "group flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-5 py-4 text-left",
            "bg-surface-sunk transition-colors duration-quick ease-out-soft hover:bg-surface-alt",
            open ? "border-b border-line" : "",
            "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
          ].join(" ")}
        >
          {/* The number is the card's place on this page. ACEN's item
              numbers came off the header on 2026-09-25 (Dinesh: "no need") —
              the title says what the card is, and the sheet still carries
              them where a line is matched to a box on ACEN's form. */}
          <span className="font-mono text-sm tabular-nums text-ink-faint">{index}</span>
          <span className="text-h3 text-ink">{section.title}</span>

          <span className="ml-auto flex items-center gap-3">
            {/* Closed, the card still says what is left — the reason a closed
                card is safe to leave closed. */}
            {!open && !confirmed && !readOnly && blanks.length > 0 && (
              <span className="text-data text-ink-muted">{blanks.length} blank</span>
            )}
            <StateChip confirmed={Boolean(confirmed)} />
            <ChevronDownIcon
              size={18}
              className={[
                "shrink-0 transition-transform duration-quick ease-out-soft",
                open ? "rotate-180 text-ink-2" : "text-ink-faint group-hover:text-ink-2",
              ].join(" ")}
            />
          </span>
        </button>
      </h2>

      {open && (
      <div id={bodyId}>

      {/* ⚠️ Said once per card, not beside every option list: the lists are
          ours, and the one thing a reader needs is to know which ones. */}
      {assumed && !readOnly && (
        <p className="flex items-start gap-2 border-b border-line-soft px-5 py-3 text-sm leading-[1.65] text-ink-muted">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-faint">
            <AlertIcon size={14} />
          </span>
          Some choices here are our reading of ACEN&rsquo;s list. If their form
          offers different wording, pick the closest and tell us.
        </p>
      )}

      <AbnFields
        module={{ id: `acen-${section.id}`, fields: section.fields }}
        values={values}
        onChange={(fieldId, value) => onChange(section.id, fieldId, value)}
        readOnly={readOnly}
      />

      {!readOnly && (
        <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line bg-surface-sunk px-5 py-3.5">
          <p className="text-sm text-ink-muted">
            {confirmed
              ? "Checked. Changing an answer takes the tick away."
              : blanks.length > 0
                ? `${blanks.length} still blank.`
                : "Everything is answered — check it and confirm."}
          </p>
          {!confirmed && (
            <Button
              variant="action"
              icon={CheckCircleIcon}
              className="h-9"
              disabled={blanks.length > 0 || problem}
              onClick={() => onConfirm(section.id)}
            >
              Confirm
            </Button>
          )}
        </footer>
      )}
      </div>
      )}
    </article>
  );
}

export default function AcenGeneralPage({ year }) {
  const reportYear = Number(year);
  const state = useAcenState();
  const known = acenYearRows().some((row) => row.year === reportYear);
  /* Which cards are open. The first, on arrival — Dinesh's call. Several may
     be open at once: a reader comparing two cards should not have one shut
     on them. */
  const [openIds, setOpenIds] = useState(() => ["institution"]);
  const toggle = (id) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  if (!known || Number.isNaN(reportYear)) {
    return (
      <div className="rounded-lg border border-line bg-surface px-5 py-8">
        <p className="text-sm text-ink-2">
          There is no ACEN report for {year}.
        </p>
        <a
          href="#/reports/acen"
          className="mt-2 inline-block text-sm text-action underline-offset-2 hover:underline"
        >
          Back to the ACEN report list
        </a>
      </div>
    );
  }

  const sections = generalSections();
  const { values, confirmed, fromLastYear } = generalValues(state, reportYear);
  const sent = submissionFor(state, reportYear);
  const done = sections.filter((s) => confirmed[s.id]).length;

  /* `values` rides along on every write, so the first edit to a fresh year
     writes the whole draft in with it — see `setGeneralField`. */
  const change = (sectionId, fieldId, value) =>
    setGeneralField(reportYear, sectionId, fieldId, value, values);
  /* Confirm closes the card and opens the next one still to check, so the
     work moves down the page without a scroll. */
  const confirm = (sectionId) => {
    confirmGeneral(reportYear, sectionId, values);
    const next = sections.find((s) => s.id !== sectionId && !confirmed[s.id]);
    setOpenIds((ids) => [
      ...ids.filter((x) => x !== sectionId),
      ...(next && !ids.includes(next.id) ? [next.id] : []),
    ]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
        <Breadcrumbs
          items={[
            { label: "ACEN Annual Report", href: "#/reports/acen" },
            { label: `${reportYear} · General information` },
          ]}
        />

        <h1 className="mt-3 text-h1 font-bold text-ink">
          {reportYear} Annual Report
        </h1>

        <p className="mt-1.5 text-sm text-ink-2">
          <span className="font-medium text-ink">General information</span>
          <span className="text-ink-muted">
            {" — "}Section 1 of ACEN&rsquo;s form. About the college, filled in
            once for both programme types.
          </span>
        </p>
        {fromLastYear && !sent && (
          <p className="mt-1 text-sm text-ink-muted">
            Last year&rsquo;s answers are filled in — check each card.
          </p>
        )}
      </div>

      {!sent && <ProgressRing done={done} total={sections.length} />}
      </div>

      {/* ── A SENT YEAR SAYS SO, AND STOPS ─────────────────────────────────
          The one band this page keeps: it changes what the page IS. */}
      {sent && (
        <div className="flex items-start gap-2.5 rounded-lg border border-action-edge bg-action-wash px-5 py-4">
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-action">
            <CheckCircleIcon size={16} />
          </span>
          <p className="text-sm font-medium text-action">
            {reportYear} has been sent. These are the answers that went, and
            they can no longer be changed.
          </p>
        </div>
      )}

      <div className="mt-3 flex flex-col gap-shell">
        {sections.map((section, i) => (
          <SectionCard
            key={section.id}
            index={i + 1}
            section={section}
            values={values}
            confirmed={confirmed[section.id]}
            readOnly={Boolean(sent)}
            open={openIds.includes(section.id)}
            onToggle={() => toggle(section.id)}
            onChange={change}
            onConfirm={confirm}
          />
        ))}
      </div>

      {/* The next step, as on the programme worksheets: a link at the foot,
          because nothing on this page is submitted. */}
      <div className="rounded-lg border border-line bg-surface px-5 py-4">
        <a
          href={sent ? `#/reports/acen/archive/${reportYear}` : `#/reports/acen/${reportYear}/preview`}
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-action underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {sent
            ? `See what was sent for ${reportYear}`
            : "The whole report on one sheet, ready to copy into ACEN’s form"}
          <span
            aria-hidden="true"
            className="transition-transform duration-quick ease-out-soft group-hover:translate-x-0.5"
          >
            <ChevronRightIcon size={14} />
          </span>
        </a>
      </div>
    </div>
  );
}

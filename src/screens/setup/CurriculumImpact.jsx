import { AlertIcon } from "../../components/icons";
import { curriculumLabel } from "./curriculumEdit";

/* ============================================================================
   #46 — WHAT THIS EDIT WILL DO, SAID BEFORE IT IS DONE
   ----------------------------------------------------------------------------
   The body of the confirmation dialog, and the reason #46 is a flow rather
   than a form.

   ── WHY IT EXISTS ───────────────────────────────────────────────────────
   Every other Setup form edits a RECORD: #45 a programme's name, #48 a
   course's credit hours, #50 a site's address. Get one wrong and you fix the
   record.

   A curriculum is not a record. It is the input four screens and two
   regulators compute FROM, so a wrong one is not a wrong field — it is a
   Tracker grid with a missing column, a completion rate answered against a
   programme nobody took, and an ABN submission that does not match what was
   taught. None of that is visible from a table of four rows, and all of it is
   visible the moment somebody asks.

   So this says it out loud, in the two seconds before the save.

   ── 🆕 IT MOVED INTO A DIALOG — 2026-09-15, Dinesh ──────────────────────
   This was a sticky bar pinned to the foot of #44 while edit mode was open,
   carrying the findings AND the Save button. Dinesh's redesign put the editor
   on its own page per semester, with the consequences in a confirmation popup
   instead: "once add panna, apram enna nadakkum-nu oru confirmation popup-la
   thelivaa admin-ku sollanum, after that save."

   That is better than what it replaced, and not only because it is calmer. A
   bar that is always on screen is a bar that stops being read by the third
   edit — it is furniture. A dialog appears exactly once, at the one moment
   the reader has a decision in front of them, and it cannot be scrolled past.
   The page behind it keeps a plain change count, which is status; this is the
   argument.

   ── TWO REGISTERS, NOT FIVE ALERTS ──────────────────────────────────────
   Five findings stacked as five `Alert`s would be a wall of tinted boxes, and
   in a product whose entire colour budget is spent on student status that
   reads as an emergency rather than as a summary.

   So there are exactly two registers:

     a LIST     the findings somebody has to DECIDE about — an exit point that
                disappears, a course left in no programme, an empty semester.
                One warn-toned block, however many lines.

     a SENTENCE everything that simply FOLLOWS — grid columns, the credit
                total, the graduated cohorts that stay where they are. Plain
                text, joined, because these are consequences to be aware of
                rather than choices to make.

   A person who reads only the first line of each still knows whether to stop.
   ========================================================================= */

/* The exit point in a sentence, and there are three of them because there are
   three ways it moves. Worth writing out rather than templating: "gains an
   exit point" and "loses its exit point" are not the same news, and a reader
   deciding whether to press Save has to know which one they are looking at. */
function exitSentence(e) {
  const where = e.mine ? "" : `${e.label}, which you are not editing: `;

  if (e.was && !e.now) {
    return `${where}students can no longer stop after semester ${e.was.afterSemester} and leave qualified — those semesters are no longer the whole ${curriculumLabel(e.was.programme)} programme.`;
  }
  if (!e.was && e.now) {
    return `${where}students can now stop after semester ${e.now.afterSemester} and leave qualified — those semesters become the whole ${curriculumLabel(e.now.programme)} programme.`;
  }
  return `${where}the exit point moves from semester ${e.was.afterSemester} to semester ${e.now.afterSemester}.`;
}

export function findingsOf(impact) {
  const out = [];

  /* Exit points first, and every one of them, including the ones on other
     programmes — that is the finding this panel was built for. */
  for (const e of impact.exits) {
    out.push({
      key: `exit-${e.key}`,
      text: exitSentence(e),
      /* The licensure line their document attaches to a semester NUMBER, left
         on screen after the exit point that made it true has gone. */
      note: e.strandedNote
        ? `Semester ${e.was.afterSemester} would still read “${e.strandedNote}”`
        : null,
    });
  }

  if (impact.orphans.length > 0) {
    out.push({
      key: "orphans",
      text: `${impact.orphans.join(", ")} would be left in no programme — still in the catalogue, taught by nobody.`,
      note: null,
    });
  }

  for (const n of impact.emptySemesters) {
    out.push({
      key: `empty-${n}`,
      text: `Semester ${n} would have no courses, but still counts toward the advertised length.`,
      note: null,
    });
  }

  return out;
}

function Finding({ children }) {
  return (
    <li className="flex gap-2 text-data text-warn-600/90">
      <span aria-hidden="true" className="mt-1.5 text-warn-600">
        <span className="block size-1 rounded-full bg-current" />
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

export default function CurriculumImpact({ impact }) {
  const findings = findingsOf(impact);

  /* ── THE CONSEQUENCES ─────────────────────────────────────────────────
     True, worth knowing, and not a decision. */
  const follows = [];

  if (impact.columns.changed) {
    follows.push(
      impact.inFlight === 0
        ? `the tracker grid, ${impact.columns.before} → ${impact.columns.after} columns (no cohort in progress)`
        : `the tracker grid, ${impact.columns.before} → ${impact.columns.after} columns, for ${impact.inFlight} cohort${impact.inFlight === 1 ? "" : "s"} and ${impact.students} students`,
    );
  }

  if (impact.credits.before !== impact.credits.after) {
    follows.push(
      `credits to graduate, ${impact.credits.before} → ${impact.credits.after} — ACEN’s completion rate divides by this`,
    );
  }

  if (impact.graduated > 0) {
    follows.push(
      `${impact.graduated} graduated cohort${impact.graduated === 1 ? "" : "s"} stay on the version ${impact.graduated === 1 ? "it" : "they"} took`,
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* ── WHAT CHANGED, IN THE COURSES' OWN WORDS ──────────────────────
          The dialog opens with the edit itself rather than with its
          consequences. A reader who pressed Save by mistake has to be able to
          recognise that in one line, before being asked to weigh anything. */}
      <ul className="flex flex-col gap-1.5 rounded-field border border-line bg-surface-sunk px-3.5 py-3">
        {impact.diff.map((s) => (
          <li key={s.semester} className="flex flex-wrap gap-x-3 gap-y-1">
            <span className="w-[86px] shrink-0 text-data text-ink-muted">
              Semester {s.semester}
            </span>
            <span className="flex min-w-0 flex-wrap gap-x-3 gap-y-1">
              {/* ⚠️ No green on the `+` and no red on the `−`. `index.css`
                  spends green and red on student STATUS, where they mean
                  something is happening to somebody; an addition is not good
                  news and a removal is not an error. The signs carry it. */}
              {s.added.map((code) => (
                <span key={`a-${code}`} className="font-mono text-data text-ink">
                  + {code}
                </span>
              ))}
              {s.removed.map((code) => (
                <span key={`r-${code}`} className="font-mono text-data text-ink">
                  &minus; {code}
                </span>
              ))}
              {s.reordered && (
                <span className="text-data text-ink-muted">reordered</span>
              )}
            </span>
          </li>
        ))}
      </ul>

      {findings.length > 0 && (
        <div className="rounded-field border border-warn-500/25 bg-warn-50 p-3.5">
          <p className="flex items-center gap-2 text-sm font-semibold text-warn-600">
            <AlertIcon size={16} />
            {findings.length === 1
              ? "One thing to weigh before you save"
              : `${findings.length} things to weigh before you save`}
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {findings.map((f) => (
              <Finding key={f.key}>
                {f.text}
                {f.note && (
                  <span className="mt-1 block text-warn-600/75">{f.note}</span>
                )}
              </Finding>
            ))}
          </ul>
        </div>
      )}

      {follows.length > 0 && (
        <p className="text-data text-ink-muted">
          <span className="text-ink-2">This also moves</span>{" "}
          {follows.join(" · ")}.
        </p>
      )}
    </div>
  );
}

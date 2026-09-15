import { useState } from "react";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import SiteFormDialog from "./SiteFormDialog";
import { EyeIcon, EditIcon, TrashIcon } from "../../components/icons";
import { siteRows } from "./sites";

/* ============================================================================
   SCREEN #49 — SITES LIST
   ----------------------------------------------------------------------------
   The last screen in Setup, and the smallest: two rows, four fields, opened
   once a year.

   ── WHAT IT IS FOR ──────────────────────────────────────────────────────
   Not "managing sites". The college has two campuses and is not about to
   acquire a third — what this screen actually does is answer one question, in
   the weeks before a submission:

     🔑 can we file the ABN annual report, and if not, what is missing?

   The Board asks four things about each institutional site. One of them we
   compute. The other three somebody has to have typed in — so a blank has to
   read as OWED rather than as nothing to say, which is why an empty cell is
   written out as "Not set" instead of left empty.

   ── COLUMN WIDTHS ARE DECLARED, NOT LEFT TO THE CONTENT ─────────────────
   🆕 2026-09-15, Dinesh: "make all widths correctly even."

   A `<colgroup>`, and it is doing real work rather than tidying. `table-auto`
   sizes columns from whatever happens to be IN them, so this table's shape
   moved with its data: an address of two short lines gave Administrator half
   the table, and a longer one took it back. Two sites rendered at two
   different shapes, and adding a third would have moved both.

   Declared percentages plus `table-fixed` mean the header row is the layout —
   the columns stay put whatever a person types at #50, which is what makes a
   table readable as a table rather than as five stacked lists.

   ── AND THE ROW NO LONGER SWALLOWS THE CLICK ────────────────────────────
   🆕 It used to be #43's idiom: an invisible layer stretched over the row so
   the whole thing opened the form. That has to go the moment there is an
   ACTION COLUMN, because a row that does one thing and three icons that do
   three things is a row where two of the icons are unreachable by anybody who
   clicks slightly wide of them. The actions are the actions.

   ── THREE OF THEM, AND THE THIRD ONE IS HONEST ──────────────────────────
     👁  view    the record, read-only — the one thing the row cannot show is
                 the address in full when it wraps, and a form you might edit
                 by accident is the wrong place to read
     ✏️  edit    #50
     🗑  delete  ⚠️ and it usually REFUSES. A site with students on its roster
                 cannot be removed: Martin carries 98 of them across 4 cohorts
                 in progress, and deleting it would leave every one of those
                 records pointing at a campus that no longer exists.

   That third one is the decision worth recording. Hiding the control would
   send a Director hunting for a delete that is not there; enabling it would
   be a destructive action the product cannot honour. Present, and explaining
   itself once, answers the question properly — and a newly added site really
   can be deleted, so the working path is one "New site" away.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2.5 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-3.5 align-top";

/* A field ABN asks for that nobody has filled in. Written out rather than left
   blank — an empty cell reads as "nothing to say here", the words read as
   "this is owed".

   In the muted ink this codebase already uses for a zero, not in a warn tone:
   two rows of red would make a Setup screen look broken on every visit, which
   is the mistake #43's removed Alert was making. */
function NotSet({ what }) {
  return (
    <span className="text-data text-ink-faint">
      Not set<span className="sr-only"> — {what} missing</span>
    </span>
  );
}

function Action({ label, onClick, tone = "quiet", children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className={[
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-md",
        "transition-colors duration-quick ease-out-soft",
        "focus-visible:shadow-focus-ring focus-visible:outline-none",
        tone === "danger"
          ? "text-ink-muted hover:bg-danger-50 hover:text-danger-600"
          : "text-ink-muted hover:bg-surface-alt hover:text-action",
      ].join(" ")}
    >
      <span className="sr-only">{label}</span>
      {children}
    </button>
  );
}

export default function SitesListPage() {
  const rows = siteRows();

  /* `{ mode, id }`, one piece of state for all three doors into a dialog —
     the same shape #43 and #47 use for their two. `mode` rather than three
     booleans, because exactly one of them can ever be open. */
  const [open, setOpen] = useState(null);

  const active = open?.id ? rows.find((r) => r.id === open.id) : null;
  const incomplete = rows.filter((r) => r.missing.length > 0);

  return (
    <div className="flex flex-col gap-shell">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">Sites</h1>
          {/* ⚠️ A SENTENCE THAT CHANGES, not a description of the page. Once
              every site is filled in it reads as a plain statement of fact;
              until then it is the only line on the screen that says the annual
              report cannot be filed yet. A static subtitle would have needed a
              banner underneath it to say the same thing, and #43 just lost one
              of those for good reason. */}
          <p className="mt-1 text-sm text-ink-muted">
            Where the college teaches. The Board of Nursing asks for each site
            by name, with its address, administrator and student count, once a
            year
            {incomplete.length > 0 ? (
              <>
                {" "}
                —{" "}
                <span className="text-ink-2">
                  {incomplete.length === rows.length
                    ? incomplete.length === 1
                      ? "and this one is not ready"
                      : "and none of them is ready"
                    : `and ${incomplete.length} of ${rows.length} is not ready`}
                </span>
                .
              </>
            ) : (
              "."
            )}
          </p>
        </div>

        <Button variant="create" onClick={() => setOpen({ mode: "edit", id: null })}>
          New site
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
            {/* The layout, declared once. See the note in the header. */}
            <colgroup>
              <col className="w-[16%]" />
              <col className="w-[30%]" />
              <col className="w-[24%]" />
              <col className="w-[14%]" />
              <col className="w-[16%]" />
            </colgroup>

            <thead>
              <tr className="border-b border-line bg-surface-sunk">
                <th scope="col" className={HEAD}>
                  Site
                </th>
                <th scope="col" className={HEAD}>
                  Address
                </th>
                <th scope="col" className={HEAD}>
                  Administrator
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Students
                </th>
                <th scope="col" className={[HEAD, "text-right"].join(" ")}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-line-soft transition-colors duration-quick ease-out-soft last:border-b-0 hover:bg-surface-sunk"
                >
                  <td className={CELL}>
                    <span className="block text-sm font-medium text-ink">
                      {row.name}
                    </span>
                  </td>

                  <td className={CELL}>
                    {row.address ? (
                      /* `whitespace-pre-line`, because an address is written
                         the way it is posted — the line breaks a person typed
                         at #50 are part of it. */
                      <span className="block whitespace-pre-line text-data text-ink-2">
                        {row.address}
                      </span>
                    ) : (
                      <NotSet what="address" />
                    )}
                  </td>

                  <td className={CELL}>
                    {row.administrator ? (
                      <span className="text-sm text-ink-2">
                        {row.administrator}
                      </span>
                    ) : (
                      <NotSet what="administrator" />
                    )}
                  </td>

                  {/* The one figure on this screen nobody can type.
                      `tabular-nums` so two counts of different widths still
                      line up, which is what a reader is comparing. */}
                  <td className={[CELL, "text-right"].join(" ")}>
                    <span className="font-mono text-sm tabular-nums text-ink">
                      {row.students}
                    </span>
                  </td>

                  <td className={[CELL, "text-right"].join(" ")}>
                    <span className="inline-flex items-center gap-0.5">
                      <Action
                        label={`View ${row.name}`}
                        onClick={() => setOpen({ mode: "view", id: row.id })}
                      >
                        <EyeIcon size={16} />
                      </Action>
                      <Action
                        label={`Edit ${row.name}`}
                        onClick={() => setOpen({ mode: "edit", id: row.id })}
                      >
                        <EditIcon size={16} />
                      </Action>
                      <Action
                        label={`Delete ${row.name}`}
                        tone="danger"
                        onClick={() => setOpen({ mode: "delete", id: row.id })}
                      >
                        <TrashIcon size={16} />
                      </Action>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFormDialog
        open={open?.mode === "view" || open?.mode === "edit"}
        mode={open?.mode === "view" ? "view" : "edit"}
        siteId={open?.id ?? null}
        onClose={() => setOpen(null)}
        onEdit={() => setOpen({ mode: "edit", id: open?.id ?? null })}
      />

      {/* ── DELETE ────────────────────────────────────────────────────────
          Two dialogs in one, because they are two answers to the same press
          and a reader should not have to work out which they got. The site
          with students gets a refusal that says what would have to happen
          first; an unused one gets an ordinary confirmation. */}
      <Dialog
        open={open?.mode === "delete"}
        onClose={() => setOpen(null)}
        title={active ? `Delete ${active.name}?` : "Delete site"}
        showClose={false}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="create" icon={null} onClick={() => setOpen(null)}>
              {active && active.students > 0 ? "Close" : "Keep it"}
            </Button>
            {active && active.students === 0 && (
              <Button variant="action" icon={null} onClick={() => setOpen(null)}>
                Delete site
              </Button>
            )}
          </div>
        }
      >
        {active &&
          (active.students > 0 ? (
            <div className="flex flex-col gap-3 text-sm text-ink-2">
              <p>
                {active.name} cannot be deleted. It carries{" "}
                <span className="font-medium text-ink">
                  {active.students} nursing students
                </span>{" "}
                across {active.cohorts} cohort
                {active.cohorts === 1 ? "" : "s"} in progress, and every one of
                those records names this site.
              </p>
              <p className="text-ink-muted">
                A site can be removed once nothing points at it — when its last
                cohort has graduated, or its cohorts have been moved to another
                campus.
              </p>
            </div>
          ) : (
            <p className="text-sm text-ink-2">
              No cohort or student names {active.name}, so removing it changes
              nothing else. It will stop being offered when a cohort is created.
            </p>
          ))}
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import Button from "../../components/ui/Button";
import UserFormDialog from "./UserFormDialog";
import DeactivateUserDialog from "./DeactivateUserDialog";
import { BanIcon, CheckCircleIcon, EditIcon } from "../../components/icons";
import { useProfile } from "../../config/profile";
import { prettySignIn, userRows } from "./users";

/* ============================================================================
   SCREEN #53 — USERS & ACCESS
   ----------------------------------------------------------------------------
   Four rows, and it stays four rows: "Around 4 internal staff. Nobody else."

   ── 🔴 THE HEADER LINE IS THE MOST IMPORTANT THING ON THE SCREEN ────────
   🔑 A role grants nothing. Client Q9a, in Betty's own words: "same level of
   access." `session.js` records the consequence — role is display-only, and
   the role-based landing screen was cancelled on the same answer.

   A list with a ROLE column looks exactly like an access-control screen. It is
   not one, and a reader who assumes it is will believe a secretary is limited
   when they are not. So the line under the title says what this list is before
   the columns get a chance to imply something else. `UserFormDialog` says it
   again at the one moment a role is CHOSEN, which is the other moment the
   wrong belief can form.

   ── TWO ACTIONS, NOT THREE ──────────────────────────────────────────────
   #49 Sites carries view · edit · delete. This carries edit · deactivate, and
   both differences are deliberate:

     no EYE     a site's address wraps to three lines and the row cannot hold
                it, so the eye earns its place there. Here every fact about a
                person — name, email, role, status, last sign-in — is already
                on the row. An eye would open a dialog repeating the row back.

     no BIN     🔑 deactivation is not deletion, and a bin would promise
                something this product must never do. A secretary who entered
                two years of grades is named on every one of those changes;
                removing the account orphans that history. #56 holds the full
                argument.

   ── AND YOUR OWN ROW CANNOT BE DEACTIVATED ──────────────────────────────
   ⚠️ Not drawn at all, rather than drawn and refused. A control that exists to
   say no is a press somebody wastes and a confirmation they have to read to
   find out it was never available. The row says "You" beside the name, which
   is both the reason and the reminder.

   The same row still EDITS, because renaming yourself is ordinary — and it
   reaches the same live store #57 writes to, so the two never disagree.

   ── NO SEARCH, NO FILTER, NO SORT ───────────────────────────────────────
   Four rows. #43 says the same about five, #47 about fifteen, #49 about two.
   ========================================================================= */

const HEAD =
  "whitespace-nowrap px-4 py-2.5 text-micro font-medium uppercase text-ink-muted";
const CELL = "px-4 py-3.5 align-middle";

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

/* Active and deactivated, and neither is a student status.

   ⚠️ NO STATUS TOKENS HERE. `index.css` reserves the eight `st-*` fills to
   what is happening to a STUDENT, and a person's sign-in is not one of those
   things — a deactivated secretary in `st-withdrew-fill` would put a student's
   yellow on a member of staff. Ink weight carries it instead, which is also
   the honest hierarchy: three of these rows are unremarkable and one is not. */
function Status({ active }) {
  return active ? (
    <span className="text-sm text-ink-2">Active</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
      <span aria-hidden="true" className="block size-1.5 rounded-full bg-ink-faint" />
      Deactivated
    </span>
  );
}

export default function UsersListPage() {
  const profile = useProfile();
  const rows = userRows(profile);

  const [editing, setEditing] = useState(null);
  const [confirming, setConfirming] = useState(null);

  return (
    <div className="flex flex-col gap-shell">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-h1 font-bold text-ink">Users &amp; Access</h1>
          {/* ✂️ CUT FROM THREE SENTENCES TO ONE — Dinesh, 2026-09-15.

              What went: "What this list controls is whether somebody can sign
              in at all, and 1 cannot" — the Status column says both halves of
              that, per row, which is where a reader wants it.

              🔴 WHAT STAYED IS THE WHOLE POINT, and it is not shortenable
              past this. A role grants nothing (Client Q9a, "same level of
              access"), so a reader who takes this list for an access-control
              screen will believe a secretary is limited when they are not.
              The clause after the dash is the EVIDENCE for the claim before
              it; drop that and "not a permission" is an assertion nobody has
              a reason to trust. */}
          <p className="mt-1 text-sm text-ink-muted">
            Everyone who can sign in.{" "}
            <span className="text-ink-2">A role is a job title</span>, not a
            permission — all staff reach every screen.
          </p>
        </div>

        <Button variant="create" onClick={() => setEditing({ id: null })}>
          Add person
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
            {/* Declared, not left to the content — the same reason #49 carries
                a colgroup: a long name or a long email would otherwise decide
                the shape of the table, and it would move as people change. */}
            <colgroup>
              {/* Back to five, and back to 760px, when "What they do" came
                  out again — see the note on that column's removal. */}
              <col className="w-[34%]" />
              <col className="w-[24%]" />
              <col className="w-[12%]" />
              <col className="w-[18%]" />
              <col className="w-[12%]" />
            </colgroup>

            <thead>
              <tr className="border-b border-line bg-surface-sunk">
                <th scope="col" className={HEAD}>
                  Person
                </th>
                <th scope="col" className={HEAD}>
                  Role
                </th>
                <th scope="col" className={HEAD}>
                  Status
                </th>
                <th scope="col" className={HEAD}>
                  Last sign-in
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
                  className={[
                    "border-b border-line-soft transition-colors duration-quick ease-out-soft last:border-b-0 hover:bg-surface-sunk",
                    /* A deactivated account is not an error and is not
                       greyed out — it is a row you still have to be able to
                       read, and act on. The state is in the Status column,
                       in words. */
                  ].join(" ")}
                >
                  <td className={CELL}>
                    <span className="flex items-center gap-3">
                      {/* ── 🆕 THE MONOGRAM ────────────────────────────────
                          `profile.js` has carried `initials` since #57 and
                          said, in as many words, that nothing rendered them
                          and that "they are part of the shape #53–56 will
                          read when Users & Access lands". This is that
                          screen, and `initialsFor` is exported for it rather
                          than a second copy of the rule living here.

                          🔑 It is what gives this table something to LOOK at.
                          Four rows of name-over-email is four rows of grey
                          text; a column of monograms down the left edge is a
                          spine the eye can travel, and it is the difference
                          between a list and a team.

                          ⚠️ NOT `Avatar`. That component is one illustrated
                          figure — the same drawing for every person — so four
                          of them would say "four people" and nothing else.
                          Initials say WHICH four.

                          And the colour carries the state: azure while the
                          account works, plain grey when it does not. With the
                          Status column beside it that is two signals for one
                          fact, which is what `index.css` asks for. */}
                      <span
                        aria-hidden="true"
                        className={[
                          "inline-flex size-9 shrink-0 items-center justify-center rounded-full",
                          "text-label font-semibold",
                          row.active
                            ? "bg-action-wash text-action ring-1 ring-action-edge ring-inset"
                            : "bg-surface-alt text-ink-muted ring-1 ring-line ring-inset",
                        ].join(" ")}
                      >
                        {row.initials}
                      </span>

                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-sm font-medium text-ink">
                            {row.name}
                          </span>
                          {row.you && (
                            /* Both the reason the deactivate control is
                               missing from this row, and a reminder of whose
                               account is whose — Betty's own name is the one
                               she is least likely to read. */
                            <span className="rounded-sm bg-action-wash px-1.5 py-0.5 text-micro font-medium uppercase text-action">
                              You
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block truncate text-data text-ink-muted">
                          {row.email}
                        </span>
                      </span>
                    </span>
                  </td>

                  <td className={CELL}>
                    <span className="block text-sm text-ink-2">{row.role}</span>
                  </td>

                  {/* 🗑️ A "What they do" column stood here for one pass on
                      2026-09-15 and came out again the same afternoon —
                      Dinesh: "for now remove." The clause repeated down every
                      row of a shared role, which is the cost of deriving a
                      column from another column, and four rows did not have
                      enough variety to pay it.

                      ⚠️ `ROLES[].does` IS KEPT, unrendered, and that is a
                      deliberate reversal of the rule invoked an hour earlier
                      when the legend went ("a field nothing shows is the
                      field that goes stale"). It was deleted then, and had to
                      be written again within the hour — so the lesson taken
                      is the more useful one: do not delete DATA on a LAYOUT
                      decision. "For now" is what Dinesh said, and keeping the
                      three sentences costs nothing but a field nobody reads.
                      `users.js` carries the same note. */}
                  <td className={CELL}>
                    <Status active={row.active} />
                  </td>

                  <td className={CELL}>
                    {row.you ? (
                      /* "Now" in a column of history reads as a value nobody
                         can use. The row already says this is you. */
                      <span className="text-data text-ink-faint">
                        Signed in now
                      </span>
                    ) : (
                      <span className="text-data text-ink-2">
                        {prettySignIn(row.lastSignIn) ?? "Never"}
                      </span>
                    )}
                  </td>

                  <td className={[CELL, "text-right"].join(" ")}>
                    <span className="inline-flex items-center gap-0.5">
                      <Action
                        label={`Edit ${row.name}`}
                        onClick={() => setEditing({ id: row.id })}
                      >
                        <EditIcon size={16} />
                      </Action>

                      {/* ⚠️ Absent on your own row — see the header. */}
                      {!row.you &&
                        (row.active ? (
                          <Action
                            label={`Deactivate ${row.name}`}
                            tone="danger"
                            onClick={() => setConfirming(row)}
                          >
                            <BanIcon size={16} />
                          </Action>
                        ) : (
                          <Action
                            label={`Give ${row.name} access again`}
                            onClick={() => setConfirming(row)}
                          >
                            <CheckCircleIcon size={16} />
                          </Action>
                        ))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 🗑️ THE ROLE LEGEND STOOD HERE — removed 2026-09-15 ─────────────
          Three cards under the table: a category eyebrow, a role name, a
          duties sentence and a headcount. Dinesh: "this looks very worst."

          🔑 And no amount of styling was going to save it, because the
          problem was what was in it. They were THREE PARAGRAPHS IN THREE
          BOXES, and a card in this product is a shape that carries a NUMBER —
          #44's four figures, #43's semester strip, #49's student count. Put
          prose in that shape and you get the weakest object on the page: a
          box with nothing to look at, sitting under a table that has
          everything to look at.

          So the block is gone and the part worth keeping moved INTO the
          table:

            area     onto the Role cell, as a second line under the title.
                     That is where a reader meets the question "what is
                     Program administration?" — not at the foot of a page
                     they may never scroll to
            duties   deleted. A sentence describing the job of four
                     colleagues who have worked together for years is the
                     definition of a line nobody reads twice, and the header
                     already carries the only sentence about roles that
                     matters: they are not permissions
            count    deleted. It was a figure invented to stop three boxes of
                     prose looking empty — which is an argument for removing
                     the boxes, not for filling them

          The table took the visual weight instead. See the monogram note. */}
      <UserFormDialog
        open={editing !== null}
        userId={editing?.id ?? null}
        onClose={() => setEditing(null)}
      />

      <DeactivateUserDialog
        user={confirming}
        onClose={() => setConfirming(null)}
        onConfirm={() => setConfirming(null)}
      />
    </div>
  );
}

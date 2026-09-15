import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import { institution } from "../../config/institution";

/* ============================================================================
   SCREEN #56 — DEACTIVATE USER
   ----------------------------------------------------------------------------
   The page list gives it two lines — "confirm; history retained in the audit
   trail" — and both halves are the design.

   ── 🔑 IT IS NOT A DELETE, AND SAYING SO IS THE POINT ───────────────────
   A secretary who entered two years of grades is named on every one of those
   changes. Removing the account would either orphan that history or rewrite
   it, and "never lose history" is the requirement this whole product exists
   to satisfy. So the sign-in goes and the person stays: on the timeline at
   #16, on every status change at #18, on this list.

   That also answers what the dialog has to SAY. A confirmation that only asks
   "are you sure?" makes a reader guess at the consequence, and the guess here
   is "their work disappears" — which is the opposite of true. So it states
   the three things that actually happen, in the order they matter.

   ── ⚠️ THE OTHER END IS ALREADY BUILT ───────────────────────────────────
   #1 Login has carried a deactivated-account state since Auth was designed: a
   warn alert reading "This account has been deactivated · Your password is not
   the problem", pointing at `institution.administrator`.

   So this is not a hypothetical switch. It sends a colleague to a screen that
   exists, with words already written — and the dialog quotes them, because
   the person pressing this button is the person that colleague will ring.
   Reading what they will see is the difference between a clean handover and a
   phone call at 8am.

   🔑 The administrator's name comes from `institution.js` rather than being
   typed here, so the two screens cannot drift into naming different people.

   ── AND YOU CANNOT DEACTIVATE YOURSELF ──────────────────────────────────
   Handled at #53, where the control is simply not drawn on your own row —
   before the dialog, rather than inside it. A confirmation that opens only to
   refuse is a confirmation that wasted a press; the row that cannot do it
   should not offer it.

   ── REACTIVATION IS THE SAME DIALOG, REVERSED ───────────────────────────
   Shorter, because it undoes rather than does: nothing is lost by turning an
   account back on, so there is nothing to weigh. It still confirms, because
   restoring someone's access is not something to do with a mis-click either.
   ========================================================================= */

export default function DeactivateUserDialog({ user, onClose, onConfirm }) {
  const reactivating = user ? !user.active : false;

  return (
    <Dialog
      open={!!user}
      onClose={onClose}
      title={
        user
          ? reactivating
            ? `Give ${user.name} access again?`
            : `Deactivate ${user.name}?`
          : ""
      }
      showClose={false}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="create" icon={null} onClick={onClose}>
            Cancel
          </Button>
          <Button variant="action" icon={null} onClick={onConfirm}>
            {reactivating ? "Restore access" : "Deactivate"}
          </Button>
        </div>
      }
    >
      {user &&
        (reactivating ? (
          <div className="flex flex-col gap-3 text-sm text-ink-2">
            <p>
              <span className="font-medium text-ink">{user.email}</span> will be
              able to sign in again, with the same password as before.
            </p>
            <p className="text-ink-muted">
              Nothing was lost while the account was off — {user.name} stayed
              named on every record they entered.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 text-sm text-ink-2">
            {/* Three facts, in the order they matter: what stops, what stays,
                and what the person on the other end experiences. */}
            <ul className="flex flex-col gap-2">
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 shrink-0">
                  <span className="block size-1 rounded-full bg-ink-faint" />
                </span>
                <span>
                  <span className="font-medium text-ink">{user.email}</span>{" "}
                  stops working immediately. Any session they have open ends.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 shrink-0">
                  <span className="block size-1 rounded-full bg-ink-faint" />
                </span>
                <span>
                  {/* The reassurance that stops this reading as a delete. */}
                  Their record stays. {user.name} remains named on every grade,
                  status change and cohort they entered — the history does not
                  move.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 shrink-0">
                  <span className="block size-1 rounded-full bg-ink-faint" />
                </span>
                <span>
                  They stay on this list, marked deactivated, and you can give
                  access back at any time.
                </span>
              </li>
            </ul>

            {/* ── WHAT THEY WILL SEE ────────────────────────────────────────
                Quoted from #1 Login, which has drawn this state since Auth was
                designed. The person pressing this button is the person they
                will ring about it. */}
            <div className="rounded-field border border-line bg-surface-sunk px-3.5 py-3">
              <p className="text-micro font-medium uppercase text-ink-muted">
                What {user.name.split(" ")[0]} sees at sign-in
              </p>
              <p className="mt-1.5 text-data text-ink-2">
                &ldquo;This account has been deactivated. Your password is not
                the problem. Someone with administrator access can turn it back
                on — contact {institution.administrator.name} on{" "}
                {institution.administrator.phone}.&rdquo;
              </p>
            </div>
          </div>
        ))}
    </Dialog>
  );
}

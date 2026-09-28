import { useState } from "react";
import Alert from "../../../components/ui/Alert";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import TextField from "../../../components/ui/TextField";
import { CheckIcon, KeyIcon } from "../../../components/icons";
import { abnPassword } from "../../../config/abn";
import { loginFor, saveLogin, useAbnState } from "./abnStore";

/* ============================================================================
   THE ABN PORTAL LOGIN — typed once by Betty, shown back every year
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-24: "top-la title subtext opposite oru button — 'Add your
   ABN credentials' — Betty click panna popup open aaganum, fill panni save
   panna, adha thirumba popup-kulla-ye kaattanum."

   🔑 WHY A DIALOG AND NOT A CARD LINE. The code was printed on the year card
   as a hard-coded placeholder, and nobody looking at it could tell who puts
   it there. A button that says "Add" answers that for Betty and for the
   development team in one word: it is hers to type, and the app keeps it.

   ── TWO STATES ──────────────────────────────────────────────────────────
     empty   one field — the NCLEX program code — and one line saying there
             is no password to type
     saved   the code and this year's password, each with a Copy, because
             the next thing she does is paste them into ABN's login page

   🔴 ONE LOGIN PER REPORT — Betty, 2026-09-28, question 2. Three reports
   are three programs, each with its own NCLEX program code, so the dialog
   is opened for ONE report and says which in its title.

   🟢 ABN's rule, from their instructions: log in with the full NCLEX program
   code including `US78`; the password is that code followed by the fiscal
   year, no space. So there is ONE field, not two — a password box would
   invite her to type something that can only ever be wrong.
   ========================================================================= */

const clean = (text) => text.replace(/\s+/g, "").toUpperCase();

function codeError(code) {
  if (!code) return "Enter the NCLEX program code ABN gave the program.";
  if (!/^US78\d+$/.test(code))
    return "It starts with US78 and then numbers — for example US78000000.";
  return null;
}

function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    /* The clipboard rejects on an insecure origin; the value is on screen
       either way, so a failure is not worth a banner. */
    try {
      navigator.clipboard?.writeText(value);
    } catch {
      /* ignored */
    }
    setCopied(true);
  }

  return (
    <div className="flex items-center justify-between gap-4 border-b border-line-soft py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="text-label text-ink-muted">{label}</p>
        <p className="mt-0.5 font-mono text-body font-medium tabular-nums text-ink">
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={copy}
        className={[
          "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-field border px-2.5 text-label font-medium",
          "transition-colors duration-quick ease-out-soft",
          copied
            ? "border-action bg-action-wash text-action"
            : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        ].join(" ")}
      >
        {copied && <CheckIcon size={13} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function AbnLoginDialog({ open, onClose, year, report }) {
  const store = useAbnState();
  const login = report ? loginFor(store, report.id) : null;

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const [tried, setTried] = useState(false);

  const showForm = !login || editing;
  const code = clean(text);
  const error = codeError(code);

  function close() {
    setEditing(false);
    setTried(false);
    setText("");
    onClose();
  }

  function startEdit() {
    setText(login?.code ?? "");
    setEditing(true);
  }

  function save() {
    setTried(true);
    if (error) return;
    saveLogin(report.id, code);
    setEditing(false);
    setTried(false);
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      icon={KeyIcon}
      /* The footer always carries the way out — Cancel or Done — so a corner
         ✕ would be a second one (Dialog's own note). Dinesh asked for it gone. */
      showClose={false}
      title={`ABN login · ${report?.name ?? ""}`}
      subtitle={
        showForm
          ? "Saved here once, so it is ready every year."
          : `For the FY ${year} report.`
      }
      footer={
        showForm ? (
          <>
            <Button variant="quiet" onClick={login ? () => setEditing(false) : close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save}>
              Save
            </Button>
          </>
        ) : (
          <>
            <Button variant="quiet" onClick={startEdit}>
              Change code
            </Button>
            <Button variant="primary" onClick={close}>
              Done
            </Button>
          </>
        )
      }
    >
      {showForm ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="flex flex-col gap-4"
        >
          <TextField
            label="NCLEX program code"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="US78000000"
            autoComplete="off"
            spellCheck={false}
            error={tried ? error : null}
            hint={
              report?.programType === "1plus1"
                ? "The full code, including US78. The ADN (NCLEX-RN) code — ABN asks the Embedded PN questions inside this report."
                : `The full code, including US78. The NCLEX-PN code for the ${report?.name ?? "PN"} program.`
            }
          />

          {/* ── 🔴 NO PASSWORD BOX, AND IT SAYS SO — Dinesh, 2026-09-24 ────
              A grey panel here used to show the password being worked out
              live as she typed. Dinesh: "password field en text etho add
              pani irukku, puriyala — Betty thana code and password type
              pannum?" It looked like a second field she was meant to fill.

              🔑 One plain sentence answers the question the panel raised:
              there is nothing else to type. The password itself appears on
              the saved view, next to a Copy, which is where she needs it.

              An info `Alert`, the same one #57's password dialog uses for
              "Nothing was emailed to you" — Dinesh asked for a box, and this
              is the product's box for neutral context. */}
          <Alert tone="info" title="No password to type" live={false}>
            ABN’s password is this code with the year added after it. It
            appears here once you save.
          </Alert>
        </form>
      ) : (
        <div>
          <CopyRow label="NCLEX program code" value={login.code} />
          <CopyRow
            label={`Password for FY ${year}`}
            value={abnPassword(login.code, year)}
          />
          <p className="mt-3 text-sm leading-[1.65] text-ink-2">
            Log in at abn.alabama.gov → Nursing Education → Annual Report →
            Prelicensure Programs Annual Report Login.
          </p>
        </div>
      )}
    </Dialog>
  );
}

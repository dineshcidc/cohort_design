import { useState } from "react";
import Button from "../../components/ui/Button";
import { DownloadIcon } from "../../components/icons";

/* ── DOWNLOAD PDF — one button for every ACEN and ABN screen ─────────────
   Betty, 2026-10-01. `outline`, never `create` or `action`: on the copy sheet
   the work is Copy and Mark as sent, and a download is the quiet peer beside
   them — the Tracker's Print button made the same call.

   `build` is async because jsPDF loads on the click. The button says
   "Preparing PDF…" meanwhile, and a failure says so in one line under it
   rather than nothing happening. */
export default function DownloadPdfButton({
  build,
  label = "Download PDF",
  className = "",
}) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setBusy(true);
    setFailed(false);
    try {
      await build();
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className={["inline-flex flex-col items-end gap-1", className].join(" ")}>
      <Button
        variant="outline"
        icon={DownloadIcon}
        loading={busy}
        loadingLabel="Preparing PDF…"
        onClick={run}
        className="whitespace-nowrap"
      >
        {label}
      </Button>
      {failed && (
        <span role="alert" className="text-data text-danger-600">
          The PDF could not be made. Try again.
        </span>
      )}
    </span>
  );
}

import { institution, product } from "../../config/institution";

/* ============================================================================
   DOWNLOAD PDF — ACEN and ABN, 2026-10-01 (Betty)
   ----------------------------------------------------------------------------
   Betty asked for a download on both reports, on the copy sheet as well. The
   copy sheet stays the way she fills in the portal — figure by figure, with a
   Copy button — and the PDF is the RECORD: the same rows, in the same order,
   to file, print or hand to someone who has no login.

   🔑 BUILT FROM THE SHEET'S OWN ROWS, NOT A SCREENSHOT. `acenSheet()` and
   `abnSheet()` already hold every figure in the regulator's order; the PDF
   reads those, so the file and the screen cannot disagree. A sent year reads
   `submission.sheet` — what went, frozen — exactly like the archive page.

   ── LOADED ON CLICK ─────────────────────────────────────────────────────
   jsPDF is ~350 kB. It is imported when the button is pressed, so no screen
   pays for it until somebody actually downloads.

   ── 🔴 LATIN-1 ONLY ────────────────────────────────────────────────────
   jsPDF's built-in Helvetica is single-byte. ONE character outside Latin-1
   (an em dash, a curly quote, an arrow) switches the whole line to two-byte
   output and it prints as garbage — tested 2026-10-01. So every string goes
   through `safe()` first. · × ÷ é are Latin-1 and survive as they are.
   ========================================================================= */

const AZURE = [42, 88, 178]; // #2A58B2
const INK = [23, 32, 51];
const MUTED = [100, 112, 133];
const LINE = [221, 226, 234];
const SUNK = [246, 247, 249];

const SWAPS = [
  [/[—–−]/g, "-"],
  [/[‘’′]/g, "'"],
  [/[“”″]/g, '"'],
  [/…/g, "..."],
  [/→/g, "->"],
  [/←/g, "<-"],
  [/≥/g, ">="],
  [/≤/g, "<="],
  [/[•●]/g, "·"],
  [/[   ]/g, " "],
];

function safe(value) {
  if (value == null) return "";
  let s = String(value);
  for (const [from, to] of SWAPS) s = s.replace(from, to);
  // eslint-disable-next-line no-control-regex
  return s.replace(/[^\x00-\xFF]/g, "");
}

const longDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const fileSlug = (s) =>
  s.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* What went keeps the plain name; anything else says what it is. */
const fileSuffix = (submission, frozen) =>
  submission && frozen ? "-sent" : submission ? "-current" : "-draft";

async function load() {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);
  return { jsPDF, autoTable };
}

/* ── THE PAGE FRAME ─────────────────────────────────────────────────────
   Title block on page one; a running footer on every page. US Letter,
   because both regulators and the college are in the US. */
function startDoc(jsPDF, header) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  return { doc, ...drawHeader(doc, header) };
}

/* The title block, on whatever page is current — page one, or the page an
   ABN year PDF starts each of its three reports on. */
function drawHeader(doc, { title, subtitle, status }) {
  const left = 48;
  let y = 56;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text(
    safe([institution.name, institution.unit].filter(Boolean).join(" · ")),
    left,
    y,
  );

  y += 22;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...INK);
  doc.text(safe(title), left, y);

  if (subtitle) {
    y += 17;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...MUTED);
    doc.text(safe(subtitle), left, y);
  }

  /* The status band: sent, or a draft. A printed draft that looks like the
     filed report is the one mistake this file must not make possible. */
  y += 16;
  const width = doc.internal.pageSize.getWidth() - left * 2;
  const lines = doc.splitTextToSize(safe(status.text), width - 24);
  const h = 14 + lines.length * 12;
  doc.setFillColor(...(status.sent ? [234, 240, 251] : [255, 247, 230]));
  doc.setDrawColor(...(status.sent ? [190, 205, 236] : [240, 210, 150]));
  doc.roundedRect(left, y, width, h, 4, 4, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...(status.sent ? AZURE : [150, 90, 0]));
  doc.text(lines, left + 12, y + 16);

  return { left, width, y: y + h + 18 };
}

function finish(doc, footerLeft) {
  const pages = doc.getNumberOfPages();
  const generated = `Downloaded ${longDate(new Date())} from ${product.name}`;
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i);
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();
    doc.setDrawColor(...LINE);
    doc.line(48, h - 40, w - 48, h - 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(safe(`${footerLeft} · ${generated}`), 48, h - 26);
    doc.text(`Page ${i} of ${pages}`, w - 48, h - 26, { align: "right" });
  }
}

function sectionHeading(doc, ctx, kicker, title) {
  const pageH = doc.internal.pageSize.getHeight();
  if (ctx.y > pageH - 140) {
    doc.addPage();
    ctx.y = 56;
  }
  if (kicker) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(safe(kicker.toUpperCase()), ctx.left, ctx.y);
    ctx.y += 14;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...AZURE);
  doc.text(safe(title), ctx.left, ctx.y);
  ctx.y += 8;
}

/* One table per section: Item | Value. Extra lines under a label (the window
   a figure covers, ACEN's item numbers, a "No" explained) ride in the same
   cell, smaller and grey, the way they sit on screen. */
function table(autoTable, doc, ctx, body) {
  autoTable(doc, {
    startY: ctx.y,
    margin: { left: ctx.left, right: ctx.left, bottom: 56 },
    head: [["Item", "Value"]],
    body,
    theme: "plain",
    rowPageBreak: "avoid",
    styles: {
      font: "helvetica",
      fontSize: 9.5,
      textColor: INK,
      cellPadding: { top: 6, right: 8, bottom: 6, left: 8 },
      lineColor: LINE,
      lineWidth: { bottom: 0.6 },
      valign: "middle",
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: SUNK,
      textColor: MUTED,
      fontStyle: "bold",
      fontSize: 8.5,
    },
    columnStyles: {
      0: { cellWidth: ctx.width * 0.58 },
      1: { cellWidth: ctx.width * 0.42, font: "courier", fontStyle: "bold" },
    },
    didParseCell: (data) => {
      const raw = data.row.raw;
      if (data.section !== "body" || !raw || Array.isArray(raw)) return;
      if (raw.group) {
        data.cell.styles.fillColor = SUNK;
        data.cell.styles.fontStyle = "bold";
        data.cell.styles.font = "helvetica";
      }
      /* Mono is for a figure to transcribe; a sentence (an address, a
         method of calculation) reads better in the text face. */
      if (data.column.index === 1 && raw.long && !raw.blank) {
        data.cell.styles.font = "helvetica";
        data.cell.styles.fontStyle = "normal";
      }
      if (data.column.index === 1 && raw.blank) {
        data.cell.styles.textColor = MUTED;
        data.cell.styles.fontStyle = "normal";
        data.cell.styles.font = "helvetica";
      }
      if (data.column.index === 0 && raw.indent) {
        data.cell.styles.cellPadding = { top: 6, right: 8, bottom: 6, left: 22 };
      }
    },
  });
  ctx.y = doc.lastAutoTable.finalY + 22;
}

/* Body rows are objects keyed by column index (0, 1) plus our own flags —
   `group`, `blank`, `indent` — which `didParseCell` reads back off `row.raw`. */
const labelWithNotes = (lines) => lines.filter(Boolean).map(safe).join("\n");

/* ═══════════════════════════════════════════════════════════════════════
   ACEN
   ═══════════════════════════════════════════════════════════════════════ */
/* `frozen` — the archive: `sections` IS what was sent. Without it, a sent
   year on the live sheet is today's figures, and the band says both. */
function statusFor({ submission, frozen, body, regulator, blanks, noun }) {
  if (submission && frozen) {
    return {
      sent: true,
      text: `Sent ${longDate(submission.sentOn)}${submission.by ? ` by ${submission.by}` : ""}. These are the ${noun} as they went to ${regulator}.`,
    };
  }
  if (submission) {
    return {
      sent: true,
      text: `Today's ${noun}, as of ${longDate(new Date())}. This report was marked as sent on ${longDate(submission.sentOn)}; what went is under "What was sent".`,
    };
  }
  return {
    sent: false,
    text: `Draft - not yet sent to ${regulator}. ${body} as of ${longDate(new Date())}.${
      blanks > 0
        ? ` ${blanks} ${blanks === 1 ? "item is" : "items are"} still blank.`
        : ""
    }`,
  };
}

export async function downloadAcenPdf({ year, sections, submission, frozen = false }) {
  const { jsPDF, autoTable } = await load();

  const status = statusFor({
    submission,
    frozen,
    regulator: "ACEN",
    noun: "figures",
    body: "Figures",
    blanks: sections.flatMap((s) => s.missing ?? []).length,
  });

  const { doc, ...frame } = startDoc(jsPDF, {
    title: `ACEN Annual Report ${year}`,
    subtitle: "Every figure ACEN asks for, in the order their form asks for it",
    status,
  });
  const ctx = { ...frame };

  sections.forEach((section, i) => {
    sectionHeading(
      doc,
      ctx,
      section.id === "general" ? "Section 1" : `Section ${i + 1} · ${section.code}`,
      section.name ?? section.code,
    );
    table(
      autoTable,
      doc,
      ctx,
      section.rows.map((row) => ({
        indent: row.indent,
        blank: row.value == null,
        long: String(row.value ?? "").length > 40,
        0: labelWithNotes([
          row.label,
          row.period && `${row.period.kind} · ${row.period.label}`,
          row.note && `"${row.note}"`,
          row.value == null && row.blankNote,
        ]),
        1: row.value == null ? "-" : safe(row.value),
      })),
    );
  });

  finish(doc, `ACEN Annual Report ${year}`);
  doc.save(`ACEN-Annual-Report-${year}${fileSuffix(submission, frozen)}.pdf`);
}

/* ═══════════════════════════════════════════════════════════════════════
   ABN
   ═══════════════════════════════════════════════════════════════════════ */
function abnStatus({ sections, submission, frozen }) {
  const blanks = sections.reduce(
    (n, sec) =>
      n +
      sec.groups.reduce(
        (m, g) => m + g.rows.filter((r) => r.value == null && !r.kept).length,
        0,
      ),
    0,
  );
  return statusFor({
    submission,
    frozen,
    regulator: "ABN",
    noun: "answers",
    body: "Answers",
    blanks,
  });
}

/* One report's modules, from `ctx.y` on. */
function drawAbnModules(autoTable, doc, ctx, sections) {
  sections.forEach((section) => {
    sectionHeading(doc, ctx, `Module ${section.n}`, section.title);
    const body = [];
    section.groups.forEach((group) => {
      if (group.title) {
        body.push({ group: true, 0: { content: safe(group.title), colSpan: 2 } });
      }
      group.rows.forEach((row) => {
        const kept = row.value == null && row.kept;
        body.push({
          blank: row.value == null,
          long: row.long || String(row.value ?? "").length > 40,
          0: labelWithNotes([row.label, row.hint]),
          1: kept
            ? "Kept on ABN's form from last year"
            : row.value == null
              ? "-"
              : safe(row.value),
        });
      });
    });
    if (body.length === 0) body.push({ blank: true, 0: "Nothing to answer", 1: "-" });
    table(autoTable, doc, ctx, body);
  });
}

const abnTitle = (year) => `ABN Annual Report FY ${year}`;

/* One report — the copy sheet and the archive, where one report is open. */
export async function downloadAbnPdf({ year, report, period, sections, submission, frozen = false }) {
  const { jsPDF, autoTable } = await load();
  const title = abnTitle(year);
  const { doc, ...frame } = startDoc(jsPDF, {
    title,
    subtitle: [report?.name, period].filter(Boolean).join(" · "),
    status: abnStatus({ sections, submission, frozen }),
  });
  drawAbnModules(autoTable, doc, { ...frame }, sections);

  finish(doc, `${title}${report ? ` · ${report.short ?? report.code}` : ""}`);
  doc.save(
    `ABN-Annual-Report-FY${year}-${fileSlug(report?.short ?? report?.id ?? "report")}${fileSuffix(submission, frozen)}.pdf`,
  );
}

/* 🆕 THE YEAR — Dinesh, 2026-10-01: the ABN list has one Download PDF per
   year card, the same as ACEN. One file, the year's reports in order (ADN ·
   PN Martin · PN Bibb), each starting on a new page with its own title and
   its own Sent / Draft band — they are sent on different days. */
export async function downloadAbnYearPdf({ year, period, entries }) {
  const { jsPDF, autoTable } = await load();
  const title = abnTitle(year);
  let doc = null;

  entries.forEach((entry, i) => {
    const header = {
      title: `${title} · ${entry.report?.short ?? entry.report?.code ?? ""}`,
      subtitle: [entry.report?.name, period].filter(Boolean).join(" · "),
      status: abnStatus(entry),
    };
    let frame;
    if (i === 0) {
      ({ doc, ...frame } = startDoc(jsPDF, header));
    } else {
      doc.addPage();
      frame = drawHeader(doc, header);
    }
    drawAbnModules(autoTable, doc, { ...frame }, entry.sections);
  });

  const allSent = entries.every((e) => e.submission);
  const noneSent = entries.every((e) => !e.submission);
  finish(doc, `${title} · ${entries.length} reports`);
  doc.save(
    `ABN-Annual-Reports-FY${year}${allSent ? "-sent" : noneSent ? "-draft" : ""}.pdf`,
  );
}

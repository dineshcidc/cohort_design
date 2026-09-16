import { useEffect, useId, useRef, useState } from "react";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import Dialog from "../../components/ui/Dialog";
import Field from "../../components/ui/Field";
import Select from "../../components/ui/Select";
import {
  AlertIcon,
  EyeIcon,
  ReportsIcon,
  TrashIcon,
} from "../../components/icons";
import { currentUser } from "../../config/session";
import {
  BLANK_FILTERS,
  USABLE,
  describeFilters,
  filterCatalogue,
  filterDetail,
} from "./reportFilters";
import {
  deleteReport,
  prettyGenerated,
  reportsFor,
  saveReport,
  useSavedReports,
} from "./reportStore";
/* Side-effect import: fills the archive with three backdated reports the
   first time any report screen opens, so the populated state is reviewable.
   `reportSeed.js` states that it is demo data and how it is removed. */
import { seedReports } from "./reportSeed";

seedReports();

/* ============================================================================
   THE REPORT WORKSPACE — one component, four reports
   ----------------------------------------------------------------------------
   Dinesh, 2026-09-16: "ithu romba important, reason indha A2 maari thaan
   remaining card-kaana report page — we keep same style but data thaan
   maarum."

   🔑 So this is built as the SHELL rather than as Term progression. A report
   supplies three things — which filters it uses, how to size a filter set, and
   how to build the rows — and gets the whole screen. Written four times, the
   four would diverge within a fortnight on the one thing that must not vary:
   how a generated report is named, dated and attributed.

   ── 🗑️ NO TITLE UNDER THE BREADCRUMB — 2026-09-16, Dinesh ──────────────
   The page carried an h1 and the report's one-line description. Dinesh: the
   card on #26 already showed both, one click ago.

   🔑 He is right, and the trail is doing that job better than a heading would.
   "Reports › Term progression" names the page AND says where it sits, in one
   line instead of three. The description was worth reading on the card, where
   somebody was choosing; here they have already chosen.

   What took the space is the pair of tabs, which is content rather than
   chrome — it is the only choice on the screen.

   ── TWO TABS, AND GENERATED COMES FIRST ─────────────────────────────────
   Dinesh's order. It is also the honest one for a screen somebody returns to:
   most visits after the first are "where is the one I took last month", not
   "take another".

   ⚠️ WITH ONE EXCEPTION, and it is worth the conditional: when the archive is
   EMPTY the screen opens on New report instead. Landing a first-time reader on
   a tab that says "nothing here" makes them hunt for the thing they came to
   do, and an archive tab is only a useful place to land once there is an
   archive.

   ── 🔑 WHY "GENERATE" AT ALL, WHEN EVERYTHING IS COMPUTED LIVE ──────────
   The obvious build is a filter bar over a live table: change a select, the
   numbers move. That is the right shape for a screen you READ and the wrong
   one for a report you FILE.

     June    generate    0527 RN, semester 3    32 of 34
     July    a student withdraws
     Sept    same filters                        31 of 34

   Both are correct. Only one is what she sent. A live table can only ever show
   the second, so it cannot answer the question a Director is actually asked a
   year later — *what did we report?* Generating freezes the figures with the
   day they were taken; `reportStore.js` argues the storage side.

   ⚠️ Which makes the button's wording load-bearing. It says "Generate report",
   not "Apply" or "Run" — apply describes a filter, run describes a query, and
   this makes a RECORD that will outlive the numbers in it.

   ── THE GENERATED LIST CARRIES AN EYE AND A BIN, AND NOTHING ELSE ───────
   No edit. A generated report's filters produced its rows; changing one
   without the other makes a record that lies about itself, and changing both
   is generating a new one — which is a second row, not an edit to the first.

   ⚠️ AND THE ROW DOES NOT SWALLOW THE CLICK. #49 Sites settled this: the
   moment a row has an action column, a whole-row link makes two of those
   icons unreachable for anybody who clicks slightly wide. The actions are the
   actions.
   ========================================================================= */

const LATENCY_MS = 420;
const TABS = ["generated", "new"];

/* ── ONE GENERATED REPORT ────────────────────────────────────────────────
   Two lines, and they answer two different questions. The first is WHAT was
   asked for — the filter set in words, which is also the report's only name.
   The second is the provenance: when, by whom, and how much it covered.

   🔑 The name is DERIVED from the filters and never typed. A person naming
   their own reports produces "Report 2 final" within a month, and a typed
   name can disagree with the rows underneath it — which on this screen is not
   untidiness, it is a mislabelled figure with a college's name on it. */
function GeneratedRow({ record, href, onDelete }) {
  return (
    /* `-mx-3 px-3` pulls the hover band out past the text so a highlight
       reads as a ROW rather than as a selected line; `first:pt-0 last:pb-0`
       keeps the card's own 24px from doubling at the ends. */
    <li
      className={[
        "group/report -mx-3 flex items-center gap-4 rounded-md px-3 py-4",
        "first:pt-0 last:pb-0",
        "transition-colors duration-quick ease-out-soft hover:bg-surface-sunk",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-action-wash text-action"
      >
        <ReportsIcon size={17} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-body font-medium text-ink">
          {record.label ?? record.title}
        </p>
        <p className="mt-1 text-data text-ink-muted">
          <span className="font-mono tabular-nums">
            {prettyGenerated(record.generatedAt)}
          </span>
          {" · "}
          {record.by}
          {record.summary ? ` · ${record.summary}` : ""}
        </p>
      </div>

      {/* Two actions, both with a real label for a screen reader and a
          `title` for everyone else — an eye and a bin are only unambiguous to
          somebody who already knows what this list is. */}
      <div className="flex shrink-0 items-center gap-1">
        <a
          href={href}
          title="Open this report"
          className={[
            "inline-flex size-9 items-center justify-center rounded-md",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-surface-sunk hover:text-action",
            "focus-visible:shadow-focus-ring focus-visible:outline-none",
          ].join(" ")}
        >
          <span className="sr-only">Open this report</span>
          <EyeIcon size={17} />
        </a>

        <button
          type="button"
          onClick={onDelete}
          title="Delete this report"
          className={[
            "inline-flex size-9 cursor-pointer items-center justify-center rounded-md",
            "text-ink-muted transition-colors duration-quick ease-out-soft",
            "hover:bg-st-withdrew-fill hover:text-st-withdrew-text",
            "focus-visible:shadow-focus-ring focus-visible:outline-none",
          ].join(" ")}
        >
          <span className="sr-only">Delete this report</span>
          <TrashIcon size={17} />
        </button>
      </div>
    </li>
  );
}

/* ── 🆕 A SEGMENTED CONTROL, NOT UNDERLINE TABS — 2026-09-16, Dinesh ────
   "tab design try better, button type, light bg selected type."

   🔑 And the right answer was not to invent one: this product ALREADY has
   that control. #15's student lenses, #47's Nursing / Academic and #9's
   In flight / Graduated are all the same shape — a `surface-alt` track with
   the chosen segment lifted out of it as a white chip with a hairline and the
   field shadow. Copied here rather than restyled from scratch, so Reports
   does not become the one module with a fourth way of showing a choice.

   ⚠️ IT IS ALSO THE MORE HONEST IDIOM. Underline tabs say "two views of one
   thing" — Curriculum and Version history at #44 really are that. These two
   are not: one is an archive and the other is a form. A segmented control says
   "pick a mode", which is what this is.

   Same keyboard contract as every other lens in the product: one tab stop,
   arrows move between the segments. A `radiogroup` rather than `tablist`,
   because there is no tab panel underneath — the page below simply changes,
   exactly as #47's table does when a lens is pressed. */
function Segment({ value, options, onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label="Report view"
      /* ── 🆕 A WHITE TRACK — Dinesh, 2026-09-16 ─────────────────────
         It was `surface-alt`, the grey groove #47 and #15 use. That works
         where the selected segment is WHITE — the groove is what the chip
         lifts out of. Ours went azure, so the groove had nothing left to do
         but tint the two unselected labels grey-on-grey.

         White with a hairline instead: the track reads as a control against
         the page's slate ground, and the azure chip does all the selecting.

         ⚠️ `h-9` came off with it. A fixed 36px track minus 1px of border and
         4px of padding leaves 30px for a 32px chip — the kind of two-pixel
         overflow that only shows up at one zoom level. It sizes to its
         content now: 32px chip + 8px padding + 2px border. */
      className="inline-flex shrink-0 items-center gap-0.5 rounded-field border border-line bg-surface p-1"
    >
      {options.map((option, i) => {
        const active = value === option.key;
        return (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => {
              const step =
                e.key === "ArrowRight" || e.key === "ArrowDown"
                  ? 1
                  : e.key === "ArrowLeft" || e.key === "ArrowUp"
                    ? -1
                    : 0;
              if (!step) return;
              e.preventDefault();
              const next = (i + step + options.length) % options.length;
              onChange(options[next].key);
              e.currentTarget.parentElement?.children[next]?.focus();
            }}
            onClick={() => onChange(option.key)}
            className={[
              "inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] px-3 text-sm",
              "transition-colors duration-quick ease-out-soft",
              /* 🆕 LIGHT BLUE, NOT WHITE — Dinesh, 2026-09-16.
                 `action-wash` with an `action-edge` hairline and azure ink:
                 the same three tokens the rail uses for the page you are on,
                 and the dev guide for the map you are reading. One "this is
                 the one you have selected" treatment across the product.

                 ⚠️ AND THE SHADOW CAME OFF WITH THE WHITE. A white chip needs
                 lifting off a grey track because only a shadow separates two
                 near-identical values; a tinted chip is already separated by
                 hue, and a shadow under a colour reads as muddy rather than
                 raised. */
              active
                ? "border border-action-edge bg-action-wash font-medium text-action"
                : "border border-transparent text-ink-muted hover:text-ink",
            ].join(" ")}
          >
            {option.label}
            {/* The count rides inside its own segment, the way #47's does —
                a number beside the label rather than a badge on top of it. */}
            {option.count != null && (
              <span
                className={[
                  "font-mono text-data tabular-nums",
                  /* A step back from the label rather than a second colour —
                     the count is a detail of the segment it sits in, and two
                     full-strength inks in one chip compete. */
                  active ? "text-action/70" : "text-ink-faint",
                ].join(" ")}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function ReportWorkspace({
  report,
  filterKeys,
  scopeOf,
  buildReport,
  resultHref,
}) {
  const store = useSavedReports();
  const mine = reportsFor(store, report.id);

  /* See the header: the archive is the right landing place only once there is
     one. Read once, on mount — a tab that jumped to "Generated" the moment a
     report was deleted would move the ground under a reader. */
  const [tab, setTab] = useState(() => (mine.length > 0 ? "generated" : "new"));
  const [values, setValues] = useState(BLANK_FILTERS);
  const [removing, setRemoving] = useState(null);
  const [saving, setSaving] = useState(false);

  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const ids = useId();
  const catalogue = filterCatalogue();
  const filters = filterKeys
    .map((key) => ({ key, ...catalogue[key] }))
    .filter(USABLE);

  const scope = scopeOf(values);
  const label = describeFilters(values);
  const touched = Object.values(values).some(Boolean);
  const active = TABS.includes(tab) ? tab : "generated";

  /* ── 🆕 THE BUTTON WAITS — 2026-09-16, Dinesh ─────────────────────────
     "Generate report button click add button inside small loading."

     🔑 The work is instant — twenty-four rows out of an array — so the delay
     is honest theatre, and the same 420ms every other commit in this product
     uses. It is worth the wait for one reason: this button MAKES A RECORD,
     and a record that appears with no acknowledgement leaves a person unsure
     whether they pressed it. Against a real backend the wait is real. */
  function generate() {
    if (saving) return;
    setSaving(true);

    timerRef.current = setTimeout(() => {
      const { columns, rows, totals } = buildReport(values);
      const record = saveReport({
        reportId: report.id,
        title: report.title,
        label,
        detail: filterDetail(values, filterKeys),
        filters: values,
        summary: scope.summary,
        note: scope.note,
        columns,
        rows,
        totals,
        by: currentUser.name,
      });
      setSaving(false);
      /* Straight to what was just made. A button that adds a row to a list
         on another tab and leaves you on the form makes you hunt for your own
         work — and the thing she wanted was the report, not the record. */
      window.location.hash = resultHref(record.id).replace(/^#/, "");
    }, LATENCY_MS);
  }

  const pending = removing ? mine.find((r) => r.id === removing) : null;

  return (
    <>
      {/* ── THE TRAIL, AND IT IS THE WHOLE HEADER ──────────────────────
          No h1 under it and no description — #26's card carried both, one
          click ago. See the note at the top of the file. */}
      {/* ── 🆕 ONE CHILD, NOT TWO — 2026-09-16, Dinesh ─────────────────
          "too gap breadcrumb and tab between, 20px is enough."

          🔑 The gap was not a margin anybody set — `AppShell`'s `<main>` puts
          `gap-section` (32px) between its own children, and the trail and the
          tabs were two of them. 32px is the space between SECTIONS; a trail
          and the tabs under it are one block, so they are now one child and
          the 20px is stated inside it.

          ⚠️ Which is why adding a margin would not have worked: a flex gap
          does not collapse, so `mb-5` on the header would have given 52px. */}
      <div>
        <header className="mb-5">
          <Breadcrumbs
            items={[
              { label: "Reports", href: "#/reports" },
              { label: report.title },
            ]}
          />
        </header>

        {/* 🆕 `mb-4` — Dinesh, 2026-09-16. Was 12px, and the white track
            needed the extra four: a grey groove reads as part of the ground
            and can sit close to what it controls, while a bordered white
            control is an object and wants clearance from the card below it. */}
        <div className="mb-4">
          <Segment
            value={active}
            onChange={setTab}
            options={[
              { key: "generated", label: "Generated reports", count: mine.length },
              { key: "new", label: "New report" },
            ]}
          />
        </div>

        <div>
          {active === "generated" ? (
            <div>
              {mine.length === 0 ? (
                /* ── THE EMPTY STATE EXPLAINS THE FEATURE ──────────────
                   Not "nothing here yet". The first time somebody sees this
                   screen they have no reason to know that generating keeps a
                   copy — and that is the only thing about this page worth
                   knowing. It also offers the other tab by name, so an empty
                   list is never a dead end. */
                <div className="rounded-lg border border-dashed border-line-strong bg-surface px-5 py-8 text-center">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface-sunk text-ink-faint"
                  >
                    <ReportsIcon size={19} />
                  </span>
                  <p className="mt-3 text-sm font-medium text-ink">
                    Nothing generated yet
                  </p>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-muted">
                    Generating a report keeps a copy of the figures exactly as
                    they are today. Open it again next year and it still shows
                    what you reported, not what the numbers have become since.
                  </p>
                  <div className="mt-5">
                    <Button
                      variant="action"
                      icon={null}
                      onClick={() => setTab("new")}
                    >
                      Take the first one
                    </Button>
                  </div>
                </div>
              ) : (
                /* ── 🆕 ONE CARD, NOT A CARD PER REPORT — Dinesh ────────
                   "not as separate white card, add one parent white card full
                   width and padding 24, that inside add the previous download
                   card list."

                   🔑 Right, and the reason is what a bordered white box MEANS
                   in this system: it is a SECTION. Three of them stacked said
                   these are three separate things, when they are three
                   readings of one thing — the archive of this report. One card
                   with hairlines inside says that, and it is also what the
                   rest of the product does with a list (#9, #15, #47 are all
                   one card of rows).

                   ⚠️ So the rows lose their own borders. A bordered row inside
                   a bordered card is the box-in-box the shell was redesigned
                   to remove on 2026-09-04. */
                <div className="rounded-lg border border-line bg-surface p-6">
                  <ul className="flex flex-col divide-y divide-line-soft">
                    {mine.map((record) => (
                      <GeneratedRow
                        key={record.id}
                        record={record}
                        href={resultHref(record.id)}
                        onDelete={() => setRemoving(record.id)}
                      />
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            /* ── 🔴 NO `overflow-hidden` ON THIS CARD ────────────────────
               It had one, for the rounded corners, and it CLIPPED THE OPEN
               SELECT — Dinesh saw the dropdown cut off and read it as a
               z-index problem. It is not: `Select`'s panel is already `z-40`,
               and no stacking order survives an ancestor that clips.

               🔑 The fix is not a bigger z-index, it is not clipping. The one
               band that needed the corners rounded — the tinted foot — rounds
               its own. Worth recording because `Panel.jsx` carries
               `overflow-hidden` too, so any future panel with a Select inside
               it has this same trap waiting. */
            <div className="rounded-lg border border-line bg-surface">
              {/* ── THE FILTERS ──────────────────────────────────────────
                  A grid rather than a row. Four selects across a 1440 page
                  leaves each about 200px, which truncates "In progress and
                  graduated" — the one control whose value is a sentence.

                  ⚠️ Each carries its own label rather than a placeholder doing
                  the labelling. A filter set is read back later — on the saved
                  row, in the CSV — so the person choosing has to be sure WHICH
                  field they set, and a placeholder disappears once answered. */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
                {filters.map((filter) => (
                  <Field
                    key={filter.key}
                    label={filter.label}
                    htmlFor={`${ids}-${filter.key}`}
                  >
                    <Select
                      id={`${ids}-${filter.key}`}
                      value={values[filter.key]}
                      onChange={(next) =>
                        setValues((v) => ({ ...v, [filter.key]: next }))
                      }
                      /* The empty value is a real option with a real name —
                         "All programmes", not a blank first row. A select
                         whose unset state is empty reads as a question nobody
                         answered. */
                      options={[
                        { value: "", label: filter.all },
                        ...filter.options,
                      ]}
                    />
                  </Field>
                ))}
              </div>

              {/* ── THE COMMIT BAND ──────────────────────────────────────
                  Inside the card and at the foot of it, the shape #46
                  settled: status left, actions right, primary last. It states
                  what the filters will cover BEFORE the button is pressed —
                  which is the whole reason a person can press it with any
                  confidence. */}
              <div className="rounded-b-lg border-t border-line bg-surface-sunk px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                  <div className="min-w-0 flex-1 basis-[260px]">
                    <p className="text-sm text-ink-2">
                      <span className="font-medium text-ink">{label}</span>
                      {" — "}
                      <span className="font-mono tabular-nums">
                        {scope.summary}
                      </span>
                    </p>

                    {/* ── 🗑️ THE CAVEAT MOVED TO THE REPORT — Dinesh ─────
                        A second line sat here: "2 cohorts started before
                        go-live and carry no term history — not included."
                        Dinesh asked whether it was needed. It is, but not
                        on this form.

                        🔑 It never changed. Same sentence, every visit, every
                        filter set — which is the sticky impact bar #46
                        deleted, rebuilt in a new place: "a bar that is always
                        on screen stops being read by the third edit." I made
                        that argument and then wrote this line anyway.

                        ⚠️ The FACT still matters — a report covering eight of
                        ten cohorts is one somebody reads as the whole college.
                        So it is frozen onto the generated report, beside
                        "Covers", where a reader is looking at eight and can
                        ask why not ten, and where it travels with the file
                        somebody opens a year later. `scope.note` still
                        exists; only this rendering of it is gone. */}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {/* Only once something has been set. A Clear button on an
                        untouched form cannot do anything. */}
                    {touched && (
                      <Button
                        variant="create"
                        icon={null}
                        disabled={saving}
                        onClick={() => setValues(BLANK_FILTERS)}
                      >
                        Clear filters
                      </Button>
                    )}
                    {/* Disabled rather than hidden when nothing matches — a
                        button that vanishes makes the page feel like it is
                        changing shape while being used. The line to its left
                        already says why. */}
                    <Button
                      variant="action"
                      icon={null}
                      disabled={!scope.ready}
                      loading={saving}
                      loadingLabel="Generating…"
                      onClick={generate}
                    >
                      Generate report
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── DELETING ONE ─────────────────────────────────────────────────
          It asks, and the sentence is the reason rather than "are you sure".
          🔑 A generated report can be generated again — but NOT with the same
          numbers, because the students have moved since. That is what makes
          this irreversible in the only sense that matters here, and it is not
          something a reader works out from a bin icon. */}
      <Dialog
        open={Boolean(pending)}
        onClose={() => setRemoving(null)}
        icon={AlertIcon}
        tone="neutral"
        title="Delete this report?"
        subtitle={pending ? prettyGenerated(pending.generatedAt) : undefined}
        showClose={false}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="create"
              icon={null}
              onClick={() => setRemoving(null)}
            >
              Keep it
            </Button>
            <Button
              variant="action"
              icon={null}
              onClick={() => {
                deleteReport(removing);
                setRemoving(null);
              }}
            >
              Delete report
            </Button>
          </div>
        }
      >
        <p className="text-sm text-ink-2">
          You can generate this report again, but not with these figures — they
          are the college as it stood on{" "}
          <span className="font-medium text-ink">
            {pending ? prettyGenerated(pending.generatedAt) : ""}
          </span>
          . A new one would show today.
        </p>
      </Dialog>
    </>
  );
}

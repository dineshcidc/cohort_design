import { ChevronRightIcon } from "../../components/icons";
import { reportCards } from "./reportsIndex";

/* ============================================================================
   SCREEN #26 — REPORTS HOME
   ----------------------------------------------------------------------------
   Four cards. A title, a sentence, and a way in. Nothing else on the page.

   ── 🔑 THIS IS A DOOR, NOT A DASHBOARD ──────────────────────────────────
   The obvious build is a summary — the headline rate from each report printed
   on its card, so the page "does something" on its own. It is wrong here for
   one specific reason rather than a general one about clutter:

     #7 ALREADY PRINTS THOSE FIGURES.

   Completion, progression, active students — the Dashboard carries all three
   and is opened every working morning. A second screen printing the same
   numbers is a second screen to keep in step, and the two WILL disagree: they
   would be filtered differently, rounded differently, and read at different
   moments. On the menu whose whole purpose is figures a regulator can rely on,
   that is the one failure that cannot be allowed.

   So this screen answers exactly one question — *which report do I want?* —
   and hands the reader to the screen that answers theirs.

   ── 🗑️ AND IT TOOK TWO PASSES TO GET THERE — 2026-09-16, Dinesh ────────
   The first version was this plus two things, and both came out:

     a SCOPE FOOT on every card      "8 cohorts · 24 terms", and under it the
                                     limit of that report
     a REGULATORY SECTION            ACEN and ABN listed at the bottom

   Dinesh cut both, and the two cuts share a shape: each was TRUE and each
   answered a question the reader had not asked yet. The scope foot answers
   "is it worth opening?" — which nobody wonders until they know which report
   they mean. The regulatory rows answer "where else can I go?" — which the
   rail already answers, and answers correctly, since those two are this
   page's siblings rather than its children.

   🔑 What is left is a menu that does one thing. `reportsIndex.js` carries
   both notes in full, including where the facts from the scope foot belong
   instead: on the report that owns them.

   ── NO FILTER BAR, NO CSV, NO PRINT ─────────────────────────────────────
   Every other screen in this menu carries all three. This one carries none,
   and the rule is the same each time: those controls act on a TABLE. There is
   no table here. A disabled Download button on a menu is a promise of
   something that was never going to happen.

   ── TITLE ON OPEN GROUND ────────────────────────────────────────────────
   No surface of its own, no 48px mark. #7's resolution, and the Setup screens
   follow it too — the mark belongs to the one screen that is the front door of
   the whole product, and a second one would make it decoration.
   ========================================================================= */

/* ── ONE REPORT ──────────────────────────────────────────────────────────
   A whole-card link, the same idiom as a row on #9, #15 and #43: the target
   is the thing, not a button inside it. Middle-click opens a new tab and
   right-click copies the address, which is what a Director comparing two
   reports actually does.

   ⚠️ `<a>` carrying the card's own padding rather than a `<div>` wrapping a
   link. A link that only covers its text leaves most of the card dead, and
   the dead part is exactly where a mouse lands.

   ── WHAT IS ON IT: A BADGE, A TITLE, A SENTENCE ─────────────────────────
   Nothing else, since the scope foot came out. The card is now short enough
   that all four are the same height without any alignment trick — the
   `mt-auto` foot that used to line the scope lines up went with the foot it
   was there for. */
function ReportCard({ report }) {
  const Icon = report.icon;

  return (
    <a
      href={report.href}
      className={[
        "group flex min-w-0 items-start gap-4 rounded-lg border border-line bg-surface p-5",
        /* Border and fill on hover, never a shadow — index.css: "Tables,
           panels and cards use BORDERS, not shadows. If everything is
           elevated, nothing is." */
        "transition-colors duration-quick ease-out-soft",
        "hover:border-line-strong hover:bg-surface-sunk",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "inline-flex size-10 shrink-0 items-center justify-center rounded-md",
          "bg-action-wash text-action",
        ].join(" ")}
      >
        <Icon size={19} />
      </span>

      <span className="min-w-0 flex-1">
        {/* `items-baseline` so the chevron sits on the title's line rather
            than floating in the middle of the block beside it. */}
        <span className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 text-h3 text-ink">{report.title}</span>
          <span
            aria-hidden="true"
            className={[
              "shrink-0 text-ink-faint transition-[color,transform] duration-quick ease-out-soft",
              "group-hover:translate-x-0.5 group-hover:text-action",
            ].join(" ")}
          >
            <ChevronRightIcon size={16} />
          </span>
        </span>

        <span className="mt-1.5 block text-sm text-ink-2">{report.line}</span>
      </span>
    </a>
  );
}

export default function ReportsHomePage() {
  const cards = reportCards();

  /* ── A FRAGMENT, NOT A WRAPPER ─────────────────────────────────────────
     `AppShell`'s `<main>` already puts `gap-section` between its children,
     which is the Dashboard's idiom and the one the shell was built for. A
     wrapper here would state the same 32px a second time — and the day that
     rule changes, this page would keep the old one. The heading and the grid
     ARE sections; nothing needs to hold them together. */
  return (
    <>
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header>
        <h1 className="text-h1 font-bold text-ink">Reports</h1>
        {/* ── FULL WIDTH — Dinesh, 2026-09-16 ──────────────────────────
            It was capped at `max-w-2xl`, the measure this codebase gives to
            prose a reader settles into. This is not that: it is one sentence
            of context read once on the way past, and a short line ending well
            short of the page edge made the screen look like it began with a
            narrow column of body copy above a full-width grid.

            🔑 The same correction #44's version-history tab needed, and the
            same rule: an introduction takes the width of what it introduces.

            ⚠️ The sentence itself says where the figures COME FROM, which is
            the most useful thing this page can say. Everything in Analytics is
            counted from the college's own records at the moment it is read —
            nothing stored, nothing imported, nothing typed. A reader who knows
            that reads every number on every report differently. */}
        <p className="mt-1.5 text-sm text-ink-2">
          Every figure is counted from the college’s own records when the
          report opens. Nothing here is stored, and nothing is typed in.
        </p>
      </header>

      {/* ── THE FOUR ───────────────────────────────────────────────────
          Two columns, not four across. Four narrow cards at 1440 turn each
          sentence into three wrapped lines; two columns give the sentence its
          measure and let the grid fall to one column on a laptop without
          anything reflowing awkwardly in between. */}
      <section className="grid grid-cols-1 gap-shell lg:grid-cols-2">
        {cards.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </section>
    </>
  );
}

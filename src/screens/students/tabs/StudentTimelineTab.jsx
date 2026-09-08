import Alert from "../../../components/ui/Alert";
import { STATUS_TOKENS } from "../../dashboard/demoData";
import { studentTimeline, prettyDate, byDate } from "../timeline";
import {
  CohortsIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  GraduatesIcon,
  AlertIcon,
  TermIcon,
  ClockIcon,
} from "../../../components/icons";

/* ============================================================================
   TIMELINE & COHORT HISTORY — the reason this module exists

   #65 Audit Log was deferred out of Phase 1, so this tab is the ONLY place
   Easy Cohort shows a student's history. And Client Q15 is the client telling
   us, unprompted, that history is her worst gap:

     "Students who reinstate are typically lost in the count because no one
      really goes back to see where they started and with which cohort they
      belong to for completion rates. I believe that the platform you are
      building will help eliminate that issue."

   ── THE DESIGN DECISION: CHAPTERS, NOT A FEED ───────────────────────────
   Every timeline component ever built is a vertical rule with dots down it,
   sorted by date. That was the first instinct here and it was wrong, for a
   precise reason: a flat feed preserves WHEN things happened and loses WHICH
   COHORT they happened inside — which is the exact fact the client loses today.

   So the cohort is the SPINE and the events live inside it. Each cohort the
   student has belonged to is a chapter with its own header, and the seam
   between two chapters is drawn rather than implied. On a reinstated student
   that seam is the moment nobody could see before; on everybody else there is
   one chapter and the screen is quieter, which is correct — most students have
   an uneventful history and should not be made to look complicated.

   ── THE THREE ROLES ARE BADGES, NOT PROSE ───────────────────────────────
   The page list requires "original, current and graduating cohort all linked".
   They are three ROLES, not three cohorts — for most students one cohort holds
   all three. Rendering them as badges on the chapter header means a student
   whose roles differ shows it at a glance, and a student whose roles agree
   shows one header with three badges rather than a paragraph explaining that
   nothing unusual happened.

   ⚠️ ORIGINAL is the load-bearing one. Client Q16: a reinstated student's
   completion counts toward the cohort they ORIGINALLY started in, never the
   one they graduate with. That badge is the completion rate's denominator seen
   from the student's side.

   ── OLDEST FIRST ────────────────────────────────────────────────────────
   #7's activity feed is newest-first, correctly — it answers "what changed
   while I was away". This answers "how did this person get here", and a
   journey only reads one way.

   ── WHAT IT REFUSES TO INVENT ───────────────────────────────────────────
   A chapter whose events predate go-live says so and shows nothing (Client Q8,
   "start fresh, nothing historical"). Filling it with plausible events would
   put fiction in the one screen whose entire value is being trustworthy about
   the past.
   ========================================================================= */

/* Each event kind gets an icon, and the icon is doing real work: down a
   column of twenty rows, shape is read before colour and long before text.

   ⚠️ `advanced` IS A TICK, and that is a claim worth being sure of. Advancing
   to semester 4 is not the START of semester 4 being ticked — it is semester 3
   being PASSED, which is exactly what #12 Advance commits. The tick belongs to
   the term behind the event, and the line under it names the term ahead. */
const KIND_ICON = {
  joined: CohortsIcon,
  reinstated: CohortsIcon,
  advanced: CheckCircleIcon,
  graduated: CheckCircleIcon,
  incomplete: ClockIcon,
  nursing: AlertIcon,
  academic: AlertIcon,
  withdrawing: AlertIcon,
  withdrew: AlertIcon,
  optedtemp: AlertIcon,
  optedperm: AlertIcon,
  unassigned: ClockIcon,
};

/* ⚠️ THREE BADGES, THREE COLOURS THAT ALREADY MEAN SOMETHING HERE.

   The first draft gave "Graduating" a green — and this system has no green to
   give. index.css is explicit: "We do NOT add a ninth green — the status
   palette already owns green". Green in this app is `optedperm`, opted out
   permanently, so a green GRADUATING badge would have been the exact opposite
   of what it says.

   What each one borrows instead, and why it is not arbitrary:

     original     the REINSTATED grey, which is the client's own colour for a
                  student's lineage — where they came from
     current      the action azure, the app's own voice for "now"
     graduating   solid ink. Not a status colour at all, because finishing is
                  not one of their eight states; it is the end of the record,
                  and a filled dark badge reads as closed. */
const ROLE = {
  original: {
    label: "Original cohort",
    className:
      "bg-st-reinstated-fill text-st-reinstated-text ring-st-reinstated-edge",
  },
  current: {
    label: "Current cohort",
    className: "bg-action-wash text-action ring-action-edge",
  },
  graduating: {
    label: "Graduating cohort",
    className: "bg-ink-2 text-surface ring-ink-2",
  },
};

function RoleBadge({ role }) {
  const r = ROLE[role];
  if (!r) return null;
  return (
    <span
      className={[
        "inline-flex shrink-0 items-center rounded-sm px-2 py-0.5",
        "text-micro font-medium uppercase ring-1 ring-inset",
        r.className,
      ].join(" ")}
    >
      {r.label}
    </span>
  );
}

/* ── ONE EVENT ───────────────────────────────────────────────────────────
   The rule runs behind the icon rather than beside the text, so the icons
   thread onto it. `last:` clips it at the final event, or the line runs on
   into the chapter's bottom padding and reads as an unfinished story. */
/* One literal per status. See the note above: derived class names do not
   survive Tailwind's source scan. */
const NOW_RING = {
  nursing: "ring-st-nursing-edge",
  academic: "ring-st-academic-edge",
  incomplete: "ring-st-incomplete-edge",
  withdrawing: "ring-st-withdrawing-edge",
  withdrew: "ring-st-withdrew-edge",
  optedtemp: "ring-st-optedtemp-edge",
  optedperm: "ring-st-optedperm-edge",
  reinstated: "ring-st-reinstated-edge",
};

/* ⚠️ FILL AND RING ARE SEPARATE QUESTIONS, and collapsing them was a bug.

   The first version returned fill AND ring together, so an event that had a
   status colour returned early and never got the ring — meaning a student
   whose latest event was an Incomplete, a withdrawal in process or an opt-out
   had NO "you are here" mark. That is the exact case where it matters most,
   and it is invisible unless you count the rings, which is what the render
   test does.

   So: the fill says WHAT the event is, and the ring says WHETHER it is now.

   ── GREEN AND AMBER, 2026-09-08 ─────────────────────────────────────────
   Everything here was azure and Dinesh said, correctly, that it therefore said
   nothing: "now all looks blue". Done is green with a tick, in progress is
   amber with a clock — his call, taken after the collision was flagged twice,
   and the tokens carry the record of it (`--color-step-*` in index.css).

   Three things keep it honest despite green and amber already being spoken for
   in the status palette:

     1  every node carries an ICON — tick, clock, alert — so shape says it
        before colour does
     2  every node has its TITLE written beside it, so "Advanced to semester 3"
        can never be read as a student status
     3  the status colours still win. An Incomplete keeps the client's blue
        even when it is the current event; the ring alone marks it as now.
        The client's eight colours are never overwritten by these two. */
function glyphFill({ token, current, kind }) {
  /* Status first, always. A student's real state outranks a progress tint. */
  if (token) return [token.fill, token.text].join(" ");
  if (kind === "graduated") return "bg-step-done-fill text-step-done-text";
  if (current) return "bg-step-now-fill text-step-now-text";
  return "bg-step-done-fill text-step-done-text";
}

function Event({ event, last, current }) {
  const token = event.status ? STATUS_TOKENS[event.status] : null;
  const Glyph = KIND_ICON[event.kind] ?? CheckCircleIcon;
  const title = event.title ?? token?.label ?? "Recorded";

  return (
    /* ── HOVER ON A ROW THAT IS NOT A LINK ───────────────────────────────
       Deliberate, and it earns its place here in a way it would not on a
       paragraph: a timeline is READ ACROSS — title on the left, date on the
       right, with a gap between them that grows on a wide screen. The band is
       the same job a table row's hover does, keeping the eye on one line, and
       these rows are exactly as wide as a table's.

       Pulled out with `-mx-2 px-2` so the tint spans past the text to the card
       padding. A highlight that stops at the glyph looks like a selection. */
    <li
      className={[
        /* pb-7, raised from pb-5 on 2026-09-08. Four events at 20px read as
           one block of text rather than four moments — and this tree is meant
           to be counted down, not skimmed. The extra 8px also lets the
           connector be seen as a span between two nodes instead of a hairline
           squeezed under a glyph. */
        "group/event relative -mx-2 flex gap-4 rounded-md px-2 pb-7 pt-1 last:pb-1",
        "transition-colors duration-instant ease-out-soft hover:bg-surface-sunk",
      ].join(" ")}
    >
      {!last && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[27px] top-9 w-px bg-line"
        />
      )}

      <span
        aria-hidden="true"
        data-status={event.status ?? undefined}
        className={[
          "relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full",
          /* The ring is the card's own surface, punching a hole in the
             connector so the line threads BEHIND the glyph rather than
             through it. On hover it becomes the hover fill, or a white disc
             would sit in the middle of the tinted band. */
          "transition-colors duration-instant ease-out-soft",
          /* TWO JOBS FOR ONE RING, and only one of them applies at a time.

             Normally it punches a hole in the connector, in the card's own
             surface, so the line threads BEHIND the glyph rather than through
             it — and it has to follow the row's hover fill, or a white disc
             sits in the middle of the tinted band.

             On the CURRENT event it becomes the "you are here" mark instead.
             Solid azure rather than Overview's pale halo, because here it has
             to survive sitting on a pale status fill — a light ring on
             `st-incomplete-fill` would be two pale blues touching. Safe to
             drop the hole-punch: the current event is always the last one in
             its chapter, so no connector runs out of it. */
          /* ring-2, down from 3px. At 3px the halo carried more weight than
             the 16px icon inside it, so the eye landed on the outline rather
             than on what the node actually says. A mark, not a frame. */
          current
            ? token
              ? `ring-2 ${NOW_RING[event.status] ?? "ring-action"}`
              : "ring-2 ring-step-now-edge"
            : "ring-4 ring-surface group-hover/event:ring-surface-sunk",
          glyphFill({ token, current, kind: event.kind }),
        ].join(" ")}
      >
        {/* A clock while the term is running, the events own icon once it is
            behind them. The same "Advanced to semester 4" becomes a tick the
            moment the cohort moves past it, which is why this is decided by
            POSITION here rather than by kind in KIND_ICON. */}
        {current && !token ? <ClockIcon size={16} /> : <Glyph size={16} />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <p
            className={[
              "text-sm",
              current ? "font-semibold text-ink" : "font-medium text-ink",
            ].join(" ")}
          >
            {title}
          </p>
          {event.date && (
            /* Darkens on hover. The date is the half a reader is reaching for
               when they run down the column, and it is the furthest from the
               pointer. */
            <p className="shrink-0 font-mono text-data text-ink-muted transition-colors duration-instant group-hover/event:text-ink-2">
              {prettyDate(event.date)}
            </p>
          )}
        </div>
        {event.detail && (
          <p className="mt-0.5 text-sm text-ink-muted">{event.detail}</p>
        )}
        {/* The marker that makes an arriving reader's eye stop. Rare by
            definition — it exists for exactly one row, for one visit. */}
        {event.fresh && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-sm bg-action-wash px-2 py-0.5 text-micro font-medium uppercase text-action">
            Just recorded
          </p>
        )}
      </div>
    </li>
  );
}

/* ── ONE COHORT ──────────────────────────────────────────────────────────
   A card, so the boundary between two cohorts is a real edge rather than a
   heading someone might read past. */
function Chapter({ chapter }) {
  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-line-soft px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-alt text-ink-2"
          >
            <CohortsIcon size={18} />
          </span>
          <div className="min-w-0">
            {chapter.href ? (
              <a
                href={chapter.href}
                className="group inline-flex items-center gap-1 text-h3 text-ink hover:text-action"
              >
                {chapter.label}
                <ChevronRightIcon
                  size={13}
                  className="shrink-0 text-ink-faint transition-colors duration-instant group-hover:text-action"
                />
              </a>
            ) : (
              <p className="text-h3 text-ink">{chapter.label}</p>
            )}
            {chapter.sub && (
              <p className="text-label text-ink-muted">{chapter.sub}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {chapter.roles.map((role) => (
            <RoleBadge key={role} role={role} />
          ))}
        </div>
      </header>

      <div className="px-5 py-5">
        {chapter.events.length > 0 ? (
          <ol className="flex flex-col">
            {chapter.events.map((e, i) => (
              <Event
                key={`${e.kind}-${e.date}-${i}`}
                event={e}
                last={i === chapter.events.length - 1}
                /* ONLY THE LAST EVENT OF THE CURRENT COHORT IS "NOW", and both
                   halves of that matter. A graduated chapter has no now — its
                   last event is an ending, and ringing it would say the student
                   is still moving. And a reinstated student's original chapter
                   must never carry the mark, or the screen would show them as
                   being in two places at once, which is the confusion this
                   whole tab exists to clear up. */
                current={
                  chapter.roles.includes("current") &&
                  i === chapter.events.length - 1
                }
              />
            ))}
          </ol>
        ) : null}

        {/* Said plainly, and never filled in with plausible events. This is the
            one screen whose whole value is being trustworthy about the past. */}
        {chapter.unknown && (
          <p
            className={[
              "text-sm text-ink-muted",
              chapter.events.length > 0
                ? "mt-4 border-t border-line-soft pt-4"
                : "",
            ].join(" ")}
          >
            {chapter.unknown}
          </p>
        )}
      </div>
    </section>
  );
}

/* ── THE SEAM ────────────────────────────────────────────────────────────
   Between two chapters, and it is the most important 40 pixels on the tab: it
   is the moment a student moved from one cohort to another, which is precisely
   what gets lost today. Drawn as a dashed rule with a label rather than left
   as whitespace, because whitespace between two cards reads as layout. */
function Seam({ student }) {
  const at = student.entrySemester;
  return (
    <div className="flex items-center gap-3 px-1" aria-hidden="true">
      <span className="h-6 w-px shrink-0 border-l border-dashed border-line-strong" />
      <span className="inline-flex items-center gap-2 rounded-sm bg-st-reinstated-fill px-2.5 py-1 text-label font-medium text-st-reinstated-text">
        Reinstated{at ? ` into semester ${at}` : ""}
      </span>
      <span className="h-px min-w-0 flex-1 border-t border-dashed border-line" />
    </div>
  );
}

export default function StudentTimelineTab({ student, recorded }) {
  const chapters = studentTimeline(student);
  const moved = chapters.length > 1;

  /* ── THE EVENT #18 JUST RECORDED, IN DATE ORDER ───────────────────────
     ⚠️ THIS WAS WRONG UNTIL DINESH SCREENSHOTTED IT. The fresh event was
     PREPENDED — put first so an arriving reader would find it in one glance —
     and that put "Start withdrawal · Sep 8" above "Joined the cohort · Jun 3"
     on a tab whose header promises "read oldest first".

     A timeline that is not in date order is not a timeline. Findability is a
     real need and the JUST RECORDED badge already answers it; breaking the
     sequence to answer it twice broke the only thing the sequence is for.

     So it is merged and sorted with `byDate`, the same comparator the derived
     events use. A change dated today lands at the bottom, which is exactly
     where a reader looking for "what just happened" will look on a list they
     have been told reads forwards. */
  const withFresh = recorded
    ? chapters.map((c) =>
        c.roles.includes("current") || c.roles.includes("graduating")
          ? {
              ...c,
              events: [
                ...c.events,
                {
                  date: recorded.effectiveDate,
                  kind: recorded.eventKey,
                  title: recorded.label,
                  detail: recorded.reason,
                  status: recorded.status,
                  fresh: true,
                },
              ].sort(byDate),
            }
          : c,
      )
    : chapters;

  return (
    <div className="flex flex-col gap-shell p-5">
      {/* WHAT THIS TAB IS, IN ONE LINE — because it is the only history in the
          app and a reader has to know its scope.

          ── WHY `info` AND NOT THE YELLOW ─────────────────────────────────
          It was grey, which Dinesh rightly said was flat for a box that is
          speaking to the reader. The obvious replacement was warn-yellow, and
          it would have been wrong twice over.

          Alert.jsx defines the tones and they are not decoration:
            danger  you did something wrong and can fix it now
            warn    nothing you type will help
            info    NEUTRAL CONTEXT

          This box is neutral context. Nothing is wrong; it is the app saying
          what the tab covers. Dressing that as a warning cries wolf on the one
          screen where a real warning — an Incomplete, a withdrawal in process
          — appears a few inches below in the client's own colours.

          And the second reason is harder: `withdrew` IS yellow in this app
          (#FBF3D0, off their COLOR CODES worksheet). A yellow panel on a
          timeline full of status tints would read as a withdrawal. Same trap
          as the green "Graduating" badge, caught the same way.

          `info` resolves to azure — index.css folded info onto the azure ramp
          precisely so the app's own voice is one colour and never a second
          blue standing beside the primary. */}
      <Alert
        tone="info"
        live={false}
        title={
          moved
            ? "This student has belonged to more than one cohort"
            : "Everything recorded for this student"
        }
      >
        {moved
          ? "Each cohort is shown separately, oldest first. The cohort they started in keeps their completion rate even though they will finish with another one."
          : "Grouped by cohort and read oldest first. Nothing is ever removed — a student who leaves keeps their record in full."}
      </Alert>

      {withFresh.map((chapter, i) => (
        <div key={chapter.key} className="flex flex-col gap-shell">
          {i > 0 && <Seam student={student} />}
          <Chapter chapter={chapter} />
        </div>
      ))}
    </div>
  );
}

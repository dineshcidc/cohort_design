/* ============================================================================
   SEMESTER TRACK — where a cohort is in its programme

   Lifted out of the Dashboard's CohortsInFlight on 2026-09-07 when #9 needed
   the same thing. It was already the right design there; copying it would have
   been the second copy of a component that appears on #9, #10 and #8 as well.

   SEMESTER IS A TRACK, NOT A FRACTION. "3 of 5" is legible but it has to be
   read; five segments with three filled is understood before it is read, and
   being scannable is this cell's entire job. The fraction stays beside it for
   the exact number and for speech.

   ⚠️ THE TRACK MUST NEVER READ AS A TIMELINE THAT GREYS OUT AHEAD OF THE
   STUDENT. That mistake belongs to #8, where academic courses are genuinely
   taken out of order and no cell is ever locked — and this component is not
   allowed to teach it here first. The unfilled segments are "semesters this
   cohort has not reached", not "work that is closed".

   ⚠️ Segment count comes from `of`, per cohort, never from a constant. RN runs
   5, PN runs 3, and Client Q12 (2026-09-07) confirmed Mobility runs 2 OR 3
   depending on the individual student's route — so even one programme cannot
   be assumed to have one length. A hard-coded five would have been wrong for
   half the rows on #9.
   ========================================================================= */

export default function SemesterTrack({ semester, of, shown, className = "" }) {
  /* ── 🔴 THE PIPS AND THE WORDS ANSWER DIFFERENT QUESTIONS — 2026-09-15 ──
     Betty's point 7 was about this label: "0527 transition would advance to
     semester four", and it read "2 of 3".

     The PIPS are how far through the run a cohort is — three terms, second
     one lit — and that is still exactly right for every programme. The WORDS
     were the same two numbers written out, which was fine only while every
     programme's numbering started at one. Transition's no longer does: its
     second term is semester FOUR, because a Mobility student sits in the ADN
     classroom for NUR 211.

     `shown` is that number, or `null` while the cohort is still on the bridge.
     Left out, the label behaves exactly as it always did — which is what the
     other three programmes want. */
  const label =
    shown === undefined
      ? `${semester} of ${of}`
      : shown === null
        ? "Bridge"
        : `Semester ${shown}`;

  return (
    <span className={["inline-flex items-center gap-2.5", className].join(" ")}>
      {/* Decorative: the fraction beside it carries the same fact in words,
          so a screen reader hearing both would hear it twice. */}
      <span className="inline-flex gap-[3px]" aria-hidden="true">
        {Array.from({ length: of }, (_, i) => (
          <span
            key={i}
            className={[
              "h-1.5 w-2.5 rounded-xs",
              i < semester ? "bg-action" : "bg-line",
            ].join(" ")}
          />
        ))}
      </span>

      <span className="whitespace-nowrap font-mono text-data text-ink-2">
        {label}
      </span>
    </span>
  );
}

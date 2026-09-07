/* ============================================================================
   MEMBERSHIP MARKER — 🅑, the second shared primitive of the Cohorts module

   Designed here in #10 because the Roster is where it is born, but like the
   identity chip it is not a piece of one screen: it reappears in #12's
   disposition list, #14's drawer and #16's student profile. One pattern,
   decided once.

   ── WHAT IT MARKS, AND WHY IT IS PERMANENT ──────────────────────────────
   A cohort has two doors, and which one a student came through changes a
   regulatory number for the rest of time:

     ORIGINAL INTAKE     counted in the census headcount, so counted in the
                         DENOMINATOR of this cohort's completion rate
     REINSTATED JOINER   entered mid-programme, and is EXCLUDED from that
                         denominator forever

   The proof is in the client's own workbook. `Semester 3 - PN A p.m. (0824)`
   records Started 14 and Ended 14, and states the completion rate as
   11/12 = 91.6%. Fourteen students graduated; two of them had joined by
   reinstatement, so they are simply not in the arithmetic — they count toward
   the rate of the cohort they originally started in.

   That single fact is why the data model must remember, per student and
   forever, which cohort they started in and which they graduated with. This
   marker is that fact made visible.

   ── IT IS NOT A STATUS, AND THE ROSTER KEEPS THEM IN SEPARATE COLUMNS ───
   A reinstated student can also be mid-withdrawal, or carrying an Incomplete.
   Membership is how they got here and never changes; status is where they are
   today and changes constantly. Folding both into one "flag" column would mean
   a student in two states could only show one of them — and it would invite
   counting a reinstated joiner as an exception, which inflates every exception
   figure on the Dashboard.

   ── COLOUR COMES FROM THE CLIENT, NOT FROM US ───────────────────────────
   The design system's status palette already holds `st-reinstated` — a grey
   fill described in its own comment as "Reinstated — permanent, never
   cleared (client: grey)". That is their own convention, taken from their
   COLOR CODES worksheet, and staff read it fluently. Inventing a different
   treatment here would be teaching them a second vocabulary for a thing they
   already have a colour for.

   ⚠️ COLOUR IS NEVER THE ONLY SIGNAL. The design system's rule, and it is
   load-bearing rather than decorative: these rosters get printed and emailed,
   which is a stated client requirement. So the marker is fill + edge + the
   WRITTEN WORD, and `data-status` gives it a left stripe in print via the
   rule in index.css. In greyscale the word and the stripe still carry it.

   ── ORIGINAL INTAKE RENDERS AS PLAIN TEXT ───────────────────────────────
   Not as a second chip. Roughly nine of every ten rows are original members,
   so chipping them would put a badge on almost every line and the marker
   would stop marking anything — the eye needs the majority to be quiet for
   the minority to be visible. The word is still written, because "blank means
   original intake" is a convention a new member of staff cannot see.
   ========================================================================= */

export default function MembershipMarker({ membership, entrySemester }) {
  if (membership === "reinstated") {
    return (
      <span
        /* Drives the print stripe in index.css. `currentColor` there resolves
           to the text colour set below, so the stripe is the same family as
           the fill rather than a black bar. */
        data-status="reinstated"
        className={[
          "inline-flex items-center gap-1.5 rounded-sm border-l-2 py-0.5 pl-2 pr-2",
          "border-st-reinstated-edge bg-st-reinstated-fill text-st-reinstated-text",
        ].join(" ")}
      >
        <span className="text-label font-medium">Reinstated</span>
        {entrySemester != null && (
          /* The entry semester is half the fact. "Reinstated" alone does not
             say where they re-entered the programme, and that is what decides
             which requirements they still owe. */
          <span className="font-mono text-data">Sem {entrySemester}</span>
        )}
      </span>
    );
  }

  return <span className="text-sm text-ink-muted">Original intake</span>;
}

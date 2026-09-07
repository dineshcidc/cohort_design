/* ============================================================================
   COHORT IDENTITY — 🅐, the first thing designed in the Cohorts module

   This is designed before any screen because it is not a piece of #9. It is
   reused, unchanged, in EIGHT places: #9 rows, #10's header, #12's and #13's
   modal headers, #14's drawer, #8's cohort selector, #7's Dashboard table and
   #16's student profile. Getting it wrong once costs eight redraws, so it gets
   its own component and its own argument.

   ── WHY FOUR PARTS AND NOT ONE ──────────────────────────────────────────
   The client names a cohort by its code — 1226, 0527 — which is the MMYY of
   expected graduation. It is their own convention and it is a good one,
   because unlike a worksheet name it does not change when the cohort advances.

   But the code is NOT an identifier, and this is the trap the whole component
   exists to prevent:

     1226 RN  graduating December 2026
     1226 PN  graduating December 2026    ← same code, different cohort

   Both are 1226. So programme can never be dropped to save a column. That much
   was already known. Client Q5 (2026-09-07) settled how much further it goes:

     Q:  Do "PN a" and "PN b" mean your Martin and Bibb sites?
     A:  "Yes, they stand for the Martin campus and the Bibb campus"

   That answer did two things at once. It KILLED a fifth part — the A/B suffix
   is a site, not a parallel section, so there is no section to render. And it
   left the fourth standing, because their own worksheet is named

     "Semester 1- PN -A p.m. (graduates 0824)"

   where `A` is the campus and `p.m.` is the sitting. Two separate tokens. A
   morning and an afternoon PN cohort at Martin graduating the same month
   differ ONLY by sitting, and the demo data carries exactly that pair (0825 PN
   Martin a.m. / p.m.) so the case is on screen rather than theoretical.

   Final shape, decision D3:

     code · programme │ track · site · sitting
     ─────────────────┘ └──────────────────────
     the NAME            the QUALIFIERS

   ── WHY THE SPLIT FALLS THERE ───────────────────────────────────────────
   Code and programme are the name because together they are the minimum that
   is ever unique enough to say out loud — "the 1226 RN cohort" is how staff
   refer to it. Track, site and sitting are qualifiers: they disambiguate when
   two cohorts collide, and most of the time they are simply context. So the
   name gets the headline weight and the qualifiers get a quiet second line.

   Rendering the whole thing at one weight was tried first and it reads as a
   string of five equal facts, which is precisely what an identity must not be:
   the eye has nothing to land on, and the code — the one thing the client
   actually says — is buried in the middle of it.

   ── OMISSION IS PART OF THE DESIGN ──────────────────────────────────────
   Any qualifier that is `null` is dropped, not rendered as an em dash or a
   blank. A Transition cohort has no track; printing "— · Martin" would state
   that something is missing when nothing is. This matters most for `sitting`:
   if a programme runs only one sitting at a site, showing "a.m." on every row
   is noise that means nothing, so the data carries `null` and the chip stays
   short. The LAYOUT still reserves the room, which is the point of designing
   for four parts before the fourth one appears.

   ── THE ACCESSIBLE NAME IS THE FULL IDENTITY ────────────────────────────
   In #9 this block sits inside a stretched row link, so this component's text
   IS the link's accessible name. A screen-reader user hearing "1226" alone
   would get the same ambiguity the sighted design works to avoid, so
   `fullName()` composes the complete identity and the two-line variant marks
   its separator decorative. Six rows announcing "1226 RN, Traditional, Martin,
   morning" is longer to hear and it is the only version that is true.

   "a.m."/"p.m." are expanded to "morning"/"afternoon" for speech only —
   synthesisers read "a.m." as the letter A followed by the word "em".
   ========================================================================= */

/* Middle dot with hair spaces. A bare "·" between two words at 13.5px reads
   as a bullet joining them into one token; the spaces keep the parts separate
   without spending the width a slash or a pipe would. */
const SEP = " · ";

function qualifiers(cohort) {
  return [cohort.track, cohort.site, cohort.sitting].filter(Boolean);
}

/* One string, for aria-label / title / document titles. Not derived from the
   rendered markup, because the rendered markup deliberately drops a separator
   and splits across two lines — the two representations have different jobs. */
export function fullName(cohort) {
  const spoken = { "a.m.": "morning", "p.m.": "afternoon" };
  return [
    cohort.code,
    cohort.program,
    cohort.track,
    cohort.site,
    cohort.sitting && spoken[cohort.sitting],
  ]
    .filter(Boolean)
    .join(", ");
}

export default function CohortIdentity({
  cohort,
  /* `inline` is for a single line of running text — a modal title, a drawer
     header, a breadcrumb. The stacked default is for table rows and page
     headers, where a second line costs nothing because the row is already
     two lines tall from the figures beside it. */
  inline = false,
  /* Page headers and modal titles need the code larger than a table row does.
     Two sizes, not a scale — a third would be a decision nobody could
     defend later. */
  size = "row",
  className = "",
}) {
  const parts = qualifiers(cohort);
  const codeSize = size === "lead" ? "text-h2" : "text-body";

  if (inline) {
    return (
      <span className={["inline-flex items-baseline gap-1.5", className].join(" ")}>
        <span className={["font-mono font-medium text-ink", codeSize].join(" ")}>
          {cohort.code}
        </span>
        <span className="text-sm text-ink-2">{cohort.program}</span>
        {parts.length > 0 && (
          <span className="text-sm text-ink-muted">
            {SEP}
            {parts.join(SEP)}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={["block min-w-0", className].join(" ")}>
      <span className="flex items-baseline gap-1.5">
        <span className={["font-mono font-medium text-ink", codeSize].join(" ")}>
          {cohort.code}
        </span>
        {/* Programme is on the NAME line, not with the qualifiers. It is the
            part that makes the code unique, so it cannot be demoted to
            context — that is the 1226-RN-vs-1226-PN collision restated as
            typography. */}
        <span className="text-sm font-medium text-ink-2">{cohort.program}</span>
      </span>

      {parts.length > 0 && (
        <span className="mt-0.5 block truncate text-sm text-ink-muted">
          {parts.join(SEP)}
        </span>
      )}
    </span>
  );
}

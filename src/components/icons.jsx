/* ============================================================================
   ICONS
   ----------------------------------------------------------------------------
   Hand-drawn rather than pulled from a library, for one reason that matters at
   68px: the sidebar is icon-only by default, so these glyphs ARE the
   navigation. (Seven of them as of the Phase 1 scope cut; eight when
   Graduates & Outcomes returns.) A mixed set — some filled, some outlined, some optically 18px
   and some 22px — reads as clutter at that size and there is no label to
   rescue it.

   One family, one grid: 20×20 viewBox, 1.6 stroke, round caps and joins, no
   fills, everything inset to leave a 2px margin so nothing touches the edge.

   Two are deliberately NOT the obvious choice:

     · Reports is a document, not a bar chart. A bar chart at 20px is three
       ascending bars, which is the product's own logo mark — the sidebar
       would appear to have the app icon twice.

     · Setup is sliders, not a gear. A gear at 20px turns to mush, and it says
       "preferences" when this section is programs, courses, sites and
       terms — structural data the whole system depends on.
   ========================================================================= */

function Icon({ children, size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ── navigation ─────────────────────────────────────────────────────────── */

/* NOT a navigation icon — it marks the Developer guide, which is not part of
   the product. A flowchart is the one glyph nobody misreads: a node, a split,
   two nodes. Drawn with the same 20px grid and 1.6 stroke as the rest so it
   does not look imported, but it never appears in the rail. */
export const FlowIcon = (p) => (
  <Icon {...p}>
    <rect x="6.5" y="2" width="7" height="5" rx="1.5" />
    <rect x="1.5" y="13" width="6" height="5" rx="1.5" />
    <rect x="12.5" y="13" width="6" height="5" rx="1.5" />
    <path d="M10 7v4M4.5 13v-2h11v2" />
  </Icon>
);

export const DashboardIcon = (p) => (
  <Icon {...p}>
    <rect x="2.5" y="2.5" width="6" height="6" rx="1.5" />
    <rect x="11.5" y="2.5" width="6" height="6" rx="1.5" />
    <rect x="2.5" y="11.5" width="6" height="6" rx="1.5" />
    <rect x="11.5" y="11.5" width="6" height="6" rx="1.5" />
  </Icon>
);

/* A grid with a header row and a frozen first column — literally the Tracker. */
export const TrackerIcon = (p) => (
  <Icon {...p}>
    <rect x="2.5" y="3" width="15" height="14" rx="2" />
    <path d="M2.5 7.5h15M7.5 7.5v9.5" />
  </Icon>
);

/* Stacked plates: a cohort is a batch that moves through together. */
export const CohortsIcon = (p) => (
  <Icon {...p}>
    <path d="M10 2.5 17.5 6 10 9.5 2.5 6l7.5-3.5Z" />
    <path d="M2.5 10 10 13.5 17.5 10" />
    <path d="M2.5 14 10 17.5 17.5 14" />
  </Icon>
);

export const StudentsIcon = (p) => (
  <Icon {...p}>
    <circle cx="10" cy="6.75" r="3.25" />
    <path d="M3.75 17.25a6.25 6.25 0 0 1 12.5 0" />
  </Icon>
);

/* PHASE 2. Graduates & Outcomes was deferred on 2026-09-03, so this has no
   caller today. Kept rather than deleted: the section returns, and redrawing a
   glyph to match a family it no longer sits in is harder than it sounds. */
export const GraduatesIcon = (p) => (
  <Icon {...p}>
    <path d="M10 3 18 7l-8 4-8-4 8-4Z" />
    <path d="M5 9v4.25c0 1.5 2.24 2.75 5 2.75s5-1.25 5-2.75V9" />
  </Icon>
);

export const ReportsIcon = (p) => (
  <Icon {...p}>
    <path d="M4.5 2.5h7L15.5 6.5v11h-11v-15Z" />
    <path d="M11 2.5v4h4.5M7.5 10.5h5M7.5 13.5h3" />
  </Icon>
);

export const SetupIcon = (p) => (
  <Icon {...p}>
    <path d="M2.75 6h5.5M11.75 6h5.5M2.75 14h5.5M11.75 14h5.5" />
    <circle cx="10" cy="6" r="1.9" />
    <circle cx="10" cy="14" r="1.9" />
  </Icon>
);

export const AdminIcon = (p) => (
  <Icon {...p}>
    <path d="M10 2.5 16.5 5v5.25c0 3.4-2.6 6.15-6.5 7.25-3.9-1.1-6.5-3.85-6.5-7.25V5L10 2.5Z" />
    <path d="M7.5 9.75 9.5 11.75l3.25-3.5" />
  </Icon>
);

/* ── header + chrome ────────────────────────────────────────────────────── */

export const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="8.75" cy="8.75" r="5.25" />
    <path d="M12.75 12.75l4 4" />
  </Icon>
);

/* A panel, not a hamburger. Three lines say "menu"; this says "the thing on
   the left folds away", which is what the control actually does. */
export const PanelToggleIcon = (p) => (
  <Icon {...p}>
    <rect x="2.5" y="3.5" width="15" height="13" rx="2" />
    <path d="M7.75 3.5v13" />
  </Icon>
);

/* PHASE 2, with Academic Terms and the header term chip. Same reasoning as
   GraduatesIcon above. */
export const TermIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="4.25" width="14" height="12.25" rx="2" />
    <path d="M3 8h14M7 4.25V2.5M13 4.25V2.5" />
  </Icon>
);

export const ChevronDownIcon = (p) => (
  <Icon {...p}>
    <path d="M5.5 8l4.5 4.5L14.5 8" />
  </Icon>
);

/* In use from #9: it is the tick on a chosen filter option. Was uncalled after
   the term menu was removed. */
export const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="M4.5 10.5 8 14l7.5-8" />
  </Icon>
);

/* The glyph on every Create and Add control in the app. A bare plus rather
   than a plus-in-a-circle: the circle adds a second shape at 16px that reads
   as a target to hit, and this always sits beside its own label. Arms stop at
   4.5/15.5 like the rest of the family, so it keeps the 2px margin and lines
   up optically with the chevrons. */
export const PlusIcon = (p) => (
  <Icon {...p}>
    <path d="M10 4.5v11M4.5 10h11" />
  </Icon>
);

/* Deactivate, at #56. A circle with a bar through it — the one glyph nobody
   misreads as anything but "no entry".

   ⚠️ NOT A BIN, and the difference is the whole of screen #56. Deleting a user
   would orphan two years of grade changes that name them; deactivating takes
   the sign-in away and leaves the person on every record they touched. A bin
   here would promise a thing the product must never do.

   Reactivating uses CheckCircleIcon rather than a mirrored version of this —
   an "un-ban" glyph does not exist, and a tick is what the row is going back
   to. */
export const BanIcon = (p) => (
  <Icon {...p}>
    <circle cx="10" cy="10" r="6.5" />
    <path d="M5.4 5.4 14.6 14.6" />
  </Icon>
);

/* View, at #49's action column. An eye, drawn as two arcs rather than an
   ellipse with a circle in it — at 16px a filled-looking lens turns to a blob,
   and the pair of arcs keeps the same open-stroke weight as every other glyph
   in this family.

   ⚠️ IT OPENS A READ-ONLY DIALOG, not a page. There is no site detail screen
   and there should not be: a site is four facts, three of which are already on
   the row it was clicked from. What the eye is for is the fourth — reading the
   record without being in a form that could change it. */
export const EyeIcon = (p) => (
  <Icon {...p}>
    <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" />
    <circle cx="10" cy="10" r="2.25" />
  </Icon>
);

/* Guides → Survey timeline (2026-09-25). A rail with three stops and a line
   to each — the page it opens is exactly that, drawn large. */
export const TimelineIcon = (p) => (
  <Icon {...p}>
    <path d="M5.5 3.5v13" />
    <circle cx="5.5" cy="4.5" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="5.5" cy="10" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="5.5" cy="15.5" r="1.6" fill="currentColor" stroke="none" />
    <path d="M9.5 4.5h7M9.5 10h5M9.5 15.5h6" />
  </Icon>
);

/* The six-month survey list, on the graduated cohort (2026-09-25). An envelope: the
   body, and the flap as one stroke — the family's 2px inset kept at 3.5/16.5
   so it sits level with the eye and the tick beside it. */
export const MailIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="5" width="14" height="10" rx="1.5" />
    <path d="m3.5 6 6.5 5 6.5-5" />
  </Icon>
);

/* Delete, at #49's action column. A bin: lid, body, and the two lines that
   stop it reading as a plain bucket at 16px.

   ⚠️ IT IS NOT ALWAYS AVAILABLE, and #49 is careful about that rather than
   hiding it — a site with students on its roster cannot be removed, and the
   dialog says why. An absent control sends somebody hunting; a present one
   that explains itself answers the question once. */
export const TrashIcon = (p) => (
  <Icon {...p}>
    <path d="M3.5 5.5h13M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5" />
    <path d="M5 5.5 5.7 16a1 1 0 0 0 1 .9h6.6a1 1 0 0 0 1-.9L15 5.5" />
    <path d="M8.5 8.5v5M11.5 8.5v5" />
  </Icon>
);

/* Edit, at #46. A pencil on the same 20px grid — body, nib and the ferrule
   line that stops it reading as a plain diagonal at 16px.

   ⚠️ A PENCIL RATHER THAN A GEAR OR A SLIDER, because it opens a screen where
   you change WHAT IS WRITTEN DOWN. The rail's Setup glyph is sliders and says
   "configuration"; this says "rewrite this semester", which is a different
   promise and a much narrower one. */
export const EditIcon = (p) => (
  <Icon {...p}>
    <path d="M4.5 15.5v-3L13 4a1.77 1.77 0 0 1 2.5 2.5L7 15.5H4.5Z" />
    <path d="M11.5 5.5 14.5 8.5" />
  </Icon>
);

/* Remove, at #46. A bare cross on the same grid as PlusIcon — arms from 5.5
   to 14.5 rather than 4.5 to 15.5, because a diagonal reads optically longer
   than an orthogonal stroke of the same length and would otherwise sit larger
   than the plus it undoes.

   ⚠️ NOT A DELETE. It takes a course out of ONE SEMESTER; the course stays in
   the catalogue and may still be taught by three other programs. A bin
   would promise something #46 deliberately does not do, and #48's note says
   why deletion is nobody's job yet. */
export const XIcon = (p) => (
  <Icon {...p}>
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
  </Icon>
);

export const UserIcon = (p) => (
  <Icon {...p}>
    <circle cx="10" cy="7" r="3" />
    <path d="M4.5 16.5a5.5 5.5 0 0 1 11 0" />
  </Icon>
);

export const KeyIcon = (p) => (
  <Icon {...p}>
    <circle cx="7" cy="13" r="3.25" />
    <path d="M9.4 10.6 16 4M13.5 6.5l2 2" />
  </Icon>
);

export const SignOutIcon = (p) => (
  <Icon {...p}>
    <path d="M12.5 6V4.5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V14" />
    <path d="M8.5 10h9M14.5 7l3 3-3 3" />
  </Icon>
);

/* ── dashboard (#7) ─────────────────────────────────────────────────────── */

/* The queue's affordance and the drill-through arrow on every figure. Drawn
   at the same 1.6 stroke as the navigation set even though it renders at 14px
   here — a thinner chevron at that size reads as a rendering artefact. */
export const ChevronRightIcon = (p) => (
  <Icon {...p}>
    <path d="M8 5.5 12.5 10 8 14.5" />
  </Icon>
);

/* Deadline. A clock, not an exclamation mark: the queue's rows are dated work,
   not warnings, and an alarm glyph on every row would shout at a Director who
   opens this screen every single morning. */
export const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="10" cy="10" r="7.5" />
    <path d="M10 5.75V10l2.75 2" />
  </Icon>
);

/* The Needs Attention empty state, and nothing else. Deliberately NOT the
   status palette's green — that green means "opted out permanently". This is
   the app's own voice, so it is drawn in the primary. */
export const CheckCircleIcon = (p) => (
  <Icon {...p}>
    <circle cx="10" cy="10" r="7.5" />
    <path d="M6.75 10.25 9 12.5l4.25-4.75" />
  </Icon>
);

/* Download PDF on the ACEN and ABN reports (Betty, 2026-10-01). An arrow
   into a tray: the file lands somewhere, it does not open a page. */
export const DownloadIcon = (p) => (
  <Icon {...p}>
    <path d="M10 3.5v9" />
    <path d="M6.25 9 10 12.75 13.75 9" />
    <path d="M3.75 13.5v1.75c0 .69.56 1.25 1.25 1.25h10c.69 0 1.25-.56 1.25-1.25V13.5" />
  </Icon>
);

/* An exception, not an emergency. A triangle is the only glyph that reads as
   "look at this" at 18px without the shouting of a filled circle-bang, and the
   Dashboard's exception stat is a number to notice, not an alarm. */
export const AlertIcon = (p) => (
  <Icon {...p}>
    <path d="M10 3.2 18 16.5H2L10 3.2Z" />
    <path d="M10 8.4v3.2" />
    <path d="M10 14.1h.01" />
  </Icon>
);

/* A rate. A rising LINE, not bars — the icon set's own rule keeps bars out of
   the product because three ascending bars is the wordmark, and a chart icon
   would make the app look like it had its logo twice. */
export const TrendIcon = (p) => (
  <Icon {...p}>
    <path d="M2.5 13.5 7 9l3 3 7-7" />
    <path d="M13 5h4.5v4.5" />
  </Icon>
);

/* ── FULL VIEW, both directions ──────────────────────────────────────────
   Four corners rather than a diagonal arrow pair, and the difference matters
   at 20px on a 1.6 stroke: two arrows crossing the middle of the box turn to
   mush, while four short brackets stay four distinct marks. It is also the
   shape every spreadsheet and video player uses for this, which is the point —
   nobody should have to learn what this button does.

   Collapse is the same glyph with the brackets facing inward. Drawn as a
   separate icon rather than a rotation, because a rotated expand icon is
   still an expand icon and the button has to say which way it goes. */
export const ExpandIcon = (p) => (
  <Icon {...p}>
    <path d="M8 2.5H2.5V8" />
    <path d="M12 2.5h5.5V8" />
    <path d="M12 17.5h5.5V12" />
    <path d="M8 17.5H2.5V12" />
  </Icon>
);

export const CollapseIcon = (p) => (
  <Icon {...p}>
    <path d="M2.5 8H8V2.5" />
    <path d="M17.5 8H12V2.5" />
    <path d="M17.5 12H12v5.5" />
    <path d="M2.5 12H8v5.5" />
  </Icon>
);

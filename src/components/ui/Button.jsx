import { PlusIcon } from "../icons";

/* ----------------------------------------------------------------------------
   Button

   TWO VARIANTS, and the second one arrived at #9 rather than being invented
   ahead of it — which is the rule this file has followed since Day 2 removed a
   component kit built before the screens that would use it.

   ── `primary` — 44px, solid azure, shadow ───────────────────────────────
   For the one action that COMPLETES a form: Sign in, Save cohort, Confirm
   advance. It is matched to the 44px fields above it, and the shadow is what
   makes it read as the end of a sequence you have been filling in.

   ── `create` — 36px, light azure, no shadow, leading icon ────────────────
   For Create and Add, everywhere in the application. Dinesh's call, 2026-09-07,
   reviewing #9.

   The first pass used `primary` here and it was wrong for a reason worth
   keeping: a solid azure block at 44px is the visual weight of "finish what
   you are doing", and Create is the opposite — it STARTS something, from a
   screen where the content is the point. On a list page the heaviest object
   should be the list, and a filled 44px button in the header out-shouted a
   ten-row table.

   Three properties, each doing a job:

     LIGHT FILL     azure-50 with azure-600 text and an azure-200 hairline.
                    Unmistakably the accent, and unmistakably not the same
                    object as a form's submit button.
     36px           the app's chrome height — the same as #9's filter chips
                    and lens. Two heights in the system, and the rule is
                    simple: 44px is for controls you fill in, 36px is for
                    controls that act on content.
     NO SHADOW      the design system's elevation rule, applied. Shadows are
                    for things that genuinely float; this sits on the page.
                    A shadow under a pale fill also reads as a disabled solid
                    button, which is the one thing it must not look like.

   THE ICON IS PART OF THE VARIANT, not an option passed in. "Keep one good
   light bg with icon" was the instruction, and the way a pattern actually
   stays consistent across twenty screens is by not being re-decided on each
   one. `create` defaults to a plus; `icon` overrides it for the rare Add that
   is not a plus, and `icon={null}` drops it.

   ⚠️ WHY THIS IS NOT THE SAME TREATMENT AS AN ACTIVE FILTER CHIP. #9's chips
   used azure-50 + azure-200 + azure-600 for their active state, which is
   exactly this fill — two different objects wearing one costume, 60px apart.
   Resolved by splitting the meaning rather than the colour:

       FILLED tint  = an action you can take     (this button)
       OUTLINED     = a state something is in    (an active filter chip)

   So chips became white with an azure border and azure text. Filled reads as
   pressable, outlined reads as set, and the palette stays one colour.
   -------------------------------------------------------------------------- */

function Spinner() {
  return (
    <svg className="size-4 animate-spin" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <path
        d="M14.5 8A6.5 6.5 0 0 0 8 1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── `action` — 36px, solid azure, no shadow ─────────────────────────────
   Added at #10 for Advance and Graduate, which are neither of the above.

   They are not `create`: Advance rewrites every student record in the cohort
   and replaces the client's worksheet-renaming ritual outright. A pale fill
   would make the most consequential button in the product the quietest thing
   in its own header.

   They are not `primary` either: 44px with a shadow belongs at the end of a
   form you have filled in, and this sits in a page header beside a 36px Add
   students. Two heights side by side reads as a mistake rather than a
   hierarchy.

   So: the chrome height, the solid fill. Which gives one clean ladder at 36px
   —— solid = the consequential action, light = the secondary one —— and keeps
   44px meaning exactly one thing, "this completes the form".

   No shadow, because it does not float; the elevation rule holds. */
const VARIANTS = {
  primary: [
    "h-11 px-5 text-body font-medium",
    "bg-action text-ink-invert shadow-action",
    "hover:bg-action-hover active:bg-action-press",
  ].join(" "),

  action: [
    "h-9 px-3.5 text-sm font-medium",
    "border border-transparent bg-action text-ink-invert",
    "hover:bg-action-hover active:bg-action-press",
  ].join(" "),

  create: [
    "h-9 px-3.5 text-sm font-medium",
    "border border-action-edge bg-action-wash text-action",
    "hover:border-action hover:bg-azure-100 active:bg-action-edge",
  ].join(" "),

  /* ── TWO MORE GROUNDS, ADDED AT #8 ON 2026-09-09 ──────────────────────
     The Tracker's title row carries THREE actions side by side — Full view,
     Print and Bulk entry — and they are peers, not a primary with two
     fallbacks. With only `create` available for a light button all three wore
     the same azure wash, and Dinesh's note was the right one: a row of three
     identical buttons tells a reader nothing about which is which, so every
     press starts by reading a label.

     They are not a hierarchy. `create` keeps the accent for the one that does
     the WORK; `quiet` and `outline` separate the two that do not, by ground
     rather than by weight. All three stay 36px and all three stay light —
     a solid fill at the top of a screen whose entire colour budget is spent on
     eight status tints would out-shout the data.

       create   azure wash    the action the screen exists for
       quiet    grey fill     a peer action, ordinary
       outline  white         a peer action, quietest — chrome, not data */
  quiet: [
    "h-9 px-3.5 text-sm font-medium",
    "border border-line bg-surface-alt text-ink-2",
    "hover:border-line-strong hover:bg-slate-200 active:bg-slate-300",
  ].join(" "),

  outline: [
    "h-9 px-3.5 text-sm font-medium",
    "border border-line-strong bg-surface text-ink-2",
    "hover:border-ink-faint hover:bg-surface-sunk active:bg-surface-alt",
  ].join(" "),
};

export default function Button({
  children,
  variant = "primary",
  /* `undefined` takes the variant's default glyph, `null` removes it. A plain
      default parameter cannot tell those two apart. */
  icon,
  type = "button",
  loading = false,
  loadingLabel = "Working…",
  disabled = false,
  fullWidth = false,
  className = "",
  ...rest
}) {
  const isDisabled = disabled || loading;

  /* Only `create` has a default glyph, and only because it was born as the
     "Create cohort" button. The two grounds added at #8 have none: they are
     grounds, not meanings, and a plus sign on a Print button would be wrong in
     a way that is hard to notice and easy to ship. */
  const Glyph =
    icon === undefined ? (variant === "create" ? PlusIcon : null) : icon;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-field",
        "transition-[background-color,border-color,box-shadow,opacity] duration-quick ease-out-soft",
        VARIANTS[variant],
        "disabled:cursor-not-allowed",
        /* Loading keeps full colour — the work IS happening, the button is
           not unavailable. Genuine disable is what fades. */
        loading ? "opacity-100" : "disabled:opacity-45 disabled:shadow-none",
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {loading ? (
        <Spinner />
      ) : (
        /* 16px against a 13.5px label. The icon family is drawn on a 20px
           grid with a 2px inset, so 16 renders the glyph at ~12.8px of ink —
           optically the same height as the cap-height beside it. Matching the
           icon size to the font size makes the glyph look small. */
        Glyph && <Glyph size={16} />
      )}
      <span>{loading ? loadingLabel : children}</span>
    </button>
  );
}

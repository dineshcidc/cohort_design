/* ----------------------------------------------------------------------------
   Field — the label/hint wrapper, and the one place a form control's look is
   decided

   ── EMPTY AND FILLED LOOK DIFFERENT, ON PURPOSE ─────────────────────────
   Dinesh's call at #11, and it earns its keep on a form with eight controls:
   an admin filling this in should be able to see what is left to do without
   reading a single label.

     EMPTY   sunken — slate-25 ground, the soft hairline, placeholder in
             ink-muted. Reads as a slot waiting for something.
     FILLED  raised — white ground, the STRONG hairline, ink text at medium
             weight. Reads as settled.

   So a half-finished form is legible as a pattern of grey gaps in a column of
   white, from across a desk.

   ⚠️ THE DIFFERENCE IS NEVER COLOUR ALONE, and this is where a tinted-empty
   pattern usually goes wrong: grey commonly signals DISABLED. Three things
   keep these apart, and all three are needed —

     · the border gets STRONGER when filled, not just the fill lighter, so the
       change is visible in greyscale and to a colour-blind reader
     · the text goes from ink-muted placeholder to ink at font-medium
     · a genuinely disabled control drops to 45% opacity and loses its
       pointer, which neither of these states does

   There is precedent in the system rather than invention: the App Shell's
   global search is a filled grey input by default, so "grey ground means an
   empty input" is already vocabulary here.

   ── WHY THE CLASSES LIVE IN A FUNCTION ──────────────────────────────────
   `fieldClass` is shared by the text input, the number input, the date input
   AND the custom Select's trigger button. A Select whose trigger is a pixel
   off from the input beside it is the thing that makes a form look assembled
   rather than designed — so there is exactly one definition and everything
   reads from it.
   -------------------------------------------------------------------------- */

export function fieldClass({ filled, invalid = false, mono = false } = {}) {
  return [
    /* 44px. The design system's rule: 44 is for controls you FILL IN, 36 for
       controls that act on content. This is the former. */
    "block h-11 w-full rounded-field border px-3 text-left text-sm",
    "transition-[color,background-color,border-color,box-shadow] duration-instant ease-out-soft",
    mono ? "font-mono" : "",

    /* ⚠️ EMPTY AND FILLED SWAPPED THEIR FILLS, 2026-09-08 — Dinesh's call, and
       it reverses the decision recorded on 2026-09-07 ("empty = sunken, filled
       = raised"). Recorded rather than quietly changed, because the old rule
       was deliberate and the new one is a different reading of the same idea:

         WAS   empty is sunken (grey), filled rises to white
         NOW   empty is plain white, filled takes a light fill

       The distinction the original rule existed to make is intact either way —
       an empty field and a filled one still differ in BOTH fill and border, so
       colour is never doing the work alone. What changes is which state gets
       the tint: a page of empty fields is now a page of white boxes rather
       than a page of grey ones, and the fills appear as the form gets
       answered. Contrast is unaffected: `surface-sunk` is slate-25, two points
       off white, and the filled state uses `text-ink` at full strength. */
    /* ── BORDERS LIGHTENED ONE STEP, 2026-09-11 — Dinesh's call at #57 ────
       Every resting border drops one rung on the slate ramp:

         empty    line (slate-200)    →  line-soft   (slate-100)
         filled   line-strong (300)   →  line        (slate-200)
         hovers   moved down with them, so each still lifts by one rung

       The RELATIONSHIP the rule above depends on is untouched: filled is
       still a step stronger than empty, in both the fill and the border, so
       the state is never carried by colour alone.

       ⚠️ AND THE NUMBER, BECAUSE THIS FILE MEASURES ITS OTHER DECISIONS.
       An empty field is white-on-white, so its border is the only thing
       drawing the control. slate-200 on white was 1.17:1; slate-100 is
       1.07:1. Neither meets 1.4.11's 3:1 for a component boundary — this
       makes an existing shortfall slightly worse rather than creating one.

       It is survivable here and it is worth knowing why: the states where
       the boundary actually has to be READ all keep a strong border —
       focus takes `action`, invalid takes `danger-500`, hover lifts a rung
       — and every field carries a persistent label above it rather than a
       placeholder inside it, so no control depends on its outline to be
       found. A field that only whispers until you touch it is a deliberate
       trade for a quieter page, not an oversight. Revisit if a field ever
       loses its visible label. */
    invalid
      ? "border-danger-500 bg-surface text-ink hover:border-danger-600"
      : filled
        ? "border-line bg-surface-sunk font-medium text-ink hover:border-line-strong"
        : "border-line-soft bg-surface text-ink-muted hover:border-line hover:bg-surface-sunk",

    "focus:border-action focus:bg-surface focus:shadow-focus-ring focus:outline-none",
    "focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-45",
  ].join(" ");
}

export default function Field({
  label,
  hint,
  htmlFor,
  required = false,
  /* Shown instead of `hint` when set, in danger tone. Errors replace guidance
     rather than stacking under it — two lines of small text below a control,
     one of them wrong, is how people miss the one that matters. */
  error,
  children,
  className = "",
}) {
  return (
    <div className={["min-w-0", className].join(" ")}>
      <label htmlFor={htmlFor} className="block text-label text-ink-2">
        {label}
        {required && (
          <span className="ml-0.5 text-danger-500" aria-hidden="true">
            *
          </span>
        )}
        {/* The asterisk is decorative; the input carries `required` for
            assistive tech. Announcing "star" on every label is noise. */}
      </label>

      <div className="mt-1.5">{children}</div>

      {error ? (
        <p className="mt-1.5 text-data text-danger-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-data text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

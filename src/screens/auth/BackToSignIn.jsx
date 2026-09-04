/* ----------------------------------------------------------------------------
   BackToSignIn — the escape hatch on screens #2–4.

   Every auth screen that is not Login needs exactly one way back, in exactly
   one place, worded the same way. Three near-identical copies is how "Back to
   login" on one screen becomes "Return to sign in" on the next.

   A PILL, NOT A LINK. It was a bare arrow glyph plus an underline, which read
   as an afterthought on a screen with one other control. As a pill it is
   obviously pressable, and the shape does real work: primary buttons here are
   8px (`rounded-field`), so a fully-rounded control is visibly a different
   KIND of thing — navigation, not the action of the screen.

   Deliberately SMALL and GREY: 36px against the primary's 44px, filled with
   slate-200 rather than white. The fill is what earns the size — a white chip
   on the ground is 1.06:1 and effectively invisible, so it had to borrow
   presence from a teal label instead. Filled, it reads as a control on its own
   and the label can go back to neutral ink, which keeps it from competing with
   the screen's real action.

   slate-200 and not surface-alt: surface-alt is only 1.07:1 against the app
   ground, which is not a grey chip, it is a chip you cannot see. slate-200 is
   the first stop that actually reads as filled.

   The arrow shifts 2px left on hover. It costs nothing and it points.
   -------------------------------------------------------------------------- */

function ArrowLeft() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-quick ease-out-soft group-hover:-translate-x-0.5"
    >
      <path
        d="M9.25 3.75 5 8l4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5 8h6.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function BackToSignIn({ label = "Back to sign in" }) {
  return (
    <div className="flex justify-center">
      <a
        href="#/"
        className={[
          "group inline-flex h-9 items-center gap-1.5 rounded-full px-3.5",
          "border border-line-strong bg-slate-200",
          "text-label text-ink-2",
          "transition-colors duration-quick ease-out-soft",
          "hover:border-slate-400 hover:bg-slate-300 hover:text-ink",
        ].join(" ")}
      >
        <ArrowLeft />
        {label}
      </a>
    </div>
  );
}

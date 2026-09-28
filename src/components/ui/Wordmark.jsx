import { product } from "../../config/institution";

/* ----------------------------------------------------------------------------
   Wordmark — the Cohort logo

   🆕 THE REAL LOGO — Dinesh, 2026-09-28. Until today this file drew a
   placeholder: three ascending bars in an azure tile, beside the product name
   set in type. It is now the college's Cohort logo, from
   `public/Cohortlogo.png`, in two cuts made from that one file:

     public/brand/cohort-logo.png   the full lockup, with "Track Today,
                                    Empower Tomorrow" — the sign-in hero and
                                    the open sidebar
     public/brand/cohort-mark.png   the C emblem alone — the collapsed
                                    sidebar and the browser tab

   🗑️ A third cut without the tagline ran the open sidebar for an hour.
   Dinesh: it "looks different" from the logo — the tagline is part of it.

   Each cut is trimmed to the artwork and resized to about twice the size it
   is shown at, so it stays sharp on a high-density screen without shipping
   the 3.6 MB, 7096px original to every page.

   ⚠️ THE LETTERS ARE WHITE, so the logo is for DARK grounds only — the
   sidebar and the sign-in hero, both navy. On a light surface "ohort" would
   vanish. That is why there is no light variant here: nothing in the app
   puts the logo on white today, and a future one needs its own artwork, not
   this file tinted.

   `sub` can take a line under the lockup; nothing passes one today — the
   "Nursing Programs" line came off the sign-in hero on Dinesh's review.
   -------------------------------------------------------------------------- */

const src = (file) => `${import.meta.env.BASE_URL}brand/${file}`;

/* The C emblem alone. `size` is its HEIGHT in px — the emblem is taller than
   it is wide (192 × 248), and a height is what lines it up with a row. */
export function Mark({ size = 28, className = "" }) {
  return (
    <img
      src={src("cohort-mark.png")}
      alt=""
      aria-hidden="true"
      draggable="false"
      style={{ height: size, width: "auto" }}
      className={["shrink-0 select-none", className].join(" ")}
    />
  );
}

/* The full lockup, tagline included — the sign-in hero and the open
   sidebar. `width` in px. */
export default function Wordmark({ width = 220, sub, className = "" }) {
  return (
    <div className={`flex flex-col items-start gap-2 ${className}`}>
      <img
        src={src("cohort-logo.png")}
        alt={`${product.name} — Track Today, Empower Tomorrow`}
        draggable="false"
        style={{ width, height: "auto" }}
        className="select-none"
      />
      {sub && <p className="text-label text-azure-200">{sub}</p>}
    </div>
  );
}

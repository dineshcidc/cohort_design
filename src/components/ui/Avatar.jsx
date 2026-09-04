/* ----------------------------------------------------------------------------
   Avatar — placeholder profile picture

   ⚠️ DUMMY ASSET. Drawn, not photographed, and that is deliberate on two
   counts:

     1  No network request. A stock-photo URL is a dependency that fails on a
        client's guest wifi, and the one place it would fail is a demo.
     2  No real person's face. A stranger's photograph standing in for a named
        staff member is the kind of placeholder that quietly ships.

   Illustrated also reads honestly as "no photo uploaded yet", which is what it
   actually means until #57 My Profile can accept one.

   The palette is the system's — azure-100 ground, slate-800 hair, azure-600
   garment — with ONE exception noted where it occurs: there is no skin tone in
   the design system, and inventing one as a token would be wrong. It is an
   illustration constant, declared here and used nowhere else.
   -------------------------------------------------------------------------- */

/* Illustration-only. Not a design token — do not reference it elsewhere. */
const SKIN = "#EFCDAF";

export default function Avatar({ size = 28, className = "", alt = "" }) {
  const labelled = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": "true" };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      {...labelled}
    >
      <defs>
        <clipPath id="avatar-clip">
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>

      <g clipPath="url(#avatar-clip)">
        <circle cx="20" cy="20" r="20" fill="var(--color-azure-100)" />

        {/* Hair, back mass — drawn before the face so it frames it. */}
        <path
          d="M20 5.5c6.4 0 10.6 4.7 10.6 12.2 0 3.8-.8 6.6-1.5 8.3l-2.6-1.4v-8.2c0-1.4-1.1-2.5-2.5-2.5h-8c-1.4 0-2.5 1.1-2.5 2.5v8.2l-2.6 1.4c-.7-1.7-1.5-4.5-1.5-8.3C9.4 10.2 13.6 5.5 20 5.5Z"
          fill="var(--color-slate-800)"
        />

        <path d="M17 23.5h6v6.5h-6z" fill={SKIN} />
        <ellipse cx="20" cy="18.4" rx="6.7" ry="7.5" fill={SKIN} />

        {/* Fringe */}
        <path
          d="M13.3 17.2c0-3.7 3-6.7 6.7-6.7s6.7 3 6.7 6.7c-1.6-1.7-4-2.6-6.7-2.6s-5.1.9-6.7 2.6Z"
          fill="var(--color-slate-800)"
        />

        {/* Shoulders, last so they sit in front of the neck. */}
        <path
          d="M20 28.2c6.6 0 11.9 4.2 12.2 11.8H7.8C8.1 32.4 13.4 28.2 20 28.2Z"
          fill="var(--color-azure-600)"
        />
      </g>
    </svg>
  );
}

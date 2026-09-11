import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { useProfile } from "../../config/profile";

/* ----------------------------------------------------------------------------
   ProfilePhoto — the signed-in user's picture

   ⚠️ DUMMY IMAGE, hotlinked from Unsplash. Dinesh's call, 2026-09-03. Two
   things about that are worth knowing rather than discovering:

     1  It is a network request. On a client's guest wifi, or offline, the
        header's avatar is the one thing that fails to load — which is why this
        falls back to the illustrated <Avatar> on error rather than leaving a
        broken-image glyph in the chrome.

     2  It is a real person's photograph standing in for a named staff member.
        Fine for our own review; it must be replaced before anything is shown
        to the client, and it cannot ship — Unsplash's licence covers use of
        the photo, not depicting someone as a user of a product.

   `referrerPolicy` is set so the app's URL is not sent to Unsplash on every
   page load.

   ── READS THE STORE, NOT THE CONSTANT — 2026-09-11, #57 ─────────────────
   It read `currentUser` from `session.js` until #57 gave staff a way to
   change their own picture. A constant cannot re-render, so the header would
   have kept the seed photo while the profile page showed the new one. See
   `config/profile.js` for why that store exists and why it is not a context.

   ⚠️ `failed` HAS TO RESET WHEN THE SOURCE CHANGES. Without the effect below,
   one broken URL would latch this component onto the fallback avatar for the
   rest of the session: upload a good photo afterwards and it would still draw
   initials, with nothing on screen explaining why. Keyed on `photoUrl` so a
   new picture gets its own fair attempt at loading.
   -------------------------------------------------------------------------- */

export default function ProfilePhoto({ size = 28, className = "" }) {
  const profile = useProfile();
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [profile.photoUrl]);

  if (failed || !profile.photoUrl) {
    return <Avatar size={size} className={className} />;
  }

  return (
    <img
      src={profile.photoUrl}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
      referrerPolicy="no-referrer"
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}

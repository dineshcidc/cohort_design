import { useState } from "react";
import Avatar from "./Avatar";
import { currentUser } from "../../config/session";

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

   The real one arrives with #57 My Profile, which is where staff upload their
   own. `referrerPolicy` is set so the app's URL is not sent to Unsplash on
   every page load.
   -------------------------------------------------------------------------- */

export default function ProfilePhoto({ size = 28, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !currentUser.photoUrl) {
    return <Avatar size={size} className={className} />;
  }

  return (
    <img
      src={currentUser.photoUrl}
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

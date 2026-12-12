// Public marketing media. Files live in /public/media and are loaded on demand,
// never bundled. Every stock clip, music track and synthetic narration used in
// these videos is recorded in the media licence manifest kept with the source
// project files (outside this repository).
//
// A video entry is only rendered when its files are listed here, so a missing
// asset falls back to the poster image instead of a broken player.

export const heroMedia = {
  desktop: {
    poster: "/hero/mspixelpulse-web-design-collaboration.webp",
    mp4: "",
    webm: "",
  },
  mobile: {
    poster: "/hero/mspixelpulse-web-design-collaboration-720.webp",
    mp4: "",
    webm: "",
  },
};

// Narrated videos use synthetic (text-to-speech) narration and licensed stock
// footage. People shown are stock actors, not MSPixelPulse clients.
export const agencyPromoVideo = null;
export const freeDemoPromoVideo = null;

// Public marketing media. Files live in /public/media and are loaded on demand,
// never bundled. Every stock clip, music track and synthetic narration used in
// these videos is recorded in the media licence manifest kept with the source
// project files (outside this repository).
//
// A video entry is only rendered when its files are listed here, so a missing
// asset falls back to the poster image instead of a broken player.
// Promos ship as MP4 only (H.264/AAC plays in every current browser).

export const heroMedia = {
  desktop: {
    poster: "/media/hero/hero-poster-desktop.webp",
    mp4: "/media/hero/hero-desktop.mp4",
    webm: "/media/hero/hero-desktop.webm",
  },
  mobile: {
    poster: "/media/hero/hero-poster-mobile-720.webp",
    mp4: "/media/hero/hero-mobile-720.mp4",
    webm: "/media/hero/hero-mobile-720.webm",
  },
};

// Narrated videos use synthetic (text-to-speech) narration and licensed stock
// footage. People shown are stock actors, not MSPixelPulse clients.
const videoNote =
  "Narration is synthetic (text-to-speech). People shown are stock actors, not MSPixelPulse clients. Sites marked “Demo website” are concepts.";

export const agencyPromoVideo = {
  id: "agency-intro",
  title: "MSPixelPulse Web Solutions: your vision, our creativity",
  sources: [
    { src: "/media/video/mspixelpulse-agency-promo-1280x720.mp4", type: "video/mp4" },
  ],
  poster: "/media/video/mspixelpulse-agency-promo-poster-1280x720.webp",
  posterAlt: "Stock footage of a café owner (an actor) at a coffee bar beside the MSPixelPulse logo and the line “Your vision. Our creativity. Your next chapter.”",
  captions: "/media/video/mspixelpulse-agency-promo.vtt",
  // Same words, cue 12 split so the caption bar never needs a third line.
  captionsDisplay: "/media/video/mspixelpulse-agency-promo.display.vtt",
  transcript: [
    "Every great business starts with an idea. A passion. A dream to build something meaningful.",
    "But today, your customers often meet your business long before they walk through your door. Your website is your first impression. Your digital storefront. Your opportunity to earn their trust.",
    "A strong brand does more than look beautiful. It helps people recognize you, remember you, and understand what makes your business different.",
    "At MSPixelPulse Web Solutions, we bring your ideas to life through thoughtful design, modern technology, and digital experiences built around your business. From professional websites and memorable brand experiences to custom business platforms, we help you take the next step.",
    "Whether you're launching something new, refreshing an outdated website, or creating a better experience for your customers, we'll help you visualize what your business could become.",
    "Not sure where to begin? You don't have to imagine it alone. Request a free personalized website demo, and discover what a professional digital presence could look like for your business.",
    "Your business deserves to be seen, remembered, and trusted. MSPixelPulse Web Solutions. Your vision. Our creativity. Your next chapter.",
  ],
  duration: "1:26",
  orientation: "landscape",
  note: videoNote,
};

export const freeDemoPromoVideo = {
  id: "free-demo-intro",
  title: "See your website before you invest",
  sources: [
    { src: "/media/video/mspixelpulse-free-website-demo-1280x720.mp4", type: "video/mp4" },
  ],
  poster: "/media/video/mspixelpulse-free-website-demo-poster-1280x720.webp",
  posterAlt: "A dental clinic demo website shown on a laptop next to the headline “See your website before you invest.”",
  captions: "/media/video/mspixelpulse-free-website-demo.vtt",
  transcript: [
    "Imagine seeing your business with a beautiful, professional website, before deciding to invest in one.",
    "Your brand, your services, your customers — brought together in a modern digital experience.",
    "At MSPixelPulse, we can help you explore what your business could look like online.",
    "Whether you're starting fresh or upgrading your existing website, take the first step with a free personalized website demo.",
    "Visit mspixelpulse.com, and request your demo today.",
  ],
  duration: "0:38",
  orientation: "landscape",
  note: videoNote,
};

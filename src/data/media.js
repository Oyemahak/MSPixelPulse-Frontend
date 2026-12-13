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

// Client portal promo: the real client portal, run locally with a fictional
// demo client (Bluefinch Café) and invented sample data, so no real client
// information appears. Bookend shots are licensed stock footage of actors.
export const portalPromoVideo = {
  id: "client-portal",
  title: "MSPixelPulse client portal: a short tour",
  sources: [
    { src: "/media/video/mspixelpulse-client-portal-1280x720.mp4", type: "video/mp4" },
  ],
  poster: "/media/video/mspixelpulse-client-portal-poster-1280x720.webp",
  posterAlt: "The MSPixelPulse client portal on a laptop and a phone, showing a fictional demo café project, under the line “Your project. Your progress. Always connected.”",
  captions: "/media/video/mspixelpulse-client-portal.vtt",
  // Same words, cue 12 split so the caption bar never needs a third line.
  captionsDisplay: "/media/video/mspixelpulse-client-portal.display.vtt",
  transcript: [
    "At MSPixelPulse, building your website is only the beginning of our relationship. We believe great projects are built through communication, collaboration and trust.",
    "That's why we offer our clients a private online portal, a convenient place to stay connected with your project.",
    "From your first requirements and design discussions to development progress and launch, your project updates are shared in one place.",
    "Share your requirements, and upload important files like your logo, brief and photos. Review progress updates and website previews as our team shares them. Share your feedback, and talk with our team in your project room.",
    "Notifications help you see what's new at a glance. And because it works on your phone, you can check in on the go.",
    "Less confusion. Less wondering what's happening behind the scenes. Just clear communication, transparent progress and a more connected, professional experience.",
    "Because your business matters to us, and we want you to feel supported at every step of your digital journey.",
    "MSPixelPulse Web Solutions. More than a website. A digital partnership. Start your journey today. Request your free personalized website demo.",
  ],
  duration: "1:27",
  orientation: "landscape",
  note: "Narration is synthetic (text-to-speech). The portal shows a fictional demo client with sample data. People shown are stock actors, not MSPixelPulse clients.",
};

// Website admin portal promo: how a business owner can manage their own
// website after launch. The portal and website footage is a local copy of the
// Unity & Hope Home Care project (the real code) answered by fictional sample
// data, so no real inquiry, review, person or credential appears. Bookend
// shots are licensed stock footage of actors. Every feature named here exists
// in that project's owner portal; an admin dashboard is optional custom work
// agreed in the written scope, and no published plan includes one.
export const adminPortalVideo = {
  id: "website-admin-portal",
  title: "Your website, your control: a website admin portal tour",
  description:
    "A short narrated video about websites with their own owner dashboard, shown with the Unity & Hope Home Care owner portal running locally with fictional sample data: a service description edited and the public page updated, one inbox for inquiries with statuses and private notes, review approval, business details, articles and image uploads. An admin dashboard is optional custom work, scoped in writing.",
  sources: [
    { src: "/media/video/mspixelpulse-website-admin-portal-1280x720.mp4", type: "video/mp4" },
  ],
  poster: "/media/video/mspixelpulse-website-admin-portal-poster-1280x720.webp",
  posterAlt:
    "The Unity & Hope Home Care owner portal with sample data, its dashboard on a laptop and its menu on a phone, under the line “Your website. Your business. Your control.”",
  captions: "/media/video/mspixelpulse-website-admin-portal.vtt",
  transcript: [
    "Your business is constantly evolving. Shouldn't your website evolve with it?",
    "Imagine updating your services, changing your business information, uploading new photos or publishing a new article, without having to contact a developer every time.",
    "At MSPixelPulse, we build websites that don't just look beautiful. We can also give you the tools to manage your digital presence with confidence.",
    "Through an intuitive management dashboard, you can take control of your everyday website updates, while we remain available for professional support when you need it.",
    "A real example: Unity & Hope Home Care, shown with sample data. Open a service in the dashboard, change its description, and save your changes. The public service page shows the update.",
    "New inquiries and care requests arrive in one inbox, with statuses and private notes. Approve reviews before they appear, update your business details, publish articles and upload images.",
    "A dashboard like this is optional custom work, planned around your business and agreed in writing.",
    "Your website. Your brand. Your business. Your control.",
    "Discover what's possible for your business. Request your free personalized website demo today.",
  ],
  duration: "1:28",
  isoDuration: "PT1M28S",
  uploadDate: "2026-12-13T00:00:00-05:00",
  label: "Owner portal · sample data",
  orientation: "landscape",
  note: "Narration is synthetic (text-to-speech). The portal and website are a local copy of the Unity & Hope Home Care project with fictional sample data. People shown are stock actors, not MSPixelPulse clients. An admin dashboard is optional custom work, scoped in writing.",
};

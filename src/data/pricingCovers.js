// /pricing card covers: real photos and real screenshots, with real brand
// logos on the cards that sell that platform (owner request, 15 Dec 2026:
// "real icons and real visuals, not illustrations"). Each card picks its
// cover by key in src/data/pricingCatalog.js (`cover`).
//
// Sources, all licensed for this use:
// - Stock photos from Unsplash under the Unsplash Licence. Reused ones are in
//   sitePhotos.js (/media/people); the ones added for /pricing are in
//   /media/pricing. The licence record with source URLs and photographers
//   lives outside the repo in
//   "Resources & Assets/Media Production 2026-12/LICENCES-site-photos.md".
// - Screenshots of MSPixelPulse's own work (/media/pricing/site-*, from
//   public/projects/screens) and of the client portal with fictional sample
//   data (from the client portal video poster).
// - Brand logos from Simple Icons (src/data/brandLogos.js).
//
// Honesty rules, the same as HumanPhoto and the showcase:
// - Stock models are never presented as clients, staff or the founder: the
//   alt text describes the scene generically and the cover says "Stock photo".
// - A screenshot of a client's live website says "Live client website"; a
//   fictional demo says "Demo website". A demo is never presented as a client.
// - No dashboards with figures, no ratings and no text that implies results.
//
// Files: <src>-{480,800}.{avif,webp}, all cropped to 3:2.
import { PHOTO_BASE, sitePhotos } from "./sitePhotos.js";

export const COVER_WIDTHS = [480, 800];
export const COVER_BASE = "/media/pricing";

export const coverLabels = {
  stock: "Stock photo",
  live: "Live client website",
  demo: "Demo website",
  portal: "Client portal · sample data",
};

const stock = (file, alt, extra = {}) => ({ kind: "stock", src: `${COVER_BASE}/${file}`, alt, ...extra });
const reused = (photo, extra = {}) => ({ kind: "stock", src: `${PHOTO_BASE}/${photo.file}`, alt: photo.alt, ...extra });
const site = (kind, file, alt) => ({ kind, src: `${COVER_BASE}/${file}`, alt, position: "50% 0%" });

export const pricingCovers = {
  // Websites: screenshots of real MSPixelPulse websites.
  "site-one-page": site("demo", "site-lumina-dental-studio", "Home page of the LUMINA Dental Studio demo website, a fictional business"),
  "site-starter": site("live", "site-unity-and-hope-home-care", "Home page of the Unity & Hope Home Care website"),
  "site-growth": site("live", "site-nexus-education-private-school", "Home page of the Nexus Education Private School website"),
  "site-redesign": reused(sitePhotos.reviewingWebsite, { position: "50% 30%" }),

  store: reused(sitePhotos.onlineShop, { position: "50% 35%" }),
  support: stock("man-typing-on-laptop-at-desk", "A man typing on a laptop at a bright desk", { position: "40% 30%" }),

  // Google Ads: someone looking something up, with the Google Ads logo.
  "search-ads-1": stock("woman-checking-phone-in-cafe", "A woman smiling at her phone at a café table", { logos: ["googleAds"], position: "50% 40%" }),
  "search-ads-3": reused(sitePhotos.videoCall, { logos: ["googleAds"], position: "50% 30%" }),
  "search-ads-5": stock("man-with-headphones-on-laptop-at-home", "A man with headphones working on a laptop at home", { logos: ["googleAds"], position: "50% 30%" }),

  // Social media: phone content, with the Facebook and Instagram logos; the
  // Meta Ads add-on shows the Meta logo.
  "social-12": stock("phone-photo-of-coffee-cup", "Hands taking a phone photo of a coffee cup on a café table", { logos: ["facebook", "instagram"], position: "50% 45%" }),
  "social-16": stock("man-recording-video-on-phone", "A man on a sofa recording a video with a phone on a small tripod", { logos: ["facebook", "instagram"], position: "50% 30%" }),
  "social-20": stock("woman-filming-content-with-phone", "A woman filming content with a phone beside a ring light", { logos: ["facebook", "instagram"], position: "50% 30%" }),
  "social-sponsored": stock("woman-scrolling-phone-outdoors", "A woman scrolling on her phone outdoors", { logos: ["meta"], position: "50% 40%" }),

  // Bundles: small-business owners. The two bundles that include ads and
  // social media show those logos.
  "package-launch": reused(sitePhotos.cafeOwners, { position: "50% 30%" }),
  "package-growth": reused(sitePhotos.gardenCentre, { logos: ["googleAds", "facebook", "instagram"], position: "50% 30%" }),
  "package-partnership": reused(sitePhotos.planning, { logos: ["googleAds", "facebook", "instagram"], position: "50% 35%" }),

  // Custom solutions.
  portal: site("portal", "client-portal-sample-data", "The MSPixelPulse client portal showing a fictional demo client's project page with sample data"),
  automation: stock("team-reviewing-work-on-laptop", "A small team gathered around a laptop in an office", { position: "50% 35%" }),
  "online-courses": stock("student-learning-online-with-headphones", "A student with headphones taking notes beside a laptop", { logos: ["moodle"], position: "50% 35%" }),
  video: stock("camera-monitor-on-interview-shoot", "A camera monitor on a tripod during an interview shoot", { position: "50% 45%" }),
};

export const pricingCoverKeys = Object.keys(pricingCovers);

export const coverLabel = (cover) => coverLabels[cover.kind];

export const coverSrcSet = (cover, ext) => COVER_WIDTHS.map((width) => `${cover.src}-${width}.${ext} ${width}w`).join(", ");

// `sizes` for a cover in a grid of `count` cards (pricing-simple.css: one
// column on phones, two from 640px, side by side from 1100px; the page frame
// is at most 80rem with 2rem gutters). The cover spans the card's width.
export function coverSizes(count) {
  if (count <= 1) return "(min-width: 1100px) 32rem, (min-width: 640px) 34rem, calc(100vw - 2rem)";
  const gaps = count - 1;
  const wide = Math.round((1280 - 64 - gaps * 16) / count);
  return `(min-width: 1280px) ${wide}px, (min-width: 1100px) calc((100vw - ${4 + gaps}rem) / ${count}), (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2rem)`;
}

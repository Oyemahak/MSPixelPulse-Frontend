// Responsive sources for blog cover images, so a phone does not download the
// 1200-1450px desktop file for a card or an article header.
//
// - Unsplash covers are served by Unsplash's image CDN, which resizes on
//   request: the same URL with other w/h values (16:9 kept) is a smaller copy.
// - Local covers with smaller copies already in /public are listed below.
// - Anything else returns undefined, and the plain src is used as before.

const UNSPLASH_HOST = /^https:\/\/(?:images|plus)\.unsplash\.com\//;
const UNSPLASH_WIDTHS = [480, 800, 1200];

const LOCAL_VARIANTS = {
  "/hero/mspixelpulse-web-design-collaboration.webp": [
    ["/hero/mspixelpulse-web-design-collaboration-720.webp", 720],
    ["/hero/mspixelpulse-web-design-collaboration-1080.webp", 1080],
    ["/hero/mspixelpulse-web-design-collaboration.webp", 1448],
  ],
};

function unsplashSized(url, width) {
  const height = Math.round((width * 9) / 16);
  return url.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])h=\d+/, `$1h=${height}`);
}

export function coverSrcSet(src) {
  if (typeof src !== "string") return undefined;
  if (LOCAL_VARIANTS[src]) return LOCAL_VARIANTS[src].map(([file, width]) => `${file} ${width}w`).join(", ");
  if (!UNSPLASH_HOST.test(src)) return undefined;
  const match = /[?&]w=(\d+)&h=(\d+)/.exec(src);
  // Only 16:9 crops, so every copy keeps the reserved aspect ratio.
  if (!match || Math.abs(Number(match[1]) / Number(match[2]) - 16 / 9) > 0.01) return undefined;
  return UNSPLASH_WIDTHS.map((width) => `${unsplashSized(src, width)} ${width}w`).join(", ");
}

// The article header cover spans the article column (about 760px at most).
export const ARTICLE_COVER_SIZES = "(min-width: 900px) 760px, 92vw";
// Blog cards and topic-group cards: one column on phones, two or three above.
export const CARD_COVER_SIZES = "(min-width: 1100px) 360px, (min-width: 700px) 46vw, 92vw";
// The /blog hero image beside the intro.
export const BLOG_HERO_COVER_SIZES = "(min-width: 1024px) 560px, 92vw";

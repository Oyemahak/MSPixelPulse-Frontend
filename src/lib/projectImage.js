// Project mockups (/projects/mockups/<slug>.webp, 1200px wide) also ship a
// 640px copy (<slug>-640.webp, made by scripts/generate-visual-assets.mjs), so
// cards and phones do not download the full-size image. projectImage.test.js
// checks that every mockup has its copy.
const MOCKUP = /^\/projects\/mockups\/([a-z0-9-]+)\.webp$/;

export function mockupSrcSet(src) {
  const match = MOCKUP.exec(src || "");
  if (!match || match[1].endsWith("-640")) return undefined;
  return `/projects/mockups/${match[1]}-640.webp 640w, ${src} 1200w`;
}

// Responsive attributes for an <img> showing a project mockup: spread them
// after src (`<img src={x} {...mockupImageProps(x, sizes)} />`). Other images
// get nothing, so they keep their plain src.
export function mockupImageProps(src, sizes) {
  const srcSet = mockupSrcSet(src);
  return srcSet ? { srcSet, sizes } : {};
}

// The case-study header image (DeviceShowcase.jsx). generate-seo.mjs preloads
// it with these same sizes, so keep them in one place.
export const CASE_STUDY_HERO_SIZES = "(min-width: 1100px) 640px, 92vw";

// The case-study header image's srcset: the 720px and full captures when the
// project has them, otherwise the mockup and its 640px copy.
export function caseStudyHeroSrcSet(project, desktop) {
  if (desktop) return desktop.srcSmall ? `${desktop.srcSmall} ${desktop.smallWidth}w, ${desktop.src} ${desktop.width}w` : undefined;
  return mockupSrcSet(project?.thumb);
}

// Grid cards: one column on phones, two on tablets, three or four on desktop.
export const CARD_IMAGE_SIZES = "(min-width: 1100px) 400px, (min-width: 700px) 46vw, 92vw";

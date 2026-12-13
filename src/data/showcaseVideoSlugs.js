// Slugs of the projects that have a walkthrough in src/data/showcaseVideos.js,
// kept as a plain list so homepage cards can offer "Watch Demo" without pulling
// the video catalogue (descriptions, transcripts) into the home bundle.
// src/lib/industryShowcase.test.js keeps this list in step with the catalogue.

export const showcaseVideoSlugs = [
  "nexus-education-private-school",
  "unity-and-hope-home-care",
  "wedding-and-events",
  "aurel-immigration-legal",
  "aurel-frame",
  "savora-kitchen-table",
];

const withVideo = new Set(showcaseVideoSlugs);

/** True when /projects/<slug> has a #project-video section. */
export const hasShowcaseVideo = (slug) => withVideo.has(slug);

/** Link to a project's walkthrough section. */
export const projectVideoPath = (slug) => `/projects/${slug}#project-video`;

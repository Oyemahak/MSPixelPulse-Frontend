// Single source of truth for which public routes are indexable and how the XML
// sitemaps are written. Used by the build (generate-seo.mjs --sitemap and
// seo-hardening.mjs), the release validator and the node --test suite, so a
// route that is in the catalogues can never be missing from the sitemaps.
//
// Everything here is a pure function of the content catalogues: no clock, no
// network and no file-system reads. lastmod comes only from content dates
// (page/service/location `lastModified`, article `updatedAt`, project
// `lastModified` and case-study `verifiedOn`), so two builds of the same
// content produce byte-identical sitemaps.
import { publishedBlogPosts } from "../src/data/blogPosts.js";
import { caseStudyFor } from "../src/data/caseStudies/index.js";
import { projectScreens } from "../src/data/caseStudies/screens.js";
import { faqSeo, locationSeoEntries, serviceSeoEntries } from "../src/data/discoverabilitySeo.js";
import { legalPages } from "../src/data/legalPages.js";
import { publishedProjects } from "../src/data/projects.js";
import { projectPageVideosFor } from "../src/data/showcaseVideos.js";
import { blogPostSeo, legalSeo, projectSeo, seoPages } from "../src/data/seoPages.js";
import { site } from "../src/data/site.js";

export const SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";
export const IMAGE_NS = "http://www.google.com/schemas/sitemap-image/1.1";
// Google and Bing reject a child sitemap above 50,000 URLs (or 50 MB).
export const MAX_SITEMAP_URLS = 50000;
// Google reads at most 1,000 image:image entries per URL.
export const MAX_IMAGES_PER_URL = 1000;

// Paths that are private workspaces, auth flows, debug tools or API endpoints.
// They must never be listed in a sitemap and must carry noindex or be blocked.
export const PRIVATE_PATH_PATTERN =
  /^\/(?:admin|client|dev|student|tutor|login|register|debug|api|portal-shell|academy\/(?:set-password|verify))(?:\/|$)/;

// Rendered only behind the portal rewrites in vercel.json; never indexable.
export const portalShellSeo = {
  path: "/portal-shell",
  title: "Secure workspace — MSPixelPulse",
  description: "Secure MSPixelPulse client, developer, and admin workspace.",
  canonical: "/login",
  robots: "noindex, nofollow",
};

export const isNoindex = (entry) => String(entry.robots || "").toLowerCase().includes("noindex");

export const absoluteUrl = (value = "/") => (value.startsWith("http") ? value : `${site.url}${value}`);

/** Every route the build writes a static HTML head for, indexable or not. */
export function allSeoEntries() {
  return [
    ...Object.values(seoPages),
    faqSeo,
    ...locationSeoEntries,
    ...serviceSeoEntries,
    portalShellSeo,
    ...publishedProjects.map((project) => projectSeo(project, projectPageVideosFor(project), { verifiedOn: caseStudyFor(project.slug)?.verifiedOn })),
    ...publishedBlogPosts.map(blogPostSeo),
    ...Object.entries(legalPages).map(([page, content]) => legalSeo(page, content)),
  ];
}

const isLocalPublicImage = (src) =>
  typeof src === "string" && /^\/(?!\/)[^?#]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(src);

/**
 * Images that are actually rendered on a project page when it loads: the real
 * screenshots when the case study has captures, otherwise the single cover
 * frame. ScreenshotGallery renders `srcSmall` (falling back to `src`) in its
 * grid, and the full-size file appears only in the lightbox after a click, so
 * the grid file is the one listed. Only local, public files under /public are
 * listed; remote or Blob URLs are skipped because they can change.
 */
export function projectSitemapImages(project) {
  const screens = projectScreens[project.slug] || [];
  const sources = screens.length ? screens.map((screen) => screen.srcSmall || screen.src) : [project.thumb];
  return [...new Set(sources.filter(isLocalPublicImage))];
}

/**
 * The article cover, when it is a local file used by this article only.
 * Shared covers (one stock-style image reused across many guides) and remote
 * photo-library URLs are left out: they do not identify the article and the
 * remote URLs are not ours to keep stable.
 */
export function blogSitemapImages(post, coverUseCounts) {
  return isLocalPublicImage(post.cover) && coverUseCounts.get(post.cover) === 1 ? [post.cover] : [];
}

export const latestLastModified = (entries) => entries.map((entry) => entry.lastModified).filter(Boolean).sort().at(-1);

/** The child sitemaps, in index order, each with its indexable entries. */
export function sitemapGroups() {
  const coverUseCounts = new Map();
  for (const post of publishedBlogPosts) coverUseCounts.set(post.cover, (coverUseCounts.get(post.cover) || 0) + 1);

  const serviceEntries = serviceSeoEntries.filter((entry) => !isNoindex(entry));
  const projectEntries = publishedProjects.map((project) => ({
    ...projectSeo(project, projectPageVideosFor(project), { verifiedOn: caseStudyFor(project.slug)?.verifiedOn }),
    sitemapImages: projectSitemapImages(project),
  }));
  const blogEntries = publishedBlogPosts.map((post) => ({
    ...blogPostSeo(post),
    sitemapImages: blogSitemapImages(post, coverUseCounts),
  }));
  // A listing page changes when an item it shows is added or its card changes.
  // Only dates that reflect what the listing renders count: a body-only edit to
  // one article or a re-verified case study does not change /blog or /projects.
  //  - /blog cards show title, excerpt and cover, and new articles are added by
  //    publishedAt, so the article publish date counts (not updatedAt).
  //  - /projects cards come from the project record (project.lastModified),
  //    not from the case-study verification date.
  //  - /services cards come from the service record (its lastModified).
  const listedDates = {
    "/services": serviceEntries.map((entry) => entry.lastModified),
    "/projects": publishedProjects.map((project) => project.lastModified),
    "/blog": publishedBlogPosts.map((post) => post.publishedAt),
  };
  const pageEntries = [...Object.values(seoPages), faqSeo, ...locationSeoEntries]
    .filter((entry) => !isNoindex(entry))
    .map((entry) => (listedDates[entry.path]
      ? { ...entry, lastModified: latestLastModified([entry, ...listedDates[entry.path].map((lastModified) => ({ lastModified }))]) }
      : entry));

  return [
    { file: "sitemap-pages.xml", entries: pageEntries },
    { file: "sitemap-services.xml", entries: serviceEntries },
    { file: "sitemap-projects.xml", entries: projectEntries, images: true },
    { file: "sitemap-blog.xml", entries: blogEntries, images: true },
  ];
}

/** Indexable routes (paths) in sitemap order. */
export function sitemapRoutes() {
  return sitemapGroups().flatMap(({ entries }) => entries.map((entry) => entry.path));
}

export function escapeXml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function urlElement(entry, withImages) {
  const lastmod = entry.lastModified ? `<lastmod>${escapeXml(entry.lastModified)}</lastmod>` : "";
  const images = withImages
    ? (entry.sitemapImages || [])
        .slice(0, MAX_IMAGES_PER_URL)
        .map((src) => `<image:image><image:loc>${escapeXml(absoluteUrl(src))}</image:loc></image:image>`)
        .join("")
    : "";
  return `  <url><loc>${escapeXml(absoluteUrl(entry.path))}</loc>${lastmod}${images}</url>`;
}

export function buildUrlset(entries, { images = false } = {}) {
  // An empty child sitemap means a catalogue failed to load or everything was
  // noindexed by mistake; fail the build instead of publishing it.
  if (!entries.length) throw new Error("A child sitemap would be empty; check the content catalogues.");
  if (entries.length > MAX_SITEMAP_URLS) {
    throw new Error(`A child sitemap would hold ${entries.length} URLs; split it below ${MAX_SITEMAP_URLS}.`);
  }
  const namespaces = images ? `xmlns="${SITEMAP_NS}" xmlns:image="${IMAGE_NS}"` : `xmlns="${SITEMAP_NS}"`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset ${namespaces}>\n${entries.map((entry) => urlElement(entry, images)).join("\n")}\n</urlset>\n`;
}

export function buildSitemapIndex(groups) {
  const items = groups.map(({ file, entries }) => {
    const lastmod = latestLastModified(entries);
    return `  <sitemap><loc>${escapeXml(absoluteUrl(`/${file}`))}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ""}</sitemap>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="${SITEMAP_NS}">\n${items.join("\n")}\n</sitemapindex>\n`;
}

/** File name -> XML for the sitemap index and every child sitemap. */
export function buildSitemapFiles() {
  const groups = sitemapGroups();
  const files = Object.fromEntries(groups.map((group) => [group.file, buildUrlset(group.entries, { images: group.images })]));
  files["sitemap.xml"] = buildSitemapIndex(groups);
  return files;
}

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/data/site.js";
import { heroMedia, heroMediaQueries } from "../src/data/media.js";
import { publishedBlogPosts } from "../src/data/blogPosts.js";
import { ARTICLE_COVER_SIZES, coverSrcSet } from "../src/lib/coverImage.js";
import { publishedProjects } from "../src/data/projects.js";
import { screensFor } from "../src/data/caseStudies/screens.js";
import { CASE_STUDY_HERO_SIZES, caseStudyHeroSrcSet } from "../src/lib/projectImage.js";
import { blogPostChunkKey } from "./vite-blog-data.mjs";
import { allSeoEntries, buildSitemapFiles, isNoindex } from "./seo-sitemaps.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
// Social networks do not render SVG previews, so pages without their own share
// image fall back to the raster brand image used on the homepage.
const defaultImage = "/hero/mspixelpulse-web-design-collaboration.webp";
const indexNowKey = "284323efb94bc7d0fe3fb7d48b1250c0";
const entries = allSeoEntries();

function absolute(value = "/") {
  return value.startsWith("http") ? value : `${site.url}${value}`;
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceOrInsert(html, pattern, tag) {
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace("</head>", `    ${tag}\n  </head>`);
}

function renderHead(baseHtml, entry, manifest) {
  const canonical = absolute(entry.canonical || entry.path);
  const image = absolute(entry.image || defaultImage);
  const robots = entry.robots || "index, follow, max-image-preview:large";
  const type = entry.type || "website";
  let html = baseHtml;

  html = replaceOrInsert(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeAttribute(entry.title)}</title>`,
  );
  html = replaceOrInsert(
    html,
    /<meta[^>]+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeAttribute(entry.description)}" />`,
  );
  html = replaceOrInsert(
    html,
    /<meta[^>]+name=["']robots["'][^>]*>/i,
    `<meta name="robots" content="${escapeAttribute(robots)}" />`,
  );
  html = replaceOrInsert(
    html,
    /<link[^>]+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeAttribute(canonical)}" />`,
  );

  const socialTags = [
    [/<meta[^>]+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeAttribute(entry.title)}" />`],
    [/<meta[^>]+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeAttribute(entry.description)}" />`],
    [/<meta[^>]+property=["']og:type["'][^>]*>/i, `<meta property="og:type" content="${escapeAttribute(type)}" />`],
    [/<meta[^>]+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${escapeAttribute(canonical)}" />`],
    [/<meta[^>]+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeAttribute(image)}" />`],
    [/<meta[^>]+property=["']og:image:alt["'][^>]*>/i, `<meta property="og:image:alt" content="${escapeAttribute(entry.imageAlt || entry.title)}" />`],
    [/<meta[^>]+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeAttribute(entry.title)}" />`],
    [/<meta[^>]+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeAttribute(entry.description)}" />`],
    [/<meta[^>]+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeAttribute(image)}" />`],
    [/<meta[^>]+name=["']twitter:image:alt["'][^>]*>/i, `<meta name="twitter:image:alt" content="${escapeAttribute(entry.imageAlt || entry.title)}" />`],
  ];

  for (const [pattern, tag] of socialTags) {
    html = replaceOrInsert(html, pattern, tag);
  }

  const additions = [];
  // An article's cover is its LCP image, and like the homepage hero poster it is only
  // in the page once React renders the article; preload the same responsive
  // candidates the <img> in BlogPost.jsx uses (same srcset and sizes).
  const article = blogPostsByPath.get(entry.path);
  if (article?.cover) additions.push(...coverPreloads(article.cover));
  // A case study's header capture (DeviceShowcase.jsx) is its LCP image.
  const project = projectsByPath.get(entry.path);
  if (project) additions.push(...caseStudyPreloads(project));
  const routeManifest = manifest[entry.component];
  if (routeManifest) {
    const mainChunk = manifest["index.html"]?.file;
    const routeChunks = [entry.component, ...(routeManifest.imports || [])]
      .map((key) => manifest[key]?.file)
      .filter((file) => file && file !== mainChunk);
    // An article's own content is a separate chunk (scripts/vite-blog-data.mjs).
    if (article) routeChunks.push(manifest[blogPostChunkKey(article.slug)]?.file);
    for (const file of new Set(routeChunks.filter(Boolean))) {
      additions.push(`<link rel="modulepreload" href="/${file}" />`);
    }
  }
  // Homepage: the hero poster is the LCP element but is rendered by React, so
  // let the browser fetch it with the HTML. Only the two layouts whose poster
  // is certain are preloaded (phones upright, and laptops and up), each with
  // the same media query as the <picture> source, so nothing downloads twice.
  if (entry.path === "/") {
    for (const [href, media] of [
      [heroMedia.mobile.poster, heroMediaQueries.mobile],
      [heroMedia.desktop.poster, "(min-width: 1024px)"],
    ]) {
      additions.push(`<link rel="preload" as="image" type="image/webp" href="${escapeAttribute(href)}" media="${escapeAttribute(media)}" fetchpriority="high" />`);
    }
  }
  if (entry.jsonLd) {
    const json = JSON.stringify(entry.jsonLd).replaceAll("<", "\\u003c");
    additions.push(`<script type="application/ld+json" data-static-page-jsonld>${json}</script>`);
  }
  if (additions.length > 0) {
    html = html.replace("</head>", `    ${additions.join("\n    ")}\n  </head>`);
  }

  return html;
}

const blogPostsByPath = new Map(publishedBlogPosts.map((post) => [`/blog/${post.slug}`, post]));

const projectsByPath = new Map(publishedProjects.map((project) => [`/projects/${project.slug}`, project]));

function caseStudyPreloads(project) {
  const desktop = screensFor(project.slug).find((screen) => screen.id === "home-desktop");
  const src = desktop?.src || project.thumb;
  if (!src) return [];
  const srcset = caseStudyHeroSrcSet(project, desktop);
  return [
    srcset
      ? `<link rel="preload" as="image" href="${escapeAttribute(src)}" imagesrcset="${escapeAttribute(srcset)}" imagesizes="${escapeAttribute(CASE_STUDY_HERO_SIZES)}" fetchpriority="high" />`
      : `<link rel="preload" as="image" href="${escapeAttribute(src)}" fetchpriority="high" />`,
  ];
}

function coverPreloads(cover) {
  const tags = [];
  const origin = /^https:\/\/[^/]+/.exec(cover)?.[0];
  if (origin) tags.push(`<link rel="preconnect" href="${escapeAttribute(origin)}" />`);
  const srcset = coverSrcSet(cover);
  tags.push(
    srcset
      ? `<link rel="preload" as="image" href="${escapeAttribute(cover)}" imagesrcset="${escapeAttribute(srcset)}" imagesizes="${escapeAttribute(ARTICLE_COVER_SIZES)}" fetchpriority="high" />`
      : `<link rel="preload" as="image" href="${escapeAttribute(cover)}" fetchpriority="high" />`,
  );
  return tags;
}

function indexableEntries() {
  return entries.filter((entry) => !isNoindex(entry));
}

// Writes the sitemap index and child sitemaps into public/ before vite build,
// so dist/ never holds a stale or flat sitemap even if a later step fails.
// seo-hardening.mjs writes the same bytes again after the build.
async function generateSitemap() {
  const files = buildSitemapFiles();
  await Promise.all(Object.entries(files).map(([name, xml]) => writeFile(path.join(rootDir, "public", name), xml)));
  console.log(`Generated sitemap index and ${Object.keys(files).length - 1} child sitemaps with ${indexableEntries().length} indexable routes.`);
}

async function generateStaticHeads() {
  const [baseHtml, manifestText] = await Promise.all([
    readFile(path.join(distDir, "index.html"), "utf8"),
    readFile(path.join(distDir, ".vite", "manifest.json"), "utf8"),
  ]);
  const manifest = JSON.parse(manifestText);

  for (const entry of entries) {
    const html = renderHead(baseHtml, entry, manifest);
    const outputPath = entry.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, `${entry.path.replace(/^\//, "")}.html`);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }

  console.log(`Generated static metadata for ${entries.length} routes.`);
}

async function submitIndexNow() {
  const requestedPaths = process.argv.slice(3);
  const indexableByPath = new Map(indexableEntries().map((entry) => [entry.path, entry]));
  const selectedEntries = requestedPaths.length > 0
    ? requestedPaths.map((requestedPath) => {
        const normalizedPath = new URL(requestedPath, site.url).pathname.replace(/\/$/, "") || "/";
        const entry = indexableByPath.get(normalizedPath);
        if (!entry) throw new Error(`IndexNow path is not a canonical indexable route: ${requestedPath}`);
        return entry;
      })
    : indexableEntries();
  const urls = [...new Set(selectedEntries.map((entry) => absolute(entry.path)))];
  const payload = {
    host: new URL(site.url).host,
    key: indexNowKey,
    keyLocation: `${site.url}/${indexNowKey}.txt`,
    urlList: urls,
  };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    if (!response.ok && response.status !== 202) {
      console.warn(`IndexNow returned HTTP ${response.status}; deployment will continue.`);
      return;
    }
    console.log(`Submitted ${urls.length} canonical URL${urls.length === 1 ? "" : "s"} to IndexNow.`);
  } catch (error) {
    console.warn(`IndexNow submission skipped: ${error.message}`);
  }
}

const command = process.argv[2];
if (command === "--sitemap") {
  await generateSitemap();
} else if (command === "--heads") {
  await generateStaticHeads();
} else if (command === "--indexnow") {
  await submitIndexNow();
} else {
  throw new Error("Use --sitemap, --heads, or --indexnow.");
}

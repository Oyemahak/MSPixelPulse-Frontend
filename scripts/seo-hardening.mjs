import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { inlineToHtml } from "../src/components/blog/richText.js";
import {
  relatedPostsFor,
  relatedProjectFor,
  relatedProjectLink,
  relatedServiceFor,
} from "../src/components/blog/relatedContent.js";
import { blogDemoPath } from "../src/data/blogBlocks.js";
import { publishedBlogPosts } from "../src/data/blogPosts.js";
import { resolveTopicGroups } from "../src/data/blogTopicGroups.js";
import { faqGroups } from "../src/data/faqs.js";
import { locationPages } from "../src/data/locationPages.js";
import { pricingFaqs, pricingPlans } from "../src/data/plans.js";
import { publishedProjects } from "../src/data/projects.js";
import { projectCardSummary } from "../src/lib/projectCardSummary.js";
import { PORTFOLIO_CATEGORIES, categoryInfo, portfolioStats, projectCategory } from "../src/lib/portfolioStats.js";
import { caseStudyFor } from "../src/data/caseStudies/index.js";
import { screensFor } from "../src/data/caseStudies/screens.js";
import { projectVideosFor } from "../src/data/showcaseVideos.js";
import { similarProjectPath } from "../src/components/projects/projectLinks.js";
import {
  isConsultationService,
  marketingPricingPath,
  onRequestPricingFor,
  servicePages,
  servicePath,
  servicePathForLabel,
  serviceActions,
  serviceCtaLabels,
  servicePricingItems,
  servicesByGroup,
} from "../src/data/servicePages.js";
import {
  consultationBenefits,
  growthPackages,
  packageCardCtaLabel,
  packageContactHref,
  packageRules,
  writtenPlanContents,
} from "../src/data/growthPackages.js";
import { seoPages } from "../src/data/seoPages.js";
import {
  adSpendNotes,
  formatCad,
  googleAdsHonestyNotes,
  marketingFromLine,
  marketingPriceCards,
  marketingTerms,
  socialAddOns,
} from "../src/data/marketingPricing.js";
import { growthConsultCard, growthPackagesIntro, growthPricingNote, growthServices } from "../src/data/growthServices.js";
import { freeDemoFaqs, freeDemoForm, freeDemoIncluded, freeDemoNotIncluded, freeDemoSteps } from "../src/data/freeDemo.js";
import { site } from "../src/data/site.js";
import { serviceAreaLinksFor, serviceAreaLinksForProject } from "../src/data/serviceAreaLinks.js";
import { buildSitemapFiles } from "./seo-sitemaps.mjs";
import { renderStaticHomeHero } from "./static-home-hero.mjs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";
import { blogIndexEntry, blogListing } from "../src/lib/blogIndex.js";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");

// The tops of /blog and of each article are rendered from the same React
// components the browser uses (loaded through Vite), so the prerendered HTML
// paints them, cover image and title included, before the JavaScript runs,
// and React then replaces them with identical markup.
const vite = await createServer({
  root: rootDir,
  configFile: path.join(rootDir, "vite.config.js"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const [{ default: BlogHero }, { BlogArticleBreadcrumb, BlogArticleHeader }, { default: BlogAllGuides }] = await Promise.all([
  vite.ssrLoadModule("/src/components/blog/BlogHero.jsx"),
  vite.ssrLoadModule("/src/components/blog/BlogArticleHeader.jsx"),
  vite.ssrLoadModule("/src/components/blog/BlogAllGuides.jsx"),
]);
// React adds a <link rel="preload"> for a high-priority image to the markup it
// renders; the page head already preloads the cover (generate-seo.mjs), so drop it.
const renderComponent = (Component, props) =>
  renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Component, props))).replace(/^(?:<link rel="preload" as="image"[^>]*\/>)+/, "");
const publicDir = path.join(rootDir, "public");

const absolute = (value = "/") => (value.startsWith("http") ? value : `${site.url}${value}`);

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const rich = (text) => inlineToHtml(text, escapeHtml);

// Crawlable HTML for the rich article blocks rendered by ArticleBlocks.jsx.
function blockMarkup(block) {
  if (typeof block === "string") return `<p>${rich(block)}</p>`;
  switch (block.type) {
    case "h3":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "ul":
      return `<ul>${block.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>`;
    case "ol":
      return `<ol>${block.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ol>`;
    case "checklist":
      return `${block.title ? `<p><strong>${escapeHtml(block.title)}</strong></p>` : ""}<ul>${block.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>`;
    case "steps":
      return `<ol>${block.items.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><p>${rich(step.body)}</p></li>`).join("")}</ol>`;
    case "table":
      return `<table>${block.caption ? `<caption>${escapeHtml(block.caption)}</caption>` : ""}<thead><tr>${block.columns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("")}</tr></thead><tbody>${block.rows.map((row) => `<tr>${row.map((cell, index) => (index === 0 ? `<th scope="row">${rich(cell)}</th>` : `<td>${rich(cell)}</td>`)).join("")}</tr>`).join("")}</tbody></table>${block.note ? `<p>${rich(block.note)}</p>` : ""}`;
    case "figure":
      return `<figure><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" width="${escapeHtml(block.width)}" height="${escapeHtml(block.height)}" loading="lazy" />${block.caption ? `<figcaption>${rich(block.caption)}</figcaption>` : ""}</figure>`;
    case "callout":
      return `<aside>${block.title ? `<p><strong>${escapeHtml(block.title)}</strong></p>` : ""}<p>${rich(block.text)}</p></aside>`;
    case "links":
      return `<p>${block.items.map((link) => `<a href="${escapeHtml(link.to)}">${escapeHtml(link.label)}</a>`).join(" · ")}</p>`;
    default:
      return "";
  }
}

function sectionMarkup(section) {
  const paragraphs = [section.body, ...(section.paragraphs || [])]
    .filter(Boolean)
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join("");
  const bullets = section.bullets?.length
    ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : "";
  const steps = section.steps?.length
    ? `<ol>${section.steps.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.body)}</p></li>`).join("")}</ol>`
    : "";
  const links = section.links?.length
    ? `<p>${section.links.map((link) => `<a href="${escapeHtml(link.to)}">${escapeHtml(link.label)}</a>`).join(" · ")}</p>`
    : "";
  const blocks = (section.blocks || []).map(blockMarkup).join("");
  return `<section><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${bullets}${steps}${blocks}${links}</section>`;
}

// A plain list of the main public pages, placed after each snapshot's content
// (never above it), so crawlers that read only the raw HTML still find the
// site's main routes. React replaces the snapshot, header and footer included.
const staticSiteLinks = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
  ["/free-website-demo", "Free website demo"],
  ["/free-website-audit", "Free website audit"],
];

function staticSiteNav() {
  return `<nav aria-label="Site pages" class="seo-static-site-nav"><ul>${staticSiteLinks.map(([to, label]) => `<li><a href="${to}">${escapeHtml(label)}</a></li>`).join("")}</ul></nav>`;
}

function staticShell(kind, content) {
  return `<div data-static-seo-fallback="${escapeHtml(kind)}" class="seo-static-shell"><main>${content}</main>${staticSiteNav()}</div>`;
}

// The home snapshot draws the real hero (same markup and classes as the React
// hero) so its poster, the page's largest element, paints before the
// JavaScript runs; the rest of the snapshot stays a plain text fallback.
function staticHomeShell(content) {
  return appShellSnapshot("home", `<div class="hx-home relative">${renderStaticHomeHero()}<div class="seo-static-shell seo-static-shell--after-hero">${content}</div></div>`);
}

// Same wrappers as App.jsx around a public page, so page styles apply as they
// do once React has rendered.
function appShellSnapshot(kind, page) {
  return `<div data-static-seo-fallback="${escapeHtml(kind)}" class="app-shell min-h-screen flex flex-col bg-transparent"><main id="main-content" class="public-main flex-1 pt-20 md:pt-24">${page}</main>${staticSiteNav()}</div>`;
}

function renderHomeSnapshot() {
  return staticHomeShell(`
    <p><a href="/free-website-demo">Get Your Free Website Demo</a> · <a href="/projects">Explore Our Work</a> · <a href="/contact">Talk to Us</a> · <a href="/services/small-business-websites">Small-business web design</a> · <a href="/web-design-brampton">Web design for Brampton businesses</a></p>
    <section><h2>Website services</h2><ul>${servicePages.map((service) => `<li><a href="${servicePath(service.slug)}">${escapeHtml(service.name)}</a> — ${escapeHtml(service.summary)}</li>`).join("")}</ul></section>
    <section><h2>More than websites. Complete digital growth solutions.</h2><p>Your website, search, ads, social media and ongoing care, planned together by one founder-led studio so every part points customers to the same next step.</p><ul>${growthServices.map((item) => `<li><a href="${item.to}">${escapeHtml(item.title)}</a> — ${escapeHtml(item.body)}</li>`).join("")}</ul><p><strong>${escapeHtml(growthConsultCard.title)}</strong> ${escapeHtml(growthConsultCard.body)} <a href="${growthConsultCard.to}">${escapeHtml(growthConsultCard.ctaLabel)}</a></p><h3>${escapeHtml(growthPackagesIntro.title)}</h3><p>${escapeHtml(growthPackagesIntro.body)} <a href="${growthPackagesIntro.to}">${escapeHtml(growthPackagesIntro.linkLabel)}</a></p>${renderPackages({ detailed: false, level: 4 })}<p>${escapeHtml(growthPricingNote)}</p></section>
    <section><h2>See your website idea before you pay for anything</h2><p>Tell us about your business and we will design a personalized home-page concept you can open on your phone and computer. It is a planning concept, not a finished website, and there is no obligation to continue.</p><ul>${freeDemoIncluded.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p><a href="/free-website-demo">${escapeHtml(serviceCtaLabels.demo)}</a></p></section>
    <section><h2>Education technology is where we go deeper</h2><p>School and private-school websites, Moodle LMS setup and customization, and student, tutor and administrator portals built as custom web applications.</p></section>
    <section><h2>How MSPixelPulse works</h2><p>Projects begin with the audience, service, content, required actions, and technical boundaries. The agreed solution is designed responsively, built with reusable components or templates, and checked before launch.</p></section>
    <section><h2>Website guides for Canadian businesses</h2><ul>${blogListing(publishedBlogPosts).popularPosts.slice(0, 4).map((post) => `<li><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></li>`).join("")}</ul><p><a href="/blog">Browse all website guides</a></p></section>
    <p><a href="/about">About MSPixelPulse</a> · <a href="/faq">Website development FAQs</a> · <a href="/pricing">Website pricing</a></p>
  `);
}

function renderFreeDemoSnapshot() {
  return staticShell("free-website-demo", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Free website demo</span></nav>
    <article><header><p>Free website demo</p><h1>See your new website before you pay for it.</h1><p>Tell us about your business and we will design a personalized home-page concept for you to review. It is free, there is no obligation, and you do not need an account.</p></header>
    <section><h2>${escapeHtml(freeDemoForm.heading)}</h2><p>${escapeHtml(freeDemoForm.description)}</p><p>${escapeHtml(freeDemoForm.honestyNote)}</p><p>${escapeHtml(freeDemoForm.reassurance)}</p></section>
    <section><h2>What the free demo includes, and what it does not</h2><h3>Included, free</h3><ul>${freeDemoIncluded.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><h3>Not included</h3><ul>${freeDemoNotIncluded.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p>These are part of a paid website project. <a href="/pricing">See published starting prices</a>.</p><p><a href="/blog/lead-magnet-vs-free-consultation-website">When a demo is the right offer</a></p></section>
    <section><h2>How it works</h2><ol>${freeDemoSteps.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.body)}</p></li>`).join("")}</ol></section>
    <section><h2>Free website demo questions</h2>${freeDemoFaqs.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`).join("")}</section>
    <p><a href="/projects">See concept and client websites</a> · <a href="/services">Explore services</a> · <a href="/contact">Contact MSPixelPulse</a></p></article>
  `);
}

function renderAboutSnapshot() {
  return staticShell("about", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>About MSPixelPulse</span></nav>
    <article><h1>A Canadian web studio built around clear, useful customer journeys.</h1><p>MSPixelPulse is an online-first digital agency that helps businesses and schools turn scattered details into websites that explain what they offer, build trust, and make the next step easy. You work directly with the founder, wherever you are in Canada.</p><p><a href="/free-website-demo?ref=about">${escapeHtml(serviceCtaLabels.demo)}</a></p>
    <section><h2>Founder, Web Developer &amp; UX Designer</h2><p>Mahak Patel leads MSPixelPulse with a focus on honest project scoping, clean UX, accessible interfaces, and websites owners can understand after launch.</p></section>
    <section><h2>How the studio works</h2><ul><li>Clear website structure before decoration</li><li>Responsive layouts that work on real phones</li><li>Flexible technology choices for the project need</li><li>Accessible forms, navigation, contrast, and content</li><li>Straightforward communication during launch and maintenance</li></ul></section>
    <section><h2>Online-first, serving the GTA and Canada</h2><p>There is no customer-facing office to visit. Projects for clients in ${escapeHtml(site.serviceArea)} run remotely by video call, phone, WhatsApp, email and a private client portal, and every scope is confirmed in a written quote before work starts. <a href="/web-design-brampton">See how we work with Brampton businesses</a>.</p></section>
    <section><h2>What the work looks like</h2><p>See a published education website from the founder's in-house work at CanSTEM Education. It is not an MSPixelPulse client engagement. <a href="/projects/canstem-education">View case study</a> · <a href="/blog/honest-case-studies-demo-labels-website-agency">How we label client work and demos</a></p></section>
    <p><a href="/services">Explore services</a> · <a href="/projects">Review projects</a> · <a href="/contact">Contact MSPixelPulse</a></p></article>
  `);
}

function renderServicesSnapshot() {
  return staticShell("services", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Services</span></nav>
    <header><h1>Web design and development that supports a real business.</h1><p>MSPixelPulse is an online-first Canadian agency. It builds websites for businesses in Toronto, Brampton, Mississauga and across Canada, manages Google Ads and social media alongside them, and offers education technology for schools and custom systems such as client portals and process automation.</p><p><a href="/web-design-brampton">Explore web design for Brampton businesses</a></p></header>
    ${servicesByGroup().map((group) => `<section><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.description)}</p>${group.services.map((service) => `<article><h3><a href="${servicePath(service.slug)}">${escapeHtml(service.name)}</a></h3><p>${escapeHtml(service.summary)}</p></article>`).join("")}${group.id === "marketing" ? `<h3>Website and marketing packages</h3>${renderPackages({ detailed: false, level: 4 })}` : ""}</section>`).join("")}
    <p><a href="${freeDemoHref()}">${escapeHtml(serviceCtaLabels.demo)}</a> · <a href="${freeAuditHref}">Run a free website audit</a> · <a href="/projects">View related projects</a> · <a href="/faq">Read service FAQs</a> · <a href="/pricing">Review pricing</a> · <a href="/contact">Discuss a project</a></p>
  `);
}

// Shared pieces of the service and location snapshots. They mirror the
// sections rendered by src/pages/ServiceDetail.jsx and LocationPage.jsx so the
// crawlable HTML carries the same content as the hydrated page.
const freeAuditHref = "/free-website-audit";
const freeDemoHref = (serviceSlug) => (serviceSlug ? `/free-website-demo?service=${encodeURIComponent(serviceSlug)}` : "/free-website-demo");

function renderTitledItems(items = []) {
  return `<ul>${items.map((item) => `<li><strong>${escapeHtml(item.title)}</strong>: ${escapeHtml(item.body)}</li>`).join("")}</ul>`;
}

function renderTopicSections(sections = []) {
  return sections.map((section) => {
    const bullets = section.bullets?.length ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
    const links = section.links?.length
      ? `<p>${section.links.map((link) => link.href
        ? `<a href="${escapeHtml(link.href)}" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
        : `<a href="${escapeHtml(link.to)}">${escapeHtml(link.label)}</a>`).join(" · ")}</p>`
      : "";
    return `<section><h3>${escapeHtml(section.heading)}</h3>${section.body ? `<p>${escapeHtml(section.body)}</p>` : ""}${bullets}${links}</section>`;
  }).join("");
}

// Published Google Ads and social media packages (marketingPricing.js), with
// the ad-spend note on every card, as on the service page.
function renderMarketingPriceCards(source) {
  const cards = marketingPriceCards(source.slug);
  if (!cards.length) return "";
  const cardHtml = cards.map((card) => `<article><h3>${escapeHtml(card.name)}</h3><p><strong>${escapeHtml(card.price)}</strong> + ${escapeHtml(card.setup)}, CAD, plus applicable taxes.</p>${card.budgetLine ? `<p>${escapeHtml(card.budgetLine)}.</p>` : ""}${card.budgetNote ? `<p>${escapeHtml(card.budgetNote)}</p>` : ""}<ul>${card.includes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p>${escapeHtml(card.adSpendNote)}</p></article>`).join("");
  const extras = source.slug === "social-media-management"
    ? `<h3>Add-ons</h3><ul>${socialAddOns.map((addOn) => `<li>${escapeHtml(addOn.name)}: ${escapeHtml(formatCad(addOn.price))} ${escapeHtml(addOn.unit)}</li>`).join("")}</ul>`
    : "";
  const notes = [marketingTerms.summary, ...(source.slug === "google-ads-management" ? googleAdsHonestyNotes : [])];
  return `${cardHtml}${extras}<h3>Terms</h3><ul>${notes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderPricingGuidance(heading, source) {
  const items = servicePricingItems(source);
  const consultation = isConsultationService(source);
  const published = source.pricing?.published === true;
  const bundleItems = published && source.packages?.length
    ? `<ul>${growthPackages.filter((pkg) => pkg.pricing).map((pkg) => `<li><strong>${escapeHtml(pkg.name)}</strong>: ${escapeHtml(pkg.pricing.priceLine)}, CAD, plus applicable taxes. ${escapeHtml(pkg.pricing.adSpendNote)}</li>`).join("")}</ul>`
    : "";
  const list = published
    ? bundleItems || renderMarketingPriceCards(source)
    : items.length
    ? `<ul>${items.map((item) => `<li><strong>${escapeHtml(item.name)}</strong>: ${escapeHtml(item.priceLine)}. ${escapeHtml(item.summary)}${item.bestFor ? ` Best for: ${escapeHtml(item.bestFor)}` : ""}${item.features?.length ? ` Included: ${escapeHtml(item.features.join(", "))}.` : ""}</li>`).join("")}</ul>`
    : consultation
      ? renderOnRequestPricing(onRequestPricingFor(source))
      : "<p>Quoted after a scope call. There is no published package for this work; the written quote states the deliverables, exclusions, and price before anything starts.</p>";
  return `<section><h2>${escapeHtml(heading)}</h2>${source.pricing?.lead ? `<p>${escapeHtml(source.pricing.lead)}</p>` : ""}${list}${source.pricing?.note ? `<p>${escapeHtml(source.pricing.note)}</p>` : ""}${consultation
    ? `<p><a href="/contact?interest=${encodeURIComponent(source.slug)}">${escapeHtml(serviceActions(source).contactLabel)}</a> · <a href="${marketingPricingPath}">See how pricing works</a></p>`
    : `<p><a href="/pricing">See full pricing</a></p>`}</section>`;
}

// A bounded extra service (community management), with its limits.
function renderAddOn(addOn) {
  if (!addOn) return "";
  return `<section id="${escapeHtml(addOn.id)}"><h2>${escapeHtml(addOn.title)}</h2><p>${escapeHtml(addOn.lead)}</p>${addOn.groups.map((group) => `<h3>${escapeHtml(group.heading)}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`).join("")}${addOn.note ? `<p>${escapeHtml(addOn.note)}</p>` : ""}</section>`;
}

function renderOnRequestPricing(item) {
  const list = (title, entries) => (entries.length
    ? `<p>${escapeHtml(title)}:</p><ul>${entries.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>`
    : "");
  return `<p><strong>${escapeHtml(item.name)}</strong>: ${escapeHtml(item.priceLine)}. ${escapeHtml(item.summary)}</p>${list(item.highlightsTitle, item.highlights)}${list(item.pointsTitle, item.points)}`;
}

// The three website-and-marketing packages, as on the homepage, /services,
// /pricing (compact) and the bundles service page (detailed).
function renderPackages({ detailed = false, level = 3 } = {}) {
  const items = (entries) => `<ul>${entries.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>`;
  const price = (pkg) => (pkg.pricing
    ? `<p><strong>${escapeHtml(pkg.pricing.price)}</strong> · ${escapeHtml(pkg.pricing.setup)}, CAD, plus applicable taxes.${detailed ? ` ${escapeHtml(pkg.pricing.breakdown)} ${escapeHtml(pkg.pricing.savingNote)}${pkg.pricing.example ? ` ${escapeHtml(pkg.pricing.example)}` : ""}${pkg.pricing.budgetLine ? ` ${escapeHtml(pkg.pricing.budgetLine)}.` : ""}` : ""} ${escapeHtml(pkg.pricing.adSpendNote)}</p>`
    : "");
  return growthPackages.map((pkg) => `<article><p>${escapeHtml(pkg.format)}</p><h${level}>${escapeHtml(pkg.name)}</h${level}><p>${escapeHtml(pkg.audience)}</p>${price(pkg)}<p>Included:</p>${detailed
    ? `<ul>${pkg.includes.map((item) => `<li><strong>${escapeHtml(item.title)}.</strong> ${escapeHtml(item.body)}</li>`).join("")}</ul><p>Not included:</p>${items(pkg.notIncluded)}<p>Limits:</p>${items(pkg.limits)}`
    : `${items(pkg.highlights)}<p>${escapeHtml(pkg.limitLine)}</p>`}<p><a href="${escapeHtml(packageContactHref(pkg))}">${escapeHtml(packageCardCtaLabel)}</a></p></article>`).join("");
}

function renderFaq(heading, items = []) {
  return `<section><h2>${escapeHtml(heading)}</h2>${items.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`).join("")}</section>`;
}

// Specific case-study links in the crawlable HTML, each with its honest label
// (client work, founder freelance work, founder's in-house work, demo or concept).
function renderRelatedWork(slugs = [], heading = "Related work") {
  const items = slugs
    .map((slug) => publishedProjects.find((project) => project.slug === slug))
    .filter(Boolean);
  if (!items.length) return "";
  return `<section><h2>${escapeHtml(heading)}</h2><ul>${items.map((project) => `<li><a href="/projects/${escapeHtml(project.slug)}">${escapeHtml(project.title)}</a> — ${escapeHtml(project.label)}: ${escapeHtml(projectCardSummary(project))}${project.disclosure ? ` ${escapeHtml(project.disclosure)}` : ""}</li>`).join("")}</ul></section>`;
}

function renderLocationSnapshot(location) {
  return staticShell("location", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${escapeHtml(location.name)}</span></nav>
    <article><header><p>${escapeHtml(location.eyebrow)}</p><h1>${escapeHtml(location.title)}</h1><p>${escapeHtml(location.summary)}</p><p>${escapeHtml(location.intro)}</p><p><a href="/free-website-demo?ref=${encodeURIComponent(location.slug)}">${escapeHtml(serviceCtaLabels.demo)}</a> · <a href="${freeAuditHref}">Run a free website audit</a></p></header>
    <aside><h2>Service-area transparency</h2><p>${escapeHtml(location.transparency)}</p></aside>
    <section><h2>What a ${escapeHtml(location.city)} business website needs to do well</h2>${renderTitledItems(location.needs)}</section>
    <section><h2>Practical advice for ${escapeHtml(location.city)} business owners</h2>${renderTopicSections(location.sections)}</section>
    <section><h2>Website services for ${escapeHtml(location.city)} businesses</h2>${location.services.map((service) => `<article><h3><a href="${servicePath(service.slug)}">${escapeHtml(service.title)}</a></h3><p>${escapeHtml(service.body)}</p></article>`).join("")}</section>
    <section><h2>A practical website process</h2><ol>${location.process.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.body)}</p></li>`).join("")}</ol><h3>What we need from you</h3><ul>${(location.clientProvides || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
    ${renderRelatedWork(location.relatedProjects, "Relevant website work")}
    ${renderPricingGuidance(`What a website costs for a ${location.city} business`, location)}
    ${renderFaq(`${location.city} website questions`, location.faq)}
    <p><a href="/services">Explore all services</a> · <a href="/projects">Review projects</a> · <a href="/blog/brampton-web-design-conversion-checklist">Brampton web design conversion checklist</a> · <a href="/contact?location=${encodeURIComponent(location.city)}">Discuss a ${escapeHtml(location.city)} website</a></p></article>
  `);
}

function renderServiceSnapshot(service) {
  const relatedServices = (service.relatedServices || [])
    .map((slug) => servicePages.find((item) => item.slug === slug))
    .filter(Boolean);
  const guides = service.guides?.length ? service.guides : [{ slug: service.guideSlug, label: "Read the related guide" }];
  const contactHref = `/contact?interest=${encodeURIComponent(service.slug)}`;
  const actions = serviceActions(service);
  const actionLink = {
    demo: `<a href="${freeDemoHref(service.slug)}">${escapeHtml(serviceCtaLabels.demo)}</a>`,
    audit: `<a href="${freeAuditHref}">${escapeHtml(serviceCtaLabels.audit)}</a>`,
    contact: `<a href="${contactHref}">${escapeHtml(actions.contactLabel)}</a>`,
  };
  const heroLinks = actions.band.map((key) => actionLink[key]).join(" · ");
  const deliverablesLead = service.deliverablesLead || "Your statement of work confirms which items apply. Third-party fees, content volume, custom integrations, and ongoing support are never assumed.";
  return staticShell("service", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / <span>${escapeHtml(service.name)}</span></nav>
    <article><header><p>${escapeHtml(service.eyebrow)}</p><h1>${escapeHtml(service.headline)}</h1><p>${escapeHtml(service.summary)}</p><p>${heroLinks}</p></header>
    <section><h2>The problems this service solves</h2><p>${escapeHtml(service.intro)}</p><h3>Who it is for</h3><ul>${service.audience.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>${renderTitledItems(service.problems)}</section>
    ${service.packages?.length ? `<section><h2>Three packages, scoped to what one studio can deliver well</h2><p>Each package lists what is included, what is not and its limits, with its published price in CAD, plus applicable taxes. Ad budgets are paid directly to Google or Meta and are never part of our fee.</p>${renderPackages({ detailed: true, level: 3 })}<h3>Ground rules for every package</h3><ul>${packageRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}</ul></section>` : ""}
    <section><h2>What you get</h2><p>${escapeHtml(deliverablesLead)}</p>${renderTitledItems(service.deliverables)}</section>
    ${service.sections?.length ? `<section><h2>What to know before you start</h2>${renderTopicSections(service.sections)}</section>` : ""}
    ${renderAddOn(service.addOn)}
    <section><h2>${escapeHtml(service.processHeading || "How it works")}</h2><ol>${service.process.map((step) => `<li><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.body)}</p></li>`).join("")}</ol>${service.clientProvides?.length ? `<h3>What we need from you</h3><ul>${service.clientProvides.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}${service.timeline ? `<h3>Timeline</h3><p>${escapeHtml(service.timeline)}</p>` : ""}</section>
    ${renderRelatedWork(service.relatedProjects, service.relatedWorkHeading || "Published work connected to this service")}
    ${renderPricingGuidance("Pricing guidance", service)}
    ${renderFaq("Frequently asked questions", service.faq)}
    <section><h2>Continue your research</h2><ul>${guides.map((guide) => `<li><a href="/blog/${escapeHtml(guide.slug)}">${escapeHtml(guide.label)}</a></li>`).join("")}${relatedServices.map((related) => `<li><a href="${servicePath(related.slug)}">${escapeHtml(related.name)}</a></li>`).join("")}${serviceAreaLinksFor(service.slug).map((link) => `<li><a href="${link.to}">${escapeHtml(link.label)}</a></li>`).join("")}</ul></section>
    <p><a href="/services">All services</a> · <a href="/projects">View all projects</a> · <a href="/faq">Browse all FAQs</a></p></article>
  `);
}

function renderPricingSnapshot() {
  const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const priceLine = (plan) => [plan.pricePrefix, cad.format(plan.price), plan.priceSuffix].filter(Boolean).join(" ");
  return staticShell("pricing", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Website pricing</span></nav>
    <header><h1>Website Pricing Made Simple</h1><p>Choose a starting package or build your own custom website plan. Every final scope is reviewed and confirmed in writing before work begins.</p><p><a href="#plan-builder">Build My Plan</a> · <a href="/contact">Talk to MSPixelPulse</a></p></header>
    <section><h2>Website plans and specialized services</h2>${pricingPlans.map((plan) => `<article><h3>${escapeHtml(plan.name)}</h3><p><strong>${escapeHtml(priceLine(plan))}</strong>. ${escapeHtml(plan.summary)}</p>${plan.bestFor ? `<p><strong>Best for:</strong> ${escapeHtml(plan.bestFor)}</p>` : ""}${plan.boundary ? `<p>${escapeHtml(plan.boundary)}</p>` : ""}</article>`).join("")}</section>
    <section id="digital-marketing-pricing"><h2>Google Ads, social media, video and packages</h2><p>Google Ads, social media and the packages have published monthly and setup fees in CAD, plus applicable taxes. Video production is quoted after a free consultation. Ad budgets are paid directly to Google or Meta and are never part of our fee.</p>${servicePages.filter((service) => isConsultationService(service) && !service.packages?.length).map((service) => {
      const tiers = marketingPriceCards(service.slug);
      const body = tiers.length
        ? `<p>${escapeHtml(marketingFromLine(service.slug))}, CAD. ${escapeHtml(service.catalogueDescription)}</p><ul>${tiers.map((card) => `<li>${escapeHtml(card.name)}: ${escapeHtml(card.price)} + ${escapeHtml(card.setup)}</li>`).join("")}</ul><p>${escapeHtml(tiers[0].adSpendNote)}</p>`
        : `<p>Pricing on request. ${escapeHtml(service.catalogueDescription)}</p><p>${escapeHtml(service.pricing.highlightsTitle)}:</p><ul>${service.pricing.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><p>${escapeHtml(adSpendNotes.none)}</p>`;
      return `<article><h3><a href="${servicePath(service.slug)}">${escapeHtml(service.name)}</a></h3>${body}<p><a href="/contact?service=${encodeURIComponent(service.name)}">${escapeHtml(service.ctaLabel)}</a></p></article>`;
    }).join("")}<h3>Website and marketing packages</h3><p>Three ways to combine your website and marketing, each scoped in writing to what one founder-led studio can deliver well. <a href="${servicePath("digital-growth-bundles")}">Compare the packages in detail</a>.</p>${renderPackages({ detailed: false, level: 4 })}<h3>Every written plan states</h3><ul>${writtenPlanContents.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul><h3>Why start with a free consultation</h3><ul>${consultationBenefits.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
    <section id="plan-builder"><h2>Build a practical website plan</h2><p>The four-step pricing builder helps visitors choose a service, page count, real add-ons, and a transparent estimate before carrying the summary into the contact form.</p><ol><li>Choose a service type</li><li>Select a page count</li><li>Add optional project work</li><li>Review the estimate and request a written quote</li></ol><p><a href="/contact?inquiry=builder">Start a website quote request</a></p></section>
    <section><h2>What affects website pricing?</h2><p>Page count, content readiness, custom design, products, integrations, user roles, migration, accessibility requirements, and launch support can change the final scope.</p><p><a href="/services/website-redesign">Website redesign</a> · <a href="/services/wordpress-development">WordPress development</a> · <a href="/services/ecommerce-development">E-commerce development</a> · <a href="/services/moodle-lms-development">Moodle LMS development</a> · <a href="/services/website-maintenance">Website maintenance</a></p><p>Planning guides: <a href="/blog/small-business-pricing-page-trust">How we decided what to publish on this page</a> · <a href="/blog/small-business-website-2026-planning-guide">Website planning checklist</a> · <a href="/blog/small-business-website-cost-canada">What a small-business website costs in Canada</a></p></section>
    <section><h2>Website pricing questions</h2>${pricingFaqs.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`).join("")}</section>
    <section><h2>Your written quote confirms the complete scope</h2><p>All prices are in CAD and exclude applicable tax unless stated otherwise. Hosting, domains, paid tools, subscriptions, and third-party fees are separate unless specifically included. Maintenance is billed only for approved time.</p></section>
    <p><a href="/services">Compare services</a> · <a href="/projects">Review website projects</a> · <a href="/contact">Request a quote</a></p>
  `);
}

function renderContactSnapshot() {
  return staticShell("contact", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Contact</span></nav>
    <header><h1>Tell us about your project</h1><p>Leave your email or phone number and MSPixelPulse will get in touch, learn about your business and recommend a clear next step. A name and message are optional.</p></header>
    <section><h2>How MSPixelPulse will respond</h2><ul><li>We reply the way you choose: email, a phone call or a text message.</li><li>We ask a few questions to understand your business and what you need.</li><li>We recommend a clear next step and confirm any scope and price in writing.</li></ul></section>
    <section><h2>Useful details to share</h2><ul><li>What the business or organization does</li><li>The current website when available</li><li>The main customer, learner, or staff action the project should support</li><li>Known content, platform, timing, or integration needs</li></ul></section>
    <section><h2>Public contact information</h2><p>Email <a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> or use the website inquiry form. MSPixelPulse works online-first with clients in ${escapeHtml(site.serviceArea)}, so there is no office visit to arrange.</p></section>
    <p><a href="/services">Explore services</a> · <a href="/pricing">Review pricing</a> · <a href="/faq">Read common questions</a></p>
  `);
}

function renderFaqSnapshot() {
  return staticShell("faq", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Frequently asked questions</span></nav>
    <header><h1>Straight answers about websites, platforms, pricing, and support.</h1><p>Factual answers about what MSPixelPulse does, who the agency works with, and how website or learning-platform work is scoped.</p></header>
    ${faqGroups.map((group) => `<section><h2>${escapeHtml(group.category)}</h2>${group.items.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`).join("")}</section>`).join("")}
    <p><a href="/services">Explore services</a> · <a href="/pricing">Review pricing</a> · <a href="/contact">Ask MSPixelPulse</a></p>
  `);
}

function renderWebsiteAuditSnapshot() {
  const groups = [
    ["Found by search engines", "Page status, title, meta description, main heading, canonical address, noindex, robots.txt, XML sitemap, structured data, and a small sample of internal links."],
    ["Mobile and accessibility basics", "Viewport tag, page language, heading order, image alt text, form labels, and link text. These are markup checks, not a test on a real phone."],
    ["Security", "HTTPS, the redirect from http, mixed content, and common security headers."],
    ["Content and sharing", "Link preview tags for social and chat apps, the favicon, and any platform hint in the markup."],
    ["Speed signals", "Server response time measured from the MSPixelPulse server, HTML size, and compression. Google PageSpeed lab scores appear only when they were measured and are never estimated."],
  ];
  return staticShell("website-audit", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Free website audit</span></nav>
    <header><p>Free website audit</p><h1>A free, honest first look at your website</h1><p>Enter a website address and get a plain-language report on what the page gets right and what is worth fixing, usually in under 30 seconds. No account and no email are needed to see the results.</p></header>
    <section><h2>What gets checked</h2>${groups.map(([title, body]) => `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p>`).join("")}</section>
    <section><h2>How the results are reported</h2><p>Each check is marked as passed, could be better, needs fixing, for information, or not measured, with a short explanation of why it matters and how to fix it. The summary is a count of checks passed and the fixes most worth doing first. It is not a grade.</p></section>
    <section><h2>What this audit cannot tell you</h2><ul><li>It reads one page, once, from our server. It is not a crawl of the whole site.</li><li>It reads the HTML before JavaScript runs, so content added by scripts is not seen.</li><li>It does not render the page on a phone or measure how fast it feels to real visitors.</li><li>It is not a full accessibility review, a security test, or a ranking prediction.</li></ul><p>For Google Business Profile and local checks this tool cannot see, use the <a href="/blog/local-seo-audit-gta-small-business">local SEO audit checklist</a>.</p></section>
    <section><h2>Optional detailed consultation</h2><p>After the results, you can ask MSPixelPulse to review the page with you. Viewing the results never requires contact details.</p></section>
    <section><h2>Thinking about a new website instead?</h2><p>Request a free personalized home-page concept you can review before deciding anything.</p><p><a href="/free-website-demo?ref=audit">${escapeHtml(serviceCtaLabels.demo)}</a></p></section>
    <p><a href="/services/website-seo">Website SEO service</a> · <a href="/services/website-redesign">Website redesign</a> · <a href="/pricing">Review pricing</a> · <a href="/contact">Contact MSPixelPulse</a></p>
  `);
}

function renderBlogPostSnapshot(post) {
  const related = relatedPostsFor(post, publishedBlogPosts, 4);
  const relatedService = relatedServiceFor(post);
  const relatedProject = relatedProjectFor(post, relatedService.path);
  const shortAnswer = post.shortAnswer
    ? `<section><h2>The short answer</h2><p>${rich(post.shortAnswer.text)}</p>${post.shortAnswer.points?.length ? `<ul>${post.shortAnswer.points.map((point) => `<li>${rich(point)}</li>`).join("")}</ul>` : ""}</section>`
    : "";
  const faq = post.faq?.length
    ? `<section><h2>Common questions</h2>${post.faq.map((item) => `<h3>${escapeHtml(item.question)}</h3><p>${rich(item.answer)}</p>`).join("")}</section>`
    : "";
  const finalCta = `<p><a href="${escapeHtml(post.finalCta?.to || blogDemoPath(post.slug))}">${escapeHtml(post.finalCta?.label || serviceCtaLabels.demo)}</a></p>`;
  return appShellSnapshot("blog-post", `<section class="blog-article-page"><div class="container-edge">${renderComponent(BlogArticleBreadcrumb, { post })}<article class="blog-article">${renderComponent(BlogArticleHeader, { post })}<div class="seo-static-shell seo-static-shell--after-hero">
    ${shortAnswer}
    ${(post.sections || []).map(sectionMarkup).join("")}
    ${faq}
    ${post.resources?.length ? `<aside><h2>Trusted resources</h2><ul>${post.resources.map((resource) => `<li><a href="${escapeHtml(resource.url)}" rel="noopener noreferrer">${escapeHtml(resource.label)}</a>${resource.note ? ` — ${escapeHtml(resource.note)}` : ""}</li>`).join("")}</ul></aside>` : ""}
    ${related.length ? `<aside><h2>Related reading</h2><ul>${related.map((item) => `<li><a href="/blog/${escapeHtml(item.slug)}">${escapeHtml(item.title)}</a></li>`).join("")}</ul></aside>` : ""}
    <aside><h2>Related service: ${escapeHtml(relatedService.name)}</h2><p>${escapeHtml(relatedService.summary)}</p></aside>
    ${finalCta}
    <p><a href="${escapeHtml(relatedService.path)}">Explore the related MSPixelPulse service</a> · ${relatedProject ? `<a href="/projects/${escapeHtml(relatedProject.slug)}">${escapeHtml(relatedProjectLink(relatedProject).anchor)}</a> · ` : ""}<a href="/pricing">Published pricing</a> · <a href="/contact">Contact MSPixelPulse</a></p></div></article></div></section>`);
}

function renderBlogIndexSnapshot() {
  // Business-owner topic groups lead, matching the rendered /blog page.
  const topicGroups = resolveTopicGroups(publishedBlogPosts);
  const topicSections = topicGroups.map((group) => `<section><h2>${escapeHtml(group.label)}: ${escapeHtml(group.heading)}</h2><p>${escapeHtml(group.description)}</p><ul>${[group.featuredPost, ...group.posts].map((post) => `<li><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></li>`).join("")}</ul><p>${group.services.map((service) => `<a href="${escapeHtml(service.to)}">${escapeHtml(service.label)}</a>`).join(" · ")}</p></section>`).join("");
  // The same "All guides by topic" component Blog.jsx renders from the index,
  // so the prerendered and hydrated /blog link to exactly the same guides.
  const allGuides = renderComponent(BlogAllGuides, { posts: publishedBlogPosts.map(blogIndexEntry) });
  const { pillars, popularPosts, topicGroups: heroGroups, heroPost } = blogListing(publishedBlogPosts);
  const hero = renderComponent(BlogHero, { topicGroups: heroGroups, popularPosts, heroPost, postCount: publishedBlogPosts.length, categoryCount: pillars.length - 1 });
  return appShellSnapshot("blog-index", `<div class="blog-page">${hero}<div class="seo-static-shell seo-static-shell--after-hero"><p>${escapeHtml(seoPages.blog.description)}</p>${topicSections}${allGuides}<p><a href="/services">Explore website services</a> · <a href="/contact">Contact MSPixelPulse</a></p></div></div>`);
}

function renderProjectsSnapshot() {
  const stats = portfolioStats(publishedProjects);
  const groups = PORTFOLIO_CATEGORIES.map((category) => ({
    ...category,
    projects: publishedProjects.filter((project) => projectCategory(project) === category.id),
  })).filter((group) => group.projects.length > 0);
  const counts = groups.map((group) => `${escapeHtml(group.plural)}: ${stats[group.id]}`).join(" · ");
  return staticShell("projects-index", `<h1>Web design work and demos for small businesses.</h1><p>${escapeHtml(seoPages.projects.description)}</p><p>${stats.total} published case studies. ${counts}.</p><p><a href="/blog/honest-case-studies-demo-labels-website-agency">What our project labels mean</a></p>${groups.map((group) => `<section><h2>${escapeHtml(group.plural)}</h2><p>${escapeHtml(group.description)}</p><ul>${group.projects.map((project) => {
    const cover = screensFor(project.slug).find((screen) => screen.id === "home-desktop");
    return `<li><a href="/projects/${escapeHtml(project.slug)}">${escapeHtml(project.title)}</a> — ${escapeHtml(categoryBadge(project))}, ${escapeHtml(project.industry || "")}: ${escapeHtml(projectCardSummary(project))}${cover ? ` <img src="${escapeHtml(cover.srcSmall || cover.src)}" alt="${escapeHtml(cover.alt)}" width="${cover.smallWidth || cover.width}" height="${cover.smallHeight || cover.height}" loading="lazy">` : ""}</li>`;
  }).join("")}</ul></section>`).join("")}<p><a href="/free-website-demo?ref=projects">${escapeHtml(serviceCtaLabels.demo)}</a> · <a href="/services">Explore services</a> · <a href="/contact">Discuss a project</a></p>`);
}

function categoryBadge(project) {
  return project.categoryLabel || categoryInfo(projectCategory(project)).label;
}

const listItems = (items = []) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
const paragraphs = (items = []) => items.map((item) => `<p>${escapeHtml(item)}</p>`).join("");

// Walkthrough videos in the no-JS snapshot: a plain <video preload="none">
// with no poster attribute, so nothing (not even the poster) is requested
// before a visitor presses play. The React page replaces it on load.
function renderProjectVideos(project) {
  const videos = projectVideosFor(project);
  if (!videos.length) return "";
  const figures = videos.map((video) => {
    const file = video.sources.find((source) => source.type === "video/mp4") || video.sources[0];
    return `<figure><video controls preload="none" width="1280" height="720" aria-label="${escapeHtml(video.title)}"><source src="${escapeHtml(file.src)}" type="${escapeHtml(file.type)}"></video><figcaption><strong>${escapeHtml(video.title)}</strong> (${escapeHtml(video.duration || "")}). ${escapeHtml(video.label || "")}. ${escapeHtml(video.note || "")}</figcaption>${video.transcript?.length ? `<details><summary>Read the transcript</summary>${paragraphs(video.transcript)}</details>` : ""}</figure>`;
  });
  return `<section id="project-video"><h2>${videos.length > 1 ? "Video walkthroughs" : "Video walkthrough"}</h2>${figures.join("")}</section>`;
}

function renderProjectSnapshot(project) {
  const study = caseStudyFor(project.slug);
  const category = projectCategory(project);
  const fictional = category === "demo" || category === "concept";
  const screens = screensFor(project.slug);
  const similar = similarProjectPath(project);
  const notice = project.disclosure
    ? `<p><strong>${escapeHtml(project.disclosure)}</strong></p>`
    : fictional
      ? `<p><strong>${category === "concept" ? "Concept project" : "Demo website"} for a fictional business, built by MSPixelPulse. Names, prices, reviews and bookings shown on it are illustrative. It is not client work.</strong></p>`
      : "";
  const facts = [
    ["Category", categoryBadge(project)],
    ["Industry", project.industry],
    ["Website type", project.websiteType],
    ["Platform", project.platform],
    ["Technology", (study?.stack?.length ? study.stack.map((item) => item.name) : [...new Set([project.platform, ...(project.stack || [])].filter(Boolean))]).join(", ")],
    ["Services", (project.services || []).join(", ")],
    ["Public link", project.live ? "" : project.liveStatus],
  ].filter(([, value]) => value);
  const body = study
    ? `
    <section><h2>Overview</h2>${paragraphs(study.overview)}</section>
    <section><h2>${fictional ? "What a business like this needs" : "The business problem"}</h2>${paragraphs(study.problem)}</section>
    <section><h2>Who it serves</h2><ul>${study.audience.map((item) => `<li><strong>${escapeHtml(item.who)}</strong>: ${escapeHtml(item.need)}</li>`).join("")}</ul></section>
    <section><h2>Objectives</h2><ul>${listItems(study.objectives)}</ul></section>
    <section><h2>Design approach</h2>${paragraphs(study.design)}</section>
    <section><h2>Development approach</h2>${paragraphs(study.development)}<h3>Technology stack</h3><dl>${study.stack.map((item) => `<dt>${escapeHtml(item.name)}</dt><dd>${escapeHtml(item.role)}</dd>`).join("")}</dl></section>
    <section><h2>Key features</h2><ul>${study.features.map((item) => `<li><strong>${escapeHtml(item.title)}</strong>: ${escapeHtml(item.detail)}</li>`).join("")}</ul></section>
    ${renderProjectVideos(project)}
    <section><h2>Responsive design</h2>${paragraphs(study.responsive)}</section>
    <section><h2>Accessibility considerations</h2><ul>${listItems(study.accessibility)}</ul></section>
    <section><h2>Challenges and solutions</h2><ul>${study.challenges.map((item) => `<li><strong>Challenge:</strong> ${escapeHtml(item.challenge)} <strong>Solution:</strong> ${escapeHtml(item.solution)}</li>`).join("")}</ul></section>
    <section><h2>Outcome</h2><ul>${listItems(study.outcome)}</ul><p>Checked against ${escapeHtml(study.verifiedAgainst || "the live site or project source")} on ${escapeHtml(study.verifiedOn)}. No traffic, ranking or revenue results are claimed.</p></section>`
    : `<section><h2>Overview</h2><p>${escapeHtml(project.overview || "")}</p><p>${escapeHtml(project.result || "")}</p></section>${renderProjectVideos(project)}`;
  const operations = project.operationsUrl
    ? `<section><h2>One platform, two connected experiences</h2><h3>Customer experience</h3><ul>${listItems(project.customerExperience)}</ul><h3>Operations experience</h3><ul>${listItems(project.operationsExperience)}</ul><p><a href="${escapeHtml(project.live)}">Restaurant demo</a> · <a href="${escapeHtml(project.operationsUrl)}">Operations dashboard demo</a></p><p>Owner-protected dashboard. Public demo access uses an isolated workspace. No real payments or food delivery.</p></section>`
    : "";
  const gallery = screens.length
    ? `<section><h2>Screenshots</h2><p>Captured from the public website.</p>${screens.map((screen) => `<figure><img src="${escapeHtml(screen.src)}" alt="${escapeHtml(screen.alt)}" width="${screen.width}" height="${screen.height}" loading="lazy"><figcaption>${escapeHtml(screen.caption)}</figcaption></figure>`).join("")}</section>`
    : project.thumbIsIllustration
      ? `<p>Illustration only. No current screenshot of this project is published.</p>`
      : "";
  return staticShell("project", `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/projects">Projects</a> / <span>${escapeHtml(project.title)}</span></nav>
    <article><header><p>${escapeHtml(categoryBadge(project))} · ${escapeHtml(project.industry || "")}</p><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(study?.tagline || project.shortDescription || project.summary || "")}</p>${notice}
    <p>${project.live ? `<a href="${escapeHtml(project.live)}">Visit the live site</a> · ` : ""}<a href="${escapeHtml(similar)}">Request a similar project</a></p></header>
    <section><h2>Project facts</h2><dl>${facts.map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("")}</dl><p>${escapeHtml(categoryInfo(category).description)}</p></section>
    ${body}
    ${operations}
    ${gallery}
    <section><h2>${escapeHtml(project.servicesHeading || "Related services")}</h2><ul>${(project.services || []).map((item) => `<li><a href="${servicePathForLabel(item)}">${escapeHtml(item)}</a></li>`).join("")}${serviceAreaLinksForProject(project.slug).map((link) => `<li><a href="${link.to}">${escapeHtml(link.label)}</a></li>`).join("")}</ul></section>
    ${project.similarPitch ? `<p>${escapeHtml(project.similarPitch)}</p>` : ""}
    <p><a href="/projects">All projects</a> · <a href="${escapeHtml(similar)}">${escapeHtml(serviceCtaLabels.demo)}</a> · <a href="/contact">Start a project</a></p></article>
  `);
}

function fallbackStyle() {
  return `<style id="seo-static-fallback-style">.seo-static-shell{max-width:1180px;margin:0 auto;padding:7rem 1.25rem 3rem;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.65}.seo-static-shell main{max-width:900px}.seo-static-shell h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.08;margin:.5rem 0 1rem}.seo-static-shell h2{font-size:1.5rem;margin:2rem 0 .65rem}.seo-static-shell h3{font-size:1.05rem;margin:1.15rem 0 .25rem}.seo-static-shell a{text-decoration:underline;text-underline-offset:3px}.seo-static-shell ul,.seo-static-shell ol{padding-left:1.25rem}.seo-static-shell nav{font-size:.9rem;opacity:.78;margin-bottom:1rem}.seo-static-shell--after-hero{padding-top:3rem}.seo-static-shell--after-hero>*{max-width:900px}.seo-static-site-nav{max-width:1180px;margin:0 auto;padding:1.5rem 1.25rem 3rem;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:.95rem}.seo-static-site-nav ul{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;margin:0;padding:0;list-style:none}.seo-static-site-nav a{text-decoration:underline;text-underline-offset:3px}</style>`;
}

async function injectSnapshot(routePath, markup) {
  const filePath = routePath === "/" ? path.join(distDir, "index.html") : path.join(distDir, `${routePath.replace(/^\//, "")}.html`);
  let html = await readFile(filePath, "utf8");
  if (!html.includes('id="seo-static-fallback-style"')) html = html.replace("</head>", `    ${fallbackStyle()}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  await writeFile(filePath, html);
}

async function writeSitemapFiles() {
  const files = buildSitemapFiles();
  await Promise.all([publicDir, distDir].flatMap((dir) => Object.entries(files).map(async ([name, content]) => {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), content);
  })));
  console.log(`SEO hardening: wrote sitemap index plus ${Object.keys(files).length - 1} focused sitemaps.`);
}

function markdownLink(label, url, description = "") {
  return `- [${label}](${url})${description ? `: ${description}` : ""}`;
}

async function writeLlmsFiles() {
  const selectedGuides = publishedBlogPosts.slice().sort((a, b) => (a.popularRank || 999) - (b.popularRank || 999)).slice(0, 10);
  const primaryPages = [
    ["Home", "/", "Agency overview and primary services."],
    ["Web Design Brampton", "/web-design-brampton", "Website design and development for Brampton businesses, delivered remotely; MSPixelPulse has no Brampton office."],
    ["About", "/about", "Company and publicly approved founder information."],
    ["Services", "/services", "Directory of permanent service pages."],
    ["Projects", "/projects", "Live work and clearly labeled demo or technical projects."],
    ["Pricing", "/pricing", "Published starting prices and scope boundaries."],
    ["Free website demo", "/free-website-demo", "Request a free personalized home-page concept; explains what is and is not included."],
    ["Blog", "/blog", "Practical website and digital-growth guides."],
    ["FAQ", "/faq", "Factual answers about services, platforms, pricing, and process."],
    ["Free Website Audit", "/free-website-audit", "Free first-pass audit of one web page; no account required."],
    ["Contact", "/contact", "Project inquiry and public contact options."],
  ];
  const serviceLinks = servicePages.map((service) => markdownLink(service.name, absolute(servicePath(service.slug)), service.summary));
  const projectLinks = publishedProjects.map((project) => markdownLink(project.title, absolute(`/projects/${project.slug}`), [`${project.label}; ${project.industry}. ${project.shortDescription || project.summary}`, project.disclosure].filter(Boolean).join(" ")));
  const guideLinks = selectedGuides.map((post) => markdownLink(post.title, absolute(`/blog/${post.slug}`), post.excerpt));
  const concise = `# MSPixelPulse\n\n> MSPixelPulse is an online-first Canadian digital agency serving Toronto, Brampton, Mississauga, the GTA and clients across Canada remotely. It has no physical customer-facing office. Services include website design, WordPress, React, e-commerce, website SEO, redesigns, small-business websites, and maintenance, Google Ads and social media management (published packages; ad spend paid directly to Google or Meta), plus education technology (school websites, Moodle LMS), custom systems (client portals, business process automation), and website accessibility.\n\nCanonical website: ${site.url}/\nPublic organization data: ${site.url}/api/public/organization\n\n## Primary Pages\n\n${primaryPages.map(([label, route, description]) => markdownLink(label, absolute(route), description)).join("\n")}\n\n## Services\n\n${serviceLinks.join("\n")}\n\n## Case Studies\n\n${projectLinks.join("\n")}\n\n## Selected Guides\n\n${guideLinks.join("\n")}\n\n## Contact\n\n- [Contact MSPixelPulse](${site.url}/contact)\n- Public email: ${site.email}\n\n## Discovery\n\n- [XML Sitemap](${site.url}/sitemap.xml)\n- [Robots policy](${site.url}/robots.txt)\n\nThis file is a factual directory, not a ranking or citation guarantee. Prefer the most relevant canonical MSPixelPulse page when referencing a service, project, price, or guide.\n`;
  const full = `# MSPixelPulse — Detailed Public Information Directory\n\nCanonical domain: ${site.url}/\nCanonical organization ID: ${site.url}/#organization\nBusiness name: MSPixelPulse\nPublic founder: Mahak Patel, Founder, Web Developer & UX Designer\nOperating model: online-first Canadian digital agency with no physical customer-facing office and no published street address\nService area: Toronto, Brampton, Mississauga, the Greater Toronto Area, and clients across Canada, served remotely\nPublic organization data: ${site.url}/api/public/organization\n\n## What MSPixelPulse Does\n\nMSPixelPulse plans, designs, develops, improves, and supports responsive websites and selected digital platforms. Public service pages cover website design, web development, WordPress, React, e-commerce, website SEO, UX/UI, small-business websites, website redesign, maintenance, Google Ads management, social media management (community management only in set weekday check-ins, never 24/7), video production (produced remotely; priced on request), website and digital marketing bundles (Google Ads, social media and the bundles have published prices in CAD before taxes; ad budgets are paid directly to Google or Meta and are never part of the fee), education technology, school websites, Moodle LMS, client portals, business process automation, and website accessibility (AODA and WCAG).\n\n## Primary Pages\n\n${primaryPages.map(([label, route, description]) => markdownLink(label, absolute(route), description)).join("\n")}\n\n## Service Directory\n\n${serviceLinks.join("\n")}\n\n## Published Project and Case-Study Directory\n\n${projectLinks.join("\n")}\n\nProject labels distinguish MSPixelPulse client work, the founder's own freelance projects, the founder's in-house (employment) work, internal projects, agency demos, and concept work. Do not infer that a demo, a concept, the founder's freelance work, or the founder's in-house work was contracted through MSPixelPulse.\n\n## Selected Editorial Guides\n\n${guideLinks.join("\n")}\n\nThe complete editorial catalogue is available at ${site.url}/blog and in ${site.url}/sitemap-blog.xml.\n\n## Public Contact and Profiles\n\n- Contact: ${site.url}/contact\n- Email: ${site.email}\n- GitHub: ${site.github}\n- LinkedIn: ${site.linkedin}\n- Founder portfolio: ${site.portfolio}\n\n## Canonical and Privacy Boundaries\n\nUse ${site.url}/ as the canonical website. MSPixelPulse is online-first: it serves Toronto, Brampton, Mississauga, the GTA and Canada remotely, and does not claim a storefront, office or street address in any city. Public marketing pages are crawlable; admin, client, developer, login, debug, and non-public API paths are not public information sources. Private portal, customer, file, billing, message, and authentication data are excluded.\n\n## Machine Discovery\n\n- Sitemap index: ${site.url}/sitemap.xml\n- Services sitemap: ${site.url}/sitemap-services.xml\n- Projects sitemap: ${site.url}/sitemap-projects.xml\n- Blog sitemap: ${site.url}/sitemap-blog.xml\n- Robots policy: ${site.url}/robots.txt\n- Public organization JSON: ${site.url}/api/public/organization\n\nThis directory does not guarantee ranking, inclusion in an AI answer, or citation. Verify time-sensitive details on the canonical page.\n`;
  await Promise.all([publicDir, distDir].flatMap((dir) => [writeFile(path.join(dir, "llms.txt"), concise), writeFile(path.join(dir, "llms-full.txt"), full)]));
  console.log(`SEO hardening: generated llms.txt with ${servicePages.length} services, ${publishedProjects.length} projects, and ${selectedGuides.length} guides.`);
}

async function prerenderDiscoverableContent() {
  const topLevelSnapshots = new Map([
    ["/", renderHomeSnapshot()], ["/free-website-demo", renderFreeDemoSnapshot()], ["/about", renderAboutSnapshot()], ["/services", renderServicesSnapshot()], ["/pricing", renderPricingSnapshot()], ["/contact", renderContactSnapshot()], ["/faq", renderFaqSnapshot()], ["/free-website-audit", renderWebsiteAuditSnapshot()], ["/blog", renderBlogIndexSnapshot()], ["/projects", renderProjectsSnapshot()],
  ]);
  for (const [route, snapshot] of topLevelSnapshots) await injectSnapshot(route, snapshot);
  for (const service of servicePages) await injectSnapshot(servicePath(service.slug), renderServiceSnapshot(service));
  for (const location of locationPages) await injectSnapshot(location.path, renderLocationSnapshot(location));
  for (const post of publishedBlogPosts) await injectSnapshot(`/blog/${post.slug}`, renderBlogPostSnapshot(post));
  for (const project of publishedProjects) await injectSnapshot(`/projects/${project.slug}`, renderProjectSnapshot(project));
  console.log(`SEO hardening: prerendered ${topLevelSnapshots.size} public indexes, ${locationPages.length} location hub, ${servicePages.length} services, ${publishedBlogPosts.length} blog posts, and ${publishedProjects.length} projects.`);
}

await writeSitemapFiles();
await writeLlmsFiles();
await prerenderDiscoverableContent();
await vite.close();

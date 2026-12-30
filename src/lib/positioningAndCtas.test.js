// Online-first positioning (owner decision, 13 Dec 2026) and the primary CTA
// labels. MSPixelPulse has no customer-facing office, so no street address may
// be emitted in structured data, the public organization API or llms files,
// and the public copy must not invent an office or a city "location".
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../data/site.js";
import { organizationJsonLd } from "../data/seoPages.js";
import { locationPages } from "../data/locationPages.js";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { serviceCtaLabels } from "../data/serviceCtaLabels.js";
import { getServicePage, serviceActions } from "../data/servicePages.js";
import { serviceAreaLinksFor, serviceAreaLinksForProject } from "../data/serviceAreaLinks.js";
import { publishedProjects } from "../data/projects.js";
import { trustPointItems } from "../data/trustPoints.js";
import { allSeoEntries } from "../../scripts/seo-sitemaps.mjs";
import organizationHandler from "../../api/public/organization.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relative) => readFileSync(path.join(root, relative), "utf8");

function sourceFiles(dir) {
  const found = [];
  for (const name of readdirSync(path.join(root, dir))) {
    const relative = path.join(dir, name);
    if (statSync(path.join(root, relative)).isDirectory()) found.push(...sourceFiles(relative));
    else if (/\.(?:jsx?|mjs)$/.test(name) && !name.endsWith(".test.js")) found.push(relative);
  }
  return found;
}

function organizationPayload() {
  let body;
  const res = {
    setHeader() {},
    status() {
      return this;
    },
    json(value) {
      body = value;
      return this;
    },
    end() {
      return this;
    },
  };
  organizationHandler({ method: "GET" }, res);
  return body;
}

test("no JSON-LD block on any public page emits a postal or street address", () => {
  for (const entry of allSeoEntries()) {
    const json = JSON.stringify(entry.jsonLd || []);
    assert.doesNotMatch(json, /PostalAddress|streetAddress|postalCode/i, `${entry.path} emits an address`);
    assert.doesNotMatch(json, /"address"\s*:/, `${entry.path} emits an address property`);
  }
});

test("the public organization data links the company page to the company and the founder's profile to the founder", () => {
  const payload = organizationPayload();
  assert.deepEqual(payload.sameAs, organizationJsonLd.sameAs);
  assert.ok(payload.sameAs.includes(site.linkedin));
  assert.deepEqual(payload.founder.sameAs, [site.portfolio, site.founderLinkedin]);
});

test("the organization is described as online-first and serves Canada", () => {
  const countries = organizationJsonLd.areaServed.filter((area) => area["@type"] === "Country").map((area) => area.name);
  assert.ok(countries.includes("Canada"), "areaServed must include Canada");
  for (const city of ["Toronto", "Brampton", "Mississauga"]) {
    assert.ok(organizationJsonLd.areaServed.some((area) => area.name.startsWith(city)), `areaServed is missing ${city}`);
  }
  assert.equal(organizationJsonLd.contactPoint.areaServed, "CA");
  assert.match(organizationJsonLd.description, /online-first Canadian/i);
  assert.match(site.positioning, /online-first Canadian digital agency/);
  assert.match(site.positioning, /Toronto, Brampton, Mississauga, the GTA and clients across Canada remotely/);
});

test("site details carry no street address or office claim", () => {
  const values = Object.values(site).filter((value) => typeof value === "string");
  for (const value of values) {
    assert.doesNotMatch(value, /\b\d+\s+[A-Z][a-z]+\s+(?:Ave|Avenue|St|Street|Rd|Road|Blvd|Drive|Dr)\b/, `Street address in site data: ${value}`);
  }
  assert.doesNotMatch(site.location, /\d/, "site.location must not contain a street number or postal code");
});

test("the public organization API has no address and says it is online-first", () => {
  const payload = organizationPayload();
  assert.ok(payload, "handler returned no JSON");
  const json = JSON.stringify(payload);
  assert.doesNotMatch(json, /PostalAddress|streetAddress|postalCode|"address"/i);
  assert.ok(payload.areasServed.includes("Canada"));
  assert.match(payload.description, /online-first Canadian digital agency/);
  assert.match(payload.operatingModel, /no physical customer-facing office/);
});

test("llms files describe the online-first model without an address", () => {
  for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
    const text = read(file);
    assert.match(text, /online-first Canadian digital agency/i, `${file} is missing the positioning`);
    assert.doesNotMatch(text, /street address:|\b\d{1,5}\s+(?:[A-Za-z]+\s+){1,3}(?:street|st|avenue|ave|road|rd|drive|dr|boulevard|blvd|crescent|cres|court|lane|way)\b|\b[A-Z]\d[A-Z]\s?\d[A-Z]\d\b/i, `${file} contains an address`);
  }
  assert.match(read("public/llms-full.txt"), /no physical customer-facing office/);
});

test("trust points and service copy never name a city as the business base", () => {
  assert.doesNotMatch(JSON.stringify(trustPointItems), /based in|located in|our office/i);
  assert.match(trustPointItems.location.title, /online-first/i);
  for (const file of ["src/data/servicePages.js", "src/data/faqs.js", "src/data/locationPages.js", "src/pages/About.jsx", "src/pages/Home.jsx"]) {
    assert.doesNotMatch(read(file), /is based in (?:Toronto|the Greater Toronto Area|Brampton)|Toronto web studio|Toronto-based/i, file);
  }
});

test("the Brampton hub is honest about having no office", () => {
  const brampton = locationPages.find((page) => page.slug === "web-design-brampton");
  assert.match(brampton.transparency, /no Brampton office or storefront/i);
  const copy = JSON.stringify(brampton);
  assert.doesNotMatch(copy, /our (?:Brampton )?office|visit (?:us|our)|located in Brampton|based in Brampton/i);
  const officeFaq = brampton.faq.find((item) => /web design company in Brampton/i.test(item.question));
  assert.ok(officeFaq, "the hub should answer the 'web design company in Brampton' question");
  assert.match(officeFaq.answer, /online-first/);
  assert.match(officeFaq.answer, /does not have a Brampton office/);
});

test("website service pages link to the Brampton hub; marketing pages do not", () => {
  for (const slug of ["website-design", "wordpress-development", "ecommerce-development", "website-maintenance"]) {
    assert.deepEqual(serviceAreaLinksFor(slug).map((link) => link.to), ["/web-design-brampton"], slug);
  }
  for (const slug of ["google-ads-management", "social-media-management", "moodle-lms-development"]) {
    assert.equal(serviceAreaLinksFor(slug).length, 0, slug);
  }
});

// The three published projects tied to Brampton link the hub from their
// "Related services" list; no other project, and no marketing page, does.
test("only the Brampton projects link the Brampton hub", () => {
  const bramptonProjects = ["aimze-salon", "canstem-education", "lumina-dental-studio"];
  for (const project of publishedProjects) {
    const links = serviceAreaLinksForProject(project.slug).map((link) => link.to);
    assert.deepEqual(links, bramptonProjects.includes(project.slug) ? ["/web-design-brampton"] : [], project.slug);
  }
  const brampton = locationPages.find((page) => page.slug === "web-design-brampton");
  for (const slug of bramptonProjects) {
    assert.ok(brampton.relatedProjects.includes(slug), `the hub should list ${slug}`);
    assert.ok(publishedProjects.some((project) => project.slug === slug), `${slug} is not published`);
  }
  assert.ok(!brampton.relatedProjects.includes("unity-and-hope-home-care"), "Unity & Hope is not a Brampton project");
  for (const slug of ["google-ads-management", "social-media-management", "digital-growth-bundles", "video-production"]) {
    assert.equal(serviceAreaLinksFor(slug).length, 0, slug);
  }
});

test("primary CTA labels match the owner's wording", () => {
  assert.equal(serviceCtaLabels.demo, "Get Your Free Website Demo");
  assert.equal(serviceCtaLabels.consultation, "Request a Free Consultation");
  assert.equal(serviceCtaLabels.quote, "Request a Personalized Quote");
  const label = (slug) => {
    const actions = serviceActions(getServicePage(slug));
    return actions.primary === "demo" ? serviceCtaLabels.demo : actions.contactLabel;
  };
  assert.equal(label("website-design"), "Get Your Free Website Demo");
  assert.equal(label("web-development"), "Get Your Free Website Demo");
  assert.equal(label("google-ads-management"), "Request a Free Consultation");
  assert.equal(label("social-media-management"), "Request a Free Consultation");
  assert.equal(label("digital-growth-bundles"), "Discuss Your Business Goals");
  assert.equal(label("website-maintenance"), "Request a Personalized Quote");
});

test("no lowercase or off-brand free-demo button labels remain in public code", () => {
  const offenders = [];
  for (const file of [...sourceFiles("src/pages"), ...sourceFiles("src/components"), ...sourceFiles("scripts")]) {
    const text = read(file);
    for (const phrase of ["Get your free website demo", "Get a free website demo"]) {
      if (text.includes(phrase)) offenders.push(`${file}: ${phrase}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("blog articles end with the CTA their topic calls for, and it is tracked", () => {
  for (const post of publishedBlogPosts) {
    const cta = post.finalCta;
    if (!cta) continue; // BlogPost.jsx falls back to the free website demo.
    assert.ok(cta.to, `${post.slug} has no CTA destination`);
    if (cta.to.startsWith("/free-website-demo")) assert.equal(cta.label, serviceCtaLabels.demo, post.slug);
    const service = new URL(cta.to, "https://mspixelpulse.com").searchParams.get("service") || "";
    if (/Google Ads|Social Media|Bundles/.test(service)) assert.equal(cta.label, serviceCtaLabels.consultation, post.slug);
    if (/Website Maintenance/.test(service)) assert.equal(cta.label, serviceCtaLabels.quote, post.slug);
    assert.ok(cta.analytics || cta.to.startsWith("/free-website-demo"), `${post.slug} CTA has no analytics id`);
  }
  const googleAds = publishedBlogPosts.filter((post) => post.relatedService?.to === "/services/google-ads-management");
  assert.ok(googleAds.length >= 3);
  for (const post of googleAds) assert.equal(post.finalCta?.label, serviceCtaLabels.consultation, post.slug);
  const maintenance = [
    "website-maintenance-small-businesses",
    "woocommerce-maintenance-small-business-store",
    "website-maintenance-plan-buying-guide",
    "website-backup-recovery-plan-small-business",
  ];
  for (const slug of maintenance) {
    const post = publishedBlogPosts.find((item) => item.slug === slug);
    assert.equal(post.finalCta.label, serviceCtaLabels.quote, slug);
    assert.equal(post.finalCta.analytics, "request_quote", slug);
    assert.match(post.finalCta.to, /^\/contact\?service=Website%20Maintenance/, slug);
    assert.ok(JSON.stringify(post.sections).includes("/services/website-maintenance"), `${slug} does not link the maintenance service`);
  }
});

test("CTA analytics stay privacy-safe: ids only, no personal data", () => {
  const manager = read("src/components/AnalyticsManager.jsx");
  const tracked = manager.slice(manager.indexOf("trackEvent(eventName"), manager.indexOf("});", manager.indexOf("trackEvent(eventName")));
  assert.doesNotMatch(tracked, /email|phone|name:|message|textContent|innerText|href/i);
});

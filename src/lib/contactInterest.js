// What a visitor is asking about, from the Contact page query string:
//   /contact?interest=google-ads-starter
// plus the older links that still exist (?service=<name or slug>,
// ?package=<bundle key>, ?tier=<price card key>). Labels come from the
// existing catalogues, so no service, package or price is typed twice.
//
// This module loads the service catalogue; import it only from pages that
// already do (the Contact page), never from the homepage bundle.

import { getServicePage, servicePages } from "../data/servicePages.js";
import { growthPackages } from "../data/growthPackages.js";
import { marketingPriceCards } from "../data/marketingPricing.js";
import { pricingPlans } from "../data/plans.js";

// Offers that are not in a catalogue.
const OFFERS = new Map([
  ["free-website-demo", { label: "Free website demo", service: "Free website demo" }],
  ["free-website-audit", { label: "Free website audit", service: "Free website audit" }],
  ["help-me-choose", { label: "Help choosing a service", service: "" }],
]);

const BUNDLES_SLUG = "digital-growth-bundles";
const PRICED_SERVICES = ["google-ads-management", "social-media-management"];

function cleanId(value) {
  return String(value || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 80);
}

function serviceInterest(service) {
  return { id: service.slug, label: service.name, kind: "service", service: service.name, package: "" };
}

function packageInterest(pkg) {
  const bundles = getServicePage(BUNDLES_SLUG);
  return { id: pkg.key, label: pkg.name, kind: "package", service: bundles?.name || "", package: pkg.key };
}

function tierInterest(serviceSlug, card) {
  const service = getServicePage(serviceSlug);
  return { id: card.key, label: card.name, kind: "package", service: service?.name || "", package: card.key };
}

function planInterest(plan) {
  return { id: `plan-${plan.key}`, label: plan.name, kind: "plan", service: plan.name, package: plan.key };
}

/** Resolve one id (package, price card, service slug, plan or offer) to a label. */
export function resolveInterestId(rawId) {
  const id = cleanId(rawId);
  if (!id) return null;

  const offer = OFFERS.get(id);
  if (offer) return { id, label: offer.label, kind: "offer", service: offer.service, package: "" };

  const pkg = growthPackages.find((item) => item.key === id);
  if (pkg) return packageInterest(pkg);

  for (const slug of PRICED_SERVICES) {
    const card = marketingPriceCards(slug).find((item) => item.key === id);
    if (card) return tierInterest(slug, card);
  }

  const service = servicePages.find((item) => item.slug === id);
  if (service) return serviceInterest(service);

  const planKey = id.replace(/^plan-/, "");
  const plan = pricingPlans.find((item) => item.key === planKey);
  if (plan) return planInterest(plan);

  return null;
}

/** Resolve a service given by slug or by its display name. */
function resolveService(value) {
  const text = String(value || "").trim();
  if (!text) return null;
  const service = getServicePage(cleanId(text)) || servicePages.find((item) => item.name.toLowerCase() === text.toLowerCase());
  return service ? serviceInterest(service) : null;
}

/**
 * The interest for a Contact page visit. `interest` wins; then a specific
 * package or price tier; then the service. Unknown values are ignored, so a
 * hand-edited URL never shows text the visitor typed.
 */
export function interestFromSearchParams(searchParams) {
  const get = (key) => (typeof searchParams?.get === "function" ? searchParams.get(key) || "" : "");
  const direct = resolveInterestId(get("interest"));
  if (direct) return direct;

  const specific = resolveInterestId(get("package")) || resolveInterestId(get("tier"));
  if (specific && specific.kind === "package") return specific;

  return resolveService(get("service"));
}

/** The URL for a contact link about one interest id. */
export function contactHrefFor(id) {
  return `/contact?interest=${encodeURIComponent(id)}`;
}

// Guards for the services that have no approved price (Google Ads, social
// media, bundles). Their pages must never publish a figure, must say that ad
// spend goes directly to Google or Meta, and must not promise results or claim
// a platform partnership.
import test from "node:test";
import assert from "node:assert/strict";
import {
  isConsultationService,
  onRequestPricingItem,
  servicePages,
  servicePathForLabel,
  servicesByGroup,
} from "../data/servicePages.js";

const consultation = servicePages.filter(isConsultationService);
const text = (service) => JSON.stringify(service);
// Statements only: FAQ questions ("Do you guarantee…?") are not claims.
const statements = (service) =>
  JSON.stringify({ ...service, faq: service.faq.map((item) => item.answer) });

test("the marketing services exist and are priced on request", () => {
  const slugs = consultation.map((service) => service.slug).sort();
  assert.deepEqual(slugs, ["digital-growth-bundles", "google-ads-management", "social-media-management"]);
  for (const service of consultation) {
    assert.equal(service.group, "marketing", `${service.slug} belongs in the digital marketing group`);
    assert.equal(service.pricing.onRequest, true, `${service.slug} must be marked pricing on request`);
    assert.ok(!service.pricing.plans?.length && !service.pricing.builder?.length, `${service.slug} must not reuse a published plan price`);
    assert.match(service.pricing.lead, /on request after a free consultation/i);
  }
  assert.doesNotMatch(JSON.stringify(onRequestPricingItem), /\d/);
});

test("no figure, currency or percentage appears in marketing service copy", () => {
  for (const service of consultation) {
    const copy = text(service);
    assert.doesNotMatch(copy, /\$|\bCAD\b|\bUSD\b|\d+\s?%|per month|\/mo\b/i, `${service.slug} publishes a price-like figure`);
  }
});

test("ad spend is always described as paid directly to the platform", () => {
  for (const service of consultation) {
    const pricingCopy = `${service.pricing.lead} ${service.pricing.note}`;
    assert.match(pricingCopy, /directly to (Google|Meta)/i, `${service.slug} must say ad spend is paid directly to Google or Meta`);
    assert.match(pricingCopy, /separate|never part/i, `${service.slug} must say ad spend is separate from our fee`);
  }
});

test("no guarantees and no platform partnership claims", () => {
  for (const service of consultation) {
    const copy = statements(service);
    for (const match of copy.matchAll(/[^.!?"]*\bguarantee[sd]?\b[^.!?"]*/gi)) {
      assert.match(match[0], /\b(no|not|never|wary)\b/i, `${service.slug}: "${match[0].trim()}" reads like a guarantee`);
    }
    for (const match of copy.matchAll(/[^.!?"]*\b(Google Partner|Premier Partner|Meta (Business )?Partner|certified)\b[^.!?"]*/gi)) {
      assert.match(match[0], /\b(no|not|does not)\b/i, `${service.slug}: "${match[0].trim()}" reads like a partnership claim`);
    }
    assert.doesNotMatch(copy, /\bunlimited\b(?![^"]*\bno\b)|24\/7|viral(?! posts\.)/i, `${service.slug} uses an unlimited, 24/7 or viral claim`);
  }
});

test("the Google Ads page links Google's third-party advertiser guide", () => {
  const ads = servicePages.find((service) => service.slug === "google-ads-management");
  const links = ads.sections.flatMap((section) => section.links || []);
  assert.ok(links.some((link) => link.href === "https://support.google.com/adspolicy/answer/9457109"));
});

test("the digital marketing group is listed and labels route to the new pages", () => {
  const group = servicesByGroup().find((item) => item.id === "marketing");
  assert.equal(group?.services.length, 3);
  assert.equal(servicePathForLabel("Google Ads"), "/services/google-ads-management");
  assert.equal(servicePathForLabel("Social media"), "/services/social-media-management");
  assert.equal(servicePathForLabel("Local SEO"), "/services/website-seo");
});

import assert from "node:assert/strict";
import test from "node:test";

import { contactHrefFor, interestFromSearchParams, resolveInterestId } from "./contactInterest.js";
import { growthPackages, packageContactHref } from "../data/growthPackages.js";
import { marketingPriceCards } from "../data/marketingPricing.js";
import { servicePages } from "../data/servicePages.js";
import {
  deriveLeadType,
  leadAttributionFields,
  leadContact,
  leadDisplayName,
  leadInterestLabel,
} from "./leadInsights.js";

const params = (query) => new URLSearchParams(query);

test("interest ids resolve to catalogue labels", () => {
  assert.deepEqual(resolveInterestId("google-ads-starter"), {
    id: "google-ads-starter",
    label: "Google Ads Starter",
    kind: "package",
    service: "Google Ads Management",
    package: "google-ads-starter",
  });
  assert.equal(resolveInterestId("business-growth").label, "Business Growth");
  assert.equal(resolveInterestId("business-growth").service, servicePages.find((s) => s.slug === "digital-growth-bundles").name);
  assert.equal(resolveInterestId("social-premium").service, "Social Media Management");
  assert.equal(resolveInterestId("website-maintenance").kind, "service");
  assert.equal(resolveInterestId("plan-starter").label, "Starter Business Website");
  assert.equal(resolveInterestId("free-website-demo").label, "Free website demo");
  assert.equal(resolveInterestId("help-me-choose").kind, "offer");
  assert.equal(resolveInterestId("<script>"), null);
  assert.equal(resolveInterestId("not-a-real-package"), null);
});

test("every package, price card and service link resolves on the Contact page", () => {
  const ids = [
    ...growthPackages.map((pkg) => pkg.key),
    ...["google-ads-management", "social-media-management"].flatMap((slug) => marketingPriceCards(slug).map((card) => card.key)),
    ...servicePages.map((service) => service.slug),
  ];
  for (const id of ids) {
    const interest = interestFromSearchParams(params(contactHrefFor(id).split("?")[1]));
    assert.ok(interest?.label, `${id} has a label`);
    assert.equal(interest.id, id);
  }
  for (const pkg of growthPackages) {
    assert.equal(interestFromSearchParams(params(packageContactHref(pkg).split("?")[1])).label, pkg.name);
  }
});

test("older contact links still show what the visitor asked about", () => {
  assert.equal(interestFromSearchParams(params("service=Google%20Ads%20Management&tier=google-ads-growth")).label, "Google Ads Growth");
  assert.equal(interestFromSearchParams(params("service=digital-growth-bundles&package=digital-launch")).label, "Digital Launch");
  assert.equal(interestFromSearchParams(params("service=Website%20Maintenance%20%26%20Support")).id, "website-maintenance");
  assert.equal(interestFromSearchParams(params("service=Website%20design&location=Brampton")).id, "website-design");
  // Free text from the URL is never shown.
  assert.equal(interestFromSearchParams(params("service=Anything%20you%20type")), null);
  assert.equal(interestFromSearchParams(params("")), null);
});

test("admin helpers read QuickContact leads and older leads alike", () => {
  const quick = {
    phone: "416 555 0123",
    preferredContact: "text",
    interestLabel: "Google Ads Starter",
    source: "free_website_demo_page",
    landingPage: "/services/google-ads-management?utm_source=google&utm_medium=cpc&utm_campaign=dec",
    referrer: "https://www.google.com/",
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "dec",
    gclid: "abc",
  };
  assert.deepEqual(leadContact(quick), { email: "", phone: "416 555 0123", preferred: "text", preferredLabel: "Text message" });
  assert.equal(leadDisplayName(quick), "416 555 0123");
  assert.equal(leadInterestLabel(quick), "Google Ads Starter");
  assert.equal(deriveLeadType(quick), "free-demo");
  const fields = leadAttributionFields(quick);
  assert.equal(fields.campaignSummary, "google / cpc / dec");
  assert.equal(fields.paidClick, true);
  assert.equal(fields.referrer, "https://www.google.com/");

  const camel = { email: "a@example.org", preferredContactMethod: "SMS", package: "business-growth", attribution: { landingPage: "/", utmSource: "news" } };
  assert.equal(leadContact(camel).preferred, "text");
  assert.equal(leadInterestLabel(camel), "business-growth");
  assert.equal(leadAttributionFields(camel).landingPage, "/");
  assert.equal(leadAttributionFields(camel).campaign.source, "news");

  const old = { name: "Old Lead", email: "old@example.org", source: "contact-page", message: "Hello" };
  assert.deepEqual(leadContact(old), { email: "old@example.org", phone: "", preferred: "", preferredLabel: "" });
  assert.equal(leadDisplayName(old), "Old Lead");
  assert.equal(leadInterestLabel(old), "");
  assert.deepEqual(leadAttributionFields(old).campaign, { source: "", medium: "", campaign: "", term: "", content: "" });
  assert.equal(leadAttributionFields(old).paidClick, false);
  assert.equal(leadDisplayName({}), "Unnamed inquiry");
  assert.equal(leadContact(null).email, "");
});

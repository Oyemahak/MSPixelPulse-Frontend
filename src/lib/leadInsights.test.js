import test from "node:test";
import assert from "node:assert/strict";

import { formatLeadAttribution } from "./analytics.js";
import {
  LEAD_STATUSES,
  LEAD_TYPES,
  SERVICE_AREAS,
  SOURCE_GROUPS,
  alsoInterestedAreas,
  attributionChips,
  buildLeadInsights,
  deriveLeadType,
  isOpenLead,
  isTestLead,
  leadStatusMeta,
  leadTypeLabel,
  parseLeadAttribution,
  percentage,
  serviceAreaOf,
  sourceGroupOf,
} from "./leadInsights.js";
import { servicePages } from "../data/servicePages.js";

// Every lead below is synthetic. No real customer, business or inquiry text.

function block({ source = "google", referrer = "google.com", landing = "/", campaign = "none" } = {}) {
  return [
    "Lead attribution (first page of this visit):",
    `Traffic source: ${source}`,
    `Referring domain: ${referrer}`,
    `Landing page: ${landing}`,
    `Campaign: ${campaign}`,
  ].join("\n");
}

function lead(overrides = {}, attribution) {
  const body = "Inquiry type: Website Project Inquiry\nBusiness description: A synthetic example business.";
  return {
    _id: `lead-${Math.random().toString(36).slice(2)}`,
    name: "Example Person",
    email: "person@example.com",
    source: "contact-page",
    inquiryType: "Website Project Inquiry",
    service: "",
    status: "new",
    createdAt: "2026-12-10T15:00:00.000Z",
    message: attribution === undefined ? body : `${body}\n\n${block(attribution)}`,
    ...overrides,
  };
}

/* ----------------------------- statuses ----------------------------- */

test("pipeline statuses cover the free-demo pipeline and keep every legacy stored value", () => {
  const values = LEAD_STATUSES.map((status) => status.value);
  assert.deepEqual(values, [
    "new", "under-review", "contacted", "qualified", "demo-in-progress", "demo-ready", "preview-shared",
    "consultation-requested", "proposal-sent", "converted", "completed", "spam", "archived",
  ]);
  assert.equal(new Set(values).size, values.length);
  assert.equal(leadStatusMeta("new").label, "New request");
  assert.equal(leadStatusMeta("completed").label, "Closed");
  assert.equal(leadStatusMeta("contacted").label, "Contacted");
  assert.equal(leadStatusMeta({ status: "proposal-sent" }).label, "Proposal sent");
});

test("a missing status reads as new and an unknown stored status is shown as stored", () => {
  assert.equal(leadStatusMeta({}).value, "new");
  assert.equal(leadStatusMeta(undefined).label, "New request");
  assert.deepEqual(leadStatusMeta("legacy-value"), { value: "legacy-value", label: "legacy-value", tone: "unknown", group: "Other" });
});

test("open leads exclude converted, closed, spam and archived", () => {
  assert.equal(isOpenLead({ status: "new" }), true);
  assert.equal(isOpenLead({ status: "preview-shared" }), true);
  assert.equal(isOpenLead({}), true);
  for (const status of ["converted", "completed", "spam", "archived"]) assert.equal(isOpenLead({ status }), false, status);
});

/* ----------------------------- lead types ----------------------------- */

test("lead type is derived from the stored source", () => {
  assert.equal(deriveLeadType({ source: "contact-page" }), "inquiry");
  assert.equal(deriveLeadType({ source: "public-contact" }), "inquiry");
  assert.equal(deriveLeadType({ source: "pricing-plan-builder" }), "quote");
  assert.equal(deriveLeadType({ source: "free-demo-request" }), "free-demo");
  assert.equal(deriveLeadType({ source: "free-website-demo" }), "free-demo");
  assert.equal(deriveLeadType({ source: "website-audit" }), "website-audit");
  assert.equal(deriveLeadType({ source: " Free-Demo-Request " }), "free-demo");
});

test("lead type falls back to the inquiry wording for unknown sources", () => {
  assert.equal(deriveLeadType({ source: "blog-cta", inquiryType: "Free Demo Request" }), "free-demo");
  assert.equal(deriveLeadType({ source: "", inquiryType: "Website Plan Builder Quote Request" }), "quote");
  assert.equal(deriveLeadType({ inquiryType: "Free Website Audit" }), "website-audit");
  assert.equal(deriveLeadType({ source: "contact-page", inquiryType: "Free Demo Request" }), "free-demo");
  assert.equal(deriveLeadType({ source: "something-new", inquiryType: "Website Project Inquiry" }), "inquiry");
  assert.equal(deriveLeadType({}), "inquiry");
  assert.equal(deriveLeadType(null), "inquiry");
});

test("a /free-website-demo submission is a free demo request with parsed attribution", () => {
  // Same shape as src/pages/FreeWebsiteDemo.jsx builds; every value is synthetic.
  const message = [
    "Inquiry type: Free Website Demo Request",
    "Business name: Example Bakery",
    "Industry: Restaurant or cafe",
    "Existing website: Not provided",
    "Preferred style: Modern",
    "Website objectives: More catering enquiries",
    "Additional information: Not provided",
    "Requested from: home-hero",
    "Consent to contact: Confirmed",
    "",
    ...formatLeadAttribution({
      trafficSource: "google",
      referringDomain: "google.com",
      landingPage: "/free-website-demo?ref=home-hero",
    }),
  ].join("\n");
  const leadRecord = {
    source: "free-website-demo",
    inquiryType: "Free Website Demo Request",
    service: "Free website demo",
    message,
  };

  assert.equal(deriveLeadType(leadRecord), "free-demo");
  assert.equal(deriveLeadType({ source: "", inquiryType: "Free Website Demo Request" }), "free-demo");
  const parsed = parseLeadAttribution(message);
  assert.ok(parsed.message.startsWith("Inquiry type: Free Website Demo Request\nBusiness name: Example Bakery"));
  assert.ok(parsed.message.endsWith("Consent to contact: Confirmed"));
  assert.equal(parsed.attribution.trafficSource, "google");
  assert.equal(parsed.attribution.landingPath, "/free-website-demo");
  assert.equal(sourceGroupOf(parsed.attribution), "organic");

  const report = buildLeadInsights([leadRecord], { now: new Date(2026, 11, 12) });
  assert.equal(report.byType.find((type) => type.key === "free-demo").count, 1);
  assert.deepEqual(report.topLandingPages, [{ label: "/free-website-demo", count: 1 }]);
  assert.deepEqual(report.topServices, [{ label: "Free website demo", count: 1 }]);
});

test("lead type labels match the four agreed names", () => {
  assert.deepEqual(LEAD_TYPES.map((type) => type.label), ["Inquiry", "Quote request", "Free demo request", "Website audit"]);
  assert.equal(leadTypeLabel({ source: "website-audit" }), "Website audit");
  assert.equal(leadTypeLabel("quote"), "Quote request");
  assert.equal(leadTypeLabel("not-a-type"), "Inquiry");
});

/* ----------------------------- attribution parsing ----------------------------- */

test("the attribution block written by the public forms is parsed and removed from the message", () => {
  const written = formatLeadAttribution({
    trafficSource: "campaign",
    referringDomain: "linkedin.com",
    landingPage: "/services/website-seo?utm_source=linkedin&utm_medium=social&utm_campaign=dec",
    utmSource: "linkedin",
    utmMedium: "social",
    utmCampaign: "dec",
    paidClick: false,
  }).join("\n");
  const parsed = parseLeadAttribution(`Business description: Synthetic.\nConsent to contact: Confirmed\n\n${written}`);

  assert.equal(parsed.message, "Business description: Synthetic.\nConsent to contact: Confirmed");
  assert.equal(parsed.raw, written);
  assert.deepEqual(parsed.attribution, {
    trafficSource: "campaign",
    paidClick: false,
    referringDomain: "linkedin.com",
    landingPage: "/services/website-seo?utm_source=linkedin&utm_medium=social&utm_campaign=dec",
    landingPath: "/services/website-seo",
    campaign: { raw: "linkedin / social / dec", source: "linkedin", medium: "social", name: "dec" },
  });
});

test("paid clicks, direct visits and missing campaigns are read correctly", () => {
  const paid = parseLeadAttribution(`Hello\n\n${block({ source: "google (paid click)", landing: "/pricing?gclid=abc" })}`).attribution;
  assert.equal(paid.trafficSource, "google");
  assert.equal(paid.paidClick, true);
  assert.equal(paid.landingPath, "/pricing");

  const direct = parseLeadAttribution(`Hello\n\n${block({ source: "direct", referrer: "direct", landing: "/contact" })}`).attribution;
  assert.equal(direct.referringDomain, "");
  assert.deepEqual(direct.campaign, { raw: "", source: "", medium: "", name: "" });

  const unknownLanding = parseLeadAttribution(`Hello\n\n${block({ landing: "unknown" })}`).attribution;
  assert.equal(unknownLanding.landingPage, "");
  assert.equal(unknownLanding.landingPath, "");
});

test("windows line endings and trailing whitespace do not break parsing", () => {
  const message = `Hello there\r\n\r\n${block({ source: "bing", referrer: "bing.com" }).replace(/\n/g, "\r\n")}\r\n  `;
  const parsed = parseLeadAttribution(message);
  assert.equal(parsed.message, "Hello there");
  assert.equal(parsed.attribution.trafficSource, "bing");
});

test("leads stored before attribution existed have no attribution and keep their message", () => {
  assert.deepEqual(parseLeadAttribution("A plain older message."), { message: "A plain older message.", attribution: null, raw: "" });
  assert.deepEqual(parseLeadAttribution(""), { message: "", attribution: null, raw: "" });
  assert.deepEqual(parseLeadAttribution(undefined), { message: "", attribution: null, raw: "" });
  assert.deepEqual(parseLeadAttribution(null), { message: "", attribution: null, raw: "" });
});

test("text that only resembles the block is never treated as attribution", () => {
  // Heading quoted mid-line by a visitor.
  const quoted = "They said: Lead attribution (first page of this visit): nothing";
  assert.equal(parseLeadAttribution(quoted).attribution, null);
  assert.equal(parseLeadAttribution(quoted).message, quoted);

  // Heading with no traffic source line.
  const empty = "Hello\n\nLead attribution (first page of this visit):";
  assert.equal(parseLeadAttribution(empty).attribution, null);
  assert.equal(parseLeadAttribution(empty).message, empty);

  // A block followed by more visitor text is not the trailing block the forms write.
  const notTrailing = `${block()}\nActually one more thing from the visitor.`;
  assert.equal(parseLeadAttribution(notTrailing).attribution, null);
  assert.equal(parseLeadAttribution(notTrailing).message, notTrailing);
});

test("a visitor message that mentions the heading still yields the real trailing block", () => {
  const message = `I saw "Lead attribution (first page of this visit):" in an email.\n\n${block({ source: "perplexity", referrer: "perplexity.ai" })}`;
  const parsed = parseLeadAttribution(message);
  assert.equal(parsed.attribution.trafficSource, "perplexity");
  assert.equal(parsed.message, 'I saw "Lead attribution (first page of this visit):" in an email.');
});

test("a non-string message never throws", () => {
  assert.equal(parseLeadAttribution({ unexpected: true }).attribution, null);
  assert.equal(parseLeadAttribution(42).message, "42");
  assert.equal(parseLeadAttribution(true).message, "true");
});

/* ----------------------------- source groups ----------------------------- */

function groupFor(attribution) {
  return sourceGroupOf(parseLeadAttribution(`Hi\n\n${block(attribution)}`).attribution);
}

test("traffic sources map to the agreed report groups", () => {
  assert.equal(groupFor({ source: "google" }), "organic");
  assert.equal(groupFor({ source: "bing", referrer: "bing.com" }), "organic");
  for (const source of ["chatgpt", "perplexity", "gemini", "copilot"]) assert.equal(groupFor({ source }), "ai", source);
  assert.equal(groupFor({ source: "direct", referrer: "direct" }), "direct");
  assert.equal(groupFor({ source: "internal", referrer: "mspixelpulse.com" }), "internal");
  assert.equal(groupFor({ source: "other_referral", referrer: "example-directory.com" }), "referral");
  assert.equal(groupFor({ source: "unknown" }), "unknown");
  assert.equal(sourceGroupOf(null), "unknown");
});

test("social is a social campaign medium, a social campaign source, or a known social referrer", () => {
  assert.equal(groupFor({ source: "campaign", campaign: "linkedin / social / dec" }), "social");
  assert.equal(groupFor({ source: "campaign", campaign: "newsletter-partner / social / launch" }), "social");
  assert.equal(groupFor({ source: "campaign", campaign: "instagram" }), "social");
  assert.equal(groupFor({ source: "other_referral", referrer: "linkedin.com" }), "social");
  assert.equal(groupFor({ source: "other_referral", referrer: "l.instagram.com" }), "social");
  assert.equal(groupFor({ source: "other_referral", referrer: "m.facebook.com" }), "social");
  assert.equal(groupFor({ source: "other_referral", referrer: "t.co" }), "social");
  // A domain that merely contains a social name is a normal referral.
  assert.equal(groupFor({ source: "other_referral", referrer: "notlinkedin.com" }), "referral");
  assert.equal(groupFor({ source: "other_referral", referrer: "mylinkedinclone.io" }), "referral");
});

test("email and other tagged links are campaign; paid always wins", () => {
  assert.equal(groupFor({ source: "campaign", campaign: "newsletter / email / december" }), "campaign");
  assert.equal(groupFor({ source: "campaign", campaign: "partner-site" }), "campaign");
  assert.equal(groupFor({ source: "google (paid click)" }), "paid");
  assert.equal(groupFor({ source: "bing (paid click)", referrer: "bing.com" }), "paid");
  assert.equal(groupFor({ source: "google", campaign: "google / cpc / brand" }), "paid");
  assert.equal(groupFor({ source: "campaign", campaign: "linkedin / paid-social / dec" }), "paid");
  assert.equal(groupFor({ source: "campaign", campaign: "facebook / paid_social / dec" }), "paid");
});

test("every report group has a label and a plain-language description", () => {
  assert.deepEqual(
    SOURCE_GROUPS.map((group) => group.key),
    ["organic", "ai", "direct", "social", "referral", "campaign", "paid", "internal", "unknown"],
  );
  for (const group of SOURCE_GROUPS) assert.ok(group.label && group.detail, group.key);
});

test("attribution chips summarise source, landing page and campaign", () => {
  const chips = attributionChips(parseLeadAttribution(`Hi\n\n${block({
    source: "campaign", referrer: "linkedin.com", landing: "/pricing?utm_source=linkedin", campaign: "linkedin / social / dec",
  })}`).attribution);
  assert.deepEqual(chips.map((chip) => `${chip.kind}=${chip.text}`), [
    "source=Social · linkedin",
    "landing=/pricing",
    "campaign=linkedin / social / dec",
  ]);

  const organic = attributionChips(parseLeadAttribution(`Hi\n\n${block({ source: "google", landing: "/" })}`).attribution);
  assert.deepEqual(organic.map((chip) => `${chip.kind}=${chip.text}`), ["source=Organic search · Google", "landing=/"]);

  const direct = attributionChips(parseLeadAttribution(`Hi\n\n${block({ source: "direct", referrer: "direct", landing: "/contact" })}`).attribution);
  assert.equal(direct[0].text, "Direct");

  const referral = attributionChips(parseLeadAttribution(`Hi\n\n${block({ source: "other_referral", referrer: "example-directory.com", landing: "unknown" })}`).attribution);
  assert.deepEqual(referral.map((chip) => chip.text), ["Referral · example-directory.com"]);

  assert.deepEqual(attributionChips(null), []);
});

/* ----------------------------- growth report ----------------------------- */

const NOW = new Date(2026, 11, 12, 12, 0, 0); // 12 Dec 2026, local time

function localIso(year, monthIndex, day) {
  return new Date(year, monthIndex, day, 12, 0, 0).toISOString();
}

test("percentage is a whole number and null when there is nothing to divide by", () => {
  assert.equal(percentage(1, 3), 33);
  assert.equal(percentage(2, 3), 67);
  assert.equal(percentage(0, 5), 0);
  assert.equal(percentage(5, 5), 100);
  assert.equal(percentage(0, 0), null);
  assert.equal(percentage(3, undefined), null);
});

test("test leads are recognised by their name prefix only", () => {
  assert.equal(isTestLead({ name: "TEST LEAD - contact form" }), true);
  assert.equal(isTestLead({ name: "  test lead 2" }), true);
  assert.equal(isTestLead({ name: "Example Person" }), false);
  assert.equal(isTestLead({ name: "Latest Leader" }), false);
  assert.equal(isTestLead({ name: "Contest Lead Example" }), false);
  assert.equal(isTestLead({}), false);
});

test("an empty lead list produces zero totals and no invented rates", () => {
  for (const input of [[], undefined, null]) {
    const report = buildLeadInsights(input, { now: NOW });
    assert.equal(report.total, 0);
    assert.equal(report.excludedTestLeads, 0);
    assert.equal(report.unknownAttribution, 0);
    assert.deepEqual(report.topLandingPages, []);
    assert.deepEqual(report.topServices, []);
    assert.equal(report.monthly.length, 12);
    assert.ok(report.monthly.every((month) => month.count === 0));
    assert.ok(report.byType.every((type) => type.count === 0 && type.share === null));
    assert.ok(report.bySourceGroup.every((group) => group.count === 0 && group.share === null));
    assert.equal(report.funnel.sampleSize, 0);
    assert.deepEqual(report.funnel.stages.map((stage) => stage.count), [0, 0, 0, 0]);
    assert.deepEqual(report.funnel.stages.map((stage) => stage.rateOfAll), [null, null, null, null]);
    assert.deepEqual(report.funnel.stages.map((stage) => stage.rateOfPrevious), [null, null, null, null]);
  }
});

test("test leads are excluded from every total and the excluded count is reported", () => {
  const leads = [
    lead({}, { source: "google" }),
    lead({ name: "TEST LEAD production check", status: "converted", service: "Website SEO", source: "free-demo-request" }, { source: "chatgpt", landing: "/pricing" }),
    lead({ name: "test lead lower case" }),
  ];
  const report = buildLeadInsights(leads, { now: NOW });
  assert.equal(report.received, 3);
  assert.equal(report.total, 1);
  assert.equal(report.excludedTestLeads, 2);
  assert.equal(report.byType.find((type) => type.key === "free-demo").count, 0);
  assert.equal(report.bySourceGroup.find((group) => group.key === "ai").count, 0);
  assert.deepEqual(report.topServices, []);
  assert.equal(report.funnel.stages.at(-1).count, 0);
  assert.equal(report.monthly.at(-1).count, 1);
});

test("totals by lead type and by source group add up to the counted total", () => {
  const leads = [
    lead({ source: "contact-page" }, { source: "google" }),
    lead({ source: "contact-page" }, { source: "bing", referrer: "bing.com" }),
    lead({ source: "pricing-plan-builder" }, { source: "chatgpt" }),
    lead({ source: "free-demo-request" }, { source: "direct", referrer: "direct" }),
    lead({ source: "free-website-demo" }, { source: "campaign", campaign: "linkedin / social / dec" }),
    lead({ source: "website-audit" }, { source: "other_referral", referrer: "example-directory.com" }),
    lead({ source: "contact-page" }, { source: "campaign", campaign: "newsletter / email / december" }),
    lead({ source: "contact-page" }, { source: "google (paid click)" }),
    lead({ source: "contact-page" }, { source: "internal", referrer: "mspixelpulse.com" }),
    lead({ source: "contact-page" }), // stored before attribution existed
    lead({ source: "contact-page" }),
  ];
  const report = buildLeadInsights(leads, { now: NOW });

  assert.equal(report.total, 11);
  assert.deepEqual(Object.fromEntries(report.byType.map((type) => [type.key, type.count])), {
    inquiry: 7, quote: 1, "free-demo": 2, "website-audit": 1,
  });
  assert.equal(report.byType.reduce((sum, type) => sum + type.count, 0), report.total);

  assert.deepEqual(Object.fromEntries(report.bySourceGroup.map((group) => [group.key, group.count])), {
    organic: 2, ai: 1, direct: 1, social: 1, referral: 1, campaign: 1, paid: 1, internal: 1, unknown: 2,
  });
  assert.equal(report.bySourceGroup.reduce((sum, group) => sum + group.count, 0), report.total);
  assert.equal(report.unknownAttribution, 2);
  assert.equal(report.attributedCount, 9);
  assert.equal(report.bySourceGroup.find((group) => group.key === "organic").share, 18);
});

test("top landing pages count the path only and rank by count then name", () => {
  const leads = [
    lead({}, { landing: "/pricing?utm_source=a" }),
    lead({}, { landing: "/pricing" }),
    lead({}, { landing: "/pricing#plans" }),
    lead({}, { landing: "/services/website-seo" }),
    lead({}, { landing: "/" }),
    lead({}, { landing: "/" }),
    lead({}, { landing: "unknown" }),
    lead({}),
  ];
  const report = buildLeadInsights(leads, { now: NOW });
  assert.deepEqual(report.topLandingPages, [
    { label: "/pricing", count: 3 },
    { label: "/", count: 2 },
    { label: "/services/website-seo", count: 1 },
  ]);
  assert.equal(report.landingPageSample, 6);
});

test("top lists respect the limit", () => {
  const leads = Array.from({ length: 12 }, (_, index) => lead({ service: `Service ${index}` }, { landing: `/page-${index}` }));
  const report = buildLeadInsights(leads, { now: NOW, topLimit: 5 });
  assert.equal(report.topLandingPages.length, 5);
  assert.equal(report.topServices.length, 5);
});

test("most requested services ignore blank values and report how many had none", () => {
  const leads = [
    lead({ service: "Website Design" }),
    lead({ service: " Website Design " }),
    lead({ service: "Website SEO" }),
    lead({ service: "" }),
    lead({ service: undefined }),
  ];
  const report = buildLeadInsights(leads, { now: NOW });
  assert.deepEqual(report.topServices, [{ label: "Website Design", count: 2 }, { label: "Website SEO", count: 1 }]);
  assert.equal(report.serviceSample, 3);
  assert.equal(report.serviceNotSpecified, 2);
});

test("the funnel counts leads whose current status proves they reached a stage", () => {
  const statuses = [
    "new", "new", "under-review", "contacted",                      // inquiry only
    "qualified", "demo-in-progress", "demo-ready", "preview-shared", "consultation-requested", // qualified or further
    "proposal-sent", "proposal-sent",                               // proposal or further
    "converted",                                                    // converted
    "completed", "archived",                                        // closed: stage not recorded
    "spam",                                                         // excluded from the base
  ];
  const report = buildLeadInsights(statuses.map((status) => lead({ status })), { now: NOW });
  const { funnel } = report;

  assert.equal(funnel.sampleSize, 14);
  assert.equal(funnel.excludedSpam, 1);
  assert.equal(funnel.stageUnknown, 2);
  assert.equal(funnel.smallSample, true);
  assert.deepEqual(funnel.stages.map((stage) => [stage.key, stage.count]), [
    ["new", 14], ["qualified", 8], ["proposal", 3], ["converted", 1],
  ]);
  assert.deepEqual(funnel.stages.map((stage) => stage.rateOfAll), [null, 57, 21, 7]);
  assert.deepEqual(funnel.stages.map((stage) => stage.rateOfPrevious), [null, 57, 38, 33]);
  assert.deepEqual(funnel.stages.map((stage) => stage.previousCount), [null, 14, 8, 3]);
});

test("funnel rates are null rather than zero when an earlier stage is empty", () => {
  const report = buildLeadInsights([lead({ status: "new" }), lead({ status: "contacted" })], { now: NOW });
  assert.deepEqual(report.funnel.stages.map((stage) => stage.count), [2, 0, 0, 0]);
  assert.deepEqual(report.funnel.stages.map((stage) => stage.rateOfAll), [null, 0, 0, 0]);
  assert.deepEqual(report.funnel.stages.map((stage) => stage.rateOfPrevious), [null, 0, null, null]);
});

test("a missing or unknown status counts as an inquiry and is listed as stored", () => {
  const report = buildLeadInsights([lead({ status: undefined }), lead({ status: "legacy-value" })], { now: NOW });
  assert.equal(report.funnel.stages[0].count, 2);
  assert.equal(report.funnel.stages[1].count, 0);
  assert.equal(report.statusCounts.find((status) => status.value === "new").count, 1);
  assert.equal(report.statusCounts.find((status) => status.value === "legacy-value").count, 1);
  assert.equal(report.statusCounts.reduce((sum, status) => sum + status.count, 0), 2);
});

test("the small-sample flag clears at thirty funnel leads", () => {
  const thirty = Array.from({ length: 30 }, () => lead({ status: "new" }));
  assert.equal(buildLeadInsights(thirty, { now: NOW }).funnel.smallSample, false);
  assert.equal(buildLeadInsights(thirty.slice(1), { now: NOW }).funnel.smallSample, true);
});

test("the monthly trend covers the last twelve calendar months, oldest first", () => {
  const leads = [
    lead({ createdAt: localIso(2026, 11, 5) }),
    lead({ createdAt: localIso(2026, 11, 11) }),
    lead({ createdAt: localIso(2026, 10, 20) }),
    lead({ createdAt: localIso(2026, 0, 15) }),   // January 2026: first month of the window
    lead({ createdAt: localIso(2025, 11, 15) }),  // December 2025: just outside the window
    lead({ createdAt: localIso(2024, 5, 15) }),   // far older
    lead({ createdAt: undefined }),               // no date at all
    lead({ createdAt: "not-a-date" }),
  ];
  const report = buildLeadInsights(leads, { now: NOW });

  assert.equal(report.monthly.length, 12);
  assert.equal(report.monthly[0].key, "2026-01");
  assert.equal(report.monthly.at(-1).key, "2026-12");
  assert.deepEqual(report.monthly.map((month) => month.count), [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2]);
  assert.equal(report.monthlyWindowTotal, 4);
  assert.equal(report.olderThanWindow, 2);
  assert.equal(report.undated, 2);
  assert.equal(report.monthlyWindowTotal + report.olderThanWindow + report.undated, report.total);
});

test("the monthly window crosses a year boundary correctly", () => {
  const report = buildLeadInsights([lead({ createdAt: localIso(2026, 1, 10) })], { now: new Date(2027, 0, 20, 12) });
  assert.equal(report.monthly[0].key, "2026-02");
  assert.equal(report.monthly.at(-1).key, "2027-01");
  assert.equal(report.monthly[0].count, 1);
  assert.deepEqual(report.monthly.map((month) => month.month), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0]);
});

test("submittedAt is used when createdAt is missing, and Date values are accepted", () => {
  const report = buildLeadInsights([
    lead({ createdAt: undefined, submittedAt: localIso(2026, 11, 1) }),
    lead({ createdAt: new Date(2026, 11, 2, 12) }),
  ], { now: NOW });
  assert.equal(report.monthly.at(-1).count, 2);
  assert.equal(report.undated, 0);
});

test("the report never changes the lead records it is given", () => {
  const leads = [lead({ status: "qualified", service: "Website SEO" }, { source: "google" })];
  const snapshot = structuredClone(leads);
  buildLeadInsights(leads, { now: NOW });
  assert.deepEqual(leads, snapshot);
});

/* ----------------------------- follow-up ----------------------------- */

test("follow-up day reads date-only and ISO values and ignores anything else", async () => {
  const { followUpDay, isFollowUpDue, leadNotes, localDay } = await import("./leadInsights.js");
  assert.equal(followUpDay({ nextFollowUpAt: "2026-12-20" }), "2026-12-20");
  assert.equal(followUpDay({ nextFollowUpAt: "2026-12-20T00:00:00.000Z" }), "2026-12-20");
  assert.equal(followUpDay({ nextFollowUpAt: "" }), "");
  assert.equal(followUpDay({ nextFollowUpAt: "soon" }), "");
  assert.equal(followUpDay({}), "");
  assert.equal(followUpDay(null), "");

  assert.equal(localDay(new Date(2026, 0, 5, 23, 59)), "2026-01-05");

  const today = new Date(2026, 11, 12, 9, 0);
  assert.equal(isFollowUpDue({ status: "qualified", nextFollowUpAt: "2026-12-12" }, today), true);
  assert.equal(isFollowUpDue({ status: "qualified", nextFollowUpAt: "2026-12-01" }, today), true);
  assert.equal(isFollowUpDue({ status: "qualified", nextFollowUpAt: "2026-12-13" }, today), false);
  assert.equal(isFollowUpDue({ status: "qualified" }, today), false);
  // Closed leads are never "due".
  for (const status of ["converted", "completed", "spam", "archived"]) {
    assert.equal(isFollowUpDue({ status, nextFollowUpAt: "2026-12-01" }, today), false, status);
  }

  assert.equal(leadNotes({ notes: "Call back in January." }), "Call back in January.");
  assert.equal(leadNotes({}), "");
  assert.equal(leadNotes({ notes: { parsed: "json" } }), '{"parsed":"json"}');
  assert.equal(leadNotes({ notes: true }), "true");
});

/* ----------------------------- service areas ----------------------------- */

test("every service on the contact form lands in a named service area, never Other", () => {
  const contactOptions = [
    ...servicePages.map((service) => service.name),
    "One-page website", "Business website", "E-commerce website", "Custom web application", "Ongoing website support",
    "New website", "Website redesign", "WordPress website", "Moodle LMS & education portal",
    "Website maintenance & small updates", "Custom development",
  ];
  for (const service of contactOptions) {
    assert.notEqual(serviceAreaOf(lead({ service })), "other", `${service} is not grouped`);
  }
});

test("marketing services are reported in their own areas", () => {
  assert.equal(serviceAreaOf(lead({ service: "Google Ads Management", inquiryType: "Digital Marketing Inquiry" })), "google-ads");
  assert.equal(serviceAreaOf(lead({ service: "Social Media Management" })), "social");
  assert.equal(serviceAreaOf(lead({ service: "Video Production" })), "video");
  assert.equal(serviceAreaOf(lead({ service: "Website & Digital Marketing Bundles" })), "bundles");
  assert.equal(serviceAreaOf(lead({ service: "Website SEO & Search Readiness" })), "seo");
  assert.equal(serviceAreaOf(lead({ service: "Website Redesign" })), "websites");
  assert.equal(serviceAreaOf(lead({ service: "Website Design" })), "design");
  assert.equal(serviceAreaOf(lead({ service: "Client Portal Development" })), "custom");
  assert.equal(serviceAreaOf(lead({ service: "Moodle LMS Development" })), "edtech");
  assert.equal(serviceAreaOf(lead({ service: "Website Accessibility" })), "maintenance");
  assert.equal(serviceAreaOf(lead({ service: "" })), "other");
  assert.equal(serviceAreaOf(lead({ service: "Something unusual" })), "other");
});

test("free demo and audit leads are grouped by their form, whatever the service text says", () => {
  assert.equal(serviceAreaOf(lead({ source: "free-website-demo", service: "Free website demo" })), "free-demo");
  assert.equal(serviceAreaOf(lead({ source: "website-audit", service: "Website audit" })), "free-audit");
});

test("marketing interests ticked on the free-demo form are read from the message", () => {
  const demo = lead({
    source: "free-website-demo",
    service: "Free website demo",
    message: "Inquiry type: Free Website Demo Request\nAdditional information: Not provided\nAlso interested in: Google Ads management, Social media management\nConsent to contact: Confirmed",
  });
  assert.deepEqual(alsoInterestedAreas(demo), ["google-ads", "social"]);
  assert.deepEqual(alsoInterestedAreas(lead()), []);

  const report = buildLeadInsights([demo, lead({ service: "Google Ads Management" }), lead({ name: "TEST LEAD check", service: "Social Media Management" })]);
  const byKey = Object.fromEntries(report.byServiceArea.map((row) => [row.key, row.count]));
  assert.equal(report.byServiceArea.length, SERVICE_AREAS.length);
  assert.equal(byKey["google-ads"], 1);
  assert.equal(byKey.social, 0, "test leads are left out");
  assert.equal(byKey["free-demo"], 1);
  assert.deepEqual(report.marketingInterestOnDemos.map((row) => [row.key, row.count]), [["google-ads", 1], ["social", 1], ["video", 0], ["bundles", 0]]);
});

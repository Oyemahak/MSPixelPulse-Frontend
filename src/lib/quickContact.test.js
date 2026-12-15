import assert from "node:assert/strict";
import test from "node:test";

import {
  QuickContactError,
  attributionFields,
  buildQuickContactPayload,
  isValidPhone,
  leadEventParams,
  quickContactMessages,
  submitQuickContact,
  suggestedContactMethod,
  validateQuickContact,
} from "./quickContact.js";

const EMAIL = "sam.rivera@example.org";
const PHONE = "416 555 0123";

/* ── Validation ─────────────────────────────────────────────────────── */

test("an email address on its own is enough", () => {
  assert.deepEqual(validateQuickContact({ email: EMAIL, preferredContact: "email" }), {});
  assert.deepEqual(validateQuickContact({ email: `  ${EMAIL} ` }), {});
});

test("a phone number on its own is enough", () => {
  assert.deepEqual(validateQuickContact({ phone: PHONE, preferredContact: "phone" }), {});
  assert.deepEqual(validateQuickContact({ phone: "+1 (416) 555-0123", preferredContact: "text" }), {});
  assert.deepEqual(validateQuickContact({ phone: "416.555.0123", preferredContact: "phone" }), {});
});

test("both together are fine", () => {
  assert.deepEqual(validateQuickContact({ email: EMAIL, phone: PHONE, preferredContact: "text" }), {});
});

test("neither field gives one clear error for the group", () => {
  const errors = validateQuickContact({ email: "  ", phone: "", preferredContact: "email" });
  assert.deepEqual(Object.keys(errors), ["contact"]);
  assert.equal(errors.contact, quickContactMessages.contactRequired);
});

test("an invalid email address is reported on the email field", () => {
  for (const email of ["sam", "sam@", "sam@example", "sam @example.org", "@example.org"]) {
    const errors = validateQuickContact({ email, preferredContact: "email" });
    assert.equal(errors.email, quickContactMessages.emailInvalid, email);
    assert.equal(errors.contact, undefined, email);
  }
});

test("an invalid phone number is reported on the phone field", () => {
  // Same rule as the API: + only at the start, 7 to 15 digits, no letters.
  for (const phone of ["123", "call me maybe", "416-555-0123!!", "1234567890123456", "416+555+0123", "416-555-0123 ext. 12"]) {
    const errors = validateQuickContact({ phone, preferredContact: "phone" });
    assert.equal(errors.phone, quickContactMessages.phoneInvalid, phone);
  }
  assert.equal(isValidPhone("4165550123"), true);
  assert.equal(isValidPhone("+44 20 7946 0958"), true);
});

test("a valid email does not excuse an invalid phone when both are typed", () => {
  const errors = validateQuickContact({ email: EMAIL, phone: "12", preferredContact: "email" });
  assert.deepEqual(Object.keys(errors), ["phone"]);
});

test("the preferred method must match a detail the visitor gave", () => {
  assert.equal(
    validateQuickContact({ phone: PHONE, preferredContact: "email" }).preferredContact,
    quickContactMessages.needEmailForMethod,
  );
  assert.equal(
    validateQuickContact({ email: EMAIL, preferredContact: "phone" }).preferredContact,
    quickContactMessages.needPhoneForMethod,
  );
  assert.equal(
    validateQuickContact({ email: EMAIL, preferredContact: "text" }).preferredContact,
    quickContactMessages.needPhoneForMethod,
  );
});

test("the preferred method follows what was typed until the visitor picks one", () => {
  assert.equal(suggestedContactMethod({}), "email");
  assert.equal(suggestedContactMethod({ email: EMAIL }), "email");
  assert.equal(suggestedContactMethod({ phone: PHONE }), "phone");
  assert.equal(suggestedContactMethod({ email: EMAIL, phone: PHONE }), "email");
  assert.equal(suggestedContactMethod({ phone: PHONE }, "text"), "text");
  assert.equal(suggestedContactMethod({ phone: PHONE }, "fax"), "phone");
});

/* ── Payload and attribution ───────────────────────────────────────── */

const attribution = {
  trafficSource: "campaign",
  referringDomain: "linkedin.com",
  referrer: "https://www.linkedin.com/",
  landingPage: "/services/google-ads-management?utm_source=linkedin&utm_medium=social&utm_campaign=dec&gclid=abc123",
  utmSource: "linkedin",
  utmMedium: "social",
  utmCampaign: "dec",
  utmTerm: "ads",
  utmContent: "carousel",
  gclid: "abc123",
  paidClick: true,
};

test("attribution maps to the backend field names", () => {
  assert.deepEqual(attributionFields(attribution), {
    landingPage: attribution.landingPage,
    referrer: "https://www.linkedin.com/",
    utm_source: "linkedin",
    utm_medium: "social",
    utm_campaign: "dec",
    utm_term: "ads",
    utm_content: "carousel",
    gclid: "abc123",
  });
  // Attribution stored by an older release (no term, content, gclid or referrer).
  const old = attributionFields({ trafficSource: "google", referringDomain: "google.com", landingPage: "/" });
  assert.equal(old.referrer, "google.com");
  assert.equal(old.gclid, "");
  assert.equal(attributionFields(null).landingPage, "");
});

test("the payload sends only the contact details given, with context", () => {
  const payload = buildQuickContactPayload(
    { phone: ` ${PHONE} `, preferredContact: "text", name: " Sam ", message: "", _hp: "" },
    {
      inquiryType: "Package Inquiry",
      interest: "google-ads-starter",
      interestLabel: "Google Ads Starter",
      service: "Google Ads Management",
      package: "google-ads-starter",
      source: "contact-page",
      sourceUrl: "https://mspixelpulse.com/contact?interest=google-ads-starter",
    },
    attribution,
    ["Lead attribution (first page of this visit):", "Traffic source: campaign (paid click)"],
  );
  assert.equal("email" in payload, false);
  assert.equal(payload.phone, PHONE);
  assert.equal(payload.preferredContact, "text");
  assert.equal(payload.name, "Sam");
  assert.equal(payload.interest, "google-ads-starter");
  assert.equal(payload.interestLabel, "Google Ads Starter");
  assert.equal(payload.service, "Google Ads Management");
  assert.equal(payload.package, "google-ads-starter");
  assert.equal(payload.utm_campaign, "dec");
  assert.equal(payload.gclid, "abc123");
  assert.equal(payload._hp, "");
  assert.match(payload.message, /^No message added\./);
  assert.match(payload.message, /Preferred contact: Text message/);
  assert.match(payload.message, /Interested in: Google Ads Starter/);
  // The attribution block stays last so the admin view can still read it.
  assert.match(payload.message, /\nLead attribution \(first page of this visit\):\nTraffic source: campaign \(paid click\)$/);
});

test("the payload keeps the honeypot value so the server can reject bots", () => {
  const payload = buildQuickContactPayload({ email: EMAIL, _hp: "http://spam.example" });
  assert.equal(payload._hp, "http://spam.example");
  assert.equal(payload.preferredContact, "email");
});

/* ── Submission and generate_lead ──────────────────────────────────── */

function fakeResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

function harness(status, body) {
  const requests = [];
  const events = [];
  return {
    requests,
    events,
    options: {
      apiBase: "https://api.example.test/api",
      fetchImpl: async (url, init) => {
        requests.push({ url, init });
        if (status === "network") throw new TypeError("Failed to fetch");
        return fakeResponse(status, body);
      },
      track: (name, params) => events.push({ name, params }),
    },
  };
}

const values = { email: EMAIL, phone: PHONE, preferredContact: "phone", name: "Sam Rivera", message: "Call me about 416 555 0123", _hp: "" };
const context = { interest: "free-website-demo", interestLabel: "Free website demo", source: "free-website-demo" };
const analytics = { leadType: "free_demo", formSource: "free_website_demo_page" };

function assertNoPii(params) {
  const text = JSON.stringify(params);
  for (const secret of ["sam", "rivera", "example.org", "416", "555", "0123", "call me"]) {
    assert.equal(text.toLowerCase().includes(secret), false, `event parameters contain "${secret}"`);
  }
}

test("generate_lead fires once after a 201, without personal details", async () => {
  const h = harness(201, { ok: true, id: "abc" });
  const result = await submitQuickContact({ values, context, analytics, ...h.options });
  assert.deepEqual(result, { ok: true, duplicate: false });
  assert.equal(h.requests.length, 1);
  assert.equal(h.requests[0].url, "https://api.example.test/api/contact");
  assert.equal(JSON.parse(h.requests[0].init.body).preferredContact, "phone");
  assert.equal(h.events.length, 1);
  assert.equal(h.events[0].name, "generate_lead");
  assert.deepEqual(h.events[0].params, { lead_type: "free_demo", form_source: "free_website_demo_page", interest: "free-website-demo" });
  assertNoPii(h.events[0].params);
});

test("a duplicate submission is a success and still counts once", async () => {
  const h = harness(200, { ok: true, duplicate: true });
  const result = await submitQuickContact({ values, context, analytics, ...h.options });
  assert.deepEqual(result, { ok: true, duplicate: true });
  assert.equal(h.events.length, 1);
  assertNoPii(h.events[0].params);
});

test("validation errors stop the request and send no event", async () => {
  const h = harness(201, { ok: true });
  const result = await submitQuickContact({ values: { email: "", phone: "" }, context, analytics, ...h.options });
  assert.equal(result.ok, false);
  assert.ok(result.errors.contact);
  assert.equal(h.requests.length, 0);
  assert.equal(h.events.length, 0);
});

test("a 400 shows the server's message and sends no event", async () => {
  const h = harness(400, { error: "Please enter a valid email address or phone number." });
  await assert.rejects(
    submitQuickContact({ values, context, analytics, ...h.options }),
    (error) => error instanceof QuickContactError && error.kind === "validation" && /valid email/.test(error.message),
  );
  assert.equal(h.events.length, 0);
});

test("a 429 gives a friendly retry message and sends no event", async () => {
  const h = harness(429, { error: "Too many requests" });
  await assert.rejects(
    submitQuickContact({ values, context, analytics, ...h.options }),
    (error) => error.kind === "rate_limit" && error.message === quickContactMessages.rateLimited,
  );
  assert.equal(h.events.length, 0);
});

test("server and network failures send no event", async () => {
  for (const status of [500, "network"]) {
    const h = harness(status, { error: "stack trace that should not be shown" });
    await assert.rejects(
      submitQuickContact({ values, context, analytics, ...h.options }),
      (error) => ["server", "network"].includes(error.kind) && !/stack trace/.test(error.message),
    );
    assert.equal(h.events.length, 0);
  }
});

test("event parameters are cleaned and never carry free text", () => {
  assert.deepEqual(leadEventParams({ leadType: "free_demo", formSource: "contact page", interest: "google-ads-starter" }), {
    lead_type: "free_demo",
    form_source: "contact_page",
    interest: "google-ads-starter",
  });
  assert.deepEqual(leadEventParams({}), { lead_type: "quick_contact", form_source: "quick_contact" });
});

/* ── Server field errors and the older API ─────────────────────────── */

test("a 400 with a field names the input to highlight", async () => {
  const h = harness(400, { error: "Please check the phone number.", field: "phone" });
  await assert.rejects(
    submitQuickContact({ values, context, analytics, ...h.options }),
    (error) => error.kind === "validation" && error.field === "phone",
  );
  const unknown = harness(400, { error: "Bad", field: "password" });
  await assert.rejects(submitQuickContact({ values, context, analytics, ...unknown.options }), (error) => error.field === "");
});

const legacyError = { error: "Name, a valid email, and a message are required." };

test("the older API (name required) gets one retry with a placeholder name", async () => {
  const requests = [];
  const events = [];
  const answers = [fakeResponse(400, legacyError), fakeResponse(201, { ok: true })];
  const result = await submitQuickContact({
    values: { email: EMAIL, preferredContact: "email" },
    context,
    analytics,
    apiBase: "https://api.example.test/api",
    fetchImpl: async (url, init) => { requests.push(JSON.parse(init.body)); return answers.shift(); },
    track: (name, params) => events.push({ name, params }),
  });
  assert.deepEqual(result, { ok: true, duplicate: false });
  assert.equal(requests.length, 2);
  assert.equal(requests[0].name, "");
  assert.equal(requests[1].name, "Name not provided");
  assert.ok(requests[1].message.length > 0, "the older API also needs a message");
  assert.equal(events.length, 1);
});

test("the older API cannot take a phone number alone: ask for an email, no event", async () => {
  const h = harness(400, legacyError);
  await assert.rejects(
    submitQuickContact({ values: { phone: PHONE, preferredContact: "phone" }, context, analytics, ...h.options }),
    (error) => error.kind === "validation" && error.field === "email" && error.message === quickContactMessages.emailNeededForNow,
  );
  assert.equal(h.requests.length, 1);
  assert.equal(h.events.length, 0);
});

test("a named visitor is never retried", async () => {
  const h = harness(400, legacyError);
  await assert.rejects(submitQuickContact({ values, context, analytics, ...h.options }), (error) => error.kind === "validation");
  assert.equal(h.requests.length, 1);
});

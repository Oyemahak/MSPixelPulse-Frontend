// Logic behind the QuickContact form (src/components/contact/QuickContact.jsx):
// validation, the request payload, the POST to /api/contact and the
// generate_lead event. Kept free of React and of the browser so it can be
// unit-tested with node --test.
//
// Backend contract (POST /api/contact): `email` and/or `phone` (at least one),
// `preferredContact` = email | phone | text, optional name and message, plus
// optional context and attribution fields. 2xx (including `duplicate: true`)
// is a success, 400 `{ error }` is a validation problem, 429 is a rate limit.

export const CONTACT_METHODS = Object.freeze([
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "text", label: "Text message" },
]);

const METHOD_VALUES = new Set(CONTACT_METHODS.map((method) => method.value));

export const QUICK_CONTACT_LIMITS = Object.freeze({
  email: 254,
  phone: 40,
  name: 120,
  message: 4000,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
// The backend's rule: digits, spaces and ( ) - . with + allowed only at the
// start, and 7 to 15 digits.
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export const quickContactMessages = Object.freeze({
  successHeading: "Thanks for reaching out!",
  successText: "We've received your contact details and look forward to learning about your business.",
  contactRequired: "Please enter your email address or phone number so we can reach you.",
  emailInvalid: "Please check the email address. It should look like name@example.com.",
  phoneInvalid: "Please check the phone number. Use digits, with an area code, for example 416 555 0123.",
  needEmailForMethod: "You chose email. Please add your email address, or choose a different way to reach you.",
  needPhoneForMethod: "You chose a phone call or text. Please add your phone number, or choose email.",
  emailNeededForNow: "Please add your email address as well. Our form cannot take a phone number on its own just now, or you can call or message us directly.",
  rateLimited: "You have sent a few messages in a short time. Please wait a minute and try again.",
  network: "We could not reach our server, so your message was not sent. Please check your connection and try again.",
  generic: "Something went wrong and your message was not sent. Please try again in a moment.",
});

export function normalizeEmail(value) {
  return String(value || "").trim().slice(0, QUICK_CONTACT_LIMITS.email);
}

export function normalizePhone(value) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, QUICK_CONTACT_LIMITS.phone);
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  return email.length <= QUICK_CONTACT_LIMITS.email && EMAIL_PATTERN.test(email);
}

export function phoneDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

export function isValidPhone(value) {
  const phone = normalizePhone(value);
  if (!phone || !PHONE_PATTERN.test(phone)) return false;
  const digits = phoneDigits(phone);
  return digits.length >= 7 && digits.length <= 15;
}

/**
 * The method to preselect from what the visitor typed. Once they pick one
 * themselves (`chosen`), it is kept even if they change the fields.
 */
export function suggestedContactMethod({ email = "", phone = "" } = {}, chosen = "") {
  if (METHOD_VALUES.has(chosen)) return chosen;
  const hasEmail = normalizeEmail(email) !== "";
  const hasPhone = normalizePhone(phone) !== "";
  if (hasPhone && !hasEmail) return "phone";
  return "email";
}

/**
 * Field errors for the visitor's input. Keys: `contact` (neither field),
 * `email`, `phone`, `preferredContact`. An empty object means valid.
 */
export function validateQuickContact({ email = "", phone = "", preferredContact = "" } = {}) {
  const errors = {};
  const cleanEmail = normalizeEmail(email);
  const cleanPhone = normalizePhone(phone);

  if (!cleanEmail && !cleanPhone) {
    errors.contact = quickContactMessages.contactRequired;
    return errors;
  }
  if (cleanEmail && !isValidEmail(cleanEmail)) errors.email = quickContactMessages.emailInvalid;
  if (cleanPhone && !isValidPhone(cleanPhone)) errors.phone = quickContactMessages.phoneInvalid;

  const method = METHOD_VALUES.has(preferredContact) ? preferredContact : "";
  if (method === "email" && !cleanEmail) {
    errors.preferredContact = quickContactMessages.needEmailForMethod;
  } else if ((method === "phone" || method === "text") && !cleanPhone) {
    errors.preferredContact = quickContactMessages.needPhoneForMethod;
  }
  return errors;
}

/** Attribution (from getLeadAttribution in analytics.js) as backend fields. */
export function attributionFields(attribution = {}) {
  const value = (key) => (typeof attribution?.[key] === "string" ? attribution[key] : "");
  return {
    landingPage: value("landingPage"),
    referrer: value("referrer") || (value("referringDomain") && value("referringDomain") !== "direct" ? value("referringDomain") : ""),
    utm_source: value("utmSource"),
    utm_medium: value("utmMedium"),
    utm_campaign: value("utmCampaign"),
    utm_term: value("utmTerm"),
    utm_content: value("utmContent"),
    gclid: value("gclid"),
  };
}

const methodLabel = (value) => CONTACT_METHODS.find((method) => method.value === value)?.label || "Email";

/**
 * The JSON body for POST /api/contact.
 *
 * `context`: { inquiryType, interest, interestLabel, service, package, source,
 *   sourceTitle, sourceSlug, sourceUrl, extraLines }
 * `attributionLines`: formatLeadAttribution() output. Appended last so the
 *   admin view (parseLeadAttribution) keeps reading attribution from the message.
 */
export function buildQuickContactPayload(values = {}, context = {}, attribution = {}, attributionLines = []) {
  const email = normalizeEmail(values.email);
  const phone = normalizePhone(values.phone);
  const name = String(values.name || "").trim().slice(0, QUICK_CONTACT_LIMITS.name);
  const visitorMessage = String(values.message || "").trim().slice(0, QUICK_CONTACT_LIMITS.message);
  const preferredContact = METHOD_VALUES.has(values.preferredContact)
    ? values.preferredContact
    : suggestedContactMethod({ email, phone });
  const inquiryType = context.inquiryType || "Quick Contact";
  const interestLabel = String(context.interestLabel || "").trim();

  const message = [
    visitorMessage || "No message added.",
    "",
    `Inquiry type: ${inquiryType}`,
    `Preferred contact: ${methodLabel(preferredContact)}`,
    ...(interestLabel ? [`Interested in: ${interestLabel}`] : []),
    ...(Array.isArray(context.extraLines) ? context.extraLines : []),
    ...(attributionLines.length ? ["", ...attributionLines] : []),
  ].join("\n");

  return {
    inquiryType,
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
    preferredContact,
    name,
    message,
    interest: context.interest || "",
    interestLabel,
    service: context.service || interestLabel || "",
    package: context.package || "",
    source: context.source || "quick-contact",
    sourceTitle: context.sourceTitle || interestLabel || inquiryType,
    sourceSlug: context.sourceSlug || "",
    sourceUrl: context.sourceUrl || "",
    ...attributionFields(attribution),
    _hp: String(values._hp || ""),
  };
}

/** generate_lead parameters. Never contains a name, email, phone or message. */
export function leadEventParams({ leadType = "quick_contact", formSource = "", interest = "" } = {}) {
  const clean = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 60);
  return {
    lead_type: clean(leadType) || "quick_contact",
    form_source: clean(formSource) || "quick_contact",
    ...(interest ? { interest: clean(interest) } : {}),
  };
}

const ERROR_FIELDS = new Set(["email", "phone", "contact", "preferredContact"]);

export class QuickContactError extends Error {
  constructor(kind, message, status = 0, field = "") {
    super(message);
    this.name = "QuickContactError";
    this.kind = kind;
    this.status = status;
    // For a 400, the field the server rejected (email, phone or contact).
    this.field = ERROR_FIELDS.has(field) ? field : "";
  }
}

// The API before the email-or-phone release required a name, a valid email
// and a message, and answered 400 with this text (no `field`). Until every
// environment runs the new API, such an answer is retried once with a
// placeholder name, which only that older API needs.
const LEGACY_REQUIRED_ERROR = /name, a valid email,? and a message are required/i;
export const LEGACY_NAME_PLACEHOLDER = "Name not provided";

function isLegacyRequiredError(status, data) {
  return status === 400 && !data?.field && LEGACY_REQUIRED_ERROR.test(serverMessage(data));
}

function serverMessage(data) {
  if (!data || typeof data !== "object") return "";
  const text = data.error || data.message || "";
  return typeof text === "string" ? text.trim().slice(0, 300) : "";
}

/**
 * POST the payload. Resolves `{ duplicate, data }` for any 2xx answer; rejects
 * with a QuickContactError whose `kind` is "validation", "rate_limit",
 * "network" or "server".
 */
async function send(payload, apiBase, fetchImpl) {
  let response;
  try {
    response = await fetchImpl(`${apiBase}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new QuickContactError("network", quickContactMessages.network);
  }
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

export async function postQuickContact(payload, { apiBase, fetchImpl = globalThis.fetch } = {}) {
  let { response, data } = await send(payload, apiBase, fetchImpl);

  if (isLegacyRequiredError(response.status, data)) {
    if (!payload.email) {
      throw new QuickContactError("validation", quickContactMessages.emailNeededForNow, 400, "email");
    }
    if (!payload.name) {
      ({ response, data } = await send({ ...payload, name: LEGACY_NAME_PLACEHOLDER }, apiBase, fetchImpl));
    }
  }

  if (response.ok) return { duplicate: Boolean(data?.duplicate), data };
  if (response.status === 429) throw new QuickContactError("rate_limit", quickContactMessages.rateLimited, 429);
  if (response.status === 400 || response.status === 422) {
    throw new QuickContactError(
      "validation",
      serverMessage(data) || quickContactMessages.generic,
      response.status,
      typeof data?.field === "string" ? data.field : "",
    );
  }
  throw new QuickContactError("server", quickContactMessages.generic, response.status);
}

/**
 * Validate, send and record one submission. `track` is the consent-aware
 * trackEvent from analytics.js; it is called only after a 2xx answer that
 * created a new enquiry.
 * Returns `{ ok: true, duplicate }` or `{ ok: false, errors }` (field errors),
 * and rethrows QuickContactError for request failures.
 */
export async function submitQuickContact({
  values,
  context = {},
  attribution = {},
  attributionLines = [],
  analytics = {},
  apiBase,
  fetchImpl,
  track,
}) {
  const errors = validateQuickContact(values);
  if (Object.keys(errors).length) return { ok: false, errors };

  const payload = buildQuickContactPayload(values, context, attribution, attributionLines);
  const result = await postQuickContact(payload, { apiBase, fetchImpl });
  // A repeat of an enquiry we already hold is a success, not a second lead.
  if (typeof track === "function" && !result.duplicate) {
    track("generate_lead", leadEventParams({
      leadType: analytics.leadType,
      formSource: analytics.formSource || context.source,
      interest: context.interest,
    }));
  }
  return { ok: true, duplicate: result.duplicate };
}

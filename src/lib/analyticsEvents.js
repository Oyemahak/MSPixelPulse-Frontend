// Every event the site may send to Google Analytics, with the details each one
// may carry. trackEvent() drops anything that is not listed here, and
// analytics.test.js checks that every trackEvent("...") call in src is listed.
//
// Google keeps form_start, form_submit, video_start and video_progress for
// itself, so our own events use other names. docs/ANALYTICS.md explains each one.

const contactClick = ["page_path", "cta_id", "cta_placement"];
const auditCounts = ["checks_passed", "checks_warned", "checks_failed", "checks_measured", "checks_not_measured"];

export const ANALYTICS_EVENTS = Object.freeze({
  // Enquiries
  generate_lead: ["lead_type", "form_source", "interest"],
  contact_form_start: ["lead_type", "form_source"],
  contact_form_error: ["lead_type", "form_source", "error_type"],

  // Contact links and calls to action
  phone_click: contactClick,
  email_click: contactClick,
  sms_click: contactClick,
  whatsapp_click: contactClick,
  booking_click: contactClick,
  cta_click: contactClick,
  content_link_click: ["link_type", "link_target", "cta_placement"],

  // Website audit
  audit_start: [],
  audit_complete: auditCounts,
  audit_error: ["error_code"],

  // Pricing builder
  pricing_builder_start: ["builder_source"],
  pricing_service_selected: ["service_type", "selection_source"],
  pricing_addon_selected: ["addon_type", "selection_state"],
  pricing_estimate_view: ["service_type", "pricing_mode", "addon_count"],
  pricing_quote_request: ["service_type", "pricing_mode", "addon_count", "maintenance_choice"],

  // Videos
  site_video_start: ["video_id"],
  site_video_progress: ["video_id", "video_percent"],
  site_video_complete: ["video_id"],
  hero_video_toggle: ["video_state"],

  // Core Web Vitals
  page_speed: ["metric", "rating", "metric_value"],
});

const FORM_ERROR_TYPES = new Set([
  "missing_contact",
  "invalid_email",
  "invalid_phone",
  "missing_method",
  "rate_limit",
  "network",
  "server",
  "server_validation",
]);

/** The first field problem as a fixed word, never the visitor's own text. */
export function fieldErrorType(errors = {}) {
  if (errors.contact) return "missing_contact";
  if (errors.email) return "invalid_email";
  if (errors.phone) return "invalid_phone";
  if (errors.preferredContact) return "missing_method";
  return "";
}

/** A failed request as a fixed word. Error messages are never sent. */
export function requestErrorType(kind) {
  if (kind === "validation") return "server_validation";
  return FORM_ERROR_TYPES.has(kind) ? kind : "server";
}

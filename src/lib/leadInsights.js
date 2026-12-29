// src/lib/leadInsights.js
//
// Pure lead maths for the Admin portal: lead types, pipeline statuses,
// attribution parsing and the growth report. No network, no DOM, no dates read
// from the environment unless `now` is omitted — everything is computed from
// the lead records the Admin API returns, so every number can be traced back
// to stored leads.
import { AI_ASSISTANT_SOURCES, SEARCH_SOURCES } from "./analytics.js";

/* ---------------------------------------------------------
   Pipeline statuses
   --------------------------------------------------------- */

// `value` is the stored string. Older leads only ever hold new, contacted,
// qualified, completed, spam or archived; those values keep working unchanged.
export const LEAD_STATUSES = Object.freeze([
  { value: "new", label: "New request", tone: "new", group: "Open" },
  { value: "under-review", label: "Under review", tone: "review", group: "Open" },
  { value: "contacted", label: "Contacted", tone: "review", group: "Open" },
  { value: "qualified", label: "Qualified", tone: "qualified", group: "Open" },
  { value: "demo-in-progress", label: "Demo in progress", tone: "demo", group: "Free demo" },
  { value: "demo-ready", label: "Demo ready", tone: "demo", group: "Free demo" },
  { value: "preview-shared", label: "Preview shared", tone: "demo", group: "Free demo" },
  { value: "consultation-requested", label: "Consultation requested", tone: "proposal", group: "Sales" },
  { value: "proposal-sent", label: "Proposal sent", tone: "proposal", group: "Sales" },
  { value: "converted", label: "Converted", tone: "won", group: "Sales" },
  { value: "completed", label: "Closed", tone: "closed", group: "Closed" },
  { value: "spam", label: "Spam", tone: "spam", group: "Closed" },
  { value: "archived", label: "Archived", tone: "closed", group: "Closed" },
]);

const STATUS_BY_VALUE = new Map(LEAD_STATUSES.map((status) => [status.value, status]));

export const CLOSED_LEAD_STATUSES = Object.freeze(["converted", "completed", "spam", "archived"]);

export function leadStatusValue(lead) {
  const value = typeof lead === "string" ? lead : lead?.status;
  return String(value || "new").trim() || "new";
}

/** Label and colour tone for a stored status. Unknown stored values are shown as stored, never dropped. */
export function leadStatusMeta(statusOrLead) {
  const value = leadStatusValue(statusOrLead);
  return STATUS_BY_VALUE.get(value) || { value, label: value, tone: "unknown", group: "Other" };
}

export function isOpenLead(lead) {
  return !CLOSED_LEAD_STATUSES.includes(leadStatusValue(lead));
}

/* ---------------------------------------------------------
   Lead types
   --------------------------------------------------------- */

export const LEAD_TYPES = Object.freeze([
  { key: "inquiry", label: "Inquiry" },
  { key: "quote", label: "Quote request" },
  { key: "free-demo", label: "Free demo request" },
  { key: "website-audit", label: "Website audit" },
]);

const LEAD_TYPE_LABELS = new Map(LEAD_TYPES.map((type) => [type.key, type.label]));

const SOURCE_LEAD_TYPES = new Map([
  ["free-demo-request", "free-demo"],
  ["free-website-demo", "free-demo"],
  ["free-website-demo-page", "free-demo"],
  ["website-audit", "website-audit"],
  ["pricing-plan-builder", "quote"],
  ["contact-page", "inquiry"],
  ["public-contact", "inquiry"],
]);

function lower(value) {
  return String(value ?? "").trim().toLowerCase();
}

/**
 * Derive the lead type from the stored `source`, falling back to the stored
 * `inquiryType` wording for sources this release does not know about.
 */
export function deriveLeadType(lead) {
  // Newer forms may write underscores (free_website_demo_page); match both.
  const bySource = SOURCE_LEAD_TYPES.get(lower(lead?.source)) || SOURCE_LEAD_TYPES.get(lower(lead?.source).replace(/_/g, "-"));
  if (bySource && bySource !== "inquiry") return bySource;

  const inquiry = lower(lead?.inquiryType);
  if (/\baudit\b/.test(inquiry)) return "website-audit";
  if (/\bdemo\b/.test(inquiry)) return "free-demo";
  if (/\b(quote|estimate|plan builder|pricing)\b/.test(inquiry)) return "quote";
  return "inquiry";
}

export function leadTypeLabel(typeOrLead) {
  const key = typeof typeOrLead === "string" ? typeOrLead : deriveLeadType(typeOrLead);
  return LEAD_TYPE_LABELS.get(key) || LEAD_TYPE_LABELS.get("inquiry");
}

/* ---------------------------------------------------------
   Service areas
   --------------------------------------------------------- */

// The owner's reporting groups (Phase 3 brief §25). A lead is placed by its
// form first (free demo, website audit), then by the stored `service` text,
// which is the service name the visitor chose. Free text that matches nothing
// is "Other or not specified", never dropped.
export const SERVICE_AREAS = Object.freeze([
  { key: "websites", label: "Websites, redesign and WordPress" },
  { key: "design", label: "Design, UX and brand" },
  { key: "seo", label: "SEO" },
  { key: "google-ads", label: "Google Ads" },
  { key: "social", label: "Social media" },
  { key: "video", label: "Video production" },
  { key: "bundles", label: "Website and marketing bundles" },
  { key: "custom", label: "Custom apps and portals" },
  { key: "edtech", label: "Education technology" },
  { key: "maintenance", label: "Maintenance, support and accessibility" },
  { key: "free-demo", label: "Free website demo" },
  { key: "free-audit", label: "Free website audit" },
  { key: "other", label: "Other or not specified" },
]);

// Marketing services that are priced on request (shown together in filters).
export const MARKETING_SERVICE_AREAS = Object.freeze(["google-ads", "social", "video", "bundles"]);

const SERVICE_AREA_LABELS = new Map(SERVICE_AREAS.map((area) => [area.key, area.label]));

// Order matters: the first match wins.
const SERVICE_AREA_PATTERNS = [
  ["free-demo", /\bfree (website )?demo\b/],
  ["free-audit", /\b(free )?(website )?audit\b/],
  ["bundles", /\bbundles?\b|digital marketing package/],
  ["google-ads", /google ads|\bppc\b|pay[- ]per[- ]click|paid search|search ads/],
  ["video", /video production|promo(tional)? video|walkthrough video|voice-?over|motion graphics/],
  ["social", /social media|instagram|facebook|tiktok/],
  ["seo", /\bseo\b|search readiness/],
  ["edtech", /moodle|\blms\b|school|education|learning/],
  ["custom", /portal|automation|web app|application|custom development|custom system/],
  ["maintenance", /maintenance|support|accessib|aoda|wcag|care plan/],
  ["websites", /redesign|wordpress|e-?commerce|online store|one-page|business website|small[- ]business website/],
  ["design", /design|\bux\b|\bui\b|brand/],
  ["websites", /web|site|react|development|landing page/],
];

/** The reporting group for one lead. */
export function serviceAreaOf(lead) {
  const type = deriveLeadType(lead);
  if (type === "free-demo") return "free-demo";
  if (type === "website-audit") return "free-audit";
  const service = lower(lead?.service);
  if (!service) return "other";
  const match = SERVICE_AREA_PATTERNS.find(([, pattern]) => pattern.test(service));
  return match ? match[0] : "other";
}

export function serviceAreaLabel(key) {
  return SERVICE_AREA_LABELS.get(key) || SERVICE_AREA_LABELS.get("other");
}

const ALSO_INTERESTED = /^Also interested in:\s*(.+)$/m;

/**
 * Marketing services a visitor ticked on the free-demo form. Those leads keep
 * the "Free website demo" service, so this reads the line the form writes.
 */
export function alsoInterestedAreas(lead) {
  const match = messageText(lead?.message).match(ALSO_INTERESTED);
  if (!match) return [];
  const areas = match[1]
    .split(",")
    .map((item) => SERVICE_AREA_PATTERNS.find(([key, pattern]) => MARKETING_SERVICE_AREAS.includes(key) && pattern.test(lower(item)))?.[0])
    .filter(Boolean);
  return [...new Set(areas)];
}

/* ---------------------------------------------------------
   Attribution block
   --------------------------------------------------------- */

const ATTRIBUTION_HEADING = "Lead attribution (first page of this visit):";

const ATTRIBUTION_FIELDS = new Map([
  ["traffic source", "trafficSource"],
  ["referring domain", "referringDomain"],
  ["landing page", "landingPage"],
  ["campaign", "campaign"],
]);

function messageText(value) {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  // The Sheets provider can hand back parsed JSON for a cell that looks like JSON.
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function parseCampaign(value) {
  const raw = String(value || "").trim();
  if (!raw || lower(raw) === "none") return { raw: "", source: "", medium: "", name: "" };
  const [source = "", medium = "", ...rest] = raw.split(" / ").map((part) => part.trim());
  return { raw, source, medium, name: rest.join(" / ") };
}

/**
 * Split a stored lead message into the visitor's message and the structured
 * first-touch attribution block that the public forms append.
 *
 * Returns `attribution: null` for leads stored before attribution existed, or
 * when the block is missing or has no traffic source line.
 */
export function parseLeadAttribution(message) {
  const text = messageText(message).replace(/\r\n?/g, "\n");
  const start = text.lastIndexOf(ATTRIBUTION_HEADING);
  if (start < 0 || (start > 0 && text[start - 1] !== "\n")) {
    return { message: text.trim(), attribution: null, raw: "" };
  }

  const blockLines = text.slice(start).split("\n");
  const fields = {};
  let consumed = 1;
  for (const line of blockLines.slice(1)) {
    const match = line.match(/^([A-Za-z ]+):\s*(.*)$/);
    const key = match ? ATTRIBUTION_FIELDS.get(lower(match[1])) : null;
    if (!key || key in fields) break;
    fields[key] = match[2].trim();
    consumed += 1;
  }

  const trailing = blockLines.slice(consumed).join("\n").trim();
  if (!fields.trafficSource || trailing) {
    // Not the trailing block the forms write; leave the message untouched.
    return { message: text.trim(), attribution: null, raw: "" };
  }

  const paidClick = /\(paid click\)\s*$/i.test(fields.trafficSource);
  const trafficSource = lower(fields.trafficSource.replace(/\(paid click\)\s*$/i, "")) || "unknown";
  const landingRaw = fields.landingPage || "";
  const landingPage = lower(landingRaw) === "unknown" ? "" : landingRaw;
  const referring = lower(fields.referringDomain);

  return {
    message: text.slice(0, start).trim(),
    raw: blockLines.slice(0, consumed).join("\n"),
    attribution: {
      trafficSource,
      paidClick,
      referringDomain: referring && referring !== "direct" ? referring : "",
      landingPage,
      landingPath: landingPage.split(/[?#]/)[0] || "",
      campaign: parseCampaign(fields.campaign),
    },
  };
}

/* ---------------------------------------------------------
   Traffic-source groups
   --------------------------------------------------------- */

export const SOURCE_GROUPS = Object.freeze([
  { key: "organic", label: "Organic search", detail: "Google, Bing and other search results" },
  { key: "ai", label: "AI assistants", detail: "ChatGPT, Perplexity, Gemini, Copilot, Claude and others" },
  { key: "direct", label: "Direct", detail: "Typed address, bookmark or untracked link" },
  { key: "social", label: "Social", detail: "Social campaigns and social referrers" },
  { key: "referral", label: "Referral", detail: "Links from other websites" },
  { key: "campaign", label: "Campaign / email", detail: "Tagged links that are not social or paid" },
  { key: "paid", label: "Paid", detail: "Ad clicks and paid campaign links" },
  { key: "internal", label: "Internal page", detail: "Visit record started on a site page; first source not captured" },
  { key: "unknown", label: "Unknown", detail: "No attribution recorded" },
]);

const SOURCE_GROUP_LABELS = new Map(SOURCE_GROUPS.map((group) => [group.key, group.label]));

const AI_SOURCES = new Set(AI_ASSISTANT_SOURCES);
const SEARCH_SOURCE_NAMES = new Set(SEARCH_SOURCES);
const PAID_MEDIUMS = /^(cpc|ppc|paid|paidsearch|paid[-_ ]?search|paid[-_ ]?social|display|cpm|ads?)$/;
const SOCIAL_MEDIUMS = /^(social|social[-_ ]?media|organic[-_ ]?social|sm)$/;
const SOCIAL_NAMES = [
  "linkedin", "lnkd.in", "facebook", "fb.com", "fb.me", "instagram", "twitter", "t.co", "x.com",
  "tiktok", "youtube", "youtu.be", "pinterest", "reddit", "threads", "whatsapp", "wa.me", "snapchat",
];

function isSocialName(value) {
  const name = lower(value).replace(/^www\./, "");
  if (!name) return false;
  return SOCIAL_NAMES.some((social) => (
    name === social ||
    name.endsWith(`.${social}`) ||
    name.startsWith(`${social}.`) ||
    name.includes(`.${social}.`) ||
    name === social.split(".")[0]
  ));
}

/** Map a parsed attribution record (or null) to one report group key. */
export function sourceGroupOf(attribution) {
  if (!attribution) return "unknown";
  const medium = lower(attribution.campaign?.medium);
  if (attribution.paidClick || PAID_MEDIUMS.test(medium)) return "paid";

  const source = attribution.trafficSource;
  if (SEARCH_SOURCE_NAMES.has(source)) return "organic";
  if (AI_SOURCES.has(source)) return "ai";
  if (source === "direct") return "direct";
  if (source === "internal") return "internal";
  if (source === "campaign") {
    return SOCIAL_MEDIUMS.test(medium) || isSocialName(attribution.campaign?.source) ? "social" : "campaign";
  }
  if (source === "other_referral") {
    return isSocialName(attribution.referringDomain) ? "social" : "referral";
  }
  return "unknown";
}

export function sourceGroupLabel(key) {
  return SOURCE_GROUP_LABELS.get(key) || SOURCE_GROUP_LABELS.get("unknown");
}

const TRAFFIC_SOURCE_NAMES = new Map([
  ["google", "Google"], ["bing", "Bing"], ["chatgpt", "ChatGPT"], ["perplexity", "Perplexity"],
  ["gemini", "Gemini"], ["copilot", "Copilot"], ["claude", "Claude"], ["deepseek", "DeepSeek"],
  ["grok", "Grok"], ["meta_ai", "Meta AI"], ["mistral", "Mistral"], ["you", "You.com"],
  ["duckduckgo", "DuckDuckGo"], ["yahoo", "Yahoo"], ["direct", "Direct"], ["internal", "Internal page"],
  ["campaign", "Campaign"], ["other_referral", "Referral"],
]);

/** Short chip texts for one lead: source group (with the specific source), landing page, campaign. */
export function attributionChips(attribution) {
  if (!attribution) return [];
  const group = sourceGroupOf(attribution);
  const specific =
    attribution.trafficSource === "other_referral"
      ? attribution.referringDomain
      : attribution.trafficSource === "campaign"
        ? attribution.campaign.source
        : TRAFFIC_SOURCE_NAMES.get(attribution.trafficSource) || "";
  const groupLabel = sourceGroupLabel(group);
  const sourceText = specific && lower(specific) !== lower(groupLabel) ? `${groupLabel} · ${specific}` : groupLabel;
  const chips = [{ kind: "source", group, label: "Source", text: sourceText }];
  if (attribution.landingPath) chips.push({ kind: "landing", label: "Landing page", text: attribution.landingPath });
  if (attribution.campaign.raw) chips.push({ kind: "campaign", label: "Campaign", text: attribution.campaign.raw });
  return chips;
}

/* ---------------------------------------------------------
   Growth report
   --------------------------------------------------------- */

const TEST_LEAD_PREFIX = "test lead";

/** Leads created to test the forms are named "TEST LEAD …" and are left out of every total. */
export function isTestLead(lead) {
  return lower(lead?.name).startsWith(TEST_LEAD_PREFIX);
}

function leadDate(lead) {
  const value = lead?.createdAt || lead?.submittedAt;
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function tally(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  return counts;
}

function ranked(counts, limit) {
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label))
    .slice(0, limit);
}

/** A share as a whole-number percentage, or null when there is nothing to divide by. */
export function percentage(part, whole) {
  if (!whole) return null;
  return Math.round((part / whole) * 100);
}

// The furthest pipeline stage a CURRENT status proves the lead reached.
// Closed, archived and legacy "contacted" leads prove nothing beyond the enquiry.
const FUNNEL_RANK = new Map([
  ["qualified", 1],
  ["demo-in-progress", 1],
  ["demo-ready", 1],
  ["preview-shared", 1],
  ["consultation-requested", 1],
  ["proposal-sent", 2],
  ["converted", 3],
]);

const FUNNEL_STAGES = Object.freeze([
  { key: "new", label: "Inquiries received", rank: 0 },
  { key: "qualified", label: "Qualified or further", rank: 1 },
  { key: "proposal", label: "Proposal sent or further", rank: 2 },
  { key: "converted", label: "Converted", rank: 3 },
]);

export const SMALL_SAMPLE_SIZE = 30;

/**
 * Build the growth report from Admin lead records.
 *
 * @param {Array<object>} leads  Lead records exactly as the Admin API returns them.
 * @param {{ now?: Date, months?: number, topLimit?: number }} [options]
 */
export function buildLeadInsights(leads = [], { now = new Date(), months = 12, topLimit = 8 } = {}) {
  const all = Array.isArray(leads) ? leads.filter(Boolean) : [];
  const counted = all.filter((lead) => !isTestLead(lead));
  const parsed = counted.map((lead) => ({ lead, attribution: parseLeadAttribution(lead.message).attribution }));

  const typeCounts = tally(counted.map(deriveLeadType));
  const groupCounts = tally(parsed.map((entry) => sourceGroupOf(entry.attribution)));
  const statusCounts = tally(counted.map(leadStatusValue));

  const attributed = parsed.filter((entry) => entry.attribution);
  const landingCounts = tally(attributed.map((entry) => entry.attribution.landingPath).filter(Boolean));
  const serviceCounts = tally(counted.map((lead) => String(lead.service || "").trim()).filter(Boolean));
  const areaCounts = tally(counted.map(serviceAreaOf));
  const alsoInterestedCounts = tally(counted.flatMap(alsoInterestedAreas));
  const withService = counted.filter((lead) => String(lead.service || "").trim()).length;

  // Funnel: spam is not a real enquiry, so it is left out of the base.
  const spam = statusCounts.get("spam") || 0;
  const funnelLeads = counted.filter((lead) => leadStatusValue(lead) !== "spam");
  const ranks = funnelLeads.map((lead) => FUNNEL_RANK.get(leadStatusValue(lead)) || 0);
  const base = funnelLeads.length;
  const stages = FUNNEL_STAGES.map((stage, index, list) => {
    const count = ranks.filter((rank) => rank >= stage.rank).length;
    const previous = index === 0 ? null : ranks.filter((rank) => rank >= list[index - 1].rank).length;
    return {
      key: stage.key,
      label: stage.label,
      count,
      rateOfAll: index === 0 ? null : percentage(count, base),
      rateOfPrevious: index === 0 ? null : percentage(count, previous),
      previousCount: previous,
    };
  });
  const stageUnknown = funnelLeads.filter((lead) => ["completed", "archived"].includes(leadStatusValue(lead))).length;

  // Monthly trend: the last `months` calendar months in the viewer's time zone, oldest first.
  const monthCounts = tally(counted.map(leadDate).filter(Boolean).map(monthKey));
  const monthly = [];
  for (let offset = months - 1; offset >= 0; offset -= 1) {
    const month = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const key = monthKey(month);
    monthly.push({ key, year: month.getFullYear(), month: month.getMonth(), count: monthCounts.get(key) || 0 });
  }
  const undated = counted.filter((lead) => !leadDate(lead)).length;
  const inWindow = monthly.reduce((sum, month) => sum + month.count, 0);

  return {
    received: all.length,
    total: counted.length,
    excludedTestLeads: all.length - counted.length,
    byType: LEAD_TYPES.map((type) => ({
      key: type.key,
      label: type.label,
      count: typeCounts.get(type.key) || 0,
      share: percentage(typeCounts.get(type.key) || 0, counted.length),
    })),
    bySourceGroup: SOURCE_GROUPS.map((group) => ({
      key: group.key,
      label: group.label,
      detail: group.detail,
      count: groupCounts.get(group.key) || 0,
      share: percentage(groupCounts.get(group.key) || 0, counted.length),
    })),
    attributedCount: attributed.length,
    unknownAttribution: counted.length - attributed.length,
    topLandingPages: ranked(landingCounts, topLimit),
    landingPageSample: attributed.filter((entry) => entry.attribution.landingPath).length,
    topServices: ranked(serviceCounts, topLimit),
    byServiceArea: SERVICE_AREAS.map((area) => ({
      key: area.key,
      label: area.label,
      count: areaCounts.get(area.key) || 0,
      share: percentage(areaCounts.get(area.key) || 0, counted.length),
    })),
    marketingInterestOnDemos: MARKETING_SERVICE_AREAS.map((key) => ({
      key,
      label: serviceAreaLabel(key),
      count: alsoInterestedCounts.get(key) || 0,
    })),
    serviceSample: withService,
    serviceNotSpecified: counted.length - withService,
    statusCounts: LEAD_STATUSES
      .map((status) => ({ ...status, count: statusCounts.get(status.value) || 0 }))
      .concat([...statusCounts.entries()]
        .filter(([value]) => !STATUS_BY_VALUE.has(value))
        .map(([value, count]) => ({ value, label: value, tone: "unknown", group: "Other", count }))),
    funnel: {
      sampleSize: base,
      excludedSpam: spam,
      stageUnknown,
      smallSample: base < SMALL_SAMPLE_SIZE,
      stages,
    },
    monthly,
    monthlyWindowTotal: inWindow,
    olderThanWindow: counted.length - undated - inWindow,
    undated,
  };
}

/* ---------------------------------------------------------
   Follow-up
   --------------------------------------------------------- */

/** The stored follow-up day as `YYYY-MM-DD`, or "" when none is set. */
export function followUpDay(lead) {
  const value = lead?.nextFollowUpAt;
  if (!value) return "";
  const raw = value instanceof Date ? value.toISOString() : String(value);
  const match = raw.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : "";
}

/** Today's calendar day in the viewer's time zone, as `YYYY-MM-DD`. */
export function localDay(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** An open lead whose follow-up day is today or earlier. */
export function isFollowUpDue(lead, now = new Date()) {
  const day = followUpDay(lead);
  return Boolean(day) && isOpenLead(lead) && day <= localDay(now);
}

/** Admin notes as display text. The Sheets provider can return parsed JSON for a JSON-looking cell. */
export function leadNotes(lead) {
  const value = lead?.notes;
  if (value === undefined || value === null || value === "") return "";
  return typeof value === "string" ? value : messageText(value);
}

/* ---------------------------------------------------------
   Contact details, interest and attribution fields
   ---------------------------------------------------------
   QuickContact leads (Dec 2026) may have only an email or only a phone, a
   preferred contact method, the package or service they asked about and
   first-visit attribution as fields. Older leads have none of these, and the
   API may name them slightly differently, so every read has fallbacks. */

function firstText(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

export const PREFERRED_CONTACT_LABELS = Object.freeze({
  email: "Email",
  phone: "Phone call",
  text: "Text message",
});

function normalizePreferred(value) {
  const text = lower(value);
  if (!text) return "";
  if (/^(e-?mail)$/.test(text)) return "email";
  if (/^(phone|call|phone[ _-]?call|telephone)$/.test(text)) return "phone";
  if (/^(text|sms|text[ _-]?message)$/.test(text)) return "text";
  return "";
}

/** Email, phone and the preferred method for one lead. */
export function leadContact(lead) {
  const email = firstText(lead?.email, lead?.contact?.email);
  const phone = firstText(lead?.phone, lead?.contact?.phone);
  const preferred = normalizePreferred(
    firstText(lead?.preferredContact, lead?.preferredContactMethod, lead?.contactPreference, lead?.contact?.preferred),
  );
  return {
    email,
    phone,
    preferred,
    preferredLabel: preferred ? PREFERRED_CONTACT_LABELS[preferred] : "",
  };
}

/** A readable name for lists: the name, else the email, else the phone. */
export function leadDisplayName(lead) {
  const { email, phone } = leadContact(lead);
  return firstText(lead?.name) || email || phone || "Unnamed inquiry";
}

/** The package or service the visitor asked about, if recorded. */
export function leadInterestLabel(lead) {
  return firstText(
    lead?.interestLabel,
    lead?.packageLabel,
    lead?.package?.label,
    lead?.package?.name,
    typeof lead?.package === "string" ? lead.package : "",
    lead?.interest,
  );
}

/**
 * Attribution stored as fields (QuickContact) for the detail view. Falls back
 * to nested `attribution` / `utm` objects and camelCase names.
 */
export function leadAttributionFields(lead) {
  const nested = lead?.attribution && typeof lead.attribution === "object" ? lead.attribution : {};
  const utm = lead?.utm && typeof lead.utm === "object" ? lead.utm : {};
  const pick = (snake, camel, short) => firstText(lead?.[snake], lead?.[camel], nested[snake], nested[camel], utm[short]);
  const campaign = {
    source: pick("utm_source", "utmSource", "source"),
    medium: pick("utm_medium", "utmMedium", "medium"),
    campaign: pick("utm_campaign", "utmCampaign", "campaign"),
    term: pick("utm_term", "utmTerm", "term"),
    content: pick("utm_content", "utmContent", "content"),
  };
  const campaignSummary = [campaign.source, campaign.medium, campaign.campaign].filter(Boolean).join(" / ");
  return {
    landingPage: firstText(lead?.landingPage, lead?.landing_page, nested.landingPage, nested.landing_page),
    referrer: firstText(lead?.referrer, lead?.referer, nested.referrer, nested.referringDomain),
    campaign,
    campaignSummary,
    paidClick: Boolean(firstText(lead?.gclid, nested.gclid)),
  };
}

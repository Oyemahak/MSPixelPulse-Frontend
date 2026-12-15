import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuArchive, LuCalendarClock, LuEye, LuMail, LuMessageSquare, LuPhone, LuRefreshCw, LuTriangleAlert, LuX } from "react-icons/lu";

import SearchField from "@/components/ui/SearchField.jsx";
import { admin } from "@/lib/api.js";
import { formatLocalDateTime } from "@/lib/messageTime.js";
import {
  LEAD_STATUSES,
  LEAD_TYPES,
  MARKETING_SERVICE_AREAS,
  SERVICE_AREAS,
  alsoInterestedAreas,
  attributionChips,
  deriveLeadType,
  followUpDay,
  isFollowUpDue,
  isOpenLead,
  isTestLead,
  leadAttributionFields,
  leadContact,
  leadDisplayName,
  leadInterestLabel,
  leadNotes,
  leadStatusMeta,
  leadTypeLabel,
  parseLeadAttribution,
  serviceAreaOf,
} from "@/lib/leadInsights.js";
import usePortalDialog from "@/hooks/usePortalDialog.js";
import "../css/crm.css";

// Ask for more than the API's default page of 250 so the list is complete for
// longer; the page says so plainly whenever the list is still cut short.
const LEAD_REQUEST_LIMIT = 1000;
const LEGACY_LEAD_CAP = 250;
const NOTES_MAX_LENGTH = 4000;

const STATUS_GROUPS = LEAD_STATUSES.reduce((groups, status) => {
  const group = groups.find((item) => item.label === status.group);
  if (group) group.statuses.push(status);
  else groups.push({ label: status.group, statuses: [status] });
  return groups;
}, []);

const MARKETING_AREA_FILTER = "marketing";

// A lead matches a service-area filter by its own service, or (marketing areas
// only) because the visitor ticked that service on the free-demo form.
function matchesArea(row, area) {
  if (!area) return true;
  if (area === MARKETING_AREA_FILTER) {
    return MARKETING_SERVICE_AREAS.includes(row.area) || row.alsoInterested.length > 0;
  }
  return row.area === area || row.alsoInterested.includes(area);
}

function leadTimestamp(lead) {
  const date = new Date(lead?.createdAt || lead?.submittedAt || 0);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function serviceLabel(lead) {
  return lead?.service || lead?.inquiryType || "General inquiry";
}

function PreferredBadge({ contact }) {
  if (!contact.preferredLabel) return null;
  return <span className="badge lead-preferred-badge">Prefers {contact.preferredLabel.toLowerCase()}</span>;
}

// Phone numbers as typed by visitors; keep digits and a leading + for links.
function phoneHref(phone, scheme = "tel") {
  return `${scheme}:${String(phone).replace(/[^\d+]/g, "")}`;
}

function formatDay(day) {
  if (!day) return "";
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function StatusBadge({ status }) {
  const meta = leadStatusMeta(status);
  return <span className={`badge lead-status is-tone-${meta.tone}`}>{meta.label}</span>;
}

function StatusSelect({ lead, disabled, onChange, id }) {
  const current = leadStatusMeta(lead);
  const known = LEAD_STATUSES.some((status) => status.value === current.value);
  return (
    <select
      id={id}
      aria-label={id ? undefined : `Status for ${lead.name || lead.email}`}
      value={current.value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
    >
      {/* A stored value this release does not know stays selectable instead of being rewritten. */}
      {known ? null : <option value={current.value}>{current.label}</option>}
      {STATUS_GROUPS.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.statuses.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
        </optgroup>
      ))}
    </select>
  );
}

function AttributionChips({ chips }) {
  if (!chips.length) return null;
  return (
    <ul className="lead-chip-list" aria-label="Lead attribution">
      {chips.map((chip) => (
        <li key={chip.kind} className="lead-chip" title={`${chip.label}: ${chip.text}`}>
          <span className="lead-chip-label">{chip.label}</span>
          <span className="lead-chip-text">{chip.text}</span>
        </li>
      ))}
    </ul>
  );
}

function LeadDetails({ lead, busy, onClose, onStatusChange, onSaveFollowUp }) {
  const dialogRef = usePortalDialog(onClose);
  const parsed = useMemo(() => parseLeadAttribution(lead.message), [lead.message]);
  const chips = useMemo(() => attributionChips(parsed.attribution), [parsed.attribution]);
  const contact = leadContact(lead);
  const interestLabel = leadInterestLabel(lead);
  const fields = leadAttributionFields(lead);
  const landingPage = fields.landingPage || parsed.attribution?.landingPage || "";
  const savedNotes = leadNotes(lead);
  const savedDay = followUpDay(lead);
  const [notes, setNotes] = useState(savedNotes);
  const [day, setDay] = useState(savedDay);
  const [saving, setSaving] = useState(false);
  const [followUpMessage, setFollowUpMessage] = useState({ type: "", text: "" });
  const dirty = notes !== savedNotes || day !== savedDay;

  async function saveFollowUp(event) {
    event.preventDefault();
    setSaving(true);
    setFollowUpMessage({ type: "", text: "" });
    try {
      const saved = await onSaveFollowUp(lead, { notes: notes.trim(), nextFollowUpAt: day });
      // Show exactly what the server stored.
      setNotes(leadNotes(saved));
      setDay(followUpDay(saved));
      setFollowUpMessage({ type: "success", text: "Follow-up saved." });
    } catch (requestError) {
      setFollowUpMessage({ type: "error", text: requestError?.message || "Follow-up could not be saved." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="portal-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="portal-detail-drawer" role="dialog" aria-modal="true" aria-labelledby="lead-detail-title" tabIndex="-1" autoFocus>
        <header className="portal-detail-head">
          <div>
            <div className="text-muted-xs">{leadTypeLabel(lead)}</div>
            <h2 id="lead-detail-title" className="card-title">{leadDisplayName(lead)}</h2>
          </div>
          <button type="button" className="portal-icon-button" onClick={onClose} aria-label="Close lead details" autoFocus><LuX aria-hidden="true" /></button>
        </header>

        <dl className="lead-detail-list">
          <div><dt>Email</dt><dd>{contact.email ? <a className="subtle-link" href={`mailto:${contact.email}`}>{contact.email}</a> : "Not provided"}</dd></div>
          <div><dt>Phone</dt><dd>{contact.phone ? <a className="subtle-link" href={phoneHref(contact.phone)}>{contact.phone}</a> : "Not provided"}</dd></div>
          <div><dt>Preferred contact</dt><dd>{contact.preferredLabel ? <PreferredBadge contact={contact} /> : "Not recorded"}</dd></div>
          <div><dt>Name</dt><dd>{lead.name || "Not provided"}</dd></div>
          <div><dt>Business</dt><dd>{lead.businessName || "Not provided"}</dd></div>
          <div><dt>Service</dt><dd>{serviceLabel(lead)}</dd></div>
          {interestLabel ? <div><dt>Asked about</dt><dd>{interestLabel}</dd></div> : null}
          <div><dt>Form</dt><dd>{lead.source || "Not recorded"}{lead.sourceTitle ? ` · ${lead.sourceTitle}` : ""}</dd></div>
          <div><dt>Submitted from</dt><dd>{lead.sourceUrl ? <a className="subtle-link" href={lead.sourceUrl} target="_blank" rel="noreferrer">{lead.sourceUrl.replace(/^https?:\/\/[^/]+/, "") || "/"}</a> : "Not recorded"}</dd></div>
          <div><dt>Landing page</dt><dd>{landingPage || "Not recorded"}</dd></div>
          {fields.referrer ? <div><dt>Referrer</dt><dd>{fields.referrer}</dd></div> : null}
          {fields.campaignSummary || fields.paidClick ? (
            <div>
              <dt>Campaign (UTM)</dt>
              <dd>
                {fields.campaignSummary || "No UTM tags"}
                {fields.campaign.term ? ` · term: ${fields.campaign.term}` : ""}
                {fields.campaign.content ? ` · content: ${fields.campaign.content}` : ""}
                {fields.paidClick ? " · Google Ads click (gclid recorded)" : ""}
              </dd>
            </div>
          ) : null}
          <div><dt>Team email</dt><dd>{lead.emailDeliveryStatus || "unknown"}{lead.confirmationEmailStatus ? ` · confirmation ${lead.confirmationEmailStatus}` : ""}</dd></div>
          <div><dt>Received</dt><dd>{formatLocalDateTime(lead.createdAt || lead.submittedAt, "Timestamp pending")}</dd></div>
        </dl>

        <div className="lead-drawer-section lead-drawer-status">
          <label className="form-label" htmlFor="lead-detail-status">Pipeline status</label>
          <StatusBadge status={lead.status} />
          <StatusSelect id="lead-detail-status" lead={lead} disabled={busy} onChange={(next) => onStatusChange(lead, next)} />
        </div>

        <div className="lead-drawer-section">
          <div className="form-label">Attribution</div>
          {chips.length ? (
            <>
              <AttributionChips chips={chips} />
              <details className="lead-attribution-raw">
                <summary>Show recorded attribution</summary>
                <pre>{parsed.raw}</pre>
              </details>
            </>
          ) : (
            <p className="crm-note">Unknown. This inquiry was stored without first-visit attribution (recording started on 12 Dec 2026).</p>
          )}
        </div>

        <div className="lead-message-panel">
          <div className="form-label">Message</div>
          <p>{parsed.message || "No message was provided."}</p>
        </div>

        <form className="lead-drawer-section lead-followup-form" onSubmit={saveFollowUp}>
          <div className="form-label">Follow-up</div>
          <label className="form-field">
            <span className="form-label">Notes (only Administrators see these)</span>
            <textarea
              value={notes}
              maxLength={NOTES_MAX_LENGTH}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="What was discussed, and what happens next"
            />
          </label>
          <label className="form-field">
            <span className="form-label">Next follow-up date</span>
            <input type="date" value={day} onChange={(event) => setDay(event.target.value)} />
          </label>
          <div className="lead-followup-actions">
            <button type="submit" className="btn btn-primary" disabled={saving || !dirty}>{saving ? "Saving…" : "Save follow-up"}</button>
            {day ? <button type="button" className="btn btn-outline" onClick={() => setDay("")} disabled={saving}>Clear date</button> : null}
          </div>
          {followUpMessage.text ? (
            <div className={followUpMessage.type === "error" ? "text-error" : "text-success"} role={followUpMessage.type === "error" ? "alert" : "status"}>
              {followUpMessage.text}
            </div>
          ) : null}
        </form>

        <div className="lead-contact-actions">
          {contact.email ? <a className={`btn ${contact.preferred === "email" || !contact.phone ? "btn-primary" : "btn-outline"}`} href={`mailto:${contact.email}`}><LuMail aria-hidden="true" /> Email lead</a> : null}
          {contact.phone ? <a className={`btn ${contact.preferred === "phone" || (!contact.email && contact.preferred !== "text") ? "btn-primary" : "btn-outline"}`} href={phoneHref(contact.phone)}><LuPhone aria-hidden="true" /> Call</a> : null}
          {contact.phone ? <a className={`btn ${contact.preferred === "text" ? "btn-primary" : "btn-outline"}`} href={phoneHref(contact.phone, "sms")}><LuMessageSquare aria-hidden="true" /> Text</a> : null}
        </div>
      </section>
    </div>
  );
}

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [listInfo, setListInfo] = useState({ total: null, truncated: false });
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [area, setArea] = useState("");
  const [dueOnly, setDueOnly] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await admin.leads({ limit: LEAD_REQUEST_LIMIT });
      const items = data.leads || [];
      setLeads(items);
      setListInfo({
        total: typeof data.truncated === "boolean" ? Number(data.total) : null,
        // An API version that does not report truncation caps the list at 250.
        truncated: typeof data.truncated === "boolean" ? data.truncated : items.length >= LEGACY_LEAD_CAP,
      });
    } catch (requestError) {
      setError(requestError?.message || "Leads could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  // Notification emails link to /admin/leads?lead=<id>; open that lead once loaded.
  const [searchParams] = useSearchParams();
  const requestedLeadId = searchParams.get("lead") || "";
  useEffect(() => {
    if (!requestedLeadId || !leads.length) return;
    const match = leads.find((lead) => String(lead._id) === requestedLeadId);
    if (match) setSelectedId((current) => current || String(match._id));
  }, [leads, requestedLeadId]);

  const selected = useMemo(
    () => leads.find((lead) => String(lead._id) === selectedId) || null,
    [leads, selectedId],
  );
  // Stable identity: the dialog hook restores focus whenever its close handler changes.
  const closeDetails = useCallback(() => setSelectedId(""), []);

  // Derived once per lead list: type and attribution chips for every row.
  const rows = useMemo(
    () => leads.map((lead) => ({
      lead,
      type: deriveLeadType(lead),
      area: serviceAreaOf(lead),
      alsoInterested: alsoInterestedAreas(lead),
      contact: leadContact(lead),
      interestLabel: leadInterestLabel(lead),
      chips: attributionChips(parseLeadAttribution(lead.message).attribution),
      due: isFollowUpDue(lead),
    })),
    [leads],
  );

  const typeCounts = useMemo(() => {
    const counts = Object.fromEntries(LEAD_TYPES.map((item) => [item.key, 0]));
    for (const row of rows) counts[row.type] += 1;
    return counts;
  }, [rows]);

  const dueCount = useMemo(() => rows.filter((row) => row.due).length, [rows]);

  const areaCounts = useMemo(() => {
    const counts = { [MARKETING_AREA_FILTER]: rows.filter((row) => matchesArea(row, MARKETING_AREA_FILTER)).length };
    for (const item of SERVICE_AREAS) counts[item.key] = rows.filter((row) => matchesArea(row, item.key)).length;
    return counts;
  }, [rows]);

  const visibleRows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows
      .filter((row) => matchesArea(row, area))
      .filter(({ lead, type: rowType, due }) => (
        (!type || rowType === type) &&
        (!dueOnly || due) &&
        (!status || leadStatusMeta(lead).value === status) &&
        (!needle || `${lead.name || ""} ${lead.email || ""} ${lead.phone || ""} ${lead.businessName || ""} ${serviceLabel(lead)} ${leadInterestLabel(lead)} ${lead.message || ""}`.toLowerCase().includes(needle))
      ))
      .slice()
      .sort((left, right) => leadTimestamp(right.lead) - leadTimestamp(left.lead));
  }, [area, dueOnly, query, rows, status, type]);

  const activeCount = useMemo(() => leads.filter(isOpenLead).length, [leads]);

  // Replace one lead with the record the server returned, so the page always
  // shows persisted state rather than what the form assumed.
  function applySaved(leadId, saved, fallback) {
    setLeads((current) => current.map((item) => (
      item._id === leadId ? { ...item, ...(saved && typeof saved === "object" ? saved : fallback) } : item
    )));
  }

  async function changeStatus(lead, nextStatus) {
    setBusyId(lead._id);
    setError("");
    setNotice("");
    try {
      const data = await admin.updateLead(lead._id, nextStatus);
      applySaved(lead._id, data?.lead, { status: nextStatus });
      setNotice(`Lead marked ${leadStatusMeta(nextStatus).label}.`);
    } catch (requestError) {
      setError(requestError?.message || "Lead status could not be saved.");
    } finally {
      setBusyId("");
    }
  }

  async function saveFollowUp(lead, change) {
    const data = await admin.updateLead(lead._id, change);
    const saved = data?.lead && typeof data.lead === "object" ? data.lead : change;
    applySaved(lead._id, saved, change);
    return { ...lead, ...saved };
  }

  async function archive(lead) {
    if (!window.confirm(`Archive the inquiry from ${leadDisplayName(lead)}? It remains in the database for business history.`)) return;
    setBusyId(lead._id);
    setError("");
    setNotice("");
    try {
      const data = await admin.archiveLead(lead._id);
      applySaved(lead._id, data?.lead, { status: "archived" });
      setNotice("Lead archived.");
    } catch (requestError) {
      setError(requestError?.message || "Lead could not be archived.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <div className="page-shell space-stack">
      <div className="page-header">
        <div>
          <div className="text-muted-xs">Persisted public inquiries</div>
          <h2 className="page-title">Leads</h2>
          <p className="text-muted">{activeCount} open of {leads.length} inquiries · newest first</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={load} disabled={loading}>
          <LuRefreshCw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} aria-hidden="true" /> Refresh
        </button>
      </div>

      {listInfo.truncated ? (
        <div className="crm-notice" role="note">
          <LuTriangleAlert aria-hidden="true" />
          <span>
            {listInfo.total !== null
              ? `Showing the newest ${leads.length} of ${listInfo.total} inquiries. Older inquiries are stored but not listed here.`
              : `Showing the newest ${leads.length} inquiries. The list is capped, so older inquiries may be stored but not listed here.`}
          </span>
        </div>
      ) : null}

      <div className="crm-chip-row" role="group" aria-label="Filter by lead type">
        <button type="button" className="crm-chip" aria-pressed={!type && !dueOnly} onClick={() => { setType(""); setDueOnly(false); }}>
          All <span className="crm-chip-count">{leads.length}</span>
        </button>
        {LEAD_TYPES.map((item) => (
          <button key={item.key} type="button" className="crm-chip" aria-pressed={type === item.key} onClick={() => setType(type === item.key ? "" : item.key)}>
            {item.label} <span className="crm-chip-count">{typeCounts[item.key]}</span>
          </button>
        ))}
        <button type="button" className="crm-chip" aria-pressed={dueOnly} onClick={() => setDueOnly((current) => !current)}>
          <LuCalendarClock aria-hidden="true" /> Follow-up due <span className="crm-chip-count">{dueCount}</span>
        </button>
      </div>

      <div className="card-surface lead-filter-row lead-filter-row--three">
        <SearchField label="Search inquiries" placeholder="Search name, email, phone, business, service, or message" value={query} onValueChange={setQuery} />
        <label className="form-field"><span className="sr-only">Filter by status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option>
            {STATUS_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.statuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="form-field"><span className="sr-only">Filter by service area</span>
          <select value={area} onChange={(event) => setArea(event.target.value)} aria-label="Filter by service area">
            <option value="">All service areas</option>
            <option value={MARKETING_AREA_FILTER}>Digital marketing: Google Ads, social, bundles ({areaCounts[MARKETING_AREA_FILTER]})</option>
            {SERVICE_AREAS.map((item) => (
              <option key={item.key} value={item.key}>{item.label} ({areaCounts[item.key]})</option>
            ))}
          </select>
        </label>
      </div>

      {error ? <div className="text-error" role="alert">{error}</div> : null}
      {notice ? <div className="text-success" role="status">{notice}</div> : null}

      <div className="card-surface overflow-hidden" role="region" aria-label="Leads table" tabIndex="0">
        <table className="table leads-table">
          <thead><tr><th>Name / business</th><th>Type</th><th>Source</th><th>Status</th><th>Received</th><th className="actions-head">Actions</th></tr></thead>
          <tbody>
            {visibleRows.map(({ lead, type: rowType, chips, due, contact, interestLabel }) => {
              const day = followUpDay(lead);
              return (
                <tr key={lead._id} className="table-row-hover">
                  <td className="lead-name-cell" data-label="Name / business">
                    <button type="button" className="lead-name-button" onClick={() => setSelectedId(String(lead._id))}>
                      {leadDisplayName(lead)}
                    </button>
                    <div className="row-sub">{lead.businessName || "No business name"}</div>
                    {contact.email ? <a className="subtle-link row-sub" href={`mailto:${contact.email}`}>{contact.email}</a> : null}
                    {contact.phone ? <a className="subtle-link row-sub" href={phoneHref(contact.phone)}>{contact.phone}</a> : null}
                    {/* The API defaults older leads to "email"; the badge only helps when a phone exists. */}
                    {contact.phone ? <PreferredBadge contact={contact} /> : null}
                    {isTestLead(lead) ? <div className="row-sub">Test lead · left out of the growth report</div> : null}
                  </td>
                  <td data-label="Type">
                    <div className="lead-type-cell">
                      <span className="badge">{leadTypeLabel(rowType)}</span>
                      <span className="row-sub">{serviceLabel(lead)}</span>
                      {interestLabel && interestLabel !== serviceLabel(lead) ? <span className="row-sub">Asked about: {interestLabel}</span> : null}
                    </div>
                  </td>
                  <td className="lead-source-cell" data-label="Source">
                    {chips.length
                      ? <AttributionChips chips={chips.filter((chip) => chip.kind !== "campaign")} />
                      : <span className="row-sub">Unknown</span>}
                  </td>
                  <td data-label="Status">
                    <div className="lead-status-cell">
                      <StatusBadge status={lead.status} />
                      <StatusSelect lead={lead} disabled={busyId === lead._id} onChange={(next) => void changeStatus(lead, next)} />
                      {day ? (
                        <span className={`lead-followup-flag${due ? " is-due" : ""}`}>
                          <LuCalendarClock aria-hidden="true" /> {due ? "Follow-up due" : "Follow up"} {formatDay(day)}
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td data-label="Received"><span className="lead-received">{formatLocalDateTime(lead.createdAt || lead.submittedAt, "Timestamp pending")}</span></td>
                  <td className="actions-cell" data-label="Actions">
                    <button type="button" className="icon-btn" onClick={() => setSelectedId(String(lead._id))} title="View details" aria-label={`View details for ${leadDisplayName(lead)}`}><LuEye aria-hidden="true" /></button>
                    {contact.email ? <a className="icon-btn" href={`mailto:${contact.email}`} title="Email lead" aria-label={`Email ${leadDisplayName(lead)}`}><LuMail aria-hidden="true" /></a> : null}
                    {contact.phone ? <a className="icon-btn" href={phoneHref(contact.phone)} title="Call lead" aria-label={`Call ${leadDisplayName(lead)}`}><LuPhone aria-hidden="true" /></a> : null}
                    {leadStatusMeta(lead).value !== "archived" ? <button type="button" className="icon-btn" onClick={() => void archive(lead)} disabled={busyId === lead._id} title="Archive lead" aria-label={`Archive ${leadDisplayName(lead)}`}><LuArchive aria-hidden="true" /></button> : null}
                  </td>
                </tr>
              );
            })}
            {!visibleRows.length ? <tr><td colSpan="6" className="empty-cell">{loading ? "Loading inquiries…" : "No inquiries match these filters."}</td></tr> : null}
          </tbody>
        </table>
      </div>
      {selected ? (
        <LeadDetails
          key={selected._id}
          lead={selected}
          busy={busyId === selected._id}
          onClose={closeDetails}
          onStatusChange={changeStatus}
          onSaveFollowUp={saveFollowUp}
        />
      ) : null}
    </div>
  );
}

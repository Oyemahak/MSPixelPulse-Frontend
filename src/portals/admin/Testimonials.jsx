import { useCallback, useEffect, useMemo, useState } from "react";
import { LuCheck, LuEyeOff, LuPencil, LuRefreshCw, LuTriangleAlert, LuX } from "react-icons/lu";

import { admin } from "@/lib/api.js";
import { formatLocalDateTime } from "@/lib/messageTime.js";
import "../css/crm.css";

const STATUS_META = {
  pending: { label: "Pending review", tone: "proposal" },
  approved: { label: "Published", tone: "won" },
  rejected: { label: "Rejected", tone: "spam" },
  unpublished: { label: "Unpublished", tone: "closed" },
};

const FILTERS = [
  { key: "", label: "All" },
  { key: "pending", label: "Pending review" },
  { key: "approved", label: "Published" },
  { key: "unpublished", label: "Unpublished" },
  { key: "rejected", label: "Rejected" },
];

const LIMITS = { name: 120, roleBusiness: 160, project: 160, text: 1200 };
const PUBLIC_FORM_PATH = "/share-your-experience";

function statusMeta(status) {
  return STATUS_META[status] || { label: status || "Pending review", tone: "closed" };
}

function EditForm({ item, saving, onCancel, onSave }) {
  const [form, setForm] = useState({ ...item.display });
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const id = `testimonial-edit-${item.id}`;

  return (
    <form
      className="testimonial-edit-form"
      onSubmit={(event) => { event.preventDefault(); onSave(form); }}
      aria-label={`Edit how the testimonial from ${item.display.name} is displayed`}
    >
      <label className="form-field" htmlFor={`${id}-name`}>
        <span className="form-label">Displayed name</span>
        <input id={`${id}-name`} value={form.name} maxLength={LIMITS.name} onChange={set("name")} required />
      </label>
      <label className="form-field" htmlFor={`${id}-role`}>
        <span className="form-label">Role or business</span>
        <input id={`${id}-role`} value={form.roleBusiness} maxLength={LIMITS.roleBusiness} onChange={set("roleBusiness")} required />
      </label>
      <label className="form-field is-wide" htmlFor={`${id}-project`}>
        <span className="form-label">Project (optional)</span>
        <input id={`${id}-project`} value={form.project} maxLength={LIMITS.project} onChange={set("project")} />
      </label>
      <label className="form-field is-wide" htmlFor={`${id}-text`}>
        <span className="form-label">Displayed testimonial</span>
        <textarea id={`${id}-text`} value={form.text} maxLength={LIMITS.text} onChange={set("text")} required />
      </label>
      <p className="crm-note is-wide">
        Edit only to fix typos, shorten, or format. Do not change what the person meant. Their original wording is kept below as the record.
      </p>
      <div className="testimonial-actions is-wide">
        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save display text"}</button>
        <button type="button" className="btn btn-outline" onClick={onCancel} disabled={saving}>Cancel editing</button>
      </div>
    </form>
  );
}

function TestimonialCard({ item, busy, onChange }) {
  const [editing, setEditing] = useState(false);
  const meta = statusMeta(item.status);
  const edited = item.display.text !== item.submitted.text
    || item.display.name !== item.submitted.name
    || item.display.roleBusiness !== item.submitted.roleBusiness
    || item.display.project !== item.submitted.project;
  const canPublish = item.consent.granted;

  async function saveDisplay(display) {
    const saved = await onChange(item, { display }, "Display text saved.");
    if (saved) setEditing(false);
  }

  return (
    <li className="card card-pad testimonial-card">
      <div className="testimonial-card-head">
        <div>
          <h3 className="card-title">{item.display.name || "Unnamed"}</h3>
          <div className="text-muted-xs">
            {item.display.roleBusiness || "No role or business"}
            {item.display.project ? ` · ${item.display.project}` : ""}
          </div>
        </div>
        <span className={`badge lead-status is-tone-${meta.tone}`}>{meta.label}</span>
      </div>

      {editing ? (
        <EditForm item={item} saving={busy} onCancel={() => setEditing(false)} onSave={saveDisplay} />
      ) : (
        <blockquote className="testimonial-quote">{item.display.text}</blockquote>
      )}

      <dl className="testimonial-meta">
        <div><dt>Submitted</dt><dd>{formatLocalDateTime(item.submittedAt, "Timestamp pending")}</dd></div>
        <div><dt>Publication consent</dt><dd>{item.consent.granted ? `Given ${formatLocalDateTime(item.consent.grantedAt, "")}`.trim() : "Not recorded"}</dd></div>
        {item.moderatedAt ? <div><dt>Last decision</dt><dd>{formatLocalDateTime(item.moderatedAt, "")}</dd></div> : null}
        <div><dt>On the public site</dt><dd>{item.published ? "Yes" : "No"}</dd></div>
      </dl>

      {edited ? (
        <details className="lead-attribution-raw">
          <summary>Show original submission</summary>
          <pre>{`${item.submitted.name}\n${item.submitted.roleBusiness}${item.submitted.project ? `\n${item.submitted.project}` : ""}\n\n${item.submitted.text}`}</pre>
        </details>
      ) : null}

      {!canPublish ? (
        <div className="crm-notice" role="note">
          <LuTriangleAlert aria-hidden="true" />
          <span>No publication consent is recorded for this testimonial, so it cannot be published.</span>
        </div>
      ) : null}

      {!editing ? (
        <div className="testimonial-actions">
          {item.status !== "approved" ? (
            <button type="button" className="btn btn-primary" disabled={busy || !canPublish} onClick={() => onChange(item, { status: "approved" }, "Testimonial approved and published.")}>
              <LuCheck aria-hidden="true" /> Approve and publish
            </button>
          ) : (
            <button type="button" className="btn btn-outline" disabled={busy} onClick={() => onChange(item, { status: "unpublished" }, "Testimonial unpublished.")}>
              <LuEyeOff aria-hidden="true" /> Unpublish from site
            </button>
          )}
          {item.status !== "rejected" && item.status !== "approved" ? (
            <button type="button" className="btn btn-outline" disabled={busy} onClick={() => onChange(item, { status: "rejected" }, "Testimonial rejected.")}>
              <LuX aria-hidden="true" /> Reject testimonial
            </button>
          ) : null}
          <button type="button" className="btn btn-outline" disabled={busy} onClick={() => setEditing(true)}>
            <LuPencil aria-hidden="true" /> Edit display text
          </button>
        </div>
      ) : null}
    </li>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  // "ready" | "storage-unavailable" | "not-deployed"
  const [storage, setStorage] = useState("ready");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await admin.testimonials();
      setItems(Array.isArray(data.items) ? data.items : []);
      setStorage("ready");
    } catch (requestError) {
      setItems([]);
      if (requestError?.data?.code === "TESTIMONIAL_STORAGE_UNAVAILABLE" || requestError?.status === 503) {
        setStorage("storage-unavailable");
      } else if (requestError?.status === 404) {
        setStorage("not-deployed");
      } else {
        setStorage("ready");
        setError(requestError?.message || "Testimonials could not be loaded.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const counts = useMemo(() => {
    const next = { "": items.length };
    for (const item of items) next[item.status] = (next[item.status] || 0) + 1;
    return next;
  }, [items]);

  const visible = useMemo(() => items.filter((item) => !filter || item.status === filter), [filter, items]);

  // Returns true when the change was saved; the list is updated from the server's record.
  async function change(item, patch, successMessage) {
    setBusyId(item.id);
    setError("");
    setNotice("");
    try {
      const data = await admin.updateTestimonial(item.id, patch);
      if (data?.item) setItems((current) => current.map((entry) => (entry.id === item.id ? data.item : entry)));
      else await load();
      setNotice(successMessage);
      return true;
    } catch (requestError) {
      setError(requestError?.message || "The change could not be saved.");
      return false;
    } finally {
      setBusyId("");
    }
  }

  return (
    <div className="page-shell space-stack">
      <div className="page-header">
        <div>
          <div className="text-muted-xs">Client words, published only with consent and your approval</div>
          <h2 className="page-title">Testimonials</h2>
          <p className="text-muted">
            Clients submit at <a className="subtle-link" href={PUBLIC_FORM_PATH} target="_blank" rel="noreferrer">{PUBLIC_FORM_PATH}</a>.
            {" "}Send that link to a client yourself; the site never emails clients automatically.
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={load} disabled={loading}>
          <LuRefreshCw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} aria-hidden="true" /> Refresh
        </button>
      </div>

      {storage === "storage-unavailable" ? (
        <div className="card card-pad crm-empty" role="alert">
          <h3 className="card-title">Testimonial storage is not available</h3>
          <p className="text-muted">
            The API could not read the SiteContent sheet, so no testimonials can be listed or changed right now. Nothing was lost or published.
            Check that the backend Google Sheets connection is healthy, then refresh.
          </p>
        </div>
      ) : null}

      {storage === "not-deployed" ? (
        <div className="card card-pad crm-empty" role="alert">
          <h3 className="card-title">Testimonial storage is not configured on this API</h3>
          <p className="text-muted">
            The API this portal is connected to does not have the testimonial routes yet. Deploy the matching backend release, then refresh.
          </p>
        </div>
      ) : null}

      {error ? <div className="text-error" role="alert">{error}</div> : null}
      {notice ? <div className="text-success" role="status">{notice}</div> : null}

      {storage === "ready" ? (
        <>
          <div className="crm-chip-row" role="group" aria-label="Filter by testimonial status">
            {FILTERS.map((item) => (
              <button key={item.key || "all"} type="button" className="crm-chip" aria-pressed={filter === item.key} onClick={() => setFilter(item.key)}>
                {item.label} <span className="crm-chip-count">{counts[item.key] || 0}</span>
              </button>
            ))}
          </div>

          {visible.length ? (
            <ul className="testimonial-list">
              {visible.map((item) => (
                <TestimonialCard key={item.id} item={item} busy={busyId === item.id} onChange={change} />
              ))}
            </ul>
          ) : (
            <div className="card card-pad crm-empty">
              <p className="empty-note">
                {loading
                  ? "Loading testimonials…"
                  : items.length
                    ? "No testimonials have this status."
                    : "No testimonials have been submitted yet. Nothing is shown on the public site until a client submits one and you approve it."}
              </p>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

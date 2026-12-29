import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { academyRequest } from "@/lib/api.js";
import Meta from "@/components/Meta.jsx";

export function AcademyPasswordSetup() {
  const [token] = useState(() => window.location.hash.slice(1));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname);
  }, []);
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = form.get("password");
    if (password !== form.get("confirm")) { setError("The passwords do not match."); return; }
    setError(""); setBusy(true);
    try {
      await academyRequest("/academy/set-password", { method: "POST", body: { token, password } });
      setSaved(true);
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }
  return <section className="container-edge stack py-12">
    <Meta title="Set your Academy password" robots="noindex, nofollow, noarchive" />
    <h1>Set your Academy password</h1>
    {saved ? <div className="stack"><p role="status">Your password is ready.</p><Link to="/login" reloadDocument className="btn btn-primary">Sign in</Link></div> :
      !/^[a-f0-9]{64}$/.test(token) ? <p>Ask Academy staff for a new setup link.</p> :
      <form className="card card-pad-lg form-narrow stack" onSubmit={submit}>
        {["password","confirm"].map((name) => <label key={name} className="form-field">
          <span className="form-label">{name === "password" ? "New password" : "Type it again"}</span>
          <input className="form-input" name={name} type="password" autoComplete="new-password" required minLength={12} maxLength={72} /></label>)}
        <small>Use at least 12 characters.</small>
        <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save password"}</button>
      </form>}
    {error && <p role="alert">{error}</p>}
  </section>;
}

export function VerifyAcademyCertificate() {
  const [query] = useSearchParams();
  const code = query.get("code") || "";
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!/^[a-f0-9]{32}$/.test(code)) return;
    let active = true;
    academyRequest("/academy/certificates/verify/" + code)
      .then(({ certificate }) => { if (active) setResult(certificate); })
      .catch((error) => { if (active) setResult({ missing: error.status === 404, unavailable: error.status !== 404 }); });
    return () => { active = false; };
  }, [code]);
  return <section className="container-edge stack py-12">
    <Meta title="Verify an Academy certificate" robots="noindex, nofollow, noarchive" />
    <h1>Verify an Academy certificate</h1>
    {!code ? <p>Scan the QR code on the certificate to check it.</p> :
      !/^[a-f0-9]{32}$/.test(code) || result?.missing ? <p>Certificate not found.</p> :
      result?.unavailable ? <p>Verification is temporarily unavailable. Try again later.</p> :
      result ? <dl className="card card-pad-lg stack">
        <dt>Status</dt><dd>{result.revoked_at ? "Revoked" : "Valid"}</dd>
        <dt>Certificate number</dt><dd>{result.number}</dd>
        <dt>Course</dt><dd>{result.course_title}</dd>
        {result.completed_minutes > 0 && <><dt>Training hours</dt><dd>{Number((result.completed_minutes / 60).toFixed(2))}</dd></>}
        <dt>Completion date</dt><dd>{result.completed_at.slice(0, 10)}</dd>
      </dl> : <p role="status">Checking certificate…</p>}
    <p>MSPixelPulse Academy issues private certificates of completion.</p>
  </section>;
}

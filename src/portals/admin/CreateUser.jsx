import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, UserRoundPlus } from "lucide-react";
import { admin, academyRequest } from "@/lib/api.js";

export default function CreateUser({ studentOnly = false, tutorOnly = false, onChooseAccount }) {
  const academyRole = studentOnly ? "student" : tutorOnly ? "tutor" : null;
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: academyRole || "client", status: "active",
  });
  const [err, setErr] = useState(""); 
  const [saving, setSaving] = useState(false);
  const [student, setStudent] = useState(null);
  const [link, setLink] = useState("");

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (saving) return;
    setErr("");
    setSaving(true);
    try {
      const password = academyRole ? Array.from(crypto.getRandomValues(new Uint8Array(24)), (byte) => byte.toString(16).padStart(2, "0")).join("") : form.password;
      const { user } = await admin.createUser({ ...form, password });
      if (academyRole) {
        setForm((current) => ({ ...current, password: "" }));
        setStudent(user);
        const setup = await academyRequest("/academy/accounts/" + encodeURIComponent(user._id) + "/setup-link", { method: "POST", body: {} });
        setLink(setup.url);
      } else {
        nav(`/admin/users/${user._id}`, { replace: true });
      }
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={onChooseAccount ? "stack academy-inline-account" : "page-shell stack"}>
      {academyRole && !onChooseAccount && <div><Link className="btn btn-outline" to="/admin/training">
        <ArrowLeft size={17} aria-hidden="true" /> Academy
      </Link></div>}
      {!onChooseAccount && <div className="page-header">
        <h2 className="page-title">{academyRole ? "Add " + academyRole : "Create user"}</h2>
      </div>}

      {student ? <section className="card card-pad-lg stack form-narrow">
        <p role="status">{student.name}’s account was created.</p>
        {link ? <>
          <p>Share this private link so they can choose a password. It expires in 24 hours.</p>
          <input className="form-input" aria-label="Private setup link" value={link} readOnly onFocus={(event) => event.currentTarget.select()} />
        </> : <p>Open the account directory to retry creating a password setup link.</p>}
        {err && <p role="alert">{err}</p>}
        <div className="flex flex-wrap gap-2">
          {onChooseAccount ? <button className="btn btn-primary" type="button" onClick={() => onChooseAccount(student)}>Use this student</button> :
            <Link className="btn btn-primary" to="/admin/training">Go to courses</Link>}
          <Link className="btn btn-outline" to={`/admin/users/${student._id}`}>Open profile</Link>
        </div>
      </section> : <form onSubmit={submit} className="card card-pad-lg form-narrow stack">
        {err && <div className="text-error" role="alert">{err}</div>}

        <label className="form-field">
          <div className="form-label">Full name</div>
          <input className="form-input" value={form.name} onChange={set("name")} autoComplete="off" required maxLength={120} />
        </label>

        <label className="form-field">
          <div className="form-label">Email</div>
          <input className="form-input" type="email" value={form.email} onChange={set("email")} autoComplete="off" required />
        </label>

        {!academyRole && <label className="form-field">
          <span className="form-label">Password</span>
          <input className="form-input" type="password" value={form.password} onChange={set("password")} autoComplete="new-password" minLength={8} maxLength={72} required />
        </label>}

        {!academyRole && <div className="form-grid-2">
          <label className="form-field">
            <div className="form-label">Role</div>
            <select className="form-input bg-transparent" value={form.role} onChange={set("role")}>
              <option value="client">Client</option>
              <option value="developer">Developer</option>
              <option value="tutor">Tutor</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <label className="form-field">
            <div className="form-label">Status</div>
            <select className="form-input bg-transparent" value={form.status} onChange={set("status")}>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </label>
        </div>}

        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {academyRole && <UserRoundPlus size={18} aria-hidden="true" />}
            {saving ? "Creating…" : academyRole ? "Create " + academyRole : "Create user"}
          </button>
        </div>
      </form>}
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, UserRoundPlus } from "lucide-react";
import { admin } from "@/lib/api.js";

export default function CreateUser({ studentOnly = false }) {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: studentOnly ? "student" : "client", status: "active",
  });
  const [err, setErr] = useState(""); 
  const [saving, setSaving] = useState(false);
  const [student, setStudent] = useState(null);

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (saving) return;
    setErr("");
    setSaving(true);
    try {
      const { user } = await admin.createUser(studentOnly ? { ...form, role: "student" } : form);
      if (studentOnly) {
        setForm((current) => ({ ...current, password: "" }));
        setStudent(user);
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
    <div className="page-shell stack">
      {studentOnly && <div><Link className="btn btn-outline" to="/admin/training">
        <ArrowLeft size={17} aria-hidden="true" /> Academy
      </Link></div>}
      <div className="page-header">
        <h2 className="page-title">{studentOnly ? "Add student" : "Create user"}</h2>
      </div>

      {student ? <section className="card card-pad-lg stack form-narrow">
        <p role="status">{student.name} can now sign in.</p>
        <p>Enroll them in a published course to give them access.</p>
        <div className="flex flex-wrap gap-2">
          <Link className="btn btn-primary" to="/admin/training">Go to courses</Link>
          <Link className="btn btn-outline" to={`/admin/users/${student._id}`}>Open profile</Link>
        </div>
      </section> : <form onSubmit={submit} className="card card-pad-lg form-narrow">
        {err && <div className="text-error" role="alert">{err}</div>}

        <label className="form-field">
          <div className="form-label">Full name</div>
          <input className="form-input" value={form.name} onChange={set("name")} autoComplete="off" required maxLength={120} />
        </label>

        <label className="form-field">
          <div className="form-label">Email</div>
          <input className="form-input" type="email" value={form.email} onChange={set("email")} autoComplete="off" required />
        </label>

        <label className="form-field">
          <div className="form-label">{studentOnly ? "Initial password" : "Password"}</div>
          <input className="form-input" type="password" value={form.password} onChange={set("password")}
            autoComplete="new-password" minLength={8} maxLength={72} required />
          {studentOnly && <small className="text-muted">Share it privately with the student.</small>}
        </label>

        {!studentOnly && <div className="form-grid-2">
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
            {studentOnly && <UserRoundPlus size={18} aria-hidden="true" />}
            {saving ? "Creating…" : studentOnly ? "Create student" : "Create user"}
          </button>
        </div>
      </form>}
    </div>
  );
}

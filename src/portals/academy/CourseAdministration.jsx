import { useState } from "react";
import { academyRequest, admin, portalErrorMessage } from "@/lib/api.js";

function MembershipForm({ courseId }) {
  const [kind, setKind] = useState("enrollments");
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState(null);
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  async function search(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    setMatches(null);
    setSelected("");
    try {
      const { users } = await admin.users(query.trim());
      const results = users.filter((user) => user.status === "active" && user.accountStatus === "active" &&
        (kind === "enrollments" ? user.role === "student" : ["tutor", "admin"].includes(user.role)));
      setMatches(results);
      if (!results.length) setFeedback("No matching active accounts found.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "account search"));
    } finally {
      setBusy(false);
    }
  }

  async function assign(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      await academyRequest(`/academy/courses/${courseId}/${kind}`, {
        method: "PUT", body: { userId: selected },
      });
      const person = matches.find((user) => user._id === selected);
      setFeedback(kind === "enrollments" ? `${person.name} is enrolled.` : `${person.name} is assigned as tutor.`);
      setSelected("");
      setMatches(null);
      setQuery("");
    } catch (failure) {
      setError(portalErrorMessage(failure, "course membership"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card card-pad-lg stack" aria-labelledby="academy-members-heading">
      <h3 id="academy-members-heading" className="text-lg font-semibold">Course members</h3>
      <form className="stack" onSubmit={search}>
        <label className="form-field">
          <span className="form-label">Membership</span>
          <select className="form-input" value={kind} disabled={busy} onChange={(event) => {
            setKind(event.target.value); setMatches(null); setSelected(""); setFeedback(""); setError("");
          }}>
            <option value="enrollments">Enroll a student</option>
            <option value="tutors">Assign a tutor</option>
          </select>
        </label>
        <label className="form-field">
          <span className="form-label">Find an account by name or email</span>
          <input type="search" required value={query} disabled={busy} className="form-input"
            onChange={(event) => { setQuery(event.target.value); setMatches(null); setSelected(""); }} />
        </label>
        <div><button className="btn btn-outline" disabled={busy}>Find account</button></div>
      </form>
      {Boolean(matches?.length) && (
        <form className="stack" onSubmit={assign}>
          <label className="form-field">
            <span className="form-label">Matching accounts</span>
            <select className="form-input" value={selected} required disabled={busy}
              onChange={(event) => setSelected(event.target.value)}>
              <option value="">Choose an account</option>
              {matches.map((user) => <option key={user._id} value={user._id}>{user.name} ({user.email})</option>)}
            </select>
          </label>
          <div><button className="btn btn-primary" disabled={busy || !selected}>
            {kind === "enrollments" ? "Enroll student" : "Assign tutor"}
          </button></div>
        </form>
      )}
      {feedback && <p role="status">{feedback}</p>}
      {error && <p role="alert" className="text-error">{error}</p>}
    </section>
  );
}

export default function CourseAdministration({ course, role, onChange }) {
  const [status, setStatus] = useState(course.status);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  async function update(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      const result = await academyRequest(`/academy/courses/${course.id}/status`, {
        method: "PATCH", body: { status },
      });
      onChange(result.course);
      setFeedback("Course status saved.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "course"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="card card-pad-lg stack" onSubmit={update}>
        <label className="form-field">
          <span className="form-label">Course status</span>
          <select value={status} className="form-input" disabled={busy} onChange={(event) => setStatus(event.target.value)}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <small>Enrolled students can open published courses.</small>
        <div><button className="btn btn-primary" disabled={busy || status === course.status}>
          {busy ? "Saving…" : "Save course status"}
        </button></div>
        {error && <p role="alert" className="text-error">{error}</p>}
        {feedback && <p role="status">{feedback}</p>}
      </form>
      {role === "admin" && <MembershipForm courseId={course.id} />}
    </>
  );
}

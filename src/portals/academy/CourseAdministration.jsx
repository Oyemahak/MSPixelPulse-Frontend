import AcademyRichText from "./AcademyRichText.jsx";
import { useEffect, useState } from "react";
import { MessageSquareHeart, Settings2, UserRoundPlus, Users } from "lucide-react";
import CreateUser from "../admin/CreateUser.jsx";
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
      <h3 id="academy-members-heading" className="academy-icon-heading text-lg font-semibold"><Users size={19} aria-hidden="true" /> Course members</h3>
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
      {kind === "enrollments" && <details className="academy-disclosure">
        <summary><UserRoundPlus size={17} aria-hidden="true" /> New student profile</summary>
        <CreateUser studentOnly onChooseAccount={(account) => {
          setMatches([account]);
          setSelected(account._id);
          setFeedback("Student selected. Confirm enrollment below.");
        }} />
      </details>}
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

function CourseDetails({ course, onChange }) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const { title, descriptionHtml, coverUrl, progressionMode, requireAllLessons, requireAllAssignments, certificateEnabled, suggestInEmail, quizFeedback, learningMode } = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const result = await academyRequest(`/academy/courses/${course.id}`, {
        method: "PUT",
        body: { title, descriptionHtml, coverUrl, progressionMode, quizFeedback, learningMode, requireAllLessons: Boolean(requireAllLessons), requireAllAssignments: Boolean(requireAllAssignments), certificateEnabled: Boolean(certificateEnabled), slug: course.slug, visibility: suggestInEmail ? "public" : "private" },
      });
      onChange(result.course);
      setMessage("Course details saved.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "course details"));
    } finally {
      setSaving(false);
    }
  }

  return <details className="card card-pad-lg academy-disclosure">
    <summary><span className="academy-icon-heading"><Settings2 size={18} aria-hidden="true" /> Edit course details</span></summary>
    <form className="stack" onSubmit={save}>
      <label className="form-field"><span className="form-label">Course title</span>
        <input className="form-input" name="title" defaultValue={course.title} required maxLength={160} />
      </label>
      <AcademyRichText label="Description" name="descriptionHtml" initialHtml={course.descriptionHtml} initialText={course.description}
        draft={course.status !== "archived" ? { kind: "course", courseId: course.id, topic: course.title } : undefined} />
      <label className="form-field"><span className="form-label">Cover image HTTPS address</span>
        <input type="url" className="form-input" name="coverUrl" defaultValue={course.coverUrl || ""} /></label>
      <label className="form-field"><span className="form-label">Open the next lesson</span>
        <select className="form-input" name="progressionMode" defaultValue={course.progressionMode || "free"}>
          <option value="free">Anytime</option>
          <option value="lesson">After marking a lesson complete</option>
          <option value="assignment">After submitting the lesson quiz</option>
          <option value="module">After completing the previous module</option>
        </select>
      </label>
      <label className="form-field"><span className="form-label">Student experience</span>
        <select className="form-input" name="learningMode" defaultValue={course.learningMode || "standard"}>
          <option value="standard">Standard — lessons, materials, quizzes and homework</option>
          <option value="guided">Guided Learning — presentation, quick quiz, celebration</option>
        </select>
        <small>Guided Learning shows students one presentation and one friendly quiz per lesson. Files, notes and written homework stay with staff, and new lessons stay private drafts until you release them.</small>
      </label>
      <label className="form-field"><span className="form-label">What students see after a quiz</span>
        <select className="form-input" name="quizFeedback" defaultValue={course.quizFeedback || "scored"}>
          <option value="completion">Friendly check — answers and explanations, no marks</option>
          <option value="scored">Score, points and explanations</option>
        </select>
        <small>Scores are always saved for tutors. A friendly check never fails a student or blocks the next lesson.</small>
      </label>
      <fieldset className="academy-studio-checks"><legend>Certificate requirements</legend>
        {[["certificateEnabled","Enable certificates"],["requireAllLessons","Require all lessons"],["requireAllAssignments","Require all practical work"]]
          .map(([key,label]) => <label key={key}><input type="checkbox" name={key} defaultChecked={course[key] ?? true} />{label}</label>)}
      </fieldset>
      <fieldset className="academy-studio-checks"><legend>Recommendations</legend>
        <label><input type="checkbox" name="suggestInEmail" defaultChecked={course.visibility === "public"} /> Suggest this course in certificate emails to enrolled students</label>
      </fieldset>
      <div><button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save details"}</button></div>
      {error && <p role="alert" className="text-error">{error}</p>}
      {message && <p role="status">{message}</p>}
    </form>
  </details>;
}

const feelingLabels = { loved: "I really enjoyed it", helpful: "It was very helpful", practice: "I’d like a little more practice" };
const sessionLabels = { excited: "Yes, I’m ready", looking_forward: "Looking forward to it", question: "I have a question first" };

// What students chose to share after finishing a lesson. It is optional, private and never sent to an AI service.
function StudentFeedback({ courseId }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    academyRequest("/academy/courses/" + courseId + "/feedback").then(({ feedback }) => { if (active) setItems(feedback); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "student feedback")); });
    return () => { active = false; };
  }, [courseId]);
  const count = (key, value) => items.filter((item) => item[key] === value).length;
  return <details className="card card-pad-lg academy-disclosure">
    <summary><span className="academy-icon-heading"><MessageSquareHeart size={18} aria-hidden="true" /> Student feedback
      {items?.length ? " (" + items.length + ")" : ""}</span></summary>
    <div className="stack">
      {error && <p role="alert" className="text-error">{error}</p>}
      {!items && !error && <p role="status">Loading feedback…</p>}
      {items?.length === 0 && <p>No feedback yet. Students may share how a lesson felt after they finish it.</p>}
      {items?.length > 0 && <>
        <p className="text-muted">{Object.entries(feelingLabels).filter(([id]) => count("feeling", id)).map(([id, label]) => label + ": " + count("feeling", id)).join(" · ") || "No lesson ratings yet"}
          {items.some((item) => item.nextSession === "question") ? " · " + count("nextSession", "question") + " with a question for you" : ""}</p>
        <ul className="academy-feedback-list">{items.map((item) => <li key={item.lessonId + item.studentId}>
          <strong>{item.studentName}</strong> <span className="text-muted">· {item.lessonTitle} · {new Date(item.updatedAt).toLocaleDateString()}</span>
          <p>{[feelingLabels[item.feeling], sessionLabels[item.nextSession] && "Next session: " + sessionLabels[item.nextSession]].filter(Boolean).join(" · ") || "Left a note"}</p>
          {item.note && <blockquote>{item.note}</blockquote>}
        </li>)}</ul>
      </>}
    </div>
  </details>;
}

export default function CourseAdministration({ course, role, onChange, onDuplicate }) {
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
      <CourseDetails course={course} onChange={onChange} />
      <StudentFeedback courseId={course.id} />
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
      <div><button type="button" className="btn btn-outline" disabled={busy} onClick={async () => {
        setBusy(true); setError("");
        try { onDuplicate((await academyRequest("/academy/courses/" + course.id + "/duplicate", { method:"POST", body:{} })).course); }
        catch (failure) { setError(portalErrorMessage(failure, "course copy")); }
        finally { setBusy(false); }
      }}>Duplicate lesson and assignment content</button></div>
      {role === "admin" && <MembershipForm courseId={course.id} />}
    </>
  );
}

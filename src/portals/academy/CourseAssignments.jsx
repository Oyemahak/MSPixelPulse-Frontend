import { useEffect, useState } from "react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";

const outcomes = {
  submitted: "Submitted for review",
  needs_revision: "Revision requested",
  graded: "Graded",
};

function AssignmentForm({ path, onCreated }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, instructions, maxMarks } = Object.fromEntries(new FormData(form));
    setSaving(true);
    setError("");
    try {
      const created = await academyRequest(path, {
        method: "POST", body: { title, instructions, maxMarks: Number(maxMarks) },
      });
      form.reset();
      onCreated(created);
    } catch (failure) {
      setError(portalErrorMessage(failure, "assignment"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <details>
      <summary className="cursor-pointer py-3 font-semibold">Add an assignment</summary>
      <form className="stack" onSubmit={create}>
        <label className="form-field">
          <span className="form-label">Assignment title</span>
          <input className="form-input" name="title" required maxLength={160} />
        </label>
        <label className="form-field">
          <span className="form-label">Instructions</span>
          <textarea className="form-input" name="instructions" required maxLength={12000} rows={4} />
        </label>
        <label className="form-field">
          <span className="form-label">Maximum marks</span>
          <input className="form-input" name="maxMarks" type="number" required min={1} max={10000} step={1} />
        </label>
        {error && <p role="alert" className="text-error">{error}</p>}
        <div><button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Adding assignment…" : "Add assignment"}
        </button></div>
      </form>
    </details>
  );
}

function AnswerForm({ path, draft, previousAttempt, onSaved }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const submitting = event.nativeEvent.submitter?.value === "submit";
    const answer = new FormData(event.currentTarget).get("answer");
    setSaving(true);
    setError("");
    try {
      await academyRequest(path + (submitting ? "/submit" : "/draft"), {
        method: "PUT",
        body: { answer, previousAttempt: previousAttempt?.id ?? null, revision: draft?.revision ?? null },
      });
      onSaved(submitting ? "Assignment submitted." : "Draft saved.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "assignment answer"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="stack" onSubmit={save}>
      <label className="form-field">
        <span className="form-label">Your answer</span>
        <textarea className="form-input" name="answer" defaultValue={draft?.draft_text ?? previousAttempt?.answer ?? ""}
          maxLength={30000} required rows={6} />
      </label>
      {error && <p className="text-error" role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-outline" value="draft" type="submit" formNoValidate disabled={saving}>Save draft</button>
        <button className="btn btn-primary" value="submit" type="submit" disabled={saving}>Submit answer</button>
      </div>
      {saving && <p role="status">Saving your answer…</p>}
    </form>
  );
}

function ReviewForm({ path, maxMarks, onSaved }) {
  const [outcome, setOutcome] = useState("graded");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const graded = outcome === "graded";

  async function review(event) {
    event.preventDefault();
    const { score, feedback } = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      await academyRequest(path, {
        method: "PATCH", body: { status: outcome, score: graded ? Number(score) : null, feedback },
      });
      onSaved(graded ? "Grade saved." : "Revision requested.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "assignment review"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="stack" onSubmit={review}>
      <label className="form-field">
        <span className="form-label">Review outcome</span>
        <select className="form-input" value={outcome} onChange={(event) => setOutcome(event.target.value)}>
          <option value="graded">Give a grade</option>
          <option value="needs_revision">Request a revision</option>
        </select>
      </label>
      {graded && <label className="form-field">
        <span className="form-label">Marks out of {maxMarks}</span>
        <input className="form-input" name="score" type="number" min={0} max={maxMarks} step={1} required />
      </label>}
      <label className="form-field">
        <span className="form-label">Feedback {graded ? "(optional)" : ""}</span>
        <textarea className="form-input" name="feedback" maxLength={12000} required={!graded} rows={3} />
      </label>
      {error && <p className="text-error" role="alert">{error}</p>}
      <div><button className="btn btn-primary" type="submit" disabled={saving}>
        {saving ? "Saving review…" : "Save review"}
      </button></div>
    </form>
  );
}

function AssignmentDetail({ path, result, student, onSaved }) {
  const { assignment, attempts, draft } = result;
  const latest = student ? attempts.reduce((current, item) =>
    !current || item.attempt > current.attempt ? item : current, null) : null;
  const canAnswer = student && (!latest || latest.status === "needs_revision");

  return (
    <div className="stack">
      <h4 className="font-semibold break-words">{assignment.title}</h4>
      <p className="whitespace-pre-wrap break-words">{assignment.instructions}</p>
      <p>Maximum marks {assignment.max_marks}</p>
      {canAnswer && <AnswerForm path={path} draft={draft} previousAttempt={latest} onSaved={onSaved} />}
      {attempts.length > 0 && (
        <ul className="stack" aria-label="Submission history">
          {attempts.map((attempt) => (
            <li key={attempt.id} className="card card-pad-lg stack">
              <h5 className="font-semibold">Attempt {attempt.attempt} · {outcomes[attempt.status]}</h5>
              {!student && <p className="break-words">Student ID {attempt.student_id}</p>}
              <p className="whitespace-pre-wrap break-words">{attempt.answer}</p>
              {attempt.score !== null && <p>Grade {attempt.score} / {assignment.max_marks}</p>}
              {attempt.feedback && <p className="whitespace-pre-wrap break-words">{attempt.feedback}</p>}
              {!student && attempt.status === "submitted" && (
                <ReviewForm path={path + "/attempts/" + attempt.id} maxMarks={assignment.max_marks} onSaved={onSaved} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function CourseAssignments({ courseId, role }) {
  const [list, setList] = useState(null);
  const [listError, setListError] = useState("");
  const [listVersion, setListVersion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailError, setDetailError] = useState("");
  const [detailVersion, setDetailVersion] = useState(0);
  const [message, setMessage] = useState("");
  const path = "/academy/courses/" + courseId + "/assignments";
  const detailPath = selected ? path + "/" + selected : null;

  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ assignments }) => {
      if (active) setList(assignments);
    }).catch((failure) => {
      if (active) setListError(portalErrorMessage(failure, "assignment list"));
    });
    return () => { active = false; };
  }, [path, listVersion]);

  useEffect(() => {
    if (!detailPath) return;
    let active = true;
    academyRequest(detailPath).then((result) => {
      if (active) setDetail(result);
    }).catch((failure) => {
      if (active) setDetailError(portalErrorMessage(failure, "assignment"));
    });
    return () => { active = false; };
  }, [detailPath, detailVersion]);

  function reloadDetail() {
    setDetail(null);
    setDetailError("");
    setDetailVersion((version) => version + 1);
  }

  function open(id) {
    setSelected(id);
    setMessage("");
    reloadDetail();
  }

  function afterSave(confirmation) {
    setMessage(confirmation);
    reloadDetail();
  }

  return (
    <section className="card card-pad-lg stack" aria-labelledby="academy-assignments-heading">
      <h3 id="academy-assignments-heading" className="text-lg font-semibold">Assignments</h3>
      {listError ? (
        <div>
          <p className="text-error" role="alert">{listError}</p>
          <button className="btn btn-outline" type="button" onClick={() => {
            setListError("");
            setListVersion((version) => version + 1);
          }}>Retry assignment list</button>
        </div>
      ) : list === null ? <p role="status">Loading assignments…</p> : (
        <>
          {list.length ? (
            <ul className="flex flex-wrap gap-2">
              {list.map((item) => <li key={item.id} className="min-w-0 max-w-full">
                <button className="btn btn-outline whitespace-normal break-words" type="button"
                  aria-pressed={selected === item.id} onClick={() => open(item.id)}>{item.title}</button>
              </li>)}
            </ul>
          ) : <p>No assignments yet.</p>}
          {role !== "student" && <AssignmentForm path={path} onCreated={(item) => {
            setList((items) => [...items, item]);
            open(item.id);
            setMessage("Assignment added.");
          }} />}
        </>
      )}
      <span role="status">{message}</span>
      {detailError && <div>
        <p className="text-error" role="alert">{detailError}</p>
        <button className="btn btn-outline" type="button" onClick={reloadDetail}>Retry assignment</button>
      </div>}
      {detailPath && !detail && !detailError && <p role="status">Loading assignment…</p>}
      {detail && <AssignmentDetail path={detailPath} result={detail} student={role === "student"} onSaved={afterSave} />}
    </section>
  );
}

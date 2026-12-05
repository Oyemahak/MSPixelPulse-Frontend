import { useEffect, useState } from "react";
import AcademyRichText, { AcademyFormatted } from "./AcademyRichText.jsx";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";

const outcomes = {
  submitted: "Submitted for review",
  needs_revision: "Needs more practice",
  graded: "Completed",
  completed: "Completed",
};

function AssignmentForm({ path, courseId, onCreated, item, lessons = [] }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editorKey, setEditorKey] = useState(0);

  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, instructionsHtml, maxMarks, lessonId } = Object.fromEntries(new FormData(form));
    setSaving(true);
    setError("");
    try {
      const created = await academyRequest(path, {
        method: item ? "PATCH" : "POST", body: { title, instructionsHtml, maxMarks: maxMarks ? Number(maxMarks) : null, lessonId: lessonId || null },
      });
      if (!item) {
        form.reset();
        setEditorKey((key) => key + 1);
      }
      onCreated(created);
    } catch (failure) {
      setError(portalErrorMessage(failure, "assignment"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <details>
      <summary className="cursor-pointer py-3 font-semibold">{item ? "Edit homework" : "Add homework"}</summary>
      <form className="stack" onSubmit={create}>
        <label className="form-field">
          <span className="form-label">Assignment title</span>
          <input className="form-input" name="title" required maxLength={160} defaultValue={item?.title} />
        </label>
        <AcademyRichText key={editorKey} label="Instructions" name="instructionsHtml" initialHtml={item?.instructionsHtml}
          initialText={item?.instructions} draft={{ kind: "assignment", courseId }} />
        {!item && lessons.length > 0 && <label className="form-field"><span className="form-label">Lesson (optional)</span>
          <select className="form-input" name="lessonId" defaultValue="">
            <option value="">Course homework</option>
            {lessons.map(({id,title}) => <option key={id} value={id}>{title}</option>)}
          </select></label>}
        {!item && <label className="form-field"><span className="form-label">Maximum marks (optional)</span>
          <input className="form-input" name="maxMarks" type="number" min={1} max={10000} step={1} />
        </label>}
        {error && <p role="alert" className="text-error">{error}</p>}
        <div><button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : item ? "Save homework" : "Add homework"}
        </button></div>
      </form>
    </details>
  );
}

function AnswerForm({ path, draft, previousAttempt, onSaved, attachments }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const submitting = event.nativeEvent.submitter?.value === "submit";
    const answerHtml = new FormData(event.currentTarget).get("answerHtml");
    setSaving(true);
    setError("");
    try {
      await academyRequest(path + (submitting ? "/submit" : "/draft"), {
        method: "PUT",
        body: { answerHtml, previousAttempt: previousAttempt?.id ?? null, revision: draft?.revision ?? null },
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
      <AcademyRichText simple label="Your answer" name="answerHtml"
        initialHtml={draft?.draft_html ?? previousAttempt?.answer_html}
        initialText={draft?.draft_text ?? previousAttempt?.answer} />
      <AssignmentFiles path={path} attachments={attachments} canUpload />
      {error && <p className="text-error" role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-outline" value="draft" type="submit" formNoValidate disabled={saving}>Save draft</button>
        <button className="btn btn-primary" value="submit" type="submit" disabled={saving}>Submit My Work</button>
      </div>
      {saving && <p role="status">Saving your answer…</p>}
    </form>
  );
}

function ReviewForm({ path, maxMarks, courseId, topic, onSaved }) {
  const [outcome, setOutcome] = useState(maxMarks ? "graded" : "completed");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const graded = outcome === "graded";

  async function review(event) {
    event.preventDefault();
    const { score, feedbackHtml } = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      await academyRequest(path, {
        method: "PATCH", body: { status: outcome, score: graded ? Number(score) : null, feedbackHtml },
      });
      onSaved(graded ? "Grade saved." : outcome === "completed" ? "Marked complete." : "More practice requested.");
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
          <option value="completed">Mark completed</option>
          {maxMarks && <option value="graded">Give a grade</option>}
          <option value="needs_revision">Request a revision</option>
        </select>
      </label>
      {graded && <label className="form-field">
        <span className="form-label">Marks out of {maxMarks}</span>
        <input className="form-input" name="score" type="number" min={0} max={maxMarks} step={1} required />
      </label>}
      <AcademyRichText simple label="Feedback" name="feedbackHtml" draft={{ kind: "feedback", courseId, topic }} />
      {error && <p className="text-error" role="alert">{error}</p>}
      <div><button className="btn btn-primary" type="submit" disabled={saving}>
        {saving ? "Saving review…" : "Save review"}
      </button></div>
    </form>
  );
}

function PracticeConfirmation({ path, students, onSaved }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!students.length) return null;

  async function submit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      await academyRequest(path + "/confirm-practice", { method: "POST", body });
      onSaved("Practical work marked complete.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "practical work"));
    } finally {
      setBusy(false);
    }
  }

  return <details className="academy-disclosure">
    <summary>Confirm practical work</summary>
    <form className="stack" onSubmit={submit}>
      <label className="form-field"><span className="form-label">Student</span>
        <select className="form-input" name="studentId" defaultValue="" required>
          <option value="" disabled>Choose a student</option>
          {students.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <AcademyRichText simple label="Feedback (optional)" name="feedbackHtml" />
      <div><button className="btn btn-primary" type="submit" disabled={busy}>Mark complete</button></div>
      {error && <p role="alert" className="text-error">{error}</p>}
    </form>
  </details>;
}

function AssignmentDetail({ path, result, student, roster, courseId, onSaved }) {
  const { assignment, attempts, draft, files = [] } = result;
  const latest = student ? attempts.reduce((current, item) =>
    !current || item.attempt > current.attempt ? item : current, null) : null;
  const canAnswer = student && (!latest || latest.status === "needs_revision");
  const names = new Map(roster.map(({ id, name }) => [id, name]));
  const currentByStudent = new Map();
  for (const attempt of attempts) {
    const current = currentByStudent.get(attempt.student_id);
    if (!current || current.attempt < attempt.attempt) currentByStudent.set(attempt.student_id, attempt);
  }
  const eligible = roster.filter(({ id }) => {
    const current = currentByStudent.get(id);
    return !current || current.status === "needs_revision";
  });

  return (
    <div className="stack">
      <h4 className="font-semibold break-words">{assignment.title}</h4>
      <AcademyFormatted html={assignment.instructionsHtml} text={assignment.instructions} />
      {!student && <AssignmentForm item={assignment} path={path} courseId={courseId} onCreated={() => onSaved("Homework saved.")} />}
      {assignment.max_marks && <p>Maximum marks {assignment.max_marks}</p>}
      {canAnswer && <AnswerForm path={path} draft={draft} previousAttempt={latest} onSaved={onSaved} attachments={files.filter((file) => !file.attempt_id)} />}
      {!student && <PracticeConfirmation path={path} students={eligible} onSaved={onSaved} />}
      {attempts.length > 0 && (
        <ul className="stack" aria-label="Submission history">
          {attempts.map((attempt) => (
            <li key={attempt.id} className="card card-pad-lg stack">
              <h5 className="font-semibold">Attempt {attempt.attempt} · {outcomes[attempt.status]}</h5>
              {!student && <p className="break-words">{names.get(attempt.student_id) || "Student " + attempt.student_id}</p>}
              <AcademyFormatted images={false} html={attempt.answer_html} text={attempt.answer} />
              <AssignmentFiles path={path} attachments={files.filter((file) => file.attempt_id === attempt.id)} />
              {attempt.score !== null && <p>Grade {attempt.score} / {assignment.max_marks}</p>}
              {attempt.feedback && <AcademyFormatted images={false} html={attempt.feedback_html} text={attempt.feedback} />}
              {!student && attempt.status === "submitted" && (
                <ReviewForm path={path + "/attempts/" + attempt.id} maxMarks={assignment.max_marks} courseId={courseId}
                  topic={assignment.title} onSaved={onSaved} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function CourseAssignments({ courseId, role, initialAssignment }) {
  const [list, setList] = useState(null);
  const [listError, setListError] = useState("");
  const [listVersion, setListVersion] = useState(0);
  const [selected, setSelected] = useState(initialAssignment || null);
  const [detail, setDetail] = useState(null);
  const [detailError, setDetailError] = useState("");
  const [detailVersion, setDetailVersion] = useState(0);
  const [message, setMessage] = useState("");
  const [roster, setRoster] = useState([]);
  const [lessons, setLessons] = useState([]);
  const path = "/academy/courses/" + courseId + "/assignments";
  const detailPath = selected ? path + "/" + selected : null;

  useEffect(() => {
    if (role === "student") return;
    let active = true;
    academyRequest("/academy/courses/" + courseId + "/outline").then(({ modules }) => {
      if (active) setLessons(modules.flatMap((module) => module.lessons));
    }).catch(() => {});
    return () => { active = false; };
  }, [courseId, role]);

  useEffect(() => {
    if (role === "student") return;
    let active = true;
    const operations = "/academy/operations";
    Promise.all([
      academyRequest(operations + "/enrollments"),
      role === "admin" ? academyRequest(operations + "/directory/student") : Promise.resolve([]),
    ]).then(([enrollments, directory]) => {
      if (!active) return;
      const names = new Map(directory.map((person) => [person.id, person.name]));
      setRoster(enrollments.filter((row) => row.course_id === courseId && row.status === "active").map((row) => ({
        id: row.user_id, name: names.get(row.user_id) || row.student_name || "Student " + row.user_id,
      })));
    }).catch(() => {
      if (active) setRoster([]);
    });
    return () => { active = false; };
  }, [courseId, role]);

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
    setListVersion((version) => version + 1);
    reloadDetail();
  }

  return (
    <section className="card card-pad-lg stack" aria-labelledby="academy-assignments-heading">
      <h3 id="academy-assignments-heading" className="text-lg font-semibold">{role === "student" ? "My Homework" : "Assignments"}</h3>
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
                  disabled={item.locked} aria-pressed={selected === item.id} onClick={() => open(item.id)}>
                  {item.title}{role === "student" && <small>{item.locked ? "Locked" : item.status ? outcomes[item.status] : "Ready to do"}</small>}
                </button>
              </li>)}
            </ul>
          ) : <p>No assignments yet.</p>}
          {role !== "student" && <AssignmentForm path={path} courseId={courseId} lessons={lessons} onCreated={(item) => {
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
      {detail && <AssignmentDetail path={detailPath} result={detail} student={role === "student"} roster={roster}
        courseId={courseId} onSaved={afterSave} />}
    </section>
  );
}

function AssignmentFiles({ path, attachments, canUpload = false }) {
  const [files, setFiles] = useState(attachments);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!files.length && !canUpload) return null;
  async function upload(event) {
    const input = event.currentTarget;
    const chosen = Array.from(input.files || []);
    setError("");
    setBusy(true);
    try {
      for (const file of chosen) {
        const upload = await academy.sendMaterial(path + "/files", file);
        const saved = await academy.finishMaterial(path + "/files", upload);
        setFiles((items) => [...items, saved]);
      }
    } catch (failure) { setError(portalErrorMessage(failure, "attachment")); }
    finally { setBusy(false); input.value = ""; }
  }
  return <div className="stack">
    {canUpload && <label className="form-field"><span className="form-label">Add photos or files</span>
      <input type="file" className="academy-file-picker" multiple onChange={upload} disabled={busy}
        accept="image/*,.pdf,.pptx,.docx,.mp4,.mp3,.m4a,.wav" />
    </label>}
    {busy && <p role="status">Uploading files…</p>}
    {error && <p role="alert">{error}</p>}
    {files.length > 0 && <ul>{files.map((file) => <li key={file.id}>
      <button type="button" className="btn btn-outline" onClick={() => {
        academy.downloadMaterial(path + "/files", file).catch((failure) => setError(portalErrorMessage(failure, "attachment")));
      }}>{file.name}</button>
    </li>)}</ul>}
  </div>;
}

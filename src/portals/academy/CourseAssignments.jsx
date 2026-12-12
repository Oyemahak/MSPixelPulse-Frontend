import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Archive, ArchiveRestore, ChevronDown, ClipboardCheck, LockKeyhole, Paperclip } from "lucide-react";
import AcademyQuiz from "./AcademyQuiz.jsx";
import AcademyQuizBuilder from "./AcademyQuizBuilder.jsx";
import AcademyRichText, { AcademyFormatted } from "./AcademyRichText.jsx";
import AcademyFilePicker from "./AcademyFilePicker.jsx";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";

const outcomes = {
  submitted: "Submitted for review",
  needs_revision: "Needs more practice",
  graded: "Completed",
  completed: "Completed",
};

function AssignmentDetailsForm({ path, courseId, onSaved, item }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const { title, instructionsHtml } = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      await academyRequest(path, { method: "PATCH", body: { title, instructionsHtml } });
      onSaved("Details saved.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "quiz details"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <details className="academy-disclosure">
      <summary>Edit title and intro</summary>
      <form className="stack" onSubmit={save}>
        <label className="form-field">
          <span className="form-label">{item.hasQuiz ? "Quiz title" : "Assignment title"}</span>
          <input className="form-input" name="title" required maxLength={160} defaultValue={item.title} />
        </label>
        <AcademyRichText label={item.hasQuiz ? "Quiz intro" : "Assignment instructions"} name="instructionsHtml" initialHtml={item.instructionsHtml}
          initialText={item.instructions} draft={{ kind: "assignment", courseId }} />
        {error && <p role="alert" className="text-error">{error}</p>}
        <div><button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save details"}
        </button></div>
      </form>
    </details>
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

function AddPracticalAssignment({ path, lessons, onSaved }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const disclosure = useRef(null);

  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, instructions, lessonId, maxMarks } = Object.fromEntries(new FormData(form));
    setBusy(true);
    setError("");
    try {
      const assignment = await academyRequest(path, {
        method: "POST", body: { title, instructions, lessonId: lessonId || null, maxMarks: Number(maxMarks) },
      });
      form.reset();
      if (disclosure.current) disclosure.current.open = false;
      onSaved(assignment);
    } catch (failure) {
      setError(portalErrorMessage(failure, "practice assignment"));
    } finally {
      setBusy(false);
    }
  }

  return <details className="academy-disclosure" ref={disclosure}>
    <summary>Add practice assignment</summary>
    <form className="stack" onSubmit={save}>
      <label className="form-field">
        <span className="form-label">Assignment title</span>
        <input className="form-input" name="title" required maxLength={160} disabled={busy} />
      </label>
      {lessons.length > 0 && <label className="form-field">
        <span className="form-label">Lesson</span>
        <select className="form-input" name="lessonId" disabled={busy}>
          <option value="">Course assignment</option>
          {lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}
        </select>
      </label>}
      <label className="form-field">
        <span className="form-label">Instructions</span>
        <textarea className="form-input" name="instructions" rows={5} required maxLength={12000} disabled={busy} />
      </label>
      <label className="form-field">
        <span className="form-label">Maximum marks</span>
        <input className="form-input" name="maxMarks" type="number" min={1} max={10000} defaultValue={20} required disabled={busy} />
      </label>
      {error && <p role="alert" className="text-error">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Publishing…" : "Publish assignment"}</button>
    </form>
  </details>;
}

const assignmentFileTypes = ".pdf,.png,.jpg,.jpeg,.gif,.webp,.heic,.heif,.mp4,.mov";

function SubmissionForm({ path, draft, lastAttempt, files, onSaved }) {
  const [answer, setAnswer] = useState(draft?.draft_text ?? (lastAttempt?.answer_html ? lastAttempt.answer : ""));
  const [revision, setRevision] = useState(draft?.revision ?? null);
  const [attachments, setAttachments] = useState(files);
  const [selected, setSelected] = useState(null);
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const requestLock = useRef(false);
  const revising = lastAttempt?.status === "needs_revision";

  async function save(submit) {
    if (requestLock.current || pending || selected) return;
    requestLock.current = true;
    setError("");
    setMessage("");
    setBusy(submit ? "Submitting…" : "Saving draft…");
    try {
      const result = await academyRequest(path + (submit ? "/submit" : "/draft"), {
        method: "PUT", body: { answer, previousAttempt: lastAttempt?.id ?? null, revision },
      });
      if (submit) onSaved("Your work was sent to your tutor.");
      else {
        setRevision(result.revision);
        setMessage("Draft saved. Come back any time.");
      }
    } catch (failure) {
      setError(portalErrorMessage(failure, "your work"));
    } finally {
      setBusy("");
      requestLock.current = false;
    }
  }

  async function attach() {
    if (requestLock.current || !selected || attachments.length >= 6) return;
    requestLock.current = true;
    setError("");
    setMessage("");
    setBusy("Attaching file…");
    try {
      const upload = pending ?? await academy.sendMaterial(path + "/files", selected);
      setPending(upload);
      const file = await academy.finishMaterial(path + "/files", upload);
      setAttachments((items) => items.some(({ id }) => id === file.id) ? items : [...items, file]);
      setPending(null);
      setSelected(null);
      setMessage("File attached.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "attachment"));
    } finally {
      setBusy("");
      requestLock.current = false;
    }
  }

  return <form className="academy-quiz-fields" onSubmit={(event) => { event.preventDefault(); void save(true); }}>
    <h5>{revising ? "Update your work" : "Your work"}</h5>
    <label className="form-field">
      <span className="form-label">Write your answers and reflection</span>
      <textarea className="form-input" rows={5} maxLength={30000} value={answer} disabled={Boolean(busy)}
        onChange={(event) => setAnswer(event.target.value)} />
    </label>
    {attachments.length < 6 && <>
      <AcademyFilePicker key={attachments.length} label="Choose a file" accept={assignmentFileTypes}
        hint="Choose a screenshot, image, PDF or short video. Up to 50 MB per file." disabled={Boolean(busy)}
        onFileChange={(file) => { setSelected(file); setPending(null); setError(""); }} />
      <button type="button" className="btn btn-outline" disabled={!selected || Boolean(busy)} onClick={attach}>
        <Paperclip size={16} aria-hidden="true" /> {pending ? "Retry attachment" : "Attach file"}
      </button>
    </>}
    <AssignmentFiles path={path} attachments={attachments} />
    {selected && !busy && <small>Attach the selected file before saving or submitting.</small>}
    {error && <p role="alert" className="text-error">{error}</p>}
    {(busy || message) && <p role="status">{busy || message}</p>}
    <div className="academy-quiz-actions">
      <button className="btn btn-outline" type="button" disabled={Boolean(busy || selected)}
        onClick={() => save(false)}>Save draft</button>
      <button className="btn btn-primary academy-action-success" type="submit"
        disabled={Boolean(busy || selected || (!answer.trim() && !attachments.length))}>
        {revising ? "Resubmit my work" : "Submit my work"}
      </button>
    </div>
  </form>;
}

// Tutors decide whether homework is required, optional practice, or archived. Submitted work is always kept.
function RequirementControls({ path, assignment, onSaved }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function change(body, message) {
    setBusy(true); setError("");
    try {
      await academyRequest(path + "/requirement", { method: "PUT", body });
      onSaved(message);
    } catch (failure) { setError(portalErrorMessage(failure, "homework setting")); }
    finally { setBusy(false); }
  }
  const archived = Boolean(assignment.archivedAt);
  return <div className="academy-requirement" aria-label="Homework requirement">
    <label><input type="checkbox" checked={Boolean(assignment.optional)} disabled={busy || archived}
      onChange={(event) => change({ optional: event.target.checked }, event.target.checked ? "Now optional practice." : "Now required.")} />
      Optional practice — never blocks the next lesson</label>
    <button type="button" className="btn btn-outline" disabled={busy}
      onClick={() => change({ archived: !archived }, archived ? "Homework restored." : "Homework archived. Earlier work is kept.")}>
      {archived ? <ArchiveRestore size={16} aria-hidden="true" /> : <Archive size={16} aria-hidden="true" />} {archived ? "Restore" : "Archive"}</button>
    {archived && <small>Archived — hidden from students. Earlier work is kept.</small>}
    {error && <p role="alert" className="text-error">{error}</p>}
  </div>;
}

function AssignmentDetail({ path, result, student, roster, courseId, onSaved, onCompleted, filterStudent }) {
  const { assignment, attempts, files = [] } = result;
  const names = new Map(roster.map(({ id, name }) => [id, name]));
  const canSubmit = student && !assignment.hasQuiz && (!attempts.length || attempts[0].status === "needs_revision");

  return (
    <div className="stack">
      <h4 className="font-semibold break-words">{assignment.title}</h4>
      {student && assignment.optional && <p className="academy-optional-note">Optional practice — try it if you would like to. It is not needed to continue.</p>}
      {!student && <RequirementControls path={path} assignment={assignment} onSaved={onSaved} />}
      {(!student || !assignment.hasQuiz) && <AcademyFormatted html={assignment.instructionsHtml} text={assignment.instructions} />}
      {student && assignment.hasQuiz && (assignment.instructionsHtml || assignment.instructions) && <details className="academy-disclosure academy-quiz-instructions">
        <summary>Quiz instructions</summary>
        <AcademyFormatted html={assignment.instructionsHtml} text={assignment.instructions} />
      </details>}
      {assignment.hasQuiz ? <>
        {!student && <AssignmentDetailsForm item={assignment} path={path} courseId={courseId} onSaved={onSaved} />}
        <AcademyQuiz path={path} student={student} names={names} onCompleted={onCompleted} courseId={courseId} lessonId={assignment.lesson_id} topic={assignment.title}
          onSaved={() => onSaved("Quiz updated.")} filterStudent={filterStudent} />
      </> : <>
        {assignment.max_marks && !(student && assignment.optional) && <p>{assignment.max_marks} marks</p>}
        {!student && <AssignmentDetailsForm item={assignment} path={path} courseId={courseId} onSaved={onSaved} />}
        {!student && !assignment.max_marks && <AcademyQuizBuilder path={path} convert lessonId={assignment.lesson_id}
          topic={assignment.title} onSaved={() => onSaved("Quiz published.")} />}
        {!student && !attempts.length && <p>No work submitted yet.</p>}
      </>}
      {canSubmit && <SubmissionForm key={assignment.id} path={path} draft={result.draft} lastAttempt={attempts[0]}
        files={files.filter((file) => !file.attempt_id)} onSaved={onSaved} />}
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
  const [query] = useSearchParams();
  const filterStudent = role !== "student" ? query.get("student") : null;
  const [list, setList] = useState(null);
  const [listError, setListError] = useState("");
  const [listVersion, setListVersion] = useState(0);
  const [selected, setSelected] = useState(initialAssignment || null);
  const [listOpen, setListOpen] = useState(!initialAssignment);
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
    const scope = filterStudent ? "?" + new URLSearchParams({ student: filterStudent }) : "";
    academyRequest(detailPath + scope).then((result) => {
      if (active) setDetail(result);
    }).catch((failure) => {
      if (active) setDetailError(portalErrorMessage(failure, "assignment"));
    });
    return () => { active = false; };
  }, [detailPath, detailVersion, filterStudent]);

  function reloadDetail() {
    setDetail(null);
    setDetailError("");
    setDetailVersion((version) => version + 1);
  }

  function open(id) {
    setSelected(id);
    if (role === "student") setListOpen(false);
    setMessage("");
    reloadDetail();
  }

  function afterQuizCompleted() {
    setListVersion((version) => version + 1);
  }

  function afterSave(confirmation) {
    setMessage(confirmation);
    setListVersion((version) => version + 1);
    reloadDetail();
  }

  return (
    <section className="card card-pad-lg stack" aria-labelledby="academy-assignments-heading">
      <h3 id="academy-assignments-heading" className="text-lg font-semibold">{role === "student" ? "My Homework" : "Quizzes and assignments"}</h3>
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
          {role === "student" && selected && list.length > 0 && <button type="button" className="btn btn-outline academy-quiz-list-toggle"
            aria-expanded={listOpen} aria-controls="academy-quiz-list" onClick={() => setListOpen(!listOpen)}>
            <ChevronDown size={16} aria-hidden="true" /> {listOpen ? "Hide homework list" : "Homework list"}
          </button>}
          {list.length ? (
            <ul id="academy-quiz-list" hidden={role === "student" && !listOpen} className="academy-assignment-list">
              {list.map((item) => <li key={item.id} className="min-w-0 max-w-full">
                <button className="btn btn-outline whitespace-normal break-words" type="button"
                  disabled={item.locked} aria-pressed={selected === item.id} onClick={() => open(item.id)}>
                  {item.locked ? <LockKeyhole size={16} aria-hidden="true" /> : <ClipboardCheck size={16} aria-hidden="true" />}
                  {item.title}{role === "student" && <small>{item.locked ? "Locked" : (outcomes[item.status] || "Ready") + (item.optional ? " · Optional" : "")}</small>}
                  {role !== "student" && (item.archivedAt || item.optional) && <small>{item.archivedAt ? "Archived" : "Optional"}</small>}
                </button>
              </li>)}
            </ul>
          ) : <p>No homework yet.</p>}
          {role !== "student" && <>
            <AcademyQuizBuilder path={path} lessons={lessons} onSaved={(item) => {
              setListVersion((version) => version + 1);
              open(item.id);
              setMessage("Quiz published.");
            }} />
            <AddPracticalAssignment path={path} lessons={lessons} onSaved={(item) => {
              setListVersion((version) => version + 1);
              open(item.id);
              setMessage("Assignment published.");
            }} />
          </>}
        </>
      )}
      <span role="status">{message}</span>
      {detailError && <div>
        <p className="text-error" role="alert">{detailError}</p>
        <button className="btn btn-outline" type="button" onClick={reloadDetail}>Retry assignment</button>
      </div>}
      {detailPath && !detail && !detailError && <p role="status">Loading assignment…</p>}
      {detail && <AssignmentDetail key={detailPath + (filterStudent || "")} path={detailPath} result={detail}
        student={role === "student"} roster={roster} courseId={courseId} filterStudent={filterStudent}
        onSaved={afterSave} onCompleted={afterQuizCompleted} />}
    </section>
  );
}

function AssignmentFiles({ path, attachments }) {
  const [error, setError] = useState("");
  if (!attachments.length) return null;
  return <div className="stack">
    {error && <p role="alert">{error}</p>}
    <ul>{attachments.map((file) => <li key={file.id}>
      <button type="button" className="btn btn-outline" onClick={() => {
        setError("");
        academy.downloadMaterial(path + "/files", file).catch((failure) => setError(portalErrorMessage(failure, "attachment")));
      }}>{file.name}</button>
    </li>)}</ul>
  </div>;
}

import { useEffect, useState } from "react";
import { ChevronDown, ClipboardCheck, LockKeyhole } from "lucide-react";
import AcademyQuiz from "./AcademyQuiz.jsx";
import AcademyQuizBuilder from "./AcademyQuizBuilder.jsx";
import AcademyRichText, { AcademyFormatted } from "./AcademyRichText.jsx";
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
      onSaved("Quiz details saved.");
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
          <span className="form-label">Quiz title</span>
          <input className="form-input" name="title" required maxLength={160} defaultValue={item.title} />
        </label>
        <AcademyRichText label="Quiz intro" name="instructionsHtml" initialHtml={item.instructionsHtml}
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

function AssignmentDetail({ path, result, student, roster, courseId, onSaved, onCompleted }) {
  const { assignment, attempts, files = [] } = result;
  const names = new Map(roster.map(({ id, name }) => [id, name]));

  return (
    <div className="stack">
      <h4 className="font-semibold break-words">{assignment.title}</h4>
      {(!student || !assignment.hasQuiz) && <AcademyFormatted html={assignment.instructionsHtml} text={assignment.instructions} />}
      {student && assignment.hasQuiz && (assignment.instructionsHtml || assignment.instructions) && <details className="academy-disclosure academy-quiz-instructions">
        <summary>Quiz instructions</summary>
        <AcademyFormatted html={assignment.instructionsHtml} text={assignment.instructions} />
      </details>}
      {assignment.hasQuiz ? <>
        {!student && <AssignmentDetailsForm item={assignment} path={path} courseId={courseId} onSaved={onSaved} />}
        <AcademyQuiz path={path} student={student} names={names} onCompleted={onCompleted} courseId={courseId} lessonId={assignment.lesson_id} topic={assignment.title}
          onSaved={() => onSaved("Quiz updated.")} />
      </> : student ? (
        !attempts.length && <p>This assignment will open when your tutor adds a quiz.</p>
      ) : <AcademyQuizBuilder path={path} convert lessonId={assignment.lesson_id} topic={assignment.title} onSaved={() => onSaved("Quiz published.")} />}
      {student && (result.draft || files.some((file) => !file.attempt_id)) && <details className="academy-disclosure">
        <summary>Previous draft</summary>
        <AcademyFormatted images={false} html={result.draft?.draft_html} text={result.draft?.draft_text} />
        <AssignmentFiles path={path} attachments={files.filter((file) => !file.attempt_id)} />
      </details>}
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
      <h3 id="academy-assignments-heading" className="text-lg font-semibold">{role === "student" ? "My Homework" : "Quizzes"}</h3>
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
            <ChevronDown size={16} aria-hidden="true" /> {listOpen ? "Hide quiz list" : "Quiz list"}
          </button>}
          {list.length ? (
            <ul id="academy-quiz-list" hidden={role === "student" && !listOpen} className="academy-assignment-list">
              {list.map((item) => <li key={item.id} className="min-w-0 max-w-full">
                <button className="btn btn-outline whitespace-normal break-words" type="button"
                  disabled={item.locked} aria-pressed={selected === item.id} onClick={() => open(item.id)}>
                  {item.locked ? <LockKeyhole size={16} aria-hidden="true" /> : <ClipboardCheck size={16} aria-hidden="true" />}
                  {item.title}{role === "student" && <small>{item.locked ? "Locked" : outcomes[item.status] || (item.hasQuiz ? "Ready" : "History")}</small>}
                </button>
              </li>)}
            </ul>
          ) : <p>No quizzes yet.</p>}
          {role !== "student" && <AcademyQuizBuilder path={path} lessons={lessons} onSaved={(item) => {
            setListVersion((version) => version + 1);
            open(item.id);
            setMessage("Quiz published.");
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
        courseId={courseId} onSaved={afterSave} onCompleted={afterQuizCompleted} />}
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

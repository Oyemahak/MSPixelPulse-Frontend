import { useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Download, MessageSquare, Paperclip } from "lucide-react";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyFilePicker from "./AcademyFilePicker.jsx";
import "./academy-questions.css";

const path = "/academy/operations/questions";
const imageTypes = ".png,.jpg,.jpeg,.webp,.gif,.heic,.heif";
const dateLabel = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" });
const filters = [["waiting", "Unanswered"], ["answered", "Answered"], ["resolved", "Resolved"], ["all", "All"]];

function QuestionForm({ label, button, placeholder, onSend, filePath, uploadContext, courseOptions, courseId }) {
  const heading = useId();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const attachmentFile = useRef(null);
  const staged = useRef(null);

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const file = attachmentFile.current;
    const message = fields.get("message").trim();
    if (!message) {
      setError("Write your message before sending.");
      return;
    }
    const context = uploadContext || { courseId: fields.get("courseId") || courseId };
    busy.current = true;
    setPending(true);
    setError("");
    try {
      if (file?.size && (!staged.current || staged.current.file !== file || staged.current.course !== context.courseId)) {
        const upload = await academy.sendMaterial(filePath, file, context);
        staged.current = { file, course: context.courseId, upload };
      }
      await onSend(message, context.courseId, file?.size ? staged.current.upload : undefined);
      form.reset();
      attachmentFile.current = null;
      staged.current = null;
    } catch (failure) {
      setError(portalErrorMessage(failure, "message"));
    } finally {
      setPending(false);
      busy.current = false;
    }
  }

  return <form className="academy-question-form stack" onSubmit={submit} aria-labelledby={heading}>
    <label className="form-field"><span className="form-label" id={heading}>{label}</span>
      <textarea className="form-input" name="message" rows={3} maxLength={filePath ? 2000 : 3000}
        placeholder={placeholder} required disabled={pending} />
    </label>
    {courseOptions && <label className="form-field">
      <span className="form-label">Course</span>
      <select className="form-input" name="courseId" defaultValue={courseId || ""} required disabled={pending}>
        <option value="">Choose a course</option>
        {courseOptions.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
      </select>
    </label>}
    {filePath && <details className="academy-disclosure academy-question-image">
      <summary><Paperclip size={17} aria-hidden="true" /> Add an image</summary>
      <AcademyFilePicker name="image" label="Choose a screenshot or photo"
        hint="Up to 12 MB. Hide personal details and passwords." accept={imageTypes} disabled={pending}
        onFileChange={(file) => { attachmentFile.current = file; staged.current = null; }} />
    </details>}
    <div><button className="btn btn-primary" type="submit" disabled={pending}>
      <MessageSquare size={17} aria-hidden="true" />{pending ? "Sending…" : button}
    </button></div>
    {error && <p role="alert" className="text-error">{error}</p>}
  </form>;
}

function Attachments({ files, questionId }) {
  const [error, setError] = useState("");
  if (!files.length) return null;
  return <div className="stack">
    <ul className="academy-question-files">
      {files.map((file) => <li key={file.id}>
        <button type="button" className="btn btn-outline" onClick={async () => {
          setError("");
          try { await academy.downloadMaterial(path + "/" + questionId + "/files", file); }
          catch (failure) { setError(portalErrorMessage(failure, "image")); }
        }}><Download size={17} aria-hidden="true" /> {file.name}</button>
      </li>)}
    </ul>
    {error && <p role="alert" className="text-error">{error}</p>}
  </div>;
}

function Conversation({ item, student, onSend }) {
  const [statusError, setStatusError] = useState("");
  const [changing, setChanging] = useState(false);
  const endpoint = path + "/" + item.id;
  const statusLabel = item.status === "waiting" && student ? "Waiting for a reply"
    : filters.find(([value]) => value === item.status)?.[1] || "Unanswered";

  async function setResolved() {
    setChanging(true);
    setStatusError("");
    try { await onSend(endpoint, "PATCH", { resolved: item.status !== "resolved" }); }
    catch (failure) { setStatusError(portalErrorMessage(failure, "question status")); }
    finally { setChanging(false); }
  }

  return <article className="card card-pad-lg stack academy-question">
    <header className="academy-question-summary">
      <div>
        <h3>{item.lesson_title || item.title}</h3>
        {(!student || item.lesson_title) && <small>{[!student && item.student_name, item.lesson_title && item.title].filter(Boolean).join(" · ")}</small>}
      </div>
      <span className="academy-question-state" data-state={item.status}>{statusLabel}</span>
    </header>
    <div className="academy-question-message">
      <strong>{student ? "You" : item.student_name || "Student"}</strong>
      <time dateTime={item.asked_at}>{dateLabel.format(new Date(item.asked_at))}</time>
      <p>{item.question}</p>
      <Attachments files={item.files.filter(({ replyId }) => !replyId)} questionId={item.id} />
    </div>
    {item.replies.map((reply) => <div className="academy-question-message" data-role={reply.role} key={reply.id}>
      <strong>{reply.role === "tutor" ? "Tutor" : student ? "You" : item.student_name || "Student"}</strong>
      <time dateTime={reply.at}>{dateLabel.format(new Date(reply.at))}</time>
      <p>{reply.text}</p>
      <Attachments files={item.files.filter(({ replyId }) => replyId === reply.id)} questionId={item.id} />
    </div>)}
    <details className="academy-disclosure academy-question-reply">
      <summary>{student ? "Ask a follow-up" : "Reply to student"}</summary>
      <QuestionForm label={student ? "Your follow-up question" : "Your reply"}
        button={student ? "Send follow-up" : "Send reply"} filePath={student ? endpoint + "/files" : undefined}
        onSend={(message, _courseId, attachment) => onSend(endpoint + "/replies", "POST", { message, attachment })} />
    </details>
    {!student && <div><button type="button" className="btn btn-outline academy-tone-review" onClick={setResolved} disabled={changing}>
      <Check size={17} aria-hidden="true" /> {item.status === "resolved" ? "Reopen question" : "Mark resolved"}
    </button></div>}
    {statusError && <p className="text-error" role="alert">{statusError}</p>}
  </article>;
}

export default function AcademyTutorQuestions({ role }) {
  const [query] = useSearchParams();
  const student = role === "student";
  const courseId = query.get("course") || "";
  const lessonId = student ? query.get("lesson") || "" : "";
  const studentId = student ? "" : query.get("student") || "";
  const [filter, setFilter] = useState(student ? "all" : "waiting");
  const [version, setVersion] = useState(0);
  const [threadState, setThreadState] = useState({ items: null, error: "" });
  const [context, setContext] = useState({ courses: null, lesson: null, error: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    let current = true;
    const params = new URLSearchParams();
    if (!student && courseId) params.set("course", courseId);
    if (studentId) params.set("student", studentId);
    academyRequest(path + "?" + params).then((items) => {
      if (current) setThreadState({ items, error: "" });
    }).catch((failure) => {
      if (current) setThreadState({ items: null, error: portalErrorMessage(failure, "questions") });
    });
    return () => { current = false; };
  }, [version, student, studentId, courseId]);

  useEffect(() => {
    if (!student) return;
    let current = true;
    const lesson = courseId && lessonId ? academyRequest("/academy/courses/" + encodeURIComponent(courseId) + "/outline")
      .then(({ modules }) => {
        const selected = modules.flatMap(({ lessons }) => lessons).find(({ id, locked }) => id === lessonId && !locked);
        if (!selected) throw new Error("This lesson is unavailable. Open the lesson again to ask a question.");
        return selected;
      }) : null;
    Promise.all([academy.courses(), lesson]).then(([{ courses }, selected]) => {
      if (current) setContext({ courses, lesson: selected, error: "" });
    }).catch((failure) => {
      if (current) setContext({ courses: null, lesson: null, error: portalErrorMessage(failure, "lesson") });
    });
    return () => { current = false; };
  }, [courseId, lessonId, student]);

  async function send(url, method, body) {
    setStatus("");
    await academyRequest(url, { method, body });
    setStatus(method === "PATCH" ? "Question status updated." : body.question ? "Question sent." : "Reply sent.");
    setVersion((previous) => previous + 1);
  }

  const { items, error } = threadState;
  const available = context.courses || [];
  const course = available.find(({ id }) => id === courseId);
  const listed = items?.filter((item) => filter === "all" || item.status === filter);
  return <div className="stack">
    {student && context.courses && available.length > 0 && <section className="card card-pad-lg stack">
      {context.lesson && <div className="academy-question-context">
        <h3>{context.lesson.title}</h3>
        <Link to={"/student/learning?" + new URLSearchParams({ course: courseId, lesson: lessonId })}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to lesson
        </Link>
      </div>}
      <QuestionForm key={courseId + "/" + lessonId} label="Your question" button="Send question"
        filePath={path + "/files"} courseId={course?.id} courseOptions={context.lesson ? undefined : available}
        uploadContext={context.lesson ? { courseId, lessonId } : undefined}
        onSend={(question, chosenCourse, attachment) => send(path, "POST", {
          courseId: chosenCourse, lessonId: context.lesson?.id, question, attachment,
        })} />
    </section>}
    {student && context.courses?.length === 0 && <p>Your tutor will add your courses here.</p>}
    {context.error && <p role="alert" className="text-error">{context.error}</p>}
    {status && <p role="status">{status}</p>}
    {error && <p role="alert" className="text-error">{error}</p>}
    {items === null && !error && <p role="status">Loading questions…</p>}
    {items && <>
      {!student && <div className="academy-ops-nav" role="group" aria-label="Filter questions">
        {filters.map(([id, label]) => <button key={id} type="button" className="btn btn-outline"
          aria-pressed={filter === id} onClick={() => setFilter(id)}>
          {label}{id === "waiting" && " (" + items.filter((item) => item.status === "waiting").length + ")"}
        </button>)}
      </div>}
      {listed.length ? listed.map((item) => <Conversation key={item.id} item={item} student={student} onSend={send} />)
        : <p>{filter === "waiting" ? "No unanswered questions." : "No questions here yet."}</p>}
    </>}
  </div>;
}

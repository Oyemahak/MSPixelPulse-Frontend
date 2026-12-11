import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, ClipboardList, CreditCard, MessageSquare } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import "./academy.css";
import "./academy-profile.css";

const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
const torontoTime = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" });
const paymentDate = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", dateStyle: "medium" });
const outcomes = {
  submitted: "Waiting for review", needs_revision: "Corrections requested", graded: "Graded", completed: "Complete",
  waiting: "Waiting for reply", answered: "Answered", resolved: "Resolved",
};

function label(status) {
  return String(status || "").replaceAll("_", " ").replace(/^./, (first) => first.toUpperCase());
}

function duration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (!hours) return `${remaining} min`;
  return remaining ? `${hours} h ${remaining} min` : `${hours} h`;
}

function AssessmentRows({ rows, courseUrl, studentId }) {
  if (!rows.length) return <p>No assessments in this course yet.</p>;
  return <ul className="academy-profile-list">
    {rows.map((item) => {
      const url = courseUrl + "?" + new URLSearchParams({
        course: item.course_id, view: "assignments", assignment: item.id, student: studentId,
      });
      const review = item.quiz ? "View quiz attempts" : item.status === "submitted" ? "Review submission" : "View submitted work";
      return <li key={item.id}>
        <div className="academy-profile-row">
          <div>
            <strong>{item.title}</strong>
            <p className="academy-profile-muted">
              {item.quiz ? "Quiz" : "Practical assignment"} · {outcomes[item.status] || "No attempts yet"}
              {item.attempts ? ` · ${item.attempts} ${item.attempts === 1 ? "attempt" : "attempts"}` : ""}
              {item.score !== null && item.max_marks ? ` · ${item.score}/${item.max_marks} (${Math.round(100 * item.score / item.max_marks)}%)` : ""}
              {item.attachment_count > 0 ? ` · ${item.attachment_count} ${item.attachment_count === 1 ? "file" : "files"} in latest attempt` : ""}
            </p>
          </div>
          {item.status && <Link className="btn btn-outline" to={url}>{review}</Link>}
        </div>
        {item.practice_prompts.length > 0 && <details className="academy-disclosure">
          <summary>Questions to practise again</summary>
          <ul className="list-disc pl-5">{item.practice_prompts.map((prompt, index) => <li key={index}>{prompt}</li>)}</ul>
        </details>}
      </li>;
    })}
  </ul>;
}

function CourseProfile({ course, details, courseUrl, operations, open }) {
  const courseId = course.course_id;
  const lessons = details.lessons.filter((item) => item.course_id === courseId);
  const assessments = details.assessments.filter((item) => item.course_id === courseId);
  const questions = details.questions.filter((item) => item.course_id === courseId);
  const questionsUrl = operations + "?" + new URLSearchParams({ section: "questions", course: courseId, student: details.student.id });
  return <details className="academy-disclosure" open={open || undefined}>
    <summary>{course.title} <span className="academy-profile-muted">· {label(course.status)}</span></summary>
    <div className="stack academy-profile-course">
      <div>
        <h4><BookOpen size={18} aria-hidden="true" /> Lesson progress</h4>
        <p>{course.completed_lessons} of {course.total_lessons} lessons complete</p>
        {lessons.length > 0 && <details className="academy-disclosure">
          <summary>View lessons</summary>
          <ul className="academy-profile-list">{lessons.map((lesson) => <li key={lesson.id} className="academy-profile-row">
            <span>{lesson.title}</span><span className="academy-profile-muted">{lesson.completed_at ? "Complete" : "Incomplete"}</span>
          </li>)}</ul>
        </details>}
      </div>
      <div>
        <h4><ClipboardList size={18} aria-hidden="true" /> Quizzes and assignments</h4>
        <AssessmentRows rows={assessments} courseUrl={courseUrl} studentId={details.student.id} />
      </div>
      <div>
        <h4><MessageSquare size={18} aria-hidden="true" /> Tutor questions</h4>
        {questions.length > 0 ? <><ul className="academy-profile-list">{questions.map((item) => <li key={item.id} className="academy-profile-row">
          <div><strong>{item.lesson_title || "Course question"}</strong>
            <p className="academy-profile-question">{item.question}</p></div>
          <span className="academy-profile-muted">{outcomes[item.status]}</span>
        </li>)}</ul><Link to={questionsUrl} className="btn btn-outline">Open conversations</Link></> : <p>No questions yet.</p>}
      </div>
    </div>
  </details>;
}

export default function AcademyStudentProfile({ role }) {
  const { studentId } = useParams();
  return <StudentProfile key={studentId} role={role} studentId={studentId} />;
}

function StudentProfile({ role, studentId }) {
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const operations = role === "admin" ? "/admin/training/operations" : "/tutor/operations";
  const courseUrl = role === "admin" ? "/admin/training" : "/tutor/dashboard";
  const pendingWork = details?.assessments.filter(({ status }) => status === "submitted").length;
  const waitingQuestions = details?.questions.filter(({ status }) => status === "waiting").length;

  useEffect(() => {
    const controller = new AbortController();
    academyRequest("/academy/operations/students/" + encodeURIComponent(studentId) + "/profile", { signal: controller.signal })
      .then((result) => { if (!controller.signal.aborted) setDetails(result); })
      .catch((failure) => { if (!controller.signal.aborted) setError(portalErrorMessage(failure, "student profile")); });
    return () => controller.abort();
  }, [studentId, retry]);

  return <div className="page-shell academy-page stack academy-student-profile">
    <div><Link to={operations + "?section=" + (role === "admin" ? "students" : "enrollments")} className="btn btn-outline">
      <ArrowLeft size={17} aria-hidden="true" /> Students
    </Link></div>
    <h2 className="academy-title">{details?.student.name || "Student profile"}</h2>
    {error && <div className="stack"><p role="alert">{error}</p><button className="btn btn-outline" type="button" onClick={() => {
      setError(""); setRetry((current) => current + 1);
    }}>Retry profile</button></div>}
    {!details && !error && <p role="status">Loading student profile…</p>}
    {details && <>
      <p className="academy-profile-muted">{pendingWork} waiting for review · {waitingQuestions} unanswered {waitingQuestions === 1 ? "question" : "questions"}</p>
      <section className="card card-pad-lg stack">
        <h3>Enrolled courses</h3>
        {details.courses.map((course, index) =>
          <CourseProfile key={course.course_id} course={course} details={details} courseUrl={courseUrl} operations={operations} open={index === 0} />)}
        {!details.courses.length && <p>No enrollments yet.</p>}
      </section>
      <section className="card card-pad-lg stack">
        <h3><CalendarDays size={19} aria-hidden="true" /> Attendance</h3>
        <p>{duration(details.courses.reduce((total, course) => total + course.completed_minutes, 0))} taught</p>
        {details.sessions.length ? <ul className="academy-profile-list">{details.sessions.map((item) => <li key={item.id} className="academy-profile-row">
          <div><strong>{item.module_title || item.title}</strong><p className="academy-profile-muted">{torontoTime.format(new Date(item.starts_at))} · {label(item.delivery)}</p></div>
          <span>{item.state === "cancelled" ? "Cancelled" : label(item.attendees[0]?.attendance)}{item.attendees[0]?.actualMinutes ? ` · ${duration(item.attendees[0].actualMinutes)}` : ""}</span>
        </li>)}</ul> : <p>No classes recorded.</p>}
      </section>
      {details.payments && <section className="card card-pad-lg stack">
        <h3><CreditCard size={19} aria-hidden="true" /> Payment history</h3>
        <p>{money.format(details.courses.reduce((total, course) => total + course.outstanding_cents, 0) / 100)} outstanding</p>
        {details.payments.length ? <ul className="academy-profile-list">{details.payments.map((item) => <li key={item.id} className="academy-profile-row">
          <span>{item.title} · {paymentDate.format(new Date(item.paid_at))}</span>
          <span>{money.format(item.amount_cents / 100)} · {item.voided_at ? "Voided" : label(item.method)}</span>
        </li>)}</ul> : <p>No payments recorded.</p>}
      </section>}
    </>}
  </div>;
}

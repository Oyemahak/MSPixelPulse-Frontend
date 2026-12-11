import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ClipboardCheck, Download, FileText, Keyboard, MessageSquare, Presentation } from "lucide-react";
import { academy, portalErrorMessage } from "@/lib/api.js";
import { AcademyFormatted } from "./AcademyRichText.jsx";
import AcademyInlineMaterial from "./AcademyInlineMaterial.jsx";
import "./academy-day-one.css";

function sections(markup) {
  const doc = new DOMParser().parseFromString(markup || "", "text/html");
  const introduction = [];
  const topics = [];
  for (const element of doc.body.children) {
    if (element.tagName === "H3") topics.push({ title: element.textContent, body: [] });
    else (topics.at(-1)?.body || introduction).push(element.outerHTML);
  }
  return { introduction: introduction.join(""), topics };
}

function DownloadButton({ path, file, label }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function download() {
    setBusy(true);
    setStatus("");
    try {
      await academy.downloadMaterial(path, file);
    } catch (failure) {
      setStatus(portalErrorMessage(failure, "download"));
    } finally {
      setBusy(false);
    }
  }
  return <div>
    <button type="button" className="btn btn-outline" disabled={busy} onClick={download}>
      <Download size={17} aria-hidden="true" />{busy ? "Downloading…" : label}
    </button>
    {status && <p role="alert">{status}</p>}
  </div>;
}

export default function AcademyDayOne({ course, lesson, resources, path, next, onNext, onComplete, saving }) {
  const { introduction, topics } = sections(lesson.instructionsHtml);
  const files = resources.materials || [];
  const slides = files.find((file) => file.presentation);
  const powerpoint = files.find(({ name }) => name === "Day 1 — Getting Comfortable with Your MacBook.pptx");
  const notes = files.find(({ name }) => /visual revision notes\.pdf$/i.test(name));
  const shortcuts = files.find(({ name }) => /macbook shortcut guide\.pdf$/i.test(name));
  const accounts = files.find(({ name }) => /online accounts.*common questions\.pdf$/i.test(name));
  const videoSource = files.find(({ name }) => name === "Day 1 — NotebookLM source and video instructions.docx");
  const quiz = lesson.homework?.find((item) => item.hasQuiz);
  const practice = lesson.homework?.find((item) => item.hasQuiz === false);
  const homeworkLink = (item) => "/student/homework?" + new URLSearchParams({ course: course.id, assignment: item.id });
  const askLink = "/student/ask?" + new URLSearchParams({ course: course.id, lesson: lesson.id });
  const [openPresentation, setOpenPresentation] = useState(false);
  const hasResults = Boolean(quiz?.status || practice?.status);

  return <section className="academy-day-one" aria-label="Study and practise">
    <div className="academy-day-welcome">
      <AcademyFormatted html={introduction} text={lesson.instructionsHtml ? undefined : lesson.instructions} />
    </div>

    {topics.length > 0 && <details className="academy-disclosure">
      <summary><BookOpen size={18} aria-hidden="true" /> Read my lesson</summary>
      <div className="academy-day-topics">
        {topics.map(({ title, body }, index) => <details key={title} className="academy-disclosure">
          <summary><span className="academy-day-topic-number" aria-hidden="true">{index + 1}</span> {title}</summary>
          <AcademyFormatted html={body.join("")} />
        </details>)}
      </div>
    </details>}

    {resources.error && <div><p role="alert">{resources.error}</p>
      <button className="btn btn-outline" type="button" onClick={resources.retry}>Retry materials</button>
    </div>}
    {!resources.materials && !resources.error && <p role="status">Loading lesson materials…</p>}
    {slides && <details className="academy-disclosure" onToggle={(event) => {
      if (event.currentTarget.open) setOpenPresentation(true);
    }}>
      <summary><Presentation size={18} aria-hidden="true" /> Watch and learn <small>Interactive slides</small></summary>
      {openPresentation && <AcademyInlineMaterial path={path} file={slides} presentation fitToViewport={false} />}
    </details>}
    {(slides || powerpoint || notes || shortcuts) && <div className="academy-day-downloads" aria-label="Downloads" role="group">
      {slides && <DownloadButton path={path} file={slides} label="Download slides (PDF)" />}
      {powerpoint && <DownloadButton path={path} file={powerpoint} label="Download PowerPoint" />}
      {notes && <DownloadButton path={path} file={notes} label="Download notes" />}
      {shortcuts && <DownloadButton path={path} file={shortcuts} label="Keyboard shortcut guide" />}
    </div>}

    {quiz && <div className="academy-day-action" data-tone="quiz">
      <ClipboardCheck size={21} aria-hidden="true" />
      <div><strong>Quick quiz</strong><small>Use your notes. Take your time.</small></div>
      <Link className="btn btn-primary" to={homeworkLink(quiz)}>{quiz.status ? "Open my quiz" : "Start my quiz"} <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>}
    {practice && <div className="academy-day-action" data-tone="practice">
      <FileText size={21} aria-hidden="true" />
      <div><strong>Practise what I learned</strong><small>My First MacBook Practice · 20 marks</small></div>
      <Link className="btn btn-primary academy-action-success" to={homeworkLink(practice)}>{practice.status ? "Open my work" : "Submit my work"} <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>}

    {accounts && <details className="academy-disclosure">
      <summary><Keyboard size={18} aria-hidden="true" /> Common questions <small>Optional</small></summary>
      <div className="academy-day-supplement">
        <p>Understand websites, accounts, Chrome profiles and passwords before your next lesson.</p>
        <DownloadButton path={path} file={accounts} label="Understanding Online Accounts" />
      </div>
    </details>}

    {videoSource && <details className="academy-disclosure">
      <summary><FileText size={18} aria-hidden="true" /> Revision video source <small>Optional</small></summary>
      <div className="academy-day-supplement">
        <p>Read the notes prepared for the revision video.</p>
        <DownloadButton path={path} file={videoSource} label="Download video source notes" />
      </div>
    </details>}

    <div className="academy-day-action" data-tone="help">
      <MessageSquare size={21} aria-hidden="true" />
      <div><strong>Ask my tutor</strong><small>Ask about this lesson or share a screenshot.</small></div>
      <Link className="btn btn-outline" to={askLink}>I have a question</Link>
    </div>
    <div className="academy-day-results">
      <h4>My results and feedback</h4>
      {hasResults ? <div className="academy-day-downloads">
        {quiz?.status && <Link className="btn btn-outline" to={homeworkLink(quiz)}>View quiz results</Link>}
        {practice?.status && <Link className="btn btn-outline" to={homeworkLink(practice)}>View my work and feedback</Link>}
      </div> : <p>Your results appear here after you submit.</p>}
    </div>
    {!lesson.completedAt && lesson.canComplete && <div>
      <button type="button" className="btn btn-primary academy-action-success" disabled={saving} onClick={onComplete}>
        {saving ? "Saving…" : "Mark lesson complete"}
      </button>
    </div>}
    {next && !next.locked && <div><button type="button" className="btn btn-outline" onClick={onNext}>
      Next lesson <ArrowRight size={17} aria-hidden="true" />
    </button></div>}
  </section>;
}

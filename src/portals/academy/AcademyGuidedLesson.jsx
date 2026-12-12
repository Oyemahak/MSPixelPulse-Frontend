import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Award, CalendarHeart, Check, Heart, LifeBuoy, List, Lock, MessageSquare,
  Presentation, RotateCcw, Sparkles, ThumbsUp,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyInlineMaterial from "./AcademyInlineMaterial.jsx";
import AcademyGuidedQuiz from "./AcademyGuidedQuiz.jsx";
import { AcademyFormatted } from "./AcademyRichText.jsx";
import "./academy-guided.css";

const welcomeLine = "Let’s revisit the wonderful things we learned together today.";
const comingSoon = "Your next lesson is coming soon. We’ll learn something new together!";
const feelings = [["loved", "I loved it", Heart], ["helpful", "It was helpful", ThumbsUp], ["practice", "I need a little more practice", RotateCcw]];
const sessions = [["excited", "Absolutely!", Sparkles], ["looking_forward", "Looking forward to it", CalendarHeart], ["question", "I have a question", MessageSquare]];
// Fixed positions keep the celebration identical on every render.
const confetti = [[6, 0, 0], [14, .25, 2], [22, .1, 1], [31, .4, 3], [39, .05, 0], [47, .3, 2], [55, .15, 1], [63, .45, 3],
  [71, .08, 0], [79, .33, 2], [87, .2, 1], [94, .5, 3], [10, .6, 1], [27, .7, 3], [44, .65, 0], [59, .75, 2], [76, .62, 1], [90, .72, 0]];

function slideHint(page, total, completed) {
  if (!total) return "";
  if (page === 1) return "Tap Next when you’re ready.";
  if (page === total) return completed ? "You have seen every slide. Well done!" : "Just one more step!";
  if (page === total - 1 || page === Math.ceil(total / 2)) return "You’re doing great!";
  return "Take your time. There is no rush.";
}

function ChoiceRow({ legend, options, value, onChoose }) {
  return <fieldset className="academy-guided-ask">
    <legend>{legend}</legend>
    <div>{options.map(([id, label, icon]) => {
      const Icon = icon;
      return <button key={id} type="button" aria-pressed={value === id} onClick={() => onChoose(id)}>
        <Icon size={18} aria-hidden="true" />{label}
      </button>;
    })}</div>
  </fieldset>;
}

// Optional and private. Skipping it changes nothing: the lesson is already complete.
function LessonFeedback({ path, askLink, preview }) {
  const [saved, setSaved] = useState({});
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const [closed, setClosed] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (preview) return;
    let active = true;
    academyRequest(path + "/feedback").then(({ feedback }) => {
      if (!active || !feedback) return;
      setSaved(feedback);
      setNote(feedback.note || "");
    }).catch(() => {});
    return () => { active = false; };
  }, [path, preview]);

  async function save(change) {
    setSaved((current) => ({ ...current, ...change }));
    if (preview) {
      setStatus("This is a preview, so nothing was saved.");
      return;
    }
    try {
      const { feedback } = await academyRequest(path + "/feedback", { method: "PUT", body: change });
      setSaved(feedback);
      setStatus("Thank you! Your tutor will see this.");
    } catch (failure) {
      setStatus(portalErrorMessage(failure, "feedback"));
    }
  }

  if (closed) return null;
  return <section className="academy-guided-feedback" aria-labelledby={titleId}>
    <header>
      <h4 id={titleId}>One last thing <small>Optional</small></h4>
      <button type="button" className="academy-guided-skip" onClick={() => setClosed(true)}>Skip</button>
    </header>
    <ChoiceRow legend={"How did you feel about today\u2019s lesson?"} options={feelings} value={saved.feeling}
      onChoose={(feeling) => save({ feeling })} />
    <ChoiceRow legend="Are you excited for our next session?" options={sessions} value={saved.nextSession}
      onChoose={(nextSession) => save({ nextSession })} />
    <form className="academy-guided-note" onSubmit={(event) => {
      event.preventDefault();
      if (note.trim()) save({ note: note.trim() });
    }}>
      <label htmlFor={titleId + "-note"}>Is there anything you would like to practise again or learn next?</label>
      <textarea id={titleId + "-note"} className="form-input" rows={2} maxLength={500} value={note}
        onChange={(event) => setNote(event.target.value)} />
      {note.trim() && note.trim() !== (saved.note || "") && <div><button type="submit" className="btn btn-outline">Send my note</button></div>}
    </form>
    <p className="academy-guided-feedback-status" role="status">{status}</p>
    {saved.nextSession === "question" && !preview && <div><Link className="btn btn-outline" to={askLink}>
      <MessageSquare size={17} aria-hidden="true" /> Ask my question
    </Link></div>}
    <small>Only your tutor sees your answers.</small>
  </section>;
}

// Guided Learning: Learn → Quick Quiz → Completed. One presentation, one friendly quiz, one celebration.
// preview shows staff what the student sees without saving a slide position, quiz answers or feedback.
export default function AcademyGuidedLesson({ course, lesson, path, first = false, next, upcoming = false, onNext, onRefresh,
  openOutline, titleRef, preview = false }) {
  const { user } = useAuth();
  const name = preview ? "" : (user?.name || "").trim().split(/\s+/)[0];
  const coursePath = "/academy/courses/" + course.id;
  const [materials, setMaterials] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [start, setStart] = useState(preview ? 1 : null);
  const [previewQuiz, setPreviewQuiz] = useState(null);
  const [stage, setStage] = useState(lesson.completedAt && !preview ? "done" : "learn");
  const [fresh, setFresh] = useState(false);
  const [slides, setSlides] = useState({ page: 0, total: 0 });
  const [finishing, setFinishing] = useState(false);
  const [finishError, setFinishError] = useState("");
  const saveTimer = useRef(null);
  const root = useRef(null);
  const stageHeading = useRef(null);
  const moved = useRef(false);
  const completed = Boolean(lesson.completedAt);
  const quiz = preview ? previewQuiz : lesson.homework?.find((item) => item.hasQuiz !== false);
  const deck = materials?.find((file) => file.presentation);
  const askLink = "/student/ask?" + new URLSearchParams({ course: course.id, lesson: lesson.id });
  const intro = (lesson.instructions || "").trim();
  const stages = [["learn", "Learn"], ...(quiz ? [["quiz", "Quick Quiz"]] : []), ["done", "Completed"]];
  const at = stages.findIndex(([id]) => id === stage);

  useEffect(() => {
    let active = true;
    academyRequest(path + "/materials").then((data) => { if (active) setMaterials(data.materials); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "presentation")); });
    return () => { active = false; };
  }, [path, attempt]);

  useEffect(() => {
    if (preview) return;
    let active = true;
    academyRequest(path + "/position").then(({ slide }) => { if (active) setStart(slide); })
      .catch(() => { if (active) setStart(1); });
    return () => { active = false; };
  }, [path, preview]);

  useEffect(() => {
    if (!preview) return;
    let active = true;
    academyRequest(coursePath + "/assignments").then(({ assignments }) => {
      if (active) setPreviewQuiz(assignments.find((item) => item.lesson_id === lesson.id && item.hasQuiz && !item.archivedAt) || null);
    }).catch(() => {});
    return () => { active = false; };
  }, [coursePath, lesson.id, preview]);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    stageHeading.current?.focus({ preventScroll: true });
    root.current?.scrollIntoView({ block: "start" });
  }, [stage]);

  function go(target) {
    moved.current = true;
    setStage(target);
  }

  // Remembers the slide so the student can sign out and continue later.
  function rememberSlide(page, total) {
    setSlides({ page, total });
    if (preview) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      academyRequest(path + "/position", { method: "PUT", body: { slide: page } }).catch(() => {});
    }, 400);
  }

  async function celebrate() {
    setFresh(true);
    go("done");
    if (!preview) await onRefresh?.();
  }

  async function afterSlides() {
    if (completed) return go("done");
    if (quiz) return go("quiz");
    if (preview) return celebrate();
    setFinishing(true);
    setFinishError("");
    try {
      await academyRequest(path + "/completion", { method: "PUT", body: {} });
      await celebrate();
    } catch (failure) {
      setFinishError(portalErrorMessage(failure, "lesson"));
    } finally {
      setFinishing(false);
    }
  }

  const continueLabel = completed ? "Finish" : quiz ? "Ready for my quiz" : finishing ? "Saving…" : "I have finished";
  const viewer = { guided: true, initialPage: slides.page || start || 1, onPage: rememberSlide, continueLabel,
    hint: slideHint(slides.page, slides.total, completed) };

  return <article className="academy-guided" data-stage={stage} ref={root}>
    {preview && <p className="academy-guided-preview-note">Student preview. Nothing you do here is saved.</p>}
    <header className="academy-guided-banner">
      <div className="academy-guided-welcome">
        <p className="academy-guided-hello">Welcome back{name ? ", " + name : ""}!</p>
        <p className="academy-guided-sub">{intro && intro.length <= 160 ? intro : welcomeLine}</p>
        <h3 className="academy-guided-title" key={lesson.id} tabIndex={-1} ref={titleRef}>
          <Presentation size={17} aria-hidden="true" /><span>{lesson.title}</span>
        </h3>
      </div>
      <div className="academy-guided-side">
        <ol className="academy-guided-stages" aria-label="Lesson progress">
          {stages.map(([id, label], index) => <li key={id} data-state={index < at || (id === "done" && stage === "done") ? "done" : index === at ? "now" : "later"}
            aria-current={index === at ? "step" : undefined}>
            <span aria-hidden="true">{index < at || (id === "done" && stage === "done") ? <Check size={14} strokeWidth={3} /> : index + 1}</span>{label}
          </li>)}
        </ol>
        {openOutline && <button type="button" className="academy-guided-lessons" onClick={openOutline}>
          <List size={16} aria-hidden="true" /> My lessons
        </button>}
      </div>
    </header>

    {stage === "learn" && <section className="academy-guided-learn" aria-label="Presentation">
      {error && <div className="academy-guided-card"><p role="alert">{error}</p>
        <div><button type="button" className="btn btn-outline" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Try again</button></div></div>}
      {!error && (!materials || start === null) && <p role="status">Opening your presentation…</p>}
      {!error && materials && start !== null && (deck
        ? <AcademyInlineMaterial path={path + "/materials"} file={deck} presentation fitToViewport viewer={viewer} onContinue={afterSlides} />
        : <div className="academy-guided-card">
          {intro.length > 160 ? <AcademyFormatted html={lesson.instructionsHtml} text={lesson.instructions} />
            : <p>Your presentation for this lesson is being prepared.</p>}
          {(quiz || lesson.canComplete !== false) && <div><button type="button" className="btn btn-primary academy-guided-main" disabled={finishing}
            onClick={afterSlides}>{continueLabel} <ArrowRight size={18} aria-hidden="true" /></button></div>}
        </div>)}
      {finishError && <p className="text-error" role="alert">{finishError}</p>}
    </section>}

    {stage === "quiz" && quiz && <AcademyGuidedQuiz path={coursePath + "/assignments/" + quiz.id} preview={preview}
      onBack={() => go("learn")} onFinished={celebrate} />}

    {stage === "done" && <>
      <section className="academy-guided-celebration" aria-label="Lesson completed">
        {fresh && <div className="academy-guided-confetti" aria-hidden="true">
          {confetti.map(([left, delay, tone], index) => <i key={index} data-tone={tone} style={{ left: left + "%", animationDelay: delay + "s" }} />)}
        </div>}
        <span className="academy-guided-done-mark" data-fresh={fresh || undefined} aria-hidden="true"><Check size={34} strokeWidth={2.8} /></span>
        <h4 tabIndex={-1} ref={stageHeading}>You did it{name ? ", " + name : ""}!</h4>
        <p className="academy-guided-done-line">{lesson.completionMessage || (first ? "You’ve completed your first lesson." : "You’ve completed today’s lesson.")}</p>
        <p>Be proud of yourself. Every lesson makes technology feel a little more familiar.</p>
        <div className="academy-guided-next">
          {next && !next.locked && <button type="button" className={"btn btn-primary academy-guided-main" + (fresh ? " academy-pulse" : "")} onClick={onNext}>
            Start my next lesson <ArrowRight size={18} aria-hidden="true" />
          </button>}
          {next?.locked && <p className="academy-guided-soon"><Lock size={18} aria-hidden="true" />
            {next.lockReason || "Your next lesson opens after this one is complete."}</p>}
          {!next && (upcoming || !course.certificateEnabled || preview) && <p className="academy-guided-soon">
            <Sparkles size={18} aria-hidden="true" />{comingSoon}</p>}
          {!next && !upcoming && course.certificateEnabled && !preview && <Link className="btn btn-primary academy-guided-main"
            to={"/student/certificates?" + new URLSearchParams({ course: course.id })}><Award size={18} aria-hidden="true" /> See my certificate</Link>}
        </div>
        <div className="academy-guided-again">
          <button type="button" className="btn btn-outline" onClick={() => go("learn")}><Presentation size={17} aria-hidden="true" /> See my slides again</button>
          {quiz && <button type="button" className="btn btn-outline" onClick={() => go("quiz")}><RotateCcw size={16} aria-hidden="true" /> Practise the quiz again</button>}
        </div>
      </section>
      <LessonFeedback path={path} askLink={askLink} preview={preview} />
    </>}

    {!preview && <p className="academy-guided-help"><Link to={askLink}><LifeBuoy size={16} aria-hidden="true" /> Need help? Ask my tutor</Link></p>}
  </article>;
}

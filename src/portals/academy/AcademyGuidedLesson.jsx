import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Award, BookOpen, CalendarCheck, Check, CircleHelp, CirclePlay, Heart, LifeBuoy, List, Lock,
  Presentation, RotateCcw, Sparkles, ThumbsUp, Layers,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyInlineMaterial from "./AcademyInlineMaterial.jsx";
import AcademyGuidedQuiz from "./AcademyGuidedQuiz.jsx";
import AcademyLessonVideo from "./AcademyLessonVideo.jsx";
import { AcademyFormatted } from "./AcademyRichText.jsx";
import "./academy-guided.css";

// Every sentence a student reads on this page lives here, so the tone can be adjusted in one place.
const words = {
  welcome: "Ready to revisit what we learned together?",
  choose: "Choose the way you prefer. Both cover the same lesson.",
  videoTitle: "Watch the video", videoDetail: "A calm, narrated walk-through with captions.",
  slidesTitle: "Read the slides", slidesDetail: "Go through the pictures at your own pace.",
  toQuiz: "Ready for my short quiz?", skipToQuiz: "Go to the quiz",
  videoHint: "Take your time. You can pause whenever you like.",
  videoDone: "Well done. You have watched the whole video.",
  encouragement: "You are becoming more confident with technology, one step at a time. Well done.",
  comingSoon: "Your next lesson is coming soon. We’ll learn something new together!",
};
const feelings = [["loved", "I really enjoyed it", Heart], ["helpful", "It was very helpful", ThumbsUp], ["practice", "I’d like a little more practice", RotateCcw]];
const methods = [["video", "Watching the video", CirclePlay], ["slides", "Reading the slides", BookOpen], ["both", "Both", Layers]];
const sessions = [["excited", "Yes, I’m ready", Sparkles], ["looking_forward", "Looking forward to it", CalendarCheck], ["question", "I have a question first", CircleHelp]];
// Fixed positions keep the celebration identical on every render.
const confetti = [[8, 0, 0], [19, .25, 2], [30, .1, 1], [41, .4, 3], [52, .05, 0], [63, .3, 2], [74, .15, 1], [85, .45, 3],
  [93, .08, 0], [13, .55, 1], [47, .6, 3], [69, .5, 0]];

function slideHint(page, total, completed) {
  if (!total) return "";
  if (page === 1) return "Tap Next when you’re ready.";
  if (page === total) return completed ? "You have seen every slide. Well done." : "Just one more step.";
  if (page === total - 1 || page === Math.ceil(total / 2)) return "You’re doing well.";
  return "Take your time. There is no rush.";
}

function remembered(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function remember(key, value) {
  try { window.localStorage.setItem(key, value); } catch { /* The choice simply is not kept in private browsing. */ }
}

// "Day 1 — Getting Comfortable with Your MacBook" becomes a small label and a short title.
function lessonName(title) {
  const [label, ...rest] = String(title || "").split(/\s+[—–-]\s+/);
  return rest.length && label.length <= 24 ? { label, title: rest.join(" — ") } : { label: "Today’s lesson", title };
}

function ChoiceRow({ legend, options, value, onChoose }) {
  return <fieldset className="academy-guided-ask">
    <legend>{legend}</legend>
    <div>{options.map(([id, label, icon]) => {
      const Icon = icon;
      return <button key={id} type="button" aria-pressed={value === id} onClick={() => onChoose(id)}>
        <Icon size={22} aria-hidden="true" /><span>{label}</span>
      </button>;
    })}</div>
  </fieldset>;
}

// Optional and private. Skipping it changes nothing: the lesson is already complete.
function LessonFeedback({ path, askLink, preview, hasVideo }) {
  const [saved, setSaved] = useState({});
  const [status, setStatus] = useState("");
  const [closed, setClosed] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (preview) return;
    let active = true;
    academyRequest(path + "/feedback").then(({ feedback }) => { if (active && feedback) setSaved(feedback); }).catch(() => {});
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
      setStatus("Thank you. Your tutor will see this.");
    } catch (failure) {
      setStatus(portalErrorMessage(failure, "feedback"));
    }
  }

  if (closed) return null;
  return <section className="academy-guided-feedback" aria-labelledby={titleId}>
    <header>
      <h4 id={titleId}>A quick word, if you like <small>Optional</small></h4>
      <button type="button" className="academy-guided-skip" onClick={() => setClosed(true)}>Skip</button>
    </header>
    <ChoiceRow legend={"How did you find today\u2019s revision?"} options={feelings} value={saved.feeling}
      onChoose={(feeling) => save({ feeling })} />
    {hasVideo && <ChoiceRow legend="Which way did you prefer to learn?" options={methods} value={saved.method}
      onChoose={(method) => save({ method })} />}
    <ChoiceRow legend="Ready for the next lesson?" options={sessions} value={saved.nextSession}
      onChoose={(nextSession) => save({ nextSession })} />
    <p className="academy-guided-feedback-status" role="status">{status}</p>
    {saved.nextSession === "question" && !preview && <div><Link className="btn btn-outline" to={askLink}>
      <CircleHelp size={18} aria-hidden="true" /> Ask my question
    </Link></div>}
    <small>Only your tutor sees your answers.</small>
  </section>;
}

// Guided Learning: Welcome → choose how to revise → Learn → Quick quiz → Completed.
// The video and the slides cover the same lesson; the student needs only one of them before the quiz.
// preview shows staff what the student sees without saving a place, quiz answers or feedback.
export default function AcademyGuidedLesson({ course, lesson, path, first = false, next, upcoming = false, onNext, onRefresh,
  openOutline, titleRef, preview = false }) {
  const { user } = useAuth();
  const name = preview ? "" : (user?.name || "").trim().split(/\s+/)[0];
  const owner = String(user?._id || user?.id || "me");
  const coursePath = "/academy/courses/" + course.id;
  const methodKey = "academy-learning-method:" + owner;
  const videoKey = preview ? null : "academy-video:" + lesson.id + ":" + owner;
  const [materials, setMaterials] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [start, setStart] = useState(preview ? 1 : null);
  const [previewQuiz, setPreviewQuiz] = useState(null);
  const completed = Boolean(lesson.completedAt);
  const [stage, setStage] = useState(completed && !preview ? "done" : "welcome");
  const [mode, setMode] = useState("video");
  const [watched, setWatched] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [slides, setSlides] = useState({ page: 0, total: 0 });
  const [finishing, setFinishing] = useState(false);
  const [finishError, setFinishError] = useState("");
  const saveTimer = useRef(null);
  const shown = useRef(null);
  const root = useRef(null);
  const stageHeading = useRef(null);
  const moved = useRef(false);
  const quiz = preview ? previewQuiz : lesson.homework?.find((item) => item.hasQuiz !== false);
  const role = (wanted) => materials?.find((file) => file.role === wanted);
  const deck = materials?.find((file) => file.presentation);
  const video = materials && (role("video") || role("video-tall")) ? { video: role("video"), tall: role("video-tall"),
    captions: role("captions"), chapters: role("chapters"), poster: role("poster"), posterTall: role("poster-tall") } : null;
  const hasVideo = Boolean(video);
  const usual = remembered(methodKey);
  const askLink = "/student/ask?" + new URLSearchParams({ course: course.id, lesson: lesson.id });
  const intro = (lesson.instructions || "").trim();
  const named = lessonName(lesson.title);
  const stages = [["learn", "Learn"], ...(quiz ? [["quiz", "Quiz"]] : []), ["done", "Completed"]];
  const at = stages.findIndex(([id]) => id === (stage === "welcome" ? "learn" : stage));
  const ready = !error && materials && start !== null;

  useEffect(() => {
    let active = true;
    academyRequest(path + "/materials").then((data) => { if (active) setMaterials(data.materials); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "lesson")); });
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

  // A lesson without a video opens its slides straight away: there is nothing to choose.
  useEffect(() => {
    if (materials && !hasVideo && stage === "welcome") { setMode("slides"); setStage("learn"); }
  }, [materials, hasVideo, stage]);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    stageHeading.current?.focus({ preventScroll: true });
    root.current?.scrollIntoView({ block: "start" });
  }, [stage, mode]);

  function go(target) {
    moved.current = true;
    setStage(target);
  }

  function learn(way) {
    shown.current = null;
    if (!preview) remember(methodKey, way);
    setMode(way);
    go("learn");
  }

  // Remembers the slide after the student moves, so opening the lesson never changes the saved place by itself.
  function rememberSlide(page, total) {
    setSlides({ page, total });
    const before = shown.current;
    shown.current = page;
    if (preview || before === null || before === page) return;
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

  async function afterLearning() {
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

  const continueLabel = completed ? "Finish" : quiz ? words.toQuiz : finishing ? "Saving…" : "I have finished";
  const viewer = { guided: true, initialPage: slides.page || start || 1, onPage: rememberSlide, continueLabel,
    hint: slideHint(slides.page, slides.total, completed) };
  const way = (id, Icon, title, detail) => <button type="button" className={"academy-guided-way" + (id === (usual === "slides" ? "slides" : "video") ? " academy-pulse" : "")}
    data-way={id} data-usual={usual === id || undefined} onClick={() => learn(id)}>
    <span className="academy-guided-way-icon" aria-hidden="true"><Icon size={30} /></span>
    <span className="academy-guided-way-text">
      <strong>{title}</strong>
      <small>{detail}</small>
      {id === "video" && <em>Recommended</em>}
      {usual === id && id !== "video" && <em>Your choice last time</em>}
    </span>
    <ArrowRight className="academy-guided-way-go" size={22} aria-hidden="true" />
  </button>;

  return <article className="academy-guided" data-stage={stage} data-mode={stage === "learn" ? mode : undefined} ref={root}>
    {preview && <p className="academy-guided-preview-note">Student preview. Nothing you do here is saved.</p>}
    <header className="academy-guided-head">
      <div className="academy-guided-name">
        <p className="academy-guided-day">{named.label}</p>
        <h3 className="academy-guided-title" key={lesson.id} tabIndex={-1} ref={titleRef}>{named.title}</h3>
      </div>
      <ol className="academy-guided-steps" aria-label="Lesson progress">
        {stages.map(([id, label], index) => {
          const done = index < at || (id === "done" && stage === "done");
          return <li key={id} data-state={done ? "done" : index === at ? "now" : "later"} aria-current={index === at ? "step" : undefined}>
            <span aria-hidden="true">{done ? <Check size={13} strokeWidth={3} /> : index + 1}</span>{label}
          </li>;
        })}
      </ol>
    </header>

    {error && <div className="academy-guided-card"><p role="alert">{error}</p>
      <div><button type="button" className="btn btn-outline" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Try again</button></div></div>}
    {!error && !ready && stage !== "done" && <p className="academy-guided-wait" role="status">Opening your lesson…</p>}

    {stage === "welcome" && ready && video && <section className="academy-guided-welcome" aria-label="Choose how to revise">
      <h4 className="academy-guided-hello" tabIndex={-1} ref={stageHeading}>Welcome back{name ? ", " + name : ""}!</h4>
      <p className="academy-guided-sub">{intro && intro.length <= 160 ? intro : words.welcome}</p>
      <div className="academy-guided-ways">
        {way("video", CirclePlay, words.videoTitle, words.videoDetail)}
        {deck && way("slides", BookOpen, words.slidesTitle, words.slidesDetail)}
      </div>
      {deck && <p className="academy-guided-hint">{words.choose}</p>}
    </section>}

    {stage === "learn" && ready && mode === "video" && video && <section className="academy-guided-learn" aria-label="Lesson video">
      <h4 className="sr-only" tabIndex={-1} ref={stageHeading}>Lesson video</h4>
      <AcademyLessonVideo path={path + "/materials"} files={video} positionKey={videoKey} title={"Video: " + named.title}
        hint={watched ? words.videoDone : words.videoHint} onEnded={() => setWatched(true)} />
      {watched && (quiz || lesson.canComplete !== false) && <div className="academy-guided-after">
        <button type="button" className="btn btn-primary academy-action-success academy-guided-main academy-pulse"
          disabled={finishing} onClick={afterLearning}>{continueLabel} <ArrowRight size={19} aria-hidden="true" /></button>
      </div>}
      <p className="academy-guided-switch">
        {deck && <button type="button" className="academy-guided-link" onClick={() => learn("slides")}><BookOpen size={17} aria-hidden="true" /> Read the slides instead</button>}
        {!watched && (quiz || completed) && <button type="button" className="academy-guided-link" onClick={afterLearning}>
          {completed ? "Back to my results" : words.skipToQuiz} <ArrowRight size={16} aria-hidden="true" /></button>}
      </p>
    </section>}

    {stage === "learn" && ready && (mode === "slides" || !video) && <section className="academy-guided-learn" aria-label="Presentation">
      <h4 className="sr-only" tabIndex={-1} ref={stageHeading}>Lesson slides</h4>
      {deck
        ? <AcademyInlineMaterial path={path + "/materials"} file={deck} presentation fitToViewport viewer={viewer} onContinue={afterLearning} />
        : <div className="academy-guided-card">
          {intro.length > 160 ? <AcademyFormatted html={lesson.instructionsHtml} text={lesson.instructions} />
            : <p>Your lesson is being prepared. Please check back soon.</p>}
          {(quiz || lesson.canComplete !== false) && <div><button type="button" className="btn btn-primary academy-guided-main" disabled={finishing}
            onClick={afterLearning}>{continueLabel} <ArrowRight size={18} aria-hidden="true" /></button></div>}
        </div>}
      {video && <p className="academy-guided-switch">
        <button type="button" className="academy-guided-link" onClick={() => learn("video")}><CirclePlay size={17} aria-hidden="true" /> Watch the video instead</button>
      </p>}
    </section>}
    {finishError && <p className="text-error" role="alert">{finishError}</p>}

    {stage === "quiz" && quiz && <AcademyGuidedQuiz path={coursePath + "/assignments/" + quiz.id} preview={preview}
      onBack={() => go(video ? "welcome" : "learn")} onFinished={celebrate} />}

    {stage === "done" && <>
      <section className="academy-guided-celebration" aria-label="Lesson completed">
        {fresh && <div className="academy-guided-confetti" aria-hidden="true">
          {confetti.map(([left, delay, tone], index) => <i key={index} data-tone={tone} style={{ left: left + "%", animationDelay: delay + "s" }} />)}
        </div>}
        <span className="academy-guided-done-mark" data-fresh={fresh || undefined} aria-hidden="true">
          <svg viewBox="0 0 52 52" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 27.5 22.5 37 40 16.5" pathLength="1" />
          </svg>
        </span>
        <h4 tabIndex={-1} ref={stageHeading}>You did it{name ? ", " + name : ""}!</h4>
        <p className="academy-guided-done-line">{lesson.completionMessage || (first ? "You’ve completed your first lesson." : "You’ve completed today’s lesson.")}</p>
        <p>{words.encouragement}</p>
        <div className="academy-guided-next">
          {next && !next.locked && <button type="button" className={"btn btn-primary academy-guided-main" + (fresh ? " academy-pulse" : "")} onClick={onNext}>
            Start my next lesson <ArrowRight size={18} aria-hidden="true" />
          </button>}
          {next?.locked && <p className="academy-guided-soon"><Lock size={18} aria-hidden="true" />
            {next.lockReason || "Your next lesson opens after this one is complete."}</p>}
          {!next && (upcoming || !course.certificateEnabled || preview) && <p className="academy-guided-soon">
            <Sparkles size={18} aria-hidden="true" />{words.comingSoon}</p>}
          {!next && !upcoming && course.certificateEnabled && !preview && <Link className="btn btn-primary academy-guided-main"
            to={"/student/certificates?" + new URLSearchParams({ course: course.id })}><Award size={18} aria-hidden="true" /> See my certificate</Link>}
        </div>
        <div className="academy-guided-again">
          {video && <button type="button" className="academy-guided-link" onClick={() => learn("video")}><CirclePlay size={17} aria-hidden="true" /> Watch the video again</button>}
          {deck && <button type="button" className="academy-guided-link" onClick={() => learn("slides")}><Presentation size={17} aria-hidden="true" /> See the slides again</button>}
          {quiz && <button type="button" className="academy-guided-link" onClick={() => go("quiz")}><RotateCcw size={16} aria-hidden="true" /> Practise the quiz again</button>}
        </div>
      </section>
      <LessonFeedback path={path} askLink={askLink} preview={preview} hasVideo={Boolean(video)} />
    </>}

    {!preview && <p className="academy-guided-help">
      {openOutline && (next || !first) && <button type="button" className="academy-guided-link" onClick={openOutline}><List size={16} aria-hidden="true" /> My lessons</button>}
      <Link className="academy-guided-link" to={askLink}><LifeBuoy size={16} aria-hidden="true" /> Need help? Ask my tutor</Link>
    </p>}
  </article>;
}

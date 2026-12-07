import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, BookOpen, ChevronRight, ClipboardCheck, Download, FileText, History, Link2, MessageCircleQuestionMark,
  RefreshCw, Send, SlidersHorizontal, Sparkles, Trash2, WandSparkles,
} from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { downloadAcademyFile } from "./academyFiles.js";
import AcademyProposal from "./AcademyProposal.jsx";
import AcademyQuizBuilder from "./AcademyQuizBuilder.jsx";
import AcademyStudioVisualReview from "./AcademyStudioVisualReview.jsx";
import { resolveStudioMode, studioModes } from "./academyStudioRequest.js";
import "./academy.css";
import "./academy-studio.css";

const materialLabels = {
  outline: "Course outline", lesson: "Lessons", slides: "PowerPoint", handout: "PDF handouts",
  assignment: "Homework", quiz: "Quizzes and answer keys", tutorNotes: "Tutor notes",
  criteria: "Checklists", revision: "Revision notes", revisionScript: "Revision video scripts",
};
const primaryFields = [
  ["title", "Course name", 160], ["topic", "Topic", 180], ["audience", "Who is learning?", 180],
  ["language", "Language", 80], ["style", "Teaching style", 120],
];
const details = [
  ["description", "Course description", 1200], ["objectives", "Learning goals", 1000],
];
const usd = (cents) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "USD" }).format(cents / 100);

function DraftReview({ draft, setDraft }) {
  function setModule(index, key, value) {
    setDraft((current) => ({ ...current, modules: current.modules.map((module, position) =>
      position === index ? { ...module, [key]: value } : module) }));
  }
  return <div className="stack">
    <label className="form-field"><span className="form-label">Draft title</span>
      <input className="form-input" value={draft.title} maxLength={160} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
    <label className="form-field"><span className="form-label">Draft description</span>
      <textarea className="form-input" rows={3} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></label>
    {draft.modules.map((module, index) => <details className="academy-disclosure academy-studio-module" key={index}>
      <summary>{index + 1}. {module.title}</summary>
      <div className="stack">
        <label className="form-field"><span className="form-label">Module title</span>
          <input className="form-input" value={module.title} maxLength={160} onChange={(event) => setModule(index, "title", event.target.value)} /></label>
        {Object.keys(materialLabels).filter((key) => typeof module[key] === "string").map((key) =>
          <label className="form-field" key={key}><span className="form-label">{materialLabels[key]}</span>
            <textarea className="form-input" rows={4} value={module[key]} onChange={(event) => setModule(index, key, event.target.value)} />
          </label>)}
        {["objectives", "activities", "criteria"].map((key) => <label className="form-field" key={key}>
          <span className="form-label">{({ objectives: "Goals", activities: "Practice", criteria: "Checklist" })[key]}</span>
          <textarea className="form-input" rows={3} value={module[key].join("\n")}
            onChange={(event) => setModule(index, key, event.target.value.split("\n"))} />
        </label>)}
        {module.slides.length > 0 && <details className="academy-disclosure"><summary>PowerPoint slides</summary>
          {module.slides.map((slide, slideIndex) => <div className="stack" key={slideIndex}>
            <label className="form-field"><span className="form-label">Slide {slideIndex + 1} title</span>
              <input className="form-input" value={slide.title} onChange={(event) => setModule(index, "slides",
                module.slides.map((item, position) => position === slideIndex ? { ...item, title: event.target.value } : item))} />
            </label>
            <label className="form-field"><span className="form-label">Slide points</span>
              <textarea className="form-input" value={slide.points.join("\n")} onChange={(event) => setModule(index, "slides",
                module.slides.map((item, position) => position === slideIndex ? { ...item, points: event.target.value.split("\n") } : item))} />
            </label>
          </div>)}
        </details>}
        {module.quiz.length > 0 && <details className="academy-disclosure"><summary>Quiz and answers</summary>
          {module.quiz.map((question, questionIndex) => <div className="form-grid-2" key={questionIndex}>
            {["question","answer"].map((key) => <label className="form-field" key={key}>
              <span className="form-label">{key === "question" ? "Question" : "Answer"}</span>
              <textarea className="form-input" value={question[key]} onChange={(event) => setModule(index, "quiz",
                module.quiz.map((item, position) => position === questionIndex ? { ...item, [key]: event.target.value } : item))} />
            </label>)}
          </div>)}
        </details>}
      </div>
    </details>)}
  </div>;
}

function StudioPreferences() {
  return <div className="stack">
    <div className="academy-studio-grid">
      {primaryFields.map(([name, label, maxLength]) => <label key={name} className="form-field"><span className="form-label">{label}</span>
        <input name={name} className="form-input" maxLength={maxLength} defaultValue={name === "language" ? "English (Canada)" : ""} />
      </label>)}
      <label className="form-field"><span className="form-label">Experience</span><select name="level" className="form-input">
        <option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
      <label className="form-field"><span className="form-label">Delivery</span><select name="delivery" className="form-input">
        <option>In person</option><option>Online</option><option>Hybrid</option><option>Self-paced</option></select></label>
      <label className="form-field"><span className="form-label">Learning approach</span><select name="preference" className="form-input">
        <option>Practical</option><option>Mixed</option><option>Theoretical</option></select></label>
      {[
        ["totalHours", "Training hours", 1, .25, 200, .25],
        ["moduleCount", "Modules", 1, 1, 12, 1],
        ["sessionMinutes", "Minutes per session", 60, 15, 480, 1],
      ].map(([name, label, defaultValue, min, max, step]) => <label className="form-field" key={name}><span className="form-label">{label}</span>
        <input type="number" className="form-input" name={name} defaultValue={defaultValue} min={min} max={max} step={step} required />
      </label>)}
    </div>
    {details.map(([name, label, maxLength]) => <label className="form-field" key={name}><span className="form-label">{label}</span>
      <textarea className="form-input" name={name} maxLength={maxLength} rows={3} />
    </label>)}
    <fieldset className="academy-studio-checks"><legend>Override draft materials</legend>
      {Object.entries(materialLabels).map(([value, label]) => <label key={value}>
        <input type="checkbox" name="materials" value={value} /> {label}
      </label>)}
    </fieldset>
  </div>;
}

export default function AcademyStudio({ role }) {
  const home = role === "admin" ? "/admin/training" : "/tutor/dashboard";
  const [params, setParams] = useSearchParams();
  const courseId = params.get("course");
  const contextKind = ["module", "lesson", "assignment", "quiz"].find((key) => params.has(key)) || "course";
  const contextId = contextKind === "course" ? courseId : params.get(contextKind);
  const context = { kind: contextKind, ...(contextId && { id: contextId }) };
  const [mode, setMode] = useState(() => params.get("preset") === "materials" ? "materials" : "auto");
  const [prompt, setPrompt] = useState(() => params.get("topic") ? "Create teaching materials for " + params.get("topic").slice(0, 180) : "");
  const [answer, setAnswer] = useState("");
  const [clarification, setClarification] = useState(null);
  const [status, setStatus] = useState(null);
  const [review, setReview] = useState(null);
  const [saved, setSaved] = useState(null);
  const [scope, setScope] = useState(null);
  const [courses, setCourses] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyVersion, setHistoryVersion] = useState(0);
  const [artifactModule, setArtifactModule] = useState(0);
  const [attachment, setAttachment] = useState("");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [scopeError, setScopeError] = useState("");
  const request = useRef(null);
  const inFlight = useRef(false);
  const workspace = useRef(null);
  const reviewHeading = useRef(null);
  const clarificationInput = useRef(null);
  const outlineCourseId = saved?.id || courseId;
  const activeScope = scope?.id === outlineCourseId ? scope : null;
  const modules = activeScope?.modules ?? [];
  const assignments = activeScope?.assignments ?? [];
  const lessons = modules.flatMap((module) => module.lessons);
  const selectedModule = modules.find(({ id }) => id === contextId && contextKind === "module");
  const selectedLesson = lessons.find(({ id }) => id === contextId && contextKind === "lesson");
  const selectedAssignment = assignments.find(({ id }) => id === contextId && ["assignment", "quiz"].includes(contextKind));
  const activeCourse = courses.find(({ id }) => id === courseId);
  const contextLabel = selectedModule?.title || selectedLesson?.title || selectedAssignment?.title || activeCourse?.title;
  const lessonId = selectedLesson?.id || selectedAssignment?.lesson_id || "";
  const scopedReview = review?.courseId === courseId ? review : null;
  const draft = scopedReview?.kind === "studio" ? scopedReview.result : null;
  const reviewId = scopedReview?.id;

  useEffect(() => {
    let current = true;
    academyRequest("/academy/studio/status").then((data) => { if (current) setStatus(data); })
      .catch(() => { if (current) setStatus({ enabled: false }); });
    academyRequest("/academy/courses").then(({ courses }) => { if (current) setCourses(courses); })
      .catch((failure) => { if (current) setScopeError(portalErrorMessage(failure, "course list")); });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    let current = true;
    academyRequest("/academy/studio/history").then(({ drafts }) => { if (current) setHistory(drafts); }).catch(() => {});
    return () => { current = false; };
  }, [historyVersion]);

  useEffect(() => {
    if (!outlineCourseId) return;
    let current = true;
    const path = "/academy/courses/" + outlineCourseId;
    Promise.all([academyRequest(path + "/outline"), academyRequest(path + "/assignments")])
      .then(([outline, homework]) => {
        if (current) setScope({ id: outlineCourseId, modules: outline.modules, assignments: homework.assignments });
      })
      .catch((failure) => { if (current) setScopeError(portalErrorMessage(failure, "course context")); });
    return () => { current = false; };
  }, [outlineCourseId]);

  useEffect(() => { if (reviewId) reviewHeading.current?.focus(); }, [reviewId]);
  useEffect(() => { if (clarification) clarificationInput.current?.focus(); }, [clarification]);

  async function run(label, operation) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(label); setError(""); setMessage("");
    try { await operation(); }
    catch (failure) { setError(portalErrorMessage(failure, label.toLowerCase())); }
    finally { inFlight.current = false; setBusy(""); }
  }

  function resetClarification() { setClarification(null); setAnswer(""); }

  function chooseContext(value) {
    const [kind, id] = value.split(":");
    const nextCourse = kind === "course" ? id : courseId;
    if (nextCourse !== (courseId || "") && scopedReview && !window.confirm("Switch courses and close this review?")) return;
    const next = nextCourse ? { course: nextCourse } : {};
    if (kind !== "course") next[kind] = id;
    setScopeError("");
    setParams(next);
    resetClarification();
    if (nextCourse !== (courseId || "")) {
      setSaved(null); setReview(null); setAttachment("");
    }
  }

  async function requestDraft(path, body) {
    const signature = JSON.stringify([path, body]);
    if (request.current?.signature !== signature) request.current = { signature, id: crypto.randomUUID() };
    const response = await academyRequest(path, { method: "POST", body: { ...body, requestKey: request.current.id } });
    request.current = null;
    return response;
  }

  function generate(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const input = Object.fromEntries(values);
    const text = prompt.trim();
    const reply = answer.trim();
    if (!text || (clarification && !reply)) return;
    const resolved = resolveStudioMode(mode, contextKind, text);
    const regenerate = event.nativeEvent.submitter?.value === "regenerate";
    const requestPrompt = clarification ? (text + "\n\n" + clarification + "\n" + reply).slice(0, 1600) : text;
    const base = { courseId, ...(courseId && { context }), mode: resolved, prompt: requestPrompt, regenerate };
    if (resolved === "quiz" && !courseId) {
      setError("Choose a course to draft a quiz.");
      return;
    }
    const vague = /\b(?:something|whatever|not sure|better|improve|help)\b/i.test(text);
    const checkBrief = !regenerate && !clarification && (vague || text.split(/\s+/).length < 12);
    void run(checkBrief ? "Reading request" : "Preparing draft", async () => {
      if (checkBrief) {
        const { result } = await requestDraft("/academy/studio/brief", base);
        if (result.questions?.length) {
          setClarification(result.questions[0]);
          return;
        }
      }
      let result;
      let existingQuiz;
      const draftKind = ["quiz", "visual"].includes(resolved) ? resolved : "studio";
      if (resolved === "quiz") {
        if (selectedAssignment?.hasQuiz) {
          const existing = await academyRequest("/academy/courses/" + courseId + "/assignments/" + selectedAssignment.id + "/quiz");
          existingQuiz = existing.quiz;
        }
        result = await requestDraft("/academy/courses/" + courseId + "/draft-quiz", {
          ...base, ...(lessonId && { lessonId }), topic: (input.topic?.trim() || contextLabel || text).slice(0, 160),
        });
      } else if (resolved === "visual") {
        result = await requestDraft("/academy/studio/visuals", base);
      } else {
        const overrides = values.getAll("materials");
        result = await requestDraft("/academy/studio/generate", {
          ...input, ...base,
          topic: input.topic?.trim() || contextLabel?.slice(0, 180) || text.slice(0, 160),
          tutorInstructions: requestPrompt,
          materials: overrides.length ? overrides : studioModes[resolved].materials,
        });
      }
      setReview({
        id: result.id, kind: draftKind, result: result.result, courseId, context, lessonId,
        assignmentId: selectedAssignment?.id, existingQuiz,
        title: selectedAssignment?.title || (contextLabel || input.topic || text).slice(0, 145) + " quiz",
        minutes: Math.round(Number(input.totalHours) * 60),
      });
      setAttachment(lessonId); setArtifactModule(0); setSaved(null); resetClarification();
      setHistoryVersion((version) => version + 1);
      setMessage(result.cached ? "Saved draft reopened." : "Draft ready to review.");
    });
  }

  function save() {
    void run("Saving private course draft", async () => {
      const response = await academyRequest("/academy/studio/drafts/" + scopedReview.id + "/save", {
        method: "POST", body: { draft, estimatedMinutes: scopedReview.minutes },
      });
      setSaved(response.course);
      setMessage("Private course draft saved.");
    });
  }

  function openHistory(item) {
    const kind = item.kind || "studio";
    const resource = { studio: "drafts", visual: "visuals", quiz: "quizzes" }[kind];
    if (!resource) return;
    void run("Opening draft", async () => {
      const response = await academyRequest("/academy/studio/" + resource + "/" + item.id);
      const draftCourse = response.courseId ?? item.courseId ?? null;
      setParams(draftCourse ? { course: draftCourse } : {});
      setScopeError(""); resetClarification();
      setReview({
        id: response.id, kind, courseId: draftCourse, result: response.draft ?? response.result,
        title: item.title || "Practice quiz", minutes: 60,
        applied: Boolean(response.result?.attachment), attached: response.result?.attachment,
      });
      setAttachment(""); setArtifactModule(0);
      setSaved(response.savedCourseId ? { id: response.savedCourseId } : null);
    });
  }

  function discard() {
    if (!scopedReview) return;
    if (scopedReview.kind === "visual" && !scopedReview.applied) {
      void run("Discarding visual draft", async () => {
        await academyRequest("/academy/studio/visuals/" + scopedReview.id + "/discard", {
          method: "POST", body: { confirm: true },
        });
        setReview(null); setHistoryVersion((version) => version + 1);
        setMessage("Visual draft discarded.");
        workspace.current?.focus();
      });
    } else {
      setReview(null);
      workspace.current?.focus();
    }
  }

  function attachVisual(target, blocks, replacement) {
    void run("Attaching visuals", async () => {
      await academyRequest("/academy/studio/visuals/" + scopedReview.id + "/attach", {
        method: "POST", body: { courseId, lessonId: target, blocks, confirm: true, ...replacement },
      });
      setReview((current) => ({ ...current, applied: true, attached: { courseId, lessonId: target } }));
      setMessage("Visuals attached to the lesson.");
    });
  }

  function restoreVisual() {
    const { courseId, lessonId } = scopedReview.attached;
    void run("Restoring former lesson content", async () => {
      await academyRequest("/academy/studio/visuals/" + scopedReview.id + "/restore", {
        method: "POST", body: { courseId, lessonId, confirm: true },
      });
      setReview((current) => ({ ...current, restored: true }));
      setMessage("Former lesson content restored.");
    });
  }

  function exportFile(format, attach) {
    const body = { draft, moduleIndex: artifactModule, format };
    void run(attach ? "Attaching file" : "Preparing file", async () => {
      const path = "/academy/studio/drafts/" + scopedReview.id + (attach ? "/attach" : "/export");
      if (attach) {
        await academyRequest(path, { method: "POST", body: { ...body, lessonId: attachment, courseId: outlineCourseId } });
        setMessage("File attached to the lesson.");
      } else {
        await downloadAcademyFile(path, "academy-material." + format, body);
      }
    });
  }

  const contextValue = contextKind + ":" + (contextId || "");
  const contextChoices = courses.filter(({ status }) => status !== "archived");
  const contextSelected = contextKind === "course" ? !courseId || contextChoices.some(({ id }) => id === courseId)
    : Boolean(selectedModule || selectedLesson || selectedAssignment);
  const formats = [
    ["pptx", "PowerPoint", draft?.modules[artifactModule]?.slides.length],
    ["pdf", "PDF handout", draft?.modules[artifactModule]?.handout?.trim()],
  ].filter(([, , available]) => available);
  const quizPath = scopedReview?.kind === "quiz" ? "/academy/courses/" + scopedReview.courseId + "/assignments" +
    (scopedReview.assignmentId ? "/" + scopedReview.assignmentId : "") : "";
  const reviewContext = scopedReview?.context;
  const preferredOperation = { module: "module-description", lesson: "lesson", assignment: "assignment" }[reviewContext?.kind];

  return <div className="page-shell academy-page academy-studio-page stack">
    <div><Link to={home + (courseId ? "?course=" + courseId : "")} className="btn btn-outline"><ArrowLeft size={17} aria-hidden="true" />
      {courseId ? "Back to course" : "Courses"}</Link></div>
    <header className="academy-studio-intro">
      <span className="academy-studio-mark"><Sparkles aria-hidden="true" /></span>
      <div><h2 className="academy-title">AI Course Studio</h2>
        <p>Describe a lesson, quiz, or teaching resource. Review the draft before using it.</p></div>
    </header>
    {status && !status.enabled && <p className="academy-studio-note" role="status">Claude is unavailable. <Link to={home}>Create a course manually</Link>.</p>}
    <form id="academy-studio-composer" onSubmit={generate} className="academy-studio-composer" aria-label="Ask Academy Studio">
      <label className="form-field"><span className="form-label">What would you like to make or change?</span>
        <textarea ref={workspace} className="form-input academy-studio-prompt" rows={4} maxLength={1150} required
          value={prompt} onChange={(event) => { setPrompt(event.target.value); resetClarification(); }} disabled={Boolean(busy)}
          placeholder="For example, create a beginner-friendly lesson on sharing photos with AirDrop." /></label>
      <div className="academy-studio-controls">
        <label className="form-field"><span className="form-label"><BookOpen size={16} aria-hidden="true" /> Context</span>
          <select className="form-input" value={contextValue} onChange={(event) => chooseContext(event.target.value)} disabled={Boolean(busy)}>
            <option value="course:">New course or standalone draft</option>
            {contextChoices.length > 0 && <optgroup label="Courses">
              {contextChoices.map(({ id, title }) => <option key={id} value={"course:" + id}>{title}</option>)}
            </optgroup>}
            {courseId && modules.length > 0 && <optgroup label="Modules and lessons">
              {modules.map(({ id, title, lessons }) => <Fragment key={id}>
                <option value={"module:" + id}>Module · {title}</option>
                {lessons.map(({ id, title }) => <option key={id} value={"lesson:" + id}>Lesson · {title}</option>)}
              </Fragment>)}
            </optgroup>}
            {courseId && assignments.length > 0 && <optgroup label="Assignments and quizzes">
              {assignments.map(({ id, title, hasQuiz }) => <option key={id} value={(hasQuiz ? "quiz:" : "assignment:") + id}>
                {hasQuiz ? "Quiz" : "Assignment"} · {title}
              </option>)}
            </optgroup>}
            {!contextSelected && <option value={contextValue} disabled>{scopeError ? "Selected context unavailable" : "Loading selected context…"}</option>}
          </select>
        </label>
        <label className="form-field"><span className="form-label"><WandSparkles size={16} aria-hidden="true" /> Draft type</span>
          <select className="form-input" value={mode} onChange={(event) => { setMode(event.target.value); resetClarification(); }} disabled={Boolean(busy)}>
            {Object.entries(studioModes).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      {scopeError && <p role="alert" className="academy-studio-problem">{scopeError}</p>}
      <details className="academy-disclosure academy-studio-preferences">
        <summary><SlidersHorizontal size={17} aria-hidden="true" /> Teaching preferences</summary>
        <StudioPreferences />
      </details>
      {clarification && <div className="academy-studio-follow-up">
        <span className="academy-small-icon"><MessageCircleQuestionMark size={19} aria-hidden="true" /></span>
        <label className="form-field"><span className="form-label">{clarification}</span>
          <textarea ref={clarificationInput} className="form-input" value={answer} onChange={(event) => setAnswer(event.target.value)}
            rows={2} maxLength={280} required disabled={Boolean(busy)} placeholder="Add a little more detail…" /></label>
      </div>}
      <div className="academy-studio-submit">
        <small>Use fictional examples and leave out student details.</small>
        <button type="submit" className="btn btn-primary" disabled={!status?.enabled || !contextSelected || !prompt.trim() || Boolean(busy)}>
          <Send size={17} aria-hidden="true" /> {clarification ? "Send answer" : "Prepare draft"}
        </button>
      </div>
    </form>
    {error && <p role="alert" className="academy-studio-problem">{error}</p>}
    {(busy || message) && <p className="academy-studio-note" role="status">{busy ? busy + "…" : message}</p>}
    {scopedReview && <section className="academy-studio-review stack" aria-labelledby="academy-studio-review-title">
      <div className="academy-studio-review-heading">
        <span className="academy-studio-mark"><ClipboardCheck aria-hidden="true" /></span>
        <div><h3 id="academy-studio-review-title" ref={reviewHeading} tabIndex={-1}>Review draft</h3>
          <p>{scopedReview.restored || scopedReview.attached?.restoredAt ? "Former lesson content restored" :
            scopedReview.applied ? "Applied to the course" : "Check and edit the draft before applying it."}</p></div>
      </div>
      {draft && <>
        <DraftReview draft={draft} setDraft={(update) => setReview((current) => ({
          ...current, result: typeof update === "function" ? update(current.result) : update,
        }))} />
        {!courseId && !saved && <div><button type="button" className="btn btn-primary" disabled={Boolean(busy)} onClick={save}>
          Save as private course draft
        </button></div>}
        {saved && <div><Link className="btn btn-primary" to={home + "?course=" + saved.id}>Open saved course</Link></div>}
        {(draft.modules.length > 1 || formats.length > 0) && <details className="academy-disclosure">
          <summary><Download size={17} aria-hidden="true" /> Export or attach materials</summary>
          <div className="stack">
            {draft.modules.length > 1 && <label className="form-field"><span className="form-label">Export module</span>
              <select className="form-input" value={artifactModule} onChange={(event) => setArtifactModule(Number(event.target.value))}>
                {draft.modules.map((item, index) => <option value={index} key={index}>{item.title}</option>)}
              </select>
            </label>}
            <div className="academy-studio-actions">
              {formats.map(([format, name]) => <button key={format} type="button" className="btn btn-outline"
                disabled={Boolean(busy)} onClick={() => exportFile(format, false)}>
                <Download size={17} aria-hidden="true" /> {name}
              </button>)}
            </div>
            {lessons.length > 0 && formats.length > 0 && <>
              <label className="form-field"><span className="form-label">Attach to a lesson</span>
                <select className="form-input" value={attachment} onChange={(event) => setAttachment(event.target.value)}>
                  <option value="">Choose a lesson</option>
                  {lessons.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                </select></label>
              <div className="academy-studio-actions">{formats.map(([format, name]) => <button key={format} type="button"
                className="btn btn-outline" disabled={!lessons.some(({ id }) => id === attachment) || Boolean(busy)}
                onClick={() => exportFile(format, true)}><Link2 size={17} aria-hidden="true" /> Attach {name}</button>)}</div>
            </>}
          </div>
        </details>}
        {courseId && <AcademyProposal key={scopedReview.id + courseId} courseId={courseId} draftId={scopedReview.id}
          draft={draft} modules={modules} preferredLesson={scopedReview.lessonId} preferredOperation={preferredOperation}
          preferredTarget={reviewContext?.id} />}
      </>}
      {scopedReview.kind === "visual" && <AcademyStudioVisualReview key={scopedReview.id}
        review={scopedReview} lessons={lessons} busy={Boolean(busy)} onApprove={attachVisual} onRestore={restoreVisual} />}
      {scopedReview.kind === "quiz" && (scopedReview.applied ? <Link className="btn btn-outline" to={home + "?course=" + courseId + "&view=assignments"}>
        Open course quizzes</Link> : <AcademyQuizBuilder key={scopedReview.id} path={quizPath} quiz={scopedReview.existingQuiz}
        convert={Boolean(scopedReview.assignmentId && !scopedReview.existingQuiz)} initialQuestions={scopedReview.result.questions}
        topic={scopedReview.title} lessons={lessons} lessonId={scopedReview.lessonId}
        onSaved={() => {
          setReview((current) => ({ ...current, applied: true }));
          setMessage("Quiz published.");
        }} />)}
      <div className="academy-studio-actions academy-studio-review-actions">
        {prompt.trim() && !clarification && <button type="submit" form="academy-studio-composer" value="regenerate"
          className="btn btn-outline" disabled={!status?.enabled || !contextSelected || Boolean(busy)}>
          <RefreshCw size={17} aria-hidden="true" /> Regenerate
        </button>}
        <button type="button" className="btn btn-outline" onClick={discard} disabled={Boolean(busy)}>
          {scopedReview.kind === "visual" && !scopedReview.applied ? <><Trash2 size={17} aria-hidden="true" /> Discard visual draft</> : "Close review"}
        </button>
      </div>
    </section>}
    {history.length > 0 && <details className="academy-disclosure academy-studio-history">
      <summary><History size={18} aria-hidden="true" /> Recent drafts</summary>
      <ul className="academy-studio-history-list">{history.map((item) => <li key={item.id}>
        <button type="button" className="academy-studio-history-item" disabled={Boolean(busy)} onClick={() => openHistory(item)}>
          <FileText size={18} aria-hidden="true" />
          <span>{item.title || (item.kind === "quiz" ? "Quiz draft" : "Untitled draft")}</span>
          <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleDateString("en-CA")}</time>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </li>)}</ul>
    </details>}
  </div>;
}

export function AcademyAiSettings() {
  const [data, setData] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function reload() { return academyRequest("/academy/studio/settings").then(setData); }
  useEffect(() => { reload().catch((failure) => setError(portalErrorMessage(failure, "AI settings"))); }, []);
  async function save(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true); setError(""); setNotice("");
    try {
      await academyRequest("/academy/studio/settings", { method: "PUT", body: {
        enabled: values.has("enabled"), model: values.get("model"),
        dailyCents: Math.round(Number(values.get("daily")) * 100), monthlyCents: Math.round(Number(values.get("monthly")) * 100),
        hourlyLimit: Number(values.get("hourly")),
      } });
      await reload(); setNotice("AI settings saved.");
    } catch (failure) { setError(portalErrorMessage(failure, "AI settings")); }
    finally { setBusy(false); }
  }
  async function check() {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await academyRequest("/academy/studio/settings/check", { method: "POST", body: {} });
      if (result.connected && result.organization) {
        setNotice("Claude is connected to " + result.organization + ".");
      } else {
        setNotice(result.connected ? "The model is reachable. The provider did not report an organization." : "Claude is not connected.");
      }
    } catch (failure) { setError(portalErrorMessage(failure, "Claude connection")); }
    finally { setBusy(false); }
  }
  return <div className="page-shell academy-page stack">
    <h2 className="academy-title">AI settings</h2>
    {!data && !error && <p role="status">Loading settings…</p>}
    {data && <>
      <form className="card card-pad-lg stack" onSubmit={save}>
        <p>{data.configured ? "API key configured" : "Claude is not configured"}</p>
        <label><input type="checkbox" name="enabled" defaultChecked={data.settings.enabled} /> Enable Claude drafting</label>
        <label className="form-field"><span className="form-label">Model</span><select className="form-input" name="model" defaultValue={data.settings.model || data.models[0].id}>
          {data.models.map((model) => <option key={model.id} value={model.id}>{model.label}</option>)}</select></label>
        <div className="form-grid-2">{[["daily","Daily budget",data.settings.dailyCents],["monthly","Monthly budget",data.settings.monthlyCents]].map(([name,label,cents]) =>
          <label className="form-field" key={name}><span className="form-label">{label} (USD)</span>
            <input type="number" className="form-input" name={name} defaultValue={cents / 100} min=".01" step=".01" required /></label>)}</div>
        <label className="form-field"><span className="form-label">Drafts per staff member per hour</span>
          <input type="number" name="hourly" className="form-input" min="1" max="60" step="1"
            defaultValue={data.settings.hourlyLimit || 8} required /></label>
        <div className="flex flex-wrap gap-2"><button className="btn btn-primary" type="submit" disabled={busy}>Save settings</button>
          <button className="btn btn-outline" type="button" disabled={busy} onClick={check}>Check connection</button></div>
      </form>
      <section className="card card-pad-lg stack"><h3>Usage this month</h3>
        <dl><dt>Requests today</dt><dd>{data.usage.requestsToday}</dd><dt>Requests this month</dt><dd>{data.usage.requestsMonth}</dd>
          <dt>Input / output tokens</dt><dd>{data.usage.inputTokens} / {data.usage.outputTokens}</dd>
          <dt>Estimated cost</dt><dd>{usd(data.usage.monthlyNanos / 10000000)}</dd>
          <dt>Monthly internal budget remaining</dt><dd>{usd(Math.max(0, data.settings.monthlyCents - data.usage.monthlyNanos / 10000000))}</dd></dl>
        {data.usage.monthlyNanos >= .8 * data.settings.monthlyCents * 10000000 && <p role="status">The monthly budget is nearly used.</p>}
        <details><summary>Use by staff account</summary><ul>{data.usage.byStaff.map((user) =>
          <li className="break-words" key={user.userId}>{user.userId} · {user.requests} requests · {usd(user.nanos / 10000000)}</li>)}</ul></details>
      </section>
    </>}
    {error && <p role="alert" className="text-error">{error}</p>}{notice && <p role="status">{notice}</p>}
  </div>;
}

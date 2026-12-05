import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Download, Sparkles } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { downloadAcademyFile } from "./academyFiles.js";
import AcademyProposal from "./AcademyProposal.jsx";
import "./academy.css";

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
const quickActions = [
  ["Generate course", ["outline","lesson","assignment"]], ["Add lessons", ["lesson"]], ["Simplify", ["lesson","revision"]],
  ["Create slides", ["slides"]], ["Create PDF", ["handout"]], ["Create homework", ["assignment","criteria"]],
  ["Create visual instructions", ["slides","handout"]], ["Translate content", ["lesson"]],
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
    {draft.modules.map((module, index) => <details className="card card-pad-lg academy-disclosure" key={index}>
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
        {module.slides.length > 0 && <details><summary>PowerPoint slides</summary>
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
        {module.quiz.length > 0 && <details><summary>Quiz and answers</summary>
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

export default function AcademyStudio({ role }) {
  const home = role === "admin" ? "/admin/training" : "/tutor/dashboard";
  const [params, setParams] = useSearchParams();
  const preferredLesson = params.get("lesson") || "";
  const topic = params.get("topic")?.slice(0, 180) || "";
  const [selectedMaterials, setMaterials] = useState(() => params.get("preset") === "materials" ? ["slides","handout"] : ["outline","lesson","assignment"]);
  const [status, setStatus] = useState(null);
  const [draft, setDraft] = useState(null);
  const [draftId, setDraftId] = useState("");
  const [minutes, setMinutes] = useState(60);
  const [saved, setSaved] = useState(null);
  const [modules, setModules] = useState([]);
  const [courses, setCourses] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyVersion, setHistoryVersion] = useState(0);
  const [target, setTarget] = useState(preferredLesson);
  const [artifactModule, setArtifactModule] = useState(0);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let current = true;
    academyRequest("/academy/studio/status").then((data) => { if (current) setStatus(data); })
      .catch(() => { if (current) setStatus({ enabled: false }); });
    return () => { current = false; };
  }, []);
  const courseId = params.get("course");
  const outline = modules.flatMap((module) => module.lessons);
  const activeLesson = outline.find((lesson) => lesson.id === target);
  useEffect(() => {
    let current = true;
    academyRequest("/academy/courses").then(({ courses }) => { if (current) setCourses(courses); }).catch(() => {});
    return () => { current = false; };
  }, []);
  useEffect(() => {
    let current = true;
    academyRequest("/academy/studio/history").then(({ drafts }) => { if (current) setHistory(drafts); }).catch(() => {});
    return () => { current = false; };
  }, [historyVersion]);
  useEffect(() => {
    const id = saved?.id || courseId;
    if (!id) return;
    let current = true;
    academyRequest("/academy/courses/" + id + "/outline").then(({ modules }) => {
      if (current) setModules(modules);
    }).catch(() => { if (current) setModules([]); });
    return () => { current = false; };
  }, [saved, courseId]);

  async function run(label, operation) {
    setBusy(label); setError(""); setMessage("");
    try { await operation(); }
    catch (failure) { setError(portalErrorMessage(failure, label.toLowerCase())); }
    finally { setBusy(""); }
  }

  function generate(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const input = Object.fromEntries(data);
    input.topic = input.topic?.trim() || activeLesson?.title || courses.find((course) => course.id === courseId)?.title ||
      input.tutorInstructions?.trim().slice(0, 160);
    input.materials = data.getAll("materials");
    input.requestKey = crypto.randomUUID();
    if (courseId) input.courseId = courseId;
    input.regenerate = event.nativeEvent.submitter?.value === "regenerate";
    if (draft && !window.confirm("Replace the draft shown on this page?")) return;
    void run("Generating draft", async () => {
      const reply = await academyRequest("/academy/studio/generate", { method: "POST", body: input });
      setDraftId(reply.id); setDraft(reply.result); setMinutes(Math.round(Number(input.totalHours) * 60));
      setSaved(null); setArtifactModule(0);
      setHistoryVersion((version) => version + 1);
      setMessage(reply.cached ? "Saved generation reopened." : "Claude draft ready for review.");
    });
  }

  function save() {
    void run("Saving private draft", async () => {
      const response = await academyRequest("/academy/studio/drafts/" + draftId + "/save", { method: "POST", body: { draft, estimatedMinutes: minutes } });
      setSaved(response.course);
      setMessage("Private course draft saved.");
    });
  }

  function chooseCourse(id) {
    setParams(id ? { course:id } : {});
    setSaved(null); setDraft(null); setDraftId(""); setTarget(""); setModules([]);
  }

  function openHistory(id) {
    void run("Opening draft", async () => {
      const result = await academyRequest("/academy/studio/drafts/" + id);
      chooseCourse(result.courseId);
      setDraft(result.draft); setDraftId(result.id); setArtifactModule(0);
      if (result.savedCourseId) setSaved({ id:result.savedCourseId });
    });
  }

  function exportFile(format, attach) {
    const body = { draft, moduleIndex: artifactModule, format };
    void run(attach ? "Attaching file" : "Preparing file", async () => {
      const path = "/academy/studio/drafts/" + draftId + (attach ? "/attach" : "/export");
      if (attach) {
        await academyRequest(path, { method: "POST", body: { ...body, lessonId: target, courseId: saved?.id || courseId } });
        setMessage("File attached to the lesson.");
      } else {
        await downloadAcademyFile(path, "academy-material." + format, body);
      }
    });
  }

  return <div className="page-shell academy-page stack">
    <div><Link to={home + (courseId ? "?course=" + courseId : "")} className="btn btn-outline"><ArrowLeft size={17} aria-hidden="true" />
      {courseId ? "Back to course" : "Courses"}</Link></div>
    <header className="academy-course-header"><span className="academy-small-icon"><Sparkles aria-hidden="true" /></span>
      <h2 className="academy-title">AI Course Studio</h2></header>
    {status && !status.enabled && <p role="status">Claude is unavailable. <Link to={home}>Create a course manually</Link>.</p>}
    <form onSubmit={generate} className="card card-pad-lg stack">
      <label className="form-field"><span className="form-label">What would you like to make or change?</span>
        <textarea className="form-input" name="tutorInstructions" rows={4} maxLength={1600}
          placeholder="Outline a simple lesson with a short practice activity…" /></label>
      <div className="flex flex-wrap gap-2" aria-label="Suggested actions">
        {quickActions.map(([label,values]) => <button type="button" key={label} className="btn btn-outline"
          onClick={() => setMaterials(values)}>{label}</button>)}
      </div>
      <div className="academy-studio-grid">
        <label className="form-field"><span className="form-label">Course</span>
          <select className="form-input" value={courseId || ""} onChange={(event) => {
            if (!draft || window.confirm("Switch course and clear this preview?")) chooseCourse(event.target.value);
          }}>
            <option value="">New course or standalone materials</option>
            {courses.filter((course) => course.status !== "archived").map(({ id,title }) => <option key={id} value={id}>{title}</option>)}
          </select></label>
        {outline.length > 0 && <label className="form-field"><span className="form-label">Lesson context</span>
          <select className="form-input" value={target} onChange={(event) => setTarget(event.target.value)}>
            <option value="">Whole course</option>
            {modules.map(({ id,title,lessons }) => <optgroup key={id} label={title}>
              {lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}</optgroup>)}
          </select></label>}
      </div>
      <details className="academy-disclosure"><summary>Course and teaching preferences</summary>
      <div className="academy-studio-grid">
        {primaryFields.map(([name, label, maxLength]) => <label key={name} className="form-field"><span className="form-label">{label}</span>
          <input name={name} className="form-input" maxLength={maxLength}
            defaultValue={name === "language" ? "English (Canada)" : name === "topic" ? topic : ""} />
        </label>)}
        <label className="form-field"><span className="form-label">Experience</span><select name="level" className="form-input">
          <option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        <label className="form-field"><span className="form-label">Delivery</span><select name="delivery" className="form-input">
          <option>In person</option><option>Online</option><option>Hybrid</option><option>Self-paced</option></select></label>
        <label className="form-field"><span className="form-label">Learning approach</span><select name="preference" className="form-input">
          <option>Practical</option><option>Mixed</option><option>Theoretical</option></select></label>
        {[
          ["totalHours","Training hours",1,.25,200,.25],["moduleCount","Modules",1,1,12,1],["sessionMinutes","Minutes per session",60,15,480,1],
        ].map(([name,label,defaultValue,min,max,step]) => <label className="form-field" key={name}><span className="form-label">{label}</span>
          <input type="number" className="form-input" name={name} defaultValue={defaultValue} min={min} max={max} step={step} required /></label>)}
      </div>
      {details.map(([name,label,maxLength]) => <label className="form-field" key={name}><span className="form-label">{label}</span>
          <textarea className="form-input" name={name} maxLength={maxLength} rows={3} /></label>)}</details>
      <fieldset className="academy-studio-checks"><legend>Materials to draft</legend>
        {Object.entries(materialLabels).map(([value,label]) => <label key={value}><input type="checkbox" name="materials" value={value}
          checked={selectedMaterials.includes(value)} onChange={(event) => setMaterials((current) =>
            event.target.checked ? [...current,value] : current.filter((item) => item !== value))} />{label}</label>)}
      </fieldset>
      <small>Use general topics and fictional examples. Keep student details out of requests.</small>
      <div className="flex flex-wrap gap-2"><button className="btn btn-primary" type="submit" disabled={!status?.enabled || Boolean(busy)}>
        Generate draft</button>
        {draft && <button className="btn btn-outline" type="submit" value="regenerate" disabled={Boolean(busy)}>Regenerate</button>}</div>
    </form>
    {draft && <section className="card card-pad-lg stack"><h3>Review the draft</h3>
      <DraftReview draft={draft} setDraft={setDraft} />
      {!courseId && !saved && <button type="button" className="btn btn-primary" disabled={Boolean(busy)} onClick={save}>Save as private course draft</button>}
      {saved && <Link className="btn btn-primary" to={home + "?course=" + saved.id}>Open saved course</Link>}
      <label className="form-field"><span className="form-label">Export module</span>
        <select className="form-input" value={artifactModule} onChange={(event) => setArtifactModule(Number(event.target.value))}>
          {draft.modules.map((item,index) => <option value={index} key={index}>{item.title}</option>)}</select>
      </label>
      <div className="flex flex-wrap gap-2">
        {["pptx","pdf"].map((format) => <button key={format} type="button" className="btn btn-outline" disabled={Boolean(busy)}
          onClick={() => exportFile(format, false)}><Download size={17} aria-hidden="true" /> {format === "pptx" ? "PowerPoint" : "PDF"}</button>)}</div>
      {outline.length > 0 && <div className="stack">
        <label className="form-field"><span className="form-label">Attach to a lesson</span><select className="form-input" value={target} onChange={(event) => setTarget(event.target.value)}>
          <option value="">Choose a lesson</option>{outline.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}</select></label>
        <div className="flex flex-wrap gap-2">{["pptx","pdf"].map((format) => <button key={format} type="button" className="btn btn-outline"
          disabled={!outline.some((lesson) => lesson.id === target) || Boolean(busy)}
          onClick={() => exportFile(format, true)}>Attach {format.toUpperCase()}</button>)}</div>
      </div>}
    </section>}
    {draft && courseId && <AcademyProposal key={draftId + courseId} courseId={courseId} draftId={draftId}
      draft={draft} modules={modules} preferredLesson={target} />}
    {history.length > 0 && <details className="academy-disclosure"><summary>Recent drafts</summary>
      <ul className="stack">{history.map(({ id,title,createdAt }) => <li key={id}>
        <button type="button" className="btn btn-outline" disabled={Boolean(busy)} onClick={() => openHistory(id)}>
          {title} · {new Date(createdAt).toLocaleDateString("en-CA")}
        </button>
      </li>)}</ul></details>}
    {error && <p role="alert" className="text-error">{error}</p>}
    {(busy || message) && <p role="status">{busy || message}</p>}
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

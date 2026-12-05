import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen, CheckCircle2, ClipboardCheck, Lock, Pencil, Plus, Sparkles } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyRichText, { AcademyFormatted } from "./AcademyRichText.jsx";
import LessonMaterials from "./LessonMaterials.jsx";
import AcademyStudentMaterials from "./AcademyStudentMaterials.jsx";

const homeworkState = { submitted:"Submitted", needs_revision:"Needs more practice", graded:"Completed", completed:"Completed" };

function NewItem({ lesson = false, item, onSave, draft, published }) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editorKey, setEditorKey] = useState(0);
  const noun = lesson ? "lesson" : "module";

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSaving(true);
    setMessage("");
    setError("");
    try {
      await onSave(fields);
      if (!item) {
        form.reset();
        setEditorKey((key) => key + 1);
      }
      setMessage(item ? "Changes saved." : lesson ? "Lesson added." : "Module added.");
    } catch (failure) {
      setError(portalErrorMessage(failure, noun));
    } finally {
      setSaving(false);
    }
  }

  return <details className="academy-disclosure">
    <summary><span className="academy-icon-heading">
      {item ? <Pencil size={17} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
      {item ? "Edit " + noun : "Add " + noun}
    </span></summary>
    <form className="stack" onSubmit={submit}>
      <label className="form-field"><span className="form-label">{lesson ? "Lesson" : "Module"} title</span>
        <input className="form-input" name="title" defaultValue={item?.title} maxLength={160} required disabled={saving} /></label>
      {lesson ? <AcademyRichText key={editorKey} label="Lesson instructions" name="instructionsHtml"
        initialHtml={item?.instructionsHtml} initialText={item?.instructions} draft={draft} /> :
        <AcademyRichText key={editorKey} label="Module description" name="descriptionHtml"
          initialHtml={item?.descriptionHtml} initialText={item?.description} draft={draft} />}
      {published && <small className="text-muted">Students see these changes when you save.</small>}
      <div><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save " + noun}</button></div>
      {error && <p role="alert" className="text-error">{error}</p>}
      <span role="status">{message}</span>
    </form>
  </details>;
}

function OrderButtons({ index, count, title, disabled, move }) {
  return <div className="flex flex-wrap gap-2">
    <button type="button" className="btn btn-outline" aria-label={"Move " + title + " up"}
      disabled={disabled || index === 0} onClick={() => move(-1)}><ArrowUp size={16} aria-hidden="true" /></button>
    <button type="button" className="btn btn-outline" aria-label={"Move " + title + " down"}
      disabled={disabled || index === count - 1} onClick={() => move(1)}><ArrowDown size={16} aria-hidden="true" /></button>
  </div>;
}

export default function CourseOutline({ course, role }) {
  const [modules, setModules] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [claude, setClaude] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const path = "/academy/courses/" + course.id;
  const student = role === "student";
  const canBuild = !student && course.status !== "archived";
  const published = course.status === "published";

  useEffect(() => {
    if (!canBuild) return;
    let current = true;
    academyRequest(path + "/draft-tools").then((result) => {
      if (current) setClaude(result.claude);
    }).catch(() => {
      if (current) setClaude(false);
    });
    return () => { current = false; };
  }, [canBuild, path]);

  useEffect(() => {
    let current = true;
    setError("");
    setModules(null);
    academyRequest(path + "/outline").then(data => {
      if (current) setModules(data.modules);
    }).catch(failure => {
      if (current) setError(portalErrorMessage(failure, "course outline"));
    });
    return () => { current = false; };
  }, [path, attempt]);

  if (error) return <div><p role="alert">{error}</p>
    <button type="button" className="btn btn-outline" onClick={() => setAttempt(a => a + 1)}>Retry course outline</button></div>;
  if (!modules) return <p role="status">Loading your course outline…</p>;
  const lessons = modules.flatMap(module => module.lessons);
  const selected = lessons.find(item => item.id === selectedId && !item.locked) ||
    lessons.find(item => !item.completedAt && !item.locked) || lessons.find(item => !item.locked);
  const index = lessons.indexOf(selected);
  const completed = lessons.filter(item => item.completedAt).length;
  const selectedModule = modules.find(module => module.lessons.includes(selected));

  async function saveModule(fields) {
    const {id} = await academyRequest(path + "/modules", {method: "POST", body: fields});
    setModules(current => [...current, {id, title: fields.title.trim(), descriptionHtml: fields.descriptionHtml, lessons: []}]);
  }

  async function saveLesson(moduleId, fields) {
    const {id} = await academyRequest(path + "/modules/" + moduleId + "/lessons", {method: "POST", body: fields});
    const lesson = {id, title: fields.title.trim(), instructionsHtml: fields.instructionsHtml, completedAt: null};
    setModules(current => current.map(item => item.id === moduleId ? {...item, lessons: [...item.lessons, lesson]} : item));
    setSelectedId(id);
  }

  async function editModule(moduleId, fields) {
    const updated = await academyRequest(path + "/modules/" + moduleId, { method: "PUT", body: fields });
    setModules(current => current.map(module => module.id === moduleId ? { ...module, ...updated } : module));
  }

  async function move(item, offset, module) {
    const items = module ? module.lessons : modules;
    const from = items.indexOf(item);
    const next = [...items];
    next.splice(from + offset, 0, ...next.splice(from, 1));
    const positions = new Map(next.map((entry, position) => [entry.id, position]));
    const sort = (entries) => [...entries].sort((left, right) => positions.get(left.id) - positions.get(right.id));
    const orderPath = module ? "/modules/" + module.id + "/lessons/order" : "/modules/order";
    setOrdering(true);
    setOrderMessage("");
    try {
      await academyRequest(path + orderPath, { method: "PUT", body: { ids: next.map(({ id }) => id) } });
      setModules(current => module ? current.map(entry => entry.id === module.id
        ? { ...entry, lessons: sort(entry.lessons) } : entry) : sort(current));
      setOrderMessage("Order saved.");
    } catch (failure) {
      setOrderMessage(portalErrorMessage(failure, "outline order"));
    } finally {
      setOrdering(false);
    }
  }

  function selectLesson(lesson) {
    if (lesson.locked) {
      setStatusMessage(lesson.lockReason || "Complete the current lesson to continue.");
      return;
    }
    setSelectedId(lesson.id);
    setStatusMessage("");
  }

  async function editLesson(fields) {
    const updated = await academyRequest(path + "/lessons/" + selected.id, { method: "PUT", body: fields });
    setModules((current) => current.map((module) => ({ ...module,
      lessons: module.lessons.map((lesson) => lesson.id === updated.id ? { ...lesson, ...updated } : lesson),
    })));
  }

  async function markCompleted() {
    setSaving(true);
    setStatusMessage("");
    try {
      await academyRequest(path + "/lessons/" + selected.id + "/completion", {method: "PUT", body: {}});
      setSelectedId(selected.id);
      const updated = await academyRequest(path + "/outline");
      setModules(updated.modules);
      setStatusMessage("Lesson marked as completed.");
    } catch (failure) {
      setStatusMessage(portalErrorMessage(failure, "lesson progress"));
    } finally {
      setSaving(false);
    }
  }

  const draftFor = (kind, topic) => claude ? { kind, courseId: course.id, topic } : undefined;
  const studioUrl = role === "admin" ? "/admin/training/studio" : "/tutor/studio";
  const materialsUrl = (topic, lesson) => studioUrl + "?" + new URLSearchParams({
    course: course.id, topic, preset: "materials", ...(lesson && { lesson }),
  });
  const nextLesson = lessons[index + 1];
  const homework = selected?.homework || [];

  return <section className={student ? "academy-outline academy-student-layout" : "academy-outline"} aria-label={course.title + " outline"}>
    <aside className="academy-lesson-menu card card-pad-lg stack">
      <h3 className="academy-icon-heading"><BookOpen size={19} aria-hidden="true" /> Lessons</h3>
      {student && lessons.length > 0 && <div className="academy-progress">
        <label htmlFor="academy-progress">{completed} of {lessons.length} lessons completed</label>
        <progress id="academy-progress" value={completed} max={lessons.length} />
      </div>}
      {modules.length === 0 && <p className="text-muted">No modules yet.</p>}
      <span role="status">{orderMessage}</span>
      <ol className="academy-modules stack">{modules.map((module, i) => <li key={module.id}>
        <h4 className="academy-module-title"><span>{i + 1}</span>{module.title}</h4>
        {!student && <p className="text-muted">
          {module.lessons.length} lessons · {module.lessons.reduce((sum,item) => sum + Number(item.materialCount || 0),0)} materials · {module.lessons.reduce((sum,item) => sum + Number(item.assignmentCount || 0),0)} assignments
          {module.estimatedMinutes ? " · " + module.estimatedMinutes + " min" : ""}
        </p>}
        {!student && module.description && <details><summary>Module description</summary>
          <AcademyFormatted html={module.descriptionHtml} text={module.description} />
        </details>}
        {canBuild && <NewItem item={module} onSave={fields => editModule(module.id, fields)} published={published}
          draft={draftFor("module", module.title)} />}
        {canBuild && modules.length > 1 && <OrderButtons index={i} count={modules.length}
          title={module.title} disabled={ordering} move={offset => move(module, offset)} />}
        <ul>{module.lessons.map(lesson => <li key={lesson.id}>
          <button className="academy-lesson-button" type="button" aria-pressed={lesson.id === selected?.id}
            aria-disabled={lesson.locked || undefined} onClick={() => selectLesson(lesson)}>
            {lesson.locked ? <Lock size={17} aria-hidden="true" /> : student && lesson.completedAt ?
              <CheckCircle2 size={17} aria-label="Completed" /> : <BookOpen size={16} aria-hidden="true" />}
            <span>{lesson.title}{lesson.locked && <small>Locked</small>}</span>
          </button>
        </li>)}</ul>
        {canBuild && <NewItem lesson draft={draftFor("lesson", module.title)} published={published}
          onSave={fields => saveLesson(module.id, fields)} />}
        {canBuild && claude && <Link className="btn btn-outline" to={materialsUrl(module.title, module.lessons[0]?.id)}>
          <Sparkles size={16} aria-hidden="true" /> Draft module materials
        </Link>}
      </li>)}</ol>
      {canBuild && <NewItem onSave={saveModule} published={published} draft={draftFor("module", course.title)} />}
    </aside>
    {selected && <article className="card card-pad-lg academy-lesson stack">
      <p>Lesson {index + 1} of {lessons.length}</p>
      <h3 className="academy-title">{selected.title}</h3>
      <AcademyFormatted html={selected.instructionsHtml} text={selected.instructions} />
      {student && homework.length > 0 && <section className="academy-learning-homework stack" aria-label="Your homework">
        <h4 className="academy-icon-heading"><ClipboardCheck size={18} aria-hidden="true" /> Your homework</h4>
        {homework.map((item) => <p key={item.id}>{item.title} · {homeworkState[item.status] || "Ready to do"}</p>)}
      </section>}
      {!student && <TeachingNotes path={path + "/lessons/" + selected.id + "/teaching-notes"} key={selected.id} />}
      {canBuild && <NewItem key={selected.id} lesson item={selected} onSave={editLesson} published={published}
        draft={draftFor("lesson", selected.title)} />}
      {canBuild && claude && <Link className="btn btn-outline" to={materialsUrl(selected.title, selected.id)}>
        <Sparkles size={16} aria-hidden="true" /> Draft PowerPoint or PDF
      </Link>}
      {canBuild && selectedModule?.lessons.length > 1 && <OrderButtons index={selectedModule.lessons.indexOf(selected)}
        count={selectedModule.lessons.length} title={selected.title} disabled={ordering} move={offset => move(selected, offset, selectedModule)} />}
      {canBuild && course.progressionMode && course.progressionMode !== "free" &&
        <UnlockLesson key={selected.id} coursePath={path} lessonId={selected.id} />}
      {student ? <AcademyStudentMaterials key={selected.id} path={path + "/lessons/" + selected.id + "/materials"} /> :
        <LessonMaterials key={selected.id} path={path + "/lessons/" + selected.id + "/materials"} canUpload={canBuild} />}
      {student && homework.map((item) => <div key={item.id}>
        <Link className="btn btn-primary" to={"/student/homework?" + new URLSearchParams({ course: course.id, assignment: item.id })}>
          {item.status ? "Open homework" : "Do homework"}
        </Link></div>)}
      {student && <div>{selected.completedAt ? <strong>Completed</strong> :
        <button type="button" className={homework.length ? "btn btn-outline" : "btn btn-primary"}
          disabled={saving || selected.canComplete === false} onClick={markCompleted}>Mark complete</button>}</div>}
      <div className="flex flex-wrap gap-2">{index > 0 && <button type="button" className="btn btn-outline" onClick={() => {setSelectedId(lessons[index - 1].id); setStatusMessage("");}}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>}
        {nextLesson && <button type="button" className="btn btn-outline" aria-disabled={nextLesson.locked || undefined}
          onClick={() => selectLesson(nextLesson)}>Next lesson {nextLesson.locked ? <Lock size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}</button>}</div>
      {student && nextLesson?.locked && <small>{nextLesson.lockReason}</small>}
      <span role="status">{statusMessage}</span>
    </article>}
  </section>;
}

function UnlockLesson({ coursePath, lessonId }) {
  const [students, setStudents] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function open(event) {
    if (!event.currentTarget.open || students !== null) return;
    try { setStudents((await academyRequest(coursePath + "/progression/students")).students); }
    catch (failure) { setMessage(portalErrorMessage(failure,"learner list")); }
  }
  async function unlock(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setMessage("");
    try {
      await academyRequest(coursePath + "/lessons/" + lessonId + "/progression-override", { method:"PUT", body });
      setMessage("Unlocked through this lesson.");
    } catch (failure) { setMessage(portalErrorMessage(failure,"lesson access")); }
    finally { setBusy(false); }
  }
  return <details className="academy-disclosure" onToggle={open}>
    <summary>Unlock for a student</summary>
    {students?.length === 0 && <p>No active enrollments.</p>}
    {students?.length > 0 && <form className="stack" onSubmit={unlock}>
      <label className="form-field"><span className="form-label">Student</span>
        <select className="form-input" name="studentId" required defaultValue="">
          <option value="" disabled>Choose a student</option>
          {students.map(({id,name}) => <option key={id} value={id}>{name}</option>)}
        </select></label>
      <label className="form-field"><span className="form-label">Reason</span><input className="form-input" name="reason" maxLength={300} required /></label>
      <div><button className="btn btn-primary" disabled={busy}>Unlock lesson</button></div>
    </form>}
    <p role="status">{message}</p>
  </details>;
}

function TeachingNotes({ path }) {
  const [notes, setNotes] = useState(undefined);
  const [error, setError] = useState("");
  async function open(event) {
    if (!event.currentTarget.open || notes !== undefined) return;
    setError("");
    try { setNotes((await academyRequest(path)).notes); }
    catch (failure) { setError(portalErrorMessage(failure, "teaching notes")); }
  }
  return <details className="academy-disclosure" onToggle={open}>
    <summary>Teaching notes</summary>
    {error && <p role="alert">{error}</p>}
    {notes === null && <p>No teaching notes yet.</p>}
    {notes && <div className="stack">
      <p className="whitespace-pre-wrap">{notes.notes}</p>
      <ul>{notes.criteria.map((point) => <li key={point}>{point}</li>)}</ul>
      {notes.quiz.map(({question, answer}) => <p key={question}>{question} — {answer}</p>)}
      {notes.revision_script && <details><summary>Revision video script</summary><p className="whitespace-pre-wrap">{notes.revision_script}</p></details>}
    </div>}
  </details>;
}

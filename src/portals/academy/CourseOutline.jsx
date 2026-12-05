import { useEffect, useState } from "react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";

function NewItem({ lesson = false, onSave }) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const noun = lesson ? "lesson" : "module";

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSaving(true);
    setMessage("");
    try {
      await onSave(fields);
      form.reset();
      setMessage(lesson ? "Lesson added." : "Module added.");
    } catch (error) {
      setMessage(portalErrorMessage(error, noun));
    } finally {
      setSaving(false);
    }
  }

  return <details className="my-3">
    <summary className="cursor-pointer py-3 font-semibold">Add a {noun}</summary>
    <form className="stack" onSubmit={submit}>
      <label className="form-field"><span className="form-label">{lesson ? "Lesson" : "Module"} title</span>
        <input className="form-input" name="title" maxLength={160} required /></label>
      {lesson && <label className="form-field"><span className="form-label">Lesson instructions</span>
        <textarea className="form-input" name="instructions" maxLength={20000} rows={4} required /></label>}
      <div><button type="submit" className="btn btn-primary" disabled={saving}>Save {noun}</button></div>
      <span role="status">{message}</span>
    </form>
  </details>;
}

export default function CourseOutline({ course, role }) {
  const [modules, setModules] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const path = "/academy/courses/" + course.id;
  const student = role === "student";
  const canBuild = !student && course.status === "draft";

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
  const selected = lessons.find(item => item.id === selectedId) || lessons.find(item => !item.completedAt) || lessons[0];
  const index = lessons.indexOf(selected);
  const completed = lessons.filter(item => item.completedAt).length;

  async function saveModule(fields) {
    const {id} = await academyRequest(path + "/modules", {method: "POST", body: fields});
    setModules(current => [...current, {id, title: fields.title.trim(), lessons: []}]);
  }

  async function saveLesson(moduleId, fields) {
    const {id} = await academyRequest(path + "/modules/" + moduleId + "/lessons", {method: "POST", body: fields});
    const lesson = {id, title: fields.title.trim(), instructions: fields.instructions.trim(), completedAt: null};
    setModules(current => current.map(item => item.id === moduleId ? {...item, lessons: [...item.lessons, lesson]} : item));
  }

  async function markCompleted() {
    setSaving(true);
    setStatusMessage("");
    try {
      await academyRequest(path + "/lessons/" + selected.id + "/completion", {method: "PUT", body: {}});
      setSelectedId(selected.id);
      setModules(current => current.map(module => ({...module, lessons: module.lessons.map(lesson =>
        lesson.id === selected.id ? {...lesson, completedAt: true} : lesson)})));
      setStatusMessage("Lesson marked as completed.");
    } catch (failure) {
      setStatusMessage(portalErrorMessage(failure, "lesson progress"));
    } finally {
      setSaving(false);
    }
  }

  return <section className="py-4 stack" aria-label={course.title + " outline"}>
    {student && lessons.length > 0 && <p><strong>Your progress</strong> · {completed} of {lessons.length} lessons completed</p>}
    {modules.length === 0 && <p>This course has no modules yet.</p>}
    <ol className="stack">{modules.map((module, i) => <li key={module.id}>
      <h4 className="font-semibold">Module {i + 1} · {module.title}</h4>
      {module.description && <p>{module.description}</p>}
      <ul>{module.lessons.map(lesson => <li key={lesson.id}>
        <button className="btn btn-outline my-1" type="button" aria-pressed={lesson.id === selected?.id}
          onClick={() => { setSelectedId(lesson.id); setStatusMessage(""); }}>{lesson.title}{student && lesson.completedAt ? " · Completed" : ""}</button>
      </li>)}</ul>
      {canBuild && <NewItem lesson onSave={fields => saveLesson(module.id, fields)} />}
    </li>)}</ol>
    {canBuild && <NewItem onSave={saveModule} />}
    {selected && <article className="card card-pad-lg stack">
      <p>Lesson {index + 1} of {lessons.length}</p>
      <h4 className="font-semibold text-xl">{selected.title}</h4>
      <p className="whitespace-pre-wrap break-words">{selected.instructions}</p>
      {student && <div>{selected.completedAt ? <strong>Completed</strong> :
        <button type="button" className="btn btn-primary" disabled={saving} onClick={markCompleted}>Mark lesson as completed</button>}</div>}
      <div className="flex flex-wrap gap-2">{index > 0 && <button type="button" className="btn btn-outline" onClick={() => {setSelectedId(lessons[index - 1].id); setStatusMessage("");}}>Previous lesson</button>}
        {index + 1 < lessons.length && <button type="button" className="btn btn-outline" onClick={() => {setSelectedId(lessons[index + 1].id); setStatusMessage("");}}>Next lesson</button>}</div>
      <span role="status">{statusMessage}</span>
    </article>}
  </section>;
}

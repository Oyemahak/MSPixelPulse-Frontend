import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Award, BookOpen, CheckCircle2, ChevronDown, ChevronRight, Ellipsis, Eye, EyeOff, GraduationCap, Layers, Lock, Paperclip, Pencil, Plus, Send, Sparkles } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyRichText, { AcademyFormatted } from "./AcademyRichText.jsx";
import LessonMaterials from "./LessonMaterials.jsx";
import AcademyLessonGuide from "./AcademyLessonGuide.jsx";
import AcademyGuidedLesson from "./AcademyGuidedLesson.jsx";
import AcademyLessonBlocks from "./AcademyLessonBlocks.jsx";
import CourseWorkspace from "./CourseWorkspace.jsx";

function ItemEditor({ lesson = false, item, onSave, onCancel, draft, published, guard, guided = false }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const titleInput = useRef(null);
  const changed = useRef(false);
  const pending = useRef(false);
  const noun = lesson ? "lesson" : "module";
  const markChanged = () => { changed.current = true; };
  useEffect(() => {
    titleInput.current?.focus();
    guard.current = () => !pending.current && (!changed.current || window.confirm("Discard your unsaved changes?"));
    return () => { guard.current = null; };
  }, [guard]);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    pending.current = true;
    setSaving(true);
    setError("");
    try {
      await onSave(fields);
    } catch (failure) {
      setError(portalErrorMessage(failure, noun));
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return <article className="card card-pad-lg stack">
    <h3 className="academy-title">{item ? "Edit " + noun : "Add " + noun}</h3>
    <form className="stack" onSubmit={submit}>
      <label className="form-field"><span className="form-label">{lesson ? "Lesson" : "Module"} title</span>
        <input className="form-input" name="title" ref={titleInput} defaultValue={item?.title} maxLength={160}
          required disabled={saving} onChange={markChanged} /></label>
      {lesson ? <AcademyRichText label="Lesson instructions" name="instructionsHtml"
        initialHtml={item?.instructionsHtml} initialText={item?.instructions} draft={draft} onChange={markChanged} /> :
        <AcademyRichText label="Module description" name="descriptionHtml"
          initialHtml={item?.descriptionHtml} initialText={item?.description} draft={draft} onChange={markChanged} />}
      {lesson && guided && <small className="text-muted">In Guided Learning, a short first line (up to 160 characters) appears under the welcome message.</small>}
      {lesson && guided && item && <label className="form-field"><span className="form-label">Completion message (optional)</span>
        <input className="form-input" name="completionMessage" defaultValue={item.completionMessage || ""} maxLength={200}
          placeholder="You’ve completed your first MacBook lesson." disabled={saving} onChange={markChanged} />
        <small className="text-muted">Shown under &ldquo;You did it!&rdquo; when the student finishes this lesson.</small></label>}
      {published && <small className="text-muted">Students see these changes when you save.</small>}
      <div className="academy-workspace-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save " + noun}</button>
        <button type="button" className="btn btn-outline" onClick={() => { if (guard.current()) onCancel(); }} disabled={saving}>Cancel</button>
      </div>
      {error && <p role="alert" className="text-error">{error}</p>}
    </form>
  </article>;
}

function OrderButtons({ index, count, title, disabled, move }) {
  return <div className="academy-workspace-actions">
    <button type="button" className="academy-workspace-icon" aria-label={"Move " + title + " up"} title={"Move " + title + " up"}
      disabled={disabled || index === 0} onClick={() => move(-1)}><ArrowUp size={16} aria-hidden="true" /></button>
    <button type="button" className="academy-workspace-icon" aria-label={"Move " + title + " down"} title={"Move " + title + " down"}
      disabled={disabled || index === count - 1} onClick={() => move(1)}><ArrowDown size={16} aria-hidden="true" /></button>
  </div>;
}

export default function CourseOutline({ course, role, after, initialLesson, renderHeader }) {
  const [modules, setModules] = useState(null);
  const [upcoming, setUpcoming] = useState(false);
  const [selectedId, setSelectedId] = useState(initialLesson);
  const [moduleId, setModuleId] = useState(null);
  const [openModules, setOpenModules] = useState({});
  const [editing, setEditing] = useState(null);
  const [tool, setTool] = useState("lesson");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [claude, setClaude] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const outlineId = useId();
  const draftGuard = useRef(null);
  const focusLesson = useRef(Boolean(after));
  const lessonHeading = useRef(null);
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
      if (!current) return;
      setModules(data.modules);
      setUpcoming(Boolean(data.upcoming));
    }).catch(failure => {
      if (current) setError(portalErrorMessage(failure, "course outline"));
    });
    return () => { current = false; };
  }, [path, attempt]);

  if (error) return <>{renderHeader?.()}<div><p role="alert">{error}</p>
    <button type="button" className="btn btn-outline" onClick={() => setAttempt(a => a + 1)}>Retry course outline</button></div></>;
  if (!modules) return <>{renderHeader?.()}<p role="status">Loading your course outline…</p></>;
  const lessons = modules.flatMap(module => module.lessons);
  const previousIndex = student && after ? lessons.findIndex(item => item.id === after && !item.locked) : -1;
  const next = previousIndex >= 0 ? lessons[previousIndex + 1] : null;
  const continueFrom = next && !next.locked ? next : lessons[previousIndex];
  const selected = lessons.find(item => item.id === selectedId && !item.locked) || continueFrom ||
    lessons.find(item => !item.completedAt && !item.locked) || lessons.find(item => !item.locked);
  const index = lessons.indexOf(selected);
  const completed = lessons.filter(item => item.completedAt).length;
  const selectedModule = modules.find(module => module.lessons.includes(selected));
  const activeModule = modules.find(module => module.id === moduleId) || (canBuild && !selected ? modules[0] : undefined);

  async function saveModule(fields) {
    const {id} = await academyRequest(path + "/modules", {method: "POST", body: fields});
    setModules(current => [...current, {id, title: fields.title.trim(), descriptionHtml: fields.descriptionHtml, lessons: []}]);
    setModuleId(id);
    setOpenModules(current => ({ ...current, [id]: true }));
  }

  async function saveLesson(moduleId, fields) {
    const {id, released} = await academyRequest(path + "/modules/" + moduleId + "/lessons", {method: "POST", body: fields});
    const lesson = {id, title: fields.title.trim(), instructionsHtml: fields.instructionsHtml, completedAt: null, released};
    setModules(current => current.map(item => item.id === moduleId ? {...item, lessons: [...item.lessons, lesson]} : item));
    setSelectedId(id);
    setModuleId(null);
    setOpenModules(current => ({ ...current, [moduleId]: true }));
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
    setStatusMessage("");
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

  function selectLesson(lesson, focusMain) {
    if (lesson.locked) {
      setStatusMessage(lesson.lockReason || "Complete the current lesson to continue.");
      return;
    }
    if (draftGuard.current && !draftGuard.current()) return;
    const parent = modules.find(module => module.lessons.includes(lesson));
    if (parent) setOpenModules(current => ({ ...current, [parent.id]: true }));
    const headingWillChange = selected?.id !== lesson.id || Boolean(activeModule) || Boolean(editing);
    focusLesson.current = headingWillChange;
    setSelectedId(lesson.id);
    setModuleId(null);
    setEditing(null);
    setTool("lesson");
    setStatusMessage("");
    focusMain?.(true);
    if (!headingWillChange) lessonHeading.current?.focus({ preventScroll: true });
  }

  function focusLessonHeading(element) {
    lessonHeading.current = element;
    if (!element || !focusLesson.current) return;
    focusLesson.current = false;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: student ? "start" : "nearest" });
  }

  async function editLesson(fields) {
    const updated = await academyRequest(path + "/lessons/" + selected.id, { method: "PUT", body: fields });
    setModules((current) => current.map((module) => ({ ...module,
      lessons: module.lessons.map((lesson) => lesson.id === updated.id ? { ...lesson, ...updated } : lesson),
    })));
  }

  // Reloads the outline quietly, so a finished quiz opens the next lesson without leaving the page.
  async function refresh() {
    try {
      const updated = await academyRequest(path + "/outline");
      setModules(updated.modules);
      setUpcoming(Boolean(updated.upcoming));
    } catch {
      // The lesson is already saved; the outline catches up on the next visit.
    }
  }

  async function setReleased(released) {
    setSaving(true);
    setStatusMessage("");
    try {
      await academyRequest(path + "/lessons/" + selected.id + "/release", { method: "PUT", body: { released } });
      setModules((current) => current.map((module) => ({ ...module,
        lessons: module.lessons.map((lesson) => lesson.id === selected.id ? { ...lesson, released } : lesson) })));
      setStatusMessage(released ? "Lesson released. Students can open it when they reach it." : "Lesson held as a private draft.");
    } catch (failure) {
      setStatusMessage(portalErrorMessage(failure, "lesson"));
    } finally {
      setSaving(false);
    }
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
  const digitalLife = course.slug === "digital-life-mastery";
  const guidedCourse = course.learningMode === "guided";
  const guided = student && guidedCourse;

  function startEditing(next) {
    if (draftGuard.current && !draftGuard.current()) return false;
    setStatusMessage("");
    setOrderMessage("");
    setEditing(next);
    return true;
  }

  async function saveItem(fields) {
    if (editing === "add-module") await saveModule(fields);
    if (editing === "edit-module") await editModule(activeModule.id, fields);
    if (editing === "add-lesson") await saveLesson(activeModule.id, fields);
    if (editing === "edit-lesson") await editLesson(fields);
    setStatusMessage(editing === "add-module" ? "Module added." : editing === "add-lesson" ? "Lesson added." : "Changes saved.");
    setEditing(null);
  }

  const editingLesson = editing === "add-lesson" || editing === "edit-lesson";
  const editedItem = editing === "edit-lesson" ? selected : editing === "edit-module" ? activeModule : undefined;

  return <CourseWorkspace title={course.title} student={student} bare={guided} renderHeader={renderHeader} navigation={(focusMain) => <>
    {student && lessons.length > 0 && <div className="academy-progress">
      <label htmlFor={outlineId + "-progress"}>{completed} of {lessons.length} lessons completed</label>
      <progress id={outlineId + "-progress"} value={completed} max={lessons.length} />
    </div>}
    {modules.length === 0 && <p className="text-muted">No modules yet.</p>}
    <ol className="academy-modules">{modules.map((module, moduleIndex) => {
      const locked = student && module.lessons.length > 0 && module.lessons.every((lesson) => lesson.locked);
      const single = module.lessons.length === 1 ? module.lessons[0] : null;
      const open = !single && !locked && (openModules[module.id] ?? (module.id === (activeModule || selectedModule)?.id));
      const lessonsId = outlineId + "-module-" + moduleIndex;
      return <li key={module.id} className="academy-module-box" data-locked={locked}>
        <div className="academy-module-row">
          <button className="academy-module-toggle" type="button" aria-expanded={single ? undefined : open} aria-controls={single ? undefined : lessonsId}
            aria-disabled={locked || undefined} title={locked ? module.lessons[0].lockReason : undefined}
            aria-label={locked ? module.title + " (locked)" : undefined}
            aria-current={activeModule?.id === module.id || (single && !activeModule && single.id === selected?.id) ? "true" : undefined}
            onClick={() => {
              if (locked) return;
              if (single) selectLesson(single, focusMain);
              else setOpenModules(current => ({ ...current, [module.id]: !open }));
            }}>
            <span className="academy-module-index" aria-hidden="true">{moduleIndex + 1}</span>
            <span className="academy-module-title">{module.title}</span>
            <span className="academy-module-caret" aria-hidden="true">{locked ? <Lock size={15} /> : student && single?.completedAt ? <CheckCircle2 size={15} /> : open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}</span>
          </button>
          {canBuild && <button type="button" className="academy-workspace-icon" aria-label={"Manage " + module.title}
            title={"Manage " + module.title} onClick={() => {
              if (!startEditing(null)) return;
              setModuleId(module.id);
              setOpenModules(current => ({ ...current, [module.id]: true }));
              focusMain();
            }}><Ellipsis size={18} aria-hidden="true" /></button>}
        </div>
        {!single && <div id={lessonsId} hidden={!open}>
          {module.lessons.length === 0 && <p className="academy-module-empty">No lessons yet.</p>}
          <ul>{module.lessons.map(lesson => <li key={lesson.id}>
            <button className="academy-lesson-button" type="button"
              aria-current={!activeModule && lesson.id === selected?.id ? "true" : undefined}
              aria-disabled={lesson.locked || undefined} aria-label={lesson.locked ? lesson.title + " (locked)" : undefined}
              title={lesson.locked ? lesson.lockReason : undefined} onClick={() => selectLesson(lesson, focusMain)}>
              {lesson.locked ? <Lock size={17} aria-hidden="true" /> : student && lesson.completedAt ?
                <CheckCircle2 size={17} aria-label="Completed" /> : <BookOpen size={16} aria-hidden="true" />}
              <span>{lesson.title}</span>
              {lesson.released === false && <small className="academy-draft-tag">Draft</small>}
            </button>
          </li>)}</ul>
        </div>}
      </li>;
    })}</ol>
    {student && upcoming && <p className="academy-outline-soon">More lessons are coming soon.</p>}
    {student && course.certificateEnabled && <Link className="academy-course-certificate"
      to={"/student/certificates?" + new URLSearchParams({ course: course.id })}>
      <Award size={19} aria-hidden="true" /> Course certificate
    </Link>}
    {canBuild && modules.length > 0 && <div><button type="button" className="btn btn-outline" onClick={() => {
      if (startEditing("add-module")) focusMain();
    }}><Plus size={17} aria-hidden="true" /> Add module</button></div>}
  </>}>{(openOutline) => <>
    {editing ? <ItemEditor key={editing + (editedItem?.id || activeModule?.id || "")} lesson={editingLesson} item={editedItem}
      onSave={saveItem} onCancel={() => setEditing(null)} published={published} guard={draftGuard} guided={guidedCourse}
      draft={draftFor(editingLesson ? "lesson" : "module", editedItem?.title || (editing === "add-lesson" ? activeModule?.title : course.title))} /> : activeModule ?
      <article className="card card-pad-lg stack academy-lesson">
        <header className="academy-lesson-header">
          <p className="academy-workspace-meta">Module {modules.indexOf(activeModule) + 1} of {modules.length}</p>
          <h3 className="academy-title">{activeModule.title}</h3>
          <p className="academy-workspace-meta">{activeModule.lessons.length} {activeModule.lessons.length === 1 ? "lesson" : "lessons"}
            {" · "}{activeModule.lessons.reduce((sum, item) => sum + Number(item.materialCount || 0), 0)} materials
            {" · "}{activeModule.lessons.reduce((sum, item) => sum + Number(item.assignmentCount || 0), 0)} quizzes
            {activeModule.estimatedMinutes ? " · " + activeModule.estimatedMinutes + " min" : ""}</p>
        </header>
        <div className="academy-workspace-actions">
          <button type="button" className="btn btn-primary" onClick={() => startEditing("add-lesson")}>
            <Plus size={16} aria-hidden="true" /> Add lesson</button>
          <button type="button" className="btn btn-outline" onClick={() => startEditing("edit-module")}>
            <Pencil size={16} aria-hidden="true" /> Edit module</button>
          {claude && <Link className="btn btn-outline" to={materialsUrl(activeModule.title, activeModule.lessons[0]?.id)}>
            <Sparkles size={16} aria-hidden="true" /> Draft materials</Link>}
          {modules.length > 1 && <OrderButtons index={modules.indexOf(activeModule)} count={modules.length}
            title={activeModule.title} disabled={ordering} move={offset => move(activeModule, offset)} />}
        </div>
        <AcademyFormatted html={activeModule.descriptionHtml} text={activeModule.description} />
      </article> : selected && guided ?
      <AcademyGuidedLesson key={selected.id} course={course} lesson={selected} path={path + "/lessons/" + selected.id}
        first={index === 0} next={nextLesson} upcoming={upcoming} onNext={() => selectLesson(nextLesson)} onRefresh={refresh}
        openOutline={lessons.length > 1 ? openOutline : undefined} titleRef={focusLessonHeading} /> : selected ?
      <article className={"academy-lesson stack " + (student ? "academy-guided-workspace" : "card academy-staff-lesson")}>
        <header className="academy-lesson-header">
          <div>
            <p className="academy-workspace-meta">{`Lesson ${index + 1} of ${lessons.length}`}</p>
            <h3 className="academy-title" key={selected.id} tabIndex={-1} ref={focusLessonHeading}>{selected.title}</h3>
          </div>
          {!student && selected.released === false && <small className="academy-draft-tag" title="Students cannot see this lesson yet">Draft</small>}
          {student && selected.completedAt && <small className="academy-guide-done"><CheckCircle2 size={17} aria-hidden="true" /> Complete</small>}
          {!student && (index > 0 || nextLesson) && <div className="academy-workspace-actions" role="group" aria-label="Change lesson">
            {index > 0 && <button type="button" className="btn btn-outline" aria-label="Previous lesson"
              onClick={() => selectLesson(lessons[index - 1])}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>}
            {nextLesson && <button type="button" className="btn btn-outline" aria-label="Next lesson"
              aria-disabled={nextLesson.locked || undefined} onClick={() => selectLesson(nextLesson)}>
              Next {nextLesson.locked ? <Lock size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
            </button>}
          </div>}
        </header>
        {!student && <div className="academy-staff-lesson-toolbar">
          <nav className="academy-staff-lesson-switch" aria-label="Lesson tools">
            {[["lesson", "Lesson", BookOpen], ["materials", "Materials", Paperclip], ["teaching", "Teaching", GraduationCap],
              ...(guidedCourse ? [["student", "Student view", Eye]] : [])].map(([id, label, icon]) => {
              const Icon = icon;
              return <button key={id} type="button" data-tool={id} aria-current={tool === id ? "true" : undefined}
                aria-controls={outlineId + "-" + id} onClick={() => setTool(id)}><Icon size={17} aria-hidden="true" />{label}</button>;
            })}
          </nav>
          {canBuild && tool === "lesson" && <div className="academy-workspace-actions">
            <button type="button" className="btn btn-outline" onClick={() => startEditing("edit-lesson")}>
              <Pencil size={16} aria-hidden="true" /> Edit lesson</button>
            {selected.released === false ? <button type="button" className="btn btn-primary" disabled={saving} onClick={() => setReleased(true)}>
              <Send size={16} aria-hidden="true" /> Release to students</button>
              : guidedCourse && <button type="button" className="btn btn-outline" disabled={saving} onClick={() => setReleased(false)}>
                <EyeOff size={16} aria-hidden="true" /> Hold as draft</button>}
            {claude && <Link className="btn btn-outline" to={materialsUrl(selected.title, selected.id)}>
              <Sparkles size={16} aria-hidden="true" /> Draft materials</Link>}
            {selectedModule?.lessons.length > 1 && <OrderButtons index={selectedModule.lessons.indexOf(selected)}
              count={selectedModule.lessons.length} title={selected.title} disabled={ordering}
              move={offset => move(selected, offset, selectedModule)} />}
          </div>}
        </div>}
        {student ? <AcademyLessonGuide key={selected.id} course={course} lesson={selected} path={path + "/lessons/" + selected.id}
          next={nextLesson} onNext={() => selectLesson(nextLesson)} onComplete={markCompleted} saving={saving} /> : <>
          <div id={outlineId + "-lesson"} className="academy-staff-lesson-panel stack" hidden={tool !== "lesson"}>
            <AcademyFormatted html={selected.instructionsHtml} text={selected.instructions} />
            <details key={selected.id} className="academy-disclosure academy-staff-lesson-blocks">
              <summary><Layers size={17} aria-hidden="true" /> Lesson blocks</summary>
              <AcademyLessonBlocks path={path + "/lessons/" + selected.id + "/blocks"} canEdit={canBuild} />
            </details>
          </div>
          <div id={outlineId + "-materials"} className="academy-staff-lesson-panel" hidden={tool !== "materials"}>
            <LessonMaterials key={"materials-" + selected.id} path={path + "/lessons/" + selected.id + "/materials"}
              canUpload={canBuild} presentationFirst={digitalLife} />
          </div>
          {guidedCourse && <div id={outlineId + "-student"} className="academy-staff-lesson-panel" hidden={tool !== "student"}>
            {tool === "student" && <AcademyGuidedLesson key={"preview-" + selected.id} course={course} lesson={selected}
              path={path + "/lessons/" + selected.id} first={index === 0} preview />}
          </div>}
          <div id={outlineId + "-teaching"} className="academy-staff-lesson-panel stack" hidden={tool !== "teaching"}>
            {tool === "teaching" && <>
              <TeachingNotes key={selected.id} path={path + "/lessons/" + selected.id + "/teaching-notes"} />
              {canBuild && course.progressionMode && course.progressionMode !== "free" &&
                <UnlockLesson coursePath={path} lessonId={selected.id} />}
            </>}
          </div>
        </>}
      </article> : <article className="card card-pad-lg stack">
        <h3 className="academy-title">Lessons</h3>
        <p>{canBuild ? "Add a module or choose one from the outline to build your course."
          : guided ? "Your next lesson is coming soon. We’ll learn something new together!" : "Lessons will appear here when your tutor makes them available."}</p>
        {canBuild && modules.length === 0 && <div><button type="button" className="btn btn-primary" onClick={() => startEditing("add-module")}>
          <Plus size={16} aria-hidden="true" /> Add module</button></div>}
      </article>}
    <p role="status" className="academy-workspace-status">{statusMessage || orderMessage}</p>
  </>}</CourseWorkspace>;
}

function UnlockLesson({ coursePath, lessonId }) {
  const [students, setStudents] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    academyRequest(coursePath + "/progression/students").then(({ students }) => {
      if (active) setStudents(students);
    }).catch((failure) => {
      if (active) setMessage(portalErrorMessage(failure, "learner list"));
    });
    return () => { active = false; };
  }, [coursePath]);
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
  return <section className="academy-teaching-panel stack" aria-label="Unlock for a student">
    <h4>Unlock for a student</h4>
    {students === null && !message && <p role="status">Loading students…</p>}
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
  </section>;
}

function TeachingNotes({ path }) {
  const [notes, setNotes] = useState(undefined);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ notes }) => {
      if (active) setNotes(notes);
    }).catch((failure) => {
      if (active) setError(portalErrorMessage(failure, "teaching notes"));
    });
    return () => { active = false; };
  }, [path]);
  return <section className="academy-teaching-panel stack" aria-label="Teaching notes">
    <h4>Teaching notes</h4>
    {notes === undefined && !error && <p role="status">Loading notes…</p>}
    {error && <p role="alert">{error}</p>}
    {notes === null && <p>No teaching notes yet.</p>}
    {notes && <div className="stack">
      <p className="whitespace-pre-wrap">{notes.notes}</p>
      <ul>{notes.criteria.map((point) => <li key={point}>{point}</li>)}</ul>
      {notes.quiz.map(({question, answer}) => <p key={question}>{question} — {answer}</p>)}
      {notes.revision_script && <details><summary>Revision video script</summary><p className="whitespace-pre-wrap">{notes.revision_script}</p></details>}
    </div>}
  </section>;
}

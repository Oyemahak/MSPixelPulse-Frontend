import { useEffect, useRef, useState } from "react";
import { Check, CircleCheck, Pencil, X } from "lucide-react";
import { EditBlock, LearningBlock } from "./AcademyLessonBlocks.jsx";
import { actionKinds, actionSummary } from "./academyStudioModel.js";

const lessonKinds = ["add_lesson", "improve_lesson", "lesson_visuals"];

function Field({ label, value, onChange, rows, maxLength, readOnly }) {
  return <label className="form-field"><span className="form-label">{label}</span>
    {rows ? <textarea className="form-input" rows={rows} value={value} maxLength={maxLength} readOnly={readOnly}
      onChange={(event) => onChange(event.target.value)} />
      : <input className="form-input" value={value} maxLength={maxLength} readOnly={readOnly} onChange={(event) => onChange(event.target.value)} />}
  </label>;
}

function answerText(question) {
  const labels = new Map((question.options ?? []).map(({ id, label }) => [id, label]));
  const { answer, type } = question;
  if (type === "matching") {
    const matches = new Map((question.matches ?? []).map(({ id, label }) => [id, label]));
    return Object.entries(answer).map(([left, right]) => labels.get(left) + " → " + matches.get(right)).join(", ");
  }
  return [answer].flat().map((id) => labels.get(id) ?? id).join(type === "order" ? " → " : ", ");
}

function Blocks({ blocks, editing, onChange }) {
  if (!editing) return blocks.map((block) => <LearningBlock key={block.id} block={block} />);
  return blocks.map((block, index) => <details className="academy-learning-block academy-studio-edit-block" key={block.id}>
    <summary>{block.title || "Block " + (index + 1)}</summary>
    <EditBlock block={block} onChange={(next) => onChange(blocks.map((item) => item.id === next.id ? next : item))} />
    <button type="button" className="btn btn-outline academy-action-danger" disabled={blocks.length <= 1}
      onClick={() => onChange(blocks.filter((item) => item.id !== block.id))}>Remove this block</button>
  </details>);
}

function Body({ action, draft, setDraft, editing }) {
  const put = (key) => (value) => setDraft({ ...draft, [key]: value });
  const { kind } = action;
  if (lessonKinds.includes(kind)) return <>
    {kind !== "lesson_visuals" && (editing ? <>
      <Field label="Lesson title" value={draft.title} onChange={put("title")} maxLength={160} />
      <Field label="Introduction" value={draft.text} onChange={put("text")} rows={5} maxLength={6000} />
    </> : <><h4 className="academy-studio-review-title">{draft.title}</h4><p className="academy-studio-review-text">{draft.text}</p></>)}
    <div className="academy-lesson-blocks stack"><Blocks blocks={draft.blocks} editing={editing} onChange={put("blocks")} /></div>
  </>;
  if (kind === "quiz") return <ol className="academy-studio-questions">{draft.questions.map((question, index) => {
    const edit = (key) => (value) => put("questions")(draft.questions.map((item, position) => position === index ? { ...item, [key]: value } : item));
    return <li key={question.id}>
      {editing ? <>
        <Field label={"Question " + (index + 1)} value={question.prompt} onChange={edit("prompt")} rows={2} maxLength={500} />
        <Field label="Explanation shown after answering" value={question.explanation} onChange={edit("explanation")} rows={2} maxLength={600} />
      </> : <><strong>{question.prompt}</strong>
        {question.options && <ul>{question.options.map(({ id, label }) => <li key={id}>{label}</li>)}</ul>}</>}
      <p className="academy-studio-answer"><CircleCheck size={16} aria-hidden="true" /> <span>Correct answer: {answerText(question)}</span></p>
      {!editing && <p className="academy-studio-muted">{question.explanation}</p>}
    </li>;
  })}</ol>;
  if (kind === "presentation") return <>
    {editing ? <Field label="Presentation title" value={draft.title} onChange={put("title")} maxLength={120} />
      : <h4 className="academy-studio-review-title">{draft.title}</h4>}
    <ol className="academy-studio-slides">{draft.slides.map((slide, index) => {
      const edit = (key, value) => put("slides")(draft.slides.map((item, position) => position === index ? { ...item, [key]: value } : item));
      return <li key={index}>{editing ? <>
        <Field label={"Slide " + (index + 2) + " title"} value={slide.title} onChange={(value) => edit("title", value)} maxLength={95} />
        <Field label="Points, one per line" value={slide.points.join("\n")} rows={3}
          onChange={(value) => edit("points", value.split("\n").slice(0, 4))} />
      </> : <><span className="academy-studio-slide-number" aria-hidden="true">{index + 2}</span>
        <div><strong>{slide.title}</strong><ul>{slide.points.map((point, position) => <li key={position}>{point}</li>)}</ul></div></>}
      </li>;
    })}</ol>
    <p className="academy-studio-muted">Slide 1 is the branded cover. The editable PowerPoint and its student preview are created together when you approve.</p>
  </>;
  if (kind === "guided_lesson") {
    const slides = draft.deck.slides;
    const editSlide = (index, key) => (value) => put("deck")({ ...draft.deck,
      slides: slides.map((slide, position) => position === index ? { ...slide, [key]: value } : slide) });
    const editQuestion = (index, key) => (value) => put("questions")(draft.questions.map((item, position) => position === index ? { ...item, [key]: value } : item));
    return <>
      {editing ? <><Field label="Lesson name" value={draft.title} onChange={put("title")} maxLength={120} />
        <Field label="Welcome line shown under the greeting" value={draft.intro} onChange={put("intro")} rows={2} maxLength={400} /></>
        : <><h4 className="academy-studio-review-title">{draft.title}</h4><p className="academy-studio-review-text">{draft.intro}</p></>}
      <h5 className="academy-studio-review-heading">Presentation · {slides.length} slides</h5>
      <ol className="academy-studio-slides">{slides.map((slide, index) => <li key={index}>{editing ? <div>
        <Field label={"Slide " + (index + 1) + " title"} value={slide.title} onChange={editSlide(index, "title")} maxLength={70} />
        <Field label="Short line under the title" value={slide.subtitle || ""} onChange={editSlide(index, "subtitle")} maxLength={110} />
      </div> : <><span className="academy-studio-slide-number" aria-hidden="true">{index + 1}</span>
        <div><strong>{slide.title}</strong>
          {slide.subtitle && <p className="academy-studio-muted">{slide.subtitle}</p>}
          {(slide.items || slide.legend)?.length > 0 && <ul>{(slide.items || slide.legend).map(({ label }, position) => <li key={position}>{label}</li>)}</ul>}
          {slide.keys?.length > 0 && <p className="academy-studio-muted">{slide.keys.join(" + ")}</p>}
        </div></>}
      </li>)}</ol>
      <h5 className="academy-studio-review-heading">Quick quiz · {draft.questions.length} questions</h5>
      <ol className="academy-studio-questions">{draft.questions.map((question, index) => <li key={question.id}>
        {editing ? <>
          <Field label={"Question " + (index + 1)} value={question.prompt} onChange={editQuestion(index, "prompt")} rows={2} maxLength={500} />
          <Field label="Explanation shown after answering" value={question.explanation} onChange={editQuestion(index, "explanation")} rows={2} maxLength={600} />
        </> : <><strong>{question.prompt}</strong>
          {question.options && <ul>{question.options.map(({ id, label }) => <li key={id}>{label}</li>)}</ul>}</>}
        <p className="academy-studio-answer"><CircleCheck size={16} aria-hidden="true" /> <span>Correct answer: {answerText(question)}</span></p>
        {!editing && <p className="academy-studio-muted">{question.explanation}</p>}
      </li>)}</ol>
      <p className="academy-studio-muted">Approving creates the editable PowerPoint, its slide preview and the quiz together, as a private draft lesson. Release the lesson from the course page when you are happy with it.</p>
    </>;
  }
  if (kind === "describe") return editing ? <Field label="Description" value={draft.text} onChange={put("text")} rows={6} maxLength={1200} />
    : <p className="academy-studio-review-text">{draft.text}</p>;
  if (kind === "rename" || kind === "add_module") return editing
    ? <Field label={kind === "rename" ? "New name" : "Module name"} value={draft.title} onChange={put("title")} maxLength={160} />
    : <p className="academy-studio-review-text">{actionSummary(action)}</p>;
  if (kind === "move_lesson") return <p className="academy-studio-review-text">
    “{action.target.label}” moves from “{action.previous?.moduleTitle}” to “{draft.moduleTitle}”.</p>;
  if (kind === "archive_materials") return <fieldset className="academy-studio-files"><legend>Choose the files to archive</legend>
    {draft.materials.map((file) => <label key={file.id}>
      <input type="checkbox" checked={file.selected} disabled={!editing} onChange={(event) => put("materials")(draft.materials.map((item) =>
        item.id === file.id ? { ...item, selected: event.target.checked } : item))} /> <span>{file.name}</span></label>)}
    <p className="academy-studio-muted">A PowerPoint&apos;s slide preview is archived with it. Archived files can be restored.</p>
  </fieldset>;
  if (kind === "create_course") return <>
    {editing ? <><Field label="Course title" value={draft.title} onChange={put("title")} maxLength={160} />
      <Field label="Description" value={draft.description} onChange={put("description")} rows={3} maxLength={1200} /></>
      : <><h4 className="academy-studio-review-title">{draft.title}</h4><p className="academy-studio-review-text">{draft.description}</p></>}
    <ol className="academy-studio-slides">{draft.modules.map((module, index) => <li key={index}>
      <span className="academy-studio-slide-number" aria-hidden="true">{index + 1}</span>
      <div>{editing ? <Field label={"Module " + (index + 1)} value={module.title} maxLength={160}
        onChange={(value) => put("modules")(draft.modules.map((item, position) => position === index ? { ...item, title: value } : item))} />
        : <strong>{module.title}</strong>}
      {!editing && module.lesson && <p className="academy-studio-muted">{module.lesson.slice(0, 220)}{module.lesson.length > 220 ? "…" : ""}</p>}</div>
    </li>)}</ol>
  </>;
  return null;
}

function Previous({ action }) {
  const { kind, previous } = action;
  if (!previous) return null;
  let content = null;
  if (kind === "improve_lesson") content = <><p className="academy-studio-review-text">{previous.text}</p>
    {previous.blocks?.map((block) => <LearningBlock key={block.id} block={block} />)}</>;
  else if (kind === "quiz") content = <ol className="academy-studio-questions">{previous.questions.map((question) =>
    <li key={question.id}><strong>{question.prompt}</strong><p className="academy-studio-muted">Correct answer: {answerText(question)}</p></li>)}</ol>;
  else if (kind === "describe") content = <p className="academy-studio-review-text">{previous.text || "No description yet."}</p>;
  else if (kind === "presentation") content = <p className="academy-studio-review-text">{previous.name}</p>;
  if (!content) return null;
  return <details className="academy-disclosure academy-studio-previous"><summary>Current version</summary><div className="stack">{content}</div></details>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function payloadForSave(action, draft) {
  if (action.kind === "archive_materials") return { selected: draft.materials.filter(({ selected }) => selected).map(({ id }) => id) };
  if (action.kind === "presentation") return { ...draft, slides: draft.slides.map((slide) => ({ ...slide, points: slide.points.map((point) => point.trim()).filter(Boolean) })) };
  return draft;
}

export default function AcademyStudioReview({ action, startEditing, busy, error, onClose, onSave, onApprove }) {
  const editable = action.state === "ready" && action.kind !== "move_lesson";
  const [editing, setEditing] = useState(Boolean(startEditing && editable));
  const [draft, setDraft] = useState(action.payload);
  const panel = useRef(null);
  const opener = useRef(document.activeElement);
  const dirty = draft !== action.payload;

  useEffect(() => {
    const returnTo = opener.current;
    panel.current?.focus();
    return () => returnTo?.focus?.();
  }, []);

  function keys(event) {
    if (event.key === "Escape") { event.stopPropagation(); onClose(); }
    if (event.key !== "Tab") return;
    const items = panel.current.querySelectorAll("button:not([disabled]),input:not([disabled]),textarea,select,summary,a[href]");
    if (!items.length) return;
    const [first, last] = [items[0], items[items.length - 1]];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  async function save() {
    const saved = await onSave(payloadForSave(action, draft));
    if (saved) { setDraft(saved.payload); setEditing(false); }
  }

  const Icon = actionKinds[action.kind].icon;
  return <div className="academy-studio-drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={panel} className="academy-studio-drawer" role="dialog" aria-modal="true" aria-labelledby="academy-studio-drawer-title"
      tabIndex={-1} onKeyDown={keys}>
      <header>
        <span className="academy-studio-card-icon"><Icon size={18} aria-hidden="true" /></span>
        <div><h3 id="academy-studio-drawer-title">{action.title}</h3>
          <p>{actionKinds[action.kind].label}{action.target?.label ? " · " + action.target.label : ""}</p></div>
        <button type="button" className="academy-studio-icon-button" aria-label="Close preview" title="Close" onClick={onClose}><X size={18} aria-hidden="true" /></button>
      </header>
      <div className="academy-studio-drawer-body stack">
        <Previous action={action} />
        <Body action={action} draft={draft} setDraft={setDraft} editing={editing} />
        {error && <p role="alert" className="academy-studio-problem">{error}</p>}
      </div>
      {action.state === "ready" && <footer>
        {editing ? <>
          <button type="button" className="btn btn-outline" disabled={busy} onClick={() => { setDraft(action.payload); setEditing(false); }}>Cancel edits</button>
          <button type="button" className="btn btn-primary" disabled={busy || !dirty} onClick={save}>{busy ? "Saving…" : "Save draft"}</button>
        </> : <>
          {editable && <button type="button" className="btn btn-outline" disabled={busy} onClick={() => setEditing(true)}>
            <Pencil size={16} aria-hidden="true" /> Edit</button>}
          <button type="button" className="btn btn-primary" disabled={busy} onClick={onApprove}><Check size={16} aria-hidden="true" /> Approve</button>
        </>}
      </footer>}
    </section>
  </div>;
}

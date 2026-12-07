import { useEffect, useState } from "react";
import { Eye, Image, Layers, Link2, Pencil, RotateCcw } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { EditBlock, LearningBlock } from "./AcademyLessonBlocks.jsx";

export default function AcademyStudioVisualReview({ review, lessons, busy, onApprove, onRestore }) {
  const [blocks, setBlocks] = useState(review.result.blocks);
  const [editing, setEditing] = useState(false);
  const [destination, setDestination] = useState(review.lessonId || "");
  const [replace, setReplace] = useState(false);
  const [replaceBlockId, setReplaceBlockId] = useState("");
  const [current, setCurrent] = useState(null);
  const [error, setError] = useState("");
  const applied = review.applied || Boolean(review.attached);
  const restored = review.restored || Boolean(review.attached?.restoredAt);

  useEffect(() => {
    if (!replace || !destination || !review.courseId || applied) return;
    let active = true;
    const path = "/academy/courses/" + review.courseId + "/lessons/" + destination + "/blocks";
    academyRequest(path).then((result) => { if (active) setCurrent({ lessonId: destination, ...result }); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "existing lesson blocks")); });
    return () => { active = false; };
  }, [applied, destination, replace, review.courseId]);

  const available = current?.lessonId === destination ? current : null;
  const replacement = replace && available?.blocks.some(({ id }) => id === replaceBlockId)
    ? { version: available.version, replaceBlockId } : undefined;

  function chooseLesson(event) {
    setDestination(event.target.value);
    setReplaceBlockId("");
    setError("");
  }

  return <div className="stack">
    <header className="academy-studio-review-heading">
      <span className="academy-small-icon"><Image size={20} aria-hidden="true" /></span>
      <div><h3>{review.result.title}</h3>
        <p>{restored ? "Former lesson content restored" : applied ? "Attached to the lesson" : "Private preview"} · {blocks.length} lesson blocks</p>
      </div>
    </header>
    {!applied && <div className="academy-studio-actions">
      <button type="button" className="btn btn-outline" onClick={() => setEditing((current) => !current)}
        aria-pressed={editing} disabled={busy}>
        {editing ? <Eye size={17} aria-hidden="true" /> : <Pencil size={17} aria-hidden="true" />}
        {editing ? "Preview visuals" : "Edit visuals"}
      </button>
    </div>}
    <div className="stack">
      {!applied && editing ? blocks.map((block) => <details className="academy-disclosure" key={block.id}>
        <summary><Layers size={17} aria-hidden="true" />{block.title || "Untitled block"}</summary>
        <EditBlock block={block} onChange={(next) => setBlocks((current) => current.map((item) => item.id === next.id ? next : item))} />
      </details>) : blocks.map((block) => <LearningBlock key={block.id} block={block} />)}
    </div>
    {applied ? !restored && review.attached && <div>
      <button type="button" className="btn btn-outline" onClick={onRestore} disabled={busy}>
        <RotateCcw size={17} aria-hidden="true" /> Restore former lesson content
      </button>
    </div> : lessons.length > 0 ? <form className="academy-studio-attach stack" onSubmit={(event) => {
      event.preventDefault();
      if (destination && (!replace || replacement)) onApprove(destination, blocks, replacement);
    }}>
      <label className="form-field"><span className="form-label">Attach to lesson</span>
        <select className="form-input" value={destination} onChange={chooseLesson} required disabled={busy}>
          <option value="">Choose a lesson</option>
          {lessons.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>
      {destination && <label className="academy-studio-replace">
        <input type="checkbox" checked={replace} onChange={(event) => { setReplace(event.target.checked); setError(""); }} disabled={busy} />
        Replace an existing block
      </label>}
      {replace && destination && <label className="form-field"><span className="form-label">Block to replace</span>
        <select className="form-input" value={replaceBlockId} onChange={(event) => setReplaceBlockId(event.target.value)}
          disabled={busy || !available?.blocks.length} required>
          <option value="">{available ? available.blocks.length ? "Choose a block" : "No blocks to replace"
            : error ? "Could not load blocks" : "Loading blocks…"}</option>
          {available?.blocks.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>}
      {error && <p role="alert" className="academy-studio-problem">{error}</p>}
      <div><button className="btn btn-primary" type="submit" disabled={busy || !destination || (replace && !replacement)}>
        <Link2 size={17} aria-hidden="true" /> {replace ? "Approve replacement" : "Approve and attach"}
      </button></div>
    </form> : <p className="academy-studio-note">Open Studio with a course that has a lesson to attach visuals.</p>}
  </div>;
}

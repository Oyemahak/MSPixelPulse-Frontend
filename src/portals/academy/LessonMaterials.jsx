import { useEffect, useId, useRef, useState } from "react";
import {
  Archive, ArrowDown, ArrowUp, Ellipsis, ExternalLink, Eye, EyeOff, FileText,
  Link2, Paperclip, Presentation, RotateCcw, UploadCloud,
} from "lucide-react";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyFilePicker from "./AcademyFilePicker.jsx";
import AcademyInlineMaterial from "./AcademyInlineMaterial.jsx";
import AcademyLessonVideo from "./AcademyLessonVideo.jsx";
import "./academy-materials.css";

const powerpointType = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
const previewType = /^(application\/pdf|image\/(jpeg|png|webp|gif)|video\/mp4|audio\/(mpeg|mp4|wav))$/;

// The student lesson page picks these files up by the ending of their name.
const mediaRoleNames = { video: "Lesson video", "video-tall": "Lesson video for phones", captions: "Video captions", chapters: "Video chapters",
  poster: "Video cover picture", "poster-tall": "Video cover picture for phones" };

function visibleFiles(materials) {
  const previews = new Map(materials.filter((file) => file.presentationFor).map((file) => [file.presentationFor, file]));
  return materials.filter((file) => !file.presentationFor).map((file) => ({ file, slidePdf: previews.get(file.id) }));
}

export default function LessonMaterials({ path, canUpload, presentationFirst }) {
  const [materials, setMaterials] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [file, setFile] = useState(null);
  const [pending, setPending] = useState(null);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [uploadTarget, setUploadTarget] = useState(null);
  const [previewId, setPreviewId] = useState(null);
  const [manageId, setManageId] = useState(null);
  const [archived, setArchived] = useState(null);
  const [archiveError, setArchiveError] = useState("");
  const uploadBox = useRef(null);
  const uploadForm = useRef(null);
  const [fileTool, setFileTool] = useState("files");
  const rowsId = useId();

  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ materials: items }) => {
      if (active) setMaterials(items);
    }).catch((failure) => {
      if (active) setLoadError(portalErrorMessage(failure, "lesson files"));
    });
    return () => { active = false; };
  }, [attempt, path]);

  async function reloadArchive() {
    setArchiveError("");
    try {
      setArchived((await academyRequest(path + "/archive")).materials);
    } catch (failure) {
      setArchiveError(portalErrorMessage(failure, "file archive"));
    }
  }

  function resetUpload() {
    setFile(null);
    setPending(null);
    setUploadTarget(null);
    uploadForm.current?.reset();
  }

  function chooseUpload(target) {
    resetUpload();
    setUploadTarget(target);
    setError("");
    setMessage("");
    setFileTool("upload");
    requestAnimationFrame(() => uploadBox.current?.querySelector("input[type=file]")?.focus());
  }

  async function upload(event) {
    event.preventDefault();
    if (stage || (!file && !pending)) return;
    setError("");
    setMessage("");
    const replaceId = uploadTarget?.replaceId;
    try {
      let receipt = pending;
      if (!receipt) {
        setStage("Uploading…");
        const presentationFor = uploadTarget?.presentationFor;
        receipt = await academy.sendMaterial(path, file, {
          ...(replaceId && { replaceId }),
          ...(presentationFor && { presentationFor }),
        });
        setPending(receipt);
      }
      setStage("Adding to lesson…");
      const saved = await academy.finishMaterial(path, receipt);
      setMaterials((items) => {
        if (items.some((item) => item.id === saved.id)) return items.map((item) => item.id === saved.id ? saved : item);
        return replaceId ? items.map((item) => item.id === replaceId ? saved : item) : [...items, saved];
      });
      if (replaceId) {
        setPreviewId(null);
        if (archived) setArchived(null);
      }
      resetUpload();
      setFileTool("files");
      setMessage(uploadTarget?.presentationFor ? "Slide preview added." : "File added.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "upload"));
    } finally {
      setStage("");
    }
  }

  async function change(label, run, success = "Material list updated.") {
    setStage(label);
    setError("");
    setMessage("");
    try {
      await run();
      setMessage(success);
    } catch (failure) {
      setError(portalErrorMessage(failure, "lesson materials"));
    } finally {
      setStage("");
    }
  }

  function move(id, adjacentId) {
    const ordered = [...materials];
    const index = ordered.findIndex((entry) => entry.id === id);
    const target = ordered.findIndex((entry) => entry.id === adjacentId);
    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    void change("Reordering…", async () => {
      await academyRequest(path + "/order", { method: "PUT", body: { ids: ordered.map((item) => item.id) } });
      setMaterials(ordered);
    });
  }

  function archive(fileToArchive) {
    if (!window.confirm("Move this file to the archive?")) return;
    void change("Archiving file…", async () => {
      await academyRequest(path + "/" + fileToArchive.id, { method: "DELETE", body: {} });
      setMaterials((current) => current.filter(({ id }) => id !== fileToArchive.id));
      setPreviewId(null);
      if (archived) setArchived(null);
    });
  }

  function addLink(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    void change("Adding link…", async () => {
      const saved = await academyRequest(path + "/links", { method: "POST", body });
      setMaterials((items) => [...items, saved]);
      form.reset();
    });
  }

  const rows = materials ? visibleFiles(materials) : [];
  const presentations = rows.filter(({ file }) => file.mimeType === powerpointType);
  const primaryPresentation = presentationFirst && presentations.length > 0;
  const mainFiles = primaryPresentation ? presentations : rows;
  const extraFiles = primaryPresentation ? rows.filter(({ file }) => file.mimeType !== powerpointType) : [];

  function renderMaterial({ file: item, slidePdf }) {
    const index = rows.findIndex(({ file }) => file.id === item.id);
    const isPowerPoint = item.mimeType === powerpointType;
    const previewFile = isPowerPoint ? slidePdf : previewType.test(item.mimeType) ? item : null;
    const lessonVideo = item.role === "video" || item.role === "video-tall";
    const expanded = previewId === item.id;
    const managing = manageId === item.id;
    const rowId = rowsId + "-" + item.id;
    const Icon = isPowerPoint || item.presentation ? Presentation : item.url ? Link2 : FileText;
    return <li key={item.id} className="academy-material-item">
      <div className="academy-material-row">
        <span className="academy-material-icon"><Icon size={19} aria-hidden="true" /></span>
        <span className="academy-material-label">
          <strong>{item.name}</strong>
          {isPowerPoint && <small>{slidePdf ? "PowerPoint" : "PowerPoint · Slide preview needed"}</small>}
          {item.role && <small>{mediaRoleNames[item.role]}</small>}
          {!item.url && !isPowerPoint && !previewFile && !item.role && <small>Use a PDF for an in-page preview</small>}
        </span>
        <div className="academy-material-row-actions">
          {item.url ? <a className="academy-material-action" href={item.url} target="_blank" rel="noreferrer"
            aria-label={"Open link: " + item.name} title="Open learning link"><ExternalLink size={19} aria-hidden="true" /></a>
            : (previewFile || isPowerPoint) &&
              <button type="button" className="academy-material-action" aria-expanded={expanded} aria-controls={rowId + "-preview"}
                aria-label={(expanded ? "Close preview: " : "Preview: ") + item.name}
                title={expanded ? "Close preview" : "Preview"} onClick={() => setPreviewId(expanded ? null : item.id)}>
                {expanded ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
              </button>}
          {canUpload && <button type="button" className="academy-material-action"
            aria-expanded={managing} aria-controls={rowId + "-manage"} aria-label={"Manage: " + item.name}
            title="Manage file" onClick={() => setManageId(managing ? null : item.id)}>
            <Ellipsis size={20} aria-hidden="true" />
          </button>}
        </div>
      </div>
      {(previewFile || isPowerPoint) && <div id={rowId + "-preview"} hidden={!expanded} className="academy-material-panel">
        {expanded && (lessonVideo
          ? <AcademyLessonVideo path={path} key={item.id} title={item.name} hint="This is the video students see in this lesson."
            files={item.role === "video-tall" ? { tall: item } : { video: item }} />
          : previewFile
          ? <AcademyInlineMaterial path={path} key={previewFile.id} file={previewFile} presentation={isPowerPoint || item.presentation} />
          : <div className="academy-material-empty stack">
            <p>To preview this PowerPoint here, export it as a PDF from PowerPoint and add the PDF.</p>
            {canUpload && <div><button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() =>
              chooseUpload({ presentationFor: item.id })}>
              <UploadCloud size={16} aria-hidden="true" /> Add slide preview
            </button></div>}
          </div>)}
      </div>}
      {canUpload && <div id={rowId + "-manage"} hidden={!managing} className="academy-material-panel">
        {managing && <div className="stack">
          <div className="academy-material-row-actions academy-material-manage">
            <button type="button" className="btn btn-outline" disabled={Boolean(stage) || index === 0} onClick={() => move(item.id, rows[index - 1].file.id)}>
              <ArrowUp size={16} aria-hidden="true" /> Move up
            </button>
            <button type="button" className="btn btn-outline" disabled={Boolean(stage) || index === rows.length - 1} onClick={() => move(item.id, rows[index + 1].file.id)}>
              <ArrowDown size={16} aria-hidden="true" /> Move down
            </button>
            {!item.url && <button type="button" className="btn btn-outline" disabled={Boolean(stage)}
              onClick={() => chooseUpload({ replaceId: item.id })}>Replace file</button>}
            {isPowerPoint && <button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() =>
              chooseUpload({ replaceId: slidePdf?.id, presentationFor: item.id })}>
              {slidePdf ? "Replace slide preview" : "Add slide preview"}
            </button>}
            {slidePdf && <button type="button" className="btn btn-outline academy-action-danger" disabled={Boolean(stage)} onClick={() => archive(slidePdf)}>Archive slide preview</button>}
            <button type="button" className="btn btn-outline academy-action-danger" disabled={Boolean(stage)} onClick={() => archive(item)}>
              <Archive size={16} aria-hidden="true" /> Archive file
            </button>
          </div>
          <form className="academy-material-rename" onSubmit={(event) => {
            event.preventDefault();
            const name = new FormData(event.currentTarget).get("name").trim();
            void change("Renaming…", async () => {
              await academyRequest(path + "/" + item.id, { method: "PATCH", body: { name } });
              setMaterials((current) => current.map((record) => record.id === item.id ? { ...record, name } : record));
            });
          }}>
            <label className="form-field"><span className="form-label">File display name</span>
              <input className="form-input" name="name" defaultValue={item.name} required maxLength={180} />
            </label>
            <button className="btn btn-outline" disabled={Boolean(stage)}>Rename</button>
          </form>
        </div>}
      </div>}
    </li>;
  }

  return (
    <section className="academy-lesson-files stack" aria-label="Lesson files">
      <h4 className="academy-icon-heading"><Paperclip size={18} aria-hidden="true" /> {primaryPresentation ? "Presentations" : "Lesson files"}</h4>
      {(canUpload || extraFiles.length > 0) && materials !== null && <nav className="academy-file-tools" aria-label="File tools">
        <button type="button" aria-current={fileTool === "files" ? "true" : undefined} onClick={() => setFileTool("files")}>
          <Presentation size={16} aria-hidden="true" /> {primaryPresentation ? "Slides" : "Files"}
        </button>
        {extraFiles.length > 0 && <button type="button" aria-current={fileTool === "other" ? "true" : undefined} onClick={() => setFileTool("other")}>
          <FileText size={16} aria-hidden="true" /> Other files
        </button>}
        {canUpload && <>
          <button type="button" disabled={Boolean(stage)} aria-current={fileTool === "upload" ? "true" : undefined} onClick={() => setFileTool("upload")}>
            <UploadCloud size={16} aria-hidden="true" /> Upload
          </button>
          <button type="button" aria-current={fileTool === "link" ? "true" : undefined} onClick={() => setFileTool("link")}>
            <Link2 size={16} aria-hidden="true" /> Add link
          </button>
          <button type="button" aria-current={fileTool === "archive" ? "true" : undefined} onClick={() => {
            setFileTool("archive");
            if (!archived) void reloadArchive();
          }}><Archive size={16} aria-hidden="true" /> Archive</button>
        </>}
      </nav>}
      <div hidden={fileTool !== "files"} className="academy-file-view">
      {loadError ? <div>
        <p role="alert" className="text-error">{loadError}</p>
        <button type="button" className="btn btn-outline" onClick={() => {
          setLoadError("");
          setAttempt((value) => value + 1);
        }}>Retry files</button>
      </div> : materials === null ? <p role="status">Loading files…</p> : rows.length ? (
        <ul className="academy-material-list">
          {mainFiles.map(renderMaterial)}
        </ul>
      ) : <p className="text-muted">No files yet.</p>}
      </div>
      {extraFiles.length > 0 && <div className="academy-file-view" hidden={fileTool !== "other"}>
        <ul className="academy-material-list">{extraFiles.map(renderMaterial)}</ul>
      </div>}
      {canUpload && materials !== null && <>
        <section className="academy-file-view" hidden={fileTool !== "upload"} ref={uploadBox} aria-label="Upload file">
          <form ref={uploadForm} className="academy-upload stack" onSubmit={upload}>
            <AcademyFilePicker label={uploadTarget?.presentationFor ? "Choose the slide PDF" : uploadTarget ? "Choose a replacement file" : "Choose a lesson file"}
              hint={uploadTarget?.presentationFor ? "PDF exported from PowerPoint, up to 50 MB" : "PDF, PowerPoint, Word, image, audio or captions up to 50 MB. MP4 video up to 300 MB."}
              disabled={Boolean(stage)}
              accept={uploadTarget?.presentationFor ? ".pdf" : ".pdf,.pptx,.docx,.jpg,.jpeg,.png,.webp,.gif,.heic,.heif,.mp4,.mp3,.m4a,.wav,.vtt"}
              onFileChange={(next) => {
                setPending(null);
                setMessage("");
                const limit = (/\.mp4$/i.test(next?.name || "") ? 300 : 50) * 1024 * 1024;
                if (next && (!next.size || next.size > limit || (uploadTarget?.presentationFor && !/\.pdf$/i.test(next.name)))) {
                  setFile(null);
                  setError(uploadTarget?.presentationFor ? "Choose a PDF with content, up to 50 MB."
                    : "Choose a file with content: video up to 300 MB, other files up to 50 MB.");
                  return;
                }
                setFile(next);
                setError("");
              }} />
            {!uploadTarget && <p className="text-muted academy-upload-tip">A lesson video is recognised by the ending of its file name:
              <code>-video.mp4</code>, <code>-video-tall.mp4</code> (phones), <code>-captions.vtt</code>, <code>-chapters.vtt</code>, <code>-poster.jpg</code> and <code>-poster-tall.jpg</code>.</p>}
            <div className="academy-material-row-actions academy-material-manage">
              <button className="btn btn-primary academy-action-success" type="submit" disabled={Boolean(stage) || (!file && !pending)}>
                <UploadCloud size={18} aria-hidden="true" /> {pending ? "Finish upload" : uploadTarget?.presentationFor ? "Upload slide preview" : uploadTarget ? "Upload replacement" : "Upload file"}
              </button>
              {uploadTarget && <button className="btn btn-outline" type="button" disabled={Boolean(stage)} onClick={() => { resetUpload(); setFileTool("files"); }}>Cancel</button>}
            </div>
          </form>
        </section>
        <section className="academy-file-view" hidden={fileTool !== "link"} aria-label="Add a learning link">
          <form className="stack" onSubmit={addLink}>
            <label className="form-field"><span className="form-label">Link name</span><input className="form-input" name="name" required maxLength={180} /></label>
            <label className="form-field"><span className="form-label">HTTPS address</span><input className="form-input" name="url" type="url" required /></label>
            <div><button className="btn btn-primary" disabled={Boolean(stage)}>Add link</button></div>
          </form>
        </section>
        <section className="academy-file-view" hidden={fileTool !== "archive"} aria-label="File archive">
          {archiveError && <div className="stack"><p role="alert">{archiveError}</p>
            <div><button type="button" className="btn btn-outline" onClick={reloadArchive}>Retry archive</button></div></div>}
          {!archiveError && !archived && <p role="status">Loading archive…</p>}
          {archived?.length ? <ul className="academy-material-archive">{archived.map((entry) => <li key={entry.id}>
            <span>{entry.name}<small>{new Date(entry.archivedAt).toLocaleDateString()}</small></span>
            <button className="btn btn-outline" type="button" disabled={Boolean(stage)} onClick={() => {
              if (!window.confirm("Restore this version? Any current version of the same file will move to the archive.")) return;
              void change("Restoring file…", async () => {
                await academyRequest(path + "/" + entry.id + "/restore", { method: "POST" });
                const [active, history] = await Promise.all([academyRequest(path), academyRequest(path + "/archive")]);
                setMaterials(active.materials);
                setArchived(history.materials);
                setPreviewId(null);
              });
            }}><RotateCcw size={16} aria-hidden="true" /> Restore</button>
          </li>)}</ul> : archived && <p>No archived files.</p>}
        </section>
      </>}
      {error && <p role="alert" className="text-error">{error}</p>}
      {(stage || message) && <p role="status">{stage || message}</p>}
    </section>
  );
}

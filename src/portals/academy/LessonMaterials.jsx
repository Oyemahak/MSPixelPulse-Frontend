import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Download, Eye, FileText, Paperclip, RotateCcw, UploadCloud } from "lucide-react";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyFilePicker from "./AcademyFilePicker.jsx";

export default function LessonMaterials({ path, canUpload }) {
  const [materials, setMaterials] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [file, setFile] = useState(null);
  const [pending, setPending] = useState(null);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [replaceId, setReplaceId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [archived, setArchived] = useState(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);

  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ materials: items }) => {
      if (active) setMaterials(items);
    }).catch((failure) => {
      if (active) setLoadError(portalErrorMessage(failure, "lesson files"));
    });
    return () => { active = false; };
  }, [attempt, path]);

  async function upload(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (stage || (!file && !pending)) return;
    setError("");
    setMessage("");
    try {
      let receipt = pending;
      if (!receipt) {
        setStage("Uploading…");
        receipt = await academy.sendMaterial(path, file, replaceId ? { replaceId } : {});
        setPending(receipt);
      }
      setStage("Adding to lesson…");
      const saved = await academy.finishMaterial(path, receipt);
      setMaterials((items) => {
        if (items.some((item) => item.id === saved.id)) return items.map((item) => item.id === saved.id ? saved : item);
        return replaceId ? items.map((item) => item.id === replaceId ? saved : item) : [...items, saved];
      });
      if (replaceId) setArchived(null);
      setReplaceId(null);
      setPending(null);
      setFile(null);
      form.reset();
      setMessage("File added.");
    } catch (failure) {
      setError(portalErrorMessage(failure, "upload"));
    } finally {
      setStage("");
    }
  }

  async function download(item) {
    setStage("Downloading…");
    setMessage("");
    setError("");
    try {
      await academy.downloadMaterial(path, item);
    } catch (failure) {
      setError(portalErrorMessage(failure, "download"));
    } finally {
      setStage("");
    }
  }

  async function change(label, run) {
    setStage(label); setError(""); setMessage("");
    try { await run(); setMessage("Material list updated."); }
    catch (failure) { setError(portalErrorMessage(failure, "lesson materials")); }
    finally { setStage(""); }
  }
  function move(index, shift) {
    const ordered = [...materials];
    [ordered[index], ordered[index + shift]] = [ordered[index + shift], ordered[index]];
    void change("Reordering…", async () => {
      await academyRequest(path + "/order", { method: "PUT", body: { ids: ordered.map((item) => item.id) } });
      setMaterials(ordered);
    });
  }
  function addLink(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    void change("Adding link…", async () => {
      const saved = await academyRequest(path + "/links", { method: "POST", body });
      setMaterials((items) => [...items, saved]); form.reset();
    });
  }
  function previewFile(item) {
    void change("Opening file…", async () => {
      const bytes = await academy.materialBlob(path, item);
      const url = URL.createObjectURL(new Blob([bytes], { type: item.mimeType }));
      setPreview({ url, item });
    });
  }

  return (
    <section className="academy-lesson-files stack" aria-label="Lesson files">
      <h4 className="academy-icon-heading"><Paperclip size={18} aria-hidden="true" /> Lesson files</h4>
      {loadError ? <div>
        <p role="alert" className="text-error">{loadError}</p>
        <button type="button" className="btn btn-outline" onClick={() => {
          setLoadError("");
          setAttempt((value) => value + 1);
        }}>Retry files</button>
      </div> : materials === null ? <p role="status">Loading files…</p> : materials.length ? (
        <ul className="academy-file-list">
          {materials.map((item,index) => (
            <li key={item.id} className="stack">
              {item.url ? <a className="academy-file-action" href={item.url} target="_blank" rel="noreferrer">
                <FileText size={19} aria-hidden="true" /><span>{item.name}</span>
              </a> : <button type="button" className="academy-file-action" disabled={Boolean(stage)} onClick={() => download(item)}
                aria-label={"Download " + item.name}>
                <FileText size={19} aria-hidden="true" /><span>{item.name}</span><Download size={17} aria-hidden="true" />
              </button>}
              {!item.url && /^(application\/pdf|image\/(jpeg|png|webp|gif)|video\/mp4|audio\/(mpeg|mp4|wav))$/.test(item.mimeType) &&
                <button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() => previewFile(item)}>
                  <Eye size={17} aria-hidden="true" /> Preview {item.name}</button>}
              {canUpload && <details className="academy-disclosure"><summary>Manage {item.name}</summary>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn btn-outline" disabled={Boolean(stage) || index === 0} onClick={() => move(index,-1)}><ArrowUp size={17} aria-hidden="true" /> Move up</button>
                  <button type="button" className="btn btn-outline" disabled={Boolean(stage) || index === materials.length - 1} onClick={() => move(index,1)}><ArrowDown size={17} aria-hidden="true" /> Move down</button>
                  {!item.url && <button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() => { setReplaceId(item.id); setPending(null); document.getElementById("academy-material-upload")?.scrollIntoView({ block:"nearest" }); }}>Replace</button>}
                  <button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() => {
                    if (!window.confirm("Move this material to the archive?")) return;
                    void change("Removing material…", async () => {
                      await academyRequest(path + "/" + item.id, { method: "DELETE", body: {} });
                      setMaterials((current) => current.filter((record) => record.id !== item.id));
                      setArchived(null);
                    });
                  }}>Archive</button>
                </div>
                <form className="stack" onSubmit={(event) => {
                  event.preventDefault();
                  const name = new FormData(event.currentTarget).get("name").trim();
                  void change("Renaming…", async () => {
                    await academyRequest(path + "/" + item.id, { method:"PATCH", body: { name } });
                    setMaterials((current) => current.map((record) => record.id === item.id ? { ...record, name } : record));
                  });
                }}>
                  <label className="form-field"><span className="form-label">File display name</span>
                    <input className="form-input" name="name" defaultValue={item.name} required maxLength={180} /></label>
                  <div><button className="btn btn-primary" disabled={Boolean(stage)}>Rename</button></div>
                </form>
              </details>}
            </li>
          ))}
        </ul>
      ) : <p className="text-muted">No files yet.</p>}
      {canUpload && <details className="academy-disclosure" onToggle={(event) => {
        if (event.target.open && !archived) void change("Loading archive…", async () => {
          setArchived((await academyRequest(path + "/archive")).materials);
        });
      }}>
        <summary>File archive</summary>
        {archived?.length ? <ul className="academy-file-list">{archived.map((item) => <li key={item.id}>
          <span>{item.name} <small>{new Date(item.archivedAt).toLocaleDateString()}</small></span>
          <button className="btn btn-outline" type="button" disabled={Boolean(stage)} onClick={() => {
            if (!window.confirm("Restore this version? Any current version of the same file will move to the archive.")) return;
            void change("Restoring file…", async () => {
              await academyRequest(path + "/" + item.id + "/restore", { method:"POST" });
              const [active,history] = await Promise.all([academyRequest(path),academyRequest(path + "/archive")]);
              setMaterials(active.materials);
              setArchived(history.materials);
            });
          }}><RotateCcw size={16} aria-hidden="true" /> Restore</button>
        </li>)}</ul> : archived && <p>No archived files.</p>}
      </details>}
      {preview && <div className="card card-pad-lg stack">
        <button type="button" className="btn btn-outline" onClick={() => setPreview(null)}>Close preview</button>
        {preview.item.mimeType.startsWith("image/") ? <img src={preview.url} alt={preview.item.name} /> :
          preview.item.mimeType.startsWith("video/") ? <video src={preview.url} controls aria-label={preview.item.name} /> :
          preview.item.mimeType.startsWith("audio/") ? <audio src={preview.url} controls aria-label={preview.item.name} /> :
          <a className="btn btn-outline" href={preview.url} target="_blank" rel="noreferrer">Open PDF preview</a>}
      </div>}
      {canUpload && materials !== null && <form id="academy-material-upload" className="academy-upload stack" onSubmit={upload}>
        <AcademyFilePicker label={replaceId ? "Choose a replacement file" : "Choose a lesson file"}
          hint="PDF, PowerPoint, Word, image, audio or MP4 up to 50 MB" disabled={Boolean(stage)}
          accept=".pdf,.pptx,.docx,.jpg,.jpeg,.png,.webp,.gif,.heic,.heif,.mp4,.mp3,.m4a,.wav"
          onFileChange={(next) => {
            setPending(null);
            setMessage("");
            if (next && (!next.size || next.size > 50 * 1024 * 1024)) {
              setFile(null);
              setError("Choose a file with content, up to 50 MB.");
              return;
            }
            setFile(next);
            setError("");
          }} />
        <div><button className="btn btn-primary" type="submit" disabled={Boolean(stage) || (!file && !pending)}>
          <UploadCloud size={18} aria-hidden="true" /> {pending ? "Finish upload" : replaceId ? "Upload replacement" : "Upload file"}
        </button></div>
      </form>}
      {replaceId && <button type="button" className="btn btn-outline" disabled={Boolean(stage)} onClick={() => { setReplaceId(null); setPending(null); }}>Cancel replacement</button>}
      {canUpload && materials !== null && <details className="academy-disclosure"><summary>Add a learning link</summary>
        <form className="stack" onSubmit={addLink}>
          <label className="form-field"><span className="form-label">Link name</span><input className="form-input" name="name" required maxLength={180} /></label>
          <label className="form-field"><span className="form-label">HTTPS address</span><input className="form-input" name="url" type="url" required /></label>
          <div><button className="btn btn-primary" disabled={Boolean(stage)}>Add link</button></div>
        </form>
      </details>}
      {error && <p role="alert" className="text-error">{error}</p>}
      {(stage || message) && <p role="status">{stage || message}</p>}
    </section>
  );
}

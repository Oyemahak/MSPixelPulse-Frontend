import { useEffect, useState } from "react";
import { Download, FileText, Paperclip, UploadCloud } from "lucide-react";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";

export default function LessonMaterials({ path, canUpload }) {
  const [materials, setMaterials] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [file, setFile] = useState(null);
  const [pending, setPending] = useState(null);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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
        receipt = await academy.sendMaterial(path, file);
        setPending(receipt);
      }
      setStage("Adding to lesson…");
      const saved = await academy.finishMaterial(path, receipt);
      setMaterials((items) => [...(items || []).filter((item) => item.id !== saved.id), saved]);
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
          {materials.map((item) => (
            <li key={item.id}>
              <button type="button" className="academy-file-action" disabled={Boolean(stage)} onClick={() => download(item)}
                aria-label={"Download " + item.name}>
                <FileText size={19} aria-hidden="true" />
                <span>{item.name}</span>
                <Download size={17} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="text-muted">No files yet.</p>}
      {canUpload && materials !== null && <form className="academy-upload stack" onSubmit={upload}>
        <label className="form-field">
          <span className="form-label">Choose a file</span>
          <input className="academy-file-picker" type="file" disabled={Boolean(stage)}
            accept=".pdf,.jpg,.jpeg,.png,.webp,.mp4,.mp3,.m4a"
            onChange={(event) => {
              setFile(event.target.files?.[0] ?? null);
              setPending(null);
              setError("");
              setMessage("");
            }} />
        </label>
        <small className="text-muted">PDF, photos, audio or MP4 · 50 MB max</small>
        <div><button className="btn btn-primary" type="submit" disabled={Boolean(stage) || (!file && !pending)}>
          <UploadCloud size={18} aria-hidden="true" /> {pending ? "Finish upload" : "Upload file"}
        </button></div>
      </form>}
      {error && <p role="alert" className="text-error">{error}</p>}
      {(stage || message) && <p role="status">{stage || message}</p>}
    </section>
  );
}

import { lazy, Suspense, useEffect, useState } from "react";
import { BookOpen, ExternalLink, Presentation } from "lucide-react";
import { academy, academyRequest, portalErrorMessage } from "@/lib/api.js";
import "./academy-learning.css";

const PdfViewer = lazy(() => import("./AcademyPdfViewer.jsx"));

function InlineMaterial({ path, file, presentation = false }) {
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let objectUrl;
    const controller = new AbortController();
    academy.materialBlob(path,file,{ preview:true,signal:controller.signal })
      .then((blob) => {
        if (!controller.signal.aborted) {
          objectUrl = URL.createObjectURL(blob);
          setSource(objectUrl);
        }
      }).catch((failure) => {
        if (!controller.signal.aborted) setError(portalErrorMessage(failure,"material preview"));
      });
    return () => { controller.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [path,file,attempt]);

  if (error) return <div className="stack"><p role="alert">{error}</p>
    <div><button className="btn btn-outline" type="button" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Retry preview</button></div></div>;
  if (!source) return <p role="status">Opening material…</p>;
  const type = file.mimeType;
  if (type === "application/pdf") return <Suspense fallback={<p role="status">Opening preview…</p>}>
    <PdfViewer source={source} label={presentation ? "Presentation" : file.name} presentation={presentation} />
  </Suspense>;
  if (type.startsWith("image/")) return <img className="academy-material-image" src={source} alt={file.name} />;
  if (type.startsWith("video/")) return <video className="academy-material-image" src={source} controls aria-label={file.name} />;
  return <audio src={source} controls aria-label={file.name} />;
}

export default function AcademyStudentMaterials({ path }) {
  const [materials, setMaterials] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const [open, setOpen] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ materials }) => { if (active) setMaterials(materials); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure,"lesson materials")); });
    return () => { active = false; };
  }, [path,attempt]);

  if (error) return <div className="stack"><p role="alert">{error}</p>
    <div><button className="btn btn-outline" type="button" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Retry materials</button></div></div>;
  if (!materials) return <p role="status">Loading lesson materials…</p>;
  if (!materials.length) return null;
  const previews = materials.filter((item) => !item.url);
  const links = materials.filter((item) => item.url);
  const presentation = previews.find(({ presentation }) => presentation);
  const selected = previews.find(({ id }) => id === selectedId) || previews.find(({ mimeType }) => mimeType === "application/pdf") || previews[0];
  if (presentation) return <section className="academy-material-preview academy-disclosure stack" aria-label="Presentation">
    <h3 className="academy-icon-heading"><Presentation size={20} aria-hidden="true" /> Presentation</h3>
    <InlineMaterial path={path} key={presentation.id} file={presentation} presentation />
    {links.length > 0 && <ul className="stack">{links.map(({ id,name,url }) => <li key={id}>
      <a href={url} target="_blank" rel="noreferrer">{name} <ExternalLink size={14} aria-hidden="true" /></a>
    </li>)}</ul>}
  </section>;
  return <details className="academy-disclosure academy-material-preview" open={open} onToggle={(event) => {
    if (event.target === event.currentTarget) setOpen(event.currentTarget.open);
  }}>
    <summary className="academy-icon-heading"><BookOpen size={18} aria-hidden="true" /> Lesson materials</summary>
    <div className="stack">
      {previews.length > 1 && <label className="form-field"><span className="form-label">Choose material</span>
        <select className="form-input" value={selected?.id || ""} onChange={(event) => setSelectedId(event.target.value)}>
          {previews.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select></label>}
      {open && selected && <InlineMaterial path={path} key={selected.id} file={selected} />}
      {links.length > 0 && <ul className="stack">{links.map(({ id,name,url }) => <li key={id}>
        <a href={url} target="_blank" rel="noreferrer">{name} <ExternalLink size={14} aria-hidden="true" /></a>
      </li>)}</ul>}
    </div>
  </details>;
}

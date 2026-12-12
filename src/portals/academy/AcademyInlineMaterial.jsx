import { lazy, Suspense, useEffect, useState } from "react";
import { academy, portalErrorMessage } from "@/lib/api.js";
import "./academy-learning.css";

const PdfViewer = lazy(() => import("./AcademyPdfViewer.jsx"));

export default function AcademyInlineMaterial({ path, file, presentation = false, fitToViewport = false, onContinue, viewer }) {
  const id = file.id;
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let objectUrl;
    const controller = new AbortController();
    academy.materialBlob(path, { id }, { preview: true, signal: controller.signal })
      .then((blob) => {
        if (!controller.signal.aborted) {
          objectUrl = URL.createObjectURL(blob);
          setSource(objectUrl);
        }
      }).catch((failure) => {
        if (!controller.signal.aborted) setError(portalErrorMessage(failure,"material preview"));
      });
    return () => { controller.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [path, id, attempt]);

  if (error) return <div className="stack"><p role="alert">{error}</p>
    <div><button className="btn btn-outline" type="button" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Retry preview</button></div></div>;
  if (!source) return <p role="status">Opening material…</p>;
  const type = file.mimeType;
  if (type === "application/pdf") return <Suspense fallback={<p role="status">Opening preview…</p>}>
    <PdfViewer source={source} label={presentation ? "Presentation" : file.name} presentation={presentation}
      fitToViewport={fitToViewport} onContinue={onContinue} {...viewer} />
  </Suspense>;
  if (type.startsWith("image/")) return <img className="academy-material-image" src={source} alt={file.name} />;
  if (type.startsWith("video/")) return <video className="academy-material-image" src={source} controls controlsList="nodownload" aria-label={file.name} />;
  return <audio src={source} controls controlsList="nodownload" aria-label={file.name} />;
}

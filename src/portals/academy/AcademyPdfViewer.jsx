import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = pdfWorker;

export default function AcademyPdfViewer({ source, label }) {
  const [document, setDocument] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const canvas = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    let active = true;
    const task = getDocument({ url: source, isEvalSupported: false, useSystemFonts: true });
    task.promise.then((loaded) => { if (active) setDocument(loaded); })
      .catch(() => { if (active) setError("This PDF could not be opened."); });
    return () => { active = false; task.destroy().catch(() => {}); };
  }, [source]);

  useEffect(() => {
    if (!document) return;
    let active = true;
    let job;
    let resize;
    setText("");
    setError("");
    document.getPage(page).then(async (view) => {
      if (!active) return;
      const base = view.getViewport({ scale: 1 });
      const markup = await view.getTextContent();
      if (!active) return;
      setText(markup.items.map((item) => item.str ? item.str + (item.hasEOL ? "\n" : " ") : "").join(""));

      function draw() {
        if (!active || !canvas.current || !container.current) return;
        if (job) job.cancel();
        const width = Math.max(180, container.current.clientWidth);
        const scale = Math.min(1.8, width / base.width);
        const resolution = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = view.getViewport({ scale: scale * resolution });
        canvas.current.width = Math.floor(viewport.width);
        canvas.current.height = Math.floor(viewport.height);
        canvas.current.style.width = Math.floor(viewport.width / resolution) + "px";
        job = view.render({ canvas: canvas.current, viewport });
        job.promise.catch((failure) => {
          if (active && failure.name !== "RenderingCancelledException") setError("This page could not be shown.");
        });
      }
      resize = new ResizeObserver(draw);
      resize.observe(container.current);
      draw();
    }).catch(() => { if (active) setError("This page could not be shown."); });
    return () => { active = false; resize?.disconnect(); job?.cancel(); };
  }, [document, page]);

  return <div className="academy-pdf stack">
    {error && <p role="alert">{error}</p>}
    {!document && !error && <p role="status">Loading {label}…</p>}
    {document && <div className="academy-pdf-controls" aria-label="PDF pages">
      <button className="btn btn-outline" type="button" aria-label="Previous PDF page" disabled={page <= 1}
        onClick={() => setPage(page - 1)}><ChevronLeft aria-hidden="true" size={18} /></button>
      <span role="status">Page {page} of {document.numPages}</span>
      <button className="btn btn-outline" type="button" aria-label="Next PDF page" disabled={page >= document.numPages}
        onClick={() => setPage(page + 1)}><ChevronRight aria-hidden="true" size={18} /></button>
    </div>}
    <div ref={container} className="academy-pdf-page" hidden={!document || Boolean(error)}>
      <canvas ref={canvas} aria-label={label + ", page " + page} role="img" />
    </div>
    {text.trim() && <details className="academy-disclosure"><summary>Read page as text</summary>
      <p className="whitespace-pre-wrap">{text}</p>
    </details>}
  </div>;
}

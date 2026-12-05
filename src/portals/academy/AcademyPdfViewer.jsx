import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = pdfWorker;

export default function AcademyPdfViewer({ source, label, presentation = false }) {
  const [document, setDocument] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const canvas = useRef(null);
  const container = useRef(null);
  const dialog = useRef(null);
  const expandButton = useRef(null);
  const touch = useRef(null);
  const unit = presentation ? "slide" : "page";

  useEffect(() => {
    let active = true;
    const task = getDocument({ url: source, isEvalSupported: false, useSystemFonts: true });
    task.promise.then((loaded) => { if (active) setDocument(loaded); })
      .catch(() => { if (active) setError("This preview could not be opened."); });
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
          if (active && failure.name !== "RenderingCancelledException") setError(`This ${unit} could not be shown.`);
        });
      }
      resize = new ResizeObserver(draw);
      resize.observe(container.current);
      draw();
    }).catch(() => { if (active) setError(`This ${unit} could not be shown.`); });
    return () => { active = false; resize?.disconnect(); job?.cancel(); };
  }, [document, expanded, page, unit]);

  function move(offset) {
    if (document) setPage((current) => Math.max(1, Math.min(document.numPages, current + offset)));
  }

  const viewer = <div className="academy-pdf stack" onKeyDown={(event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }}>
    {error && <p role="alert">{error}</p>}
    {!document && !error && <p role="status">Loading {label}…</p>}
    {document && <div className="academy-pdf-controls" role="group" aria-label={presentation ? "Slide controls" : "Page controls"}>
      <button className="btn btn-outline" type="button" aria-label={`Previous ${unit}`} disabled={page <= 1}
        onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={18} /></button>
      <span role="status">{presentation ? "Slide" : "Page"} {page} of {document.numPages}</span>
      <button className="btn btn-outline" type="button" aria-label={`Next ${unit}`} disabled={page >= document.numPages}
        onClick={() => move(1)}><ChevronRight aria-hidden="true" size={18} /></button>
      {presentation && !expanded && <button ref={expandButton} className="btn btn-outline" type="button" aria-label="Expand presentation"
        onClick={() => { dialog.current.showModal(); setExpanded(true); }}><Maximize aria-hidden="true" size={17} /></button>}
    </div>}
    <div ref={container} className="academy-pdf-page" hidden={!document || Boolean(error)} onTouchStart={(event) => {
      const finger = event.touches[0];
      touch.current = event.touches.length === 1 ? [finger.clientX, finger.clientY] : null;
    }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={(event) => {
      const start = touch.current;
      touch.current = null;
      if (!start || !presentation) return;
      const finger = event.changedTouches[0];
      const dx = finger.clientX - start[0];
      const dy = finger.clientY - start[1];
      if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    }}>
      <canvas ref={canvas} aria-label={`${label}, ${unit} ${page}`} role="img" />
    </div>
    {text.trim() && <details className="academy-disclosure"><summary>Read {unit} as text</summary>
      <p className="whitespace-pre-wrap">{text}</p>
    </details>}
  </div>;

  return <>
    {!expanded && viewer}
    {presentation && <dialog ref={dialog} className="academy-presentation-dialog" aria-label="Presentation" onClose={() => {
      setExpanded(false);
      requestAnimationFrame(() => expandButton.current?.focus());
    }}>
      <button className="btn btn-outline academy-presentation-close" type="button" aria-label="Close expanded presentation"
        onClick={() => dialog.current.close()}><X aria-hidden="true" size={20} /></button>
      {expanded && viewer}
    </dialog>}
  </>;
}

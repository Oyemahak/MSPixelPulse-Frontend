import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize, Text, X } from "lucide-react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = pdfWorker;

const percent = (value, total) => `${(value / total) * 100}%`;

async function pageLinks(document, view, viewport) {
  const links = (await view.getAnnotations({ intent: "display" })).filter((item) => item.subtype === "Link" && item.dest && item.rect);
  const items = await Promise.all(links.map(async (item) => {
    const destination = typeof item.dest === "string" ? await document.getDestination(item.dest) : item.dest;
    const target = destination?.[0];
    if (target == null) return null;
    const page = (Number.isInteger(target) ? target : await document.getPageIndex(target)) + 1;
    if (page < 1 || page > document.numPages) return null;
    const [left, bottom, right, top] = item.rect;
    const [x1, y1] = viewport.convertToViewportPoint(left, bottom);
    const [x2, y2] = viewport.convertToViewportPoint(right, top);
    return { id: item.id, page, label: item.contentsObj?.str?.trim() || `Go to slide ${page}`,
      position: { left: percent(Math.min(x1, x2), viewport.width), top: percent(Math.min(y1, y2), viewport.height),
        width: percent(Math.abs(x2 - x1), viewport.width), height: percent(Math.abs(y2 - y1), viewport.height) } };
  }));
  return items.filter(Boolean);
}

const upright = () => window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
const sideways = () => upright() || window.matchMedia("(max-height: 520px) and (orientation: landscape)").matches;

// guided: the simple student layout. The slide comes first with Back, the slide count and Next directly beneath it.
export default function AcademyPdfViewer({ source, label, presentation = false, fitToViewport = false, onContinue,
  guided = false, initialPage = 1, onPage, continueLabel = "Try it", hint }) {
  const [document, setDocument] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [textOpen, setTextOpen] = useState(false);
  const [links, setLinks] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const canvas = useRef(null);
  const container = useRef(null);
  const footer = useRef(null);
  const positionLabel = useRef(null);
  const dialog = useRef(null);
  const expandButton = useRef(null);
  const touch = useRef(null);
  const pageListener = useRef(onPage);
  const unit = presentation ? "slide" : "page";
  pageListener.current = onPage;

  useEffect(() => {
    let active = true;
    const task = getDocument({ url: source, isEvalSupported: false, useSystemFonts: true });
    task.promise.then((loaded) => {
      if (!active) return;
      // A guided student who had already reached the last slide starts again from the first one.
      setPage((current) => guided && loaded.numPages > 1 && current >= loaded.numPages ? 1 : Math.max(1, Math.min(loaded.numPages, current)));
      setDocument(loaded);
    })
      .catch(() => { if (active) setError("This preview could not be opened."); });
    return () => { active = false; task.destroy().catch(() => {}); };
  }, [guided, source]);

  const pages = document?.numPages;
  useEffect(() => {
    if (pages && page <= pages) pageListener.current?.(page, pages);
  }, [page, pages]);

  useEffect(() => {
    if (!guided || !pages) return;
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable], dialog:not(.academy-presentation-dialog)")) return;
      event.preventDefault();
      setPage((current) => Math.max(1, Math.min(pages, current + (event.key === "ArrowLeft" ? -1 : 1))));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guided, pages]);

  useEffect(() => {
    if (!document || page > document.numPages) return;
    let active = true;
    let job;
    let resize;
    let draw;
    let previousWidth;
    setLinks([]);
    setError("");
    document.getPage(page).then((view) => {
      if (!active) return;
      const base = view.getViewport({ scale: 1 });
      view.getTextContent().then((markup) => {
        if (active) setText(markup.items.map((item) => item.str ? item.str + (item.hasEOL ? "\n" : " ") : "").join(""));
      }).catch(() => { if (active) setText(""); });
      if (presentation) {
        pageLinks(document, view, base).then((items) => { if (active) setLinks(items); }).catch(() => {});
      }

      const pageArea = container.current;
      draw = () => {
        if (!active || !canvas.current || !pageArea.clientWidth) return;
        let width = pageArea.clientWidth;
        if (fitToViewport && !expanded && !window.matchMedia("(max-width: 640px)").matches) {
          const top = pageArea.getBoundingClientRect().top + window.scrollY;
          const footerHeight = footer.current?.offsetHeight || 0;
          const availableHeight = Math.max(guided ? 300 : 140, window.innerHeight - top - footerHeight - (guided ? 30 : 24));
          width = Math.min(width, availableHeight * base.width / base.height);
        }
        if (guided && expanded && dialog.current) {
          // The bigger view keeps the whole slide on screen, also when a phone shows it sideways.
          const room = dialog.current.clientHeight - (sideways() ? 20 : (footer.current?.offsetHeight || 0) + 84);
          width = Math.min(width, Math.max(150, room) * base.width / base.height);
        }
        width = Math.floor(width);
        if (width === previousWidth) return;
        previousWidth = width;
        if (job) job.cancel();
        const scale = Math.min(1.8, width / base.width);
        const resolution = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = view.getViewport({ scale: scale * resolution });
        const frame = canvas.current.ownerDocument.createElement("canvas");
        frame.width = Math.floor(viewport.width);
        frame.height = Math.floor(viewport.height);
        const drawing = view.render({ canvas: frame, viewport });
        job = drawing;
        drawing.promise.then(() => {
          const target = canvas.current;
          if (!active || !target || job !== drawing) return;
          target.width = frame.width;
          target.height = frame.height;
          target.parentElement.style.width = Math.floor(viewport.width / resolution) + "px";
          target.getContext("2d").drawImage(frame, 0, 0);
          target.dataset.renderedPage = String(page);
        }).catch((failure) => {
          if (active && failure.name !== "RenderingCancelledException") setError(`This ${unit} could not be shown.`);
        });
      };
      resize = new ResizeObserver(draw);
      resize.observe(pageArea);
      if (fitToViewport && (!expanded || guided)) {
        const workspace = pageArea.closest(".academy-workspace");
        if (workspace) resize.observe(workspace);
        window.addEventListener("resize", draw);
      }
      draw();
    }).catch(() => { if (active) setError(`This ${unit} could not be shown.`); });
    return () => {
      active = false;
      resize?.disconnect();
      if (draw) window.removeEventListener("resize", draw);
      job?.cancel();
    };
  }, [document, expanded, fitToViewport, guided, page, presentation, unit]);

  function move(offset) {
    if (document) setPage((current) => Math.max(1, Math.min(document.numPages, current + offset)));
  }

  function finish() {
    if (dialog.current?.open) dialog.current.close();
    onContinue();
  }

  const lastPage = Boolean(document) && page >= document.numPages;
  const guidedControls = document && guided && <div ref={footer} className="academy-pdf-footer academy-guided-controls">
    <div className="academy-pdf-controls" data-guided role="group" aria-label="Slide controls">
      <button className="btn btn-outline academy-guided-back" type="button" disabled={page <= 1} onClick={() => move(-1)}>
        <ChevronLeft aria-hidden="true" size={19} /> Back
      </button>
      <span className="academy-guided-count" role="status" ref={positionLabel} tabIndex={-1}>Slide {page} of {document.numPages}</span>
      {lastPage && onContinue ? <button key="continue" className="btn btn-primary academy-action-success academy-guided-next academy-pulse"
        type="button" onClick={finish}>{continueLabel} <ArrowRight size={19} aria-hidden="true" /></button>
        : <button key="next" className={"btn btn-primary academy-guided-next" + (page === 1 ? " academy-pulse" : "")} type="button"
          disabled={lastPage} onClick={() => move(1)}>Next <ChevronRight aria-hidden="true" size={19} /></button>}
      {!expanded && <button ref={expandButton} className="btn btn-outline academy-guided-expand" type="button" aria-label="Show the slides bigger"
        title="Bigger slides" onClick={() => { dialog.current.showModal(); setExpanded(true); }}><Maximize aria-hidden="true" size={18} /><span>Bigger</span></button>}
    </div>
    <progress className="academy-slide-progress" value={page} max={document.numPages} aria-hidden="true" />
    <p className="academy-guided-hint">{hint}</p>
  </div>;

  const viewer = <div className="academy-pdf stack" data-guided={guided || undefined} onKeyDown={(event) => {
    if (guided || event.altKey || event.ctrlKey || event.metaKey || event.target.tagName === "SELECT" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }}>
    {error && <p role="alert">{error}</p>}
    {!document && !error && <p role="status">Loading {label}…</p>}
    {document && !guided && <div className="academy-pdf-controls" data-learner={fitToViewport || undefined}
      role="group" aria-label={presentation ? "Slide controls" : "Page controls"}>
      <div className="academy-pdf-navigation">
      <button className="btn btn-outline" type="button" aria-label={`Previous ${unit}`} disabled={page <= 1}
        onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={18} /></button>
      <span role="status" ref={positionLabel} tabIndex={-1} aria-label={`${presentation ? "Slide" : "Page"} ${page} of ${document.numPages}`}>
        <span className={fitToViewport ? "academy-slide-counter-prefix" : undefined}>{presentation ? "Slide " : "Page "}</span>{page} of {document.numPages}
      </span>
      <button className={"btn " + (fitToViewport && page < document.numPages ? "btn-primary academy-slide-next" : "btn-outline")}
        type="button" aria-label={`Next ${unit}`} disabled={page >= document.numPages} onClick={() => move(1)}>
        {fitToViewport && page < document.numPages && <span>Next</span>}
        <ChevronRight aria-hidden="true" size={18} />
      </button>
      </div>
      <div className="academy-pdf-tools">
      {text.trim() && <button className="btn btn-outline" type="button" aria-label={`Read ${unit} as text`} title={`Read ${unit} as text`}
        aria-pressed={textOpen} onClick={() => setTextOpen(!textOpen)}><Text size={17} aria-hidden="true" /></button>}
      {presentation && !expanded && <button ref={expandButton} className="btn btn-outline" type="button" aria-label="Expand presentation"
        onClick={() => { dialog.current.showModal(); setExpanded(true); }}><Maximize aria-hidden="true" size={17} /></button>}
      </div>
    </div>}
    <div ref={container} className="academy-pdf-page" data-fit={fitToViewport && !expanded || undefined}
      hidden={!document || Boolean(error) || (textOpen && Boolean(text.trim()))} onTouchStart={(event) => {
      const finger = event.touches[0];
      touch.current = event.touches.length === 1 ? [finger.clientX, finger.clientY] : null;
    }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={(event) => {
      const start = touch.current;
      touch.current = null;
      if (!start || !presentation) return;
      const finger = event.changedTouches[0];
      // In the sideways view on an upright phone the slide is turned, so a swipe along the slide runs down the screen.
      const turned = guided && expanded && upright();
      const dx = turned ? finger.clientY - start[1] : finger.clientX - start[0];
      const dy = turned ? finger.clientX - start[0] : finger.clientY - start[1];
      if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    }}>
      <div className="academy-pdf-sheet">
        <canvas ref={canvas} aria-label={`${label}, ${unit} ${page}`} role="img" />
        {links.map(({ id, page: target, label: title, position }) => <button key={id} type="button" style={position}
          className="academy-slide-link" aria-label={title} title={title} onClick={() => {
            positionLabel.current?.focus({ preventScroll: true });
            setPage(target);
          }} />)}
      </div>
    </div>
    {textOpen && text.trim() && <p className="academy-slide-text whitespace-pre-wrap">{text}</p>}
    {guided && text.trim() && <p className="sr-only">{text}</p>}
    {guidedControls}
    {document && !guided && (presentation || (onContinue && page === document.numPages)) && <div ref={footer} className="academy-pdf-footer">
      {presentation && <progress className="academy-slide-progress" value={page} max={document.numPages} aria-hidden="true" />}
      {onContinue && page === document.numPages && <div className="academy-guide-actions">
        <button className="btn btn-primary academy-action-success" type="button" onClick={finish}>{continueLabel} <ArrowRight size={17} aria-hidden="true" /></button>
      </div>}
    </div>}
  </div>;

  return <>
    {!expanded && viewer}
    {presentation && <dialog ref={dialog} className="academy-presentation-dialog" aria-label="Presentation" onClose={() => {
      setExpanded(false);
      requestAnimationFrame(() => expandButton.current?.focus());
    }}>
      <button className="btn btn-outline academy-presentation-close" type="button" aria-label="Close expanded presentation"
        onClick={() => dialog.current.close()}><X aria-hidden="true" size={20} /></button>
      {expanded && guided && <p className="academy-guided-turn" aria-hidden="true">Turn your phone sideways</p>}
      {expanded && viewer}
    </dialog>}
  </>;
}

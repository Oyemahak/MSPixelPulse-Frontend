import { useId, useRef, useState } from "react";
import { GripVertical, Maximize2, PanelLeft, RotateCcw } from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";
import "./academy-workspace.css";

const minimumWidth = 224;
const maximumWidth = 390;
const defaultLayout = { width: 286, collapsed: false };
const clampWidth = (width) => Math.min(maximumWidth, Math.max(minimumWidth, Math.round(width)));

function readLayout(key) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(key));
    if (Number.isFinite(saved?.width)) {
      return { width: clampWidth(saved.width), collapsed: saved.collapsed === true };
    }
  } catch {
    // The workspace also works when browser storage is unavailable.
  }
  return defaultLayout;
}

export default function CourseWorkspace({ title, navigation, children, student }) {
  const { user } = useAuth();
  const preferenceKey = "academy:course-layout:" + user._id;
  const [layout, setLayout] = useState(() => readLayout(preferenceKey));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dragWidth, setDragWidth] = useState(null);
  const drag = useRef(null);
  const main = useRef(null);
  const navigationId = useId();
  const width = dragWidth ?? layout.width;

  function remember(next) {
    setLayout(next);
    try { window.localStorage.setItem(preferenceKey, JSON.stringify(next)); }
    catch { /* Keep the preference for this visit. */ }
  }

  function startResize(event) {
    if (event.button !== 0 || drag.current) return;
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, x: event.clientX, width };
    setDragWidth(width);
  }

  function moveResize(event) {
    if (drag.current?.pointer !== event.pointerId) return;
    setDragWidth(clampWidth(drag.current.width + event.clientX - drag.current.x));
  }

  function finishResize(event, commit) {
    if (drag.current?.pointer !== event.pointerId) return;
    if (commit) remember({ ...layout, width: clampWidth(drag.current.width + event.clientX - drag.current.x) });
    drag.current = null;
    setDragWidth(null);
  }

  function resizeWithKey(event) {
    const steps = { ArrowLeft: width - 16, ArrowRight: width + 16, Home: minimumWidth, End: maximumWidth };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    remember({ ...layout, width: clampWidth(steps[event.key]) });
  }

  function focusMain(headingWillFocus = false) {
    setMobileOpen(false);
    if (headingWillFocus) return;
    main.current?.focus({ preventScroll: true });
    main.current?.scrollIntoView({ block: "nearest" });
  }

  return <section className="academy-workspace-container" data-learner={student || undefined} aria-label={title + " outline"}>
    <div className="academy-workspace" data-focus={layout.collapsed} data-mobile-open={mobileOpen}
      data-resizing={dragWidth !== null} style={{ "--academy-outline-width": width + "px" }}>
      <div className="academy-workspace-tools">
        <button type="button" className="btn btn-outline academy-workspace-desktop"
          aria-expanded={!layout.collapsed} aria-controls={navigationId}
          onClick={() => remember({ ...layout, collapsed: !layout.collapsed })}>
          {layout.collapsed ? <PanelLeft size={17} aria-hidden="true" /> : <Maximize2 size={17} aria-hidden="true" />}
          {layout.collapsed ? "Show outline" : "Focus view"}
        </button>
        <button type="button" className="btn btn-outline academy-workspace-mobile"
          aria-expanded={mobileOpen} aria-controls={navigationId} onClick={() => setMobileOpen(!mobileOpen)}>
          <PanelLeft size={17} aria-hidden="true" /> {mobileOpen ? "Hide outline" : student ? "Outline" : "Course outline"}
        </button>
        <button type="button" className="academy-workspace-icon academy-workspace-desktop" aria-label="Reset course layout"
          title="Reset course layout" disabled={layout.width === defaultLayout.width && !layout.collapsed}
          onClick={() => remember(defaultLayout)}><RotateCcw size={17} aria-hidden="true" /></button>
      </div>
      <nav id={navigationId} className="academy-workspace-nav card stack" aria-label="Course outline">
        {navigation(focusMain)}
      </nav>
      <div className="academy-workspace-divider" role="separator" tabIndex={0} aria-orientation="vertical"
        aria-label="Resize course outline" aria-controls={navigationId} aria-valuemin={minimumWidth}
        aria-valuemax={maximumWidth} aria-valuenow={width} aria-valuetext={width + " pixels"}
        title="Drag or use arrow keys to resize" onKeyDown={resizeWithKey}
        onPointerDown={startResize} onPointerMove={moveResize} onPointerUp={(event) => finishResize(event, true)}
        onPointerCancel={(event) => finishResize(event, false)} onLostPointerCapture={(event) => finishResize(event, false)}>
        <GripVertical size={17} aria-hidden="true" />
      </div>
      <section className="academy-workspace-main" aria-label="Course content" tabIndex={-1} ref={main}>{children}</section>
    </div>
  </section>;
}

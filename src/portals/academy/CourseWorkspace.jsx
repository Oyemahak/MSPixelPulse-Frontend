import { useId, useRef } from "react";
import { List, X } from "lucide-react";
import "./academy-workspace.css";

// bare: the guided student view. It has no course header of its own; the lesson opens the outline when it needs to.
export default function CourseWorkspace({ title, navigation, children, student, renderHeader, bare = false }) {
  const outline = useRef(null);
  const main = useRef(null);
  const navigationId = useId();
  const headingId = useId();

  function focusMain(headingWillFocus = false) {
    outline.current?.close();
    if (headingWillFocus) return;
    main.current?.focus({ preventScroll: true });
    main.current?.scrollIntoView({ block: student ? "start" : "nearest" });
  }

  const outlineTrigger = <button type="button" className="btn btn-outline academy-outline-trigger" aria-haspopup="dialog"
    aria-controls={navigationId} onClick={() => outline.current.showModal()}>
    <List size={18} aria-hidden="true" /> Course outline
  </button>;

  return <section className="academy-workspace-container" data-learner={student || undefined} aria-label={title + " lessons"}>
    <div className="academy-workspace">
      {student ? !bare && <header className="academy-learning-header">
        {outlineTrigger}
        <h2 className="academy-title" title={title}>{title}</h2>
      </header> : renderHeader(outlineTrigger)}
      <dialog ref={outline} id={navigationId} className="academy-outline-dialog" aria-labelledby={headingId}
        onClick={student ? undefined : (event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
        }}>
        <header className="academy-outline-header">
          <h3 id={headingId}>Course outline</h3>
          <button type="button" className="btn btn-outline academy-outline-close" aria-label="Close course outline"
            onClick={() => outline.current.close()}><X size={18} aria-hidden="true" /></button>
        </header>
        <p className="academy-outline-course-name">{title}</p>
        <nav className="academy-workspace-nav" aria-label="Modules and lessons">{navigation(focusMain)}</nav>
      </dialog>
      <section className="academy-workspace-main" aria-label="Course content" tabIndex={-1} ref={main}>
        {typeof children === "function" ? children(() => outline.current.showModal()) : children}
      </section>
    </div>
  </section>;
}

import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, ClipboardCheck, Hand, Lock, MessageSquare, Presentation } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyStudentMaterials from "./AcademyStudentMaterials.jsx";
import AcademyLessonBlocks from "./AcademyLessonBlocks.jsx";
import { AcademyFormatted } from "./AcademyRichText.jsx";
import AcademyDayOne from "./AcademyDayOne.jsx";

const quizState = { submitted: "Submitted", needs_revision: "Try again", graded: "Completed", completed: "Completed" };

function useAcademyLessonMaterials(path) {
  const [materials, setMaterials] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    academyRequest(path).then(({ materials }) => { if (active) setMaterials(materials); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "lesson materials")); });
    return () => { active = false; };
  }, [path, attempt]);

  function retry() {
    setError("");
    setAttempt((current) => current + 1);
  }

  return { materials, error, retry };
}

export default function AcademyLessonGuide({ course, lesson, path, next, onNext, onComplete, saving }) {
  const titleId = useId();
  const focusRequested = useRef(false);
  const [active, setActive] = useState(null);
  const resources = useAcademyLessonMaterials(path + "/materials");
  const presentation = resources.materials?.some((item) => item.presentation);
  const materialList = course.slug === "digital-life-mastery" && presentation
    ? resources.materials.filter((item) => item.presentation || item.url)
    : resources.materials;
  const quizzes = (lesson.homework || []).filter((work) => work.hasQuiz !== false);
  const hasMaterials = !materialList || materialList.length > 0;
  const materialLabel = presentation || !materialList ? "View slides" : "Open materials";
  const steps = [
    ...(hasMaterials ? [{ id: "materials", label: materialLabel, icon: Presentation }] : []),
    { id: "practice", label: "Try it", icon: Hand },
    ...(quizzes.length ? [{ id: "quiz", label: "Take quiz", icon: ClipboardCheck }] : []),
  ];
  const selected = steps.find((item) => item.id === active) || steps[0];
  const following = steps[steps.indexOf(selected) + 1];
  const canComplete = !following && !lesson.completedAt && lesson.canComplete !== false;
  const certificate = "/student/certificates?" + new URLSearchParams({ course: course.id });

  function goTo(step) {
    if (!step || step.id === selected.id) return;
    focusRequested.current = true;
    setActive(step.id);
  }

  function focusHeading(element) {
    if (!element || !focusRequested.current) return;
    focusRequested.current = false;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: "start" });
  }

  if (course.slug === "digital-life-mastery" && /^Day 1\s*[—–:-]/i.test(lesson.title)) {
    return <AcademyDayOne course={course} lesson={lesson} resources={resources} path={path + "/materials"}
      next={next} onNext={onNext} onComplete={onComplete} saving={saving} />;
  }

  return <div className="academy-guided-lesson">
    <nav aria-label="Lesson steps" className="academy-lesson-steps">
      {steps.map(({ id, label, icon }) => {
        const Icon = icon;
        return <button key={id} type="button" data-step={id}
        aria-current={selected.id === id ? "step" : undefined} onClick={() => goTo({ id })}>
        <Icon size={18} aria-hidden="true" /><span>{label}</span>
        </button>;
      })}
    </nav>
    <section className="academy-guide-panel" data-step={selected.id} aria-labelledby={titleId}>
      <h4 id={titleId} className="academy-guide-heading" tabIndex={-1} key={selected.id} ref={focusHeading}>
        {selected.label}
      </h4>
      {selected.id === "materials" && <AcademyStudentMaterials path={path + "/materials"} {...resources}
        materials={materialList} onContinue={() => goTo(following)} />}
      {selected.id === "practice" && <>
        <AcademyLessonBlocks path={path + "/blocks"} canEdit={false} />
        {(lesson.instructionsHtml || lesson.instructions) && <details className="academy-disclosure academy-lesson-notes" open={!hasMaterials || undefined}>
          <summary>Lesson notes</summary>
          <AcademyFormatted html={lesson.instructionsHtml} text={lesson.instructions} />
        </details>}
      </>}
      {selected.id === "quiz" && <ul className="academy-guide-quiz-list">{quizzes.map((quiz) => {
        const label = quiz.status === "graded" || quiz.status === "completed" ? "Review quiz" : quiz.status ? "Open quiz" : "Start quiz";
        const url = "/student/homework?" + new URLSearchParams({ course: course.id, assignment: quiz.id });
        return <li key={quiz.id} className="academy-guide-quiz">
          <span><ClipboardCheck size={19} aria-hidden="true" />{quizzes.length > 1 ? quiz.title : quiz.summary || "Lesson quiz"}</span>
          <Link className={"btn " + (label === "Review quiz" ? "btn-outline academy-tone-review" : "btn-primary")} to={url}
            aria-label={quizzes.length > 1 ? label + ": " + quiz.title : undefined}>{label} <ArrowRight size={16} aria-hidden="true" /></Link>
          {quizzes.length > 1 && quiz.status && <small>{quizState[quiz.status]}</small>}
        </li>;
      })}</ul>}
      <div className="academy-guide-actions">
        {following && selected.id !== "materials" && <button className="btn btn-primary" type="button" onClick={() => goTo(following)}>
          Go to quiz <ArrowRight size={17} aria-hidden="true" />
        </button>}
        {canComplete &&
          <button className="btn btn-primary academy-action-success" type="button" disabled={saving} onClick={onComplete}>
            <CheckCircle2 size={17} aria-hidden="true" />{saving ? "Saving…" : "Mark complete"}
          </button>}
        {!following && next && !next.locked && <button className={"btn " + (canComplete ? "btn-outline" : "btn-primary")} type="button" onClick={onNext}>
          Next lesson <ArrowRight size={17} aria-hidden="true" />
        </button>}
        {!following && next?.locked && <small className="academy-guide-locked"><Lock size={15} aria-hidden="true" />
          {quizzes.length ? "Submit the quiz to unlock the next lesson." : "Finish this lesson to unlock the next one."}
        </small>}
        {!following && !next && lesson.completedAt && course.certificateEnabled && <Link className="btn btn-outline academy-tone-review" to={certificate}>
          <Award size={17} aria-hidden="true" /> View certificate
        </Link>}
        {following && selected.id === "materials" && !presentation && materialList && <button className="btn btn-primary" type="button" onClick={() => goTo(following)}>
          Try it <ArrowRight size={17} aria-hidden="true" />
        </button>}
      </div>
    </section>
    <div><Link className="btn btn-outline" to={"/student/ask?" + new URLSearchParams({ course: course.id, lesson: lesson.id })}>
      <MessageSquare size={17} aria-hidden="true" /> I have a question
    </Link></div>
  </div>;
}

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, BookOpen, ClipboardList, GraduationCap, Plus, Settings2, Sparkles, UserRoundPlus, Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";
import { academy, portalErrorMessage } from "@/lib/api.js";
import CourseAdministration from "./CourseAdministration.jsx";
import CourseOutline from "./CourseOutline.jsx";
import AcademyCourseArtwork from "./AcademyCourseArtwork.jsx";
import CourseAssignments from "./CourseAssignments.jsx";
import Meta from "@/components/Meta.jsx";
import "./academy.css";

function NewCourse({ onCreated }) {
  const [title, setTitle] = useState("");
  const [customSlug, setCustomSlug] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const slug = customSlug ?? title.toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const { course } = await academy.createCourse({ title: title.trim(), slug });
      onCreated(course);
      setTitle("");
      setCustomSlug(null);
    } catch (failure) {
      setError(portalErrorMessage(failure, "course"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card card-pad-lg stack" onSubmit={save} aria-labelledby="new-course-heading">
      <h2 id="new-course-heading" className="text-xl font-semibold">New course</h2>
      <div className="form-grid-2">
        <label className="form-field">
          <span className="form-label">Course title</span>
          <input className="form-input" required maxLength={160} value={title}
            onChange={(event) => setTitle(event.target.value)} />
        </label>
        <details className="academy-disclosure">
          <summary>Course link</summary>
          <label className="form-field">
            <span className="form-label">URL name</span>
            <input className="form-input" maxLength={160}
              pattern="[a-z0-9]+(-[a-z0-9]+)*" aria-describedby="course-url-help"
              value={slug} onChange={(event) => setCustomSlug(event.target.value || null)} />
            <small id="course-url-help">Use lowercase letters, numbers and hyphens.</small>
          </label>
        </details>
      </div>
      {error && <p role="alert" className="text-error">{error}</p>}
      <div><button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? "Saving…" : "Create course"}
      </button></div>
    </form>
  );
}

function Courses({ role, studentMode }) {
  const student = role === "student";
  const workspace = role === "admin" ? "/admin/training" : "/" + role;
  const operations = workspace + "/operations";
  const studio = workspace + "/studio";
  const [query, setQuery] = useSearchParams();
  const openCourseId = query.get("course");
  const section = studentMode === "homework" ? "assignments" : query.get("view") || "lessons";
  const [showNew, setShowNew] = useState(false);
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [confirmation, setConfirmation] = useState("");

  useEffect(() => {
    let active = true;
    setCourses(null);
    setError("");
    academy.courses().then((data) => {
      if (active) setCourses(data.courses);
    }).catch((failure) => {
      if (active) setError(portalErrorMessage(failure, "course list"));
    });
    return () => { active = false; };
  }, [attempt]);

  function addCourse(course) {
    setCourses((current) => [course, ...current.filter((item) => item.id !== course.id)]);
    setConfirmation(`Draft course created: ${course.title}.`);
    setShowNew(false);
    setQuery({ course: course.id });
  }

  const current = courses?.find((course) => course.id === openCourseId) ||
    (student && studentMode && !openCourseId && courses?.length === 1 ? courses[0] : null);

  if (current) {
    const sections = [
      { id: "lessons", label: "Lessons", icon: BookOpen },
      { id: "assignments", label: "Quizzes", icon: ClipboardList },
      ...(!student ? [{ id: "settings", label: "Manage", icon: Settings2 }] : []),
    ];
    const active = sections.find((item) => item.id === section) || sections[0];
    return (
      <div className="page-shell academy-page stack">
        <Meta title={current.title + " | MSPixelPulse Academy"} robots="noindex, nofollow, noarchive" />
        {!student && <div><button type="button" className="btn btn-outline" onClick={() => setQuery({})}>
          <ArrowLeft size={17} aria-hidden="true" /> Courses
        </button></div>}
        <header className={"academy-course-header" + (current.slug === "digital-life-mastery" ? " academy-course-hero" : "")}>
          <span className="academy-small-icon"><BookOpen size={25} aria-hidden="true" /></span>
          <div><h2 className="academy-title">{current.title}</h2>
            {!student && <span className="academy-status">{current.status}</span>}</div>
          {current.slug === "digital-life-mastery" && <AcademyCourseArtwork />}
        </header>
        {!student && <div><Link className="btn btn-outline" to={studio + "?course=" + current.id}>
          <Sparkles size={17} aria-hidden="true" /> Draft materials with AI
        </Link></div>}
        {!student && <nav className="academy-switcher" aria-label="Course sections">
          {sections.map(({ id, label, icon }) => {
            const Icon = icon;
            return <button type="button" key={id} aria-current={id === active.id ? "page" : undefined}
              onClick={() => setQuery({ course: current.id, ...(id === "lessons" ? {} : { view: id }) })}>
              <Icon size={18} aria-hidden="true" /> {label}
            </button>;
          })}
        </nav>}
        {active.id === "lessons" && <CourseOutline key={current.id + (query.get("after") || "")}
          course={current} role={role} after={query.get("after")} />}
        {active.id === "assignments" && <CourseAssignments key={current.id + (query.get("assignment") || "")}
          courseId={current.id} role={role} initialAssignment={query.get("assignment")} />}
        {active.id === "settings" && (
          <CourseAdministration key={current.id} course={current} role={role}
            onChange={(updated) => setCourses((items) => items.map((item) => item.id === updated.id ? updated : item))} onDuplicate={addCourse} />
        )}
      </div>
    );
  }

  return (
    <div className="page-shell academy-page stack">
      <Meta title="My courses | MSPixelPulse Academy" robots="noindex, nofollow, noarchive" />
      {!student && <header className="academy-banner">
        <div className="academy-banner-content">
          <div className="academy-brand"><span className="academy-brand-mark">
            <img src="/logo.svg" alt="" width="30" height="30" />
          </span> MSPixelPulse Academy</div>
          <h2>Academy workspace</h2>
          <div className="academy-banner-actions">
            <button type="button" className="academy-banner-primary" aria-expanded={showNew}
              onClick={() => setShowNew(!showNew)} disabled={!courses}>
              <Plus size={19} aria-hidden="true" /> Create manually
            </button>
            <Link className="academy-banner-secondary" to={studio}><Sparkles size={18} aria-hidden="true" /> Create with AI</Link>
            <Link className="academy-banner-secondary" to={operations}><Settings2 size={18} aria-hidden="true" /> {role === "admin" ? "Manage Academy" : "Teaching desk"}</Link>
            {role === "admin" && <>
              <Link className="academy-banner-secondary" to="/admin/training/students/new">
                <UserRoundPlus size={18} aria-hidden="true" /> Add student
              </Link>
              <Link className="academy-banner-secondary" to="/admin/users">
                <Users size={18} aria-hidden="true" /> Manage users
              </Link>
            </>}
          </div>
        </div>
        <div className="academy-banner-art" aria-hidden="true">
          <span className="academy-orbit academy-orbit-large" />
          <span className="academy-orbit academy-orbit-small" />
          <span className="academy-banner-tile"><GraduationCap size={60} strokeWidth={1.35} /></span>
          <span className="academy-banner-mini"><BookOpen size={22} /></span>
        </div>
      </header>}
      {showNew && courses && <NewCourse onCreated={addCourse} />}
      <section className="academy-library stack" aria-labelledby="academy-courses-heading">
        <h2 id="academy-courses-heading" className="text-xl font-semibold">
          {student ? (studentMode ? "Choose a course" : "Your courses") : "Course library"}
        </h2>
        {error ? (
          <div>
            <p role="alert" className="text-error">{error}</p>
            <button type="button" className="btn btn-outline" onClick={() => setAttempt(attempt + 1)}>
              Try again
            </button>
          </div>
        ) : courses === null ? (
          <p role="status">Loading courses…</p>
        ) : courses.length ? (
          <ul className="academy-course-grid">
            {courses.map((course, index) => {
              const className = `academy-course-card academy-course-tone-${index % 3}`;
              const openLabel = studentMode === "homework" ? "View homework" : student ? "Continue learning" : "Open workspace";
              const contents = <>
                  <span className="academy-cover">{course.coverUrl ? <img src={course.coverUrl} alt="" loading="lazy" referrerPolicy="no-referrer" /> :
                    course.slug === "digital-life-mastery" ? <AcademyCourseArtwork /> : <BookOpen size={37} strokeWidth={1.5} aria-hidden="true" />}</span>
                  <span className="academy-card-content">
                    <span className="academy-card-title">{course.title}</span>
                    {!student && <span className="academy-status">{course.status}</span>}
                    <span className="academy-card-link">{openLabel} <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </span>
              </>;
              return <li key={course.id}>{student
                ? <Link className={className}
                  to={`/student/${studentMode === "homework" ? "homework" : "learning"}?course=${course.id}`}>{contents}</Link>
                : <button type="button" className={className}
                  onClick={() => { setConfirmation(""); setQuery({ course: course.id }); }}>{contents}</button>}</li>;
            })}
          </ul>
        ) : <p>{student ? "Your courses will appear here when your tutor enrolls you." : "Your course library is empty."}</p>}
      </section>
      <span role="status">{confirmation}</span>
    </div>
  );
}

export default function AcademyCourses({ studentMode }) {
  const { user, role } = useAuth();
  return <Courses key={user._id} role={role} studentMode={studentMode} />;
}

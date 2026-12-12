import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ClipboardList, GraduationCap, Pencil, Search, Settings2, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";
import { academy, portalErrorMessage } from "@/lib/api.js";
import CourseAdministration from "./CourseAdministration.jsx";
import CourseOutline from "./CourseOutline.jsx";
import CourseAssignments from "./CourseAssignments.jsx";
import Meta from "@/components/Meta.jsx";
import "./academy.css";

function Courses({ role, studentMode }) {
  const student = role === "student";
  const workspace = role === "admin" ? "/admin/training" : "/" + role;
  const operations = workspace + "/operations";
  const studio = workspace + "/studio";
  const [query, setQuery] = useSearchParams();
  const openCourseId = query.get("course");
  const section = studentMode === "homework" ? "assignments" : query.get("view") || "lessons";
  const [search, setSearch] = useState("");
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
    const learnerWorkspace = student && active.id === "lessons";
    const staffHeader = (outline) => <div className="academy-staff-course-heading">
      <header className="academy-staff-course-header">
        <button type="button" className="btn btn-outline academy-course-back" onClick={() => setQuery({})}>
          <ArrowLeft size={17} aria-hidden="true" /> Courses
        </button>
        <div className="academy-staff-course-name">
          <h2 className="academy-title">{current.title}</h2>
          <span className="academy-course-status" data-status={current.status}>{current.status}</span>
        </div>
        {outline}
      </header>
      <nav className="academy-switcher" aria-label="Course sections">
        {sections.map(({ id, label, icon }) => {
          const Icon = icon;
          return <button type="button" key={id} aria-current={id === active.id ? "page" : undefined}
            onClick={() => setQuery({ course: current.id, ...(id === "lessons" ? {} : { view: id }) })}>
            <Icon size={18} aria-hidden="true" /> {label}
          </button>;
        })}
        <Link className="academy-studio-link" to={studio + "?course=" + current.id}>
          <Sparkles size={17} aria-hidden="true" /> AI Studio
        </Link>
      </nav>
    </div>;
    return (
      <div className={"page-shell academy-page stack" + (learnerWorkspace ? " academy-learning-page" : student ? "" : " academy-staff-course")}>
        <Meta title={current.title + " | MSPixelPulse Academy"} robots="noindex, nofollow, noarchive" />
        {student && !learnerWorkspace && <header className="academy-course-header academy-course-compact">
          <h2 className="academy-title">{current.title}</h2>
        </header>}
        {!student && active.id !== "lessons" && staffHeader()}
        {active.id === "lessons" && <CourseOutline key={[current.id, query.get("after"), query.get("lesson")].join(":")}
          course={current} role={role} after={query.get("after")} initialLesson={query.get("lesson")}
          renderHeader={student ? undefined : staffHeader} />}
        {active.id === "assignments" && (student && current.learningMode === "guided"
          ? <section className="card card-pad-lg stack" aria-label="My Homework">
            <h3 className="text-lg font-semibold">My Homework</h3>
            <p>There is no separate homework in this course. A quick, friendly quiz is part of each lesson.</p>
            <div><Link className="btn btn-primary" to={"/student/learning?course=" + current.id}>
              Continue learning <ArrowRight size={17} aria-hidden="true" /></Link></div>
          </section>
          : <CourseAssignments key={current.id + (query.get("assignment") || "")}
            courseId={current.id} role={role} initialAssignment={query.get("assignment")} />)}
        {active.id === "settings" && (
          <CourseAdministration key={current.id} course={current} role={role}
            onChange={(updated) => setCourses((items) => items.map((item) => item.id === updated.id ? updated : item))} onDuplicate={addCourse} />
        )}
      </div>
    );
  }

  const term = search.trim().toLocaleLowerCase();
  const visible = courses?.filter(({ title, description }) => [title, description].some(
    (text) => typeof text === "string" && text.toLocaleLowerCase().includes(term)));
  return (
    <div className="page-shell academy-page academy-catalog stack">
      <Meta title={(student ? "My courses" : "Course library") + " | MSPixelPulse Academy"} robots="noindex, nofollow, noarchive" />
      <header className="academy-library-heading">
        <span className="academy-library-mark" aria-hidden="true"><GraduationCap size={26} strokeWidth={1.65} /></span>
        <div>
          <p>MSPixelPulse Academy</p>
          <h2 id="academy-courses-heading">{student ? (studentMode ? "Choose a course" : "My courses") : "Course library"}</h2>
        </div>
        {!student && <Link className="academy-library-admin" to={operations}><Settings2 size={17} aria-hidden="true" />
          {role === "admin" ? "Manage Academy" : "Teaching desk"}</Link>}
      </header>
      <section className="academy-library stack" aria-labelledby="academy-courses-heading">
        <div className="academy-library-tools">
          <label className="academy-library-search">
            <Search size={19} aria-hidden="true" />
            <input type="search" aria-label="Search courses" placeholder="Search courses…" value={search}
              onChange={(event) => setSearch(event.target.value)} />
          </label>
          {visible && <span role="status">{visible.length} {visible.length === 1 ? "course" : "courses"}</span>}
          {!student && <Link className="academy-library-studio" to={studio}><Sparkles size={17} aria-hidden="true" /> AI Studio</Link>}
        </div>
        {error ? (
          <div>
            <p role="alert" className="text-error">{error}</p>
            <button type="button" className="btn btn-outline" onClick={() => setAttempt(attempt + 1)}>Try again</button>
          </div>
        ) : courses === null ? <p role="status">Loading courses…</p> : visible.length ? (
          <ul className="academy-course-grid">
            {visible.map((course) => {
              const openLabel = studentMode === "homework" ? "View homework" : student ? "Continue learning" : "Edit course";
              const cover = course.coverUrl || (course.slug === "digital-life-mastery" ? "/academy/digital-life-mastery.webp" : null);
              const content = <>
                <span className="academy-cover">
                  {cover ? <img src={cover} alt="" loading="lazy" referrerPolicy="no-referrer" /> : <BookOpen size={36} strokeWidth={1.35} aria-hidden="true" />}
                </span>
                <span className="academy-card-content">
                  <span className="academy-card-title">{course.title}</span>
                  {!student && <span className="academy-status academy-card-status" data-status={course.status}>{course.status}</span>}
                  <span className="academy-card-link">
                    {student ? <ArrowRight size={17} aria-hidden="true" /> : <Pencil size={16} aria-hidden="true" />}{openLabel}
                  </span>
                </span>
              </>;
              return <li key={course.id}>{student
                ? <Link className="academy-course-card" to={`/student/${studentMode === "homework" ? "homework" : "learning"}?course=${course.id}`}>{content}</Link>
                : <button type="button" className="academy-course-card" onClick={() => {
                  setConfirmation(""); setQuery({ course: course.id });
                }}>{content}</button>}</li>;
            })}
          </ul>
        ) : <p className="academy-library-empty">{term ? "No courses match this search. Try a shorter phrase." :
          student ? "Your courses will appear here when your tutor enrolls you." : "Your course library is empty."}</p>}
      </section>
      <span role="status">{confirmation}</span>
    </div>
  );
}

export default function AcademyCourses({ studentMode }) {
  const { user, role } = useAuth();
  return <Courses key={user._id} role={role} studentMode={studentMode} />;
}

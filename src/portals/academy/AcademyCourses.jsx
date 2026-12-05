import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext.jsx";
import { academy, portalErrorMessage } from "@/lib/api.js";
import CourseAdministration from "./CourseAdministration.jsx";
import CourseOutline from "./CourseOutline.jsx";
import CourseAssignments from "./CourseAssignments.jsx";
import Meta from "@/components/Meta.jsx";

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
      <h2 id="new-course-heading" className="text-xl font-semibold">Create a draft course</h2>
      <div className="form-grid-2">
        <label className="form-field">
          <span className="form-label">Course title</span>
          <input className="form-input" required maxLength={160} value={title}
            onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label className="form-field">
          <span className="form-label">Course URL name</span>
          <input className="form-input" required maxLength={160}
            pattern="[a-z0-9]+(-[a-z0-9]+)*" aria-describedby="course-url-help"
            value={slug} onChange={(event) => setCustomSlug(event.target.value)} />
          <small id="course-url-help">Use lowercase letters, numbers and hyphens.</small>
        </label>
      </div>
      {error && <p role="alert" className="text-error">{error}</p>}
      <div><button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? "Saving course…" : "Create draft course"}
      </button></div>
    </form>
  );
}

function Courses({ role }) {
  const student = role === "student";
  const [openCourseId, setOpenCourseId] = useState(null);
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
  }

  const current = courses?.find((course) => course.id === openCourseId);

  if (current) {
    return (
      <div className="page-shell stack">
        <Meta title={current.title + " | MSPixelPulse Academy"} robots="noindex, nofollow, noarchive" />
        <div><button type="button" className="btn btn-outline" onClick={() => setOpenCourseId(null)}>Back to courses</button></div>
        <h2 className="page-title break-words">{current.title}</h2>
        <CourseOutline key={current.id} course={current} role={role} />
        <CourseAssignments key={"work-" + current.id} courseId={current.id} role={role} />
        {!student && (
          <CourseAdministration key={current.id} course={current} role={role}
            onChange={(updated) => setCourses((items) => items.map((item) => item.id === updated.id ? updated : item))} />
        )}
      </div>
    );
  }

  return (
    <div className="page-shell stack">
      <Meta title="My courses | MSPixelPulse Academy" robots="noindex, nofollow, noarchive" />
      <section className="card card-pad-lg stack" aria-labelledby="academy-courses-heading">
        <h2 id="academy-courses-heading" className="text-xl font-semibold">
          {student ? "Your enrolled courses" : "Course library"}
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
          <ul className="divide-y divide-current/15">
            {courses.map((course) => (
              <li key={course.id} className="py-4 break-words">
                <h3><button type="button" className="btn btn-outline whitespace-normal text-left"
                  onClick={() => setOpenCourseId(course.id)}>{course.title}</button></h3>
                {!student && <p className="capitalize">{course.status}</p>}
              </li>
            ))}
          </ul>
        ) : <p>{student ? "Your courses will appear here when your tutor enrolls you." : "Your course library is empty."}</p>}
      </section>
      {!student && courses !== null && <NewCourse onCreated={addCourse} />}
      <span role="status">{confirmation}</span>
    </div>
  );
}

export default function AcademyCourses() {
  const { user, role } = useAuth();
  return <Courses key={user._id} role={role} />;
}

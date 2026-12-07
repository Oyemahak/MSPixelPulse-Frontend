import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { Award, BookOpen, CalendarDays, ChevronRight, CreditCard, LayoutDashboard, MessageSquare, Settings2, Sparkles, Users } from "lucide-react";
import AcademyCertificates, { CertificatePreview } from "./AcademyCertificates.jsx";
import AcademySessionPayments from "./AcademySessionPayments.jsx";
import AcademyRecurrence from "./AcademyRecurrence.jsx";
import AcademyFilePicker from "./AcademyFilePicker.jsx";
import "./academy.css";

const path = "/academy/operations";
const money = (cents) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format((cents || 0) / 100);
const time = (date) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" }).format(new Date(date));
const human = (text) => String(text || "").replaceAll("_", " ").replace(/^./, (first) => first.toUpperCase());

const adminSections = {
  overview: "Overview", students: "Students", tutors: "Tutors", enrollments: "Enrollments",
  schedule: "Schedule", attendance: "Attendance", payments: "Payments", certificates: "Certificates", questions: "Tutor questions", settings: "Settings",
};
const studentSections = { overview: "My Learning", schedule: "My Classes", enrollments: "My Progress", payments: "My Payments", certificates: "My Certificates", questions: "Ask My Tutor" };
const tutorSections = { overview: "Overview", schedule: "My classes", attendance: "Attendance", enrollments: "My students", questions: "Tutor questions" };
const sectionEndpoint = {
  overview: "/overview", students: "/directory/student", tutors: "/directory/tutor", enrollments: "/enrollments",
  schedule: "/sessions", attendance: "/sessions", payments: "/session-payments", certificates: "/certificates", questions: "/questions",
};
const names = {
  students: "Students", activeStudents: "Active students", tutors: "Tutors", courses: "Active courses",
  enrollments: "Enrollments", upcoming: "Upcoming classes", reviews: "Work to review", hours: "Hours delivered",
  received: "Payments received", outstanding: "Outstanding", certificates: "Certificates",
};
const destinations = { students: "students", activeStudents: "students", tutors: "tutors", enrollments: "enrollments", upcoming: "schedule",
  hours: "attendance", received: "payments", outstanding: "payments", certificates: "certificates" };

function TextField({ name, label, type = "text", required = false, value, ...props }) {
  return <label className="form-field"><span className="form-label">{label}</span>
    <input className="form-input" name={name} type={type} required={required} defaultValue={value} {...props} /></label>;
}

function Choice({ name, label, options, value = "", required = true, multiple = false }) {
  return <label className="form-field"><span className="form-label">{label}</span>
    <select className="form-input" name={name} defaultValue={multiple ? [] : value} required={required} multiple={multiple}>
      {!multiple && <option value="">Choose</option>}{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select></label>;
}

function ActionForm({ heading, action, children, button = "Save", busy }) {
  return <form className="card card-pad-lg stack" onSubmit={(event) => {
    event.preventDefault();
    action(new FormData(event.currentTarget));
  }}>
    {heading && <h3>{heading}</h3>}{children}
    <div><button className="btn btn-primary" disabled={busy}>{button}</button></div>
  </form>;
}

function People({ items, section, request, busy }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [link, setLink] = useState("");
  const staff = section === "tutors";
  const filtered = items.filter((user) => (filter === "all" || user.active === (filter === "active")) &&
    (user.name + " " + user.email).toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="flex flex-wrap gap-2">
      <Link className="btn btn-primary" to={staff ? "/admin/training/tutors/new" : "/admin/training/students/new"}>{staff ? "Add tutor" : "Add student"}</Link>
      <label className="form-field"><span className="form-label">Search</span>
        <input className="form-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <label className="form-field"><span className="form-label">Account status</span><select className="form-input" value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">All accounts</option><option value="active">Active</option><option value="inactive">Inactive</option></select></label>
    </div>
    {link && <section className="card card-pad-lg stack"><h3>Private setup link</h3>
      <p>Share it with the account owner through a private channel. It expires after 24 hours.</p>
      <input className="form-input" aria-label="Private setup link" value={link} readOnly onFocus={(event) => event.currentTarget.select()} />
      <button type="button" className="btn btn-outline" onClick={() => setLink("")}>Hide link</button>
    </section>}
    {!filtered.length && <p>No matching accounts.</p>}
    {filtered.map((user) => <article className="card card-pad-lg stack" key={user.id}>
      <h3>{user.name} · {human(user.role)}</h3><p className="break-words">{user.email} · {user.active ? "Active" : "Inactive"}</p>
      <div className="flex flex-wrap gap-2">
        <Link className="btn btn-outline" to={"/admin/users/" + user.id}>Edit account</Link>
        {!staff && user.active && <Link className="btn btn-outline" to={"/admin/training/operations?" + new URLSearchParams({section:"enrollments",student:user.id})}>
          Enroll or schedule</Link>}
        {user.active && user.role !== "admin" && <button type="button" className="btn btn-outline" disabled={busy} onClick={() =>
          request("/academy/accounts/" + encodeURIComponent(user.id) + "/setup-link", "POST", {}, true).then((result) => { if (result) setLink(result.url); })}>
          Create password setup link</button>}
      </div>
      {staff && <details className="academy-disclosure"><summary>Teaching profile</summary>
        <ActionForm busy={busy} action={(form) => request(path + "/tutors/" + encodeURIComponent(user.id), "PUT", Object.fromEntries(form))}>
          <TextField name="specialties" label="Specialties" value={user.specialties} maxLength={400} />
          <label className="form-field"><span className="form-label">Biography</span><textarea className="form-input" name="biography" maxLength={2400} defaultValue={user.biography} /></label>
        </ActionForm></details>}
    </article>)}
  </>;
}

function Enrollments({ items, role, tutors, people, busy, request, reference, initialStudent }) {
  const [created, setCreated] = useState(null);
  const schedule = role === "admin" ? "/admin/training/operations" : "/tutor/operations";
  return <>
    {role === "admin" && <details className="academy-disclosure" open={initialStudent ? true : undefined}>
      <summary>Enroll a student</summary>
      <ActionForm busy={busy} button="Confirm enrollment" action={async (form) => {
        const record = await request(path + "/enrollments","POST",{
          studentId:form.get("student"),courseId:form.get("course"),tutorId:form.get("tutor") || null,
          plannedMinutes:form.get("minutes") ? Number(form.get("minutes")) : null,
          hourlyRateCents:form.get("hourly") ? Math.round(Number(form.get("hourly")) * 100) : null,
          fixedPriceCents:form.get("fixed") ? Math.round(Number(form.get("fixed")) * 100) : null,
        });
        if (record) setCreated(record);
      }}>
        <Choice name="student" label="Existing student" value={initialStudent || ""} options={(reference.students || []).map((user) => [user.id,user.name])} />
        <div><Link className="btn btn-outline" to="/admin/training/students/new">Create student and setup link</Link></div>
        <Choice name="course" label="Course" options={reference.courses.filter((item) => item.status !== "archived").map((item) => [item.id,item.title])} />
        <Choice name="tutor" label="Tutor (optional)" required={false} options={tutors} />
        <details className="academy-disclosure"><summary>Price and planned time (optional)</summary>
          <TextField name="hourly" label="Hourly rate (CAD)" type="number" min="0" step=".01" />
          <TextField name="fixed" label="Or fixed price (CAD)" type="number" min="0" step=".01" />
          <TextField name="minutes" label="Planned minutes" type="number" min="15" />
        </details>
      </ActionForm>
      {created && <p role="status">Enrollment saved. <Link to={schedule + "?" + new URLSearchParams({
        section:"schedule",enrollment:created.courseId + "|" + created.studentId,
      })}>Set up a schedule</Link></p>}
    </details>}
    {!items.length && <p>No enrollments yet.</p>}{items.map((item) => <article className="card card-pad-lg stack" key={item.course_id + item.user_id}>
    <h3>{item.title}</h3>
    <p>{role !== "student" && (people[item.user_id] || item.user_id) + " · "}{human(item.status)}</p>
    <p>{item.completed_lessons} of {item.total_lessons} lessons · {Number((item.completed_minutes / 60).toFixed(2))} hours</p>
    {role !== "student" && item.status === "active" && <div><Link className="btn btn-outline" to={schedule + "?" + new URLSearchParams({
      section:"schedule",enrollment:item.course_id + "|" + item.user_id,
    })}>Schedule classes</Link></div>}
    {role !== "tutor" && <p>Paid {money(item.paid_cents)} · Due {money(item.outstanding_cents)}</p>}
    {role === "admin" && <details className="academy-disclosure"><summary>Tutor and pricing</summary>
      <ActionForm busy={busy} action={(form) => request(path + "/enrollments/" + item.course_id + "/" + encodeURIComponent(item.user_id), "PUT", {
        tutorId: form.get("tutorId") || null, plannedMinutes: form.get("planned") ? Number(form.get("planned")) : null,
        hourlyRateCents: form.get("hourly") ? Math.round(Number(form.get("hourly")) * 100) : null,
        fixedPriceCents: form.get("fixed") ? Math.round(Number(form.get("fixed")) * 100) : null,
      })}>
        <Choice name="tutorId" label="Assigned tutor" required={false} value={item.assigned_tutor_id || ""} options={tutors} />
        <TextField name="planned" label="Planned minutes" type="number" min="15" value={item.planned_minutes || item.expected_minutes || ""} />
        <TextField name="hourly" label="Hourly rate (CAD)" type="number" min="0" step=".01"
          value={item.hourly_rate_cents == null ? "" : item.hourly_rate_cents / 100} />
        <TextField name="fixed" label="Fixed price (CAD)" type="number" min="0" step=".01"
          value={item.fixed_price_cents == null ? "" : item.fixed_price_cents / 100} />
      </ActionForm>
    </details>}
  </article>)}</>;
}

function scheduleBody(form) {
  const date = new Date(form.get("startsAt"));
  return { startsAt: date.toISOString(), scheduledMinutes: Number(form.get("minutes")),
    delivery: form.get("delivery"), location: form.get("location") };
}

function ScheduleFields({ session }) {
  return <>
    <TextField name="startsAt" label="Date and time (your device timezone)" type="datetime-local" required />
    <TextField name="minutes" label="Class minutes" type="number" min="15" max="720" value={session?.scheduled_minutes || 120} required />
    <Choice name="delivery" label="Delivery" value={session?.delivery || "in_person"} options={[["in_person", "In person"],["online", "Online"]]} />
    <TextField name="location" label="Location or HTTPS meeting link" maxLength={500} value={session?.location} />
  </>;
}

function Schedule({ items, role, section, reference, request, busy, version, initialEnrollment }) {
  const [course, setCourse] = useState("");
  const [calendar, setCalendar] = useState(null);
  const seats = reference.enrollments.filter((item) => item.course_id === course && item.status === "active");
  useEffect(() => {
    if (role === "student" || section !== "schedule") return;
    let active = true;
    academyRequest(path + "/calendar-status").then((result) => { if (active) setCalendar(result); }).catch(() => {});
    return () => { active = false; };
  }, [role,section]);
  return <>
    {role !== "student" && section === "schedule" && <ActionForm heading="Schedule a class" busy={busy} action={(form) =>
      request(path + "/sessions", "POST", { ...scheduleBody(form), courseId: course, tutorId: form.get("tutorId"), studentIds: form.getAll("students") })}>
      <label className="form-field"><span className="form-label">Course</span><select className="form-input" required value={course} onChange={(event) => setCourse(event.target.value)}>
        <option value="">Choose a course</option>{reference.courses.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
      {course && <Choice key={course} name="students" label="Enrolled students" multiple options={seats.map((item) => [item.user_id, reference.people[item.user_id] || item.user_id])} />}
      <Choice name="tutorId" label="Tutor" value={reference.tutors.length === 1 ? reference.tutors[0][0] : ""} options={reference.tutors} />
      <ScheduleFields />
    </ActionForm>}
    {section === "schedule" && <AcademyRecurrence role={role} reference={reference} busy={busy} request={request}
      version={version} initialEnrollment={initialEnrollment} />}
    {calendar && <small>{calendar.configured ? "Academy Google Calendar connected" : "Academy Google Calendar setup pending"}</small>}
    <p>Times shown in Toronto time.</p>
    {!items.length && <p>No classes scheduled.</p>}
    {items.map((session) => <article className="card card-pad-lg stack" key={session.id}>
      <h3>{session.module_title || session.title}</h3>
      <p>{time(session.starts_at)} · {session.scheduled_minutes} min · {human(session.delivery)} · {human(session.state)}</p>
      {session.location && (/^https:\/\//i.test(session.location) ?
        <a href={session.location} className="btn btn-outline" target="_blank" rel="noreferrer">Open meeting</a> : <p>{session.location}</p>)}
      {calendar?.configured && <div><button type="button" className="btn btn-outline" disabled={busy}
        onClick={() => request(path + "/sessions/" + session.id + "/calendar-sync","POST",{})}>
        Sync to Google Calendar
      </button></div>}
      {role !== "student" && section === "schedule" && session.state !== "cancelled" && <details className="academy-disclosure"><summary>Change this class</summary>
        <ActionForm busy={busy} button="Reschedule" action={(form) => request(path + "/sessions/" + session.id, "PATCH", { action: "reschedule", ...scheduleBody(form) })}>
          <ScheduleFields session={session} />
        </ActionForm>
        <button type="button" className="btn btn-outline" disabled={busy} onClick={() => {
          if (window.confirm("Cancel this class?")) request(path + "/sessions/" + session.id, "PATCH", { action: "cancel" });
        }}>Cancel class</button>
      </details>}
      {section === "attendance" && role !== "student" && session.state !== "cancelled" && session.attendees.map((person) =>
        <ActionForm key={person.id} heading={reference.people[person.id] || person.id} busy={busy} action={(form) =>
          request(path + "/sessions/" + session.id + "/attendance/" + encodeURIComponent(person.id), "PUT",
            { attendance: form.get("attendance"), actualMinutes: Number(form.get("minutes")) })}>
          <Choice name="attendance" label="Attendance" value={person.attendance === "pending" ? "" : person.attendance}
            options={[["present","Present"],["absent","Absent"]]} />
          <TextField name="minutes" label="Actual teaching minutes" type="number" min="1" max="720" value={person.actualMinutes || session.scheduled_minutes} />
        </ActionForm>)}
    </article>)}
  </>;
}

function Finance({ section, role, items, reference, busy, request }) {
  const [preview, setPreview] = useState(null);
  const options = reference.enrollments.filter((item) => item.status !== "withdrawn").map((item) => [
    item.course_id + "|" + item.user_id, item.title + " · " + (reference.people[item.user_id] || item.user_id),
  ]);
  const payment = section === "payments";
  return <>
    {role === "admin" && <ActionForm heading={payment ? "Record a payment" : "Issue a certificate"} button={payment ? "Record received payment" : "Check and issue"} busy={busy}
      action={(form) => {
        const [courseId, studentId] = form.get("enrollment").split("|");
        const body = { courseId, studentId };
        if (payment) Object.assign(body, { id: crypto.randomUUID(), amountCents: Math.round(Number(form.get("amount")) * 100),
          paidAt: form.get("paidAt"), method: form.get("method"), notes: form.get("notes") });
        request(path + "/" + section, "POST", body);
      }}>
      <Choice name="enrollment" label="Enrollment" options={options} />
      {payment ? <>
        <TextField name="amount" label="Amount received (CAD)" type="number" min=".01" step=".01" required />
        <TextField name="paidAt" label="Payment date" type="date" required />
        <Choice name="method" label="Payment method" options={[["cash","Cash"],["e_transfer","E-transfer"],["card","Card"],["other","Other"]]} />
        <TextField name="notes" label="Notes" maxLength={500} />
      </> : <p>Quiz-based courses issue certificates automatically. Manual issuance checks the course requirements.</p>}
    </ActionForm>}
    {role === "admin" && !payment && <div><button type="button" className="btn btn-outline"
      onClick={() => setPreview(preview === "sample" ? null : "sample")}>Preview sample certificate</button>
      {preview === "sample" && <CertificatePreview key="sample" onClose={() => setPreview(null)} />}
    </div>}
    {!items.length && <p>{payment ? "No payments recorded." : "No certificates issued."}</p>}
    {items.map((item) => <article className="card card-pad-lg stack" key={item.id}>
      <h3>{payment ? money(item.amount_cents) + " · " + item.title : item.course_title}</h3>
      <p>{payment ? [item.paid_at.slice(0, 10), human(item.method), reference.people[item.student_id]].filter(Boolean).join(" · ") :
        item.recipient_name + " · " + item.number}</p>
      {payment && item.notes && <p>{item.notes}</p>}
      {!payment && item.email_delivery_status && <p>{item.email_delivery_status === "sent" ? "Certificate emailed" : item.email_delivery_status === "blocked" ? "Email needs review" : "Email pending"}</p>}
      {!payment && !item.revoked_at && <div>
        <button type="button" className="btn btn-outline" onClick={() => setPreview(preview === item.id ? null : item.id)}>View certificate</button>
        {preview === item.id && <CertificatePreview key={item.id} certificateId={item.id} onClose={() => setPreview(null)} />}
      </div>}
      {(item.voided_at || item.revoked_at) ? <p>{payment ? "Voided" : "Revoked"}</p> : role === "admin" &&
        <details className="academy-disclosure"><summary>{payment ? "Void payment" : "Revoke certificate"}</summary>
          <ActionForm busy={busy} button={payment ? "Void payment" : "Revoke certificate"} action={(form) =>
            request(path + "/" + section + "/" + item.id + (payment ? "/void" : "/revoke"), "PATCH", { reason: form.get("reason") })}>
            <TextField name="reason" label="Reason" required maxLength={500} />
          </ActionForm>
        </details>}
    </article>)}
  </>;
}

function Settings({ busy, request, report }) {
  return <>
    <Link className="btn btn-primary" to="/admin/training/ai-settings">AI settings</Link>
    <ActionForm heading="Certificate signature" busy={busy} action={(form) => {
      const signature = form.get("signature");
      if (!signature?.size || signature.size > 250000) { report("Choose a PNG under 250 KB."); return; }
      const reader = new FileReader();
      reader.onload = () => request(path + "/certificate-template", "PUT", { signerName: form.get("name"), signerTitle: form.get("title"), signature: reader.result });
      reader.onerror = () => report("The signature could not be read.");
      reader.readAsDataURL(signature);
    }}>
      <TextField name="name" label="Authorized signer" required maxLength={120} />
      <TextField name="title" label="Signer title" required maxLength={80} value="Authorized signatory" />
      <AcademyFilePicker label="Choose a signature file" hint="PNG, up to 250 KB" name="signature" required accept="image/png" disabled={busy} />
    </ActionForm>
  </>;
}

export default function AcademyOperations({ role, studentSection }) {
  const [query] = useSearchParams();
  const sections = role === "admin" ? adminSections : role === "student" ? studentSections : tutorSections;
  const requested = studentSection || query.get("section");
  const section = Object.hasOwn(sections, requested) ? requested : "overview";
  if (role === "student" && section === "certificates") return <div className="page-shell academy-page stack">
    <h2 className="academy-title">My Certificates</h2><AcademyCertificates courseId={query.get("course")} />
  </div>;
  return <Operations key={role + section} role={role} section={section} sections={sections}
    initialEnrollment={query.get("enrollment") || ""} initialStudent={query.get("student") || ""} />;
}

function Operations({ role, section, sections, initialEnrollment, initialStudent }) {
  const [data, setData] = useState(null);
  const [legacy, setLegacy] = useState([]);
  const [reference, setReference] = useState({ courses: [], enrollments: [], tutors: [], people: {} });
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const admin = role === "admin";
  const { user } = useAuth();
  const userId = user?._id || user?.id;
  const userName = user?.name || "My tutor account";
  const home = admin ? "/admin/training" : "/" + role + "/dashboard";
  const location = admin ? "/admin/training/operations" : "/" + role + "/operations";

  useEffect(() => {
    let active = true;
    const endpoint = sectionEndpoint[section];
    if (endpoint) academyRequest(path + endpoint).then((result) => { if (active) setData(result); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, sections[section])); });
    if (role === "student" && section === "questions") {
      academyRequest("/academy/courses").then(({ courses }) => { if (active) setReference((value) => ({ ...value, courses })); })
        .catch((failure) => { if (active) setError(portalErrorMessage(failure, "courses")); });
    }
    if (admin && ["enrollments","schedule","attendance","payments","certificates"].includes(section)) {
      Promise.all([
        academyRequest("/academy/courses"), academyRequest(path + "/enrollments"),
        academyRequest(path + "/directory/student"), academyRequest(path + "/directory/tutor"),
      ]).then(([{ courses }, memberships, students, tutors]) => {
        if (active) setReference({ courses, enrollments: memberships, tutors: tutors.filter((user) => user.active).map((user) => [user.id, user.name]),
          students: students.filter((user) => user.active),
          people: Object.fromEntries([...students, ...tutors].map((user) => [user.id, user.name])) });
      }).catch((failure) => { if (active) setError(portalErrorMessage(failure, "course and account options")); });
    }
    if (role === "tutor" && ["schedule","attendance","enrollments"].includes(section)) {
      Promise.all([academyRequest("/academy/courses"), academyRequest(path + "/enrollments")])
        .then(([{ courses }, enrollments]) => {
          if (active) setReference({ courses, enrollments, tutors: userId ? [[userId,userName]] : [],
            people: Object.fromEntries(enrollments.map((row) => [row.user_id,row.student_name || row.user_id])) });
        }).catch((failure) => { if (active) setError(portalErrorMessage(failure,"teaching schedule")); });
    }
    if (section === "payments") {
      academyRequest(path + "/payments").then((records) => {
        if (active) setLegacy(records.filter((row) => !row.session_id));
      }).catch((failure) => { if (active) setError(portalErrorMessage(failure,"previous payments")); });
    }
    return () => { active = false; };
  }, [section, version, admin, sections, role, userId, userName]);

  async function request(endpoint, method, body, privateResult = false) {
    setBusy(true); setError(""); setStatus("");
    try {
      const result = await academyRequest(endpoint, { method, body });
      if (!privateResult) { setStatus("Saved."); setVersion((current) => current + 1); }
      return result;
    } catch (failure) { setError(portalErrorMessage(failure, "changes")); }
    finally { setBusy(false); }
  }

  const props = { items: data, section, role, request, busy, reference, report: setError, version, initialEnrollment, initialStudent };
  const peopleSections = ["students","tutors","enrollments"];
  const scheduleSections = ["schedule","attendance"];
  return <div className="page-shell academy-page stack">
    <h2 className="academy-title">{sections[section]}</h2>
    {role !== "student" && <>
      <nav className="academy-ops-nav academy-ops-primary" aria-label="Academy management">
        <Link to={location} aria-current={section === "overview" ? "page" : undefined}><LayoutDashboard size={17} aria-hidden="true" /> Overview</Link>
        <Link to={home}><BookOpen size={17} aria-hidden="true" /> Courses</Link>
        <Link to={admin ? "/admin/training/studio" : "/tutor/studio"}><Sparkles size={17} aria-hidden="true" /> AI Studio</Link>
        <Link to={location + "?section=" + (admin ? "students" : "enrollments")}
          aria-current={peopleSections.includes(section) ? "page" : undefined}><Users size={17} aria-hidden="true" /> People</Link>
        <Link to={location + "?section=schedule"} aria-current={scheduleSections.includes(section) ? "page" : undefined}>
          <CalendarDays size={17} aria-hidden="true" /> Schedule</Link>
        {admin && <>
          <Link to={location + "?section=payments"} aria-current={section === "payments" ? "page" : undefined}><CreditCard size={17} aria-hidden="true" /> Payments</Link>
          <Link to={location + "?section=certificates"} aria-current={section === "certificates" ? "page" : undefined}><Award size={17} aria-hidden="true" /> Certificates</Link>
        </>}
      </nav>
      {(peopleSections.includes(section) || scheduleSections.includes(section)) && <nav className="academy-ops-nav" aria-label="Workspace sections">
        {(peopleSections.includes(section) ? [...peopleSections,"questions"] : scheduleSections).filter((key) => sections[key]).map((key) =>
          <Link className="btn btn-outline" key={key} to={location + "?section=" + key}
            aria-current={key === section ? "page" : undefined}>{sections[key]}</Link>)}
      </nav>}
      {section === "overview" && <div className="academy-ops-tools">
        <Link to={location + "?section=questions"}><MessageSquare size={17} aria-hidden="true" /> Tutor questions</Link>
        {admin && <Link to={location + "?section=settings"}><Settings2 size={17} aria-hidden="true" /> Settings</Link>}
      </div>}
    </>}
    {section === "settings" && <Settings {...props} />}
    {data === null && section !== "settings" && !error && <p role="status">Loading…</p>}
    {data && section === "overview" && <>
      {data.totals && <div className="academy-metric-grid">{Object.entries(names).map(([key,label]) =>
        <Link className="academy-metric" key={key} data-metric={key} to={destinations[key] ? location + "?section=" + destinations[key] : home}>
          <span>{label}</span><strong>{["received","outstanding"].includes(key) ? money(data.totals[key]) : data.totals[key]}</strong><ChevronRight size={17} aria-hidden="true" />
        </Link>)}</div>}
      <section className="academy-ops-upcoming stack">
        <h3><CalendarDays size={19} aria-hidden="true" /> Upcoming classes</h3>
        {data.upcoming.length ? data.upcoming.map((item) => <p key={item.id}>{item.title} · {time(item.starts_at)}</p>) : <p>No upcoming classes.</p>}
      </section>
      {role === "student" && <Link className="btn btn-primary" to={home}>Continue learning</Link>}
    </>}
    {data && ["students","tutors"].includes(section) && <People {...props} />}
    {data && section === "enrollments" && <Enrollments {...props} tutors={reference.tutors} people={reference.people} />}
    {data && ["schedule", "attendance"].includes(section) && <Schedule {...props} />}
    {section === "questions" && role === "student" && <ActionForm heading="Ask my tutor" button="Send question" busy={busy}
      action={(form) => request(path + "/questions", "POST", Object.fromEntries(form))}>
      <Choice name="courseId" label="Course" options={reference.courses.map((course) => [course.id, course.title])} />
      <label className="form-field"><span className="form-label">Your question</span>
        <textarea className="form-input" name="question" rows={3} maxLength={2000} required /></label>
    </ActionForm>}
    {data && section === "questions" && (data.length ? data.map((item) => <article className="card card-pad-lg stack" key={item.id}>
      <h3>{item.title}</h3><p className="whitespace-pre-wrap">{item.question}</p>
      {item.answer ? <p className="whitespace-pre-wrap">{item.answer}</p> : role === "student" ? <small>Waiting for a reply</small> :
        <ActionForm button="Reply" busy={busy} action={(form) => request(path + "/questions/" + item.id, "PUT", Object.fromEntries(form))}>
          <label className="form-field"><span className="form-label">Your reply</span>
            <textarea className="form-input" name="answer" rows={3} maxLength={3000} required /></label>
        </ActionForm>}
    </article>) : <p>No questions yet.</p>)}
    {data && section === "payments" && <>
      <AcademySessionPayments data={data} role={role} people={reference.people} busy={busy} request={request} />
      {(admin || legacy.length > 0) && <details className="academy-disclosure"><summary>Other payments and fixed fees</summary>
        <Finance {...props} items={legacy} />
      </details>}
    </>}
    {data && section === "certificates" && <Finance {...props} />}
    {error && <p role="alert" className="text-error">{error}</p>}
    {status && <p role="status">{status}</p>}
  </div>;
}

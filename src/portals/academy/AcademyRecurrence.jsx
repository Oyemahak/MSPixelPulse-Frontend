import { useEffect, useState } from "react";
import { CalendarDays, Repeat2 } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";

const path = "/academy/operations/recurrences";
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function RecurrenceFields({ rule = {} }) {
  return <>
    <fieldset className="academy-studio-checks"><legend>Weekdays</legend>
      {weekdays.map((label, day) => <label key={label}>
        <input type="checkbox" name="days" value={day} defaultChecked={rule.weekdays?.includes(day) ?? day === 5} />{label}
      </label>)}
    </fieldset>
    <div className="academy-studio-grid">
      {[
        ["startDate","First date","date",rule.start_date],
        ["startTime","Start time (Toronto)","time",rule.start_time?.slice(0,5)],
        ["interval","Repeat every (weeks)","number",rule.interval_weeks || 1,1,12],
        ["minutes","Minutes per class","number",rule.scheduled_minutes || 120,15,720],
        ["endDate","Last date (optional)","date",rule.end_date],
        ["count","Number of classes (optional)","number",rule.occurrences,1,260],
      ].map(([name,label,type,value,min,max]) => <label key={name} className="form-field">
        <span className="form-label">{label}</span>
        <input className="form-input" name={name} type={type} defaultValue={value || ""} min={min} max={max}
          required={["interval","minutes"].includes(name)} />
      </label>)}
      <label className="form-field"><span className="form-label">Delivery</span>
        <select className="form-input" name="delivery" defaultValue={rule.delivery || "in_person"}>
          <option value="in_person">In person</option><option value="online">Online</option>
        </select></label>
      <label className="form-field"><span className="form-label">Location or meeting link</span>
        <input className="form-input" name="location" defaultValue={rule.location || ""} maxLength={500} /></label>
    </div>
    <small>Leave first date and time blank to save a draft. Leave both end fields blank to repeat until ended.</small>
  </>;
}

function ruleBody(form) {
  return {
    weekdays: form.getAll("days").map(Number), intervalWeeks: Number(form.get("interval")),
    startDate: form.get("startDate") || null, startTime: form.get("startTime") || null,
    endDate: form.get("endDate") || null, occurrences: form.get("count") ? Number(form.get("count")) : null,
    scheduledMinutes: Number(form.get("minutes")), delivery: form.get("delivery"), location: form.get("location"),
  };
}

function EnrollmentChoice({ available, selected, setSelected, people }) {
  return <label className="form-field"><span className="form-label">Enrollment</span>
    <select className="form-input" value={selected} onChange={(event) => setSelected(event.target.value)} required>
      <option value="">Choose a student and course</option>
      {available.map((item) => <option key={item.course_id + "|" + item.user_id} value={item.course_id + "|" + item.user_id}>
        {people[item.user_id] || item.student_name || item.user_id} · {item.title}
      </option>)}
    </select>
  </label>;
}

export default function AcademyRecurrence({ role, reference, version, request, busy, initialEnrollment = "" }) {
  const [selected, setSelected] = useState(initialEnrollment);
  const [rules, setRules] = useState(null);
  const [error, setError] = useState("");
  const staff = role === "admin" || role === "tutor";
  const available = reference.enrollments.filter((item) => item.status === "active");
  const activeEnrollment = available.find((item) => item.course_id + "|" + item.user_id === selected);
  useEffect(() => {
    let active = true;
    academyRequest(path).then((result) => { if (active) { setRules(result); setError(""); } })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "repeat schedules")); });
    return () => { active = false; };
  }, [version]);

  function create(event) {
    event.preventDefault();
    if (!activeEnrollment) return;
    const form = new FormData(event.currentTarget);
    request(path, "POST", {
      ...ruleBody(form), studentId: activeEnrollment.user_id, courseId: activeEnrollment.course_id,
      tutorId: form.get("tutorId"),
    });
  }

  return <section aria-label="Recurring classes" className="stack">
    <h3 className="academy-icon-heading"><Repeat2 size={19} aria-hidden="true" /> Repeating classes</h3>
    {staff && <details className="card card-pad-lg academy-disclosure" open={initialEnrollment ? true : undefined}>
      <summary>Set up a repeat schedule</summary>
      <form className="stack" onSubmit={create}>
        <EnrollmentChoice available={available} selected={selected} setSelected={setSelected} people={reference.people} />
        <label className="form-field" key={selected}><span className="form-label">Tutor</span>
          <select className="form-input" name="tutorId" required defaultValue={activeEnrollment?.assigned_tutor_id || reference.tutors[0]?.[0] || ""}>
            <option value="">Choose a tutor</option>{reference.tutors.map(([id,name]) => <option key={id} value={id}>{name}</option>)}
          </select></label>
        <RecurrenceFields />
        <div><button className="btn btn-primary" disabled={busy || !activeEnrollment}>Save schedule</button></div>
      </form>
    </details>}
    {error && <p className="text-error" role="alert">{error}</p>}
    {rules === null && !error && <p role="status">Loading repeat schedules…</p>}
    {rules?.filter((rule) => rule.state !== "ended").map((rule) => <article key={rule.id} className="card card-pad-lg stack">
      <h4 className="academy-icon-heading"><CalendarDays size={17} aria-hidden="true" /> {rule.title}</h4>
      <p>{rule.weekdays.map((day) => weekdays[day]).join(", ")} · {rule.interval_weeks === 1 ? "Weekly" : "Every " + rule.interval_weeks + " weeks"} · {rule.scheduled_minutes} min</p>
      {staff && reference.people[rule.student_id] && <p>{reference.people[rule.student_id]}</p>}
      {rule.state === "draft" ? <p>Draft · First date and time pending</p> :
        <p>{rule.state === "paused" ? "Paused · " : ""}{rule.start_time?.slice(0,5)} Toronto time · {rule.delivery === "online" ? "Online" : "In person"}</p>}
      {rule.last_conflict_date && <p role="status">A conflicting class was skipped on {rule.last_conflict_date}.</p>}
      {staff && <>
        <details className="academy-disclosure">
          <summary>{rule.state === "draft" ? "Choose first class" : "Change future classes"}</summary>
          <form key={rule.version} className="stack" onSubmit={(event) => {
            event.preventDefault();
            if (rule.state !== "draft" && !window.confirm("Update upcoming classes in this schedule?")) return;
            request(path + "/" + rule.id, "PATCH", { action: "update", ...ruleBody(new FormData(event.currentTarget)) });
          }}>
            <RecurrenceFields rule={rule} />
            <div><button className="btn btn-primary" disabled={busy}>Save changes</button></div>
          </form>
        </details>
        <div className="flex flex-wrap gap-2">
          {["active","paused"].includes(rule.state) && <button className="btn btn-outline" type="button" disabled={busy} onClick={() => {
            if (rule.state === "paused" || window.confirm("Pause upcoming classes in this schedule?")) {
              request(path + "/" + rule.id, "PATCH", { action: rule.state === "active" ? "pause" : "resume" });
            }
          }}>{rule.state === "active" ? "Pause" : "Resume"}</button>}
          <button className="btn btn-outline" type="button" disabled={busy} onClick={() => {
            if (window.confirm("End this schedule and cancel upcoming classes?")) request(path + "/" + rule.id, "PATCH", { action: "end" });
          }}>End schedule</button>
        </div>
      </>}
    </article>)}
    {rules?.every(({ state }) => state === "ended") && <p>No repeat schedules yet.</p>}
  </section>;
}

import { useEffect, useState } from "react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { AcademyFormatted } from "./AcademyRichText.jsx";

const operations = [
  ["lesson", "Update a lesson"], ["assignment", "Update homework"],
  ["course-description", "Update the course description"], ["module-description", "Update a module description"],
  ["add-lessons", "Add lessons to a module"], ["add-modules", "Add modules"],
];

export default function AcademyProposal({ courseId, draftId, draft, modules, preferredLesson }) {
  const [operation, setOperation] = useState(preferredLesson ? "lesson" : "add-lessons");
  const [selected, setSelected] = useState(preferredLesson);
  const [assignments, setAssignments] = useState([]);
  const [proposal, setProposal] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const courseTarget = ["course-description", "add-modules"].includes(operation);
  const targets = operation === "assignment" ? assignments : operation === "lesson" ? modules.flatMap(({ lessons }) => lessons) : modules;
  const targetId = courseTarget ? courseId : targets.some(({ id }) => selected === id) ? selected : "";

  useEffect(() => {
    if (operation !== "assignment") return;
    let active = true;
    academyRequest("/academy/courses/" + courseId + "/assignments").then(({ assignments }) => {
      if (active) setAssignments(assignments);
    }).catch((failure) => {
      if (active) setError(portalErrorMessage(failure, "homework list"));
    });
    return () => { active = false; };
  }, [courseId, operation]);

  async function perform(verb) {
    setBusy(true);
    setError("");
    try {
      const base = verb === "preview" ? "/academy/studio/drafts/" + draftId + "/proposal"
        : "/academy/studio/proposals/" + proposal.id + "/" + verb;
      const body = verb === "preview" ? { operation, targetId, draft } : { confirm: true };
      setProposal(await academyRequest(base, { method: "POST", body }));
    } catch (failure) {
      setError(portalErrorMessage(failure, "course change"));
    } finally {
      setBusy(false);
    }
  }

  return <section className="card card-pad-lg stack" aria-label="Apply to course">
    <h3>Use this draft in the course</h3>
    <div className="academy-studio-grid">
      <label className="form-field"><span className="form-label">Change</span>
        <select value={operation} className="form-input" disabled={busy} onChange={(event) => {
          setOperation(event.target.value); setSelected(""); setProposal(null); setError("");
        }}>
          {operations.map(([key,label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      {!courseTarget && <label className="form-field"><span className="form-label">Apply to</span>
        <select value={targetId} className="form-input" disabled={busy} onChange={(event) => {
          setSelected(event.target.value); setProposal(null); setError("");
        }}>
          <option value="">Choose an item</option>{targets.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>}
    </div>
    <div><button type="button" className="btn btn-outline" onClick={() => perform("preview")} disabled={busy || !targetId}>
      Preview change
    </button></div>
    {proposal && <div className="stack" aria-live="polite">
      <h4>{proposal.label} · {proposal.previous.title}</h4>
      {Array.isArray(proposal.proposed)
        ? <ul>{proposal.proposed.map(({ title }, i) => <li key={i}>{title}</li>)}</ul>
        : <><details><summary>Current text</summary>
          <AcademyFormatted html={proposal.previous.html} text={proposal.previous.text || "No text yet."} />
        </details>
        <div><strong>Proposed text</strong><AcademyFormatted text={proposal.proposed.text} /></div></>}
      {proposal.state === "review" && <div><button type="button" className="btn btn-primary" disabled={busy}
        onClick={() => perform("apply")}>Apply reviewed change</button></div>}
      {proposal.state === "applied" && <p>Change applied.</p>}
      {proposal.canRestore && <div><button type="button" className="btn btn-outline" disabled={busy} onClick={() => {
        if (window.confirm("Restore the previous text?")) perform("restore");
      }}>Restore previous text</button></div>}
      {proposal.state === "restored" && <p>Previous text restored.</p>}
    </div>}
    {error && <p className="text-error" role="alert">{error}</p>}
    {busy && <p role="status">Working on the change…</p>}
  </section>;
}

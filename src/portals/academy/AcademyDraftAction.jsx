import { useState } from "react";
import { Sparkles } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";

const actions = {
  course: [
    ["Improve course description", "description", "Write a short learner-facing course description."],
    ["Suggest modules", "outline", "Suggest a sequence of modules for this course."],
    ["Write learning goals", "objectives", "Write measurable course goals in plain language."],
  ],
  module: [
    ["Plan a lesson", "lesson", "Plan a short beginner-friendly lesson with practical steps."],
    ["Suggest practice activities", "activities", "Suggest practical activities for this module."],
  ],
  lesson: [
    ["Draft a lesson", "lesson", "Write a lesson with clear steps and a practical activity."],
    ["Simplify an explanation", "lesson", "Simplify the provided explanation into short steps."],
    ["Improve lesson content", "lesson", "Improve the structure and clarity of the lesson excerpt."],
    ["Add examples", "lesson", "Write some short, realistic examples that can be added to the lesson."],
    ["Write revision notes", "revision", "Write a brief review with the most useful ideas to remember."],
  ],
  assignment: [
    ["Draft an assignment", "assignment", "Write a short practical assignment for an adult beginner."],
    ["Simplify instructions", "assignment", "Rewrite the instructions as clear, short steps."],
    ["Make a practice task", "assignment", "Write one realistic practice task with a clear end result."],
    ["Write evaluation criteria", "criteria", "List practical criteria a tutor can use to review the work."],
  ],
  feedback: [
    ["Draft feedback", "tutorNotes", "Draft short feedback addressed to the learner based on the tutor's stated observations. Keep the wording encouraging and actionable."],
    ["Improve an explanation", "tutorNotes", "Write a clearer explanation based on the tutor's notes. Address the learner directly."],
    ["Suggest more practice", "activities", "Suggest one next practice activity the learner can do independently."],
  ],
};

const materialFor = { description: "outline", objectives: "outline", activities: "outline" };
function resultText(result, field) {
  if (field === "description") return result.description;
  if (field === "outline") return result.modules.map(({ title }) => title).join("\n");
  const content = result.modules[0]?.[field];
  return Array.isArray(content) ? content.map((point) => "• " + point).join("\n") : content;
}

export default function AcademyDraftAction({ kind, courseId, topic, onUse, embedded = false }) {
  const [index, setIndex] = useState(0);
  const [context, setContext] = useState("");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const choices = actions[kind];
  const [label, field, directions] = choices[index];

  async function generate(event) {
    const form = event.currentTarget.form;
    const enteredTitle = form ? new FormData(form).get("title") : null;
    const subject = (enteredTitle || topic || "").trim().slice(0, 160);
    if (!subject) {
      setError("Enter a title first.");
      return;
    }
    if (kind === "feedback" && !context.trim()) {
      setError("Enter a short teaching observation without personal details.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { result } = await academyRequest("/academy/studio/generate", {
        method: "POST",
        body: {
          courseId, topic: subject, requestKey: crypto.randomUUID(),
          materials: [materialFor[field] || field],
          moduleCount: field === "outline" ? 4 : 1,
          tutorInstructions: directions + (context.trim() ? "\n\nTeaching context:\n" + context.trim() : ""),
          regenerate: Boolean(draft),
        },
      });
      const resultDraft = resultText(result, field);
      if (!resultDraft?.trim()) {
        setError("Claude returned an empty draft. Add context and try again.");
        return;
      }
      setDraft(resultDraft);
    } catch (failure) {
      setError(portalErrorMessage(failure, "Claude draft"));
    } finally {
      setBusy(false);
    }
  }

  const content = <div className="stack">
      <label className="form-field"><span className="form-label">What do you want to draft?</span>
        <select className="form-input" value={index} onChange={(event) => {
          setIndex(Number(event.target.value)); setDraft(""); setError("");
        }} disabled={busy}>
          {choices.map(([text], value) => <option value={value} key={text}>{text}</option>)}
        </select>
      </label>
      <label className="form-field"><span className="form-label">{kind === "feedback" ? "Teaching observation" : "Teaching context (optional)"}</span>
        <textarea className="form-input" rows={2} maxLength={1200} value={context} disabled={busy}
          onChange={(event) => setContext(event.target.value)} />
        <small>Leave out names, contact details and student submissions.</small>
      </label>
      <div><button type="button" className="btn btn-outline" onClick={generate} disabled={busy}>
        {busy ? "Drafting…" : draft ? "Regenerate" : label}
      </button></div>
      {draft && <label className="form-field"><span className="form-label">Review the draft</span>
        <textarea className="form-input" rows={7} value={draft} disabled={busy} onChange={(event) => setDraft(event.target.value)} />
      </label>}
      {draft && <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={() => onUse(draft, false)} disabled={busy || !draft.trim()}>Insert in editor</button>
        <button type="button" className="btn btn-outline" onClick={() => onUse(draft, true)} disabled={busy || !draft.trim()}>Replace editor text</button>
      </div>}
      {error && <p role="alert" className="text-error">{error}</p>}
    </div>;

  if (embedded) return content;
  return <details className="academy-disclosure">
    <summary><span className="academy-icon-heading"><Sparkles size={16} aria-hidden="true" /> Draft with Claude</span></summary>
    {content}
  </details>;
}

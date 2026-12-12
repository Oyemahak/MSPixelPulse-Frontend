import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CircleCheck, ListChecks, Plus, Sparkles, Trash2 } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyQuizChoices, { QuizOptionIcon } from "./AcademyQuizChoices.jsx";
import {
  iconNames, MAX_OPTIONS, MAX_QUESTIONS, newOption, newQuizQuestion, QUESTION_COUNT, questionIssue,
  questionTypes, questionWithType, QUIZ_POINTS, quizQuestionPayload,
} from "./academyQuiz.js";
import { academyIconKeys, academyIconName } from "./AcademyIcon.jsx";
import "./academyQuiz.css";

function QuizOptionFields({ label, options, withIcons, onChange, pairOptions, onPairChange }) {
  const paired = pairOptions !== undefined;
  return <fieldset className="academy-quiz-option-editor">
    <legend className="form-label">{label}</legend>
    {options.map((option, index) => (
      <div key={option.id} className="academy-quiz-option-editor-row">
        <label className="form-field">
          <span className="form-label">Item {index + 1}</span>
          <input className="form-input" maxLength={180} value={option.label}
            onChange={(event) => onChange(options.map((item) => item.id === option.id
              ? { ...item, label: event.target.value } : item))} />
        </label>
        {paired && <label className="form-field">
          <span className="form-label">Match {index + 1}</span>
          <input className="form-input" maxLength={180} value={pairOptions[index].label}
            onChange={(event) => onPairChange(pairOptions.map((item, position) => position === index
              ? { ...item, label: event.target.value } : item))} />
        </label>}
        {withIcons && <label className="form-field">
          <span className="form-label academy-quiz-inline">Icon {index + 1}<QuizOptionIcon name={option.icon} /></span>
          <select className="form-input" value={option.icon || ""} onChange={(event) => onChange(options.map((item) => item.id === option.id
            ? { ...item, icon: event.target.value } : item))}>
            <option value="">No icon</option>
            {Object.entries(iconNames).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
            <optgroup label="Apps and devices">
              {academyIconKeys.filter((id) => !iconNames[id]).map((id) => <option value={id} key={id}>{academyIconName(id)}</option>)}
            </optgroup>
          </select>
        </label>}
        <button className="btn btn-outline academy-quiz-remove" type="button" disabled={options.length <= 2}
          aria-label={"Remove item " + (index + 1)} onClick={() => onChange(options.filter((item) => item.id !== option.id),
            paired ? pairOptions.filter((_item, position) => position !== index) : undefined)}>
          <Trash2 size={17} aria-hidden="true" />
        </button>
      </div>
    ))}
    <div><button className="btn btn-outline" type="button" disabled={options.length >= MAX_OPTIONS}
      onClick={() => onChange([...options, newOption()], paired ? [...pairOptions, newOption()] : undefined)}>
      <Plus size={16} aria-hidden="true" /> {paired ? "Add pair" : "Add option"}
    </button></div>
  </fieldset>;
}

function QuestionEditor({ question, onQuestion }) {
  const keyLabel = useId();
  const formatId = useId();
  const promptId = useId();
  const explanationId = useId();
  const patch = (values) => onQuestion({ ...question, ...values });
  const matching = question.type === "matching";
  const picture = question.type === "image_choice";
  return <div className="academy-quiz-fields">
    <div className="form-field">
      <label htmlFor={promptId} className="form-label">Question</label>
      <textarea id={promptId} className="form-input" rows={3} maxLength={500} value={question.prompt}
        onChange={(event) => patch({ prompt: event.target.value })} />
    </div>
    <div className="academy-quiz-fields academy-quiz-two">
      <div className="form-field">
        <label className="form-label" htmlFor={formatId}>Format</label>
        <select id={formatId} className="form-input" value={question.type} onChange={(event) => onQuestion(questionWithType(question, event.target.value))}>
          {Object.entries(questionTypes).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>
      <label className="form-field">
        <span className="form-label">Points</span>
        <input className="form-input" type="number" min={1} max={QUIZ_POINTS} step={1} value={question.points || ""}
          onChange={(event) => patch({ points: Number(event.target.value) })} />
      </label>
    </div>
    {picture && <div className="academy-quiz-fields academy-quiz-two">
      <label className="form-field">
        <span className="form-label">Image link</span>
        <input className="form-input" type="url" autoCapitalize="none" maxLength={2048}
          placeholder="https://" value={question.imageUrl || ""} onChange={(event) => patch({ imageUrl: event.target.value })} />
      </label>
      <label className="form-field">
        <span className="form-label">Image description</span>
        <input className="form-input" maxLength={300} value={question.imageAlt || ""}
          onChange={(event) => patch({ imageAlt: event.target.value })} />
      </label>
    </div>}
    {question.options && !["short_answer", "true_false"].includes(question.type) && (
      <QuizOptionFields label={matching ? "Items and matches" : "Answer options"} options={question.options} withIcons={picture}
        pairOptions={matching ? question.matches : undefined}
        onPairChange={(matches) => patch({ matches })}
        onChange={(options, matches) => {
          const removed = options.length < question.options.length;
          const answer = removed ? questionWithType(question, question.type).answer : question.answer;
          patch({ options, answer, ...(matching ? { matches: matches ?? question.matches } : {}) });
        }} />
    )}
    <div className="academy-quiz-fields">
      <p id={keyLabel} className="form-label">Answer key</p>
      <AcademyQuizChoices question={question} answer={question.answer} onAnswer={(answer) => patch({ answer })}
        labelledBy={keyLabel} editing />
    </div>
    <div className="form-field">
      <label htmlFor={explanationId} className="form-label">Explanation shown after submission</label>
      <textarea id={explanationId} className="form-input" rows={2} maxLength={600} value={question.explanation || ""}
        onChange={(event) => patch({ explanation: event.target.value })} />
    </div>
  </div>;
}

function QuizDraft({ path, getContext, onUse, existing }) {
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const request = useRef(null);
  const inFlight = useRef(false);

  async function generate() {
    if (inFlight.current) return;
    const { lessonId, topic } = getContext();
    if (!lessonId && !topic) {
      setError("Choose a lesson or enter a quiz title.");
      return;
    }
    const signature = JSON.stringify({ lessonId, topic, regenerate: Boolean(draft) });
    if (request.current?.signature !== signature) {
      request.current = { signature, key: crypto.randomUUID() };
    }
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const { result } = await academyRequest(path.replace(/\/assignments(?:\/[^/]+)?$/, "/draft-quiz"), {
        method: "POST",
        body: { topic, lessonId, requestKey: request.current.key, regenerate: Boolean(draft) },
      });
      setDraft(result.questions);
      request.current = null;
    } catch (failure) {
      setError(portalErrorMessage(failure, "Claude quiz draft"));
    } finally {
      setBusy(false);
      inFlight.current = false;
    }
  }

  return <details className="academy-disclosure">
    <summary><span className="academy-quiz-inline"><Sparkles size={17} aria-hidden="true" /> Draft with Claude</span></summary>
    <div className="academy-quiz-fields">
      <div><button className="btn btn-outline" type="button" onClick={generate} disabled={busy}>
        {busy ? "Drafting…" : draft ? "Generate another draft" : "Generate questions"}
      </button></div>
      {error && <p className="text-error" role="alert">{error}</p>}
      {draft && <>
        <ol className="academy-quiz-draft-list">
          {draft.map(({ id, prompt }) => <li key={id}>{prompt}</li>)}
        </ol>
        <div><button className="btn btn-outline" type="button" disabled={busy} onClick={() => {
          onUse(draft);
          setDraft(null);
        }}>{existing ? "Replace questions with draft" : "Use draft questions"}</button></div>
      </>}
    </div>
  </details>;
}

export default function AcademyQuizBuilder({
  path, quiz, lessons = [], onSaved, convert = false, lessonId, topic, initialQuestions,
}) {
  const [questions, setQuestions] = useState(() => initialQuestions ?? quiz?.questions ?? Array.from({ length: QUESTION_COUNT }, newQuizQuestion));
  const [current, setCurrent] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const panel = useRef(null);
  const form = useRef(null);
  const disclosure = useRef(null);
  const errors = questions.map(questionIssue);
  const total = questions.reduce((sum, item) => sum + item.points, 0);
  const ready = errors.filter((item) => !item).length;
  const creating = !quiz && !convert;
  const title = initialQuestions ? "Review and edit quiz" : creating ? "Add quiz" : convert ? "Turn into a quiz" : "Edit quiz";
  const savingLock = useRef(false);

  function selectQuestion(index) {
    setCurrent(index);
    setError("");
    panel.current?.focus();
  }

  function balancePoints() {
    const points = Math.floor(QUIZ_POINTS / questions.length);
    const remainder = QUIZ_POINTS % questions.length;
    setQuestions((items) => items.map((item, index) => ({ ...item, points: points + (index < remainder ? 1 : 0) })));
    setError("");
  }

  async function save(event) {
    event.preventDefault();
    if (savingLock.current) return;
    if (errors.some(Boolean)) {
      const invalid = errors.findIndex(Boolean);
      selectQuestion(invalid);
      setError(errors[invalid]);
      return;
    }
    if (total !== QUIZ_POINTS) {
      setError("Adjust the question weights to total " + QUIZ_POINTS + " points.");
      return;
    }
    const details = Object.fromEntries(new FormData(event.currentTarget));
    const quizBody = { questions: questions.map(quizQuestionPayload) };
    savingLock.current = true;
    setSaving(true);
    setError("");
    try {
      const result = creating
        ? await academyRequest(path, { method: "POST", body: {
          title: details.title,
          instructions: details.instructions?.trim() || "Answer each question. Take your time and use your notes if you need them.",
          lessonId: details.lessonId || null,
          maxMarks: QUIZ_POINTS,
          quiz: quizBody,
        } })
        : await academyRequest(path + "/quiz", { method: "PUT", body: { ...quizBody, versionId: quiz?.id ?? null } });
      if (creating) {
        form.current?.reset();
        if (disclosure.current) disclosure.current.open = false;
        setQuestions(Array.from({ length: QUESTION_COUNT }, newQuizQuestion));
        setCurrent(0);
      }
      onSaved(result);
    } catch (failure) {
      setError(portalErrorMessage(failure, "quiz"));
    } finally {
      setSaving(false);
      savingLock.current = false;
    }
  }

  return <details ref={disclosure} className="academy-disclosure academy-quiz-builder" open={initialQuestions ? true : undefined}>
    <summary>{title}</summary>
    <form ref={form} className="academy-quiz-fields" onSubmit={save}>
      <fieldset className="academy-quiz-fields" disabled={saving}>
        {creating && <>
          <label className="form-field"><span className="form-label">Quiz title</span>
            <input className="form-input" name="title" required maxLength={160} defaultValue={initialQuestions ? topic : ""} />
          </label>
          {lessons.length > 0 && <label className="form-field">
            <span className="form-label">Lesson</span>
            <select className="form-input" name="lessonId" defaultValue={initialQuestions ? lessonId || "" : ""}>
              <option value="">Course quiz</option>
              {lessons.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>}
          <label className="form-field"><span className="form-label">Intro (optional)</span>
            <textarea className="form-input" name="instructions" rows={2} maxLength={1200} />
          </label>
        </>}
        {!initialQuestions && <QuizDraft path={path} existing={questions.some((question) => question.prompt.trim())}
          getContext={() => {
            const values = new FormData(form.current);
            return { lessonId: values.get("lessonId") || lessonId, topic: (values.get("title") || topic || "").trim() };
          }}
          onUse={(draft) => {
            setQuestions(draft);
            selectQuestion(0);
          }} />}
        <div className="academy-quiz-summary" role="status">
          <span className="academy-quiz-inline"><ListChecks size={18} aria-hidden="true" /> {ready} / {questions.length} ready</span>
          <strong>{total} / {QUIZ_POINTS} points</strong>
        </div>
        <div className="academy-quiz-inline">
          {questions.length < MAX_QUESTIONS && <button type="button" className="btn btn-outline" onClick={() => {
            setQuestions((items) => [...items, newQuizQuestion()]);
            selectQuestion(questions.length);
          }}><Plus size={17} aria-hidden="true" /> Add question</button>}
          {total !== QUIZ_POINTS && <button type="button" className="btn btn-outline" onClick={balancePoints}>Balance points</button>}
          {questions.length > QUESTION_COUNT && <button type="button" className="btn btn-outline academy-action-danger"
            onClick={() => {
              setQuestions((items) => items.filter((_, index) => index !== current));
              selectQuestion(Math.min(current, questions.length - 2));
            }}><Trash2 size={16} aria-hidden="true" /> Remove this question</button>}
        </div>
        <nav className="academy-quiz-steps" aria-label="Edit quiz question">
          {questions.map(({ id }, index) => <button key={id} type="button" aria-current={index === current ? "step" : undefined}
            aria-label={"Question " + (index + 1) + (errors[index] ? ", needs details" : ", ready")}
            onClick={() => selectQuestion(index)}>
            {index + 1}{!errors[index] && <CircleCheck size={12} aria-hidden="true" />}
          </button>)}
        </nav>
        <h5 ref={panel} tabIndex={-1}>Question {current + 1}</h5>
        <QuestionEditor key={questions[current].id} question={questions[current]} onQuestion={(next) =>
          setQuestions((items) => items.map((item, index) => current === index ? next : item))} />
        <div className="academy-quiz-actions">
          <button className="btn btn-outline" type="button" disabled={current === 0} onClick={() => selectQuestion(current - 1)}>
            <ChevronLeft size={17} aria-hidden="true" /> Previous
          </button>
          {current < questions.length - 1 && <button className="btn btn-outline" type="button" onClick={() => selectQuestion(current + 1)}>
            Next question <ChevronRight size={17} aria-hidden="true" />
          </button>}
        </div>
        {error && <p className="text-error" role="alert">{error}</p>}
        <div><button className="btn btn-primary" type="submit">{saving ? "Publishing…" : "Publish quiz"}</button></div>
      </fieldset>
    </form>
  </details>;
}

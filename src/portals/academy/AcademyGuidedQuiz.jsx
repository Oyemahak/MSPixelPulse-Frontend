import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, Lightbulb } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { displayQuizAnswer, isAnswered, mixChoices } from "./academyQuiz.js";
import AcademyQuizChoices, { QuizOptionIcon } from "./AcademyQuizChoices.jsx";
import "./academyQuiz.css";

// Staff previews check answers here, because nothing a preview does is saved or sent as a student answer.
function previewFeedback(question, answer) {
  const key = question.answer;
  const text = (value) => String(value).trim().toLocaleLowerCase();
  const correct = question.type === "short_answer" ? [key].flat().some((item) => text(item) === text(answer))
    : question.type === "matching" ? Object.entries(key ?? {}).every(([id, match]) => answer?.[id] === match)
      : question.type === "order" ? key.every((id, index) => id === answer?.[index])
        : Array.isArray(key) ? key.length === answer?.length && key.every((id) => answer.includes(id)) : key === answer;
  return { correct, correctAnswer: key, correctAnswerLabel: displayQuizAnswer(question, key), explanation: question.explanation,
    correctIcon: question.options?.find(({ id }) => id === key)?.icon };
}

function Questions({ quiz, path, preview, onFinished, onBack, onReload }) {
  const [questions] = useState(() => mixChoices(quiz.questions));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checks, setChecks] = useState({});
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [stale, setStale] = useState(false);
  const heading = useRef(null);
  const moved = useRef(false);
  const promptId = useId();
  const question = questions[current];
  const answer = answers[question.id];
  const check = checks[question.id];
  const feedback = check?.feedback;
  const answered = isAnswered(question, answer);
  const last = current === questions.length - 1;

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [current]);

  async function checkAnswer() {
    if (!answered || check?.pending) return;
    const id = question.id;
    if (preview) {
      setChecks((previous) => ({ ...previous, [id]: { feedback: previewFeedback(question, answer) } }));
      return;
    }
    setChecks((previous) => ({ ...previous, [id]: { pending: true } }));
    try {
      const result = await academyRequest(path + "/quiz/check", {
        method: "POST", body: { versionId: quiz.id, questionId: id, answer },
      });
      setChecks((previous) => ({ ...previous, [id]: { feedback: result.feedback } }));
    } catch (failure) {
      if (failure.status === 409) setStale(true);
      setChecks((previous) => ({ ...previous, [id]: { error: portalErrorMessage(failure, "answer") } }));
    }
  }

  async function proceed() {
    if (busy) return;
    if (!last) {
      moved.current = true;
      setCurrent(current + 1);
      return;
    }
    if (preview) {
      onFinished();
      return;
    }
    const submission = pending ?? { versionId: quiz.id, idempotencyKey: crypto.randomUUID(), answers };
    setPending(submission);
    setBusy(true);
    setError("");
    try {
      await academyRequest(path + "/quiz/attempts", { method: "POST", body: submission });
      onFinished();
    } catch (failure) {
      if (failure.status === 409) setStale(true);
      if (failure.status === 400) setPending(null);
      setError(portalErrorMessage(failure, "quiz"));
      setBusy(false);
    }
  }

  const hint = feedback ? (last ? "That was the last question. Well done." : "You’re doing well.")
    : answered ? "When you’re ready, check your answer."
      : last ? "Just one more question." : current === 0 ? "Let’s see what you remember. Take your time." : "Take your time. There is no rush.";

  return <section className="academy-guided-quiz" aria-label="Quick quiz">
    <header className="academy-guided-quiz-head">
      <p>Question {current + 1} of {questions.length}</p>
      <ol aria-hidden="true">{questions.map(({ id }, index) => <li key={id}
        data-state={checks[id]?.feedback ? "done" : index === current ? "now" : undefined} />)}</ol>
    </header>
    <h4 id={promptId} tabIndex={-1} ref={heading}>{question.prompt}</h4>
    {question.imageUrl && <img className="academy-quiz-image" src={question.imageUrl} alt={question.imageAlt} referrerPolicy="no-referrer" />}
    <div className="academy-guided-choices" inert={feedback ? true : undefined}
      data-icons={question.options?.some(({ icon }) => icon) || undefined}>
      <AcademyQuizChoices key={question.id} question={question} answer={answer} labelledBy={promptId} feedback={feedback}
        onAnswer={(value) => {
          setAnswers((previous) => ({ ...previous, [question.id]: value }));
          if (check?.error) setChecks((previous) => ({ ...previous, [question.id]: undefined }));
        }} />
    </div>
    <div className="academy-guided-live" aria-live="polite" aria-atomic="true">
      {feedback && <div className="academy-guided-answer" data-correct={feedback.correct}>
        <span className="academy-guided-answer-mark" aria-hidden="true">
          {feedback.correct ? <Check size={22} strokeWidth={2.6} /> : <Lightbulb size={21} />}
        </span>
        <div>
          <strong>{feedback.correct ? "That’s right!" : "Good try!"}</strong>
          {!feedback.correct && <p className="academy-guided-answer-key">The answer is <b>{feedback.correctAnswerLabel}</b>.</p>}
          {feedback.explanation && <p>{feedback.explanation}</p>}
        </div>
        {feedback.correctIcon && <span className="academy-guided-answer-picture" aria-hidden="true"><QuizOptionIcon name={feedback.correctIcon} /></span>}
      </div>}
      {check?.error && <p className="text-error">{check.error}</p>}
      {error && <p className="text-error">{error}</p>}
    </div>
    <div className="academy-guided-quiz-actions">
      {stale ? <button type="button" className="btn btn-primary" onClick={onReload}>Open the latest quiz</button> : <>
        {current === 0 && !feedback && onBack && <button type="button" className="btn btn-outline" onClick={onBack}>
          <ChevronLeft size={18} aria-hidden="true" /> Back to my lesson
        </button>}
        {feedback ? <button key="continue" type="button" className="btn btn-primary academy-action-success academy-guided-main academy-pulse"
          disabled={busy} onClick={proceed}>
          {busy ? "Saving…" : pending ? "Try again" : last ? "Finish my quiz" : "Continue"} <ArrowRight size={19} aria-hidden="true" />
        </button> : <button key={"check" + answered} type="button" className={"btn btn-primary academy-guided-main" + (answered ? " academy-pulse" : "")}
          disabled={!answered || check?.pending} onClick={checkAnswer}>
          {check?.pending ? "Checking…" : "Check My Answer"}
        </button>}
      </>}
    </div>
    <p className="academy-guided-hint">{hint}</p>
  </section>;
}

// The friendly quiz of a guided lesson: one question at a time, an answer check, then a kind explanation.
// Marks are never shown. preview lets staff walk through it without saving anything.
export default function AcademyGuidedQuiz({ path, preview = false, onFinished, onBack }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    academyRequest(path + "/quiz").then((response) => { if (active) setData(response); })
      .catch((failure) => { if (active) setError(portalErrorMessage(failure, "quiz")); });
    return () => { active = false; };
  }, [path, version]);

  function reload() {
    setData(null);
    setError("");
    setVersion((value) => value + 1);
  }

  if (error) return <div className="academy-guided-quiz">
    <p className="text-error" role="alert">{error}</p>
    <div><button type="button" className="btn btn-outline" onClick={reload}>Try again</button></div>
  </div>;
  if (!data) return <p role="status">Opening your quiz…</p>;
  if (!data.quiz?.questions?.length) return <div className="academy-guided-quiz">
    <p>Your quiz is being prepared. Please check again soon.</p>
    {onBack && <div><button type="button" className="btn btn-outline" onClick={onBack}><ChevronLeft size={18} aria-hidden="true" /> Back to my lesson</button></div>}
  </div>;
  return <Questions key={data.quiz.id + ":" + version} quiz={data.quiz} path={path} preview={preview}
    onFinished={onFinished} onBack={onBack} onReload={reload} />;
}

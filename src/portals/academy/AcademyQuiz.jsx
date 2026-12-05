import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CircleCheck, CircleX, ClipboardList, RotateCcw } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { displayQuizAnswer, isAnswered, questionTypes } from "./academyQuiz.js";
import AcademyQuizChoices from "./AcademyQuizChoices.jsx";
import AcademyQuizBuilder from "./AcademyQuizBuilder.jsx";
import "./academyQuiz.css";

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [next[index], next[swap]] = [next[swap], next[index]];
  }
  return next;
}

function mixChoices(questions) {
  return questions.map((question) => {
    if (question.type === "matching") return { ...question, matches: shuffle(question.matches) };
    if (!question.options || question.type === "true_false") return question;
    return { ...question, options: shuffle(question.options) };
  });
}

function AttemptFeedback({ attempt, quiz }) {
  return <ol className="academy-quiz-feedback">
    {(attempt.feedback ?? []).map((feedback, index) => {
      const original = attempt.versionId === quiz?.id
        ? quiz?.questions.find(({ id }) => id === feedback.questionId) : null;
      const answerLabel = feedback.correctAnswerLabel || (original && displayQuizAnswer(original, feedback.correctAnswer));
      const entered = feedback.submittedAnswerLabel || (original && displayQuizAnswer(original, attempt.answers?.[feedback.questionId]));
      return <li key={feedback.questionId}>
        <p className="academy-quiz-feedback-title">
          {feedback.correct
            ? <CircleCheck size={17} aria-hidden="true" />
            : <CircleX size={17} aria-hidden="true" />}
          <strong>{feedback.correct ? "Correct" : "Review"} · {feedback.earnedPoints} / {feedback.points ?? original?.points ?? "?"} pts</strong>
        </p>
        <p>{feedback.prompt || original?.prompt || "Question " + (index + 1)}</p>
        {entered && !feedback.correct && <p><strong>Your answer</strong> · {entered}</p>}
        {answerLabel && !feedback.correct && <p><strong>Correct answer</strong> · {answerLabel}</p>}
        {feedback.explanation && <p>{feedback.explanation}</p>}
      </li>;
    })}
  </ol>;
}

function AttemptHistory({ attempts, quiz, names, hideAttempt }) {
  const visible = attempts.filter(({ id }) => id !== hideAttempt);
  if (!visible.length) return null;
  return <details className="academy-disclosure">
    <summary>{names ? "Student results" : "Earlier attempts"} ({visible.length})</summary>
    <ul className="academy-quiz-history">
      {visible.map((attempt) => <li key={attempt.id}>
        <details className="academy-disclosure">
          <summary>
            {names && (names.get(attempt.studentId) || "Student") + " · "}
            Attempt {attempt.attemptNumber} · {attempt.score} / {attempt.totalPoints}
            {attempt.submittedAt && " · " + new Date(attempt.submittedAt).toLocaleDateString()}
          </summary>
          <AttemptFeedback attempt={attempt} quiz={quiz} />
        </details>
      </li>)}
    </ul>
  </details>;
}

function QuizResult({ attempt, quiz, onRetry, resultHeading }) {
  return <div className="academy-quiz-fields">
    <div className="academy-quiz-result">
      <CircleCheck size={30} aria-hidden="true" />
      <div>
        <h5 tabIndex={-1} ref={resultHeading}>Quiz complete</h5>
        <strong className="academy-quiz-score">{attempt.score} / {attempt.totalPoints} points</strong>
      </div>
      <button type="button" className="btn btn-outline" onClick={onRetry}>
        <RotateCcw size={16} aria-hidden="true" /> Try again
      </button>
    </div>
    <AttemptFeedback attempt={attempt} quiz={quiz} />
  </div>;
}

function QuizPlayer({ quiz, attempts: savedAttempts, path, onCompleted, onReload }) {
  const [questions, setQuestions] = useState(() => mixChoices(quiz.questions));
  const [attempts, setAttempts] = useState(savedAttempts);
  const [result, setResult] = useState(savedAttempts[0] ?? null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewing, setReviewing] = useState(false);
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState(false);
  const [stale, setStale] = useState(false);
  const [error, setError] = useState("");
  const newAttemptHeading = useRef(null);
  const reviewHeading = useRef(null);
  const resultHeading = useRef(null);
  const moving = useRef(null);
  const submitting = useRef(false);
  const promptId = useId();
  const question = questions[current];
  const completed = questions.filter((item) => isAnswered(item, answers[item.id])).length;
  const focus = moving.current;

  useEffect(() => {
    if (focus === "question") newAttemptHeading.current?.focus();
    if (focus === "review") reviewHeading.current?.focus();
    if (focus === "result") resultHeading.current?.focus();
    moving.current = null;
  }, [current, reviewing, result, focus]);

  function go(index) {
    if (current !== index || reviewing) moving.current = "question";
    setCurrent(index);
    setReviewing(false);
    setError("");
  }

  function retry() {
    moving.current = "question";
    setQuestions(mixChoices(quiz.questions));
    setAnswers({});
    setPending(null);
    setResult(null);
    setStale(false);
    setError("");
    setReviewing(false);
    setCurrent(0);
  }

  async function submit() {
    if (submitting.current || completed !== questions.length) return;
    const submission = pending ?? { versionId: quiz.id, idempotencyKey: crypto.randomUUID(), answers };
    submitting.current = true;
    setPending(submission);
    setBusy(true);
    setError("");
    try {
      const { attempt } = await academyRequest(path + "/quiz/attempts", { method: "POST", body: submission });
      setAttempts((previous) => [attempt, ...previous.filter(({ id }) => id !== attempt.id)]);
      setResult(attempt);
      moving.current = "result";
      setPending(null);
      onCompleted();
    } catch (failure) {
      if (failure.status === 409) setStale(true);
      if (failure.status === 400) setPending(null);
      setError(portalErrorMessage(failure, "quiz attempt"));
    } finally {
      setBusy(false);
      submitting.current = false;
    }
  }

  if (result) return <>
    <QuizResult attempt={result} quiz={quiz} onRetry={retry} resultHeading={resultHeading} />
    <AttemptHistory attempts={attempts} quiz={quiz} hideAttempt={result.id} />
  </>;

  return <div className="academy-quiz-fields">
    <div className="academy-quiz-summary">
      <span className="academy-quiz-inline"><ClipboardList size={18} aria-hidden="true" /> {completed} / {questions.length} answered</span>
      {!reviewing && <strong>{question.points} pts</strong>}
      <progress aria-label="Questions answered" value={completed} max={questions.length} />
    </div>
    {reviewing ? <div className="academy-quiz-fields">
      <h5 tabIndex={-1} ref={reviewHeading}>Review your answers</h5>
      <ol className="academy-quiz-review">
        {questions.map((item, index) => {
          const answer = isAnswered(item, answers[item.id]) ? displayQuizAnswer(item, answers[item.id]) : "";
          return <li key={item.id}>
            <button className="academy-quiz-review-link" type="button" disabled={Boolean(pending)} onClick={() => go(index)}
              aria-label={"Review question " + (index + 1) + " " + item.prompt}>
              <span>{index + 1}. {item.prompt}</span>
              <small>{answer || "Unanswered"}</small>
            </button>
          </li>;
        })}
      </ol>
      {error && <p className="text-error" role="alert">{error}</p>}
      {stale ? <div><button type="button" className="btn btn-primary" onClick={onReload}>Reload quiz</button></div>
        : <div className="academy-quiz-actions">
          <button type="button" className="btn btn-outline" disabled={Boolean(pending)} onClick={() => go(current)}>
            <ChevronLeft size={17} aria-hidden="true" /> Back to questions
          </button>
          <button type="button" className="btn btn-primary" disabled={busy || completed !== questions.length} onClick={submit}>
            {busy ? "Submitting…" : pending ? "Retry submission" : "Submit quiz"}
          </button>
        </div>}
      {completed !== questions.length && <p>Answer every question before submitting.</p>}
    </div> : <>
      <div className="academy-quiz-question">
        <p className="academy-quiz-type">Question {current + 1} of {questions.length} · {questionTypes[question.type]}</p>
        <h5 id={promptId} ref={newAttemptHeading} tabIndex={-1}>{question.prompt}</h5>
        {question.imageUrl && <img className="academy-quiz-image" src={question.imageUrl} alt={question.imageAlt} referrerPolicy="no-referrer" />}
        <AcademyQuizChoices key={question.id} question={question} answer={answers[question.id]} labelledBy={promptId}
          onAnswer={(answer) => setAnswers((items) => ({ ...items, [question.id]: answer }))} />
      </div>
      <div className="academy-quiz-actions">
        <button type="button" className="btn btn-outline" disabled={!current} onClick={() => go(current - 1)}>
          <ChevronLeft size={17} aria-hidden="true" /> Back
        </button>
        {current < questions.length - 1
          ? <button type="button" className="btn btn-primary" onClick={() => go(current + 1)}>Next <ChevronRight size={17} aria-hidden="true" /></button>
          : <button type="button" className="btn btn-primary" onClick={() => {
            moving.current = "review";
            setReviewing(true);
          }}>Review answers</button>}
      </div>
    </>}
    <AttemptHistory attempts={attempts} quiz={quiz} />
  </div>;
}

export default function AcademyQuiz({ path, student, names, lessonId, topic, onCompleted, onSaved }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loadVersion, setLoadVersion] = useState(0);

  useEffect(() => {
    let active = true;
    academyRequest(path + "/quiz").then((response) => {
      if (active) setData(response);
    }).catch((failure) => {
      if (active) setError(portalErrorMessage(failure, "quiz"));
    });
    return () => { active = false; };
  }, [path, loadVersion]);

  function reload() {
    setData(null);
    setError("");
    setLoadVersion((version) => version + 1);
  }

  if (error) return <div className="academy-quiz-fields">
    <p className="text-error" role="alert">{error}</p>
    <div><button type="button" className="btn btn-outline" onClick={reload}>Retry quiz</button></div>
  </div>;
  if (!data) return <p role="status">Loading quiz…</p>;
  const { quiz, attempts = [] } = data;
  if (!quiz) return <p>No quiz available yet.</p>;
  if (student) return <QuizPlayer key={quiz.id} quiz={quiz} attempts={attempts} path={path} onCompleted={onCompleted} onReload={reload} />;
  return <div className="academy-quiz-fields">
    <p>{quiz.questions.length} questions · 100 points</p>
    <AcademyQuizBuilder path={path} quiz={quiz} lessonId={lessonId} topic={topic} onSaved={onSaved} />
    <AttemptHistory attempts={attempts} quiz={quiz} names={names} />
  </div>;
}

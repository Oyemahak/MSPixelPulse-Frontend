import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, CircleCheck, CircleX, ClipboardList, Lightbulb, RotateCcw } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { displayQuizAnswer, isAnswered, questionTypes } from "./academyQuiz.js";
import AcademyQuizChoices, { QuizOptionIcon } from "./AcademyQuizChoices.jsx";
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

function AttemptFeedback({ attempt, quiz, staff = false }) {
  const originals = new Map(quiz && attempt.versionId === quiz.id ? quiz.questions.map((question) => [question.id, question]) : []);
  return <ol className="academy-quiz-feedback" aria-label="Question feedback">
    {(attempt.feedback ?? []).map((feedback, index) => {
      const original = originals.get(feedback.questionId);
      const enteredValue = attempt.answers?.[feedback.questionId];
      const answerLabel = feedback.correctAnswerLabel || (original && displayQuizAnswer(original, feedback.correctAnswer));
      const entered = feedback.submittedAnswerLabel || (original && displayQuizAnswer(original, enteredValue));
      const enteredIcon = feedback.submittedIcon || original?.options?.find(({ id }) => id === enteredValue)?.icon;
      const correctIcon = feedback.correctIcon || original?.options?.find(({ id }) => id === feedback.correctAnswer)?.icon;
      const imageUrl = feedback.imageUrl || original?.imageUrl;
      const imageAlt = feedback.imageAlt || original?.imageAlt;
      const points = feedback.points ?? original?.points;
      const status = feedback.correct ? "Correct" : attempt.completionOnly ? "Not quite" : "Incorrect";
      return <li key={feedback.questionId} className="academy-quiz-feedback-card" data-correct={feedback.correct}>
        <header className="academy-quiz-feedback-meta">
          <span>Question {index + 1}</span>
          <span className="academy-quiz-feedback-status">
            {feedback.correct ? <CircleCheck size={17} aria-hidden="true" /> : <CircleX size={17} aria-hidden="true" />}
            {status}
          </span>
          {points != null && <span>{feedback.earnedPoints} / {points} pts</span>}
        </header>
        {Boolean(feedback.prompt || original?.prompt) && <h6>{feedback.prompt || original.prompt}</h6>}
        {imageUrl && imageAlt && <img className="academy-quiz-image" src={imageUrl} alt={imageAlt} loading="lazy" referrerPolicy="no-referrer" />}
        {(entered || answerLabel) && <dl className="academy-quiz-feedback-answers">
          {entered && <div><dt>{staff ? "Selected answer" : "Your answer"}</dt>
            <dd>{enteredIcon && <QuizOptionIcon name={enteredIcon} />}{entered}</dd></div>}
          {answerLabel && <div><dt>Correct answer</dt>
            <dd>{correctIcon && <QuizOptionIcon name={correctIcon} />}{answerLabel}</dd></div>}
        </dl>}
        {feedback.explanation && <div className="academy-quiz-explanation">
          <Lightbulb size={18} aria-hidden="true" />
          <div><strong>Why this answer</strong><p>{feedback.explanation}</p></div>
        </div>}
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
            Attempt {attempt.attemptNumber} · {attempt.completionOnly ? "Completed" : attempt.score + " / " + attempt.totalPoints}
            {names && !attempt.completionOnly && " · " + Math.round((attempt.score / attempt.totalPoints) * 100) + "%"}
            {attempt.submittedAt && " · " + new Date(attempt.submittedAt).toLocaleDateString()}
          </summary>
          <AttemptFeedback attempt={attempt} quiz={quiz} staff={Boolean(names)} />
        </details>
      </li>)}
    </ul>
  </details>;
}

function QuizResult({ attempt, quiz, onRetry, resultHeading, continueTo }) {
  const answered = attempt.feedback?.length ?? 0;
  const correct = attempt.feedback?.filter((item) => item.correct).length ?? 0;
  return <div className="academy-quiz-fields">
    <div className="academy-quiz-result">
      <CircleCheck size={30} aria-hidden="true" />
      <div>
        <h5 tabIndex={-1} ref={resultHeading}>{attempt.completionOnly ? "Well done! You have completed today\u2019s revision." : "Quiz complete"}</h5>
        {attempt.completionOnly ? <p className="academy-quiz-result-count">Look through the answers below whenever you like. The next lesson is now open.</p> : <>
          <strong className="academy-quiz-score">{attempt.score} / {attempt.totalPoints} points</strong>
          {answered > 0 && <p className="academy-quiz-result-count">{correct} of {answered} correct</p>}
        </>}
      </div>
      <nav className="academy-quiz-result-actions" aria-label="After the quiz">
        {continueTo && <Link className="btn btn-primary" to={continueTo}>
          Continue learning <ArrowRight size={17} aria-hidden="true" />
        </Link>}
        <button type="button" className="btn btn-outline" onClick={onRetry}>
          <RotateCcw size={16} aria-hidden="true" /> Try again
        </button>
      </nav>
    </div>
    <AttemptFeedback attempt={attempt} quiz={quiz} />
  </div>;
}

const immediateTypes = new Set(["single_choice", "true_false", "image_choice"]);

function QuizPlayer({ quiz, attempts: savedAttempts, path, onCompleted, onReload, continueTo }) {
  const [questions, setQuestions] = useState(() => mixChoices(quiz.questions));
  const [attempts, setAttempts] = useState(savedAttempts);
  const [result, setResult] = useState(savedAttempts[0] ?? null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checks, setChecks] = useState({});
  const [reviewing, setReviewing] = useState(false);
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState(false);
  const [stale, setStale] = useState(false);
  const [error, setError] = useState("");
  const newAttemptHeading = useRef(null);
  const reviewHeading = useRef(null);
  const resultHeading = useRef(null);
  const moving = useRef(result ? "result" : "question");
  const submitting = useRef(false);
  const checkRequests = useRef(new Map());
  const promptId = useId();
  const question = questions[current];
  const selectedAnswer = answers[question.id];
  const check = checks[question.id];
  const immediate = immediateTypes.has(question.type);
  const completed = questions.filter((item) => isAnswered(item, answers[item.id])).length;
  useEffect(() => {
    const focus = moving.current;
    const target = { question: newAttemptHeading, review: reviewHeading, result: resultHeading }[focus]?.current;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
    moving.current = null;
  }, [current, reviewing, result]);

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
    checkRequests.current.clear();
    setChecks({});
    setPending(null);
    setResult(null);
    setStale(false);
    setError("");
    setReviewing(false);
    setCurrent(0);
  }

  async function checkAnswer(answer) {
    if (!isAnswered(question, answer)) return;
    const id = question.id;
    const request = Symbol();
    checkRequests.current.set(id, request);
    setChecks((previous) => ({ ...previous, [id]: { pending: true } }));
    try {
      const { feedback } = await academyRequest(path + "/quiz/check", {
        method: "POST", body: { versionId: quiz.id, questionId: id, answer },
      });
      if (checkRequests.current.get(id) === request) setChecks((previous) => ({ ...previous, [id]: { feedback } }));
    } catch (failure) {
      if (checkRequests.current.get(id) === request) setChecks((previous) => ({ ...previous, [id]: {
        error: portalErrorMessage(failure, "answer feedback"), stale: failure.status === 409,
      } }));
    } finally {
      if (checkRequests.current.get(id) === request) checkRequests.current.delete(id);
    }
  }

  function answerQuestion(answer) {
    setAnswers((previous) => ({ ...previous, [question.id]: answer }));
    if (immediate) void checkAnswer(answer);
    else {
      checkRequests.current.delete(question.id);
      setChecks((previous) => ({ ...previous, [question.id]: undefined }));
    }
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
    <QuizResult attempt={result} quiz={quiz} onRetry={retry} resultHeading={resultHeading} continueTo={continueTo} />
    <AttemptHistory attempts={attempts} quiz={quiz} hideAttempt={result.id} />
  </>;

  return <div className="academy-quiz-fields">
    <div className="academy-quiz-summary">
      <span className="academy-quiz-inline"><ClipboardList size={18} aria-hidden="true" /> {completed} / {questions.length} answered</span>
      {!reviewing && question.points != null && <strong>{question.points} pts</strong>}
      <progress aria-label="Questions answered" value={completed} max={questions.length} />
    </div>
    {reviewing ? <div className="academy-quiz-fields">
      <h5 className="academy-quiz-review-heading" tabIndex={-1} ref={reviewHeading}>Review your answers</h5>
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
          <button type="button" className="btn btn-primary academy-action-success" disabled={busy || completed !== questions.length} onClick={submit}>
            {busy ? "Finishing…" : pending ? "Try again" : quiz.completionOnly ? "Finish revision" : "Submit quiz"}
          </button>
        </div>}
      {completed !== questions.length && <p>Answer every question before submitting.</p>}
    </div> : <>
      <div className="academy-quiz-question">
        <p className="academy-quiz-type">Question {current + 1} of {questions.length} · {questionTypes[question.type]}</p>
        <h5 id={promptId} ref={newAttemptHeading} tabIndex={-1}>{question.prompt}</h5>
        {question.imageUrl && <img className="academy-quiz-image" src={question.imageUrl} alt={question.imageAlt} referrerPolicy="no-referrer" />}
        <AcademyQuizChoices key={question.id} question={question} answer={selectedAnswer} labelledBy={promptId}
          feedback={check?.feedback} onAnswer={answerQuestion} />
        {!immediate && !check && isAnswered(question, selectedAnswer) && <div>
          <button type="button" className="btn btn-outline academy-tone-review" onClick={() => checkAnswer(selectedAnswer)}>Check answer</button>
        </div>}
        <div className="academy-quiz-live" aria-live="polite" aria-atomic="true">
          {check?.pending && <p className="academy-quiz-type">Checking answer…</p>}
          {check?.feedback && <div className="academy-quiz-instant" data-correct={check.feedback.correct}>
            {check.feedback.correct ? <CircleCheck size={20} aria-hidden="true" /> : <CircleX size={20} aria-hidden="true" />}
            <div>
              <strong>{check.feedback.correct ? "Correct" : quiz.completionOnly ? "Not quite" : "Incorrect"}</strong>
              {!check.feedback.correct && <p>Correct answer: {check.feedback.correctAnswerLabel}</p>}
              {check.feedback.explanation && <p>{check.feedback.explanation}</p>}
            </div>
          </div>}
          {check?.error && <div className="stack">
            <p className="text-error">{check.error}</p>
            <button type="button" className="btn btn-outline"
              onClick={check.stale ? onReload : () => checkAnswer(selectedAnswer)}>{check.stale ? "Reload quiz" : "Try checking again"}</button>
          </div>}
        </div>
      </div>
      <div className="academy-quiz-actions">
        <button type="button" className="btn btn-outline" disabled={!current} onClick={() => go(current - 1)}>
          <ChevronLeft size={17} aria-hidden="true" /> Back
        </button>
        {current < questions.length - 1
          ? <button type="button" className="btn btn-primary" onClick={() => go(current + 1)}>Next <ChevronRight size={17} aria-hidden="true" /></button>
          : <button type="button" className="btn btn-outline academy-tone-review" onClick={() => {
            moving.current = "review";
            setReviewing(true);
          }}>Review answers</button>}
      </div>
    </>}
    <AttemptHistory attempts={attempts} quiz={quiz} />
  </div>;
}

export default function AcademyQuiz({ path, student, names, lessonId, courseId, topic, onCompleted, onSaved, filterStudent }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loadVersion, setLoadVersion] = useState(0);

  useEffect(() => {
    let active = true;
    const query = !student && filterStudent ? "?" + new URLSearchParams({ student: filterStudent }) : "";
    academyRequest(path + "/quiz" + query).then((response) => {
      if (active) setData(response);
    }).catch((failure) => {
      if (active) setError(portalErrorMessage(failure, "quiz"));
    });
    return () => { active = false; };
  }, [path, loadVersion, student, filterStudent]);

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
  if (student) {
    const query = courseId && new URLSearchParams({ course: courseId, ...(lessonId && { after: lessonId }) });
    return <QuizPlayer key={quiz.id} quiz={quiz} attempts={attempts} path={path} onCompleted={onCompleted} onReload={reload}
      continueTo={query && "/student/learning?" + query} />;
  }
  return <div className="academy-quiz-fields">
    <p>{quiz.questions.length} questions · 100 points</p>
    <AcademyQuizBuilder path={path} quiz={quiz} lessonId={lessonId} topic={topic} onSaved={onSaved} />
    {!attempts.length && <p>No quiz attempts yet.</p>}
    <AttemptHistory attempts={attempts} quiz={quiz} names={names} />
  </div>;
}

import { useId } from "react";
import {
  Accessibility, Calendar, Circle, Crop, Diamond, Folder, Image, Layers, Layout, ListChecks,
  MapPin, MousePointer2, Navigation, Palette, Paperclip, Pencil, Play, ScanLine, Share,
  Shield, Sparkles, Square, Table, Triangle, Type,
} from "lucide-react";
import { quizOptions, setOrderedValue } from "./academyQuiz.js";
import AcademyIcon from "./AcademyIcon.jsx";
import { useAcademyImages } from "./academyImages.js";

const optionIcons = {
  palette: Palette,
  type: Type,
  image: Image,
  layers: Layers,
  "mouse-pointer": MousePointer2,
  layout: Layout,
  pencil: Pencil,
  accessibility: Accessibility,
  folder: Folder,
  play: Play,
  square: Square,
  circle: Circle,
  triangle: Triangle,
  diamond: Diamond,
  share: Share,
  calendar: Calendar,
  "list-checks": ListChecks,
  "scan-line": ScanLine,
  crop: Crop,
  paperclip: Paperclip,
  table: Table,
  "map-pin": MapPin,
  navigation: Navigation,
  shield: Shield,
  sparkles: Sparkles,
};

// Quiz answers may use the quiz symbols above or any picture from the Academy visual library (for example the Finder icon).
export function QuizOptionIcon({ name }) {
  const picture = useAcademyImages()[name];
  const Icon = optionIcons[name];
  return Icon && !picture ? <Icon aria-hidden="true" size={23} focusable="false" /> : <AcademyIcon name={name} size={20} />;
}

export default function AcademyQuizChoices({ question, answer, onAnswer, editing = false, labelledBy, feedback }) {
  const name = useId();
  const options = quizOptions(question);
  if (question.type === "short_answer") {
    return <div className="form-field">
      <label htmlFor={name} className="form-label">{editing ? "Accepted answers (one per line)" : "Your answer"}</label>
      {editing ? <textarea id={name} className="form-input" maxLength={1447} rows={3}
        value={Array.isArray(answer) ? answer.join("\n") : answer ?? ""} onChange={(event) => onAnswer(event.target.value)} />
        : <input id={name} className="form-input" maxLength={180} value={answer ?? ""} onChange={(event) => onAnswer(event.target.value)} />}
    </div>;
  }
  if (question.type === "order") {
    return <div className="academy-quiz-fields" aria-labelledby={labelledBy}>
      {options.map(({ id }, index) => <div className="form-field" key={id}>
        <label className="form-label" htmlFor={name + "-position-" + index}>Position {index + 1}</label>
        <select id={name + "-position-" + index} className="form-input" value={answer?.[index] || ""}
          onChange={(event) => onAnswer(setOrderedValue(answer, index, event.target.value))}>
          <option value="">Choose an item</option>
          {options.map((option, optionIndex) => <option key={option.id} value={option.id}
            disabled={(answer ?? []).some((item, position) => option.id === item && position !== index)}>
            {option.label || "Item " + (optionIndex + 1)}
          </option>)}
        </select>
      </div>)}
    </div>;
  }
  if (question.type === "matching") {
    return <div className="academy-quiz-fields" aria-labelledby={labelledBy}>
      {options.map(({ id, label }, index) => <div className="form-field" key={id}>
        <label className="form-label" htmlFor={name + "-match-" + index}>{label || "Item " + (index + 1)}</label>
        <select id={name + "-match-" + index} className="form-input" value={answer?.[id] || ""}
          onChange={(event) => onAnswer({ ...answer, [id]: event.target.value })}>
          <option value="">Choose a match</option>
          {(question.matches ?? []).map((option, optionIndex) => <option key={option.id} value={option.id}
            disabled={Object.entries(answer ?? {}).some(([key, value]) => key !== id && value === option.id)}>
            {option.label || "Match " + (optionIndex + 1)}
          </option>)}
        </select>
      </div>)}
    </div>;
  }
  const multi = question.type === "multiple_choice";
  return <fieldset className="academy-quiz-choices" aria-labelledby={labelledBy}>
    <legend className="sr-only">{multi ? "Choose all that apply" : "Choose one answer"}</legend>
    {options.map(({ id, label, icon }, index) => {
      const checked = multi ? (answer ?? []).includes(id) : answer === id;
      const correct = feedback && (multi ? feedback.correctAnswer?.includes(id) : feedback.correctAnswer === id);
      return <label key={id} className="academy-quiz-choice" data-check={correct ? "correct" : feedback && checked ? "incorrect" : undefined}>
        <input type={multi ? "checkbox" : "radio"} name={name} value={id} checked={checked}
          onChange={(event) => {
            if (!multi) onAnswer(id);
            else onAnswer(event.target.checked ? [...(answer ?? []), id] : answer.filter((item) => item !== id));
          }} />
        {icon && <QuizOptionIcon name={icon} />}
        <span>{label || "Option " + (index + 1)}</span>
        {correct && <small className="academy-quiz-choice-status">Correct</small>}
      </label>;
    })}
  </fieldset>;
}

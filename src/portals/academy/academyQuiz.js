export const QUESTION_COUNT = 10;
export const MAX_QUESTIONS = 15;
export const QUIZ_POINTS = 100;
export const MAX_OPTIONS = 8;

export const questionTypes = {
  single_choice: "One answer",
  multiple_choice: "Multiple answers",
  true_false: "True or false",
  image_choice: "Image or icon",
  order: "Put in order",
  matching: "Match pairs",
  short_answer: "Short answer",
};

export const trueFalseOptions = [
  { id: "true", label: "True" },
  { id: "false", label: "False" },
];

export const iconNames = {
  palette: "Palette",
  type: "Type",
  image: "Image",
  layers: "Layers",
  "mouse-pointer": "Pointer",
  layout: "Layout",
  pencil: "Pencil",
  accessibility: "Accessibility",
  folder: "Folder",
  play: "Play",
  square: "Square",
  circle: "Circle",
  triangle: "Triangle",
  diamond: "Diamond",
  share: "Share",
  calendar: "Calendar",
  "list-checks": "Checklist",
  "scan-line": "Scan",
  crop: "Crop",
  paperclip: "Attachment",
  table: "Table",
  "map-pin": "Map pin",
  navigation: "Navigation",
  shield: "Shield",
  sparkles: "Sparkles",
};

export function quizOptions(question) {
  return question.type === "true_false" ? trueFalseOptions : question.options ?? [];
}

export function newOption() {
  return { id: crypto.randomUUID(), label: "" };
}

export function newQuizQuestion() {
  return {
    id: crypto.randomUUID(),
    type: "single_choice",
    prompt: "",
    points: QUIZ_POINTS / QUESTION_COUNT,
    options: [newOption(), newOption()],
    matches: [],
    imageUrl: "",
    imageAlt: "",
    answer: "",
    explanation: "",
  };
}

export function questionWithType(question, type) {
  return {
    ...question,
    type,
    options: [newOption(), newOption()],
    matches: type === "matching" ? [newOption(), newOption()] : [],
    imageUrl: "",
    imageAlt: "",
    answer: type === "multiple_choice" || type === "order" ? [] : type === "matching" ? {} : "",
  };
}

export function isAnswered(question, answer) {
  const options = quizOptions(question);
  switch (question.type) {
    case "short_answer":
      return typeof answer === "string" && Boolean(answer.trim());
    case "order":
      return Array.isArray(answer) && answer.length === options.length
        && options.every(({ id }) => answer.includes(id));
    case "matching":
      return answer && options.every(({ id }) => question.matches?.some((match) => match.id === answer[id]))
        && new Set(Object.values(answer)).size === options.length;
    case "multiple_choice":
      return Array.isArray(answer) && answer.length > 0
        && answer.every((id) => options.some((option) => option.id === id));
    default:
      return options.some(({ id }) => id === answer);
  }
}

function safeImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function questionIssue(question) {
  if (!question.prompt.trim()) return "Enter the question.";
  if (!Number.isInteger(question.points) || question.points < 1 || question.points > QUIZ_POINTS) return "Use a whole number between 1 and 100.";
  const options = quizOptions(question);
  if (question.type !== "short_answer" && options.some(({ label }) => !label.trim())) return "Name every answer option.";
  if (question.type === "matching" && question.matches.some(({ label }) => !label.trim())) return "Name every matching option.";
  if (question.type === "image_choice") {
    if (question.imageUrl?.trim()) {
      if (!safeImageUrl(question.imageUrl.trim())) return "Use an HTTPS image link.";
      if (!question.imageAlt?.trim()) return "Describe the image for students using a screen reader.";
    } else if (!options.some(({ icon }) => icon)) return "Add an image link or at least one icon.";
  }
  const shortKey = question.type === "short_answer"
    ? (Array.isArray(question.answer) ? question.answer : question.answer.split("\n")).some((item) => item.trim())
    : false;
  if (!(shortKey || isAnswered(question, question.answer))) return "Set the complete answer key.";
  if (!question.explanation?.trim()) return "Explain the correct answer.";
  if (shortKey) {
    const accepted = (Array.isArray(question.answer) ? question.answer : question.answer.split("\n"))
      .map((item) => item.trim()).filter(Boolean);
    if (accepted.length > 8 || accepted.some((item) => item.length > 180)) {
      return "Use up to eight accepted answers with 180 characters each.";
    }
  }
  return "";
}

export function quizQuestionPayload(question) {
  const { id, type, points, prompt, explanation, answer } = question;
  const result = { id, type, points, prompt: prompt.trim(), explanation: explanation?.trim() || "", answer };
  if (type !== "short_answer" && type !== "true_false") {
    result.options = quizOptions(question).map(({ label, id, icon }) => ({
      id, label: label.trim(), ...(type === "image_choice" && icon ? { icon } : {}),
    }));
  }
  if (type === "matching") result.matches = question.matches.map(({ id, label }) => ({ id, label: label.trim() }));
  if (type === "image_choice" && question.imageUrl?.trim()) {
    result.imageUrl = question.imageUrl.trim();
    result.imageAlt = question.imageAlt.trim();
  }
  if (type === "short_answer") {
    result.answer = (Array.isArray(answer) ? answer : answer.split("\n")).map((item) => item.trim()).filter(Boolean);
  }
  return result;
}

export function displayQuizAnswer(question, answer) {
  if (typeof answer === "string" && question.type === "short_answer") return answer;
  if (Array.isArray(answer) && question.type === "short_answer") return answer.join(" / ");
  const options = quizOptions(question);
  const optionLabel = (id) => options.find((item) => item.id === id)?.label;
  if (typeof answer === "string") return optionLabel(answer) || "";
  if (Array.isArray(answer)) return answer.map(optionLabel).filter(Boolean).join(question.type === "order" ? " → " : ", ");
  if (!answer || question.type !== "matching") return "";
  return options.flatMap(({ id, label }) => {
    const match = question.matches.find((item) => item.id === answer[id]);
    return match ? [label + " → " + match.label] : [];
  }).join(" · ");
}

export function setOrderedValue(answer, position, optionId) {
  const next = Array.isArray(answer) ? [...answer] : [];
  next[position] = optionId;
  return next;
}

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [next[index], next[swap]] = [next[swap], next[index]];
  }
  return next;
}

// Shows the choices in a fresh order each time a student starts the quiz.
export function mixChoices(questions) {
  return questions.map((question) => {
    if (question.type === "matching") return { ...question, matches: shuffle(question.matches) };
    if (!question.options || question.type === "true_false") return question;
    return { ...question, options: shuffle(question.options) };
  });
}

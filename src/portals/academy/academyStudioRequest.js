export const studioModes = {
  auto: { label: "Choose from request" },
  create: { label: "Create course or lesson", materials: ["outline", "lesson", "assignment"] },
  improve: { label: "Improve content", materials: ["lesson", "revision"] },
  replace: { label: "Replace content", materials: ["lesson", "assignment"] },
  explain: { label: "Explain a topic", materials: ["lesson"] },
  visual: { label: "Create lesson visuals" },
  quiz: { label: "Create a quiz" },
  slides: { label: "Create PowerPoint slides", materials: ["slides"] },
  handout: { label: "Create a PDF handout", materials: ["handout"] },
  materials: { label: "Create slides and a handout", materials: ["slides", "handout"] },
};

export function resolveStudioMode(selected, context, prompt) {
  if (selected !== "auto") {
    return context === "quiz" && ["create", "improve", "replace"].includes(selected) ? "quiz" : selected;
  }
  if (context === "quiz" || /\b(quiz|knowledge check|multiple choice)\b/i.test(prompt)) return "quiz";
  const slides = /\b(powerpoint|slides|presentation)\b/i.test(prompt);
  const handout = /\b(handout|pdf)\b/i.test(prompt);
  if (slides && handout) return "materials";
  if (slides) return "slides";
  if (handout) return "handout";
  if (/\b(visuals?|banners?|illustrations?|diagrams?|step cards?|annotated walkthroughs?)\b/i.test(prompt)) return "visual";
  if (/\b(replace|rewrite)\b/i.test(prompt)) return "replace";
  if (/\b(improve|simplify|easier)\b/i.test(prompt)) return "improve";
  if (/\b(explain|translate)\b/i.test(prompt)) return "explain";
  return "create";
}

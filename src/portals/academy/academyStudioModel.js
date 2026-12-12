import {
  Archive, ArrowRightLeft, BookPlus, FilePlus2, FolderPlus, GraduationCap, Images, ListChecks, PencilLine, Presentation, Text, WandSparkles,
} from "lucide-react";

export const studioModes = [
  ["auto", "Auto — Understand my request"], ["course", "Create Course"], ["lesson", "Create Lesson"],
  ["presentation", "Create Presentation"], ["visual", "Create Visual"], ["quiz", "Create Quiz"],
  ["improve", "Improve Content"], ["manage", "Manage Course"],
];

export const studioExamples = [
  "Make this lesson more visual and easier for beginners.",
  "Create ten practical quiz questions with app icons.",
  "Today my student learned how to send an email and attach a photo. Create the next guided lesson with slides and a quick quiz.",
  "Create a beginner course about using AI assistants.",
];

export const actionKinds = {
  create_course: { icon: BookPlus, label: "New course" },
  add_module: { icon: FolderPlus, label: "New module" },
  add_lesson: { icon: FilePlus2, label: "New lesson" },
  improve_lesson: { icon: WandSparkles, label: "Lesson update" },
  lesson_visuals: { icon: Images, label: "Lesson visuals" },
  quiz: { icon: ListChecks, label: "Quiz" },
  presentation: { icon: Presentation, label: "Presentation" },
  rename: { icon: PencilLine, label: "Rename" },
  describe: { icon: Text, label: "Description" },
  move_lesson: { icon: ArrowRightLeft, label: "Move lesson" },
  archive_materials: { icon: Archive, label: "Archive files" },
  guided_lesson: { icon: GraduationCap, label: "Guided lesson" },
};

export const stateLabels = {
  planned: "Preparing", ready: "Draft ready", applied: "Applied", restored: "Restored", discarded: "Discarded", failed: "Needs attention",
};

// Changes that replace or remove something students can already see ask for a second confirmation.
export const needsConfirmation = (action) =>
  action.destructive || ["move_lesson", "archive_materials", "create_course"].includes(action.kind);

const count = (value, word) => value + " " + word + (value === 1 ? "" : "s");

export function actionSummary({ kind, payload, previous, target }) {
  if (!payload) return "";
  const blocks = payload.blocks ?? [];
  const visual = blocks.filter(({ type }) => ["diagram", "walkthrough", "icons", "comparison", "shortcuts"].includes(type)).length;
  switch (kind) {
    case "add_lesson":
    case "improve_lesson":
    case "lesson_visuals":
      return count(blocks.length, "block") + (visual ? " · " + count(visual, "visual") : "");
    case "quiz": return count(payload.questions.length, "question") + (previous ? " · replaces the current quiz" : " · new quiz");
    case "presentation": return count(payload.slides.length + 1, "slide") + " with a matching preview" + (previous ? " · replaces “" + previous.name + "”" : "");
    case "rename": return "“" + (previous?.title ?? target.label) + "” → “" + payload.title + "”";
    case "add_module": return "Adds “" + payload.title + "” to the course";
    case "describe": return payload.text.length > 110 ? payload.text.slice(0, 110) + "…" : payload.text;
    case "move_lesson": return "Move to “" + payload.moduleTitle + "”";
    case "archive_materials": {
      const chosen = payload.materials.filter(({ selected }) => selected).length;
      return chosen ? count(chosen, "file") + " selected to archive" : "Choose which of " + count(payload.materials.length, "file") + " to archive";
    }
    case "create_course": return count(payload.modules.length, "module") + " · saved as a private draft course";
    case "guided_lesson": return count(payload.deck.slides.length, "slide") + " · " + count(payload.questions.length, "quiz question") + " · stays a private draft until you release it";
    default: return "";
  }
}

export function confirmationText(action) {
  const name = "“" + (action.target?.label || action.title) + "”";
  switch (action.kind) {
    case "quiz": return "This replaces the current quiz for " + name + ". Earlier quiz attempts and grades are kept.";
    case "presentation": return "This replaces the presentation and its slide preview for " + name + ". The earlier files stay in the file archive.";
    case "improve_lesson": return "This replaces the lesson text and visual blocks for " + name + " for students. Their progress is kept and you can restore the earlier version.";
    case "move_lesson": return "This moves " + name + " to “" + action.payload?.moduleTitle + "”. Lesson order can change which lessons are unlocked for students.";
    case "archive_materials": return "The selected files will be hidden from this lesson. You can restore them later.";
    case "create_course": return "This creates a new private draft course. Students cannot see it until you publish it.";
    case "guided_lesson": return "This creates the lesson " + name + " with its presentation, slide preview and quick quiz as a private draft. Students cannot see it until you release the lesson.";
    default: return "Apply this change to the course?";
  }
}

export const keepsProgress = (kind) => ["quiz", "improve_lesson", "lesson_visuals", "presentation", "move_lesson"].includes(kind);

export const studentPages = [
  { path: "dashboard", label: "My Courses" },
  { path: "learning", label: "My Learning", section: "overview" },
  { path: "classes", label: "My Classes", section: "schedule" },
  { path: "homework", label: "My Homework" },
  { path: "progress", label: "My Progress", section: "enrollments" },
  { path: "payments", label: "My Payments", section: "payments" },
  { path: "certificates", label: "My Certificates", section: "certificates" },
  { path: "ask", label: "Ask My Tutor", section: "questions" },
];

export function studentNavigationPath(pathname, search) {
  const query = new URLSearchParams(search);
  if (pathname === "/student/operations") {
    const page = studentPages.find(({ section }) => section === query.get("section"));
    return "/student/" + (page?.path || "learning");
  }
  if (pathname === "/student/dashboard" && query.get("view") === "assignments") return "/student/homework";
  if (pathname === "/student/dashboard" && query.has("course")) return "/student/learning";
  return pathname;
}

export default {
  slug: "nexus-education-private-school",
  category: "client",
  tagline:
    "A React website for an Ontario private school, with a searchable catalogue of 207 high school courses, course outlines and planning guides.",
  overview: [
    "Nexus Education Private School offers Ontario secondary credit courses online, for students upgrading marks, recovering credits or working toward the Ontario Secondary School Diploma. Its public website is where families and learners research courses, read planning guides and start enrolment.",
    "The project repository describes the site as built and maintained by MSPixelPulse Web Solutions, and the live footer carries the same credit.",
  ],
  problem: [
    "An online school with more than two hundred courses has a discovery problem. A student usually arrives knowing a course code such as MHF4U, a subject or a grade, while a parent may first need to understand course types, prerequisites and diploma rules. A long unstructured list serves neither.",
    "Course information must also stay consistent. Hand-written course pages drift apart, and visitors cannot compare credit value, course type or prerequisites reliably.",
  ],
  audience: [
    { who: "Students", need: "Find a specific course by code or subject and check its prerequisite." },
    { who: "Parents and guardians", need: "Understand pathways, course types and how enrolment works." },
    { who: "Adult and mature learners", need: "Find upgrading, credit recovery and adult education routes." },
    { who: "University and college applicants", need: "Read guidance on OSSD, OUAC and OCAS applications." },
  ],
  objectives: [
    "Let visitors find any course by exact code, title, grade, type or department.",
    "Generate every course page and outline from one structured data source.",
    "Pair the catalogue with plain-language planning guides.",
    "Keep each route search-friendly with its own title and description.",
  ],
  design: [
    "The visual language pairs navy with a warm orange accent, the Manrope typeface and rounded cards. The header carries Home, About Us, Courses, Admissions, Resources and Contact, plus a course cart and an Enroll Now button. The home page moves from a course search to popular courses, grade-by-grade paths, a four-step journey, frequently asked questions and official Ontario resources.",
    "Every course page follows the same order: breadcrumbs, a summary of code, grade, type and credit, the prerequisite with a reminder to confirm eligibility, a link to the outline, curriculum sources, questions and related courses in the same department.",
  ],
  development: [
    "The site is a single-page application built with React 19, Vite 7 and React Router 7. Course and blog records live in structured data files, and two dynamic routes render a detail page and an outline page for each course. Catalogue search ranks results by match quality, so an exact course code comes first, followed by code prefixes and then title matches.",
    "Build scripts generate course summaries, a sitemap and a separate HTML file for each route with its own title and meta description. The page text itself appears once the application has loaded.",
  ],
  stack: [
    { name: "React 19", role: "Pages, course search, filters, accordions and cart." },
    { name: "Vite 7", role: "Development server and production build." },
    { name: "React Router 7", role: "Static, course, outline and blog routes." },
    { name: "Lucide React", role: "Navigation and interface icons." },
    { name: "Node build scripts", role: "Sitemap, course summaries and per-route meta tags." },
  ],
  features: [
    { title: "Course catalogue", detail: "207 courses across 11 departments, filterable by grade, department and course type, with sorting by code, title or grade." },
    { title: "Course outline pages", detail: "Each course has an outline page with a unit table that follows the course's section sequence." },
    { title: "Site-wide search", detail: "A home page search covers course codes, titles, departments, resource pages and blog articles." },
    { title: "Planning guides", detail: "Pages on OSSD requirements, course codes, university and college planning, credit recovery and a parent guide." },
    { title: "Course cart", detail: "Visitors can collect courses in a cart that prevents duplicates before moving to enrolment." },
  ],
  responsive: [
    "Below 1,220 pixels the desktop navigation and actions are replaced by a compact header with a menu button that opens a full mobile menu. At 720 pixels and below, body text grows to 17 pixels and headings shrink. Checked at 390 pixels wide, the home page, the catalogue and a course page did not scroll sideways.",
  ],
  accessibility: [
    "A skip-to-main-content link, landmark regions, a Canadian English page language and breadcrumbs on inner pages.",
    "The menu button and FAQ questions are real buttons that report their expanded state, and menus close with Escape.",
    "Alt attributes on every image checked and visible focus styles in the stylesheets.",
    "Animation is reduced when the visitor's system asks for it. These are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "A catalogue record does not guarantee a course is currently running.",
      solution: "Course pages ask visitors to confirm availability, prerequisites and eligibility before enrolling.",
    },
    {
      challenge: "A client-rendered site can show the same title on every route to search engines.",
      solution: "The build writes a separate HTML file per route with its own title and description.",
    },
  ],
  outcome: [
    "Live at https://nexuseps.com.",
    "On December 12, 2026 the live sitemap listed 582 URLs: 34 main pages, 4 grade pages, 207 course pages, 207 outline pages and 130 blog articles.",
    "The repository's course data holds 207 courses: 16 in Grade 9, 23 in Grade 10, 80 in Grade 11 and 88 in Grade 12.",
  ],
  verifiedOn: "2026-12-12",
};

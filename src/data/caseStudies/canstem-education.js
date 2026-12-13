export default {
  slug: "canstem-education",
  category: "employment",
  tagline:
    "In-house work on the WordPress website of a Brampton private school, organising programs, course pages and student-service information.",
  overview: [
    "CanSTEM Education Private School is a Ministry-inspected private school in Brampton, Ontario, offering high school credits, full-time school, AP preparation, adult education and tutoring. Its public website is a large WordPress site with program pages, student-service guides and a catalogue of course pages.",
    "CanSTEM Education is the employer of MSPixelPulse founder Mahak Patel, who works there in-house, first as UX Designer and later as Web Developer & Programmer. It is not an MSPixelPulse client. This case study covers the founder's contributions to the public website as part of a wider school team, described only from pages anyone can visit.",
  ],
  problem: [
    "One school website serves very different visitors. A Grade 12 student may want a single university-preparation credit, a parent may be checking whether the school is inspected, an adult learner may need an OSSD pathway, and a current student may need exam or course-change information. Each needs a short route to the right page.",
    "The content is large and changes often, and pages need updating without each one drifting into its own layout.",
  ],
  audience: [
    { who: "High school students", need: "Find a course, check prerequisites and enrol." },
    { who: "Parents", need: "Confirm the school's status and understand programs and policies." },
    { who: "Adult and internationally educated learners", need: "Find OSSD, adult education and post-secondary pathway information." },
    { who: "Current students", need: "Reach student services, exam information and policies quickly." },
  ],
  objectives: [
    "Group programs and services by what each visitor is trying to do.",
    "Give every course page the same predictable structure.",
    "Make long academic pages easier to scan on a phone.",
    "Keep enrolment and inquiry actions near the content they relate to.",
  ],
  design: [
    "The main navigation has six top-level areas: About, High School Credits, Full-Time School, Student Support, Tutoring and Contact, each with a submenu. An Enroll Now button stays in the header, and the footer repeats an index of main and secondary pages.",
    "Long pages are broken into accordions and short labelled sections. The High School Credits page groups its content under What We Offer, How We Deliver, Why Choose CanSTEM, Accreditation and FAQs, then ends with a Still have questions? prompt. The AP page walks through a numbered five-step journey and separates what the school provides from what College Board handles.",
  ],
  development: [
    "The site runs on WordPress with the Astra theme and the Elementor page builder. Courses are published as WooCommerce product pages, so each has its own URL, a price in Canadian dollars and an Enroll Now button. Breadcrumb trails such as Home / Student Services carry structured breadcrumb data for search engines.",
    "The founder's contributions on the public side included WordPress page development, custom HTML, CSS and JavaScript sections, course and program content structure, responsive layout work, breadcrumb and call-to-action components, technical SEO support and ongoing updates. The website as a whole belongs to the school and is not presented here as one person's build.",
  ],
  stack: [
    { name: "WordPress", role: "Content management for program, policy and blog pages." },
    { name: "Elementor", role: "Page layouts and accordion sections." },
    { name: "Astra", role: "Theme, header navigation and mobile menu." },
    { name: "WooCommerce", role: "Course pages with price and enrolment button." },
    { name: "HTML, CSS and JavaScript", role: "Custom sections such as course tables and breadcrumbs." },
  ],
  features: [
    {
      title: "Course page template",
      detail: "Code, course type, delivery options and prerequisites, then a unit table with hours and expandable curriculum expectations.",
    },
    {
      title: "AP courses hub",
      detail: "A summary of 21 AP subjects, a five-step journey, a disclaimer and links to official College Board resources.",
    },
    {
      title: "Student services guides",
      detail: "Pages for OSSD requirements, university and college applications, exam information and course-change policy.",
    },
    {
      title: "FAQ accordions",
      detail: "Program pages end with collapsible questions about cost, schedules, online study and assessment.",
    },
  ],
  responsive: [
    "On phones the header navigation collapses into a menu toggle, and each submenu opens with its own button. Breadcrumb text and spacing shrink below 640 pixels. Checked at 390 pixels wide, the home page, the AP courses page and a course page did not scroll sideways.",
  ],
  accessibility: [
    "A skip-to-content link and header, navigation, main and footer landmarks on the program pages checked.",
    "Every image on the pages checked has an alt attribute.",
    "Submenu toggles are labelled buttons that report their expanded state.",
    "Course units are presented in a real table, not an image. These are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "More than 200 courses need consistent pages without being designed one by one.",
      solution: "Courses share one product layout, so code, prerequisites, units and hours always appear in the same order.",
    },
    {
      challenge: "AP preparation could be mistaken for credit-granting courses or official exams.",
      solution: "The AP page states that its programs award no OSSD credits and that exam registration happens separately.",
    },
  ],
  outcome: [
    "Live at https://canstemeducation.com.",
    "On December 12, 2026 the product sitemap listed 203 course pages and the page sitemap listed 66 pages.",
    "This is in-house employment work, not an MSPixelPulse client project.",
  ],
  verifiedOn: "2026-12-12",
};

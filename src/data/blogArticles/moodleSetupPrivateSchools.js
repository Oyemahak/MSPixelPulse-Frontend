import { callout, checklist, figure, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "moodle-lms-setup-private-schools";

export const moodleSetupPrivateSchoolsPost = {
  slug,
  title: "Moodle LMS Setup for Private Schools: What to Plan",
  category: "Moodle LMS",
  pillar: "Education & LMS",
  tags: ["Moodle LMS", "Private school", "LMS setup", "Moodle customization", "Canada"],
  excerpt:
    "Moodle is free software, but a school LMS is seven decisions: hosting, version, course structure, roles, enrolment, customization and upkeep. Here is how to make each one.",
  seoTitle: "Moodle LMS Setup and Customization for Private Schools",
  metaDescription:
    "Planning a Moodle LMS for a private school: hosting, version choice, course structure, roles, enrolment, branding, plugins, backups and running costs.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: seven stacked planning layers for a school Moodle site, from hosting at the base to support at the top",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Moodle itself is free, open-source software. The work, and the cost, sits in seven decisions: where it is hosted, which version you run, how courses are organized, who gets which role, how students are enrolled, how far you customize it, and who looks after it. Settle those on paper first and the build becomes straightforward.",
    points: [
      "Start a new site on a long-term support (LTS) release. As of December 2026 that is Moodle 5.3 LTS, with security fixes until October 2029.",
      "Use built-in settings before plugins, and plugins before custom code.",
      "MSPixelPulse's published starting price for Moodle work is $1,000 CAD. Scope decides the rest, and it is confirmed in writing.",
    ],
  },
  sections: [
    {
      heading: "What Moodle gives you, and what it does not",
      blocks: [
        "Moodle is released under the GNU General Public License. Its documentation says anyone can adapt, extend or modify it “without any licensing fees”. Out of the box you get courses, assignments, quizzes, a gradebook, forums, messaging, role-based permissions and a mobile-friendly theme.",
        "What you do not get is everything around the software: a server, a domain, outgoing email, backups, your branding, your course content, teacher training, and someone to answer “I can't log in” on a Sunday night. Those are the real project.",
        "Moodle's pricing page sets out the main routes for a school: download it and run it on your own server, buy a hosted MoodleCloud site, or have a Moodle Certified Partner manage it for you. (It also lists Moodle Workplace, a separate product aimed at workplace training.) Another route, common for small schools, is an independent developer who sets it up on hosting you control.",
        callout(
          "A note on independence",
          "MSPixelPulse is an independent service provider and is not affiliated with or endorsed by Moodle HQ.",
        ),
      ],
    },
    {
      heading: "Seven decisions to make before anyone installs anything",
      blocks: [
        figure({
          src: "/blog/illustrations/moodle-setup-planning-layers.svg",
          alt: "Diagram of seven Moodle planning layers stacked from bottom to top: hosting and data, version and upgrades, course structure, roles, enrolment, branding and plugins, and backups and support",
          width: 880,
          height: 660,
          caption: "Plan from the bottom up. Each layer depends on the ones beneath it.",
        }),
        h3("1. Hosting and where the data lives"),
        table({
          caption: "Hosting routes for a school Moodle site",
          columns: ["Route", "Who runs the server", "Cost signal", "Watch for"],
          rows: [
            ["MoodleCloud", "Moodle", "Listed from US$160 per year, billed annually", "Plan limits apply. Check users, storage and which plugins are allowed, and ask where data is stored"],
            ["Self-hosted", "You or your developer", "Server cost plus administration time", "Someone must own updates, backups and security"],
            ["Moodle Certified Partner", "The partner", "Custom quote", "Higher cost; confirm what support hours include"],
            ["Independent developer on your hosting", "The developer, on an account you own", "Setup fee plus hourly or monthly care", "Make sure accounts and backups are in the school's name"],
          ],
          note: "Source for MoodleCloud and partner pricing: moodle.com/pricing, checked 12 December 2026.",
        }),
        "Whichever route you choose, ask two questions in writing: in which country is student data stored, and who can access it? The federal privacy commissioner's guidance expects safeguards that match how sensitive the information is, and student records are sensitive.",
        h3("2. Version and upgrade path"),
        "Moodle publishes a major release every six months, in April and October, and designates some as long-term support. According to Moodle's release calendar, 4.5 LTS (October 2024) receives security fixes until 4 October 2027, and 5.3 LTS (October 2026) until 1 October 2029. A school that does not want to upgrade twice a year should sit on an LTS release and plan one upgrade window per year, in the summer. If you are already on 4.5, use our [Moodle 4.5 to 5.3 upgrade plan](/blog/moodle-4-5-to-5-3-upgrade-plan-small-schools).",
        "Each version has minimum server requirements. Moodle 4.5, for example, needs PHP 8.1 or newer and MariaDB 10.6.7, MySQL 8.0 or PostgreSQL 13 at minimum. Bargain hosting that cannot keep PHP current will block your upgrades.",
        h3("3. Course and category structure"),
        "Decide how courses are grouped (by grade, department or term) and adopt one naming pattern, such as ENG4U-2026-27-S1. Decide what happens in June: are courses archived, reset for the next cohort, or copied from a template? Schools that skip this end up with hundreds of ambiguous courses within two years.",
        h3("4. Roles and permissions"),
        table({
          caption: "Standard Moodle roles and a typical school use",
          columns: ["Role", "What Moodle says it can do", "Typical school use"],
          rows: [
            ["Manager", "A lesser administrator role", "Vice-principal or academic coordinator"],
            ["Course creator", "Can create courses", "Department head"],
            ["Teacher", "Can manage and add content to courses", "Classroom teacher"],
            ["Non-editing teacher", "Can grade in courses but not edit them", "Marker, tutor or supply teacher"],
            ["Student", "Can access and participate in courses", "Enrolled student"],
            ["Guest", "Can view courses but not participate", "Open-house preview of a sample course"],
          ],
          note: "Role descriptions are from the Moodle documentation on standard roles.",
        }),
        "Keep full site administrator access to two named people, not the whole office. Give everyone else the lowest role that lets them do their job.",
        h3("5. Enrolment"),
        "Moodle's standard enrolment methods include manual enrolment, self-enrolment with an optional key, cohort sync, guest access, course meta links and payment-based enrolment. For a school, cohorts are the workhorse: create one per class or grade and attach it to each course, so a new student added to the cohort appears in every course at once. Keep manual enrolment for exceptions. If families apply online, see [how online enrolment systems help private schools](/blog/online-enrolment-systems-private-schools) for how that process connects to the LMS.",
        h3("6. Branding and customization"),
        "The standard Boost theme lets an administrator set a brand colour, choose a preset, add background and login images, and paste in custom SCSS. That covers most schools. Beyond that, the order of preference is plugin, then custom theme, then custom development. Moodle's documentation is blunt about plugins: confirm each one supports your version, check it is actively maintained, and “install and test plugins in a non-production environment” first. When a school should go further is covered in [Moodle customization vs a custom learning platform](/blog/moodle-customization-vs-custom-learning-platform).",
        h3("7. Backups, email and support"),
        "A full Moodle backup has three parts: the database, the uploaded files directory (moodledata) and the code. The database and files are the two that change daily. A course backup file is useful for moving one course, but it is not a recovery plan for the site. Restore a backup to a test site at least once before launch, because an untested backup is only a hope.",
        "Moodle also sends password resets and notifications by email, so outgoing mail must be configured and tested with real school addresses. Finally, name who handles first-line questions from students and who handles technical faults.",
      ],
    },
    {
      heading: "How we approached it on a real project",
      blocks: [
        "For the [Nexus Education Private School LMS](/projects/nexus-education-private-school-lms), a technical project in our portfolio, we set up Moodle 4.5 LTS with PHP 8.3, MariaDB and Redis in a reproducible Docker Compose environment. Data lives on persistent volumes, a local mail catcher is used to test notifications safely, and the backup-and-restore routine is documented.",
        "The point of that approach is sequencing. The environment, backup routine and testing guidance were worked out locally, separate from any decision about production hosting or live learner data. We do not publish a public LMS address for that project, and we do not claim outcomes for it that were not measured.",
      ],
    },
    {
      heading: "A sensible rollout sequence",
      blocks: [
        steps([
          { title: "Fill in the planning worksheet", body: "Write down the answers to the seven decisions above. This is the brief every provider should quote against; [how to brief a Moodle project and compare developer quotes](/blog/custom-moodle-lms-development-canada) shows how to turn it into a request for quotes." },
          { title: "Build a staging site", body: "Install and configure Moodle somewhere students cannot reach. Apply branding, categories, roles and cohorts." },
          { title: "Pilot with two or three real courses", body: "Ask willing teachers to run a unit with real students. Collect every point of confusion." },
          { title: "Fix, document and train", body: "Adjust settings, write a two-page guide for teachers and one for students, and run a short training session." },
          { title: "Launch at a natural break", body: "Start of a term or semester, not mid-unit. Keep the old system readable for a while." },
          { title: "Review after the first reporting period", body: "Check gradebook use, support questions and backup logs, then decide what to improve next." },
        ]),
      ],
    },
    {
      heading: "What it costs to run",
      blocks: [
        table({
          caption: "Moodle cost lines for a small school",
          columns: ["Cost line", "What to expect", "Source"],
          rows: [
            ["Software licence", "$0. Moodle is open source", "Moodle documentation"],
            ["Hosted MoodleCloud", "Listed from US$160 per year, billed annually", "moodle.com/pricing"],
            ["Self-hosting", "Server and storage cost that grows with users and files, plus administration time", "Your hosting provider's price list"],
            ["Setup and customization", "From $1,000 CAD with MSPixelPulse; depends on courses, roles, integrations, migration and hosting", "[MSPixelPulse pricing](/pricing)"],
            ["Ongoing care", "Upgrades, plugin checks, backup tests and small changes; $25 CAD per approved hour with MSPixelPulse", "[MSPixelPulse pricing](/pricing)"],
          ],
          note: "Prices checked 12 December 2026. Third-party prices are in the currency their publisher lists.",
        }),
        "The largest cost is rarely on an invoice. It is staff time: teachers building courses and an administrator managing accounts. A simpler setup that teachers actually use beats an elaborate one they avoid.",
      ],
    },
    {
      heading: "Planning worksheet",
      blocks: [
        checklist(
          [
            "How many students and teachers will have accounts in year one, and in year three?",
            "How many courses run per term, and who creates them?",
            "How do students get their first password, and who resets it?",
            "Which activities matter most: assignments, quizzes, attendance, video lessons, report cards?",
            "What must connect to Moodle: the school website, a student information system, video meetings, payments?",
            "Where must data be stored, and how long are student records kept after graduation?",
            "Who are the two site administrators, and who is the first contact for student questions?",
            "When is the yearly upgrade window, and who tests the site afterwards?",
          ],
          "Write these down before you ask for a quote",
        ),
      ],
    },
    {
      heading: "Mistakes that cost schools the most",
      blocks: [
        ul([
          "**Launching to the whole school at once.** A pilot finds the problems while they are still small.",
          "**Installing a plugin for every request.** Each plugin is something that can break at the next upgrade.",
          "**No staging site.** Changes tested on the live site are tested on students.",
          "**Everyone is an administrator.** One mistaken click can remove a course.",
          "**No year-end routine.** Old courses and departed students pile up and slow everything down.",
          "**Backups nobody has restored.** You find out whether they work on the worst possible day.",
        ]),
        "If you would like help turning this into a scope, our [Moodle LMS development service](/services/moodle-lms-development) page explains how we work.",
      ],
    },
  ],
  faq: [
    {
      question: "Is Moodle really free for schools?",
      answer: "The software is. Hosting, setup, branding, support and staff time are not. A school that budgets $0 for Moodle is budgeting for an unmaintained server.",
    },
    {
      question: "Which Moodle version should a school start on?",
      answer: "The current long-term support release. In December 2026 that is Moodle 5.3 LTS. An existing site on 4.5 LTS is still receiving security fixes until October 2027, so there is time to plan the move.",
    },
    {
      question: "Can teachers build their own courses?",
      answer: "Yes. The Teacher role can add and manage content. Give teachers a course template with the sections, gradebook categories and naming you want, so courses look consistent to students.",
    },
    {
      question: "Does Moodle meet accessibility requirements?",
      answer: "Moodle's documentation says the platform follows the WCAG 2.2 guidelines and publishes a conformance report. It also warns that themes, settings and content created by teachers and students affect the result, so a school still has to check its own site.",
    },
  ],
  resources: [
    sources.moodleReleases,
    sources.moodleAbout,
    sources.moodlePricing,
    sources.moodleRoles,
    sources.moodleEnrolment,
    sources.moodleSiteBackup,
    sources.moodlePlugins,
  ],
  relatedService: { to: "/services/moodle-lms-development" },
  relatedProject: "nexus-education-private-school-lms",
  related: [
    "moodle-customization-vs-custom-learning-platform",
    "custom-moodle-lms-development-canada",
    "moodle-4-5-to-5-3-upgrade-plan-small-schools",
  ],
  finalCta: contactCta(slug, "moodle-lms-development", {
    heading: "Planning a Moodle setup for your school?",
    body: "Send us your answers to the planning worksheet, even if they are rough. We will reply with a plain-language view of scope, hosting options and a sensible first phase.",
    label: "Discuss a Moodle setup",
  }),
};

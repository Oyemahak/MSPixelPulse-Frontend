import { callout, checklist, figure, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "moodle-customization-vs-custom-learning-platform";

export const moodleVsCustomPlatformPost = {
  slug,
  title: "Moodle Customization vs a Custom Learning Platform",
  category: "Learning Platforms",
  pillar: "Education & LMS",
  tags: ["Moodle LMS", "Custom learning platform", "Moodle customization", "LMS development", "Build vs buy"],
  excerpt:
    "When to shape Moodle around your school or training business, when to build your own platform, and why most organizations end up with a sensible mix of both.",
  seoTitle: "Moodle Customization vs Custom Learning Platform",
  metaDescription:
    "Customize Moodle or build a custom learning platform? A decision table, a three-year cost framework, worked examples, and the hybrid most schools choose.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a fork in a path, one branch labelled customize Moodle and the other build a custom platform",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Customize Moodle when what you need is courses, assignments, quizzes, grades and reports under your own brand. Consider a custom platform only when the core learning experience is something a learning management system was never designed to do, and you can fund software maintenance for years, not just the build.",
    points: [
      "Most schools and training providers land on a hybrid: Moodle as the learning engine, with a custom website, catalogue or portal around it.",
      "Compare three-year cost of ownership. Build price is the smaller number.",
      "Never edit Moodle's core files. Everything else is a question of degree.",
    ],
  },
  sections: [
    {
      heading: "What “customizing Moodle” actually covers",
      blocks: [
        "People use the phrase for four very different amounts of work. Knowing which level you need is most of the decision.",
        table({
          caption: "Four levels of Moodle customization",
          columns: ["Level", "Examples", "Who can do it", "Effect on upgrades"],
          rows: [
            ["1. Configuration", "Course formats, gradebook setup, completion rules, roles, cohorts, language, dashboard blocks", "A trained administrator", "None"],
            ["2. Theme", "Brand colour, images, layout tweaks and custom SCSS in the standard Boost theme, or a child theme", "Administrator for settings; developer for a child theme", "Low. A child theme needs a check at each major upgrade"],
            ["3. Plugins", "Additional activity types, reports, enrolment or payment methods from the Moodle plugins directory", "Administrator, after testing on a non-production site", "Medium. Every plugin must support your Moodle version"],
            ["4. Custom development", "Your own plugin, a custom report, single sign-on, or an integration through Moodle's web services", "A developer", "Higher. You own that code and its maintenance"],
          ],
        }),
        "There is a fifth option that should never be on the table: changing Moodle's core code. Moodle's plugin documentation tells administrators to “be cautious of any plugin whose installation instructions ask you to manually modify or replace core Moodle files”. A site with edited core files cannot be upgraded safely, which means it cannot be kept secure.",
        "Levels 1 and 2 are where a school should spend first. A clear course structure, a tidy dashboard and a branded theme address much of what people mean when they say “Moodle looks dated”.",
      ],
    },
    {
      heading: "What a custom learning platform really means",
      blocks: [
        "A custom platform gives you complete control of every screen and every rule. It also means building, testing and maintaining everything Moodle already includes:",
        ul([
          "Accounts, password resets, roles and permissions",
          "Enrolment, cohorts and course visibility",
          "Assignments with file uploads, quizzes with question banks, and a gradebook",
          "Notifications, messaging and calendars",
          "Backups, restores and year-end archiving",
          "Accessibility, mobile layouts and browser support",
          "Security patches for as long as the platform exists",
        ]),
        "None of that is the interesting part of your idea, and all of it has to work on the first day of term. Moodle's security fixes and new features arrive through its release cycle, a major version every six months. On a custom platform, every fix is a task you commission and pay for.",
      ],
    },
    {
      heading: "A decision table",
      blocks: [
        table({
          caption: "Which route fits which need",
          columns: ["If you need", "Customize Moodle", "Custom platform"],
          rows: [
            ["Courses, assignments, quizzes, grades", "Strong fit. This is what it is built for", "You would be rebuilding standard features"],
            ["Your own branding and simpler navigation", "Theme and dashboard work", "Full control, at much higher cost"],
            ["A specialized learning activity (a simulation, coding sandbox or adaptive practice)", "Often possible as an external tool connected through the LTI standard, with grades sent back", "Strong fit if that activity is the whole product"],
            ["A public course catalogue and marketing pages", "Pair Moodle with a separate website", "Possible, but a website does this more cheaply"],
            ["Data flowing to or from another system", "Web services with access tokens and limited permissions", "Native integration"],
            ["No developer on staff", "Manageable with a support arrangement", "Risky. You depend on one supplier for everything"],
            ["Software you intend to license or sell", "Moodle is GPL-licensed. Take legal advice before selling software built on it", "You own the code outright"],
          ],
        }),
        figure({
          src: "/blog/illustrations/moodle-vs-custom-decision-path.svg",
          alt: "Decision path with three questions: is the core need courses and grades, can a theme or plugin cover the gap, and is the unique experience the product itself, leading to customize Moodle, a hybrid, or a custom platform",
          width: 880,
          height: 660,
          caption: "Three questions settle most cases. Only the last branch leads to a fully custom platform.",
        }),
      ],
    },
    {
      heading: "Compare three-year cost of ownership",
      blocks: [
        "Build price is the number everyone compares, and it is the least informative one. Write out the lines below for both options over three years.",
        table({
          caption: "Cost lines to compare over three years",
          columns: ["Cost line", "Moodle, customized", "Custom platform"],
          rows: [
            ["Initial build", "Setup and customization. MSPixelPulse's published starting price is $1,000 CAD", "Design and development of every feature. Our plan builder lists custom development from $4,000 CAD plus custom scoping; a Toronto agency guide lists custom web applications at $35,000 to $150,000 or more"],
            ["Software licence", "$0", "$0, but you fund all development"],
            ["Security fixes", "Provided in Moodle releases; you pay to apply and test them", "You pay to find, fix and test every issue"],
            ["New features", "Arrive with each release, or as plugins", "Each one is a new project"],
            ["Hosting", "Standard PHP and database hosting", "Depends on the architecture chosen"],
            ["Staff training", "Widely documented, with public user guides for teachers and students", "You write the manuals"],
            ["Changing supplier", "Many providers work with Moodle; backups are a standard format", "Depends on code quality and documentation"],
          ],
          note: "Sources: MSPixelPulse [pricing](/pricing); “Pricing Web Design in Toronto: 2026 Guide for Business Owners”, Shift8 Web, 23 April 2026. Checked 12 December 2026. Your own quotes replace these planning figures.",
        }),
        callout(
          "The question that decides it",
          "If your developer became unavailable next year, could another team keep the platform running? A standard Moodle installation can be picked up by another provider. Undocumented custom software has to be learned from scratch first.",
          "caution",
        ),
      ],
    },
    {
      heading: "The hybrid most organizations choose",
      blocks: [
        "In practice the choice is rarely all-or-nothing. A common and durable arrangement has three parts.",
        h3("A public website you fully control"),
        "Program pages, the course catalogue, admissions and fees live on a fast public site. For [Nexus Education Private School](/projects/nexus-education-private-school) we built that site in React with a structured Ontario course catalogue, and kept it separate from the authenticated Moodle learning environment.",
        h3("Moodle as the learning engine"),
        "Courses, submissions and grades stay in Moodle, configured and themed to feel like part of the school. The planning steps are in [Moodle LMS setup for private schools](/blog/moodle-lms-setup-private-schools).",
        h3("Small custom pieces at the edges"),
        "Where Moodle falls short, add a narrow custom component instead of replacing the whole system: a custom report, an enrolment sync, or a specialized activity connected as an external tool. Moodle's web services give each outside application its own access token and only the functions it has been granted, which keeps the integration contained. If the missing piece is really about parents or clients rather than learning, it may be a portal problem. See [when a business needs a custom client portal](/blog/when-business-needs-custom-client-portal).",
      ],
    },
    {
      heading: "Three worked examples",
      blocks: [
        callout("These are illustrations", "The organizations below are fictional, written to show how the reasoning runs."),
        h3("A private secondary school that wants “its own platform”"),
        "The real requests are a branded login page, a cleaner dashboard and report-card exports. That is levels 1, 2 and one custom report. Verdict: customize Moodle.",
        h3("A training company selling compliance courses to employers"),
        "It needs employer-specific groups, completion certificates and a monthly completion report per employer. Cohorts, course completion and a certificate plugin cover most of it; the employer report may be a small custom plugin. Verdict: Moodle with level 3 and a little level 4, plus a marketing website.",
        h3("A start-up whose product is adaptive maths practice"),
        "The learning experience itself is the invention, and schools will want it inside the LMS they already use. Verdict: build the product as custom software, and make it connect to Moodle and other platforms through the LTI standard instead of replacing them.",
      ],
    },
    {
      heading: "Questions to settle before you decide",
      blocks: [
        checklist([
          "Which three things can you not do today? Write them as tasks, not as “a new platform”.",
          "For each one, has someone checked whether a Moodle setting, theme change or maintained plugin already does it?",
          "Who will maintain the result in year three, and is that cost in the budget?",
          "What happens to five years of course content and grades if you move?",
          "Is the learning experience your product, or is teaching your product?",
        ]),
        "When you are ready to ask providers for prices, [how to brief a Moodle project and compare developer quotes](/blog/custom-moodle-lms-development-canada) shows what to put in writing and how to compare the replies line by line. If you want a second pair of eyes on that list, our [Moodle LMS development service](/services/moodle-lms-development) covers reviews of existing environments as well as new builds, and custom work is scoped under [web development](/services/web-development).",
      ],
    },
  ],
  faq: [
    {
      question: "Can we start on Moodle and move to a custom platform later?",
      answer: "Yes, and it is the lower-risk order. You learn what teachers and students actually use before paying to build it. Keep course materials in ordinary file formats and keep regular backups so content is not trapped.",
    },
    {
      question: "Does customizing Moodle make upgrades harder?",
      answer: "Configuration does not. A child theme and well-maintained plugins add a short check at each upgrade. Custom plugins need testing and sometimes changes. Edited core files make upgrades unsafe, which is why they are off the table.",
    },
    {
      question: "Our teachers say Moodle feels old. Is that a reason to build?",
      answer: "Usually it is a reason to review the theme, course layout and dashboard first. Those are a small fraction of the cost of new software and address most of what people mean by “old”.",
    },
  ],
  resources: [
    sources.moodlePlugins,
    sources.moodleBoost,
    sources.moodleLti,
    sources.moodleWebServices,
    sources.moodleReleases,
    sources.moodleAbout,
    sources.torontoAgencyGuide,
  ],
  relatedService: { to: "/services/moodle-lms-development" },
  relatedProject: "nexus-education-private-school-lms",
  related: [
    "moodle-lms-setup-private-schools",
    "custom-moodle-lms-development-canada",
    "when-business-needs-custom-client-portal",
  ],
  finalCta: contactCta(slug, "moodle-lms-development", {
    heading: "Not sure which side of the line you are on?",
    body: "Send the three things your current platform cannot do. We will tell you plainly whether each looks like a setting, a plugin, a small custom piece, or a genuine case for custom software.",
    label: "Ask about your platform",
  }),
};

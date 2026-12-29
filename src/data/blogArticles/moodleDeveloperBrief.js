import { callout, checklist, figure, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

// Existing URL, re-angled on 12 December 2026. It used to describe the service
// and competed with /services/moodle-lms-development for the same search. It
// is now a buyer's guide that links to the service page for the commercial
// intent. The slug is unchanged, so no redirect is needed.
const slug = "custom-moodle-lms-development-canada";

export const moodleDeveloperBriefPost = {
  slug,
  title: "How to Brief a Moodle Project and Compare Developer Quotes",
  category: "Learning Platforms",
  pillar: "Education & LMS",
  tags: ["Moodle LMS", "Project brief", "Hiring a developer", "School LMS", "Canada"],
  excerpt:
    "A buyer's guide for Canadian schools and training providers: what to put in a two-page Moodle brief, the questions to ask a developer, and how to compare quotes line by line.",
  seoTitle: "How to Brief a Moodle LMS Project and Compare Quotes",
  metaDescription:
    "A guide for Canadian schools and training providers buying Moodle work: what goes in a project brief, questions for developers, and comparing quotes.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a two-page Moodle project brief beside three developer quotes being compared",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: "2026-07-25",
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Before you ask anyone for a Moodle quote, write a two-page brief: who will use the platform, what they must be able to do, what exists today, where it will be hosted, and who will look after it. Send the same brief to every provider and compare the answers line by line. If each provider quotes against their own assumptions, the prices cannot be compared, and the gaps tend to surface later as extra charges.",
    points: [
      "“Moodle development” can mean seven different kinds of work. Know which one you are buying.",
      "Insist that hosting, domain and administrator accounts are in your organization's name.",
      "Ask every provider what is excluded. The exclusions are where quotes really differ.",
    ],
  },
  sections: [
    {
      heading: "Why the brief matters more than the first quote",
      blocks: [
        "Ask three providers to “set up Moodle for our school” and you will receive three prices for three different projects. One assumes a standard theme, another a custom design. One includes moving your old courses, another does not mention them. None of them is wrong; they are answering a question you have not finished asking.",
        "A short written brief fixes that. It also protects you later: when the scope is on paper, a change is visibly a change, with a price attached, rather than an argument.",
      ],
    },
    {
      heading: "The two-page brief: ten headings",
      blocks: [
        figure({
          src: "/blog/illustrations/moodle-project-brief-checklist.svg",
          alt: "Checklist graphic of the ten headings in a Moodle project brief: organization, goals, current state, type of work, courses, users and roles, integrations, hosting and data, support, and budget and dates",
          width: 880,
          height: 660,
          caption: "Ten headings, a few lines each. Two pages is enough.",
        }),
        table({
          caption: "What to write under each heading",
          columns: ["Heading", "What to write", "Example line"],
          rows: [
            ["1. Organization and learners", "Who you are and who will log in", "Private secondary school; 180 students; 14 teachers"],
            ["2. Goals", "The three things people must be able to do", "Submit assignments online; see grades; take timed quizzes"],
            ["3. Current state", "Existing platform, version, hosting and what is wrong with it", "Moodle 4.5 on shared hosting; slow at exam time; no backups tested"],
            ["4. Type of work", "New setup, upgrade, migration, redesign or rescue", "Upgrade to the current LTS release and re-theme"],
            ["5. Courses and content", "How many courses, and who builds them", "60 courses; teachers build from a template"],
            ["6. Users, roles and enrolment", "Who creates accounts and how classes are assigned", "Office uploads students each term; cohorts per grade"],
            ["7. Integrations", "Anything that must connect", "Link from school website; video meetings; no payments"],
            ["8. Hosting and data", "Where it runs, and where data must be stored", "School-owned hosting account; data stored in Canada"],
            ["9. Support after launch", "Who answers questions and applies updates", "Office handles passwords; provider handles updates monthly"],
            ["10. Budget and dates", "A range, a deadline, and who decides", "Go-live before September; principal approves"],
          ],
        }),
        "The example lines are illustrations. If you do not know an answer, write “unknown”. A good provider will help you find out, and an honest “unknown” is far more useful than a guess. For help thinking through headings 5 to 9, see [Moodle LMS setup for private schools: what to plan](/blog/moodle-lms-setup-private-schools).",
      ],
    },
    {
      heading: "Seven kinds of Moodle work",
      blocks: [
        table({
          caption: "Know which project you are asking for",
          columns: ["Kind of work", "What it is", "What a good quote states"],
          rows: [
            ["New setup", "Installing and configuring Moodle for the first time", "Version, hosting, categories, roles, theme level, training"],
            ["Upgrade", "Moving to a newer release, for example from 4.5 LTS to 5.3 LTS", "A test upgrade on a copy, a plugin compatibility list, a rollback plan"],
            ["Migration", "Moving the site to different hosting", "Downtime window, data verification, DNS and email changes"],
            ["Theme and branding", "Colours, layout, login page, dashboard", "Whether it is settings, a child theme or a custom theme"],
            ["Plugin selection", "Choosing, testing and configuring add-ons", "Each plugin named, with its maintenance status"],
            ["Custom development", "A plugin, report or integration written for you", "Who owns the code, how it is tested, and who maintains it"],
            ["Ongoing administration", "Updates, backups, user support, small changes", "Hours or tasks included, response times, and the rate beyond them"],
          ],
          note: "Version and support dates are from Moodle's release calendar, checked 12 December 2026: 4.5 LTS has security support until 4 October 2027, and 5.3 LTS until 1 October 2029.",
        }),
        "Most projects combine two or three of these. For the upgrade row, our [Moodle 4.5 to 5.3 upgrade plan](/blog/moodle-4-5-to-5-3-upgrade-plan-small-schools) has an inventory worksheet you can attach to the brief. If you are weighing custom development against simply configuring Moodle well, read [Moodle customization vs a custom learning platform](/blog/moodle-customization-vs-custom-learning-platform) first.",
      ],
    },
    {
      heading: "Questions to ask any Moodle developer",
      blocks: [
        checklist([
          "Which Moodle versions have you worked with, and can you show an example of that work?",
          "Will you build and test on a staging copy before anything touches our live site?",
          "How do you decide whether a plugin is safe to install, and what happens to it at the next upgrade?",
          "In whose name will the hosting, domain and site administrator accounts be?",
          "In which country will student data and backups be stored?",
          "How are backups taken, and when was a restore last tested?",
          "What is explicitly not included in this quote?",
          "What is your rate after launch, and how do we request changes?",
          "Are you a Moodle Certified Partner or an independent provider?",
        ]),
        "On the last question: Moodle's own pricing page describes managed services from Moodle Certified Partners, quoted individually. Independent developers are not endorsed by Moodle HQ and should say so. Either can be the right choice. What matters is that the answer is clear.",
        callout(
          "Three warning signs",
          "A fixed price given without seeing your current site. A plan that involves editing Moodle's core files. Accounts registered in the developer's name rather than yours.",
          "caution",
        ),
      ],
    },
    {
      heading: "How to compare quotes line by line",
      blocks: [
        "Put the quotes into one grid with the same rows. Where a provider is silent on a row, ask; do not assume it is included.",
        table({
          caption: "A comparison grid to copy",
          columns: ["Row", "What to record for each provider"],
          rows: [
            ["Setup and configuration", "Price, and which of the ten brief headings it covers"],
            ["Theme", "Settings only, child theme or custom theme"],
            ["Plugins", "Named plugins, and any licence fees"],
            ["Content and course migration", "Number of courses moved, and who checks them"],
            ["Training and documentation", "Sessions and written guides for teachers and administrators"],
            ["Hosting", "Provider, monthly cost, data location, account owner"],
            ["Backups", "Frequency, retention, and restore testing"],
            ["Support after launch", "Included period, then hourly or monthly rate"],
            ["Exclusions", "Everything the quote says it does not cover"],
            ["Payment schedule", "Deposit, milestones, and what triggers each payment"],
          ],
        }),
        "A low total only means something once you have read its exclusions row. With every row filled in, the differences between providers are much easier to see.",
      ],
    },
    {
      heading: "What MSPixelPulse publishes about its own Moodle work",
      blocks: [
        "It would be odd to tell you to ask these questions without answering them ourselves.",
        ul([
          "**Price.** Our published starting price for Moodle LMS and education portal work is $1,000 CAD. The final figure depends on courses, roles, integrations, migration, hosting and support, and is confirmed in a written quote. See [pricing](/pricing).",
          "**Status.** MSPixelPulse is an independent service provider and is not affiliated with or endorsed by Moodle HQ.",
          "**Example work.** The [Nexus Education Private School LMS](/projects/nexus-education-private-school-lms) is a technical project in our portfolio: Moodle 4.5 LTS with PHP 8.3, MariaDB and Redis in a Docker Compose environment, with persistent data volumes and documented backup and restore guidance. We do not publish a public LMS address for it.",
          "**Background.** The CanSTEM Education school website in our portfolio comes from founder Mahak Patel's in-house role there (UX Designer, later Web Developer & Programmer). It is shown as [the founder's in-house work](/projects/canstem-education), not as an MSPixelPulse client project.",
          "**After launch.** Maintenance and small updates are billed at $25 CAD per approved hour.",
        ]),
        "The full description of what we do and how we scope it is on the [Moodle LMS development](/services/moodle-lms-development) service page.",
      ],
    },
    {
      heading: "After you choose a provider",
      blocks: [
        steps([
          { title: "Turn the brief into a written scope", body: "The provider's proposal should restate your ten headings with what will be delivered under each." },
          { title: "Agree the staging and sign-off process", body: "You review changes on a test site and approve them before they go live." },
          { title: "Pilot before the full launch", body: "Run two or three real courses with willing teachers and fix what they find." },
          { title: "Take a proper handover", body: "Administrator access, hosting details, a list of installed plugins, backup locations and a short operating guide, all held by the school." },
        ]),
      ],
    },
  ],
  faq: [
    {
      question: "Should we use a Moodle Certified Partner or an independent developer?",
      answer: "Partners are listed by Moodle and typically offer hosting, support and development together, at a custom quote. Independent developers can suit smaller organizations that want one named person and control of their own hosting. Compare both against the same brief.",
    },
    {
      question: "Is a fixed price or an hourly rate better?",
      answer: "A fixed price suits well-defined work such as a new setup with a clear brief. Hourly suits open-ended work such as ongoing administration. Be cautious of a fixed price for an upgrade or rescue quoted before anyone has examined the existing site.",
    },
    {
      question: "What should a handover include?",
      answer: "Administrator credentials held by the school, hosting and domain account details, the Moodle version, a list of plugins and customizations, backup locations and schedule, and a short written guide to routine tasks.",
    },
  ],
  resources: [
    sources.moodlePricing,
    sources.moodleReleases,
    sources.moodlePlugins,
    sources.moodleSiteBackup,
    sources.moodleAbout,
  ],
  relatedService: { to: "/services/moodle-lms-development" },
  relatedProject: "nexus-education-private-school-lms",
  related: [
    "moodle-lms-setup-private-schools",
    "moodle-customization-vs-custom-learning-platform",
    "online-enrolment-systems-private-schools",
  ],
  finalCta: contactCta(slug, "moodle-lms-development", {
    heading: "Have a brief, or half of one?",
    body: "Send it over, gaps and all. We will reply with the questions we would ask, the kind of work it looks like, and whether we are a sensible fit.",
    label: "Send your Moodle brief",
  }),
};

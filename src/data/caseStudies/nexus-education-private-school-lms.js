export default {
  slug: "nexus-education-private-school-lms",
  category: "client",
  tagline:
    "A version-controlled Moodle 4.5 LTS codebase and Docker Compose environment for a private school's learning platform, with custom plugins, backups and restore.",
  overview: [
    "Nexus Education Private School runs its online courses on Moodle, separate from its public website. An MSPixelPulse repository records the school's Moodle code baseline: the exact Moodle release, the custom Nexus plugins and theme, contributed plugins and the scripts used to set up and look after the platform.",
    "This is a technical project, so the case study describes what the repository contains rather than a public page. No public LMS link is listed here, and no learner data, credentials or production configuration are kept in the repository.",
  ],
  problem: [
    "A school learning platform collects custom code over time: themes, branding, plugins and one-off scripts. If that code lives only on a server, nobody can rebuild the platform reliably, test a change safely or recover cleanly from a failed upgrade.",
    "School data raises the stakes: course files and accounts must stay out of the repository, and resets or restores need safeguards.",
  ],
  audience: [
    { who: "School administrators", need: "Know the platform can be rebuilt, backed up and restored." },
    { who: "Teachers", need: "Work in consistently branded courses with the activity tools they rely on." },
    { who: "Developers maintaining the platform", need: "Test plugin, theme and course changes locally before they reach the live school." },
  ],
  objectives: [
    "Pin the exact Moodle 4.5 LTS release instead of copying Moodle core into Git.",
    "Keep every custom plugin and theme under version control.",
    "Provide a local environment whose data survives container rebuilds.",
    "Make backup and restore complete, checkable and hard to run by accident.",
  ],
  design: [
    "The platform's look comes from a custom Nexus theme built on Moodle's standard Boost theme, plus a branding plugin that loads a shared stylesheet and script on every page. The repository also keeps two contributed themes, Moove and Adaptable, alongside a tiles course format.",
    "The branding plugin also enforces presentation defaults: when a Page resource is created or updated, it hides the technical last-modified line from learners.",
  ],
  development: [
    "The Dockerfile builds PHP 8.3 with Apache and downloads Moodle from one pinned upstream commit. Docker Compose runs seven services: Moodle, a one-time installer, a cron runner every minute, MariaDB 11.4, Redis 7.4 for sessions and caching, Mailpit to capture all outgoing email locally, and a local database browser. Moodle code, file storage, the database and Redis live in named volumes, and most services have health checks.",
    "Shell scripts start, stop, log, reset, back up and restore the environment. A backup produces a database dump, archives of the application and file storage, a redacted configuration copy, a manifest and SHA-256 checksums. Restore and reset refuse to run without an explicit confirmation.",
  ],
  stack: [
    { name: "Moodle 4.5 LTS", role: "Learning platform, pinned to one upstream release." },
    { name: "PHP 8.3 and Apache", role: "Application runtime built in the Dockerfile." },
    { name: "MariaDB 11.4", role: "Moodle database with utf8mb4 encoding." },
    { name: "Redis 7.4", role: "Session store and Moodle application cache." },
    { name: "Docker Compose", role: "Local services, health checks and persistent volumes." },
    { name: "Mailpit", role: "Captures development email so nothing is sent externally." },
  ],
  features: [
    { title: "Custom Nexus theme", detail: "A Boost-based theme with its own SCSS for school branding." },
    { title: "Administrator enrolment plugin", detail: "Keeps site administrators enrolled in every course through event observers and a scheduled reconciliation task." },
    { title: "Course provisioning plugin", detail: "Installs course banners and teaching handouts, with fictional sample submissions for testing, using dry-run and verify commands." },
    { title: "Ontario course import", detail: "Scripts that collect public Ministry curriculum course lists by department and import courses from CSV with grade and department fields." },
    { title: "Contributed activity plugins", detail: "Attendance, custom certificates, questionnaires and a completion progress block." },
  ],
  responsive: [
    "The branding stylesheet adds its own breakpoints on top of the theme, most often at 767.98 pixels, where the navigation logo, front-page header and hero section are resized for phones, with further adjustments at 575 and 991 pixels. These were reviewed in the stylesheet, not on a live page.",
  ],
  accessibility: [
    "The branding stylesheet defines visible focus styles for keyboard users.",
    "A reduced-motion rule limits animation when the visitor's system requests it.",
    "Styling is layered on through a theme and plugin, leaving Moodle core untouched. These are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "Storing Moodle core in Git would bloat the repository and hide local changes.",
      solution: "The Dockerfile fetches one pinned upstream commit, and the repository holds only Nexus code and contributed plugins.",
    },
    {
      challenge: "Rebuilding containers could wipe installed plugins and course files.",
      solution: "Moodle code, file storage, database and cache data live in named Docker volumes that persist across rebuilds.",
    },
    {
      challenge: "Provisioning scripts touch accounts and courses.",
      solution: "They resolve courses by exact short name, refuse ambiguous matches, offer dry runs and never log passwords.",
    },
  ],
  outcome: [
    "The repository pins Moodle 4.5.12+ on the 4.5 branch and contains three custom Nexus plugins, the Nexus theme and the contributed plugins and themes listed above.",
    "A seven-service Docker Compose environment with backup and restore scripts is documented in the repository.",
    "No public LMS link is listed, and no learner data is stored in the repository.",
  ],
  verifiedOn: "2026-12-12",
};

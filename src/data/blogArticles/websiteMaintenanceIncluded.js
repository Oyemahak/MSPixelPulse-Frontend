import { callout, checklist, figure, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, founderByline, maintenanceQuoteCta, sources } from "./sources.js";

// Existing URL, rewritten on 12 December 2026 to answer "what is included in
// professional website maintenance" in full instead of adding a third
// maintenance article. The slug and original publish date are unchanged.
const slug = "website-maintenance-small-businesses";

export const websiteMaintenancePost = {
  slug,
  title: "What Is Included in Professional Website Maintenance?",
  category: "Maintenance",
  pillar: "Performance & Care",
  tags: ["Website maintenance", "Maintenance cost", "WordPress care", "Small business", "Canada"],
  excerpt:
    "The seven things professional website maintenance covers, what it normally leaves out, how often each task should happen, and what it costs per month or per hour in Canada.",
  seoTitle: "What Is Included in Professional Website Maintenance?",
  metaDescription:
    "What professional website maintenance includes and excludes, how often each task should happen, and what it costs per month or per hour in Canada.",
  cover: "/blog/website-maintenance-guide.webp",
  coverAlt: "Editorial cover showing website maintenance tools, backups, updates, security, and performance checks",
  ...founderByline,
  publishedAt: "2026-07-12",
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Professional website maintenance is the routine work that keeps a site secure, working and accurate: software updates, backups that can be restored, checks that the site and its forms are up, security monitoring, performance checks, small content corrections, and a record of what was done. It does not normally include new pages, redesigns or new features. In Canada it is sold as a monthly plan or by the hour.",
    points: [
      "A Toronto agency guide (April 2026) lists basic managed WordPress care at $75–$250 CAD a month.",
      "MSPixelPulse bills maintenance at **$25 CAD per approved hour** instead of a fixed monthly plan. See [pricing](/pricing).",
      "The test of any plan is simple: can the provider show you last month's report and a restored backup?",
    ],
  },
  sections: [
    {
      heading: "The seven things maintenance should cover",
      blocks: [
        table({
          caption: "Core maintenance tasks",
          columns: ["Task", "What it means in practice", "Typical rhythm"],
          rows: [
            ["Software updates", "Applying updates to the platform, plugins, themes or code libraries, then checking the site still works", "Security fixes promptly; everything else monthly"],
            ["Backups", "Copies of the files and database kept somewhere other than the web server, with a restore actually tested", "Daily or weekly copies; restore test at least twice a year"],
            ["Uptime and form checks", "Confirming the site loads and that contact, booking and payment paths deliver", "Automated uptime checks; manual form test monthly"],
            ["Security", "Reviewing who has access, enforcing strong logins, scanning for malware, renewing the security certificate", "Monthly review; access review when staff change"],
            ["Performance", "Checking page speed on mobile and fixing what has slowed it down", "Quarterly"],
            ["Content accuracy", "Correcting hours, prices, staff, links and policies when the business changes", "As changes happen; full read-through yearly"],
            ["Reporting", "A short note of what was done, what was found and what is recommended", "Monthly, or after each session of work"],
          ],
        }),
        "On WordPress, the platform applies minor core updates automatically by default, and its documentation advises backing up before any manual update. Plugins and themes are where most of the monthly work sits. If you run WordPress, the [plugin audit checklist](/blog/wordpress-plugin-audit-small-business) shows how to cut that workload.",
        figure({
          src: "/blog/illustrations/website-maintenance-schedule.svg",
          alt: "Maintenance schedule grouped into four rhythms: weekly backups and uptime checks, monthly updates and form tests, quarterly speed and access reviews, and yearly restore tests and content read-throughs",
          width: 880,
          height: 660,
          caption: "Different tasks need different rhythms. A plan that lists none is not really a plan.",
        }),
      ],
    },
    {
      heading: "What is usually not included",
      blocks: [
        "Disputes about maintenance are nearly always about scope. These are normally separate, and a good agreement says so.",
        ul([
          "**New pages, features or integrations.** That is development, quoted separately.",
          "**Redesigns and migrations.**",
          "**Writing new content** or producing photos and video.",
          "**Search marketing campaigns** and advertising.",
          "**Third-party costs**: hosting, the domain, paid plugins, platform subscriptions, email services and payment fees.",
          "**Recovery from an incident that predates the agreement**, such as cleaning up an already-compromised site.",
          "**Problems inside someone else's service**, such as a booking tool's outage.",
        ]),
        "Privileged logins should live in a password manager or the platform's own access controls, not in email threads. And a backup is only useful when its ownership, retention period and restoration have been tested.",
      ],
    },
    {
      heading: "Not every website needs the same care",
      blocks: [
        table({
          caption: "Maintenance needs by type of site",
          columns: ["Type of site", "What changes most", "Care it needs"],
          rows: [
            ["Custom-coded brochure site", "Very little: content, and occasional library updates", "Uptime and form checks, content corrections, periodic dependency updates"],
            ["WordPress business site", "Core, theme and plugin updates", "Monthly updates with a check afterwards, backups, security review"],
            ["Online store", "Orders, payments, stock, shipping rules", "Everything above, plus a test purchase and payment checks after every update"],
            ["Learning platform such as Moodle", "Users, courses, uploaded files; a major release every six months", "Planned upgrades on a long-term support release, database and file backups, restore tests"],
          ],
        }),
        "Store owners should also read [WooCommerce maintenance for a small business store](/blog/woocommerce-maintenance-small-business-store).",
      ],
    },
    {
      heading: "What it costs in Canada",
      blocks: [
        "There is no official price list, so the table uses figures that providers and vendors publish. Treat them as planning ranges.",
        table({
          caption: "Published maintenance prices (CAD)",
          columns: ["Model", "Published figure", "Source"],
          rows: [
            ["Basic managed WordPress care plan", "$75–$250 per month", "Shift8 Web, Toronto pricing guide, 23 April 2026"],
            ["Care for larger or mission-critical sites", "$250–$1,000 or more per month", "Same guide"],
            ["Hosting with maintenance and updates, advertised in Brampton", "$50 per month", "websitedesignbrampton.com"],
            ["General running costs", "From $25 per month to several hundred", "GoDaddy Canada guide, 22 April 2026"],
            ["Freelance developer, hourly", "$60–$120 per hour", "Shift8 Web guide"],
            ["MSPixelPulse maintenance and small updates", "$25 per approved hour", "[MSPixelPulse pricing](/pricing)"],
          ],
          note: "All checked 12 December 2026. Monthly plans differ in what they include, so compare the task list, not only the price.",
        }),
        "To compare hourly with monthly, estimate the time. As an illustration only: a simple site that needs two hours of care a month at $25 an hour would cost $50 a month, or $600 a year. A busier site needs more hours, and some months need none.",
        callout(
          "Monthly plan or hourly?",
          "A monthly plan suits a site that changes constantly or cannot afford downtime, because someone is always watching. Hourly suits a stable site whose owner wants to pay only for approved work. Either way, hosting, domains and paid tools are billed separately unless the agreement says otherwise.",
        ),
      ],
    },
    {
      heading: "What a maintenance agreement should say",
      blocks: [
        checklist([
          "The tasks included, and how often each is done.",
          "How quickly the provider responds to an urgent fault, and what counts as urgent.",
          "Who holds the hosting, domain and administrator accounts. It should be you.",
          "Where backups are stored, how long they are kept, and when a restore was last tested.",
          "What the monthly or per-session report contains.",
          "What is excluded, and the rate for excluded work.",
          "How either side ends the arrangement, and what is handed back.",
        ]),
        "Be cautious of “unlimited” support. It creates uncertainty for both sides. If you are choosing between providers, the [website maintenance plan buying guide](/blog/website-maintenance-plan-buying-guide) covers the comparison, and our [website maintenance service](/services/website-maintenance) page explains how we scope it.",
      ],
    },
    {
      heading: "A thirty-minute monthly routine you can do yourself",
      blocks: [
        checklist(
          [
            "Open the site on your phone and tap through the main pages.",
            "Send a test message through every form, and confirm it arrives.",
            "Apply pending updates, one at a time, after checking a backup exists.",
            "Confirm the latest backup is recent and stored off the server.",
            "Check hours, prices, staff names and the copyright year.",
            "Run the home page through PageSpeed Insights and note the mobile result.",
            "Write down what you did, with the date.",
          ],
          "For owners who look after their own site",
        ),
        "If that list feels like too much every month, that is the case for paying someone. If it feels easy, you may only need help when something breaks. Either way, test the restore: a [backup and recovery plan](/blog/website-backup-recovery-plan-small-business) is the part people skip.",
      ],
    },
    {
      heading: "What maintenance cannot promise",
      blocks: [
        "Maintenance does not guarantee that a website will never fail, be attacked or lose search visibility. It reduces avoidable risk: clear ownership, tested backups, timely updates and regular checks mean small issues are found early and recovery is quick. Google's “good” thresholds for page experience, such as main content loading in 2.5 seconds or less, are targets to work toward, not outcomes any provider controls completely. Our [survey of Brampton business websites](/blog/brampton-small-business-website-report-2027) shows how often these things slip, from security errors to web addresses that lead nowhere.",
      ],
    },
  ],
  faq: [
    {
      question: "How much does website maintenance cost per month in Canada?",
      answer: "Published figures range from about $50 a month for basic hosting-with-updates offers, through $75–$250 a month for managed WordPress care, to $1,000 or more for large or critical sites. Hourly arrangements, such as our $25 per approved hour, cost whatever the site actually needs.",
    },
    {
      question: "Is hosting the same as maintenance?",
      answer: "No. Hosting is the server your site runs on. Maintenance is the work of keeping the site's software, content and backups in order. Some plans bundle both, so check which you are being quoted for.",
    },
    {
      question: "Does a site that is not on WordPress need maintenance?",
      answer: "Less, but not none. A custom-coded site still needs working forms, a valid security certificate, accurate content, occasional library updates and someone who knows how to deploy a change.",
    },
    {
      question: "Who can maintain my website in Toronto, Mississauga or elsewhere in the GTA?",
      answer: "Any provider who can show you a recent report and a tested restore. MSPixelPulse is an online-first Canadian agency that maintains websites for businesses across Toronto, Mississauga, Brampton and the rest of the GTA remotely, including sites it did not build. See [website maintenance and support](/services/website-maintenance) for what is covered and how the hourly rate works.",
    },
    {
      question: "Can I do it myself?",
      answer: "Often, yes, for a simple site. Use the thirty-minute routine above. Bring in help for updates you are unsure about, for anything involving payments, and for restoring a backup.",
    },
  ],
  resources: [
    sources.wordpressUpdating,
    sources.webVitals,
    sources.pageSpeed,
    sources.torontoAgencyGuide,
    sources.godaddyCaCost,
  ],
  relatedService: { to: "/services/website-maintenance" },
  related: [
    "website-maintenance-plan-buying-guide",
    "website-backup-recovery-plan-small-business",
    "wordpress-plugin-audit-small-business",
  ],
  finalCta: maintenanceQuoteCta(slug),
};

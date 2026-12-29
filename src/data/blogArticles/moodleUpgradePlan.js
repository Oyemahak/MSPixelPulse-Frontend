import { callout, checklist, h3, steps, table, ul } from "../blogBlocks.js";
import { contactCta, founderByline } from "./sources.js";

const slug = "moodle-4-5-to-5-3-upgrade-plan-small-schools";

// Every page below was reopened on 29 December 2026. docs.moodle.org was not
// readable that day, so nothing here is attributed to it.
const moodleReleaseCalendar = {
  label: "Moodle developer resources: Releases",
  url: "https://moodledev.io/general/releases",
  note: "Release dates and the end of general and security support for each version. Checked 29 December 2026.",
};
const moodle53Release = {
  label: "Moodle developer resources: Moodle 5.3 release notes",
  url: "https://moodledev.io/general/releases/5.3",
  note: "Minimum server requirements, the earliest version you can upgrade from, and removal of the Classic theme. Checked 29 December 2026.",
};
const moodle45Release = {
  label: "Moodle developer resources: Moodle 4.5 release notes",
  url: "https://moodledev.io/general/releases/4.5",
  note: "Minimum server requirements for 4.5, and the earliest version it can be upgraded from. Checked 29 December 2026.",
};
const moodle51Release = {
  label: "Moodle developer resources: Moodle 5.1 release notes",
  url: "https://moodledev.io/general/releases/5.1",
  note: "The upgrade notice about the new public folder and moving existing plugins. Checked 29 December 2026.",
};
const moodle50Release = {
  label: "Moodle developer resources: Moodle 5.0 release notes",
  url: "https://moodledev.io/general/releases/5.0",
  note: "Bootstrap 5 in the Boost theme, and the features removed from core, including Chat, Survey and the Atto editor. Checked 29 December 2026.",
};
const moodlePhp = {
  label: "Moodle developer resources: PHP support",
  url: "https://moodledev.io/general/development/policies/php",
  note: "Which PHP versions each Moodle release accepts. Checked 29 December 2026.",
};
const moodleUpgradeNotes = {
  label: "Moodle on GitHub: upgrade notes for the 5.3 branch",
  url: "https://github.com/moodle/moodle/blob/MOODLE_503_STABLE/UPGRADING.md",
  note: "What happens to Classic theme settings and block positions, and where Atto can still be found. Checked 29 December 2026.",
};
const moodleChatPlugin = {
  label: "Moodle HQ on GitHub: Chat plugin",
  url: "https://github.com/moodlehq/moodle-mod_chat",
  note: "States that the plugin is archived and no longer actively maintained. Checked 29 December 2026.",
};
const moodleEnvironmentPage = {
  label: "Moodle on GitHub: the requirements file supplied with Moodle 4.5",
  url: "https://github.com/moodle/moodle/blob/MOODLE_405_STABLE/admin/environment.xml",
  note: "The list behind the Environment check, including the 5.3 requirements. Version 4.5.13 is the first 4.5 update with them. Checked 29 December 2026.",
};
const moodleConfigSample = {
  label: "Moodle on GitHub: sample configuration file for 5.3",
  url: "https://github.com/moodle/moodle/blob/MOODLE_503_STABLE/config-dist.php",
  note: "The settings that stop a test server from sending email and text messages to real users. Checked 29 December 2026.",
};
const moodlePlans = {
  label: "Moodle: pricing and plans",
  url: "https://moodle.com/pricing/",
  note: "MoodleCloud is described as hosted and upgraded by Moodle. Checked 29 December 2026.",
};

export const moodleUpgradePlanPost = {
  slug,
  title: "Moodle 4.5 to 5.3 LTS: An Upgrade Plan for Small Schools",
  category: "Moodle LMS",
  pillar: "Education & LMS",
  tags: ["Moodle LMS", "Moodle upgrade", "Moodle 5.3 LTS", "Private school", "Training providers"],
  excerpt:
    "Moodle 4.5 gets security fixes until 4 October 2027, so summer 2027 is the comfortable window for most schools. Here is what changes, what breaks, and what to do each month.",
  seoTitle: "Moodle 4.5 to 5.3 Upgrade Plan for Small Schools",
  metaDescription:
    "Moodle 4.5 security support ends 4 October 2027. A month-by-month plan to reach 5.3 LTS for small schools, with server checks and an inventory worksheet.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a person at a desk taking notes in front of two screens of charts",
  coverCaption: "Stock photo. An inventory comes before any upgrade.",
  ...founderByline,
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  shortAnswer: {
    text: "If your school runs Moodle 4.5, you do not need to upgrade this week, but you do need a plan this winter. Security fixes for 4.5 end on 4 October 2027. Moodle 5.3 LTS is covered until 1 October 2029, and you can move to it directly. For most schools, the safest window is July 2027, after a full rehearsal on a test copy.",
    points: [
      "Start with an inventory. Your theme and added plugins decide how hard the upgrade is.",
      "Check the server early. Version 5.3 needs PHP 8.3 and a newer database than 4.5 did.",
      "Look for Chat, Survey and the Classic theme. They are no longer part of standard Moodle.",
    ],
  },
  sections: [
    {
      heading: "Do we need to upgrade Moodle now, or can it wait?",
      blocks: [
        "Nobody wants to touch a learning platform that teachers finally know how to use. If you are on 4.5, you have time to do this calmly, as long as the plan starts before spring.",
        "An administrator can see your version number on the Notifications page under Site administration. Then find your row.",
        table({
          caption: "How long each Moodle version gets security fixes",
          columns: ["Your version", "Security fixes end", "What to do"],
          rows: [
            ["4.4 or older", "Already ended", "Move now. Version 4.4 can go straight to 5.3. Anything older needs a stop in between"],
            ["4.5 LTS", "4 October 2027", "Plan now, upgrade in summer 2027"],
            ["5.0", "Ended 5 October 2026", "Do not wait for summer. Use the next quiet week"],
            ["5.1", "19 April 2027", "Upgrade before that date. March break may suit"],
            ["5.2", "4 October 2027", "Same deadline as 4.5"],
            ["5.3 LTS", "1 October 2029", "Install the regular updates and relax"],
          ],
          note: "LTS means long-term support. Dates are from Moodle's release calendar, checked 29 December 2026. Moodle says release dates may vary slightly.",
        }),
        "One job should not wait for summer. Moodle still publishes security updates for 4.5, and 4.5.17 came out on 7 December 2026. If your number is lower, ask when it will be installed.",
      ],
    },
    {
      heading: "What does Moodle 5.3 need from our server?",
      blocks: [
        "Check this first. Old hosting can stop the upgrade before it starts.",
        table({
          caption: "Minimum requirements: Moodle 4.5 compared with 5.3",
          columns: ["Item", "Moodle 4.5", "Moodle 5.3"],
          rows: [
            ["PHP (the language Moodle runs on)", "8.1", "8.3"],
            ["Database, if MariaDB", "10.6.7", "11.4"],
            ["Database, if MySQL", "8.0", "8.4"],
            ["Database, if PostgreSQL", "13", "17"],
            ["Oldest version you can upgrade from", "4.1.2", "4.4"],
            ["Folder the web server points to", "The main Moodle folder", "A new folder inside it, called public"],
          ],
          note: "You need one database, not all three. Sources: Moodle's release notes for 4.5, 5.1 and 5.3, checked 29 December 2026.",
        }),
        "PHP 8.3 works with both 4.5 and 5.3, so you can move PHP months ahead and have one less thing changing in July.",
        "The public folder arrived in version 5.1. Moodle warns that some sites show error messages after upgrading because the web server still points to the old place. Plugins you already had must also be moved into the new folder by hand.",
        callout(
          "A free server check in five minutes",
          "In Moodle 4.5.13 or later, open Site administration, then Server, then Environment, and pick 5.3 from the version list. Moodle compares your server with what 5.3 needs. Send a screenshot to your host. If 5.3 is missing, install the latest 4.5 update first. Skip the “Update component” button for now: the file it downloaded on 29 December 2026 stopped at version 5.1.",
        ),
      ],
    },
    {
      heading: "What is most likely to break in the upgrade?",
      blocks: [
        "Expect the trouble in what was added over the years, not in standard courses.",
        ul([
          "**A custom theme.** Moodle 5.0 moved its standard Boost theme to Bootstrap 5, a newer version of the toolkit behind its buttons, menus and layouts. Test a theme built for 4.5, and expect some repair.",
          "**The Classic theme.** It is gone from 5.3. Moodle copies some settings to Boost, such as your brand colour, but it does not keep block positions.",
          "**Chat and Survey activities.** Both left standard Moodle in 5.0. Moodle HQ's Chat plugin is now marked as archived and no longer maintained, so choose a replacement instead of carrying it forward.",
          "**The Atto text editor.** Also removed in 5.0. It can still be added as a plugin, but moving teachers to the current editor, TinyMCE, leaves you with less to maintain.",
          "**Plugins without a 5.3 release.** Each one needs a decision: update, replace, repair or retire.",
        ]),
        "Warn your developer about one trap. A school that truly needs Classic must install it separately before the upgrade runs. Installed afterwards, it does not get its old settings back.",
      ],
    },
    {
      heading: "The inventory worksheet: what have we actually got?",
      blocks: [
        "Copy this table into a spreadsheet and add one line per item. The Plugins overview page in Moodle can list “Additional plugins” only, which is a good start. Ask a teacher to help. They know what is really used.",
        table({
          caption: "Moodle upgrade inventory",
          columns: ["Item", "What to write down", "Decision to make"],
          rows: [
            ["Moodle version", "Full number, such as 4.5.17", "Update within 4.5 first?"],
            ["Server", "PHP version, database type and version, and who can change them", "Can this host run 5.3?"],
            ["Theme", "Name, who built it, and what was customized", "Keep, repair or return to Boost?"],
            ["Each added plugin", "Name, what it does, which courses use it, and whether a 5.3 version exists", "Update, replace, repair or retire?"],
            ["Chat, Survey, Atto", "Courses and teachers still using them", "What replaces each one?"],
            ["Connected systems", "Sign-in, school website, student records, video meetings, payments", "Who tests each connection?"],
            ["Custom code", "Reports, scripts, changes to Moodle's own files, and where the code is kept", "Still needed? Who understands it?"],
            ["Email", "Which service sends password resets and notices", "Who confirms delivery after the upgrade?"],
            ["Backups", "Where they are kept, who can reach them, and the date of the last restore test", "Is a test due?"],
            ["People", "Who approves the upgrade, who tests it, and who answers questions in September", "Are they available in July?"],
          ],
        }),
        "If nobody can fill in a row, mark it “unknown” and ask your provider about it first.",
      ],
    },
    {
      heading: "A month-by-month plan around the school year",
      blocks: [
        "This suits a school that runs from September to June. If you teach through the summer, find your quietest two weeks before October and count back six months.",
        table({
          caption: "January to October 2027",
          columns: ["Month", "Main job", "You are done when"],
          rows: [
            ["January", "Fill in the inventory. Install the latest 4.5 update", "Every row has an answer or says “unknown”"],
            ["February", "Run the Environment check. Ask the host about PHP and the database", "You have a written yes or no from the host"],
            ["March", "Make a private test copy from a real backup", "Staff can sign in to the copy"],
            ["April", "Upgrade the copy. List what broke. Decide on each plugin", "You have a repair list and a quote"],
            ["May", "Fix the theme and plugins. Two teachers try real tasks", "The teachers say they could work in it"],
            ["June", "Finish grades and reports. Rehearse once more from a fresh backup", "You know how long the upgrade takes"],
            ["July", "Back up, upgrade the live site, test, reopen", "The checklist below is complete"],
            ["August", "Update teacher guides, set up fall courses, show teachers around", "Teachers have used it before students arrive"],
            ["September", "Watch support questions, email and backups", "Two calm weeks have passed"],
            ["4 October", "Security fixes for 4.5 end", "You are already on 5.3"],
          ],
          note: "The deadline is Moodle's. The rest of the schedule is our suggestion.",
        }),
        "If July goes badly, you still have August. A September upgrade leaves no such room.",
      ],
    },
    {
      heading: "How do we rehearse without putting student data at risk?",
      blocks: [
        steps([
          {
            title: "Back up all the parts together",
            body: "You need the database, the folder of uploaded files, and the Moodle code with its plugins and settings, all from the same moment. Our [backup and recovery guide](/blog/website-backup-recovery-plan-small-business) explains how to run a restore drill.",
          },
          {
            title: "Restore to a private test site",
            body: "This shows whether the backup works. The copy holds real student records, so protect it with a password, limit who can enter, and delete it when you finish.",
          },
          {
            title: "Turn off messages before the copy goes on",
            body: "Moodle has settings that stop a test server from emailing or texting real users. Use them first, or families may get notices from the copy.",
          },
          {
            title: "Upgrade, time it and write it down",
            body: "Your notes become the plan for July and tell you how much downtime to announce.",
          },
          {
            title: "Agree on the point of no return",
            body: "Moodle has no button to go back to 4.5. Going back means restoring the backup, so decide beforehand who makes that call and by what hour.",
          },
        ]),
        h3("The live-day checklist"),
        checklist(
          [
            "Sign in as an administrator, a teacher and a student.",
            "Open three busy courses on a phone and on a laptop.",
            "Submit an assignment as a student, then grade it as a teacher.",
            "Finish a quiz and compare the mark in the gradebook.",
            "Compare one class's grades with an export saved before the upgrade.",
            "Request a password reset and confirm the email arrives.",
            "Test every connected system on your inventory.",
            "Confirm that scheduled tasks are running and that tonight's backup completes.",
          ],
          "Do not reopen the site until these pass",
        ),
      ],
    },
    {
      heading: "What does our own Moodle work tell us?",
      blocks: [
        "Our [Nexus Education Private School LMS](/projects/nexus-education-private-school-lms) case study describes a Moodle 4.5 LTS setup with PHP 8.3 and MariaDB 11.4. On paper, both already meet the 5.3 minimums.",
        "That does not make it ready. It also has a custom theme, three custom plugins and several contributed ones, and each would need checking. We have not completed a 5.3 upgrade for it. A server that passes tells you nothing about the plugins.",
      ],
    },
    {
      heading: "What should we ask a Moodle provider, and what moves the price?",
      blocks: [
        "Five things move the price: the number of added plugins, how custom the theme is, whether the server must change, how many systems are connected, and whether good backups already exist. Before anyone sees your inventory, a price is a guess.",
        callout(
          "Copy this message to your host or developer",
          "“Hello. We run Moodle [version] and plan to move to 5.3 LTS in July 2027. Please tell us: (1) Can our server run PHP 8.3 and the database version 5.3 needs? (2) Can the web server be pointed to Moodle's public folder? (3) Which of the plugins on the attached list have a 5.3 version? (4) Will you rehearse on a private copy first, and what does that cost? (5) Who restores the site if the upgrade fails, and how long would that take? Please reply in writing by [date].”",
        ),
        "Our published starting price for Moodle work is $1,000 CAD, and approved maintenance is $25 CAD per hour with no monthly contract. An upgrade gets its own written quote once the inventory is clear. See what our [Moodle LMS development service](/services/moodle-lms-development) covers, and [how to compare Moodle quotes](/blog/custom-moodle-lms-development-canada) from any provider, including us.",
        callout(
          "Independence",
          "MSPixelPulse is an independent service provider and is not affiliated with or endorsed by Moodle HQ.",
        ),
      ],
    },
  ],
  faq: [
    {
      question: "Do we have to install 5.0, 5.1 and 5.2 on the way?",
      answer:
        "No. Moodle 5.3 accepts upgrades from 4.4 or later, so 4.5 can go straight there. You do receive all the changes from those versions at once, so test with that in mind.",
    },
    {
      question: "Will Moodle stop working on 4 October 2027?",
      answer:
        "No. The site will still open and teachers may notice nothing. But a weakness found after that date stays open on a site that holds student names, work and grades.",
    },
    {
      question: "Should we wait for Moodle 6.0 instead?",
      answer:
        "For a small school, probably not. Version 6.0 is planned for 19 April 2027, but its security support is due to end on 18 October 2028. That is almost a year before 5.3 LTS runs out.",
    },
    {
      question: "We use MoodleCloud. Does this plan apply to us?",
      answer:
        "Mostly not. Moodle describes MoodleCloud as hosted and upgraded by Moodle, so the server work is not yours. Ask when your site moves to the next version, then use the live-day checklist afterwards.",
    },
  ],
  resources: [
    moodleReleaseCalendar,
    moodle53Release,
    moodle45Release,
    moodle51Release,
    moodle50Release,
    moodlePhp,
    moodleUpgradeNotes,
    moodleChatPlugin,
    moodleEnvironmentPage,
    moodleConfigSample,
    moodlePlans,
  ],
  relatedService: { to: "/services/moodle-lms-development" },
  relatedProject: "nexus-education-private-school-lms",
  related: [
    "moodle-lms-setup-private-schools",
    "custom-moodle-lms-development-canada",
    "website-backup-recovery-plan-small-business",
  ],
  finalCta: contactCta(slug, "moodle-lms-development", {
    heading: "Not sure how hard your Moodle upgrade will be?",
    body: "Send us your version number and whatever you have of the inventory, even if half the rows say “unknown”. We will reply in plain language with the likely sticking points and a sensible first step.",
    label: "Ask about a Moodle upgrade",
  }),
};

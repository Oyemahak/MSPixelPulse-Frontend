import { callout, checklist, figure, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, auditCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "school-website-accessibility-performance-ontario";

export const schoolAccessibilityPerformancePost = {
  slug,
  title: "AODA and WCAG Essentials for Ontario School Websites",
  category: "Accessibility",
  pillar: "Education & LMS",
  tags: ["AODA", "WCAG", "School website", "Accessibility", "Website performance", "Ontario"],
  excerpt:
    "Which Ontario schools must meet WCAG 2.0 Level AA, what every school has to do regardless of size, the trouble spots unique to school websites, and the speed targets that matter on a parent's phone.",
  seoTitle: "School Website Accessibility: AODA & WCAG in Ontario",
  metaDescription:
    "Which Ontario schools must meet WCAG 2.0 Level AA under the AODA, what to fix first on a school website, and the speed targets that matter on phones.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a school web page with accessibility checks beside three speed gauges",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Under Ontario's accessibility law (the AODA), designated public sector organizations and businesses or non-profits with 50 or more employees must make their public websites meet WCAG 2.0 Level AA. A private school with fewer than 50 employees is not covered by that specific website rule, but it still has accessibility duties, and an accessible, fast website is a better admissions tool for every family.",
    points: [
      "Businesses and non-profits with 20 or more employees must file an accessibility compliance report every three years. The deadline in the current cycle is **31 December 2026**.",
      "Every organization, at any size, must tell the public it will provide information in accessible formats on request.",
      "For speed, aim for Google's “good” thresholds: LCP 2.5 seconds or less, INP 200 milliseconds or less, CLS 0.1 or less.",
    ],
  },
  sections: [
    {
      heading: "Who has to comply, in plain terms",
      blocks: [
        callout(
          "General information, not legal advice",
          "This section summarizes Ontario government guidance read on 12 December 2026. Confirm your school's category and obligations with a qualified adviser.",
          "caution",
        ),
        "The Ontario government's guidance says that, as of 1 January 2021, you must make all public websites accessible if you are “a designated public sector organization” or “a business or non-profit organization with 50 or more employees”. The requirement applies to websites and web content published after 1 January 2012, and it falls on the organization that controls the site, directly or through a contract.",
        figure({
          src: "/blog/illustrations/aoda-website-rule-decision.svg",
          alt: "Decision diagram: designated public sector organizations and organizations with 50 or more employees must meet WCAG 2.0 Level AA; organizations with 20 to 49 employees must file a compliance report; all organizations must provide accessible formats on request",
          width: 880,
          height: 660,
          caption: "The website rule depends on category and employee count. Some duties apply at every size.",
        }),
        "Most private schools fall under “businesses and non-profits”, the category Ontario uses for every organization that is not in the designated public sector. Employee count then decides what applies. Count full-time, part-time, seasonal and contract employees in Ontario; do not count volunteers or independent contractors.",
        table({
          caption: "AODA duties that touch a school's website and communications",
          columns: ["Employees in Ontario", "Public website must meet WCAG 2.0 Level AA?", "Other duties to know"],
          rows: [
            ["1 to 19", "Not required by the website rule", "Create accessibility policies; train staff and volunteers; tell the public you will provide accessible formats on request"],
            ["20 to 49", "Not required by the website rule", "All of the above, plus file an accessibility compliance report every three years. The deadline in the current cycle is 31 December 2026"],
            ["50 or more", "Yes", "All of the above, plus document your policies, post a multi-year accessibility plan on your website, and review it at least every five years"],
            ["Designated public sector", "Yes, at any size", "Compliance reports every two years"],
          ],
          note: "Source: ontario.ca, “Accessibility rules for businesses and non-profits” and “How to make websites accessible”, read 12 December 2026.",
        }),
        h3("Extra rules for educational and training organizations"),
        "Ontario's guidance adds duties for educational and training institutions: train educators on accessibility awareness and accessible course delivery, and, when asked, provide educational or training materials, student records and program information in an accessible format. Whether your school counts as an educational or training institution under the regulation is a question to confirm with your adviser; building as if it does costs little. The website-specific rule exempts internal sites such as intranets, but the duty to provide an accessible alternative on request still applies to them.",
      ],
    },
    {
      heading: "WCAG 2.0, 2.1 or 2.2?",
      blocks: [
        "Ontario's regulation refers to WCAG 2.0 Level AA, with two exceptions: live captions (1.2.4) and pre-recorded audio description (1.2.5). WCAG 2.0 dates from 2008. The W3C published WCAG 2.1 in 2018 and WCAG 2.2 in 2023, and states that the versions are backwards compatible: content that conforms to 2.2 also conforms to 2.1 and 2.0.",
        "So the practical instruction to a developer is simple: **build and test to WCAG 2.2 Level AA**. That satisfies the legal reference and covers newer needs such as mobile and touch use. The W3C itself encourages using the latest version.",
      ],
    },
    {
      heading: "What Level AA means on a school website",
      blocks: [
        "The standard has dozens of success criteria. These ten cover the failures most often seen on school sites, with the criterion number so you can hand the list to a developer.",
        table({
          caption: "Ten checks for a school website",
          columns: ["Check", "Where schools trip up", "WCAG criterion"],
          rows: [
            ["Images have text alternatives", "Event posters and infographics uploaded as pictures with no description", "1.1.1"],
            ["Videos have captions", "The virtual tour and promotional video", "1.2.2"],
            ["Headings are real headings", "Bold text used instead of heading levels on program pages", "1.3.1, 2.4.6"],
            ["Text has enough contrast", "School colours used for text on a coloured banner", "1.4.3"],
            ["Text can be enlarged", "Layouts that break or hide content at 200% zoom", "1.4.4"],
            ["Everything works by keyboard", "Drop-down menus and photo carousels", "2.1.1, 2.4.7"],
            ["Moving content can be paused", "Auto-rotating home page sliders", "2.2.2"],
            ["Links make sense on their own", "Rows of “Click here” and “Read more”", "2.4.4"],
            ["Forms explain errors", "Application forms that only turn a field red", "3.3.1, 3.3.2, 3.3.3"],
            ["Page language is declared", "Pages for international families in a second language", "3.1.1, 3.1.2"],
          ],
          note: "Criterion numbers are from the Level A and AA list on ontario.ca's “How to make websites accessible”.",
        }),
        "Two of these have their own guides on this site: [building an accessible brand colour palette](/blog/accessible-brand-colour-contrast-palette) and the [keyboard-accessible mobile menu checklist](/blog/keyboard-accessible-mobile-menu-checklist).",
      ],
    },
    {
      heading: "Trouble spots unique to schools",
      blocks: [
        ul([
          "**PDFs.** Calendars, handbooks, supply lists and fee schedules are often scanned images inside a PDF, which a screen reader cannot read at all. Publish the information as a web page first and offer the PDF as a download second.",
          "**Timetables as images.** A photo of a timetable has the same problem. Use a real table.",
          "**Third-party widgets.** Embedded calendars, maps, video players and chat tools bring their own accessibility. Ontario's guidance accepts that some content, such as certain maps, may be impossible to make accessible; if so, you must be ready to explain why and provide a summary when asked.",
          "**News posts written in a hurry.** Accessibility is lost one upload at a time. A one-page guide for whoever posts news does more than an annual audit.",
          "**Teacher-made course content.** Moodle's documentation points out that any teacher or student can add content, so the platform alone cannot make a course accessible.",
        ]),
      ],
    },
    {
      heading: "Performance: the other half of usability",
      blocks: [
        "A page that takes ten seconds to appear on a phone is a barrier too. Google's Core Web Vitals give three measurable targets, assessed at the 75th percentile of real visits, on mobile and desktop separately.",
        table({
          caption: "Core Web Vitals targets and common school causes",
          columns: ["Metric", "What it measures", "“Good” threshold", "Common cause on school sites"],
          rows: [
            ["Largest Contentful Paint (LCP)", "How quickly the main content loads", "2.5 seconds or less", "A full-width campus photo or background video in the header"],
            ["Interaction to Next Paint (INP)", "How quickly the page responds to a tap or click", "200 milliseconds or less", "Several chat, analytics and social widgets loading at once"],
            ["Cumulative Layout Shift (CLS)", "How much the page jumps while loading", "0.1 or less", "Images without set dimensions, and banners injected late"],
          ],
          note: "Source: web.dev, “Web Vitals”, last updated 31 October 2024.",
        }),
        "The fixes are usually unglamorous: properly sized images, fewer third-party scripts, and reserved space for everything that loads late. Our plain-English guide to [Core Web Vitals](/blog/core-web-vitals-small-business-websites) goes through each metric.",
      ],
    },
    {
      heading: "How to test in an afternoon",
      blocks: [
        "Ontario's guidance recommends combining automated assessment, assistive technology and feedback from people with disabilities, and keeping a record of what was fixed. This short routine follows that advice on four pages: home, admissions, one program page and the application form.",
        steps([
          { title: "Run an automated scan", body: "Use a free checker such as the Lighthouse accessibility audit built into Chrome. It finds missing labels, low contrast and missing alternative text, but automated tools catch only part of the picture." },
          { title: "Put the mouse away", body: "Press Tab through each page. You should always see where you are, reach every menu item and button, and never get stuck." },
          { title: "Zoom to 200%", body: "Nothing should overlap, disappear or need sideways scrolling to read." },
          { title: "Listen to a page", body: "Turn on the screen reader built into your phone or computer and listen to the home page and the form. Headings, links and field labels should make sense read aloud." },
          { title: "Open three PDFs", body: "Try to select the text. If you cannot, neither can assistive technology." },
          { title: "Test speed on mobile", body: "Run the same four pages through PageSpeed Insights and note LCP, INP and CLS." },
        ]),
        "Write down what you find with the date. That record is useful evidence of progress, and it is the brief your developer needs.",
      ],
    },
    {
      heading: "What to ask your web developer",
      blocks: [
        "The Ontario government publishes questions to ask a developer. They are worth using word for word.",
        checklist([
          "Are you familiar with WCAG 2.0 Level A and AA criteria?",
          "Have you built or refreshed an accessible website before, and can you share links or references?",
          "Do you code manually or with a program, and does that program support accessibility?",
          "Do you test using automated and manual assessments and assistive technology?",
          "Will the project plan say how the site will be tested, how it will be maintained, and who trains our staff to add accessible content?",
        ]),
        "Be wary of any product that promises compliance by adding a single line of code. The government's own testing advice is automated checks, manual checks and assistive technology together. If you are choosing a supplier, our [AODA and WCAG procurement checklist](/blog/aoda-wcag-website-procurement-checklist) goes deeper, and [accessible website design for Ontario businesses](/blog/accessible-website-design-ontario-businesses) covers the general case.",
      ],
    },
    {
      heading: "A 30-day plan",
      blocks: [
        steps([
          { title: "Week 1: find out where you stand", body: "Confirm your employee count and category. Run the afternoon test and list the issues by page template, not by page." },
          { title: "Week 2: fix the templates", body: "Navigation, focus styles, colour contrast and heading structure. Fixing a template fixes every page that uses it." },
          { title: "Week 3: forms and documents", body: "Repair the inquiry and application forms, and convert the three most-used PDFs into web pages." },
          { title: "Week 4: speed, statement and habits", body: "Resize the heaviest images, remove unused widgets, add a note that accessible formats are available on request, and give content editors a one-page guide." },
        ]),
        "If your school has 20 or more employees, add one more task: the accessibility compliance report, with a deadline of 31 December 2026. If you have missed it, file as soon as you can. Ontario describes filing as a legal obligation under the AODA, and organizations with fewer than 20 employees do not file but must still meet the requirements that apply to them.",
      ],
    },
  ],
  faq: [
    {
      question: "Is a private school a “designated public sector organization”?",
      answer: "Ontario's guidance defines businesses and non-profits as all organizations that are not part of the designated public sector, and the designated organizations are listed in the regulations. Most private schools fall in the business and non-profit category, but check the lists or ask an adviser if you are unsure.",
    },
    {
      question: "We have fewer than 50 employees. Why bother?",
      answer: "Because families include people with disabilities, because accessible pages are easier for everyone to use on a phone, and because retrofitting later costs more than building it in. You also still have duties around accessible formats, customer service and staff training.",
    },
    {
      question: "Do we need an accessibility statement on the website?",
      answer: "Every organization must let the public know it will provide information in accessible formats on request, and a note on the website is one accepted way. Organizations with 50 or more employees must also post their multi-year accessibility plan.",
    },
    {
      question: "Does this apply to our Moodle site?",
      answer: "The website rule exempts internal sites such as intranets and extranets, and whether a login-only learning platform counts is a question for your adviser. Either way, educational organizations must provide accessible versions of learning materials when asked, so it is sensible to hold the LMS to the same standard.",
    },
  ],
  resources: [
    sources.ontarioAccessibleWebsites,
    sources.ontarioAccessibilityRules,
    sources.ontarioComplianceReport,
    sources.ontarioAccessibleInformation,
    sources.wcagOverview,
    sources.webVitals,
    sources.pageSpeed,
    sources.moodleAccessibility,
  ],
  relatedService: { to: "/services/school-websites" },
  relatedProject: "nexus-education-private-school",
  related: [
    "aoda-wcag-website-procurement-checklist",
    "accessible-website-design-ontario-businesses",
    "private-school-website-cost-canada",
  ],
  finalCta: auditCta(slug, {
    heading: "Check your school website before the next admissions season",
    body: "The free MSPixelPulse website audit checks one page for basics such as headings, image alt text, form labels, page language, security and speed signals, in plain language. It is a first pass, not a full accessibility review, so pair it with the afternoon test above.",
    label: "Run a free website audit",
  }),
};

import { callout, checklist, figure, h3, table } from "../blogBlocks.js";
import { BATCH_DATE, demoCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "private-school-website-cost-canada";

export const privateSchoolWebsiteCostPost = {
  slug,
  title: "How Much Does a Private School Website Cost in Canada?",
  category: "School Websites",
  pillar: "Education & LMS",
  tags: ["School website", "Private school", "Website cost", "Ontario", "Canada"],
  excerpt:
    "A budget guide for principals and school owners: realistic CAD ranges, the six things that move the price, and what a small school can leave out of the first version.",
  seoTitle: "Private School Website Cost in Canada (CAD) | MSPixelPulse",
  metaDescription:
    "What a private school website costs in Canada, in CAD: typical ranges, the six real cost drivers, and what a small school actually needs at launch.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a school website budget split into pages, admissions forms, content and yearly running costs",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "In the published prices cited below, a professionally built multi-page website runs from about $2,000 CAD to $20,000 CAD, depending on the provider and the size of the site, plus a few hundred dollars a year to keep it running. Where you land depends mostly on how many programs and courses you publish, how much of admissions happens online, and who prepares the content.",
    points: [
      "MSPixelPulse's published starting prices are **$2,000 CAD** for up to five core pages and **$3,000 CAD** for up to ten. Larger course catalogues are confirmed in a written quote. See [pricing](/pricing).",
      "A Toronto agency pricing guide published in April 2026 lists $3,000–$7,500 for 1–5 page sites and $7,500–$20,000 for 6–20 page sites.",
      "The learning platform (Moodle or similar) is a separate project with its own budget.",
    ],
  },
  sections: [
    {
      heading: "What the numbers look like in CAD",
      blocks: [
        "There is no public Canadian dataset that isolates school websites, so any single “average price” you read is a guess. What you can compare honestly are published prices for websites of a similar size. The table below does that and names each source. If your school has not opened yet, first check [what a new private school may say on its website](/blog/starting-private-school-ontario-website-lms-checklist).",
        table({
          caption: "Four ways to get a school website, with published prices",
          columns: ["Route", "One-time cost (CAD)", "Running cost", "Best suited to"],
          rows: [
            [
              "Do it yourself on a website builder",
              "Your own time",
              "CA$21–$109 per month on Squarespace's four plans, billed annually",
              "A tutoring centre or very small school with a handful of pages and a staff member who enjoys this work",
            ],
            [
              "Founder-led studio (MSPixelPulse)",
              "From $2,000 (up to five core pages) or from $3,000 (up to ten); larger scopes quoted in writing",
              "Domain, hosting and any paid tools, plus maintenance at $25 per approved hour",
              "Most small private schools that need a credible site and a named person to call",
            ],
            [
              "Established Toronto agency",
              "$3,000–$7,500 for 1–5 pages; $7,500–$20,000 for 6–20 pages",
              "Hosting alone $40–$150 per month; basic care plans $75–$250 per month",
              "Schools with a brand team, a large photo library and a formal procurement process",
            ],
            [
              "Custom platform",
              "The same agency guide lists custom web applications from $35,000",
              "Ongoing development and hosting",
              "Only when the website must behave like software, for example a parent portal with accounts",
            ],
          ],
          note: "Sources: Squarespace pricing page; MSPixelPulse [pricing](/pricing); “Pricing Web Design in Toronto: 2026 Guide for Business Owners”, Shift8 Web, published 23 April 2026. All checked 12 December 2026. The agency figures describe general business websites, not schools specifically, so treat them as planning ranges rather than quotes.",
        }),
        "The spread is wide because “school website” covers everything from a five-page site for a weekend language school to a 300-page catalogue for an inspected secondary school. The next section explains what moves a project from one end to the other.",
      ],
    },
    {
      heading: "The six things that move the price",
      blocks: [
        figure({
          src: "/blog/illustrations/private-school-website-cost-drivers.svg",
          alt: "Diagram of six school website cost drivers: course catalogue size, admissions forms, content readiness, platform and editing, accessibility and speed, and integrations",
          width: 880,
          height: 660,
          caption: "The six cost drivers. Catalogue size and content readiness usually matter more than visual design.",
        }),
        h3("1. Programs and the course catalogue"),
        "Ten program pages are a small job. Sixty credit courses, each with a code, prerequisite, description and fee, are not, unless they are built from structured data. On the [Nexus Education Private School website](/projects/nexus-education-private-school) we built the Ontario course catalogue from structured data with reusable course pages, so adding a course does not mean designing a new page. Ask any provider how course number 61 gets added, and by whom.",
        h3("2. Admissions and enrolment forms"),
        "A simple inquiry form is included in almost any package. A multi-step application with document uploads, conditional questions and a payment step is a project of its own. If admissions is your main bottleneck, read [how online enrolment systems help private schools](/blog/online-enrolment-systems-private-schools) before you scope the website.",
        h3("3. Content readiness"),
        "Schools that arrive with approved program descriptions, real photos, a fee schedule and current policies get a faster, cheaper project. If you need help, price it openly. On our plan builder, copywriting support is listed at $450 and moving content from an existing site at $350.",
        h3("4. Platform and day-to-day editing"),
        "If office staff will post news and update term dates, a content management system such as WordPress is usually the practical choice. A custom-coded site can be faster and more tailored, but changes go through a developer. Ask who will make routine changes before you choose.",
        h3("5. Accessibility and performance"),
        "Building to WCAG Level AA and testing it properly takes time. In Ontario it is a legal requirement for designated public sector organizations and for businesses and non-profits with 50 or more employees. The rules are explained in [school website accessibility and performance in Ontario](/blog/school-website-accessibility-performance-ontario).",
        h3("6. Integrations"),
        "A login link to your learning platform costs nothing. A tour-booking calendar, online payments, a second language or a connection to your student information system each add scope and, often, a monthly fee from the third-party tool.",
      ],
    },
    {
      heading: "What a small school actually needs",
      blocks: [
        "Parents read a school website to answer a short list of questions. Ontario's Ministry of Education publishes the questions it tells parents to ask before enrolling in a private school, and it is a ready-made content plan. The ministry also states that a private school must list on its website whether it can grant credits toward the Ontario Secondary School Diploma (OSSD).",
        checklist(
          [
            "**Programs and courses**, with grade levels, delivery mode and, for secondary schools, course codes.",
            "**OSSD status**: whether the school is inspected and can grant credits toward the diploma.",
            "**Admissions steps** in order, with the documents required at each step.",
            "**Fees and refund terms**, or a clear statement of how to get them.",
            "**Policies**: code of conduct, attendance, complaints, and access to student records.",
            "**People**: the principal, and whether teachers are certified by the Ontario College of Teachers.",
            "**How long the school has operated**, its location, hours and a monitored contact route.",
            "**A visible path for current students** to the learning platform and school calendar.",
          ],
          "A launch-ready school website answers these",
        ),
        "What most small schools can leave out of the first version: a custom parent portal, a mobile app, live chat that nobody staffs, a news section that will not be updated, and animation that slows the page down. Each can be added later if demand is real.",
      ],
    },
    {
      heading: "A worked example",
      blocks: [
        callout(
          "This is an illustration, not a quote",
          "The school below is fictional. The figures are arithmetic on prices published on our pricing page so you can see how a budget is assembled.",
        ),
        "Imagine a Grade 9–12 private school with 150 students, 14 core pages (home, about, admissions, fees, policies, contact and so on) and 45 credit courses. Staff want an inquiry form, a multi-step application form, and their existing text moved across.",
        table({
          caption: "Assembling a planning figure from published prices",
          columns: ["Line", "Published figure (CAD)", "Why it is there"],
          rows: [
            ["New website, 11 or more pages", "$4,500", "$1,000 base plus the $3,500 adjustment the plan builder shows for 11+ pages"],
            ["Advanced forms", "$350", "The multi-step application form"],
            ["Content migration", "$350", "Moving approved text from the old site"],
            ["Analytics setup", "$150", "Measuring inquiries and applications"],
            ["Plan builder estimate", "$5,350", "A planning figure. The 45-course catalogue is scoped and confirmed in a written quote"],
          ],
          note: "Source: the plan builder on MSPixelPulse [pricing](/pricing), checked 12 December 2026. All prices exclude tax. Hosting, domains and third-party tools are separate.",
        }),
        "Running costs sit on top. GoDaddy's Canadian guide (April 2026) puts a domain at about $20 a year and general hosting at roughly $6 to $100 a month, depending on the kind of site. Maintenance with us is billed at $25 per approved hour rather than a fixed monthly fee.",
      ],
    },
    {
      heading: "The website is not the learning platform",
      blocks: [
        "Schools often ask for “a website with student login”. In practice these are two systems with different jobs. The public website persuades and informs. The learning platform holds accounts, courses, submissions and grades, and needs its own hosting, backups and support plan.",
        "Keeping them separate is cheaper and safer. On the Nexus project the public website and the Moodle learning environment are deliberately kept separate. Our published starting price for [Moodle LMS and education portal work](/services/moodle-lms-development) is $1,000 CAD, and [what to plan for a Moodle setup](/blog/moodle-lms-setup-private-schools) explains what drives it.",
      ],
    },
    {
      heading: "Questions to ask before you sign",
      blocks: [
        checklist([
          "Who will own the domain name, the hosting account, the design files and the content?",
          "How is a new course, staff member or term date added, and can our office do it?",
          "Which pages and features are included, and which are explicitly excluded?",
          "How will accessibility be tested: automated checks only, or keyboard and screen-reader testing too?",
          "What happens after launch: training, a warranty period, and the hourly or monthly rate for changes?",
          "Which recurring third-party fees will we be paying, and in whose name are the accounts?",
        ]),
        "A provider who answers these in writing is giving you something more useful than a low headline price. Our [school website service](/services/school-websites) page describes how we scope this work.",
      ],
    },
  ],
  faq: [
    {
      question: "Can we launch a smaller site first and add the course catalogue later?",
      answer: "Yes, and it is often the sensible route. Launch the pages parents need to make a decision, then add the catalogue as a second phase once course data is clean. Ask for the site to be structured so the catalogue can be added without a rebuild.",
    },
    {
      question: "Is WordPress good enough for a private school?",
      answer: "For most small schools, yes. The CanSTEM Education website in our portfolio, from founder Mahak Patel's in-house role there, is a WordPress site that organizes programs, credit courses, admissions and forms. It is not an MSPixelPulse client project, but it shows what the platform can carry.",
    },
    {
      question: "Does our school website legally have to be accessible?",
      answer: "In Ontario, the website accessibility rule applies to designated public sector organizations and to businesses and non-profits with 50 or more employees. Smaller private schools are not covered by that specific rule, but have other accessibility duties and good reasons to build accessibly anyway.",
    },
    {
      question: "What decides how long the project takes?",
      answer: "Content, more than code. Projects move at the speed that program descriptions, photos, fees and policies are approved. Agree who signs off content before the project starts.",
    },
  ],
  resources: [
    sources.ontarioPrivateSchools,
    sources.ontarioAccessibleWebsites,
    sources.squarespaceCa,
    sources.godaddyCaCost,
    sources.torontoAgencyGuide,
  ],
  relatedService: { to: "/services/school-websites" },
  relatedProject: "nexus-education-private-school",
  related: [
    "online-enrolment-systems-private-schools",
    "digital-marketing-private-schools-ontario",
    "school-website-accessibility-performance-ontario",
  ],
  finalCta: demoCta(slug, {
    heading: "See your school's homepage before you set a budget",
    body: "Tell us about your programs, your admissions steps and the site you have today. MSPixelPulse prepares a free personalised demo so you can react to something real before any paid work begins.",
  }),
};

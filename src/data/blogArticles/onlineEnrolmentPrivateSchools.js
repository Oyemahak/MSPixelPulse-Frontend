import { callout, checklist, figure, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "online-enrolment-systems-private-schools";

export const onlineEnrolmentPrivateSchoolsPost = {
  slug,
  title: "How Online Enrolment Systems Help Private Schools",
  category: "Admissions",
  pillar: "Education & LMS",
  tags: ["Online enrolment", "Private school", "Admissions", "School website", "Student data"],
  excerpt:
    "What an online enrolment system really replaces, the five ways it helps a small school office, which level you need, and the privacy and payment details to plan first.",
  seoTitle: "How Online Enrolment Systems Help Private Schools",
  metaDescription:
    "How online enrolment helps a private school: fewer lost inquiries, data entered once, clear applicant status, plus the privacy and payment details to plan.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: an admissions flow moving from inquiry to application, review, offer and enrolled student",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "An online enrolment system replaces paper forms, emailed PDFs and re-typing with one connected flow: inquiry, application, documents, decision, fees and class placement. For a small private school the gains are fewer lost inquiries, information entered once, a visible status for every applicant, and student details that reach the learning platform without being typed again.",
    points: [
      "It does not have to be big. Many schools get most of the benefit from one well-built application form feeding one tracking list.",
      "Decide what personal information each stage really needs before you design a single field.",
      "For tuition, compare card fees with pre-authorized debit. The difference on a large payment is substantial.",
    ],
  },
  sections: [
    {
      heading: "What “online enrolment” actually includes",
      blocks: [
        "Enrolment is a chain of six stages. Most small schools already do the first one online and the rest by email, paper and memory. The table shows what changes at each stage.",
        table({
          caption: "The six stages of enrolment, before and after",
          columns: ["Stage", "Typical manual version", "Online version"],
          rows: [
            ["1. Inquiry", "Phone call, or an email that sits in one person's inbox", "A short form that records every inquiry with a date and sends an acknowledgement"],
            ["2. Application", "A PDF that is printed, filled in by hand and scanned", "A guided form that can be saved, resumed and completed on a phone"],
            ["3. Documents", "Report cards and identification sent as email attachments", "Uploads attached to the application, visible only to admissions staff"],
            ["4. Review and decision", "A shared spreadsheet, or a folder on someone's desk", "A list showing each applicant's stage, missing items and next action"],
            ["5. Offer, agreement and fees", "A letter, a signed paper contract and a cheque or e-transfer", "An offer email, an online acceptance and a recorded payment"],
            ["6. Onboarding", "Student details re-typed into the school's systems", "One export or sync that creates the student record and class placement"],
          ],
        }),
        figure({
          src: "/blog/illustrations/online-enrolment-flow.svg",
          alt: "Flow diagram of six enrolment stages from inquiry to onboarding, with the manual hand-offs between each stage that an online system removes",
          width: 880,
          height: 660,
          caption: "Each arrow is a hand-off. Manual hand-offs are where applications stall or go missing.",
        }),
      ],
    },
    {
      heading: "Five ways it helps a small school office",
      blocks: [
        h3("1. No inquiry gets lost"),
        "Every submission is stored with a timestamp and a status the moment it arrives, and the family receives an acknowledgement. Nothing depends on one person being at their desk. The mechanics of routing a form to the right place, and knowing when it fails, are covered in [website form to CRM lead routing](/blog/website-form-crm-lead-routing).",
        h3("2. Information is entered once, and validated"),
        "Required fields, date pickers and format checks catch errors while the parent is still filling in the form. Staff stop deciphering handwriting and stop re-typing the same name into three systems.",
        h3("3. Families can see where they stand"),
        "A confirmation after each step, and a clear list of what is still missing, answers the question families otherwise phone about: “Did you get it, and what happens next?”",
        h3("4. Staff can see the whole pipeline"),
        "When every applicant has a stage, the principal can see how many inquiries, applications and accepted offers exist for each grade, which is what class planning needs.",
        h3("5. Records are easier to protect"),
        "Documents sit in one access-controlled place instead of in several inboxes and a filing cabinet. That makes it possible to say who can see an application, and to delete records on a schedule.",
      ],
    },
    {
      heading: "Which level does your school need?",
      blocks: [
        table({
          caption: "Three levels of online enrolment",
          columns: ["Level", "What it includes", "Fits", "Cost signal"],
          rows: [
            [
              "1. Smart form and tracking list",
              "A multi-step application form on the school website, email confirmations, and submissions saved to one list that staff update",
              "Schools handling a manageable number of applications a year with one admissions lead",
              "The advanced forms add-on is listed at $350 CAD on our plan builder",
            ],
            [
              "2. Application portal",
              "Parent accounts, save and resume, document uploads, a status page, and a staff dashboard",
              "Schools with several grades, rolling admissions or international applicants",
              "Custom development is listed from $4,000 CAD plus custom scoping",
            ],
            [
              "3. Integrated enrolment",
              "Level 2 plus online payment, agreement acceptance, and a sync to the student information system or learning platform",
              "Schools where re-keying and reconciliation take real staff time each term",
              "Scoped individually, or a subscription to specialist admissions software",
            ],
          ],
          note: "MSPixelPulse figures are from the plan builder on our [pricing](/pricing) page, checked 12 December 2026. They are starting points; a written quote confirms scope.",
        }),
        "Start at the lowest level that removes your biggest bottleneck. A school that loses inquiries needs level 1 done well, not level 3. If your needs point to level 2, the reasoning in [when a business needs a custom client portal](/blog/when-business-needs-custom-client-portal) applies to parent portals too.",
      ],
    },
    {
      heading: "Privacy and consent: plan it before the form",
      blocks: [
        callout(
          "General information, not legal advice",
          "Which privacy law applies to a particular private school depends on its structure and activities. Confirm your obligations with a qualified adviser.",
          "caution",
        ),
        "Canada's federal private-sector privacy law, PIPEDA, applies to organizations that collect, use or disclose personal information in the course of commercial activity. Its ten fair information principles are a sound design brief for any enrolment form, whichever law governs your school.",
        ul([
          "**Limit collection.** Ask at each stage only for what that stage needs. An inquiry needs a name, a grade and a way to reply. It does not need a birth certificate.",
          "**Identify purposes.** Say next to the form why you are collecting the information and who will see it.",
          "**Get meaningful consent.** The Privacy Commissioner's position is that, in all but exceptional circumstances, children under 13 cannot give meaningful consent, so it must come from a parent or guardian.",
          "**Safeguard it.** The commissioner's guidance asks for protection “appropriate to how sensitive it is”, through physical, organizational and technological measures such as limited access, encryption and staff training.",
          "**Limit retention.** Decide how long you keep applications from families who did not enrol, and delete them on schedule.",
          "**Be ready for a breach.** Where PIPEDA applies, organizations must report breaches that pose a real risk of significant harm, notify the people affected, and keep breach records for two years.",
        ]),
        "A practical test: for every field on the form, ask who needs it, when, and what happens if you do not collect it. Fields that fail the test come out.",
      ],
    },
    {
      heading: "Payments: a worked example",
      blocks: [
        "Processing fees are small on an application fee and large on tuition, so the payment method matters. Stripe's published Canadian pricing is 2.9% plus C$0.30 for a domestic card payment, and 1% plus C$0.40, capped at C$5.00, for pre-authorized debit.",
        table({
          caption: "Fees on two payments at Stripe's published Canadian rates",
          columns: ["Payment", "By card", "By pre-authorized debit"],
          rows: [
            ["$250 application fee", "$7.55 (2.9% of $250 plus $0.30)", "$2.90 (1% of $250 plus $0.40)"],
            ["$12,000 tuition instalment", "$348.30 (2.9% of $12,000 plus $0.30)", "$5.00 (the published cap)"],
          ],
          note: "Source: stripe.com/en-ca/pricing, checked 12 December 2026. Other processors publish different rates, and rates change. The amounts are examples, not typical fees for any school.",
        }),
        "The practical conclusion: cards are convenient for small fees, and bank debit is worth offering for tuition. Whichever you choose, state the refund terms beside the payment button. Ontario's Ministry of Education tells parents to ask private schools about contracts covering fees and refunds, so they will be looking for it.",
      ],
    },
    {
      heading: "Connecting enrolment to the website and the LMS",
      blocks: [
        "Enrolment sits between two systems you already have or are planning.",
        ul([
          "**The website** explains the admissions steps in order and links to the form at the right moment. An admissions page that lists steps, documents and dates helps families arrive prepared. Our [school website service](/services/school-websites) covers this structure.",
          "**The learning platform** receives accepted students. In [Moodle](/services/moodle-lms-development), the clean way is to add each new student to a class or grade cohort so they are enrolled in the right courses at once. See [Moodle LMS setup for private schools](/blog/moodle-lms-setup-private-schools).",
        ]),
        "The form itself must work for everyone, including on a phone and with a keyboard or screen reader. The basics are in [accessible contact forms for small business websites](/blog/accessible-contact-form-small-business), and they apply directly to application forms.",
      ],
    },
    {
      heading: "A rollout checklist",
      blocks: [
        checklist([
          "Map your current process on one page, including every place information is re-typed.",
          "Pick the one stage that causes the most delay or the most lost applicants, and fix that first.",
          "Cut the form to the fields each stage needs, and write the purpose statement.",
          "Test on a phone, with a slow connection, and with someone who has never seen the form.",
          "Keep a paper or phone route for families who need one.",
          "Record a baseline before launch: inquiries per month, days from application to decision, and incomplete applications.",
          "Review those same numbers after one admissions cycle and adjust.",
        ]),
        "We have deliberately not quoted percentage improvements here. Published figures for enrolment software mostly come from vendors, and your own before-and-after numbers are the only ones that mean anything for your school.",
      ],
    },
  ],
  faq: [
    {
      question: "Do we need a full admissions platform?",
      answer: "Often not. If one person manages admissions and the main problems are lost inquiries and illegible forms, a well-built form and a single tracking list solve them. Move up a level when the tracking list itself becomes the bottleneck.",
    },
    {
      question: "Will parents really complete an application on a phone?",
      answer: "Many will try, so the form has to work there. Use short steps, let people save and return, and accept photos of documents as well as PDFs.",
    },
    {
      question: "Can online enrolment create Moodle accounts automatically?",
      answer: "It can. Moodle supports uploading users in bulk and connecting external systems through its web services. Whether automation is worth building depends on how many students you onboard each term; for small intakes a checked upload is usually enough.",
    },
    {
      question: "What should we do with applications from families who do not enrol?",
      answer: "Decide a retention period, tell families what it is, and delete on schedule. Keeping every application forever increases what could be exposed in a breach.",
    },
  ],
  resources: [
    sources.opcPipedaBrief,
    sources.opcConsent,
    sources.opcSafeguards,
    sources.opcBreach,
    sources.stripeCa,
    sources.ontarioPrivateSchools,
    sources.moodleEnrolment,
  ],
  relatedService: { to: "/services/school-websites" },
  relatedProject: "nexus-education-private-school",
  related: [
    "private-school-website-cost-canada",
    "digital-marketing-private-schools-ontario",
    "starting-private-school-ontario-website-lms-checklist",
  ],
  finalCta: contactCta(slug, "school-websites", {
    heading: "Want your admissions flow mapped?",
    body: "Send us your current application form and a note on where things get stuck. We will suggest the smallest change that removes the biggest bottleneck, and what it would involve.",
    label: "Talk about enrolment",
  }),
};

import { callout, checklist, steps, table, ul } from "../blogBlocks.js";
import { demoCta, founderByline } from "./sources.js";

const slug = "starting-private-school-ontario-website-lms-checklist";

const privateSchoolManual = {
  label: "Ontario Ministry of Education: Private Schools Policy and Procedures Manual (PDF)",
  url: "https://files.ontario.ca/edu-private-schools-policy-procedures-manual-2013-en-2021-11-25.pdf",
  note: "Dated September 2013 and still linked from Ontario's current pages. Advertising limits and course codes (page 12), validation (pages 16 to 18), pre-inspection dates (page 26), online schools (pages 32 to 33 and 83) and new-school questions (page 109). Checked 29 December 2026.",
};

const noticeOfIntentionPage = {
  label: "Ontario: Notice of intention to operate a private school",
  url: "https://www.ontario.ca/page/private-schools-notice-intention-operate-private-school",
  note: "The September 1 deadline, the steps and $300 fee for new operators, and the pre-inspection dates. Checked 29 December 2026.",
};

const noticeOfIntentionForm = {
  label: "Ontario Central Forms Repository: Notice of Intention to Operate a Private School (form 010-52-0147)",
  url: "https://forms.mgcs.gov.on.ca/dataset/010-52-0147",
  note: "The form offered for download was the 2025 to 2026 version, including its rule on school names and its request for a website address. Checked 29 December 2026.",
};

const ontarioPrivateSchoolsPage = {
  label: "Ontario: Private schools",
  url: "https://www.ontario.ca/page/private-schools",
  note: "What the Ministry does and does not do, the website rule on OSSD credits, questions for parents, and Ministry contact details. Page updated 19 October 2026. Checked 29 December 2026.",
};

const limitingCollection = {
  label: "Privacy Commissioner of Canada: Limiting collection",
  url: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_collection/",
  note: "Collect only the personal information needed for an identified purpose. Checked 29 December 2026.",
};

export const startingPrivateSchoolOntarioPost = {
  slug,
  title: "Starting a Private School in Ontario? What Your Website Can Say, and When",
  category: "School Websites",
  pillar: "Education & LMS",
  tags: ["Private school", "School website", "Ontario", "Admissions", "Moodle LMS"],
  excerpt:
    "You need families before the Ministry visits, but the wording you use to reach them is restricted. Here is what a new school can say at each stage, and what to build first.",
  seoTitle: "Starting a Private School in Ontario: Website & LMS Plan",
  metaDescription:
    "Opening a private school in Ontario? See what your website may say before validation and inspection, what to build first, and a plan to September 1.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a teacher standing in front of a chalkboard covered in equations",
  coverCaption: "Stock photo. It does not show a real school or one of our clients.",
  ...founderByline,
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  shortAnswer: {
    text: "A new Ontario private school can have a website before the Ministry of Education visits, but it cannot claim to be approved, accredited, licensed or registered. At first, it may say only that it is being validated and, if it applied, that it is seeking authority to grant diploma credits. Until it has that authority, it cannot use Ministry course titles, descriptions or codes.",
    points: [
      "File the Notice of Intention to Operate by September 1. New operators also pay a one-time $300 fee.",
      "Launch a small, accurate website first. Prepare course pages in draft and publish them when you are authorized.",
      "An online credit school needs a working course space early, because inspectors look inside it.",
    ],
  },
  sections: [
    {
      heading: "Can we advertise before the Ministry approves our school?",
      blocks: [
        "You need students to open, and families want proof before they sign up. The Ministry's manual deals with this directly: you may advertise while you are being validated, as long as you describe that status accurately.",
        "“Approved” is the wrong word at every stage. Ontario says it does not license, accredit or oversee private schools. It does two narrower things:",
        ul([
          "**Validation** checks that you meet the definition and basic requirements of a private school. It normally happens within 30 days after you open. If you pass, you receive a school number, called a BSID.",
          "**Inspection** is separate. It applies to high schools that want to grant credits toward the Ontario Secondary School Diploma (OSSD). It looks at the standard of instruction and happens during your first year.",
        ]),
        "Neither visit can take place before you begin operating. So your opening-day website will always describe a school that is still in process.",
        callout(
          "General information, not legal advice",
          "We checked these rules on 29 December 2026. The manual is dated September 2013, but Ontario's current pages still link to it and the 2025 to 2026 form requires schools to follow it. Confirm the current wording with the Ministry before you publish: fsb.psie@ontario.ca or 416-325-1981.",
          "caution",
        ),
      ],
    },
    {
      heading: "What can a new private school say on its website?",
      blocks: [
        "Find your stage, and change the wording only when you have the next result in writing. The sample lines are our suggestions based on the manual, not Ministry-approved text.",
        table({
          caption: "Website wording by stage",
          columns: ["Your stage", "What you could write", "What to leave out"],
          rows: [
            [
              "Notice not filed yet",
              "“We plan to open in September 2027 for Grades 1 to 6.” The manual gives no wording for this stage.",
              "Any mention of Ministry status.",
            ],
            [
              "Notice filed, not yet validated",
              "“Our school is in the process of being validated by the Ministry of Education to operate as a private school.”",
              "Approved, accredited, licensed, registered, recognized, or a BSID you do not have.",
            ],
            [
              "Inspection also requested",
              "Add: “We are seeking authority to grant credits toward the OSSD. We do not have it yet.”",
              "“Earn OSSD credits with us”, and Ministry course titles, descriptions and codes.",
            ],
            [
              "Validation passed",
              "“We have received a BSID from the Ministry of Education.”",
              "Any hint that a BSID is a quality rating or lets you grant credits.",
            ],
            [
              "Inspection passed",
              "“Our school has received authority from the Ministry to grant credits toward the OSSD.”",
              "“Ministry-accredited” or “government-approved”. Still not accurate.",
            ],
          ],
          note: "Based on pages 12 and 109 of the Ministry's Private Schools Policy and Procedures Manual, checked 29 December 2026.",
        }),
        "The surprising word is **registered**. Ontario's own form page says the notice triggers registration, yet the manual says your advertising may not state or imply that the school is registered with the Ministry.",
        "There is also something you must say. Ontario states that a private school must list on its website if it can grant credits toward the OSSD. If you cannot, say that plainly too, before a parent pays a deposit.",
      ],
    },
    {
      heading: "Can we list course codes like ENG4U before inspection?",
      blocks: [
        "Not if your school is not authorized to offer OSSD credits. The manual covers the Ministry's course titles, descriptions and codes, and it names your website, report cards, transcripts and advertising.",
        "It is easy to miss, because the pre-inspection package asks for course outlines and a calendar. Keep that work separate from your marketing:",
        steps([
          {
            title: "Keep one master course list",
            body: "Put the code, title, grade, prerequisite and description in one spreadsheet. Add a column for “authorized to publish” and set every row to no.",
          },
          {
            title: "Build the pages behind a password",
            body: "An unlinked page is still public to anyone who has the address. Use a private preview site until you have written confirmation.",
          },
          {
            title: "Describe your plans in your own words",
            body: "For example: “We plan to offer senior math and English for students preparing for university.” If a phrase sounds close to an official title, ask the Ministry first.",
          },
        ]),
        "**If your school is online, ask one more question.** The inspection requirements say an online school publishes its course calendar on a public website. The advertising section says an unauthorized school cannot use the codes there. We did not find guidance in the manual on how a first-time applicant should handle both, so ask for the answer in writing.",
        "The list pays off later. For the [Nexus Education Private School website](/projects/nexus-education-private-school), a client project, 207 course pages and their outlines are generated from structured data. Even with eight courses, you correct a detail once instead of hunting for it.",
      ],
    },
    {
      heading: "Which parts of the website should we build first?",
      blocks: [
        "Start with the name. The 2025 to 2026 notice says “College” or “Institute” cannot be used in a school name. Check your name against the current form before you pay for a domain, a logo or a sign. The form also asks for your website address, so its details should match what you file.",
        "Register the domain in an account the school controls, not a designer's. Our [domain and email ownership checklist](/blog/domain-dns-email-ownership-checklist) covers what to record.",
        "Then publish a small site that answers what parents will ask about a school with no history:",
        checklist(
          [
            "**Who is behind it:** the owner, the principal and their real qualifications.",
            "**What stage you are at:** one status sentence, with the date you last updated it.",
            "**Who it is for:** grades, language, location or online delivery, and hours.",
            "**When you plan to open,** and what would change that date.",
            "**What it costs,** including which deposits are refundable.",
            "**What happens to fees** if you do not open, are not validated, or do not receive credit authority. Have the contract terms reviewed professionally.",
            "**How to reach a person,** with a phone number or inbox someone checks daily.",
          ],
          "First-version checklist for a new school",
        ),
        "For this stage, a short expression-of-interest form is enough. Ask for a parent's name, a way to reply and the child's grade. Leave out health details, report cards and identification. The federal privacy commissioner advises collecting only what you need for an identified purpose. For the application stage, see [online enrolment for private schools](/blog/online-enrolment-systems-private-schools).",
        "For budgets, read [what a private school website costs in Canada](/blog/private-school-website-cost-canada). Our [school website service](/services/school-websites) page shows how we plan the pages and admissions path.",
      ],
    },
    {
      heading: "Does a new private school need an LMS on day one?",
      blocks: [
        "It depends on how you teach. A learning management system (LMS), such as Moodle, holds lessons, assignments, discussions and grades.",
        table({
          caption: "When to set up a learning platform",
          columns: ["Your school", "Do you need one at opening?", "A sensible first step"],
          rows: [
            ["In person, elementary", "Usually not", "Shared calendar, email and secure student records."],
            ["In person, seeking OSSD credits", "Helpful, not automatic", "Try it with one course before you ask every teacher to use it."],
            ["Online, seeking OSSD credits", "Yes, you need a working online course space", "Finish one complete course, then have someone take it as a student."],
          ],
          note: "The recommendations are ours. The online row reflects the manual's description of online courses and inspections, checked 29 December 2026.",
        }),
        "For online schools, inspectors review posted course content and the exchanges between teachers and students. They may visit the course space several times. Our guide to [setting up Moodle for a private school](/blog/moodle-lms-setup-private-schools) covers hosting, roles and backups.",
      ],
    },
    {
      heading: "What should we do between January and September 1?",
      blocks: [
        "The September 1 row comes from Ontario's current page. The rest is our suggested pace.",
        table({
          caption: "Website and admissions plan for a September 2027 opening",
          columns: ["When", "School and Ministry", "Website and systems"],
          rows: [
            ["January to February", "Settle the name, grades and whether you will seek OSSD credits", "Register the domain and set up school email in accounts you own"],
            ["March to April", "Email the Ministry your proposed website wording. Ask when the new form is available", "Launch the small site and the interest form"],
            ["May to June", "Request a new-school account for OnSIS, the Ministry's information system. Finish any pre-inspection package by July 1", "Build course pages in private. Start the first LMS course if you teach online"],
            ["July to August", "Finalize policies. Mail the fee", "Publish policies and fee terms. Test forms on a phone"],
            ["By September 1", "Submit the notice in OnSIS. Pay the $300 fee by certified or bank cheque, or money order", "Change the status sentence once the notice is filed"],
            ["First month open", "Expect a validation visit during school hours", "Update the site when the result arrives in writing"],
          ],
          note: "For September credit courses, Ontario's current page says pre-inspection materials are due September 1, but the manual says July 1. Plan for July 1 and ask. Both say December 1 for February courses and May 1 for July ones. Checked 29 December 2026.",
        }),
        "The notice is due September 1 even if your credit courses begin in February or July. The manual says schools not seeking credit authority can only open in September.",
      ],
    },
    {
      heading: "What should we send to the Ministry and to parents?",
      blocks: [
        "Copy these and replace the brackets.",
        callout(
          "Email to the Ministry",
          "Subject: Website wording for a proposed private school. Hello, we plan to open [school name] in [city or online] in [month, year], offering [grades]. We [will / will not] seek authority to grant OSSD credits. Before we publish, please confirm: 1. May we use this sentence at our current stage: “[your status sentence]”? 2. When may we publish course titles, descriptions and codes? 3. If we are online, how should we publish our course calendar before our first inspection? Thank you, [name, role, phone].",
        ),
        callout(
          "Reply to a parent who asks, “Are you accredited?”",
          "Thank you for asking. Ontario does not accredit private schools. We are a new school, and our current status is: [your status sentence]. We [can / cannot yet] grant credits toward the OSSD. We will tell you in writing if that changes. Our fee and refund terms are here: [link]. You can also check the Ministry's public list of private schools once we have been validated.",
        ),
        "Before launch, search all your material for “accredited”, “approved”, “licensed”, “registered” and “OSSD”. Check the footer, the page titles shown on Google, PDF brochures, social media bios and automatic email replies too.",
      ],
    },
  ],
  faq: [
    {
      question: "Do we need students enrolled before the Ministry visits?",
      answer: "Yes. The definition of a private school requires at least five students of compulsory school age, and the manual says the inspector confirms this around the validation visit.",
    },
    {
      question: "We only teach evenings and weekends. Are we a private school?",
      answer: "Probably not under this definition. It requires instruction at some point between 9 a.m. and 4 p.m. on a school day, and the manual says a school running only at night or on weekends does not meet it. Ask the Ministry if your hours are mixed.",
    },
    {
      question: "Can we say our teachers are certified?",
      answer: "Only for the teachers who are. Ontario does not require private school teachers or principals to be certified by the Ontario College of Teachers, and parents can search the College's register by name. Write “three of our four teachers are certified” if that is the fact.",
    },
    {
      question: "What happens to the website if validation or inspection does not go well?",
      answer: "If validation is unsuccessful, the manual says the school must stop operating immediately and stay closed for the rest of that school year. If credit authority is denied, parents and students must be told immediately. Keep a short notice drafted, and know who can publish it the same day.",
    },
  ],
  resources: [
    privateSchoolManual,
    noticeOfIntentionPage,
    noticeOfIntentionForm,
    ontarioPrivateSchoolsPage,
    limitingCollection,
  ],
  relatedService: { to: "/services/school-websites" },
  relatedProject: "nexus-education-private-school",
  related: [
    "private-school-website-cost-canada",
    "online-enrolment-systems-private-schools",
    "moodle-lms-setup-private-schools",
  ],
  finalCta: demoCta(slug, {
    heading: "See your new school's homepage before you commit to a website",
    body: "Tell us your school's name, the grades you plan to teach and the stage you have reached with the Ministry. We will prepare a free personalised homepage concept that is clear for parents and honest about your status.",
  }),
};

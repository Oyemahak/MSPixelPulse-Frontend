import { callout, checklist, figure, steps, table, ul } from "../blogBlocks.js";
import { demoCta, founderByline } from "./sources.js";

const slug = "immigration-consultant-website-checklist-canada";
const PUBLISHED = "2026-12-29";

const codeGazette2022 = {
  label: "Canada Gazette, Part II: Code of Professional Conduct for College licensees (SOR/2022-128)",
  url: "https://gazette.gc.ca/rp-pr/p2/2022/2022-06-22/html/sor-dors128-eng.html",
  note: "The Code as published on 22 June 2022, with the government's explanatory notes: section 13 (inducements), sections 23 to 26 (consultation and service agreements, and exceptions), section 28 (confidentiality), section 32 (advance payments) and sections 44 to 46 (marketing, endorsements, College marks). Checked 29 December 2026.",
};

const codeConsolidated = {
  label: "Justice Laws Website: current consolidated Code (SOR/2022-128)",
  url: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-128/",
  note: "The official place to confirm today's wording and any amendments. We read the consolidated text in the Department of Justice's public XML files (github.com/justicecanada/laws-lois-xml), not on this page. Checked 29 December 2026.",
};

const collegeCodePage = {
  label: "College of Immigration and Citizenship Consultants: Legislation and Code of Professional Conduct",
  url: "https://college-ic.ca/licensee-obligations/legislation-and-code-of-professional-conduct",
  note: "The College's page for licensees. It says the Code is not a complete list of obligations and should be read with the Act, regulations and by-laws. Checked 29 December 2026.",
};

const collegeGuide = {
  label: "College of Immigration and Citizenship Consultants: Code Interpretation Guide (PDF)",
  url: "https://college-ic.ca/ICCRC/Assets/Documents/Protecting%20the%20Public/Code-of-Professional-Conduct/PC_Code%20Guide-EN.pdf",
  note: "Version 2022-001, last modified 27 October 2022: the College's comments on referral discounts, initial consultations, marketing claims and use of its insignia. Checked 29 December 2026.",
};

const collegeRules = {
  label: "College of Immigration and Citizenship Consultants: By-Laws, Regulations and Policies",
  url: "https://college-ic.ca/about-the-college/regulations-and-policies",
  note: "The College's rules on logo use, designations and business names (version 2021-001). Checked 29 December 2026.",
};

const collegeRegister = {
  label: "College of Immigration and Citizenship Consultants: Public Register",
  url: "https://register.college-ic.ca/",
  note: "What a licensee's entry displays, and the College's advice that the public confirm contact details there. Checked 29 December 2026.",
};

export const immigrationConsultantWebsitePost = {
  slug,
  title: "Immigration Consultant Website Checklist: Names, Claims and Reviews",
  category: "Website Planning",
  pillar: "Planning",
  tags: ["Immigration consultants", "RCIC website", "Website checklist", "Client reviews", "Canada"],
  excerpt:
    "Your website has to win over a nervous stranger without promising what no consultant can promise. Here is what to put in the header, footer, reviews and booking form, with the Code section behind each choice.",
  seoTitle: "Immigration Consultant Website Checklist for Canada",
  metaDescription:
    "A plain checklist for RCIC websites in Canada: where your registered name goes, which claims to remove, how to use reviews, and what a form should ask.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a woman on a phone call writing in a notebook at her desk",
  coverCaption: "Stock photo. It does not show a licensed consultant or one of our clients.",
  ...founderByline,
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  shortAnswer: {
    text: "A licensed immigration consultant's website should show the consultant's College-registered name near the top and the public register's web address on every page. Remove guarantees and any hint of government ties. Publish client reviews only with the client's written approval. The Code of Professional Conduct sets these rules for advertisements. Treating your whole site as one, and repeating the name and register link on every page, is our careful reading, not wording from the Code.",
    points: [
      "A brand name alone is not enough. The Code asks for the name you are registered under.",
      "A “refer a friend” discount can break the Code, even when your wording is honest.",
      "If your booking button leads to a consultation, a written agreement usually has to come first, even when the consultation is free.",
    ],
  },
  sections: [
    {
      heading: "What does the Code say about advertising?",
      blocks: [
        "People looking for a consultant are often worried about being cheated. You want to reassure them, but the easiest reassuring lines, such as “guaranteed approval”, are the ones you cannot use.",
        "The marketing rules are in sections 44 to 46 of the [Code of Professional Conduct](https://gazette.gc.ca/rp-pr/p2/2022/2022-06-22/html/sor-dors128-eng.html) for licensees of the College of Immigration and Citizenship Consultants:",
        ul([
          "**Section 44(1): identify yourself.** Your name, as registered with the College, must be prominent “at or near the beginning of any advertisement”, in the language of that advertisement. Written advertisements must include the web address of the College's public register. Marketing must also be in the best interests of the public and consistent with a high standard of professionalism.",
          "**Section 44(2): do not mislead.** No false, misleading or inaccurate claims. No guarantee that an application, expression of interest or proceeding will succeed. No suggestion of a relationship with the federal or a provincial government.",
          "**Section 45: use real endorsements.** An endorsement must come from an actual client or former client, be true and accurate, and be reviewed and approved for public use by that person in writing.",
          "**Section 46: respect the College's marks.** Use its name, logo or other marks only as the College permits.",
        ]),
        "The marketing sections talk about “advertisements”. They do not mention websites. We suggest treating any page that invites people to hire you as one. That is caution, not a ruling. The College's logo rules list a consultant's website under advertising and promotion, which points the same way.",
        callout(
          "General information, not legal advice",
          "On 29 December 2026 we compared this guide with the Code in the Canada Gazette and with the Department of Justice's public copy of the consolidated text. We also checked later Gazette notices and found no amendment to the Code since it took effect on 10 June 2022. Rules can change, and the College is working on new by-laws, so confirm the wording in the [current consolidated Code](https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-128/) and ask the [College](https://college-ic.ca/licensee-obligations/legislation-and-code-of-professional-conduct) about anything unclear. This guide covers the federal Code and some College rules, not provincial rules. For example, [Quebec](https://www.quebec.ca/immigration/consultants-immigration/obtenir-titre-consultant-immigration/qui-doit-obtenir-reconnaissance) requires its own recognition and [Saskatchewan](https://www.saskatchewan.ca/residents/moving-to-saskatchewan/provide-immigration-services/immigration-consultant-and-foreign-worker-recruiter-licensing-and-responsibilities) requires its own licence.",
          "caution",
        ),
      ],
    },
    {
      heading: "What should go on each part of the website?",
      blocks: [
        "A search result may drop a visitor on your study permit page, not your home page. The essentials should be on both.",
        table({
          caption: "Where each item goes on a consultant's website",
          columns: ["Part of the site", "What to put there", "Why"],
          rows: [
            ["Header, every page", "“[Your registered name], RCIC” (or RISIA, if that is your licence), with the business name you registered with the College shown separately", "Section 44(1)(a). It also tells visitors who they would be hiring"],
            ["Footer, every page", "“Check my licence on the College's public register: register.college-ic.ca”, as a working link", "Section 44(1)(b)"],
            ["Service pages", "Who the service is for, your steps, your fee or how you set it, links to official pages, and a review date", "Our advice. Section 44(2) bars misleading or inaccurate claims, and outdated information can mislead"],
            ["Reviews", "Only comments with written approval on file", "Section 45"],
            ["Contact and booking", "A few simple fields, and what happens next", "Sections 23 and 28"],
          ],
          note: "The placement is our design advice. The Code does not name headers or footers.",
        }),
        "The government's notes published with the Code explain that a proposed duty to put your registration number in advertising was dropped after consultants warned that impostors could misuse it. The register address replaced it.",
        "The name rule also follows your language. If you publish pages in Punjabi, French or Spanish, your name needs to be right on those pages too. See [planning a bilingual website](/blog/bilingual-website-planning-canada).",
      ],
    },
    {
      heading: "Which phrases should come off the site?",
      blocks: [
        "Read your home page aloud. At every claim, ask whether you could prove it to the College, and whether a hopeful reader would hear a promise.",
        table({
          caption: "Common phrases, the problem, and a safer line",
          columns: ["If your site says", "The problem", "Try this"],
          rows: [
            ["“Guaranteed visa approval”", "Section 44(2)(b) bars guarantees of success", "“I will tell you which options look realistic, and which do not.”"],
            ["“Government-approved consultant”", "It suggests a government relationship, which section 44(2)(c) bars", "“Licensed by the College of Immigration and Citizenship Consultants. Check my entry on the public register.” (Only while your licence is in good standing)"],
            ["“Canada's best immigration firm”", "The College's guide warns against inaccurate claims that mislead people into thinking you are superior", "“Most of my work is study permits and family sponsorship.” (Only if true)"],
            ["“99% success rate”", "It must be accurate and you must be able to back it up, and many readers will hear a promise", "“Here is what I check before anything is submitted.”"],
            ["“Refer a friend and save $100”", "The College's guide treats a client's referral discount as an inducement, which section 13 prohibits", "Remove it. Thank people without a reward"],
          ],
          note: "Based on the Code (SOR/2022-128) and the College's Interpretation Guide, last modified 27 October 2022. The replacement lines are ours and are not approved by the College.",
        }),
        "The referral offer is the one we would check first. It is ordinary elsewhere, so a marketer may add it without knowing. The guide treats a plain fee reduction, with no referral and no third party, differently.",
        "Pictures make claims too. We would avoid crests, flag banners that look like a federal website, and photos of officials. For the College's own insignia, its guide says licensees in good standing may use the RCIC, RCIC-IRB or RISIA version that applies to them.",
        "The College's [logo rules](https://college-ic.ca/ICCRC/Assets/Documents/Regulations/Logo%20Use%20and%20Associated%20Trade-Marks%20Regulation%202021-001-Final-EN.pdf) set conditions for showing that insignia on a website:",
        ul([
          "Get the original file from the College and do not alter it.",
          "Put your name right beside it, exactly as on your licence certificate.",
          "Add the words “Verify Status with the College of Immigration and Citizenship Consultants”, linked to the public register.",
          "Include a prominent link to www.college-ic.ca, and a notice that the mark is owned by the College and used under licence.",
          "Keep the insignia away from your own logo and business name, and much smaller than your logo.",
          "Do not use the College's corporate logo without its written permission.",
        ]),
        "The rules list the letters RCIC as a College mark too, so ask the College which conditions apply if you show only the letters.",
      ],
    },
    {
      heading: "Can you put Google reviews on your website?",
      blocks: [
        "Possibly, but do not switch on a widget that publishes every new review automatically. Section 45 asks for the client's written approval for public use. Whether posting on Google counts as that approval is a question for the College.",
        "The safer route is to choose three or four specific comments and ask each person. Confidentiality matters too. Section 28 protects client information indefinitely, so a “visa approved” post that identifies someone needs that client's permission. Get it in writing, and show no more than they agreed to. We would leave passport images out altogether.",
        callout(
          "Copy this: testimonial approval message",
          "Hello [name], thank you for your kind words. May I publish the comment below on my website? Comment: “[exact wording]”. It would appear with: [first name and city / initials only]. Please check that it is true and accurate, and change anything you like. If you are happy with it, reply “I approve this wording for public use on your website.” Saying no will not affect our work together, and you can ask me to remove it later.",
        ),
        "Save the dated reply. If you shorten the comment later, ask again. For more, see [how to use Google reviews on a business website](/blog/google-reviews-on-business-website).",
      ],
    },
    {
      heading: "What should your contact and booking forms ask?",
      blocks: [
        "A first form needs only a name, an email address or phone number, a preferred language, a general topic and a short message. Leave out passport numbers, application numbers, dates of birth and document uploads. Put one line above the message box: “Please do not include passport or application numbers here.”",
        "If you need documents later, collect them somewhere secure. Our guide on [when a business needs a client portal](/blog/when-business-needs-custom-client-portal) can help you choose.",
        "Booking needs more thought. Section 23 requires a written consultation agreement before an initial consultation. Sections 25 and 26 make narrow exceptions for some salaried employees, and the second applies only if the College agrees. The College's guide says this applies whether or not you charge. It leaves out intake calls and general information, but says the talk becomes a consultation once it turns personal, you assess someone's documents, or you describe the services you can provide.",
        "So a “Book now” button that leads straight to a video call may skip a step. We suggest this order:",
        steps([
          { title: "Request", body: "The visitor picks a topic and a time. The page says the time is requested, not confirmed." },
          { title: "Agreement", body: "You send a short written agreement, in English or French as the College's guide requires, covering your name, registration number and contact details, the client's details, the fee or a statement that there is none, the College's role, and the purpose and scope of the meeting." },
          { title: "Signature", body: "You both sign and date it. The College's guide accepts digital signatures. You keep a copy and give one to the client." },
          { title: "Confirmation", body: "Only now does the visitor receive the confirmed time and meeting link." },
        ]),
        "Be careful with “Am I eligible?” quizzes. In our reading, a tool that takes personal details and returns a verdict starts to look like a consultation. The Code does not mention quizzes, so ask the College.",
        "If your booking tool takes payment in advance, ask the College how section 32 applies. It has rules for advance payments, including holding the money in a client account. If the person then hires you, section 24 requires a separate written service agreement before further work.",
      ],
    },
    {
      heading: "What did we learn from building a demo?",
      blocks: [
        "We built [Northstead Immigration](/projects/aurel-immigration-legal), a 27-page demo website. It is fictional: there is no firm, no licence and no clients.",
        figure({
          src: "/projects/screens/aurel-immigration-legal/home-desktop-1440.webp",
          alt: "Home page of the fictional Northstead Immigration demo, with a Toronto skyline, a search box, a consultation button and a list of four popular pathways",
          width: 1440,
          height: 900,
          caption: "Northstead is a fictional MSPixelPulse demo. A real licensee's site should show their registered name in this first view.",
        }),
        ul([
          "**Start with the visitor's goal.** The home page offers search and four common pathways, so nobody has to know the name of a permit first.",
          "**Date the information.** The study permit page shows when its summary was reviewed and links to official pages.",
          "**Label what is not real.** Its six testimonials are marked as samples written by us. A real practice should have approved comments or none.",
        ]),
        "It also shows a gap. The first screen has a brand name and no person, since no licensee exists. If your site does too, fix that before the colours. Our [website design service](/services/website-design) starts there too: what each page must say, and in what order.",
      ],
    },
    {
      heading: "The 20-minute website check",
      blocks: [
        "Open your site on your phone, with your public register entry beside it. The [register](https://register.college-ic.ca/) displays contact information and company name, and the College tells people to verify a consultant's details there. An old phone number can make an honest consultant look like an impostor.",
        checklist(
          [
            "My registered name is visible near the top of every page, without opening a menu.",
            "The public register's address is on every page, and the link works.",
            "My name, company, phone and email match my register entry.",
            "No page guarantees a result or hints at government connections.",
            "I can back up every number, award and “years of experience” claim.",
            "There is no reward or discount for referrals.",
            "I have written approval on file for every testimonial, in its exact wording.",
            "If I show the College insignia, my name is beside it, the “Verify Status” link works, and the college-ic.ca link and ownership notice are there.",
            "Service pages link to official sources and show a review date.",
            "My first form does not ask for passport numbers, application numbers or documents.",
            "A consultation agreement is signed before the first consultation, unless an exception applies to me.",
            "The same checks pass in every language, and on my social profiles and ads.",
          ],
          "Copy this list and mark each line yes, no or ask the College",
        ),
        "Fix the wording first; that rarely needs a redesign. Repeat the check whenever your licence details, your services or the rules change.",
      ],
    },
  ],
  faq: [
    {
      question: "My web designer wrote the text. Am I still responsible for it?",
      answer: "Assume yes. Section 44 places the duty on the licensee who markets the services, and the College's guide says licensees must not let others do on their behalf what they could not do themselves. Read every page before it goes live.",
    },
    {
      question: "Does my registration number have to be on the website?",
      answer: "Section 44 does not ask for it. It asks for your registered name and the register's web address. Your number is required in the written consultation agreement and the service agreement. Ask the College whether any other rule applies.",
    },
    {
      question: "Do these rules cover Google Ads and Instagram posts?",
      answer: "Section 44 refers to any advertisement, and the College's guide mentions advertising online and in print. Ask the College how your name and the register address should appear in short formats.",
    },
    {
      question: "Can I use an immigration website template?",
      answer: "Yes, for the layout. Replace all of the sample text. Look for ready-made testimonials, success rates and approval badges. On your site, they become claims about you.",
    },
    {
      question: "How much does a small consultant website cost?",
      answer: "At MSPixelPulse, a one-page website starts at $1,000 CAD and a starter website with up to five core pages starts at $2,000 CAD. You get a written quote before paid work begins.",
    },
  ],
  resources: [codeGazette2022, codeConsolidated, collegeCodePage, collegeGuide, collegeRules, collegeRegister],
  relatedService: { to: "/services/website-design" },
  relatedProject: "aurel-immigration-legal",
  related: [
    "google-reviews-on-business-website",
    "when-business-needs-custom-client-portal",
    "bilingual-website-planning-canada",
  ],
  finalCta: demoCta(slug, {
    heading: "See how your practice could look before you pay for anything",
    body: "Tell us the services you offer and the languages you work in. We will prepare a free personalised demo of your home page direction, with a clear place for your registered name and the public register link. You check the wording against the Code before anything goes live.",
  }),
};

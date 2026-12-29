import { callout, checklist, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, consultationCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "digital-marketing-private-schools-ontario";

export const privateSchoolMarketingPost = {
  slug,
  title: "Digital Marketing for Private Schools in Ontario: An Honest, Parent-First Plan",
  category: "School Marketing",
  pillar: "Education & LMS",
  tags: ["Private schools", "School marketing", "Ontario", "Admissions", "Google Ads"],
  excerpt:
    "Parents choosing a private school are told by the Ontario government to do their own research and ask specific questions. Marketing that answers those questions clearly, on the website first, then through search, ads, social and email, earns more trust than marketing that avoids them. A practical plan, with the rules that apply.",
  seoTitle: "Digital Marketing for Private Schools in Ontario",
  metaDescription:
    "A parent-first digital marketing plan for Ontario private schools: answer the questions Ontario tells parents to ask, then use search, ads, social and email.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a graduation cap beside the words school marketing parents trust, with chips for parents, search and admissions",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Start with the questions parents are already told to ask. Ontario's private schools page says the Ministry does not license, accredit or endorse private schools, and tells parents to check things like inspection status, OSSD credits, curriculum, staff checks and policies before enrolling. A school whose website answers those questions plainly, with fees, admissions steps and real photos, gives every other channel somewhere trustworthy to send families. Then add search visibility, a small and careful ad budget for admissions season, social posts that show school life with consent, and email only to families who agreed to hear from you.",
    points: [
      "Never imply Ministry accreditation or endorsement. Ontario states it provides neither to private schools.",
      "Get written consent before using student photos, and keep children's data out of analytics and ad tools.",
      "Measure enquiries, tours and applications, not followers.",
    ],
  },
  sections: [
    {
      heading: "What parents are told to check",
      blocks: [
        "Ontario's government page on private schools is blunt. Private schools “are businesses or non-profit organizations” that must meet requirements under the Education Act but are “independent of the Ministry of Education”. The Ministry says it does not provide private schools with funding, regulation, licensing, accreditation or oversight of operations, and that its lists of schools are not endorsements. It tells parents to do their own research and suggests questions to ask before signing a contract.",
        table({
          caption: "Questions Ontario suggests parents ask, and where your website should answer them",
          columns: ["Parent's question", "Where to answer it"],
          rows: [
            ["Is the school inspected, and can it issue the OSSD?", "Programs or academics page, in plain words, near the top"],
            ["Does the school follow the Ontario curriculum?", "Each program page"],
            ["Are criminal reference checks done on staff?", "About or safety page"],
            ["Is there a code of conduct or discipline policy?", "Policies page, as readable pages or accessible documents"],
            ["Are teachers members of the Ontario College of Teachers?", "About or staff page, stated accurately"],
            ["Is there a contract covering fees, refunds and other policies?", "A fees page with the real numbers and terms, and the contract terms"],
            ["Is the admissions policy published? Is there a complaints procedure?", "Admissions and policies pages"],
            ["How many years has the school operated?", "About page, with named leaders"],
          ],
          note: "Questions summarised from ontario.ca, “Private schools”, read 12 December 2026. Not every school can grant OSSD credits; say exactly which category yours is in.",
        }),
        "A school that answers these questions openly removes the reasons a careful parent might not book a tour. One that avoids them sends parents to ask elsewhere.",
      ],
    },
    {
      heading: "Claims to avoid",
      blocks: [
        ul([
          "**“Ministry-accredited”, “government-approved” or “endorsed by the Ministry”.** Ontario says it provides none of these for private schools. If your school is inspected to grant OSSD credits, say exactly that. A school that has not opened yet has tighter limits: see [what a new Ontario private school can say on its website](/blog/starting-private-school-ontario-website-lms-checklist).",
          "**“Ontario College of Teachers certified staff”** unless it is true for the staff you mean. Ontario notes private school teachers do not need to be certified, and parents can look teachers up.",
          "**Results you cannot evidence,** such as “100% university acceptance”, without the year, the number of students and what counts.",
          "**Rankings or awards** without the source and date.",
        ]),
        "Canada's Competition Bureau judges marketing by its general impression, so a carefully worded sentence surrounded by imagery that suggests otherwise can still mislead. Specific, checkable facts are safer and more persuasive.",
      ],
    },
    {
      heading: "The website is the base of every channel",
      blocks: [
        "Ads, social posts, open-house emails and Google searches all end up on your website. If the fees, admissions steps or program details are hard to find there, every channel underperforms.",
        checklist(
          [
            "A first screen that says what kind of school you are, for which grades, and where.",
            "Program pages with curriculum, schedule and what a day looks like.",
            "Fees, payment schedules and refund terms on a page, not only in a PDF.",
            "An admissions page with every step, dates and documents, and a clear tour or enquiry button.",
            "Real photos of your campus and classes, used with written consent.",
            "Policies parents ask about, in accessible formats.",
            "Fast, readable pages on a phone, where many parents are likely to do their research.",
          ],
          "Website basics for admissions",
        ),
        "What a private school website costs, and what each budget level includes, is set out in [private school website cost in Canada](/blog/private-school-website-cost-canada). How to run admissions online is in [online enrolment systems for private schools](/blog/online-enrolment-systems-private-schools). Accessibility duties and speed targets are in [school website accessibility and performance in Ontario](/blog/school-website-accessibility-performance-ontario).",
      ],
    },
    {
      heading: "Search: be findable for what parents type",
      blocks: [
        "Parents search for combinations of grade, approach, location and need: “private elementary school Mississauga”, “IB school Oakville”, “small class high school OSSD Brampton”. Each distinct program or audience deserves its own useful page.",
        ul([
          "**Google Business Profile:** claim it, use the school's real name with no added descriptions or locations, set the most specific category, add real photos, and reply to reviews. Google's guidelines ask schools not to list opening hours, so put office or tour hours on your website instead.",
          "**Program pages:** one per real program, with the words parents use.",
          "**Answer real questions:** a page on fees, on transferring mid-year, on what OSSD credits mean for your school.",
          "**Consistency:** the same name, address and phone on your site, profile and directories.",
        ]),
      ],
    },
    {
      heading: "Paid ads: small, seasonal and careful",
      blocks: [
        "Admissions has seasons. A modest Google Search campaign around open houses and application deadlines, aimed at the area families actually commute from, can put the school in front of parents who are actively looking. Send each ad to the matching program or open-house page, not the home page.",
        "Keep it honest: the ad text should match what the page says, and the claims rules above apply equally to ads. Track tour bookings and enquiries as conversions so you can see cost per enquiry. How the auction, keywords and location settings work is explained in [how Google Ads works for local businesses](/blog/how-google-ads-works-local-business), and realistic costs in [how much Google Ads cost in Canada](/blog/google-ads-cost-small-business-canada). If you would rather someone else ran the campaign, see [Google Ads management](/services/google-ads-management): the school keeps its own account and pays Google directly.",
        callout(
          "Children's data stays out of ad tools",
          "Target ads at parents' searches and your area, not at students. Do not upload student or family lists to ad platforms without clear consent and advice, and keep forms on ad landing pages to what you need to reply.",
        ),
      ],
    },
    {
      heading: "Social media and email, with consent",
      blocks: [
        h3("Social: show school life, protect students"),
        "Short posts showing real classes, events, teachers and student work show parents what the school is actually like. They also involve children. Get written consent from parents before posting identifiable students, respect opt-outs, avoid names with faces, and turn off location tags on posts from the campus. The Privacy Commissioner of Canada's consent guidelines take the position that, in all but exceptional cases, consent for children under 13 should come from a parent or guardian. If you want help planning and scheduling posts, [social media management](/services/social-media-management) works the same way: nothing is published without the school's written approval.",
        h3("Email: only to families who agreed"),
        "Open-house invitations and enrolment reminders are commercial electronic messages under Canada's anti-spam law (CASL) when they promote enrolment. Send them only with express consent, such as a tick-box on the enquiry form that the parent selects themselves, or within the time-limited implied consent CASL allows after an enquiry. The government's guidance gives 6 months for inquiries and up to 2 years for existing business relationships. Every email needs the school's identity, contact details and a working unsubscribe.",
      ],
    },
    {
      heading: "Measure enquiries, tours and applications",
      blocks: [
        table({
          caption: "An admissions funnel to track each month",
          columns: ["Step", "Where it comes from", "What it tells you"],
          rows: [
            ["Visits to program and admissions pages", "Google Analytics", "Whether families are finding the right pages"],
            ["Enquiries and tour bookings", "Analytics key events; your admissions inbox", "Whether the pages convince people to make contact"],
            ["Tours attended", "Admissions records", "Whether enquiries are serious"],
            ["Applications and enrolments", "Admissions records", "The number that pays for the marketing"],
            ["Source of each enquiry", "Tagged links, a “how did you hear about us” question", "Which channels deserve more time or budget"],
          ],
        }),
        "Track that a form was sent, never what a parent wrote or a child's details. The setup for key events and tagged links is covered in [measuring website and ad performance](/blog/measure-website-and-ad-performance).",
      ],
    },
  ],
  faq: [
    {
      question: "Can a private school say it is “Ministry approved”?",
      answer: "Ontario says it does not license, accredit or endorse private schools. If your school is inspected to grant OSSD credits, say that precisely, and link to the Ministry's list where parents can check.",
    },
    {
      question: "Is Google Ads worth it for a small private school?",
      answer: "It can be, around open houses and deadlines, with a small budget, tight location targeting and tracked tour bookings. If the website does not answer parents' questions, fix that first.",
    },
    {
      question: "Can we post photos of students?",
      answer: "With written consent from parents, respecting opt-outs, and with care about names and locations. Consent for younger children should come from a parent or guardian.",
    },
  ],
  resources: [
    sources.ontarioPrivateSchools,
    sources.competitionMisleading,
    sources.gbpGuidelines,
    sources.opcConsent,
    sources.caslConsent,
    sources.ga4KeyEvents,
    sources.ontarioAccessibleWebsites,
  ],
  relatedService: { to: "/services/school-websites" },
  relatedProject: "nexus-education-private-school",
  related: [
    "private-school-website-cost-canada",
    "online-enrolment-systems-private-schools",
    "school-website-accessibility-performance-ontario",
  ],
  finalCta: consultationCta(slug, "school-websites", {
    heading: "Want a second opinion on your school's admissions pages?",
    body: "Tell us about your school, your programs and where admissions enquiries come from today. You will get a plain-language reply on what parents may be missing on your website, with no obligation and no promised enrolment numbers.",
  }),
};

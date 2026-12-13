import { callout, checklist, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, auditCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "improve-customer-trust-online-small-business";

export const customerTrustOnlinePost = {
  slug,
  title: "How to Improve Customer Trust Online: A Practical Guide for Small Businesses",
  category: "Trust",
  pillar: "Marketing & Ads",
  tags: ["Customer trust", "Reviews", "Small business", "Website content", "Privacy"],
  excerpt:
    "Many people do some quick checking before contacting a small business they have not used: the website, reviews, the Business Profile, a social post. What they look for, how to show proof without exaggerating, the review and advertising rules that apply in Canada, and a checklist you can work through in an afternoon.",
  seoTitle: "How to Improve Customer Trust Online for Small Businesses",
  metaDescription:
    "Build online trust with real proof, honest reviews, clear prices and process, privacy care and consistent details, within Canada's advertising and review rules.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a shield with a check mark beside the words customer trust online, with chips for proof, reviews and privacy",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Customers trust a small business online when they can quickly confirm it is real, active, competent and honest. Show evidence rather than adjectives: real photos of your work, reviews they can verify, a named person, how pricing works, what happens after they get in touch, and details that match everywhere. Avoid anything that could be read as fake, from invented testimonials to review incentives, because Google's review policies and Canada's Competition Act both apply.",
    points: [
      "Specific beats superlative: “licensed, 12 years, two-person team” is more believable than “Toronto's best”.",
      "Never pay or reward customers for reviews, and do not ask only the happy ones. Google prohibits both.",
      "A clear privacy note on your forms and a working, secure site are part of trust too.",
    ],
  },
  sections: [
    {
      heading: "What people check before they contact you",
      blocks: [
        "Many people do some quick checking before calling a business they have not used. Each check answers one worry. Your job is to make the answers easy to find.",
        table({
          caption: "The worries behind online checking, and the evidence that answers them",
          columns: ["The worry", "What they look for", "What answers it"],
          rows: [
            ["Is this business real?", "An address or service area, a phone that works, a named person", "Accurate contact details, an About page with real people, a consistent Business Profile"],
            ["Is it still active?", "Recent posts, recent reviews, current hours", "Up-to-date pages and dates, replies to recent reviews"],
            ["Can they do my job well?", "Examples like mine", "Photos and short write-ups of real projects, labelled by service"],
            ["Will they treat me fairly?", "Prices, process, what is included", "Starting prices or how quotes work, steps after first contact, policies"],
            ["Is my information safe?", "A secure site and a privacy note", "HTTPS, a short note next to the form saying how details are used"],
          ],
        }),
      ],
    },
    {
      heading: "Show proof, not adjectives",
      blocks: [
        "“Professional, reliable, high-quality” appears on almost every small-business website, so it tells a visitor nothing. Evidence does.",
        ul([
          "**Real work.** Before-and-after photos, with the client's permission, beside the service they show.",
          "**Real people.** A name and a photo of who answers inquiries and who does the work.",
          "**Specific credentials,** only where they are true and current: licences, insurance, memberships, certifications held by a named person.",
          "**Process.** What happens after someone gets in touch, how long a quote takes, what you need from them.",
          "**Limits.** What you do not do, and the areas you do not serve. Saying no clearly makes the yes more believable.",
        ]),
        h3("Label concepts and demos honestly"),
        "If an image is a concept, a mock-up or a stock photo, say so or do not use it as proof. Canada's Competition Bureau lists using “photos or illustrations that are different from the product being sold” among its advertising don'ts.",
        callout(
          "An example rewrite",
          "Before: “We provide top-quality renovation services with unmatched customer satisfaction.” After: “We are a two-person licensed team renovating kitchens and bathrooms in Brampton since 2014. The person who quotes your job is the person who does it. See six recent kitchens below.” (A fictional business, to show the difference.)",
        ),
      ],
    },
    {
      heading: "Reviews: ask fairly, show honestly",
      blocks: [
        "Reviews are one of the first things people check, and the area with the clearest rules.",
        checklist(
          [
            "Ask every customer, at a consistent moment, with the same neutral request. Google does not allow businesses to “selectively solicit positive reviews”.",
            "Never offer a discount, gift or entry into a draw in exchange for a review, or for changing or removing one. Google's review tips call this fake content and “strictly prohibited”.",
            "Never discourage or block negative reviews.",
            "Do not post reviews written by staff, family or friends. Google treats content based on a conflict of interest as rating manipulation.",
            "Reply to reviews, good and bad, briefly and without personal details. Take specific problems to a private channel.",
            "On your website, show reviews with the reviewer's name as published and a link to where they can be verified.",
          ],
          "A fair review routine",
        ),
        "Testimonials are covered by the Competition Bureau too: it advises using testimonials only if they were actually given, or you are authorized in writing to use them, and not distorting them. A process for asking is in the [Google review request workflow for Canadian businesses](/blog/google-review-request-workflow-canada).",
      ],
    },
    {
      heading: "Be clear about price and process",
      blocks: [
        "Not knowing what something will cost makes many people hesitate. You do not have to publish a full price list, but you can remove the mystery:",
        ul([
          "Publish starting prices or typical ranges where you can, with what they include.",
          "Where every job is quoted, explain how: what you need to know, whether there is a visit, how long it takes, whether quotes are free.",
          "Make sure advertised prices are the prices you charge. The Competition Bureau's guidance says not to offer a price that is unattainable because of extra fees, other than government-imposed charges such as sales tax.",
          "Keep any guarantee simple, written down and honoured exactly as written.",
        ]),
        "More on this is in [pricing pages that build trust](/blog/small-business-pricing-page-trust).",
      ],
    },
    {
      heading: "Privacy and security signals",
      blocks: [
        "A contact form asks someone to hand over personal details. Make that feel safe:",
        ul([
          "Serve the whole site over HTTPS, with no browser warnings.",
          "Ask only for what you need to reply.",
          "Put a one-line note by the form saying what the details are used for and who sees them, with a link to your privacy policy.",
          "Do not put people on an ongoing newsletter just because they asked a question. Under Canada's anti-spam law, an inquiry gives only short-lived implied consent (6 months), so ask for express consent, for example with an unticked opt-in box.",
          "Reply from a business email address on your own domain.",
        ]),
        "Canada's federal privacy law for businesses, PIPEDA, is summarised by the Office of the Privacy Commissioner. This is general guidance, not legal advice.",
      ],
    },
    {
      heading: "Consistency across the web",
      blocks: [
        "People cross-check. If the website says you open at 8, Google says 9 and Facebook still shows an old phone number, each mismatch costs a little trust. Keep one list of your business facts and update every profile from it. Google's Business Profile guidelines also require your real-world business name and accurate address and hours.",
        "Keeping the name, look and facts aligned across the website and social profiles is covered in [how your website and social media work together](/blog/website-and-social-media-work-together).",
      ],
    },
    {
      heading: "An afternoon trust audit",
      blocks: [
        table({
          caption: "Check your own business as a stranger would",
          columns: ["Check", "How", "Fix if it fails"],
          rows: [
            ["First impression", "Open your home page on a phone for five seconds", "Say what you do, for whom and where in the first screen"],
            ["Proof", "Find one real example of each main service", "Add photos and a short write-up to each service page"],
            ["People", "Can a stranger name who they would deal with?", "Add names and photos to About and Contact"],
            ["Reviews", "Search your name on Google; read the last ten reviews", "Reply to any without a reply; start a fair asking routine"],
            ["Facts", "Compare phone, hours and address on website, Google and social", "Correct every mismatch from one master list"],
            ["Contact", "Send yourself a message through the form", "Fix delivery, add a confirmation and a privacy note"],
            ["Claims", "Read every “best”, “#1” and “guaranteed” on your site", "Replace with something specific you can prove"],
          ],
        }),
        "Trust does not guarantee more inquiries; it removes reasons not to get in touch. If people visit but do not contact you, the [website lead diagnostic](/blog/why-business-website-not-generating-leads) helps find where they stop.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I use stock photos on my website?",
      answer: "For decoration, yes, if they are licensed. Do not use them as if they were your work, team or premises. Real photos, even simple ones, are stronger evidence.",
    },
    {
      question: "Can I offer a discount to customers who leave a review?",
      answer: "No, not for Google reviews. Google prohibits incentives for posting, changing or removing reviews. Ask everyone the same way, and make it easy, without a reward.",
    },
    {
      question: "Should I hide negative reviews?",
      answer: "You cannot remove genuine Google reviews, and you should not try to discourage them. A calm, helpful public reply often builds more trust than a perfect score.",
    },
    {
      question: "Do trust badges help?",
      answer: "Only real, verifiable ones: a licence number someone can look up, a membership that is current. Generic “secure” or “trusted” badges add little, and a badge you are not entitled to use is a misleading claim.",
    },
  ],
  resources: [
    sources.mapsContentPolicy,
    sources.gbpReviewTips,
    sources.competitionDosDonts,
    sources.competitionMisleading,
    sources.gbpGuidelines,
    sources.opcPipedaBrief,
    sources.caslConsent,
  ],
  relatedService: { to: "/services/website-design" },
  related: [
    "google-review-request-workflow-canada",
    "honest-case-studies-demo-labels-website-agency",
    "website-and-social-media-work-together",
  ],
  finalCta: auditCta(slug, {
    heading: "Check the basics a visitor notices first",
    body: "Enter your website address for a free first-pass check of one page: search basics, mobile and accessibility markup, security and speed signals, explained in plain language. No account or email is needed to see the results.",
  }),
};

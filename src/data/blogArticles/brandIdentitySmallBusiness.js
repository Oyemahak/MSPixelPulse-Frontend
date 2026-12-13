import { callout, checklist, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, demoCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "professional-brand-identity-small-business";

export const brandIdentitySmallBusinessPost = {
  slug,
  title: "How to Build a Professional Brand Identity for a Small Business",
  category: "Branding",
  pillar: "Marketing & Ads",
  tags: ["Brand identity", "Branding", "Logo", "Small business", "Website design"],
  excerpt:
    "A brand identity is not just a logo. It is the name, promise, look and voice people recognise everywhere they meet you. A practical order of work for a small business, what to put in a one-page brand kit, and the checks that keep it legal, readable and consistent.",
  seoTitle: "Build a Professional Brand Identity for a Small Business",
  metaDescription:
    "A practical guide to small-business brand identity: positioning, name checks, logo files, accessible colours, typography, voice and a one-page brand kit.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a palette symbol beside the words brand identity, with chips for logo, colours and voice",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "A professional brand identity is a small set of decisions applied the same way everywhere: who you serve and why they should choose you, a name you can use safely, a logo in the right file formats, two or three colours that are readable, one or two typefaces, a photo style and a way of writing. Decide what you stand for first, then the look. Write it all on one page so anyone who makes something for your business can follow it.",
    points: [
      "Check your name before you print anything: search the Canadian trademarks database and the domain and social handles.",
      "Test your colours for contrast. W3C's guideline for normal text is at least 4.5:1.",
      "Consistency builds recognition more than a clever logo does.",
    ],
  },
  sections: [
    {
      heading: "What a brand identity actually is",
      blocks: [
        "Owners often start with the logo, because it is the most visible part. But a logo cannot tell people what you do, who it is for, or why you are a safer choice than the next business. A brand identity is the whole package that does that job, made of things you decide once and repeat:",
        table({
          caption: "The parts of a small-business brand identity",
          columns: ["Part", "What it is", "Where people see it"],
          rows: [
            ["Positioning", "Who you serve, what you do for them, and what makes you the better choice", "Your home page headline, profiles, ads, how you introduce yourself"],
            ["Name", "The business name you use in public, written one way", "Signage, website, Google Business Profile, invoices"],
            ["Logo", "A mark and wordmark, in versions for different spaces", "Website header, profile pictures, vehicles, documents"],
            ["Colour and type", "Two or three colours and one or two typefaces, with rules for use", "Every page, post, quote and sign"],
            ["Imagery", "The kind of photos and graphics you use", "Website, social posts, ads"],
            ["Voice", "How you write and speak", "Captions, emails, service pages, replies to reviews"],
          ],
        }),
      ],
    },
    {
      heading: "Start with positioning, not design",
      blocks: [
        "Before choosing colours, write three short sentences. They become the brief for everything else, including your website's first screen.",
        steps([
          { title: "Who you serve", body: "Be specific: “homeowners in Brampton and Caledon with older houses” is more useful than “everyone”." },
          { title: "What you do for them", body: "In their words, not industry jargon: “fix drafty windows and doors” rather than “fenestration solutions”." },
          { title: "Why choose you", body: "Something true and checkable: a licence, a guarantee you actually honour, years in the trade, a process, a specialism." },
        ]),
        "Worked example for a fictional business: “Northline Renovations helps Brampton homeowners with older houses fix drafty windows and doors. We are a two-person licensed team, and the person who quotes is the person who installs.” Every design choice that follows should feel like that sentence: practical, local, personal.",
        callout(
          "Keep claims provable",
          "“Best in Toronto”, “#1 rated” or “lowest prices” are claims you may be asked to prove. Under the Competition Act, both the literal meaning of an ad and the general impression it gives are considered, and the Competition Bureau advises making performance claims only when they are backed by an adequate and proper test. Specific, true statements are both safer and more persuasive.",
        ),
      ],
    },
    {
      heading: "Check the name before you invest in it",
      blocks: [
        checklist(
          [
            "Search the Canadian Trademarks Database for the name and close variations in your line of work. The Canadian Intellectual Property Office's trademarks guide explains what registration protects and the common errors.",
            "Check that the domain you want is available, ideally the .ca and the .com.",
            "Check the main social platforms for the handle, and pick one spelling you can use everywhere.",
            "Search Google and Maps for the name in your area. Being confused with another local business costs you calls.",
            "Register the business name as your province requires, and use exactly that name on your Google Business Profile.",
          ],
          "Name checks",
        ),
        "Google's Business Profile guidelines ask that the name reflect your real-world name as used consistently on your storefront, website and stationery. The same page says that including unnecessary information in the business name, such as a marketing tagline, “isn't permitted” and could get the profile suspended. Choose a name that works on its own.",
        "This is general guidance, not legal advice. If the name matters a lot to your plans, a trademark agent can search properly and advise on registration.",
      ],
    },
    {
      heading: "Logo, colour and type: what you actually need",
      blocks: [
        h3("Logo files"),
        ul([
          "**A horizontal version** for website headers and documents.",
          "**A square or stacked version** that still reads at profile-picture size, usually a mark or initials.",
          "**One-colour versions** in dark and in white, for dark backgrounds, embroidery and stamps.",
          "**Vector master files** (SVG or PDF) plus PNG exports. Make sure you receive and own them.",
        ]),
        h3("Colours that people can read"),
        "Pick a main brand colour, a neutral for text and backgrounds, and at most one accent. Then test them together. W3C's contrast guideline asks for a ratio of at least 4.5:1 for normal text and 3:1 for large text. Many attractive mid-tone colours fail as text on white; they often work as backgrounds or accents instead. Free contrast checkers show the ratio instantly.",
        table({
          caption: "Example palette roles for the fictional Northline Renovations",
          columns: ["Role", "Used for", "Rule"],
          rows: [
            ["Deep navy", "Text, headers, footer background", "Main text colour on light backgrounds"],
            ["Warm white", "Page backgrounds", "Most of the page"],
            ["Safety orange", "Buttons and highlights", "Only for actions; check white text on it meets 4.5:1, or use navy text"],
          ],
        }),
        h3("Typefaces"),
        "One typeface for headings and one for body text is plenty; one family used in two weights is often better. Choose fonts licensed for web and print use, readable at small sizes on phones, and available for the people who will make your documents and posts.",
      ],
    },
    {
      heading: "Imagery and voice",
      blocks: [
        "Real photos of your work, team and premises do more for trust than polished stock images, because they are evidence. Decide a simple style: natural light, similar framing, the same kind of subjects. If you use illustrations or concept images, label them as such.",
        "Voice is how you write. Write down three adjectives and a few example phrases, and some words you avoid. For the Northline example: plain, local, careful; “we'll tell you if it's not worth fixing”; avoid “cutting-edge” and “world-class”.",
      ],
    },
    {
      heading: "Write a one-page brand kit",
      blocks: [
        "Put every decision on one page that you can send to a designer, printer, website developer or whoever posts for you. It prevents the slow drift that makes a business look less established over time.",
        checklist(
          [
            "Positioning: the three sentences.",
            "Name: the exact public spelling, and how not to write it.",
            "Logo: which version to use where, minimum size, clear space, links to the files.",
            "Colours: codes for screen (HEX) and print, with their roles and contrast pairs that pass.",
            "Typefaces: names, weights, where to get them.",
            "Photos: three examples of the right style, one of the wrong.",
            "Voice: three adjectives, five example phrases, words to avoid.",
            "Business facts: phone, email, hours, service area, booking link.",
          ],
          "One-page brand kit",
        ),
        "Applying the kit across your website and social profiles is covered in [how your website and social media work together](/blog/website-and-social-media-work-together).",
      ],
    },
    {
      heading: "Where the website fits",
      blocks: [
        "Your website is usually the fullest expression of the brand: the place where the positioning becomes a headline, the colours become buttons, and the voice explains your services. It is also where inconsistency is most visible, because people arrive from a post, a profile or a sign and compare.",
        "If you are planning a new site, bring the brand kit to the first conversation. If you do not have one yet, a good website process will help you make the key decisions, and you can keep the results as your kit. What a small-business website costs in Canada is set out in [how much a small business website costs](/blog/small-business-website-cost-canada).",
      ],
    },
  ],
  faq: [
    {
      question: "How much should a small business spend on a logo?",
      answer: "It varies widely, from template tools to full identity projects. What matters most is that you receive the vector files and the right to use them, and that the logo works small, in one colour and next to your name.",
    },
    {
      question: "Do I need to register a trademark?",
      answer: "Not to start trading, but registration can protect a name you plan to build on. Search first, and get professional advice if the name is central to your plans.",
    },
    {
      question: "How often should a brand be refreshed?",
      answer: "Rarely. Most small businesses benefit more from applying their existing identity consistently than from changing it. Refresh when the business itself changes, or when the identity fails practical tests such as readability.",
    },
  ],
  resources: [
    sources.cipoTrademarks,
    sources.gbpGuidelines,
    sources.wcagContrast,
    sources.competitionMisleading,
    sources.competitionDosDonts,
  ],
  relatedService: { to: "/services/website-design" },
  related: [
    "website-and-social-media-work-together",
    "improve-customer-trust-online-small-business",
    "accessible-brand-colour-contrast-palette",
  ],
  finalCta: demoCta(slug, {
    heading: "See your brand on a real website before you commit",
    body: "Share your logo, colours and a few words about your business, or tell us you are starting from scratch. MSPixelPulse prepares a free personalised website demo so you can judge the brand on screen before any paid work begins.",
  }),
};

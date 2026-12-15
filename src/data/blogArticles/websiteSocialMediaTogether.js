import { callout, checklist, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, demoCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "website-and-social-media-work-together";

export const websiteSocialMediaTogetherPost = {
  slug,
  title: "How Your Website and Social Media Work Together (and Stay Consistent)",
  category: "Social Media",
  pillar: "Marketing & Ads",
  tags: ["Social media", "Branding", "Small business", "Website content", "Marketing"],
  excerpt:
    "Social media gets you noticed; your website is where people check you out and get in touch. How to give each a clear job, keep your name, look and facts consistent across both, link them so you can see what works, and keep control of your accounts.",
  seoTitle: "How Your Website and Social Media Work Together",
  metaDescription:
    "Give your website and social media clear jobs, keep branding and business facts consistent, track social visits, and keep ownership of your accounts.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: connected share nodes beside the words website and social media, with chips for brand, links and ownership",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Social media and your website do different jobs. Social posts reach people who were not looking for you and remind past customers you exist. Your website answers the questions people have once they are interested, and turns that interest into a call, booking or inquiry. They work together when the name, look and facts match everywhere, when posts link to the specific page that continues the story, and when you can see which posts send visitors who get in touch.",
    points: [
      "Write down your business facts once (name, phone, hours, area, services) and copy them everywhere from that list.",
      "Link posts to a specific page, not just the home page, and tag those links so Analytics can tell you which platform sends inquiries.",
      "Keep ownership: give helpers roles on your accounts, never your password.",
    ],
  },
  sections: [
    {
      heading: "Give each channel a clear job",
      blocks: [
        table({
          caption: "Who does what",
          columns: ["", "Social media", "Your website"],
          rows: [
            ["Main job", "Being seen, staying in mind, showing personality and recent work", "Answering questions, building confidence, making contact easy"],
            ["Who it reaches", "Followers, their contacts, and people the platform chooses to show", "People who searched, clicked a link or typed your name"],
            ["Who controls it", "The platform: reach, format and rules can change", "You: the pages, the order, the message"],
            ["How long content lasts", "Days, sometimes hours, in a feed", "Years, if kept accurate"],
            ["Best next step", "Visit a page, save the post, send a message", "Call, book, request a quote"],
          ],
        }),
        "A common mistake is to treat one as a replacement for the other. A business with only a social profile depends on a platform that can change its rules, reach or access at any time. A business with only a website is invisible to people who are not already searching. The useful question is how one hands visitors to the other.",
      ],
    },
    {
      heading: "Keep the brand consistent everywhere",
      blocks: [
        "People check. They see a post, look you up on Google, open your website and maybe your Business Profile, often within minutes. Every mismatch, an old phone number, a different logo, hours that disagree, is a small reason to doubt.",
        h3("Business facts: one source of truth"),
        "Keep a single document with the exact business name, address or service area, phone, email, hours, services and booking link. Update it first, then every profile. Google's Business Profile guidelines ask that your name reflect your real-world name, “as used consistently on your storefront, website, stationery, and as known to customers”. The same discipline helps on every platform.",
        h3("Visual identity: a small kit"),
        ul([
          "**Logo files** in a square version for profile pictures and a wide version for banners and the website header.",
          "**Two or three colours** with their exact codes, checked for readable contrast. W3C's guideline for body text is a contrast ratio of at least 4.5:1, which matters for text on post images too.",
          "**One or two typefaces,** used the same way on the website and in post templates.",
          "**A photo style:** real photos of your work, team or premises, in similar light and framing.",
        ]),
        "Building that kit from scratch is covered in [building a professional brand identity for a small business](/blog/professional-brand-identity-small-business).",
        h3("Voice"),
        "Write captions the way your website speaks: the same level of formality, the same words for your services. If the website says “drain cleaning” and posts say “pipe unclogging”, customers searching later may not connect them.",
      ],
    },
    {
      heading: "Link them so each visit continues",
      blocks: [
        "A post about a kitchen renovation should link to the renovation page with photos and a quote form, not to the home page where the visitor has to start over. Your social profiles should link to the website, and the website should link to the profiles you actually keep active, usually in the footer.",
        h3("Tag your social links"),
        "Google Analytics cannot always tell where a visit came from, especially from apps. Add campaign tags to the links you post, so you can see which platform sends people who go on to contact you. Google's help page lists three parameters to always use: utm_source, utm_medium and utm_campaign.",
        "Add three tags to the end of the page address, after a question mark, joined with “&”. For an Instagram link to a renovation page:",
        ul([
          "**utm_source=instagram** for the platform",
          "**utm_medium=social** for the kind of visit",
          "**utm_campaign=spring-renovations** for the post or series",
        ]),
        "Put together, the link is: /renovations?utm_source=instagram&utm_medium=social&utm_campaign=spring-renovations",
        "Google's free Campaign URL Builder can assemble the link for you.",
        "Keep the tags lower case and spelled the same way every time. The monthly reading of those numbers is covered in [measuring website and ad performance](/blog/measure-website-and-ad-performance).",
        callout(
          "What to avoid on the website",
          "A live social feed embedded high on the home page sends visitors away from the page you wanted them to act on, and it can slow the page. A short gallery of real work you control, with a link to your profile, usually does the job better.",
        ),
      ],
    },
    {
      heading: "A simple monthly rhythm",
      blocks: [
        "Consistency matters more than volume. A small business that posts once or twice a week, every week, and keeps its website current, usually looks more reliable than one that posts daily for a month and then disappears.",
        table({
          caption: "An example month for a small service business (adjust to your capacity)",
          columns: ["Week", "Social", "Website"],
          rows: [
            ["1", "A finished job: before and after photos, with the client's permission", "Add the photos to the matching service page"],
            ["2", "Answer a question customers often ask", "Add the answer to that service page's FAQ"],
            ["3", "Introduce a team member or a step in your process", "Check that the About and Contact pages are current"],
            ["4", "A seasonal reminder or offer, with clear terms", "Make sure the landing page and prices match the post"],
          ],
        }),
        "Each post either reuses something that already lives on the website or adds something that should. Over time, the website becomes the permanent home of your best social content.",
        "If you would rather hand both to one provider, our [website and marketing bundles](/services/digital-growth-bundles) put the website and social media under one written plan.",
      ],
    },
    {
      heading: "Keep control of your accounts",
      blocks: [
        "If someone helps with your social media, give them a role on the account, not your password. The major platforms build this in:",
        ul([
          "**LinkedIn:** keep yourself as Super admin; give a helper Content admin, which allows posting but not removing other admins.",
          "**YouTube:** stay the Owner; add a helper as Editor (or Editor (Limited) to hide revenue). Editors can upload and publish but cannot manage permissions or delete the channel. Use Manager only for someone you trust to manage access.",
          "**Google Business Profile:** stay the primary owner; add helpers as managers.",
          "**Facebook and Instagram:** keep full control of the Page in your own name, use the role-based access Meta provides for helpers, and never share your password.",
        ]),
        "When the work ends, remove their access the same day. If a helper created an account for you, make sure the login, recovery email and phone number are yours.",
      ],
    },
    {
      heading: "Honesty rules that apply to social posts too",
      blocks: [
        checklist(
          [
            "Use only reviews and testimonials from real customers. Canada's Competition Bureau says to use testimonials only if they were previously made or published, or if you are authorized in writing to use them, and not to distort their scope. Asking the customer's permission first is good practice too.",
            "If you pay or give free products to someone who posts about you, they should disclose that connection clearly. The Competition Bureau's influencer guidance says a tag or discount code alone is unlikely to be enough.",
            "Use photos of your real work. Label concept images or mock-ups as such.",
            "Use licensed music in videos. TikTok, for example, provides a Commercial Music Library for business accounts.",
            "Do not promise results you cannot control, such as “guaranteed savings” or “best in Toronto”, unless you can prove them.",
          ],
          "Before you post",
        ),
        "More on this is in [how to improve customer trust online](/blog/improve-customer-trust-online-small-business).",
      ],
    },
  ],
  faq: [
    {
      question: "Do I still need a website if I am active on Instagram or Facebook?",
      answer: "Usually yes. Social profiles are useful but rented: the platform controls reach and rules. A website is the place you control, that search engines can find for specific services, and where people can check details before contacting you.",
    },
    {
      question: "Which social platforms should a small business use?",
      answer: "The ones your customers use and you can keep up with. One platform done well beats four left idle. A Google Business Profile is often the most useful “social” profile for a local business, because it appears in Search and Maps.",
    },
    {
      question: "Should I post the same thing everywhere?",
      answer: "The same message and look, adapted to each format. Crop images to each platform's shape and keep captions native to it, but use the same name, facts and visual style.",
    },
  ],
  resources: [
    sources.gbpGuidelines,
    sources.ga4CampaignUrls,
    sources.wcagContrast,
    sources.linkedinRoles,
    sources.gbpUsers,
    sources.youtubePermissions,
    sources.competitionDosDonts,
    sources.competitionInfluencers,
    sources.tiktokMusic,
  ],
  relatedService: { to: "/services/social-media-management" },
  related: [
    "professional-brand-identity-small-business",
    "improve-customer-trust-online-small-business",
    "measure-website-and-ad-performance",
  ],
  finalCta: demoCta(slug, {
    heading: "See how your brand could look on a website built for it",
    body: "Tell us about your business and share your logo, colours or social profiles. MSPixelPulse prepares a free personalised website demo in your brand, so you can see the website and social side by side before any paid work begins.",
  }),
};

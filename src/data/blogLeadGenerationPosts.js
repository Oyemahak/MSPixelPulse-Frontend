import { blogDemoPath, callout, checklist, h3, ol, steps, table, ul } from "./blogBlocks.js";
import { maintenanceQuoteCta, sources } from "./blogArticles/sources.js";
import { serviceCtaLabels } from "./serviceCtaLabels.js";

const resources = {
  helpfulContent: {
    label: "Google: Creating helpful, reliable, people-first content",
    url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    note: "Official guidance for useful, original content written for people rather than ranking manipulation.",
  },
  aiFeatures: {
    label: "Google: Optimizing for generative AI features",
    url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
    note: "Official guidance on how AI Overviews and AI Mode use web content, and what site owners do and do not need to do.",
  },
  seoStarter: {
    label: "Google SEO Starter Guide",
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    note: "Google's practical introduction to crawlable, understandable, people-first websites.",
  },
  searchConsole: {
    label: "Google Search Console",
    url: "https://search.google.com/search-console/about",
    note: "Google's tool for reviewing search performance, indexing, and technical issues.",
  },
  localRanking: {
    label: "Google Business Profile: Improve local ranking",
    url: "https://support.google.com/business/answer/7091",
    note: "Official guidance on relevance, distance, prominence, accurate details, photos, and reviews.",
  },
  businessProfile: {
    label: "Google Business Profile guidelines",
    url: "https://support.google.com/business/answer/3038177",
    note: "Official rules for representing a real storefront or service-area business accurately.",
  },
  reviews: {
    label: "Google Business Profile: Tips to get more reviews",
    url: "https://support.google.com/business/answer/3474122",
    note: "Official guidance requiring reviews to reflect genuine customer experiences without incentives.",
  },
  localBusinessSchema: {
    label: "Google: LocalBusiness structured data",
    url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
    note: "Official requirements for describing visible local-business information with structured data.",
  },
  productSchema: {
    label: "Google: Product structured data",
    url: "https://developers.google.com/search/docs/appearance/structured-data/product",
    note: "Official product markup guidance for accurate price, availability, reviews, and offer information.",
  },
  ecommerce: {
    label: "Google: E-commerce website structure",
    url: "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure",
    note: "Official guidance for e-commerce navigation, links, categories, and product discovery.",
  },
  coreWebVitals: {
    label: "web.dev: Core Web Vitals",
    url: "https://web.dev/articles/vitals",
    note: "Official guidance for LCP, INP, and CLS user-experience metrics.",
  },
  pageSpeed: {
    label: "PageSpeed Insights",
    url: "https://pagespeed.web.dev/",
    note: "Google's public tool for reviewing mobile and desktop performance opportunities.",
  },
  webSecurity: {
    label: "Canadian Centre for Cyber Security: Baseline controls",
    url: "https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations",
    note: "Canadian guidance for practical small- and medium-organization security controls.",
  },
  wcag: {
    label: "W3C WCAG 2.2",
    url: "https://www.w3.org/TR/WCAG22/",
    note: "The current W3C accessibility recommendation used for inclusive web review.",
  },
  waiForms: {
    label: "W3C WAI: Forms tutorial",
    url: "https://www.w3.org/WAI/tutorials/forms/",
    note: "Practical W3C patterns for form labels, instructions, validation, and feedback.",
  },
  waiImages: {
    label: "W3C WAI: Images tutorial",
    url: "https://www.w3.org/WAI/tutorials/images/",
    note: "Practical W3C guidance for informative, functional, complex, and decorative images.",
  },
  ontarioAccessibility: {
    label: "Ontario: How to make websites accessible",
    url: "https://www.ontario.ca/page/how-make-websites-accessible",
    note: "Ontario guidance for reviewing current AODA web accessibility requirements.",
  },
  searchUpdates: {
    label: "Google Search Central: Latest documentation updates",
    url: "https://developers.google.com/search/updates",
    note: "Google's change log, including the 2026 llms.txt clarification and the removal of FAQ rich results.",
  },
  caslConsent: {
    label: "Government of Canada: Getting consent to send email (CASL)",
    url: "https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email",
    note: "Express and implied consent, required sender details, and the 10-business-day unsubscribe rule.",
  },
  privacyCanada: {
    label: "Office of the Privacy Commissioner of Canada: Privacy for businesses",
    url: "https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/",
    note: "Official Canadian privacy guidance for organizations handling personal information.",
  },
};

const topicSettings = {
  "Local SEO": {
    cover: "/blog/website-trust-local-business.webp",
    ctaHeading: "Want a local-search-ready website?",
    ctaBody: "Share your services and genuine service area. MSPixelPulse can outline a clearer local website journey and personalized demo direction.",
  },
  "Design & UX": {
    cover: "/hero/mspixelpulse-web-design-collaboration.webp",
    ctaHeading: "Want a website journey customers can understand?",
    ctaBody: "Tell us where visitors get stuck. MSPixelPulse can turn the key path into a responsive personalized demo before you choose a paid plan.",
  },
  "AI & Search": {
    cover: "/blog/wordpress-vs-react.webp",
    ctaHeading: "Want stronger content foundations for modern search?",
    ctaBody: "Share your services and current website. MSPixelPulse can map useful pages, technical priorities, and a clearer demo direction without promising rankings.",
  },
  "Platforms & Growth": {
    cover: "/blog/small-business-website-features.webp",
    ctaHeading: "Need the right website workflow for your business?",
    ctaBody: "Describe your products, bookings, or lead process. MSPixelPulse can prepare a practical personalized website demo around the real customer journey.",
  },
  "Performance & Care": {
    cover: "/blog/website-maintenance-guide.webp",
    ctaHeading: "Want a faster, safer website foundation?",
    ctaBody: "Share your current website and biggest concern. MSPixelPulse can identify a focused improvement path and show a personalized demo direction.",
  },
  "Content & Brand": {
    cover: "/blog/industry-website-features.webp",
    ctaHeading: "Want a clearer, more trustworthy website?",
    ctaBody: "Share your audience, services, and current content. MSPixelPulse can prepare a personalized demo direction built around clarity and genuine proof.",
  },
};

const internalLinks = [
  { label: "Review MSPixelPulse website services", to: "/services" },
  { label: "Browse website project examples", to: "/projects" },
  { label: "Compare website starting points", to: "/pricing" },
];

export const makePost = (post) => {
  const settings = topicSettings[post.pillar];

  return {
    ...post,
    author: "MSPixelPulse",
    aiAssisted: true,
    publishedAt: "2026-08-10",
    // Only bumped when an article's visible guidance was substantively revised.
    updatedAt: post.updatedAt || "2026-08-10",
    cover: settings.cover,
    coverAlt: `Editorial website planning cover for ${post.title}`,
    resources: [
      ...post.resourceKeys.map((key) => resources[key]),
      ...(post.extraResources || []),
    ],
    // A fully rewritten article sets its own `sections` and replaces the
    // template below, as in blogGrowthPosts.js. Articles that only add to the
    // template use `extraSections`.
    sections: post.sections || [
      { heading: post.openingHeading, body: post.challenge },
      // Revised articles add sourced sections here; `blocks` render rich text.
      ...(post.extraSections || []),
      { heading: "What to review", bullets: post.priorities },
      { heading: "A practical implementation plan", steps: post.steps },
      { heading: "What to measure", body: post.measurement },
      {
        heading: "Connect the insight to the customer journey",
        paragraphs: [post.nextStep],
        links: post.journeyLinks || internalLinks,
      },
    ],
    finalCta: post.finalCta || {
      heading: settings.ctaHeading,
      body: settings.ctaBody,
      label: serviceCtaLabels.demo,
      to: blogDemoPath(post.slug),
      analytics: "request_free_demo",
    },
  };
};

const localSeoPosts = [
  {
    slug: "google-business-profile-categories-service-business",
    title: "How to Choose Google Business Profile Categories for a Service Business",
    category: "Google Business Profile",
    pillar: "Local SEO",
    tags: ["Google Business Profile", "Local SEO", "Service business"],
    readingTime: "6 min read",
    excerpt: "What Google's rules say about categories, how to pick a primary and secondary category for common small-business types, what changes for service-area businesses, and how to match each category to a page on your website.",
    seoTitle: "Google Business Profile Categories for Service Businesses",
    metaDescription: "Choose Google Business Profile categories for a service-area business: primary vs secondary, hiding the address, and matching each category to a page.",
    resourceKeys: ["businessProfile", "localRanking"],
    updatedAt: "2026-12-15",
    extraResources: [sources.gbpPerformance, sources.gbpEligibility, sources.gbpServiceAreas],
    relatedService: { to: "/services/website-seo" },
    sections: [
      {
        heading: "What Google's rules say about categories",
        blocks: [
          "Your categories tell Google, and the people searching, what kind of business you are. Google's guidelines for representing a business are short on this point, and worth reading in full. In summary:",
          ul([
            "**Use as few as possible.** Google: “Choose the fewest number of categories it takes to describe your overall core business.”",
            "**Describe what the business is, not what it has.** Google suggests categories that complete the sentence “This business IS a”, not “this business HAS a”.",
            "**Be specific.** Choose the most specific category that fits. Google says that when you pick a specific category it “implicitly includes more general categories”, so you can skip broader ones.",
            "**No keywords or attributes.** Categories must not be used “solely as keywords or to describe attributes of your business”.",
            "**Only your own business.** Do not add categories for a business that operates inside yours, or one you operate inside.",
          ]),
          "One more line from the same page matters for your website: Google “can also detect category information from your website and from mentions about your business throughout the web.” Your categories and your pages should tell the same story.",
        ],
      },
      {
        heading: "Primary or secondary? A decision table by business type",
        blocks: [
          "The primary category should describe the business a customer would say you are. Secondary categories are only for genuine, separate lines of business. The table below covers the business types we most often prepare demos for. It describes the kind of category to look for; the exact names are in the category picker inside your profile, so confirm them there.",
          table({
            caption: "Choosing categories by business type",
            columns: ["Business type", "Primary should describe", "Add a secondary only if", "Watch out for"],
            rows: [
              ["Restaurant or café", "What the place is, as specifically as the list allows, such as its cuisine or format", "You run a genuine second line, such as catering, with its own staff and bookings", "Google's own example: a pizza business with no dine-in uses delivery and takeout categories, not a restaurant one"],
              ["Salon, spa or wellness", "The service most clients come for, such as hair, nails or spa treatments", "Another service is booked on its own, not just added on", "Products you retail are not a reason to add a store category"],
              ["School or education centre", "The type of school or centre", "You also run a separately offered programme customers search for", "A tutoring service that rents a room inside another organization uses only its own categories"],
              ["Wedding or events", "Whether you are a venue, a planner or a supplier", "You genuinely do both, for example plan events and own the venue", "A planner who travels to venues is a service-area business; a venue is not"],
              ["Real estate", "The agency, brokerage or agent", "Rarely needed", "Individual properties for sale or rent are not eligible; sales and leasing offices are"],
              ["Construction or home services", "The trade that defines you", "You are licensed and staffed for a second trade", "Most are service-area businesses, so the address is hidden (below)"],
              ["Health or dental clinic", "The type of clinic", "A distinct specialty is practised on site by your own practitioners", "Do not add categories for specialties you refer elsewhere"],
              ["Retail or e-commerce", "The type of shop", "You run a second kind of shop on the same premises", "Online-only stores are not eligible: Google says profiles are not for online-only businesses"],
            ],
            note: "Examples are general guidance, not category names. Google may add, rename or remove categories at any time.",
          }),
        ],
      },
      {
        heading: "Service-area businesses: hide the address, list the areas",
        blocks: [
          "Many small businesses travel to their customers: trades, cleaners, mobile groomers, event planners. Google has specific rules for them, and they affect categories because the profile must describe the business as customers meet it.",
          ul([
            "**Eligibility depends on meeting customers.** Google's eligibility guidelines say a business “must make in-person contact with customers during its stated hours”. Online-only businesses are not eligible, with or without a hidden address.",
            "**One profile for the whole area.** A business without a storefront that travels to customers is allowed one service-area profile.",
            "**Hide the address if customers do not visit it.** Google's example is a plumber working from home: “clear the address from your Business Profile.”",
            "**List areas by name.** You can set up to 20 service areas by city, postal code or similar, not as a radius, and the whole area “shouldn't be more than about 2 hours of driving time” from your base.",
          ]),
          "List the same areas on your website, in the same words. The [local SEO audit for GTA small businesses](/blog/local-seo-audit-gta-small-business) includes a short table of service-area checks for the profile and the site.",
        ],
      },
      {
        heading: "Match each category to a page on your website",
        blocks: [
          "A category earns its place when a customer who finds you through it lands on a page that confirms they are in the right place. The simplest rule is one category, one page.",
          table({
            caption: "Category-to-page alignment, using a fictional home-services business",
            columns: ["Category (the kind)", "Website page", "What the page must confirm"],
            rows: [
              ["Primary: the main trade, such as plumbing", "The plumbing service page, linked from the profile's website field", "The service, the areas served, how to book, and real work examples"],
              ["Secondary: a genuine second trade, such as drain cleaning", "A drain cleaning page, or a clear section of the main page", "That this is a regular service, not a one-off, with its own process"],
              ["No category: emergency call-outs", "A section on the main service page", "Hours and response times you can actually keep"],
            ],
            note: "Illustrative example. A feature such as emergency service is usually an attribute or a service listing, not a category.",
          }),
          "We use the same discipline on our own service pages. Each one is assigned a single primary search intent, such as “website SEO Toronto”, and no other service page targets it. Applied to your profile, that means no two categories should point to the same thin page, and no category should point to a page that does not mention it.",
          "To see whether profile visitors go on to contact you, tag the profile's website link. The method is in [connecting Google Business Profile traffic to better website leads](/blog/google-business-profile-website-leads).",
        ],
      },
      {
        heading: "Log the change, then measure for four to eight weeks",
        blocks: [
          steps([
            { title: "Record the change", body: "Write down the date, the old and new categories, and why. Keep the note with your other profile records." },
            {
              title: "Change one thing at a time",
              body: "If you also change the description, photos and website link in the same week, you will not know which change mattered.",
            },
            {
              title: "Compare like with like",
              body: "In the profile's performance view, compare calls, website clicks and direction requests for the four to eight weeks after the change with the same length of time before. Google notes that profile performance data includes views and actions from both organic results and Google Ads, so account for any ads you ran.",
            },
            {
              title: "Decide, then leave it alone",
              body: "Local results depend on relevance, distance and how well-known a business is, so one field rarely explains everything. Keep a change that made sense for the business even if the numbers barely moved.",
            },
          ]),
        ],
      },
      {
        heading: "Common mistakes",
        blocks: [
          checklist([
            "Choosing a category because it contains a keyword or a city name. Categories describe the type of business, not where it is.",
            "Switching categories every few weeks to test them. Frequent changes make results impossible to read.",
            "Adding categories for work you rarely do or do not do at all.",
            "Adding a category for a business that operates inside yours, or the one you operate inside.",
            "Pointing every category at the home page, so no page confirms the service the customer searched for.",
            "Keeping a street address on the profile when customers never visit it.",
          ]),
        ],
      },
      {
        heading: "Next steps",
        blocks: [
          "Open your profile, list your current categories, and test each against the “This business IS a” sentence and the one-category, one-page rule. Then check that your profile, website and directory listings agree, using the [local citation and NAP cleanup checklist](/blog/local-citation-nap-cleanup-checklist).",
          "MSPixelPulse advises on categories and service areas and builds the pages they link to; the profile itself stays in your own account. See [website SEO](/services/website-seo), or [request a free website demo](/free-website-demo?ref=blog:google-business-profile-categories-service-business) to see a service page built around your main category.",
        ],
      },
    ],
  },
  {
    slug: "service-area-pages-without-doorway-content",
    title: "Service-Area Pages Without Doorway Content: A Better Local SEO Approach",
    category: "Local Content",
    pillar: "Local SEO",
    tags: ["Service areas", "Local content", "SEO"],
    readingTime: "3 min read",
    excerpt: "Create a location page only when local conditions, proof, logistics, availability, or customer questions make the page genuinely distinct.",
    seoTitle: "Service-Area Pages Without Doorway Content | Local SEO",
    metaDescription: "Plan useful service-area pages with distinct local logistics, proof, questions, internal links, and honest coverage instead of doorway pages.",
    openingHeading: "A city name is not a reason for another page",
    challenge: "Copying one service page across dozens of nearby cities creates little value for a customer. A useful location page exists because the area changes delivery, scheduling, pricing context, regulations, travel, proof, or frequently asked questions—not because a keyword list includes the city.",
    priorities: ["Create pages only for places the business genuinely serves.", "Include original local logistics, project context, FAQs, and service constraints.", "Avoid swapping place names into otherwise identical copy.", "Use a clear service-area overview when individual pages would not provide distinct value."],
    steps: [{ title: "Map real differences", body: "Document how each area changes travel, scheduling, availability, process, or customer decisions." }, { title: "Choose page or section", body: "Create a dedicated URL only when enough unique information supports it; otherwise strengthen one broader page." }, { title: "Review for duplication", body: "Compare headings, examples, questions, and calls to action across every local page before publishing." }],
    measurement: "Review whether each page earns relevant impressions, engaged visits, and qualified inquiries. Consolidate pages that overlap heavily or receive no distinct customer use instead of keeping them for URL count alone.",
    nextStep: "Connect every legitimate service-area page to the matching service, project evidence, and contact flow so visitors can act without returning to the home page.",
    resourceKeys: ["helpfulContent", "seoStarter", "businessProfile"],
    updatedAt: "2026-12-15",
    extraSections: [
      {
        heading: "Our own example: one hub instead of a page per city",
        blocks: [
          "MSPixelPulse is an online-first agency with no customer-facing office, and it works with clients across Toronto, Brampton, Mississauga and the rest of the GTA. Creating a near-identical page for each of those cities would have been easy, and it would have been exactly the doorway pattern this guide warns against.",
          "Instead there is a single [web design page for Brampton businesses](/web-design-brampton), the city where search demand was clearly highest. It was written to stand on its own:",
          ul([
            "It says plainly that there is no Brampton office or storefront and that work runs remotely.",
            "It answers questions Brampton owners actually search for, such as cost, affordable options, e-commerce and how remote projects work.",
            "It links to the full service pages instead of repeating them, and labels every project example honestly.",
          ]),
          "Toronto and Mississauga are covered on the service pages themselves, such as [website maintenance and support](/services/website-maintenance), rather than on thin city copies. If a second city ever earns its own page, it will be because it has different questions to answer, not because it is another name on a list.",
        ],
      },
      {
        heading: "Service page, location page or combined page?",
        blocks: [
          "A service page explains what you do. A location page explains where and how that changes. A combined page, such as a service plus a city, is justified only when both the search and the content are genuinely specific to that place. Start from the situation, not the keyword list:",
          table({
            caption: "Which page type fits the situation",
            columns: ["Situation", "Best page type", "Why"],
            rows: [
              ["One service, many nearby towns, delivered the same way", "One service page with a clear service-area section", "Separate town pages would repeat the same content with a different name"],
              ["Logistics, pricing or regulations differ by area", "A location page, or a section on the service page, for each area that genuinely differs", "The differences are real information a customer in that area needs"],
              ["Several physical locations customers visit", "One page per location, linked from the services", "Each has its own address, hours, staff and directions"],
              ["A service offered only in some areas", "The service page, stating plainly where it is offered", "Customers outside the area learn it straight away"],
            ],
          }),
          checklist([
            "**Local proof:** work done in that area, shown with permission.",
            "**Logistics:** travel time, scheduling or delivery that differs from elsewhere.",
            "**Scope:** services that are, or are not, offered there.",
            "**Availability:** different lead times, seasons or capacity.",
            "**Questions:** things customers there ask that others do not, such as a local permit rule.",
          ], "Score the distinct value: a location URL needs real answers to several of these"),
          "If a combined page scores on one point or none, it is probably a doorway. Merge it into the stronger service page, carry over anything genuinely local, and redirect the old address with a 301 so visitors and links are not lost. The [content cluster guide](/blog/content-clusters-local-service-website) shows how we decide what to merge. Businesses with several real premises have different needs, covered in [multi-location local SEO website architecture](/blog/multi-location-local-seo-website-architecture).",
        ],
      },
    ],
  },
  {
    slug: "local-seo-audit-gta-small-business",
    title: "A Practical Local SEO Audit for GTA Small Businesses",
    category: "Local SEO Audit",
    pillar: "Local SEO",
    tags: ["Local SEO audit", "GTA", "Small business"],
    readingTime: "8 min read",
    excerpt: "Review profile accuracy, service pages, local relevance, technical access, reviews, citations, mobile journeys, and lead measurement in one focused audit.",
    seoTitle: "Local SEO Audit for GTA Small Businesses | Checklist",
    metaDescription: "Audit GTA local SEO across Google Business Profile, service pages, local accuracy, reviews, citations, mobile UX, indexing, and qualified lead measurement.",
    openingHeading: "Audit the full local customer journey",
    challenge: "A rank tracker cannot show whether hours are wrong, a service page is unclear, a form fails on mobile, or profile visitors land on the wrong page. A useful audit connects profile visibility, website quality, technical eligibility, and the actions that produce real conversations.",
    priorities: ["Verify profile ownership, eligibility, categories, hours, contact information, and website links.", "Review one complete page for each genuine priority service.", "Check indexing, canonicals, internal links, mobile usability, speed, and form delivery.", "Compare reviews, trusted listings, and business details for accuracy rather than raw quantity."],
    steps: [{ title: "Capture a baseline", body: "Export profile performance, Search Console pages and queries, conversions, and current business information." }, { title: "Fix high-risk gaps", body: "Correct inaccurate facts, broken contact paths, inaccessible pages, and indexing problems first." }, { title: "Build a 90-day plan", body: "Prioritize a small set of service-page, profile, proof, and measurement improvements." }],
    measurement: "Track qualified calls, forms, bookings, landing-page engagement, profile actions, and relevant query groups. Record limitations: local results vary by location, device, language, and competition.",
    nextStep: "Turn the audit into a short roadmap with owners, evidence, and deadlines instead of a long scorecard that no one maintains.",
    resourceKeys: ["localRanking", "searchConsole", "pageSpeed"],
    updatedAt: "2026-12-13",
    extraSections: [
      {
        heading: "Extra checks for service-area businesses in the GTA",
        blocks: [
          "Many GTA businesses travel to their customers: trades, cleaners, movers, tutors, mobile salons and online-first agencies. Their audit has a few extra checks, because the address and service-area rules differ from a shop with a front door.",
          table({
            caption: "Service-area audit checks",
            columns: ["Check", "Where", "What good looks like"],
            rows: [
              ["Address visibility", "Google Business Profile", "If customers do not visit you, the address is hidden and service areas are listed instead, as Google's guidelines expect"],
              ["Service areas", "Business Profile and website", "The same short list in both places, limited to areas you really serve, such as Brampton, Mississauga and Etobicoke"],
              ["Website footer and contact page", "Your website", "No street address unless customers visit it, and a clear statement of the area you serve"],
              ["Location pages", "Your website", "A page for a city only when it has genuinely different information; otherwise one strong service page"],
              ["Consistency", "Directories and social profiles", "The same business name, phone number and website everywhere"],
            ],
          }),
          "For measuring the result, the [guide to measuring website and ad performance](/blog/measure-website-and-ad-performance) sets out a monthly routine in Search Console and Analytics. If you would like someone to run the audit with you, see [website SEO](/services/website-seo), or start with a [free website audit](/free-website-audit) of one page.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-landing-page-conversion",
    title: "The Best Landing Page for Google Business Profile Visitors",
    category: "Local Conversion",
    pillar: "Local SEO",
    tags: ["Google Business Profile", "Landing page", "Local leads"],
    readingTime: "7 min read",
    excerpt: "Send high-intent local visitors to a fast page that confirms the service, area, proof, availability context, and next action they expected.",
    seoTitle: "Google Business Profile Landing Page for Local Leads",
    metaDescription: "Build a Google Business Profile landing page with message match, service and area clarity, proof, fast mobile actions, tracking, and accurate business details.",
    openingHeading: "Continue the intent that started on Search or Maps",
    challenge: "A profile visitor has already seen a category, location, review summary, or service. A generic home page forces that person to start over. The linked page should confirm the expected service and make the next step obvious without hiding important limitations.",
    priorities: ["Match the headline to the real service represented in the profile.", "Show service area, hours, response expectations, and proof near the decision path.", "Keep call, quote, booking, and directions actions usable on a phone.", "Use campaign parameters consistently without collecting unnecessary personal information."],
    steps: [{ title: "Identify visitor intent", body: "Review profile interactions and the questions customers ask before contacting the business." }, { title: "Choose the destination", body: "Link to the most relevant maintained page rather than creating an unnecessary campaign duplicate." }, { title: "Test the handoff", body: "Open the profile and complete the website action on real mobile devices and slower connections." }],
    measurement: "Compare profile website visits with calls, forms, bookings, and qualified outcomes. Review landing-page speed and errors, but avoid claiming the page alone caused changes in local ranking.",
    nextStep: "Keep the profile and landing page updated together so prices, services, hours, coverage, and contact expectations never contradict one another.",
    resourceKeys: ["localRanking", "businessProfile", "pageSpeed"],
  },
  {
    slug: "google-review-request-workflow-canada",
    title: "A Trustworthy Google Review Request Workflow for Canadian Businesses",
    category: "Reviews",
    pillar: "Local SEO",
    tags: ["Google reviews", "Customer trust", "Canada"],
    readingTime: "7 min read",
    excerpt: "Ask every eligible customer consistently, avoid incentives and review gating, protect privacy, and respond with useful context rather than canned marketing copy.",
    seoTitle: "Google Review Request Workflow for Canadian Businesses",
    metaDescription: "Create a trustworthy Google review request process without incentives or review gating, with consistent timing, privacy care, response rules, and measurement.",
    openingHeading: "A review process should invite honest experience",
    challenge: "Reviews are most useful when they reflect genuine customer experiences. Offering rewards, filtering out unhappy customers, or scripting praise damages trust and can violate platform rules. A sustainable workflow asks consistently and makes leaving honest feedback easy.",
    priorities: ["Ask customers after a real service or purchase milestone.", "Use the same neutral invitation regardless of expected sentiment.", "Never offer discounts, gifts, or contests in exchange for a review.", "Avoid exposing customer details when replying publicly."],
    steps: [{ title: "Choose the moment", body: "Define a consistent trigger such as confirmed delivery, completed appointment, or resolved support request." }, { title: "Create one short request", body: "Provide the official review link and invite an honest description without suggested wording." }, { title: "Set response guidance", body: "Reply professionally, protect privacy, and move account-specific issues to a private channel." }],
    measurement: "Review invitation delivery, review volume, response coverage, repeated service themes, and operational improvements. Do not use review count as a substitute for lead quality or customer satisfaction research.",
    nextStep: "Add a maintained review summary to relevant website pages only when attribution, accuracy, dates, and source links remain clear.",
    resourceKeys: ["reviews", "businessProfile", "privacyCanada"],
  },
  {
    slug: "multi-location-local-seo-website-architecture",
    title: "Multi-Location Local SEO: Website Architecture That Scales Clearly",
    category: "Multi-location SEO",
    pillar: "Local SEO",
    tags: ["Multi-location business", "Local SEO", "Website architecture"],
    readingTime: "8 min read",
    excerpt: "Give each real location a maintained page with accurate details, local proof, services, and profile connections while keeping shared content governed centrally.",
    seoTitle: "Multi-Location Local SEO Website Architecture Guide",
    metaDescription: "Plan multi-location SEO pages with unique location facts, services, proof, profiles, internal links, structured data, and accurate maintenance.",
    openingHeading: "Each real location needs a useful source of truth",
    challenge: "A growing business often copies one template for every location and then loses control of hours, phone numbers, services, staff, and updates. The architecture should separate shared brand content from genuinely local information while making ownership clear.",
    priorities: ["Create one canonical page for each eligible, customer-facing location.", "Publish accurate address or service-area details, hours, contact paths, services, and local proof.", "Connect each page to the correct Business Profile and structured data entity.", "Define who updates shared fields and who approves local changes."],
    steps: [{ title: "Model the content", body: "Separate global services, location-specific facts, local proof, and operational updates." }, { title: "Build the hierarchy", body: "Use an accessible location finder and descriptive internal links from relevant services." }, { title: "Add governance", body: "Assign owners, update schedules, validation rules, and closure or relocation procedures." }],
    measurement: "Track calls, directions, bookings, forms, and search visibility by location and service. Audit wrong-number calls, stale hours, duplicate profiles, and cross-location form routing.",
    nextStep: "Design the location template around customer decisions, then allow enough structured flexibility for each location to remain accurate and distinct.",
    resourceKeys: ["businessProfile", "localBusinessSchema", "searchConsole"],
  },
  {
    slug: "local-citation-nap-cleanup-checklist",
    title: "Local Citation and NAP Cleanup Checklist for Small Businesses",
    category: "Local Accuracy",
    pillar: "Local SEO",
    tags: ["Local citations", "NAP consistency", "Business listings"],
    readingTime: "3 min read",
    excerpt: "Prioritize accurate business facts on profiles and trusted directories, remove duplicates, document ownership, and stop chasing low-value listing volume.",
    seoTitle: "Local Citation and NAP Cleanup Checklist",
    metaDescription: "Clean up business name, address, phone, hours, URLs, duplicate listings, ownership, and tracking across Google Business Profile and trusted directories.",
    openingHeading: "Accuracy matters more than a directory count",
    challenge: "Old phone numbers, moved locations, duplicate listings, tracking URLs, and former brand names can confuse customers and staff. A cleanup should focus on sources people and platforms actually rely on instead of submitting the business to every directory available.",
    priorities: ["Define the current approved business name, location or service area, phone, URL, and hours.", "Start with Google Business Profile, the website, major maps, and relevant industry sources.", "Claim or document ownership before requesting changes.", "Resolve duplicates carefully so reviews and customer paths are not lost."],
    steps: [{ title: "Create the source record", body: "Document approved public business details, owners, login custody, and effective dates." }, { title: "Audit trusted sources", body: "Search current and former names, phone numbers, addresses, and URLs." }, { title: "Correct and monitor", body: "Update high-impact sources, record status, and schedule quarterly checks." }],
    measurement: "Track corrected listings, duplicate resolution, wrong-number calls, direction errors, and profile actions. Avoid presenting citation quantity as a guaranteed ranking lever.",
    nextStep: "Place the same approved facts in the website footer, contact page, location pages, and structured data wherever they are genuinely relevant.",
    resourceKeys: ["businessProfile", "localRanking", "localBusinessSchema"],
    updatedAt: "2026-12-15",
    extraResources: [],
    extraSections: [
      {
        heading: "Your website is the source record: visible facts, structured data and profiles must match",
        blocks: [
          "Directories, maps and AI tools pick up business details from many places. Your website is the one source you fully control, so make it the reference. Before cleaning up listings, write down the record everything else should match, in one document that one person owns:",
          ul([
            "**Name:** the public name exactly as customers see it on your signage and invoices, plus any former names to search for.",
            "**Location or service area:** the address customers visit, or, for a business that travels, the list of areas served, in the same words everywhere.",
            "**Contact routes:** the main phone number, email and website address, with tracking numbers recorded separately so they are never mistaken for the main one.",
            "**Hours:** regular hours, how holidays are handled, and who updates them.",
            "**Descriptions:** one short and one long description of what the business does, reused rather than rewritten for each site.",
          ]),
          "Then audit the public surfaces in order of how many people see them: the website footer and contact page, the structured data in your pages, your Business Profile and social profiles, then directories. When something changes, update in that same order, website first, and note the date in a change log so stale copies are easy to find later.",
          h3("A worked example: how this site keeps one record"),
          "MSPixelPulse is an online-first agency, and its own site is set up so that facts cannot quietly diverge:",
          ul([
            "**One service-area line.** The area served is written once in the site's settings and the footer, About page and prerendered pages all read it from there. Changing it once changes it everywhere.",
            "**One organisation identity.** The structured data on every page refers to a single organisation ID, and the public llms-full.txt file names the same ID, so search engines see one business, not several.",
            "**No street address, enforced by a test.** The business publishes no street address because customers do not visit an office. A code comment records that decision, and an automated test fails if an address appears in the site's data or structured data.",
          ]),
          "One lesson from doing this: the structured data lists the cities served as a separate list from the visible service-area sentence. Both live in the code, so both go in the change log. A record is only as good as the list of places it is copied to.",
          table({
            caption: "Where each fact lives and who fixes it",
            columns: ["Surface", "Fact to check", "Where to fix", "Owner"],
            rows: [
              ["Website footer and contact page", "Name, phone, email, service area or address, hours", "Site settings or theme options", "Website owner"],
              ["Structured data", "Name, URL, phone, area served; no address unless customers visit", "Site code or SEO plugin", "Developer"],
              ["Google Business Profile", "Name, category, phone, website link, hours, service areas", "The profile dashboard", "Business owner"],
              ["Social profiles", "Name, website link, short description", "Each platform's settings", "Whoever manages social media"],
              ["Directories and associations", "Name, phone, website, area", "Each listing's claim or edit form", "Business owner, from the change log"],
            ],
          }),
          "For the markup itself, see the [local business schema markup guide](/blog/local-business-schema-markup-guide). Consistent facts also help AI-assisted search features describe you correctly, as explained in [AI search optimization for small businesses](/blog/ai-search-optimization-small-business-canada).",
        ],
      },
    ],
  },
  {
    slug: "local-keyword-research-customer-questions",
    title: "Local Keyword Research From Real Customer Questions",
    category: "Keyword Research",
    pillar: "Local SEO",
    tags: ["Keyword research", "Customer questions", "Local SEO"],
    readingTime: "6 min read",
    excerpt: "Start from the questions customers already ask, test the wording with autocomplete, give each intent one page, then use Search Console to find what is missing. A worked mapping with templates you can copy.",
    seoTitle: "Local Keyword Research: Customer Questions + Search Console",
    metaDescription: "A worked method for local keyword research: log real customer questions, test autocomplete, give each intent one page, and find gaps in Search Console.",
    resourceKeys: ["searchConsole", "helpfulContent"],
    updatedAt: "2026-12-15",
    extraResources: [sources.searchConsolePerformance, sources.gscRegexFilter, sources.gscDiscrepancies, sources.searchConsoleIndexing],
    relatedService: { to: "/services/website-seo" },
    sections: [
      {
        heading: "Start with a question log, not a keyword tool",
        blocks: [
          "Keyword tools estimate how many people search a phrase. They cannot tell you which phrases come from people who become good customers. Your phone calls, emails and contact forms can. Before opening any tool, keep a simple log for a month.",
          table({
            caption: "Question log template, with example rows for a fictional renovation company",
            columns: ["Source", "Exact phrase", "Stage", "Service", "Target page"],
            rows: [
              ["Phone call", "“Do you need a permit to finish a basement in Brampton?”", "Early research", "Basement finishing", "Basement finishing service page (add a permits section)"],
              ["Contact form", "“Rough cost for a 600 sq ft basement?”", "Comparing", "Basement finishing", "Pricing or cost guide"],
              ["Sales email", "“Can you work around a tenant upstairs?”", "Ready to book", "Basement finishing", "Service page FAQ"],
              ["Search Console query", "basement apartment requirements ontario", "Early research", "Legal basement units", "New guide, if no page answers it"],
              ["Google autocomplete", "basement finishing cost per square foot", "Comparing", "Basement finishing", "Pricing or cost guide"],
            ],
            note: "The business and phrases are invented to show the format. Log the words, not the person: no names, emails or phone numbers.",
          }),
          "Record the phrase exactly as the customer said it. “Finish a basement” and “basement renovation” may need the same page, but the customer's wording is what belongs in your headings and questions.",
        ],
      },
      {
        heading: "Test the wording with autocomplete",
        blocks: [
          "Google's autocomplete suggestions show which variants of a phrase people type. They are not search volumes, but they are free and they reveal modifiers you would not think of. A simple pattern works: **service + city + modifier**.",
          ul([
            "Seed: the service in the customer's words, such as “basement finishing”.",
            "City: only places you really serve, such as “basement finishing brampton”.",
            "Modifiers that reveal intent: “…cost”, “…checklist”, “…requirements”, “…permit”, “…vs”.",
          ]),
          "When we researched our own services in December 2026 with Canadian English settings, a compliance query, “aoda website compliance”, returned several variants, including checker, checklist and requirements. Some exact local phrases returned no suggestions at all. No suggestions does not mean no customers. It means you rely on your question log for that phrase rather than on a tool.",
        ],
      },
      {
        heading: "One intent, one page",
        blocks: [
          "Each group of questions with the same intent needs one page that owns it. On this site, every service page declares a single primary search intent in its data, and our release check fails if two service pages share one:",
          table({
            caption: "How three service pages on this site divide the work",
            columns: ["Page", "Primary intent it owns", "What it leaves to other pages"],
            rows: [
              ["[Website accessibility](/services/website-accessibility)", "AODA website compliance Ontario", "Design how-tos, which live in accessibility guides that link back to it"],
              ["[E-commerce development](/services/ecommerce-development)", "ecommerce website development Toronto", "Platform comparisons, which live in a separate platform guide"],
              ["[Website SEO](/services/website-seo)", "website SEO Toronto", "Methods like this one, which live on the blog"],
            ],
          }),
          "Location works the same way. Rather than a page for every city, the site has one hub for Brampton, where search demand was clearly highest. The reasoning is in [service-area pages without doorway content](/blog/service-area-pages-without-doorway-content).",
        ],
      },
      {
        heading: "Find the gaps in Search Console",
        blocks: [
          "Search Console shows the searches where your pages already appear. That makes it the best place to find gaps: questions Google already connects with your site that no page answers well.",
          steps([
            {
              title: "Filter a query group",
              body: "Open Performance > Search results, choose the last three months, and on the Queries tab add a Query filter set to Custom (regex). A pattern such as (cost|price|how much) gathers every price question. Google's filters use RE2 syntax, match anywhere in the query, and ignore capital letters by default.",
            },
            {
              title: "Switch to the Pages tab",
              body: "Keep the filter on. You now see which URLs Google shows for that group. If a blog post appears for a buying question, the service page may be missing an answer or a link.",
            },
            {
              title: "Read the landing page against the queries",
              body: "Does the page answer what the queries ask, in their words? If the queries ask about cost and the page has no price information, that is the gap.",
            },
            {
              title: "Read position with impressions",
              body: "Average position is the average of your topmost result. Plenty of impressions at a position around 8 to 20 means you are close, and a clearer title or section may help. A position past 50 with few impressions means the page is not really competing yet.",
            },
            {
              title: "Look for two pages sharing one group",
              body: "Filter to a single query and check the Pages tab. If two of your URLs take turns, they compete with each other. That is cannibalisation, and the usual fix is to merge them.",
            },
          ]),
          callout("Two caveats before you trust the totals", "To protect privacy, Search Console leaves rare (anonymized) queries out of the query table, although they still count in the chart totals until you apply a query filter. So filtered totals may not add up to the unfiltered ones, and a small business may see only part of its long-tail searches."),
          "Also check **Indexing > Pages**. “Discovered – currently not indexed” means Google found the URL but has not crawled it yet. “Crawled – currently not indexed” means it crawled the page and chose not to index it, which Google says is common and not necessarily a problem. Either way, a page in those states cannot fill a gap. Improving or merging it is often a better next step than adding another URL.",
        ],
      },
      {
        heading: "Improve, merge or create: choose the smallest fix",
        blocks: [
          table({
            caption: "What the evidence shows, and the smallest change that addresses it",
            columns: ["What you see", "Smallest fix", "Why"],
            rows: [
              ["The right page appears but few people click", "Rewrite the title and description in the searchers' words", "The page may already answer the question; the result does not say so"],
              ["The right page appears but skips one sub-question", "Add a section with a clear heading", "One page answering the whole intent beats two half-answers"],
              ["A guide appears for a buying search", "Add a descriptive link from the guide to the service page", "Helps people and search engines find the page that owns the intent"],
              ["Two of your pages share one query group", "Merge them into the stronger page and 301 the other", "Removes the competition and combines what each page did well"],
              ["A repeated question has no page and fits a service you sell", "Create one new page and link it from the service page", "A genuine gap that a section elsewhere would bury"],
              ["Queries for a city or service you do not offer", "Do nothing", "Impressions you cannot serve are not demand"],
            ],
          }),
        ],
      },
      {
        heading: "Our own decisions, December 2026",
        blocks: [
          "We applied this method to our own site. Three decisions came out of it:",
          ul([
            "**We strengthened a page instead of writing a new one.** Research on WordPress searches showed interest in Elementor support, so it became part of the [WordPress development](/services/wordpress-development) page, not a separate page or post.",
            "**We merged thin guides that overlapped.** Where two short guides answered the same question, the weaker one was folded into the stronger and redirected with a 301. The full list, and the pairs we deliberately kept, are in the [content cluster guide](/blog/content-clusters-local-service-website).",
            "**We kept one location hub,** for Brampton, rather than cloning it for each GTA city.",
          ]),
        ],
      },
      {
        heading: "A backlog sheet you can copy",
        blocks: [
          "Keep every idea in one sheet so decisions are based on evidence, not on whoever asked last.",
          table({
            caption: "Content backlog columns",
            columns: ["Column", "What goes in it", "Example"],
            rows: [
              ["Query group", "The intent in plain words, plus the regex you used", "Basement costs: (cost|price|how much)"],
              ["Evidence", "Where the demand showed up", "4 calls this month; Search Console impressions on the pricing page"],
              ["Target page", "The one URL that should own it", "/basement-finishing"],
              ["Smallest fix", "Title, section, link, merge or new page", "Add a cost-factors section"],
              ["Owner and review date", "Who does it and when to look again", "Owner, first Monday of next month"],
              ["Outcome", "What happened, including “no change”", "Impressions up; no new enquiries yet"],
            ],
            note: "Example values are invented. Review the sheet monthly; close rows that made no difference rather than repeating them.",
          }),
        ],
      },
      {
        heading: "Next steps",
        blocks: [
          "Start the question log this week, and run the Search Console filter for your most valuable service. For the monthly reporting routine, see [how to measure website and ad performance](/blog/measure-website-and-ad-performance). For a broader check of profile, pages and tracking, use the [local SEO audit for GTA small businesses](/blog/local-seo-audit-gta-small-business).",
          "If you would like help mapping queries to pages, that is part of our [website SEO](/services/website-seo) work. If the site itself needs replacing, you can [request a free website demo](/free-website-demo?ref=blog:local-keyword-research-customer-questions).",
        ],
      },
    ],
  },
];

const conversionPosts = [
  {
    slug: "small-business-homepage-first-screen-checklist",
    title: "Small Business Homepage First-Screen Checklist",
    category: "Homepage UX",
    pillar: "Design & UX",
    tags: ["Homepage design", "Small business", "Conversion"],
    readingTime: "7 min read",
    excerpt: "Use the first mobile and desktop screen to clarify the service, audience, value, location context, and primary next step without overwhelming visitors.",
    seoTitle: "Small Business Homepage First-Screen Checklist",
    metaDescription: "Improve the first screen of a small-business homepage with a clear service, audience, value, location context, trust cue, mobile layout, and primary action.",
    openingHeading: "The first screen should answer the first decision",
    challenge: "A homepage does not need to explain the entire business above the fold. It needs to help the right visitor recognize the offer, understand whether it fits, and identify the next useful action. Large slogans without service detail create visual impact but weak orientation.",
    priorities: ["State the main service and customer outcome in concrete language.", "Clarify audience or service area only where it affects fit.", "Use one primary action and one sensible alternative.", "Keep the mobile heading readable and prevent buttons, badges, or sticky controls from competing."],
    steps: [{ title: "Write the decision", body: "Describe what a qualified visitor should understand and do within the first few seconds." }, { title: "Prototype both widths", body: "Design desktop and small mobile screens before adding decorative detail." }, { title: "Test comprehension", body: "Ask representative readers what the business offers, who it serves, and what they would click." }],
    measurement: "Review primary-action use, service-page continuation, form starts, calls, bounce patterns, and qualitative comprehension. Do not assume a shorter hero is better unless the intended journey becomes clearer.",
    nextStep: "Connect the hero to proof, process, services, and contact details in the same order a customer needs them.",
    resourceKeys: ["helpfulContent", "pageSpeed", "wcag"],
  },
  {
    slug: "website-redesign-vs-content-refresh",
    title: "Website Redesign vs Content Refresh: How to Choose the Right Scope",
    category: "Redesign Planning",
    pillar: "Design & UX",
    tags: ["Website redesign", "Content refresh", "Planning"],
    readingTime: "8 min read",
    excerpt: "Choose a full redesign when structure, platform, brand, accessibility, or performance needs it; choose a refresh when the foundation can support focused improvements.",
    seoTitle: "Website Redesign vs Content Refresh | Scope Guide",
    metaDescription: "Compare a website redesign with a content refresh across goals, structure, brand, platform, accessibility, performance, SEO risk, budget, and maintenance.",
    openingHeading: "Fix the smallest scope that solves the real problem",
    challenge: "A full redesign can introduce unnecessary cost and migration risk when content and conversion paths are the main issue. A surface refresh can also waste time when the information architecture, platform, accessibility, or performance foundation no longer supports the business.",
    priorities: ["Define the business outcome and customer friction before discussing visuals.", "Audit content, navigation, technology, accessibility, speed, forms, and search visibility.", "Identify which constraints can be fixed within the current system.", "Protect useful URLs, analytics, and customer paths whenever structure changes."],
    steps: [{ title: "Score the foundation", body: "Review platform health, maintainability, content model, design system, integrations, and technical debt." }, { title: "Compare options", body: "Estimate refresh, phased rebuild, and full redesign against outcome, risk, cost, and ownership." }, { title: "Prototype the highest-risk journey", body: "Test the proposed information structure and mobile path before approving broad production work." }],
    measurement: "Compare task completion, qualified inquiries, content maintenance effort, performance, accessibility, and search health before and after the change. Do not judge success by visual novelty alone.",
    nextStep: "Document what stays, what changes, migration requirements, launch checks, and the first post-launch improvement cycle.",
    resourceKeys: ["seoStarter", "pageSpeed", "wcag"],
  },
  {
    slug: "contact-form-conversion-lead-quality",
    title: "Contact Form Conversion Without Sacrificing Lead Quality",
    category: "Form UX",
    pillar: "Design & UX",
    tags: ["Contact forms", "Lead quality", "Conversion"],
    readingTime: "8 min read",
    excerpt: "Ask only what the first response needs, keep optional detail progressive, validate clearly, protect privacy, and preserve useful source context.",
    seoTitle: "Contact Form Conversion and Lead Quality Guide",
    metaDescription: "Improve contact form completion and lead quality with progressive fields, clear labels, validation, privacy, mobile UX, and reliable delivery.",
    openingHeading: "The shortest form is not always the clearest form",
    challenge: "A name-and-email form may create many incomplete inquiries, while a long qualification form can feel like unpaid work. The right form collects the minimum information needed for a useful first response and makes additional context optional or progressive.",
    priorities: ["Label every field visibly and explain why sensitive details are needed.", "Require only the information necessary to route and answer the request.", "Use specific validation messages near the field and preserve entered data after errors.", "Confirm delivery, response expectations, and alternative contact methods."],
    steps: [{ title: "Map the first response", body: "Ask sales or service staff what information changes routing, urgency, fit, or preparation." }, { title: "Design progressive detail", body: "Lead with essentials and make budget, files, dates, or technical context optional when possible." }, { title: "Test the full handoff", body: "Verify mobile input, keyboard use, errors, spam controls, email or CRM delivery, and confirmation." }],
    measurement: "Track form starts, completion, field errors, spam, response time, qualified rate, and missing-information follow-ups. Review privacy and consent separately from conversion performance.",
    nextStep: "Use the confirmation screen to explain what happens next and link to relevant work or preparation guidance without creating false urgency.",
    resourceKeys: ["waiForms", "privacyCanada", "wcag"],
  },
  {
    slug: "small-business-pricing-page-trust",
    title: "How to Build a Small Business Pricing Page That Earns Trust",
    category: "Pricing UX",
    pillar: "Design & UX",
    tags: ["Pricing page", "Website trust", "Lead generation"],
    readingTime: "7 min read",
    excerpt: "What we learned publishing our own prices and building a plan builder: from-prices, exclusions, estimator UX, Canada's all-in price rule and a pre-publish checklist.",
    seoTitle: "Pricing Pages and Quote Estimators That Earn Trust | MSPixelPulse",
    metaDescription: "How to publish website prices without over-promising: from-prices, exclusions, an honest quote estimator and Canada's all-in price rule.",
    resourceKeys: ["waiForms", "wcag", "privacyCanada"],
    updatedAt: "2026-12-15",
    extraResources: [sources.competitionMisleading, sources.competitionDosDonts],
    sections: [
      {
        heading: "Showing a number is the easy part",
        blocks: [
          "A pricing page has two jobs that pull against each other. It has to give a visitor enough to plan with, and it must not promise a price the business cannot honour. A fixed price misleads when scope varies; 'contact us for a quote' gives people nothing to plan with.",
          "This is how MSPixelPulse handled that tension on its own [pricing page](/pricing), and what we would suggest to any service business that wants to publish prices.",
        ],
      },
      {
        heading: "Anatomy of our pricing page",
        blocks: [
          "The page opens with one sentence that sets the terms: choose a starting package or build your own plan, and every final scope is reviewed and confirmed in writing before work begins.",
          table({
            caption: "What the MSPixelPulse pricing page publishes",
            columns: ["Item", "Published as", "Why it is worded that way"],
            rows: [
              ["One-Page Website", "From $1,000 CAD, up to six sections", "A real minimum for a defined scope"],
              ["Starter Business Website", "From $2,000 CAD, up to five core pages", "Page count is the main thing that moves the price"],
              ["Growth Website", "From $3,000 CAD, up to ten core pages", "Same logic, with room for more services or locations"],
              ["E-commerce Website", "From $4,000 CAD", "Product volume, paid apps, payment fees and shipping tools are scoped separately, and the plan says so"],
              ["Website Redesign", "From $400 CAD", "A starting point for focused work; an FAQ explains smaller and larger cases"],
              ["Maintenance and small updates", "$25 CAD per hour", "Actual approved time only; larger development is quoted separately"],
            ],
            note: "As published on the MSPixelPulse pricing page in December 2026. Prices are in CAD and exclude applicable tax.",
          }),
          "Two FAQ answers carry much of the trust. 'Are these final website prices?' says they are starting points or planning estimates, and that the written quote confirms deliverables, timeline, revisions, exclusions and the final price before work begins. 'Can a small redesign cost less than $400 CAD?' says yes: a smaller approved update may be billed at the hourly rate, while a larger redesign is quoted separately. Answering the doubt directly beats hoping nobody asks.",
        ],
      },
      {
        heading: "Estimator UX: ranges, assumptions and a human review",
        blocks: [
          "Below the packages sits a plan builder: four steps (service, page size, add-ons, estimate) that turn a visitor's choices into a planning figure. Building it made one thing clear: an estimator's job is to show what moves the price, not to produce a contract number.",
          table({
            caption: "How the plan builder treats each choice",
            columns: ["Choice", "What the builder does", "Design reason"],
            rows: [
              ["Page size", "Adds nothing for one page, +$1,000 for 2–5 pages, +$2,000 for 6–10 and +$3,500 for 11 or more. 'Not sure yet' adds nothing and starts from the service minimum", "Visitors can answer without knowing their final sitemap"],
              ["Add-ons", "Each shows its own price, from $150 for analytics setup to $450 for copywriting support or a booking integration", "No hidden lines: the total is the sum of what is on screen"],
              ["Hourly maintenance", "Add-ons are switched off, and a note explains that new features and integrations are quoted separately", "An hourly service has no project total to add to"],
              ["Custom development", "Shows 'From $4,000 CAD + custom scoping', and add-ons read 'Scoped in written quote'", "A precise total before discovery would not be responsible"],
              ["The result", "Labelled 'Estimated' for a new website and 'From' for services with a starting price, above the line 'This is a planning estimate, not a final quote or contract'", "The wording matches how certain the number is"],
            ],
          }),
          callout("Two worked estimates", "A new website with 2–5 pages and a booking integration shows 'Estimated $2,450 CAD': $1,000 base, +$1,000 for page size and +$450 for booking. An e-commerce store with 'Not sure yet' and analytics setup shows 'From $4,150 CAD'. Both are planning figures; the written quote confirms the price."),
          "The handoff matters as much as the arithmetic:",
          ul([
            "**No personal details until the visitor wants follow-up.** The builder asks for no name or email. Contact details are requested on the contact form, only after the visitor chooses to request a quote.",
            "**Answers stay editable.** A Back button returns to any earlier step, and the draft is kept in the browser for the session, so refreshing the page does not lose it.",
            "**Keyboard use and progress.** The steps appear as a numbered progress list that marks the current step, and focus moves to the new step's content when it changes.",
            "**Optional notes, with a visible limit.** The notes box accepts up to 500 characters and shows the count as you type.",
            "**A reliable handoff.** Choices and notes are attached to the contact form, so nothing is typed twice. The request reaches the team labelled as a quote request, and the browser draft is cleared only after the server confirms it arrived.",
            "**A person reviews every scope** before anything is agreed, and the written quote is the only binding number.",
          ]),
          "An estimator is an interactive tool rather than a page of copy. If you want one for your own business, our [React development](/services/react-development) and [UI/UX design](/services/ui-ux-design) services cover that kind of work.",
        ],
      },
      {
        heading: "Fixed price, from-price, range or quote only?",
        blocks: [
          table({
            caption: "Choosing a pricing format honestly",
            columns: ["Format", "Honest when", "Misleading when"],
            rows: [
              ["Fixed price", "The deliverable is the same every time and you would sell it to anyone at that price", "Extras that most buyers need sit outside the price"],
              ["From-price", "A real customer can buy the stated minimum scope at that price", "Almost nobody qualifies for the minimum, or the minimum leaves out something essential"],
              ["Range", "It comes from work you have actually priced, and the main drivers are named", "It is so wide it says nothing, or the top is regularly exceeded"],
              ["Quote only", "Scope genuinely varies, and you explain what drives the price and how a quote is prepared", "It hides prices you could publish, or the quote process asks for too much up front"],
            ],
          }),
          "MSPixelPulse uses from-prices for packaged websites, an hourly rate for maintenance, and a quote after a scope call for work such as accessibility audits and SEO, where the size of the site decides the price.",
        ],
      },
      {
        heading: "Say what is not included",
        blocks: [
          "Exclusions are where pricing disputes start. Ours sit next to the prices:",
          ul([
            "Website packages: hosting, domains and paid tools are separate unless written into the quote, and all prices are in CAD excluding applicable tax.",
            "Online stores: payment-provider fees, platform plans, premium apps and product photography are not included unless written into the quote.",
            "Maintenance: hosting, domains, paid plugins, subscriptions and other third-party costs are separate.",
          ]),
          "Then say who pays the third party. Our small-business FAQ answers 'Are there monthly fees?' by explaining that the plans are project prices and that clients pay their own hosting and domain providers. A customer can budget for that. Nobody can budget for a surprise.",
        ],
      },
      {
        heading: "Canada's all-in price rule applies to services too",
        blocks: [
          "Canada's Competition Bureau treats a price as misleading when it cannot be paid because buyers must also pay additional fixed charges or fees. The exception is charges imposed by government, such as sales tax. For a service business, that means a 'from' price must be one a customer can actually pay for the stated scope, and any compulsory charge every client pays, such as an admin or set-up fee, belongs inside it.",
          "The Bureau looks at the general impression of an advertisement as well as its literal words, and its dos and don'ts say not to sell above the advertised price. A footnote does not rescue a headline price nobody can get. Online stores meet the same rule at checkout; see the [checkout trust checklist](/blog/checkout-trust-canadian-online-store).",
          callout("Not legal advice", "This is a plain-language reading of two Competition Bureau pages, checked 15 December 2026. If you are unsure how it applies to your prices, ask a lawyer.", "caution"),
        ],
      },
      {
        heading: "Pre-publish checklist for your own pricing page",
        blocks: [
          checklist([
            "Every price names its currency and says whether tax is included.",
            "Every 'from' price matches a scope a real customer could buy today.",
            "Each package lists what is included and the main things that are not.",
            "Third-party costs say who pays the provider: you or the client.",
            "An FAQ answers 'Is this the final price?' in one honest sentence.",
            "Any estimator labels its result as an estimate and shows the arithmetic.",
            "Visitors can see an estimate without giving contact details.",
            "The page explains how a final price is agreed: a call, a written quote, or both.",
            "Prices on the page, in ads, on your Google Business Profile and in proposals match.",
            "Someone owns the page, with a date to review it when costs change.",
          ], "Before your prices go live"),
          "A pricing page sits inside a wider plan. If you are still shaping the website itself, start with [how to plan a small-business website](/blog/small-business-website-2026-planning-guide). For what websites cost across the market, see [what a small-business website costs in Canada](/blog/small-business-website-cost-canada).",
        ],
      },
    ],
  },
  {
    slug: "lead-magnet-vs-free-consultation-website",
    title: "Lead Magnet vs Free Consultation: Which Website Offer Fits?",
    category: "Lead Strategy",
    pillar: "Design & UX",
    tags: ["Lead magnet", "Free consultation", "Website conversion"],
    readingTime: "5 min read",
    excerpt: "Match the website offer to the visitor's stage: what each offer collects, what it costs to deliver, and how MSPixelPulse runs its own audit, demo and quote offers.",
    seoTitle: "Lead Magnet vs Free Consultation, Audit or Demo: Which Fits?",
    metaDescription: "Free consultation, lead magnet, free audit or free demo? Match your website offer to the visitor's stage, what you collect and who delivers it.",
    resourceKeys: ["privacyCanada", "caslConsent", "waiForms"],
    updatedAt: "2026-12-15",
    extraResources: [sources.opcPipedaBrief],
    sections: [
      {
        heading: "Every free offer is a promise",
        blocks: [
          "A free offer on a website is a small exchange: the visitor gives some information and some attention, and you promise something in return. It works when the promise matches where the visitor is in their decision, and when you can keep it every time.",
          "A downloadable checklist suits someone still researching. A consultation suits someone with a defined problem. A demo or sample suits someone who cannot judge the service without seeing it. Picking the wrong one either scares people off or fills your inbox with requests you cannot serve.",
        ],
      },
      {
        heading: "Match the offer to the visitor's stage",
        blocks: [
          table({
            caption: "Which free offer fits",
            columns: ["Visitor stage", "Offer", "Information to collect", "Delivery effort", "Who fulfils it"],
            rows: [
              ["Researching the problem", "Guide, checklist or template, open or email-gated", "Nothing, or an email address with consent if gated", "High to create, then little per download", "Automated; someone keeps it current"],
              ["Unsure how their current situation measures up", "Free audit or self-check tool", "The thing being checked, such as a website address; contact details only if they want follow-up", "Build effort up front; small per use", "The tool, plus a person only on request"],
              ["Comparing approaches or providers", "Free sample, demo or concept", "Enough to personalise it: the business, its goals, contact details", "Real work for every request", "A skilled person, every time"],
              ["Has a defined problem and wants advice", "Free consultation", "Name, contact details, a short description of the problem", "Senior time for every request", "Someone who can actually advise"],
              ["Ready to buy", "Quote request", "Scope details and contact information", "Scoping and a written quote", "Whoever prices the work"],
            ],
          }),
          "Two lessons sit in the table. Offers in the middle rows cost real time per request, so publish them only if you can deliver them consistently. And the earlier the visitor's stage, the less you should ask of them.",
        ],
      },
      {
        heading: "How MSPixelPulse runs its three offers",
        blocks: [
          "We use three offers, each for a different stage.",
          ul([
            "**Free website audit, for 'how is my current site doing?'** Enter an address and get a plain-language report on one page, usually in under 30 seconds. No account or email is needed to see the results. The page also says what the audit cannot do: it reads one page once, before JavaScript runs, and it is not a crawl, a full accessibility review, a security test or a ranking prediction. Asking for a consultation is optional and comes after the results. [Run the free website audit](/free-website-audit).",
            "**Free website demo, for 'what could my site look like?'** A personalized home-page concept with a visual direction, suggested sections, and desktop and mobile views through a private preview link. A person reads every request and asks if something important is missing. We promise no fixed turnaround: timing depends on the request and our current workload. The full process is in [how our free demo works](/blog/free-website-demo-before-you-pay).",
            "**Contact or quote request, for 'I am ready to talk'.** Service pages link to the contact form with that service already selected, and the plan builder on the [pricing page](/pricing) attaches the visitor's estimate, so nothing is typed twice.",
          ]),
          "The audit gives value before asking for anything. The demo asks for details because a person has to do real work. The contact form asks for the most, because the visitor has already decided to talk.",
        ],
      },
      {
        heading: "Write the not-included list",
        blocks: [
          "The part of an offer that protects both sides is the list of what it is not. Our [free website demo](/free-website-demo?ref=blog:lead-magnet-vs-free-consultation-website) page publishes five exclusions next to five inclusions:",
          ul([
            "A complete, launch-ready multi-page website",
            "Final copywriting, photography or brand design",
            "Hosting, a domain name or email setup",
            "Online stores, booking systems, portals or other integrations",
            "Unlimited revisions or ongoing free design work",
          ]),
          "Write the same list for your own offer before you launch it. For a free consultation: how long it lasts, whether a written plan is included, and that it does not include doing the work. For a free sample: how many, in what format, and whether revisions are included. If a visitor would be disappointed by something that is not on the list, add it.",
        ],
      },
      {
        heading: "Email-gated lead magnets and Canadian law",
        blocks: [
          "Gating a download behind an email address is one thing. Sending that person marketing afterwards is another. Canada's anti-spam law (CASL) requires consent before commercial electronic messages, and every message must identify the sender, give contact details and include an unsubscribe that is actioned within 10 business days.",
          checklist([
            "Deliver the download whether or not the visitor opts in to marketing.",
            "Make the marketing opt-in a separate choice that says who will email them and about what.",
            "Ask for an email address only; a name or company is rarely needed to send a file.",
            "Keep a record of when and how consent was given.",
            "Delete addresses you no longer have a reason to keep.",
          ], "For a gated download"),
          "Asking only for what you need also follows the 'limiting collection' principle of PIPEDA, Canada's federal private-sector privacy law. This is general information, not legal advice.",
        ],
      },
      {
        heading: "Measure offers by what happens next",
        blocks: [
          "Downloads and form submissions are easy to count and easy to misread. Judge each offer by where requests came from and what they led to.",
          ul([
            "**Tag the entry point.** Links from our articles to the demo carry a reference made of 'blog:' and the article's slug, and the demo form records that reference with the request, so we can see which guides lead to demo requests.",
            "**Count a lead only when it arrived.** Our forms record a lead in analytics only after the server confirms the request was received; how that is wired is covered in [website form to CRM lead routing](/blog/website-form-crm-lead-routing).",
            "**Follow it through.** For each offer, note how many requests became a conversation, a quote and a project. That tells you whether the offer is worth keeping.",
          ]),
          "We do not publish conversion rates for our offers, and we would be wary of any guide that promises a particular rate for yours.",
        ],
      },
      {
        heading: "Choosing your offer",
        blocks: [
          "Three questions settle most choices. What does a visitor at this stage need in order to decide their next step? What is the least information you need to give it to them? And who will deliver it in a busy week? If the honest answer to the last question is 'nobody', choose an offer that needs no one, such as an open guide or a self-check tool, and keep consultations for the visitors who ask for one.",
          "If you are planning a new website, decide the offer while writing the brief: [how to plan a small-business website](/blog/small-business-website-2026-planning-guide). For the form behind whichever offer you choose, see [contact forms that bring better enquiries](/blog/contact-form-conversion-lead-quality).",
        ],
      },
    ],
  },
  {
    slug: "faq-section-conversion-accessibility",
    title: "FAQ Sections That Improve Conversion and Accessibility",
    category: "FAQ UX",
    pillar: "Design & UX",
    tags: ["FAQ design", "Conversion", "Accessibility"],
    readingTime: "7 min read",
    excerpt: "Answer real decision questions in visible HTML, use accessible accordions only when helpful, and connect each answer to the right service or next step.",
    seoTitle: "FAQ Section Conversion and Accessibility Guide",
    metaDescription: "Build useful FAQ sections with clear answers, semantic headings, accessible accordions, internal links, maintenance, and honest schema use.",
    openingHeading: "An FAQ should reduce uncertainty, not fill space",
    challenge: "Generic questions written for keywords do little for customers. A useful FAQ addresses eligibility, process, price context, timing, responsibilities, risks, and next steps using answers that the business can keep accurate.",
    priorities: ["Collect questions that repeatedly affect customer decisions.", "Answer directly before adding exceptions or supporting detail.", "Use native headings and buttons for accordions with visible focus and expanded state.", "Keep important answers available in crawlable text and update them when operations change."],
    steps: [{ title: "Gather questions", body: "Use calls, forms, support, sales, and project retrospectives rather than inventing a list." }, { title: "Place by context", body: "Add answers to the service or process page where the question naturally occurs." }, { title: "Test interaction", body: "Verify keyboard, screen reader, zoom, touch target, print, and no-JavaScript fallbacks where relevant." }],
    measurement: "Review FAQ interactions, reduced repeated questions, page continuation, form quality, accessibility issues, and content freshness. Do not mark up answers that are not visible to visitors.",
    nextStep: "Link answers to deeper service, pricing, project, or contact pages when the customer needs more than a short explanation.",
    resourceKeys: ["wcag", "helpfulContent", "seoStarter"],
  },
  {
    slug: "website-navigation-small-business-ux",
    title: "Small Business Website Navigation: A Simpler Path to Services and Contact",
    category: "Navigation UX",
    pillar: "Design & UX",
    tags: ["Website navigation", "Mobile menu", "Small business"],
    readingTime: "6 min read",
    excerpt: "Three real menus compared, a label rewrite table, when to use a dropdown, a services hub or the footer, grouping services by customer need, and a five-task first-click test.",
    seoTitle: "Small Business Website Navigation: A Worked Menu Plan",
    metaDescription: "Plan small business website navigation: how many menu items, clearer labels, dropdown or services page, grouping by customer need and a first-click test.",
    resourceKeys: ["wcag", "helpfulContent"],
    updatedAt: "2026-12-15",
    extraResources: [sources.wcagConsistentNavigation, sources.wcagMultipleWays, sources.wcagConsistentHelp, sources.wcagTargetSize],
    sections: [
      {
        heading: "Three real menus, three different jobs",
        blocks: [
          "There is no single correct menu. The right one depends on how many things you sell, who is looking, and what you most want them to do. These three are from sites we can describe accurately, each labelled for what it is.",
          table({
            caption: "Three menus compared",
            columns: ["Site", "Top level", "Where everything else goes", "Why it suits that site"],
            rows: [
              ["MSPixelPulse (this website)", "Seven links: Home, Projects, About, Services, Pricing, Blog and Contact, plus a Free demo button and Login", "The footer has an Explore column that adds FAQ and the free demo, a Services column with 13 service links, a contact column and legal links", "One Services link opens a hub page that groups all 20 services, so the header never has to list them"],
              ["CanSTEM Education Private School (founder's in-house work, not a client)", "Six areas: About, High School Credits, Full-Time School, Student Support, Tutoring and Contact, each with a submenu, plus an Enroll Now button", "The footer repeats an index of main and secondary pages", "A school has several audiences and a large catalogue, so submenus group pages by what each visitor is trying to do"],
              ["LUMINA Dental Studio (agency demo)", "A desktop menu, with the current page marked", "Below 1,100 pixels the menu becomes a button; on phones the appointment button shortens to “Book a visit”", "The booking action stays visible at every width, even when the menu is folded away"],
            ],
          }),
          "A fourth example, from client work: the [Nexus Education Private School](/projects/nexus-education-private-school) header carries Home, About Us, Courses, Admissions, Resources and Contact, plus a course cart and an Enroll Now button. Courses and Admissions are the two tasks families come for, and they are named in the families' words.",
        ],
      },
      {
        heading: "Rewrite vague labels",
        blocks: [
          "A menu label is a promise about what is behind it. Clever or generic words make visitors guess, and guessing on a phone is slow.",
          table({
            caption: "Vague labels and clearer replacements",
            columns: ["Vague label", "Clearer label", "Why"],
            rows: [
              ["Solutions", "Services, or the service itself, such as Kitchen renovations", "People look for what you do, not a category word"],
              ["What We Do", "Services", "The common word is the fastest to scan"],
              ["Our Work", "Projects, or Recent jobs", "Says what kind of evidence is behind it"],
              ["Get Started", "Book a visit, or Request a quote", "Says what happens when you tap it"],
              ["Resources", "Blog, Guides, or the topic, such as Planning guides", "“Resources” can mean anything from PDFs to a login"],
              ["Who We Are", "About", "Visitors know where About pages live"],
              ["Connect", "Contact", "Nobody searches a menu for “Connect”"],
              ["Investment", "Pricing", "Euphemisms for price make people suspect the price is high"],
            ],
          }),
          "Use the same name everywhere. If the menu says Kitchen renovations, the page heading, the contact form option and the confirmation email should say Kitchen renovations too.",
        ],
      },
      {
        heading: "How many top-level items, and where the rest belong",
        blocks: [
          "There is no magic number, but most small business sites fit in five to seven top-level links including Contact. Every extra item makes the others slower to scan, and on a phone they all stack into one long list. Our own header has seven, and everything else is reached through a hub page or the footer.",
          table({
            caption: "Dropdown, hub page, footer or button?",
            columns: ["Option", "Use it when", "Watch out for"],
            rows: [
              ["Dropdown", "A few closely related pages that people need often, such as a clinic's main treatments", "It must open with a click, tap or Enter, not hover alone, and the parent label must still lead somewhere useful"],
              ["Services hub page", "You offer more than a handful of services, or they need a sentence each to tell apart", "The hub has to group and describe, not just list; link back to it from each service page"],
              ["Footer links", "Secondary pages: FAQ, policies, careers, a full service index", "The footer supports the menu; it does not replace a clear path to the main pages"],
              ["Header button", "One main action, such as Free demo, Book or Request a quote", "Keep it to one; three competing buttons cancel each other out"],
            ],
          }),
          "WCAG 2.2 supports this structure. Consistent Navigation (3.2.3, Level AA) asks that repeated menus keep the same order on every page. Multiple Ways (2.4.5, Level AA) asks for more than one route to a page, which a menu plus a hub page plus a footer index provides. Consistent Help (3.2.6, Level A, new in 2.2) asks that contact options stay in the same place across pages.",
        ],
      },
      {
        heading: "Group services by what the customer needs",
        blocks: [
          "Customers do not think in your internal departments. Our [services page](/services) groups 20 services into five groups, and each service page carries one group field so the hub, filters and related links all agree:",
          ul([
            "**Websites:** new, redesigned and content-managed websites.",
            "**Digital marketing:** Google Ads, social media, video and website-and-marketing packages.",
            "**Education technology:** school websites, Moodle learning platforms and enrolment journeys.",
            "**Custom systems:** client portals, web applications and automation.",
            "**Care, accessibility & performance:** maintenance, accessibility, search foundations and interface reviews.",
          ]),
          "A school administrator does not need to know whether the work is called React development or Moodle LMS development; they look for Education technology. The same thinking works for any local business. A renovation contractor might group by room (kitchens, bathrooms, basements) rather than by trade. A clinic might group by concern (pain, injury, prevention) rather than by practitioner. Pick the grouping your customers use when they phone you.",
        ],
      },
      {
        heading: "A five-task first-click test",
        blocks: [
          "A wrong first click usually points to a label or grouping problem, and you can find those without software: show five people who resemble your customers a screenshot of your home page, or the live site on a phone, and ask where they would click first for each task.",
          steps([
            { title: "Area", body: "“Find out whether this business serves your neighbourhood.”" },
            { title: "Price", body: "“Find the price, or how pricing works, for [your main service].”" },
            { title: "Proof", body: "“Find an example of work like the job you need.”" },
            { title: "Action", body: "“Book a visit or request a quote for [your main service].”" },
            { title: "Help", body: "“Find out how to reach the business if something goes wrong after the job.”" },
          ]),
          "Write down each first click. If two or more of the five people click the same wrong item for a task, rename or move something; that is a pattern, not bad luck. Run at least half the sessions on a phone, where the menu is hidden behind a button and the first click is often the menu itself.",
        ],
      },
      {
        heading: "Mobile checks",
        blocks: [
          checklist([
            "The menu button has a text label or accessible name and reports whether the menu is open. The full mechanics, with code, are in the [keyboard-accessible mobile menu checklist](/blog/keyboard-accessible-mobile-menu-checklist).",
            "The main action is visible without opening the menu. Our own header keeps a Free demo link beside the menu button on smaller screens.",
            "The current page is marked in the open menu, not only on desktop.",
            "Targets meet at least the WCAG 2.2 Level AA minimum of 24 by 24 CSS pixels (2.5.8). 44 by 44 is the Level AAA size (2.5.5) and a good goal for the menu button and main rows; our menu button and the action buttons inside our mobile menu are 44 pixels tall.",
            "A long menu scrolls inside its panel at 320 CSS pixels wide, and the page behind does not scroll.",
            "The first screen still answers what you do and where, as covered in the [homepage first-screen checklist](/blog/small-business-homepage-first-screen-checklist).",
          ], "Before you sign off the menu on a phone"),
          "Navigation is part of every [website design](/services/website-design) and [website redesign](/services/website-redesign) project, and a [UX/UI review](/services/ui-ux-design) can test an existing menu without a rebuild. Schools with large catalogues should look at our [school website service](/services/school-websites). To see a proposed menu for your own business, ask for a [free website demo](/free-website-demo?ref=blog:website-navigation-small-business-ux).",
        ],
        links: [
          { label: "Website design", to: "/services/website-design" },
          { label: "UX/UI design", to: "/services/ui-ux-design" },
        ],
      },
    ],
  },
];

const aiSearchPosts = [
  {
    slug: "content-clusters-local-service-website",
    title: "Content Clusters for Local Service Websites: A Practical Model",
    category: "Content Architecture",
    pillar: "AI & Search",
    tags: ["Content clusters", "Service pages", "Local SEO"],
    readingTime: "6 min read",
    excerpt: "How to plan a content cluster around one service: the page that owns the buying intent, the guides that answer the questions before it, honest comparison pages, project evidence, and when to merge pages. A worked example from our own site.",
    seoTitle: "Content Clusters for Local Service Websites: Worked Example",
    metaDescription: "Plan a content cluster for a local service website: one service page, supporting guides, project proof and one action, with a worked example from our site.",
    resourceKeys: ["helpfulContent", "aiFeatures", "searchConsole"],
    updatedAt: "2026-12-15",
    extraResources: [],
    relatedService: { to: "/services/website-seo" },
    sections: [
      {
        heading: "What a cluster is for",
        blocks: [
          "A content cluster is a small set of pages built around one service a business actually sells. The service page answers “can you do this for me, and how?”. The guides answer the questions people ask before they are ready to ask that. Project pages show the work has been done before, and every page leads to the same next step.",
          "A cluster is not a pile of posts that share a keyword. If a guide would not help someone decide about the service, it does not belong in the cluster, however much it is searched.",
          "Keep it small. On this site, each service page lists between two and six supporting guides. A short list forces a choice about which guides really help the decision, and every guide on it has to be kept accurate, so each one is a maintenance commitment as well as a page.",
        ],
      },
      {
        heading: "Anatomy of a cluster, from our own site",
        blocks: [
          "Here is the accessibility cluster on this site, built from the same data that renders the pages:",
          table({
            caption: "The website accessibility cluster, layer by layer",
            columns: ["Layer", "Its job", "On this site"],
            rows: [
              ["Service page", "Owns the buying intent and states scope and price terms", "[Website accessibility](/services/website-accessibility), whose primary intent is “AODA website compliance Ontario”"],
              ["Supporting guides", "Answer the questions before the decision", "[Accessible website design for Ontario businesses](/blog/accessible-website-design-ontario-businesses), [an AODA and WCAG procurement checklist](/blog/aoda-wcag-website-procurement-checklist) and [accessible FAQ sections](/blog/faq-section-conversion-accessibility), listed on the service page"],
              ["Project evidence", "Shows the work, honestly labelled", "Unity & Hope Home Care and Nexus Education Private School (live website work), and Serenity Home Care (agency demo)"],
              ["One action", "The same next step from every page", "A free website demo, or a contact form that preselects the service"],
            ],
          }),
          "The blog index applies the same idea for readers. Its topic groups (schools, small businesses, custom systems) each name the reader they serve, one featured guide to start with, and the service pages that own the commercial intent. A visitor who starts with a guide is never more than one link from the service.",
        ],
      },
      {
        heading: "The questions every buyer asks, mapped to page types",
        blocks: [
          "Most purchase decisions run through the same questions. Decide which page answers each one before writing anything new.",
          table({
            caption: "Decision questions and where each belongs",
            columns: ["Question", "Example, accessibility cluster", "Best page type"],
            rows: [
              ["Fit: is this for me?", "Does AODA apply to my organization?", "Service page, with a short guide linked for detail"],
              ["Options: what are my choices?", "Audit only, remediation, or a rebuild?", "Comparison section or guide"],
              ["Process: what happens?", "What does an accessibility review involve?", "Service page"],
              ["Evidence: have you done it?", "Which sites have you worked on?", "Project pages, linked from the service page"],
              ["Risk: what can go wrong?", "Will an overlay plugin make us compliant?", "Guide or FAQ"],
              ["Cost: what will it cost?", "What does the work cost, and what is extra?", "Pricing page or a cost section"],
              ["Action: what do I do next?", "How do I start?", "One call to action, the same on every page"],
            ],
          }),
          "If one page already answers a question well, link to it rather than writing another. That keeps the cluster small enough to maintain.",
        ],
      },
      {
        heading: "Comparison pages inside a cluster",
        blocks: [
          "The “options” question is often answered by a comparison: platform A or B, build or buy, ads or SEO. Comparisons are valuable and easy to get wrong, because they tempt the writer to crown the option they sell.",
          checklist([
            "Compare on criteria that change the outcome for the reader: cost over time, who can edit, ownership, maintenance, fit with existing tools.",
            "Check provider facts such as prices, features and limits at the provider's own site, and say when you checked.",
            "Disclose your role. If you sell one of the options, or both, say so.",
            "Name no winner that wins in every case. Say which option suits which situation, including when it is not you.",
            "Put a review date on the page and re-check it when you edit.",
          ], "Rules for a comparison you can trust"),
          "On this site, [WordPress vs React for a business website](/blog/wordpress-vs-react-business-website) has a section on when each makes sense. [Choosing an e-commerce platform in Canada](/blog/ecommerce-platform-choice-canada) compares by catalogue, payments, taxes and upkeep rather than by brand. [Google Ads vs SEO](/blog/google-ads-vs-seo-small-business) is written by an agency that offers both, so it explains when to start with each and lists questions to ask anyone selling either. [Moodle customization vs a custom learning platform](/blog/moodle-customization-vs-custom-learning-platform) describes the hybrid most organizations choose rather than naming a winner.",
        ],
      },
      {
        heading: "Merge or keep: our own consolidation",
        blocks: [
          "Clusters drift. Over time, short guides pile up that answer nearly the same question. In December 2026 we reviewed every guide on this blog and merged those that overlapped, keeping the URL that served readers better and sending the other there with a permanent (301) redirect.",
          table({
            caption: "Guides merged on this site, and pairs deliberately kept",
            columns: ["Retired or kept", "Now", "Why"],
            rows: [
              ["SEO measurement with GA4 and Search Console; local SEO reporting", "Redirect to [measuring website and ad performance](/blog/measure-website-and-ad-performance)", "Three guides answered one question: is my marketing working?"],
              ["Largest Contentful Paint and the hero image", "Redirect to the image optimization guide", "The hero image is one part of image optimization"],
              ["Mobile call-to-action design", "Redirect to the mobile-friendly design guide", "A mobile button is one part of a mobile-friendly page"],
              ["AI Overviews readiness audit; AI Mode query fan-out", "Redirect to [AI search optimization for small businesses](/blog/ai-search-optimization-small-business-canada)", "One reader question: what changes for my site in AI search?"],
              ["AI-assisted content workflow", "Redirect to [original evidence and E-E-A-T](/blog/original-evidence-eeat-small-business-content)", "Drafting with AI is a part of proving first-hand evidence"],
              ["Search Console content gap analysis", "Redirect to [local keyword research from customer questions](/blog/local-keyword-research-customer-questions)", "Finding gaps is the second half of keyword research"],
              ["Comparison pages for AI search", "Merged into this guide", "Comparisons are one page type inside a cluster"],
              ["Business entity consistency", "Redirect to [the local citation and NAP cleanup checklist](/blog/local-citation-nap-cleanup-checklist)", "Both are about keeping business facts identical everywhere"],
              ["Location pages vs service pages", "Redirect to [service-area pages without doorway content](/blog/service-area-pages-without-doorway-content)", "Both decide when a place deserves its own page"],
              ["Kept: the three Moodle guides", "Each stays, linked to the others", "Planning, setup for private schools, and customize-or-build win different searches"],
              ["Kept: redesign checklist and SEO migration plan", "Both stay, linked to each other", "The whole project versus the search detail of one step"],
            ],
            note: "Every merged guide's useful points were carried into the guide it now redirects to.",
          }),
          "Merging is not deleting. Before redirecting a page, copy over anything unique it said, update every internal link that pointed to it, and remove it from the sitemap.",
        ],
      },
      {
        heading: "Keep the cluster healthy with Search Console",
        blocks: [
          steps([
            { title: "Each quarter, list the cluster's pages", body: "Service page, guides and projects, with the query group each one owns." },
            {
              title: "Check what Google shows for each group",
              body: "In Search Console, filter the query group and open the Pages tab. If two of your pages share it, merge or re-aim one. The method is in [local keyword research from customer questions](/blog/local-keyword-research-customer-questions).",
            },
            {
              title: "Follow visitors to the service page",
              body: "Check whether guide readers go on to the service page and get in touch. The setup is in [how to measure website and ad performance](/blog/measure-website-and-ad-performance).",
            },
            { title: "Update before you add", body: "Refresh facts, links and review dates on existing pages before writing a new one." },
          ]),
        ],
      },
      {
        heading: "Next steps",
        blocks: [
          "Pick the one service that matters most to your business and fill in the decision-question table for it. Most owners find that two or three strong pages and a few links do more than ten new posts. For cities, the same discipline applies: see [service-area pages without doorway content](/blog/service-area-pages-without-doorway-content). For why connected pages matter in AI search, see [AI search optimization for small businesses](/blog/ai-search-optimization-small-business-canada).",
          "Planning clusters and fixing overlaps is part of our [website SEO](/services/website-seo) work. If you would rather see a new structure first, [request a free website demo](/free-website-demo?ref=blog:content-clusters-local-service-website).",
        ],
      },
    ],
  },
  {
    slug: "do-small-business-websites-need-llms-txt",
    title: "Does a Small Business Website Need an llms.txt File?",
    category: "AI Search Myths",
    pillar: "AI & Search",
    tags: ["llms.txt", "AI search", "Technical SEO"],
    readingTime: "7 min read",
    excerpt: "Treat llms.txt as optional experimentation, not a Google Search requirement; prioritize crawl access, indexable pages, internal links, structured data accuracy, and useful content.",
    seoTitle: "Does a Small Business Website Need llms.txt?",
    metaDescription: "Understand llms.txt, what Google says AI features require, and why crawlability, indexing, useful content, links, and accurate data come first.",
    openingHeading: "Do not let an optional file replace core website work",
    challenge: "New AI-discovery files can sound urgent, but Google states that no special AI text file or markup is needed to appear in Google Search, including its AI Overviews and AI Mode. A small business should not delay fixing inaccessible pages, weak services, poor internal links, or inaccurate details to add an experimental file.",
    priorities: ["Confirm which search or AI system the file is intended to serve.", "Read current provider documentation before treating adoption as a requirement.", "Keep the file accurate, public-safe, and maintainable if experimenting.", "Prioritize robots, indexability, snippets, internal links, page experience, and useful textual content."],
    steps: [{ title: "Define the purpose", body: "Write what the file should improve and which supported system will consume it." }, { title: "Check opportunity cost", body: "Compare the experiment with unresolved technical, content, and conversion work." }, { title: "Monitor responsibly", body: "Document the implementation, avoid secrets, and remove stale or misleading entries." }],
    measurement: "Measure ordinary search and conversion outcomes while acknowledging that a direct effect may not be observable. Do not claim the file increases Google rankings or AI inclusion without evidence.",
    nextStep: "Keep a current sitemap, clear internal links, accurate metadata, and helpful service content as the discoverability foundation.",
    resourceKeys: ["aiFeatures", "seoStarter", "searchConsole"],
    updatedAt: "2026-12-12",
    extraResources: [resources.searchUpdates],
    extraSections: [
      {
        heading: "What Google has said about llms.txt",
        blocks: [
          "Google's guide to optimizing for generative AI features says you “don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search”. In June 2026 Google added a note to that guide about llms.txt. Its change log says these files “aren't needed for Google Search”, will not help or hurt visibility or rankings there, and are fine to keep “for other services or systems that use them”.",
          "So for Google, the answer is settled: an llms.txt file is optional. Other AI tools may or may not read one, and each provider decides that for itself. Check that provider's own documentation before treating the file as a requirement.",
          "A worked example: this website publishes an llms.txt file because it is cheap: the build generates it from the same service, project and guide data as the sitemap, so it stays current without extra work. We treat it as a low-cost courtesy to tools that read it, not as a ranking tactic, and we would not recommend paying for one ahead of fixing a broken contact form or a missing service page.",
        ],
      },
    ],
  },
  {
    slug: "faq-schema-ai-search-myths",
    title: "FAQ Schema and AI Search: What Small Businesses Should Know",
    category: "Structured Data",
    pillar: "AI & Search",
    tags: ["FAQ schema", "AI search", "Structured data"],
    readingTime: "7 min read",
    excerpt: "Write useful visible answers first, use only supported accurate markup, and do not expect FAQ schema to unlock AI visibility or rich results, which Google stopped showing in 2026.",
    seoTitle: "FAQ Schema and AI Search for Small Businesses",
    metaDescription: "Use FAQ content and structured data with visible answers, supported markup, validation, internal links, and realistic AI-search expectations.",
    openingHeading: "Markup cannot make a weak answer more useful",
    challenge: "FAQ sections can help customers understand services, but schema eligibility and search presentation change over time. Adding hidden questions, promotional claims, or duplicated answers to chase a result feature creates maintenance and trust risk.",
    priorities: ["Publish questions that customers genuinely ask and answer them visibly.", "Use semantic headings and accessible accordion controls when interaction is needed.", "Add structured data only when the content and current feature rules support it.", "Validate markup and keep it synchronized with visible answers."],
    steps: [{ title: "Build the content", body: "Collect real decision questions and write concise, accurate answers with links to deeper context." }, { title: "Check current documentation", body: "Read Google's current structured data documentation before adding markup. Google removed the FAQ rich result in 2026, so FAQPage markup no longer changes how a page appears in Google Search." }, { title: "Maintain parity", body: "Update or remove markup whenever the visible answer changes." }],
    measurement: "Track reduced support questions, page engagement, internal continuation, and whether visitors find the answers they need. Do not measure FAQ markup by search appearance: Google no longer shows FAQ rich results, and its AI features guide says no special markup is needed for AI Overviews or AI Mode.",
    nextStep: "Place each FAQ near the service or process it supports rather than creating one oversized site-wide question archive.",
    resourceKeys: ["aiFeatures", "helpfulContent", "searchConsole"],
    updatedAt: "2026-12-12",
    extraResources: [resources.searchUpdates],
    extraSections: [
      {
        heading: "Google no longer shows FAQ rich results",
        blocks: [
          "Many older guides promise that FAQ markup will add expandable questions under your listing. That is out of date. Google's documentation change log records that the FAQ rich result was deprecated in May 2026, with the feature no longer appearing in Google Search from 7 May 2026. In June 2026 Google removed the FAQ rich result documentation because the feature “is no longer shown in Google Search results”.",
          "Google's guide to generative AI features adds that structured data “isn't required for generative AI search, and there's no special schema.org markup you need to add.” Put together, FAQPage markup is no longer a route to extra space in Google's results or to AI inclusion.",
          ul([
            "**Still worth doing:** answering real customer questions in visible text, near the service they relate to.",
            "**Not worth paying for:** adding or “optimizing” FAQ markup as a search feature.",
            "**If you already have it:** keep it accurate to the visible answers or remove it during routine maintenance. Other systems may still read it, so check before deleting.",
          ]),
        ],
      },
    ],
  },
  {
    slug: "original-evidence-eeat-small-business-content",
    title: "Original Evidence and E-E-A-T for Small Business Website Content",
    category: "Content Trust",
    pillar: "AI & Search",
    tags: ["E-E-A-T", "Original evidence", "Website content"],
    readingTime: "6 min read",
    excerpt: "What counts as evidence on a small-business website, claim by claim; a workflow for content that AI helps draft, with the checks that stop a page being published; and the policy we follow on our own guides.",
    seoTitle: "E-E-A-T for Small Business Content: Evidence and AI Drafts",
    metaDescription: "An E-E-A-T and AI-drafting checklist for small-business websites: the evidence each claim needs, when not to publish, and how we handle our own guides.",
    resourceKeys: ["helpfulContent", "aiFeatures"],
    updatedAt: "2026-12-15",
    extraResources: [sources.competitionMisleading],
    relatedService: { to: "/services/website-seo" },
    sections: [
      {
        heading: "What E-E-A-T is, and what it is not",
        blocks: [
          "E-E-A-T stands for experience, expertise, authoritativeness and trust. It comes from the guidelines Google gives its human quality raters, and Google is clear about its status: “While E-E-A-T itself isn't a specific ranking factor, using a mix of factors that can identify content with good E-E-A-T is useful.” It is not a score you can raise by adding the word “expert” to a page.",
          "Google's helpful-content guide suggests three plainer questions: **who** created the content, **how** it was made, and **why**. For a small business, those questions come down to evidence. Does the page show that someone who does this work wrote it, from real experience, for the customer reading it?",
        ],
      },
      {
        heading: "Match every claim to evidence",
        blocks: [
          "Most website copy makes the same handful of claims. Each one needs a different kind of proof, and each has a version that crosses the line.",
          table({
            caption: "Claim types, acceptable evidence, and what not to do",
            columns: ["Claim", "Acceptable evidence", "What not to do"],
            rows: [
              ["“We have done this kind of work”", "A project page that says what was built, for whom (with permission), when it was last checked, and what was not included", "Present a demo or concept as client work, or use another company's screenshots"],
              ["“Customers are happy with us”", "Genuine reviews linked to their source, or testimonials quoted with written permission", "Write testimonials yourself, reward reviews, or publish only the good ones"],
              ["“We are qualified”", "The licence, membership or certification, with the issuing body named so readers can check it", "Imply credentials you do not hold, or say “award-winning” with no award"],
              ["“This gets results”", "Your own before-and-after measurement, with the method and date, or no number at all", "Invent percentages, or present one best case as typical"],
              ["Prices and timelines", "Published prices or quote terms that say what is included and what is extra", "Show a “from” price that no real project could meet"],
              ["Rules, laws and platform facts", "The primary source (a government page or the platform's own documentation) with the date you checked it", "Repeat a blog post that paraphrased the source"],
              ["Process know-how", "Your own steps, real photos of the work, limits and mistakes you have seen", "Generic tips anyone could write without doing the job"],
            ],
          }),
          "In Canada, the Competition Bureau judges marketing by “both the literal meaning of the information and the general impression it makes”. A page can be technically true and still misleading if the overall impression is wrong, for example a portfolio of concept designs that reads like a client list.",
        ],
      },
      {
        heading: "If AI helps draft your website content",
        blocks: [
          "AI tools are good at outlines, alternative wording and tidying sentences. They are also good at confident errors, invented examples and paragraphs that say nothing. Google's position is that the method matters less than the result: if you use generative AI tools, “be sure that your work meets the standards of the Search Essentials and our spam policies”, and using automation “for the primary purpose of manipulating search rankings” is a violation of those policies.",
          steps([
            {
              title: "Write the brief",
              body: "Name the reader, the question they are asking, the sources the draft may rely on, the claims it must not make, the internal links it should include and the one next step. A vague brief produces a vague draft.",
            },
            {
              title: "Draft in controlled pieces",
              body: "Generate one section at a time from your own notes and approved sources. Never let the tool supply examples, numbers, quotes or client names: those must come from you.",
            },
            {
              title: "Fact-check every claim",
              body: "Check each number, name, date, price, law and platform feature against its primary source. Delete anything you cannot verify rather than softening it.",
            },
            {
              title: "Disclose where readers would ask",
              body: "Google suggests disclosing automation where someone might reasonably wonder “How was this created?”. A short note on the article is enough.",
            },
            {
              title: "Name an owner",
              body: "One person approves the page, is accountable for it, and sets a date to review it. If nobody will own it, do not publish it.",
            },
          ]),
          checklist([
            "A factual claim has no source, or the source is not a primary one.",
            "Nothing on the page comes from first-hand experience of doing the work.",
            "AI drafted a material part of it and the page does not say so.",
            "No named person has reviewed and approved it.",
            "It contains an example, quote or number presented as real that you cannot trace.",
            "A demo, concept or stock photo could be read as a real client or result.",
          ], "Publication blockers: if any of these is true, the page is not published"),
        ],
      },
      {
        heading: "How we handle our own guides",
        blocks: [
          "This site follows the same rules, and the rules are written into the code that builds the blog:",
          ul([
            "**Bylines and disclosure.** Short guides in this series, including this one, are credited to MSPixelPulse as an organisation and carry an AI-assisted flag, which the template sets for every guide. Long-form guides carry the founder's name and the same flag. We keep the organisation byline until a person has reviewed a guide closely enough to put their name on it.",
            "**Honest update dates.** An article's “updated” date changes only when its visible guidance changes substantively. Fixing a link, recalculating reading time or shortening a description does not count.",
            "**Source audits.** In December 2026 we re-fetched every external source cited across the blog, replaced the addresses that had moved, including Google's own guide to AI features, and corrected an article that still said FAQ markup could earn rich results after Google had removed them. Long-form guides now show when each source was checked.",
          ]),
          "The point is not that this is unusual. It is that every one of these claims can be checked, which is what we would ask of any business writing about itself. The [About page](/about) explains who is behind MSPixelPulse.",
        ],
      },
      {
        heading: "Show outcomes you can observe, not numbers you cannot",
        blocks: [
          "Many small businesses have no clean before-and-after data, and inventing it is worse than leaving it out. Observable facts make good evidence instead. Each case study on this site carries a date on which its facts were verified, and several list what was deliberately left out. The LUMINA Dental Studio agency demo, for example, records the 24 pages confirmed on 12 December 2026 and states “Not configured by design: an appointment backend, patient data handling and insurance processing.” The Unity & Hope Home Care case study, live website work, says its stock photos carry a note that the models are not identified as clients or employees.",
          "A limitation stated plainly is evidence too. It tells the reader the rest of the page has been held to the same standard. How we label client work, demos and concepts is explained in [honest case studies and demo labels](/blog/honest-case-studies-demo-labels-website-agency).",
        ],
      },
      {
        heading: "Source hygiene in five habits",
        blocks: [
          checklist([
            "Cite the primary source: the government page, the platform's documentation or the standard itself, not a summary of it.",
            "Record the date you checked it next to the citation, because prices, policies and features change.",
            "Quote rules word for word when the exact wording matters, and paraphrase everything else.",
            "Label third-party figures as third-party, for example another company's published prices, so they are not read as your own.",
            "Re-check every source when you next edit the page, and replace links that have moved.",
          ]),
          "More on why this builds trust with customers, not only with search engines, is in [how to improve customer trust online](/blog/improve-customer-trust-online-small-business).",
        ],
      },
      {
        heading: "Next steps",
        blocks: [
          "Pick your most important service page and run it through the claims table. Anything without evidence either gets its proof added or comes out. Then decide who owns the page and when it is next reviewed.",
          "The same evidence also feeds AI search: Google's guide to its AI features favours first-hand, “non-commodity” content, as explained in [AI search optimization for Canadian small businesses](/blog/ai-search-optimization-small-business-canada). If you want help reviewing your content, see [website SEO](/services/website-seo), or [request a free website demo](/free-website-demo?ref=blog:original-evidence-eeat-small-business-content) if the site needs a fresh start.",
        ],
      },
    ],
  },
];
const platformPosts = [
  {
    slug: "online-booking-flow-local-service-business",
    title: "Online Booking Flow for a Local Service Business",
    category: "Booking UX",
    pillar: "Platforms & Growth",
    tags: ["Online booking", "Local service", "Customer journey"],
    readingTime: "8 min read",
    excerpt: "Pick the booking model your team can honour, bring a scheduler into the site without slowing it down, tell customers plainly whether they are booked, and test it before launch.",
    seoTitle: "Add Online Booking to a Local Service Website",
    metaDescription: "Choose a booking model, embed or link a scheduler, word 'requested' and 'confirmed' clearly, and test double bookings, consent and fallbacks before launch.",
    resourceKeys: ["waiForms", "wcag", "privacyCanada"],
    updatedAt: "2026-12-15",
    extraResources: [sources.opcConsent, sources.opcPipedaBrief],
    sections: [
      {
        heading: "Booking works when the business can keep the promise",
        blocks: [
          "Adding online booking to a small business website is less about the calendar and more about a promise. When a customer taps Book, what have they actually got: a confirmed time, a request someone will review, or a message that may sit unread over the weekend? If the website and the business disagree, the result is a no-show or a double booking.",
          "This guide covers the four booking models, how to connect a scheduler without slowing the site or leaking data, the wording that tells customers where they stand, and a test script for launch. It also absorbs the scheduling-software checklist we used to publish separately.",
        ],
      },
      {
        heading: "Four booking models, and when each one fits",
        blocks: [
          "There is no single best model. Choose the simplest one your team can honour every day, including busy Saturdays.",
          table({
            caption: "Four ways to take bookings on a service website",
            columns: ["Model", "Best for", "What the customer sees", "Staff work", "Main risks"],
            rows: [
              ["Phone or WhatsApp request", "Small teams with varied appointment lengths", "A Book button that opens a call or chat", "Answer, check the calendar, confirm by message", "After-hours requests wait; nothing is recorded unless someone notes it"],
              ["Appointment request form", "Clinics and services that approve each booking", "A short form, then 'request received'", "Review, reply with a time, enter it in the calendar", "Customers read 'sent' as 'booked'; spam; too many questions"],
              ["Third-party scheduler, embedded or linked", "Standard services with fixed durations and prices", "Live availability and instant confirmation", "Keep services, hours and staff current in the tool", "Names drift from the website; extra scripts and cookies; harder to switch later"],
              ["Custom booking flow", "Rules a product cannot model, or booking inside a portal", "A step designed around your services", "Usually admin screens for staff", "Highest cost; you own maintenance and data handling"],
            ],
          }),
          h3("What these look like on real projects"),
          ul([
            "**Phone and WhatsApp.** [Aimze Studio](/projects/aimze-salon), a Brampton salon and spa, is a founder freelance project: built by our founder from July 2025, before and alongside the launch of MSPixelPulse, and not contracted through MSPixelPulse. It has a WhatsApp booking button in the hero and call buttons in the header and closing band. Appointments are requested by phone or WhatsApp, not an online booking system, so more than 70 priced services stay bookable without configuring each in a tool.",
            "**Request form.** [Dazzling Smile](/projects/dazzling-smile-dental), a Toronto dental hygiene clinic site, is also founder freelance work, built before MSPixelPulse was founded. It placed hours, a booking prompt and an emergency line right under the opening section, with an appointment request form (name, email, message and a hidden spam-screening field) and a WhatsApp link. The site is no longer online; we describe it from an archived copy.",
            "**Third-party scheduler.** For website projects, connecting an agreed third-party appointment tool is the published $450 CAD Booking integration add-on in our [pricing builder](/pricing). We use the linked version ourselves: our 'Book appointment' and 'Book a 30-minute call' links open a hosted scheduler in a new tab instead of embedding it.",
            "**Custom flow.** [LUMINA Dental Studio](/projects/lumina-dental-studio) is our concept for a fictional clinic. Its browser-only appointment demo validates seven fields, moves focus to the first error and shows a simulated confirmation, sending and storing nothing.",
          ]),
        ],
      },
      {
        heading: "Embedded, pop-up or linked: bringing a scheduler into your site",
        blocks: [
          "Once you have chosen a scheduling product, you still decide how it meets your website. The choice affects speed, privacy and accessibility more than most owners expect.",
          table({
            caption: "Three ways to connect a scheduling tool",
            columns: ["Pattern", "Speed", "Cookies and consent", "Keyboard and screen readers", "Choose it when"],
            rows: [
              ["Embedded on the page", "Vendor scripts load for every visitor, even those who never book", "The vendor may set cookies inside your page; check before a consent choice", "You inherit the vendor's markup; test tab order, labels and errors", "Booking is the page's main purpose and the widget passes your tests"],
              ["Pop-up over the page", "Scripts can wait until the button is pressed, if supported", "As embedded, once opened", "Focus moves in, stays in, closes with Escape and returns to the button", "Visitors should stay on your page and the pop-up handles focus"],
              ["Link to the vendor's booking page", "Nothing extra loads on your site", "The vendor's page handles its own cookies", "Depends on the vendor's page; yours stay clean", "You want the lightest site, or cannot verify the embed"],
            ],
            note: "If you embed, load the widget on the booking page only, never site-wide. Our [third-party script audit](/blog/third-party-script-audit-small-business) shows how to measure what a widget costs.",
          }),
          checklist([
            "Service names, durations and prices in the scheduler match the service pages word for word.",
            "Each service page links to its own booking step, so customers do not choose the service twice.",
            "When nothing is free, the tool says so and offers a waitlist, phone number or form instead of an empty calendar.",
            "A fallback contact route stays visible beside the booking button in case the tool does not load.",
            "Clicks on the booking button are measured only after analytics consent; see [privacy-friendly analytics](/blog/privacy-friendly-analytics-cookie-consent-canada).",
          ], "Whichever pattern you choose"),
          h3("Questions to ask a scheduling vendor"),
          table({
            caption: "Vendor review before you sign up",
            columns: ["Area", "Ask", "Why it matters"],
            rows: [
              ["Privacy", "Where is booking data stored, who can see it, and what cookies are set?", "Under PIPEDA, you stay accountable for personal information a provider processes for you"],
              ["Accessibility", "Is there an accessibility statement, and can we test a full booking by keyboard in a trial?", "A widget that fails keyboard users blocks the most important task on the site"],
              ["Reliability", "Is there a public status page?", "Your fallback only helps if someone knows the tool is down"],
              ["Export", "Can we export bookings, customers and service settings in a standard format?", "Switching tools later should not mean retyping your client list"],
            ],
          }),
        ],
      },
      {
        heading: "Say 'requested' or 'confirmed', never something in between",
        blocks: [
          "Most booking confusion comes from wording, not software. 'See you soon!' after a form nobody has checked invites a no-show argument. Every confirmation should say which state the customer is in and what happens next.",
          table({
            caption: "Sample confirmation wording by booking state",
            columns: ["Situation", "Sample message"],
            rows: [
              ["Request form or chat, not yet booked", "'Thanks, your request for Tuesday afternoon has been sent. This is not a booking yet: we will reply within one business day to confirm a time.'"],
              ["Scheduler with instant confirmation", "'You're booked: haircut, Thursday 12 March, 2:30 p.m. Eastern Time, with Sam. To change it, use the link in your confirmation email.'"],
              ["Booking held until a deposit is paid", "'This time is held for 30 minutes and confirmed once the deposit is paid.'"],
              ["The request could not be sent", "'Your request was not sent. Please try again, or call us and we will book you by phone.'"],
            ],
            note: "Replace the times and channels with ones you can keep. The same rule applies to forms generally: show success only after your system confirms it, as explained in [website form to CRM lead routing](/blog/website-form-crm-lead-routing).",
          }),
        ],
      },
      {
        heading: "A 10-step test script before launch",
        blocks: [
          "Run this on the live configuration with a test service you can clean up afterwards, and write down each result.",
          steps([
            {
              title: "Double booking",
              body: "Try to book the same slot on two devices. The second attempt should be refused clearly, and the staff calendar should show one appointment.",
            },
            {
              title: "Time zone",
              body: "Book from a laptop set to another time zone. Page, email and staff calendar should all show the business's local time, labelled.",
            },
            { title: "Cancellation and rescheduling", body: "Cancel and move a booking with the customer's link. The slot reopens and staff are told." },
            {
              title: "Notification delivery",
              body: "The customer email or text arrives, avoids spam, and names the service, time, place and how to change it. So does the staff notification.",
            },
            { title: "Consent declined", body: "Choose essential-only on your cookie banner, then book. Booking still works; only optional measurement stops." },
            {
              title: "Slow network",
              body: "Throttle to a slow mobile profile in developer tools. The page stays usable and the fallback contact visible while the scheduler loads.",
            },
            {
              title: "Keyboard only",
              body: "Book without a mouse: every control reachable with Tab, focus visible, the date picker usable, no trap inside a pop-up.",
            },
            { title: "Screen-reader announcement", body: "With VoiceOver or NVDA, errors and the final confirmation are announced, not only shown." },
            { title: "Duplicate submit", body: "Double-press the final button, then reload the confirmation. Only one booking should exist." },
            {
              title: "Fallback",
              body: "Block the scheduler's domain in developer tools and reload. Visitors still see a phone number or form, not a blank box.",
            },
          ]),
          table({
            caption: "Release matrix: devices and consent states",
            columns: ["Combination", "What to run"],
            rows: [
              ["Phone, iOS Safari, no consent choice yet", "A full booking, then cancel it"],
              ["Phone, Android Chrome, essential only", "A full booking; confirm no analytics requests were sent"],
              ["Desktop Chrome or Edge, analytics accepted", "A full booking; one booking event, with no personal details"],
              ["Desktop Firefox or Safari, keyboard only", "Steps 7 and 8"],
              ["Any device, slow network and blocked scheduler", "Steps 6 and 10"],
            ],
          }),
        ],
      },
      {
        heading: "Clinics: keep health information out of the booking form",
        blocks: [
          "Health practices need extra care. The Privacy Commissioner of Canada's [guidelines for meaningful consent](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/) treat health information as generally sensitive, and say organizations must generally obtain express consent when information is sensitive.",
          "For the LUMINA concept, the rule was that the booking form must never collect health information: it runs only in the browser, warns visitors not to enter real or health details, and confirms no appointment was booked. A real clinic has to collect something, so keep it to what booking needs:",
          ul([
            "Ask for a name, one contact method, the appointment type and a preferred time. Leave symptoms, history and insurance numbers for the clinic's intake process.",
            "Avoid an open 'reason for visit' box; people will type medical details into it.",
            "Keep booking details out of analytics. For a clinic even a service name can reveal health information, so record only that a booking happened.",
          ]),
          callout("Not legal advice", "Provincial health-privacy laws can apply to clinics as well as federal law. Confirm your obligations with a qualified adviser before collecting more than contact details and a preferred time.", "caution"),
        ],
      },
      {
        heading: "Where MSPixelPulse fits",
        blocks: [
          "Connecting an existing scheduling tool to a website we build is the $450 CAD Booking integration add-on on our [pricing page](/pricing). Custom rules, staff approval or portal booking belong under [business process automation](/services/business-automation); new sites start with [small-business websites](/services/small-business-websites).",
          "For the rest of the page, see [website features for salons, dental and service businesses](/blog/best-website-features-salons-dental-service-businesses). To see a booking path drawn around your services, request a [free website demo](/free-website-demo?ref=blog:online-booking-flow-local-service-business).",
        ],
        links: [
          { label: "Business process automation", to: "/services/business-automation" },
          { label: "Compare website plans and add-ons", to: "/pricing" },
        ],
      },
    ],
  },
  {
    slug: "ecommerce-product-page-schema-checklist",
    title: "E-commerce Product Page and Schema Checklist",
    category: "E-commerce SEO",
    pillar: "Platforms & Growth",
    tags: ["Product pages", "Product schema", "E-commerce"],
    readingTime: "9 min read",
    excerpt: "Keep titles, variants, CAD pricing, availability, delivery, returns, images, reviews, and structured data aligned with what customers can actually buy.",
    seoTitle: "E-commerce Product Page and Schema Checklist",
    metaDescription: "Audit e-commerce product pages and schema for titles, variants, CAD pricing, stock, delivery, returns, images, reviews, offers, accessibility, and data parity.",
    openingHeading: "Visible product facts and structured data must agree",
    challenge: "A shopper needs the correct variant, price, stock state, delivery expectation, seller, and return path. Search markup can help systems interpret these facts, but stale availability, unsupported reviews, or hidden offer details create mismatches and customer frustration.",
    priorities: ["Publish original titles, useful descriptions, dimensions, materials, care, and representative images.", "Keep variants, price, currency, sale dates, and availability current.", "Explain shipping, pickup, returns, support, and taxes at the appropriate stage.", "Ensure Product markup matches visible, purchasable offers and review sources."],
    steps: [{ title: "Map source fields", body: "Compare commerce data, page content, feed, structured data, cart, and checkout." }, { title: "Test product states", body: "Review unavailable variants, price changes, sales, preorders, errors, and mobile galleries." }, { title: "Monitor mismatches", body: "Check structured-data reports, feed warnings, cancellations, and support questions." }],
    measurement: "Track product discovery, variant errors, add-to-cart, checkout, support, returns, cancellations, schema warnings, and feed discrepancies. Do not publish ratings or stock values that are not current.",
    nextStep: "Connect category, product, guide, and support pages through crawlable links so customers and search systems can understand the catalog hierarchy.",
    resourceKeys: ["productSchema", "ecommerce", "pageSpeed"],
  },
  {
    slug: "abandoned-cart-email-privacy-canada",
    title: "Abandoned Cart Email Planning With Canadian Privacy in Mind",
    category: "E-commerce Email",
    pillar: "Platforms & Growth",
    tags: ["Abandoned cart", "Email marketing", "Privacy Canada"],
    readingTime: "8 min read",
    excerpt: "Map consent, identity, cart data, timing, frequency, unsubscribe, vendor access, and retention before automating cart reminders.",
    seoTitle: "Abandoned Cart Email and Canadian Privacy Planning",
    metaDescription: "Plan abandoned cart emails with consent, cart data, timing, frequency, unsubscribe, vendor access, retention, testing, and Canadian privacy review.",
    openingHeading: "Automation should respect the relationship and the data",
    challenge: "An abandoned cart workflow connects browsing, account, product, and email information. The business needs a clear lawful and consent-aware basis, accurate identity matching, safe vendor handling, reasonable timing, and an easy way for people to stop messages.",
    priorities: ["Confirm current Canadian legal and consent requirements with qualified advice.", "Collect and retain only the information the workflow genuinely needs.", "Explain the sender, reason for the message, and unsubscribe path clearly.", "Limit frequency and stop messages after purchase, unsubscribe, or invalid data."],
    steps: [{ title: "Map the data flow", body: "Document collection, consent, cart state, identity, providers, storage, access, and deletion." }, { title: "Design the sequence", body: "Choose timing, content, frequency caps, suppression, and customer-support fallbacks." }, { title: "Test edge cases", body: "Verify shared devices, guest checkout, completed purchases, refunds, unsubscribes, and integration delays." }],
    measurement: "Review delivery, unsubscribes, complaints, completed purchases, mistaken reminders, support load, and data-retention compliance. Revenue attribution should not override privacy or customer trust.",
    nextStep: "Provide a clear cart and checkout experience first; reminders cannot repair hidden fees, account friction, or confusing delivery information.",
    resourceKeys: ["privacyCanada", "waiForms", "ecommerce"],
    updatedAt: "2026-12-12",
    extraResources: [resources.caslConsent],
    extraSections: [
      {
        heading: "Cart reminders and Canada's anti-spam law",
        blocks: [
          "A cart reminder encourages a purchase, so it is likely to be a commercial electronic message under Canada's anti-spam legislation (CASL). Innovation, Science and Economic Development Canada explains that CASL requires consent before sending commercial electronic messages such as emails or texts, and that senders should be ready to prove that consent.",
          ul([
            "**Express consent** means the person agreed, verbally or in writing, to receive messages from you. An opt-in choice at checkout that the shopper selects themselves is the clearest record.",
            "**Implied consent** applies only in limited situations, such as an existing business relationship, and is time-limited: the government's guidance says it may be valid for up to 2 years, or 6 months for inquiries or applications. Whether an unfinished checkout counts is a question for qualified advice.",
            "**Every message** must name your business, give a current mailing address plus a phone number, email or website address, and include an unsubscribe mechanism.",
            "**Unsubscribe requests** must be actioned within 10 business days, at no cost to the recipient.",
          ]),
          "CASL applies alongside PIPEDA, the federal privacy law that governs how the cart and email data is collected, used and kept. This is general guidance, not legal advice.",
        ],
      },
    ],
  },
  {
    slug: "checkout-trust-canadian-online-store",
    title: "Checkout Trust Checklist for a Canadian Online Store",
    category: "Checkout UX",
    pillar: "Platforms & Growth",
    tags: ["Checkout UX", "Online store", "Canada"],
    readingTime: "5 min read",
    excerpt: "Show the full price, estimated tax, delivery and returns before payment, then test the failure states that most stores never try.",
    seoTitle: "Checkout Trust for Canadian Online Stores: Show the Full Price",
    metaDescription: "Checkout trust for Canadian online stores: show the full price, tax, delivery and returns before payment, then test declines, timeouts and refunds.",
    resourceKeys: ["ecommerce", "privacyCanada", "caslConsent"],
    updatedAt: "2026-12-15",
    extraResources: [sources.competitionMisleading, sources.competitionDosDonts, sources.stripeCa, sources.opcPipedaBrief],
    sections: [
      {
        heading: "Why the final total should never surprise anyone",
        blocks: [
          "Shoppers leave a checkout when something new appears at the last step: a fee, a delivery charge, a currency they did not expect, or a return policy they cannot find. Trust at checkout comes from predictable information shown in the same order every time, and from a flow that recovers well when payment fails. Security badges fix neither.",
          "This guide covers what to show and when. Choosing a platform is covered in [Shopify vs WooCommerce vs a custom store](/blog/ecommerce-platform-choice-canada), and keyboard, screen-reader and zoom testing in [accessible product, cart and checkout pages](/blog/accessible-online-store-product-cart-checkout).",
        ],
      },
      {
        heading: "The all-in price rule in Canada",
        blocks: [
          "The Competition Bureau describes drip pricing as offering a product at a price that cannot actually be paid, because shoppers must also pay additional fixed charges or fees. Charges imposed by government, such as sales tax, are the exception. Its advertising dos and don'ts add two plain rules: do not sell above your advertised price, and if more than one price appears on a product, charge the lowest.",
          "The Bureau also weighs the general impression an advertisement creates, not only its literal words. A note in small print at checkout does not rescue a headline price that nobody can pay.",
          ul([
            "Fold any compulsory fee that every buyer pays (a 'service', 'processing' or 'packaging' fee) into the product price.",
            "Show sales tax as an estimate in the cart and as an exact line before payment.",
            "Present delivery as a choice with its cost, before the payment step, alongside any pickup option.",
            "Keep the cart price identical to the product-page price, including any sale price.",
          ]),
          callout("Not legal advice", "This is a plain-language summary of two Competition Bureau pages, checked 15 December 2026. How the rules apply to a particular fee depends on the facts, so ask a lawyer if you are unsure.", "caution"),
        ],
      },
      {
        heading: "When each cost should appear",
        blocks: [
          table({
            caption: "Cost-reveal timeline",
            columns: ["Stage", "What the shopper should see", "Common mistake"],
            rows: [
              ["Product page", "Price in CAD, stock or lead time, and a delivery or pickup estimate", "Delivery areas and cut-off times only on a separate policy page"],
              ["Cart", "Shipping estimate, estimated GST/HST, discounts applied and a running total", "'Calculated at checkout' for every cost"],
              ["Checkout", "Final tax, the chosen delivery or pickup with a date or window, the total and a link to the returns policy", "A fee line that was not in the cart"],
              ["Confirmation page", "Order number, the amount charged, delivery or pickup details and how to change or cancel", "A generic thank-you with no order details"],
              ["Confirmation email", "The same summary, the business's contact details and the returns link", "An email that arrives late, lands in spam or never arrives"],
            ],
            note: "Which sales taxes you charge, and at what rate, is a question for your accountant.",
          }),
        ],
      },
      {
        heading: "What our store demos do about price",
        blocks: [
          "MSPixelPulse has built three store demos. They are agency demos and concepts, not client stores, and none takes payments. Each handles one pricing problem in the open.",
          ul([
            "**[Bloom by Maryam](/projects/bloom-by-maryam-flower-boutique)** (industry concept): the cart adds a delivery estimate and estimated HST before the order form. A delivery-areas page lists nine GTA areas, three sample fee tiers and a 12 PM same-day cut-off, so the cost of getting flowers there is known before checkout.",
            "**[Yemi Hair Affordables](/projects/yemi-hair-affordables)** (agency demo): each product stores its own Canadian-dollar and naira price instead of converting at a rate. A line beside the product buttons says no card details are collected, and checkout prepares an order request with a reference the shopper can copy.",
            "**[SAVORA Kitchen & Table](/projects/savora-kitchen-table)** (agency demo): orders are priced on the server, so the bag, the checkout and the kitchen screen show the same total. Hours, fees and tax are set in one settings area.",
          ]),
          "The lesson for a real store: work out prices in one place, and show the same number at every stage.",
        ],
      },
      {
        heading: "Payment methods and hosted payment fields",
        blocks: [
          "Offer payment methods your customers recognise, and let a payment provider handle card entry. A provider's hosted checkout page or embedded payment fields mean card numbers are typed into the provider's form, not your own, which reduces what your website has to protect.",
          "Fees are part of choosing a provider, not something to pass on as a surprise. For context, Stripe Canada lists 2.9% + C$0.30 per successful domestic card payment. In an MSPixelPulse store quote, payment-provider fees, platform plans and premium apps are not included unless written into the quote.",
          checklist([
            "The provider account is in the business's name, and two people can sign in.",
            "Test mode works from end to end: a successful payment, a decline and a refund.",
            "The name shown on card statements is one your customers will recognise.",
            "Guest checkout is on where the platform allows it; offer an account after the purchase, not before.",
          ], "Before you switch payments on"),
        ],
      },
      {
        heading: "Test the failures, not just the happy path",
        blocks: [
          table({
            caption: "Failure-state tests for a checkout",
            columns: ["Test", "How to run it", "What good looks like"],
            rows: [
              ["Card declined", "Use the provider's test card for a decline", "A plain message, the cart still intact, and another way to pay"],
              ["Timeout or lost connection", "On a test order, switch off Wi-Fi as you press Pay", "No duplicate charge, and a clear message about what happened and whether to retry"],
              ["Double submit", "Press Pay twice quickly", "One order and one charge; the button is disabled while processing"],
              ["Refund", "Refund a test order from the admin", "The customer gets an email, stock returns if it should, and reports match"],
              ["Address outside the delivery area", "Enter a postal code you do not deliver to", "An explanation and the pickup option, before payment"],
            ],
          }),
          "Repeat these tests after any change to the platform, theme, apps or payment settings, not only at launch.",
        ],
      },
      {
        heading: "Collect less, and ask for marketing consent separately",
        blocks: [
          "Ask only for what the order needs: contact details for the receipt, a delivery address if you ship, and nothing else as a required field. Limiting collection is one of the ten principles of PIPEDA, Canada's federal private-sector privacy law.",
          "A newsletter or cart-reminder opt-in should be its own choice, never a condition of buying. We recommend that it starts unticked, so your records show the shopper chose it. Canada's anti-spam law (CASL) requires consent before commercial emails, and every message must identify the sender and include an unsubscribe. The details, including implied consent, are in [abandoned cart email planning with Canadian privacy in mind](/blog/abandoned-cart-email-privacy-canada). This is general information, not legal advice.",
        ],
      },
      {
        heading: "Getting help with a checkout",
        blocks: [
          "MSPixelPulse plans cart and checkout journeys as part of [e-commerce development](/services/ecommerce-development): costs shown early, guest checkout where the platform allows it, and configuration of the payment, shipping and tax providers you have chosen, tested with representative orders. Online store projects start from $4,000 CAD.",
        ],
      },
    ],
  },
  {
    slug: "website-form-crm-lead-routing",
    title: "Website Form to CRM Lead Routing Without Silent Failures",
    category: "CRM Integration",
    pillar: "Platforms & Growth",
    tags: ["CRM integration", "Lead routing", "Website forms"],
    readingTime: "8 min read",
    excerpt: "How our own lead pipeline avoids silent failures, and how to copy the pattern: a field contract, honest error messages, privacy limits, test leads and a monthly count check.",
    seoTitle: "Website Form to CRM: Lead Routing and Privacy",
    metaDescription: "Route website form leads to a CRM without losing any: a field contract, a failure plan, privacy limits, a labelled test-lead routine and a monthly count check.",
    resourceKeys: ["privacyCanada", "waiForms", "webSecurity"],
    updatedAt: "2026-12-15",
    extraResources: [sources.opcConsent, sources.ga4Pii, sources.opcPipedaBrief],
    sections: [
      {
        heading: "A thank-you screen does not prove the lead arrived",
        blocks: [
          "Most small businesses discover a broken form the slow way: a customer phones to ask why nobody replied. Between a website form and a CRM there are several hand-offs (the browser, your server, the CRM's interface, a routing rule, a staff notification) and any of them can fail without anyone noticing.",
          "This guide uses our own lead pipeline as a worked example, then gives you a field contract, a failure plan, the privacy rules that come with storing personal information, a test-lead routine and a monthly check. It also replaces our separate guide to form and CRM privacy, whose points are folded in below.",
        ],
      },
      {
        heading: "How our own forms avoid silent failures",
        blocks: [
          "The contact page, the free demo request and the website audit on this site follow the same rules. The code is in the site's public repository, so each point can be checked.",
          ul([
            "**Success only after the server confirms.** The form waits for our server to accept the request. Only then does it say 'Thank you. We received your project details…' and clear the fields. If the server rejects the request, the visitor sees the reason.",
            "**An honest network error.** If the browser cannot reach the server, the message says the request was not sent, suggests trying again in a moment, and offers our email address as a direct route. Status and error messages are announced to screen readers through a live region, and the button shows 'Sending…' and is disabled while the request is in flight.",
            "**No automatic retries of submissions.** A small reliability layer retries a failed read (a GET request) once when the server reports a temporary problem. It never retries a POST, PATCH or DELETE, because a repeated submission could create a duplicate lead, message or invoice. Whether to try again is the visitor's decision.",
            "**Attribution without personal data.** Each lead carries four short lines (traffic source, referring domain, landing page and campaign) taken from the first page of the visit. They contain no names or contact details and are sent only when someone submits a form.",
            "**A typed pipeline.** In our admin portal, the lead type is worked out from the form it came from: inquiry, quote request, free demo request or website audit. Leads move from New request through review, contact, demo and proposal stages to Converted, or close as Spam or Archived. A status the portal does not recognise is shown as stored rather than dropped.",
            "**Analytics last.** The generate_lead event fires only after the server has confirmed the lead, carries only the lead type and the form it came from, never what the visitor wrote, and is sent only for visitors who accepted analytics.",
          ]),
          "None of this is unusual technology. It is a set of decisions about what the visitor is told, and when, that any form-to-CRM connection can copy.",
        ],
      },
      {
        heading: "Write a field contract before you connect anything",
        blocks: [
          "A field contract is a one-page agreement between the website, the CRM and the people who use it. Without one, someone renames a CRM field or makes a new one required, and the integration starts rejecting leads. Here is an example for a local service business:",
          table({
            caption: "Example field contract for a service inquiry form",
            columns: ["Field", "Required?", "Validation", "CRM destination", "Retention"],
            rows: [
              ["Name", "Yes", "Not empty; accept any characters, including accents and apostrophes", "Contact: full name", "While the inquiry is open, then the period in your privacy policy"],
              ["Email", "Yes, unless phone is given", "Format check in the browser and again on the server", "Contact: email; used to match an existing contact", "As for name"],
              ["Phone", "Optional", "Digits, spaces, brackets, dashes and + only; no forced format", "Contact: phone", "As for name"],
              ["Service", "Yes", "One of the services listed on the site", "Lead: service; drives routing", "Kept with the lead record"],
              ["Message", "Yes", "Length limit; stored as plain text", "Lead: notes", "Trimmed or deleted when the lead closes, per your policy"],
              ["Consent to contact", "Yes", "Unticked until the visitor ticks it", "Lead: consent flag, with date and form name", "As long as the record exists"],
              ["Source and landing page", "Added automatically", "Generated by the site; no personal data", "Lead: source fields", "Kept for reporting"],
              ["Spam trap", "Must be empty", "Hidden from people, so only bots fill it", "Not stored", "Not applicable"],
            ],
            note: "Retention periods are yours to decide and publish; the entries above are placeholders, not recommendations for your business.",
          }),
        ],
      },
      {
        heading: "Privacy: collect less, map exactly, keep keys on the server",
        blocks: [
          "Connecting a form to a CRM creates new places where personal information is stored, copied and accessed. The privacy work is mostly about restraint.",
          ul([
            "**Collect less.** Every field needs a reason tied to the inquiry. Limiting collection to identified purposes is one of PIPEDA's ten [fair information principles](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/).",
            "**Map exactly.** Write down where each field goes. Do not copy the whole submission into every connected tool just in case; each copy is another place to secure and later delete.",
            "**Set retention.** Decide how long you keep leads that never became customers, then delete or anonymize them on a schedule.",
            "**Keep keys off the page.** CRM keys and tokens belong on your server, never in browser code, where anyone can read them. Our own forms send to our own server, and no CRM credential appears in the page.",
            "**Make consent meaningful.** Say next to the form what you will do with the details, in plain words. The Privacy Commissioner's [meaningful consent guidelines](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/) ask organizations to put the key elements, starting with what is collected, up front.",
            "**Limit access.** Give CRM access only to people who follow up leads, turn on two-factor sign-in, and remove former staff promptly. The Cyber Centre's [baseline controls](https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations) recommend two-factor authentication wherever possible.",
            "**Keep personal data out of analytics.** Google's [policy on personally identifiable information](https://support.google.com/analytics/answer/6366371?hl=en) does not allow names, emails or phone numbers in Analytics. Record that a form was sent, not what it said.",
          ]),
          "If you add a chatbot that asks for contact details, treat it as another form: the same field contract, consent wording and failure plan. Our guide to [AI chatbots for small-business websites](/blog/ai-chatbot-small-business-website-guide) covers when one is worth adding.",
        ],
      },
      {
        heading: "Plan for the failures that actually happen",
        blocks: [
          "The safest pattern is simple: save the lead on your own server first, confirm to the visitor, then hand it to the CRM. If the CRM step fails, you still have the lead and a record of what to resend.",
          table({
            caption: "Common failure modes and how to handle them",
            columns: ["Failure", "What the visitor sees", "Who is alerted", "Recovery"],
            rows: [
              ["Expired or revoked CRM token", "Normal success, because your server saved the lead", "The owner or developer, by an error alert", "Renew the token and resend the queued leads"],
              ["CRM rejects a field (renamed, newly required, too long)", "Normal success, for the same reason", "The developer, with the field name in the log and no personal data", "Fix the mapping, resend, update the field contract"],
              ["Duplicate submission", "One success message; the button is disabled while sending", "No one, if duplicates are matched automatically", "Match on email within a short time window and merge rather than delete"],
              ["Timeout between browser and server", "'Your request was not sent', with a phone or email alternative", "No one automatically", "Let the visitor retry; make the server safe to receive the same request twice"],
              ["Spam", "Normal success, so bots learn nothing", "No one, unless volume spikes", "Hidden trap field, server-side checks and a Spam status; review that list weekly for real people"],
            ],
          }),
        ],
      },
      {
        heading: "Test with a labelled lead, then archive it",
        blocks: [
          steps([
            {
              title: "Label it clearly",
              body: "Use a name no one could mistake for a customer, such as 'TEST LEAD – form check', and an inbox you control. Our admin portal leaves out every lead whose name starts with 'TEST LEAD' from its totals, so checks never inflate reports.",
            },
            { title: "Submit from the live site", body: "Use a phone on mobile data rather than the office network, so you test the route customers use." },
            {
              title: "Confirm every destination",
              body: "The CRM record and each mapped field, the routing rule (right person or queue), the staff notification, any auto-reply, and the analytics event if you accepted analytics.",
            },
            {
              title: "Break it on purpose",
              body: "Fill in the form, turn off the network, then submit. The visitor should see a 'not sent' message and another way to reach you.",
            },
            {
              title: "Archive it",
              body: "Move the test lead to an archived or test status and note the date in your log. Deleting it silently makes the next reconciliation harder to explain.",
            },
          ]),
        ],
      },
      {
        heading: "Reconcile three counts once a month",
        blocks: [
          "Take the same calendar month in three places: the submissions your server stored, the leads in the CRM, and the lead events in analytics.",
          table({
            caption: "Monthly lead reconciliation",
            columns: ["Comparison", "Expected", "Investigate if"],
            rows: [
              ["Server submissions vs CRM leads", "Equal, after removing spam and test leads", "There is any gap; a missing lead is a failed hand-off"],
              ["CRM leads vs analytics lead events", "Analytics lower, because only visitors who accepted analytics are counted", "Analytics is higher (duplicate events or a forgotten test) or the gap changes sharply"],
              ["Leads by source vs marketing activity", "Roughly follows where you spent time or money", "A source that should produce leads shows none; check its link and form"],
            ],
            note: "On this site the analytics count is expected to be lower than the admin portal's, for exactly that reason: the lead event only fires for visitors who chose 'Accept analytics'.",
          }),
        ],
      },
      {
        heading: "Getting it built",
        blocks: [
          "For the front half of this journey, see [contact forms that attract qualified leads](/blog/contact-form-conversion-lead-quality) and [why a business website might not be generating leads](/blog/why-business-website-not-generating-leads).",
          "MSPixelPulse connects forms to CRMs and spreadsheets, when they offer a supported way to receive data, as part of [business process automation](/services/business-automation). Private admin areas like our own lead pipeline come under [client portal development](/services/client-portal-development), and the forms themselves are built in [React](/services/react-development) or on your existing platform. To see a cleaner inquiry path for your business, request a [free website demo](/free-website-demo?ref=blog:website-form-crm-lead-routing).",
        ],
        links: [
          { label: "Business process automation", to: "/services/business-automation" },
          { label: "Client portal development", to: "/services/client-portal-development" },
        ],
      },
    ],
  },
  {
    slug: "accessible-online-store-product-cart-checkout",
    title: "Accessible Online Stores: Product, Cart, and Checkout Basics",
    category: "E-commerce Accessibility",
    pillar: "Platforms & Growth",
    tags: ["E-commerce accessibility", "Checkout", "WCAG"],
    readingTime: "5 min read",
    excerpt: "Product, cart and checkout components mapped to WCAG success criteria, with a 15-minute purchase test and what to ask third-party vendors.",
    seoTitle: "Accessible Online Store Checklist: WCAG Product, Cart, Checkout",
    metaDescription: "An accessible online store checklist for Ontario retailers: product, cart and checkout checks mapped to WCAG, plus a 15-minute purchase test.",
    resourceKeys: ["wcag", "waiForms", "waiImages", "ontarioAccessibility"],
    updatedAt: "2026-12-15",
    extraResources: [sources.wcagStatusMessages, sources.wcagTargetSize],
    sections: [
      {
        heading: "Accessibility covers the whole purchase",
        blocks: [
          "An accessible home page does not help a shopper whose size option has no label, whose cart updates silently, or whose payment field traps the keyboard. The checks below follow the order of a purchase, from product page to confirmation, and name the WCAG success criterion behind each one.",
          "Ontario's website rule names WCAG 2.0 Level AA. MSPixelPulse tests against that level and treats newer WCAG 2.1 and 2.2 criteria as recommendations. They are marked in the table, because they matter to shoppers even where the rule does not require them.",
        ],
      },
      {
        heading: "Store components mapped to WCAG",
        blocks: [
          table({
            caption: "Component checks and the WCAG criteria behind them",
            columns: ["Component", "What to check", "WCAG criterion (level, version)"],
            rows: [
              ["Variant selectors", "Each option group (size, colour, length) has a visible label and is grouped; the selected option is announced; unavailable options say so in text", "1.3.1 Info and Relationships (A, 2.0); 3.3.2 Labels or Instructions (A, 2.0); 4.1.2 Name, Role, Value (A, 2.0)"],
              ["Sale, stock and sold-out states", "Shown in words, or an icon with text, not by colour or a strikethrough alone", "1.4.1 Use of Color (A, 2.0)"],
              ["Product gallery", "Each image has useful alt text; thumbnails and arrows work with a keyboard", "1.1.1 Non-text Content (A, 2.0); 2.1.1 Keyboard (A, 2.0)"],
              ["Add to cart and the cart count", "A status message such as '3 items in cart' is announced without moving focus", "4.1.3 Status Messages (AA, 2.1)"],
              ["Quantity and remove buttons", "Targets at least 24 by 24 CSS pixels, or spaced so they do not crowd each other", "2.5.8 Target Size (Minimum) (AA, 2.2)"],
              ["Cart drawer", "Opens as a dialog: focus moves in, stays inside while open, closes with Escape and returns to the cart button", "2.4.3 Focus Order (A, 2.0); 2.1.2 No Keyboard Trap (A, 2.0)"],
              ["Checkout errors", "Each error names the field and the fix, and the shopper can review the order before paying", "3.3.1 Error Identification (A, 2.0); 3.3.3 Error Suggestion (AA, 2.0); 3.3.4 Error Prevention (Legal, Financial, Data) (AA, 2.0)"],
              ["Address and contact fields", "Correct autocomplete values, so browsers can fill name, email, address and postal code", "1.3.5 Identify Input Purpose (AA, 2.1)"],
              ["Session and cart timeouts", "A warning before a checkout session expires, with a way to extend it", "2.2.1 Timing Adjustable (A, 2.0)"],
            ],
            note: "Criterion names and levels from W3C WCAG 2.2, checked 15 December 2026. Rows marked 2.1 or 2.2 are recommendations beyond Ontario's WCAG 2.0 Level AA requirement.",
          }),
          "On the cart drawer: a dialog that keeps focus inside while it is open is the expected pattern. 'No keyboard trap' means the shopper can always leave it with the keyboard, by Escape or a close button, and land back where they started.",
          "Product photos need care of their own. Alt text should describe what the shopper needs in order to choose, such as colour, texture or what is in the box, not repeat the product name. [Writing alt text for business website images](/blog/alt-text-local-business-website-images) covers the details.",
        ],
      },
      {
        heading: "What we built into our store demos",
        blocks: [
          "These are MSPixelPulse agency demos and concepts, not client stores, and none takes payments. Their case studies describe accessibility considerations, not a conformance level.",
          ul([
            "**[Bloom by Maryam](/projects/bloom-by-maryam-flower-boutique)** (industry concept): the cart link announces its item count, wishlist buttons name the product they save, and the decorative petal animation is hidden from screen readers. The six-control filter bar reflows to two columns below 1080 pixels and one below 680, so each control keeps a usable width.",
            "**[Yemi Hair Affordables](/projects/yemi-hair-affordables)** (agency demo): the menu, cart drawer and quick-view panel are dialogs that keep keyboard focus inside while open. Form fields have labels and flag invalid entries, and a required checkbox confirms that the order request does not complete a payment.",
            "**[SAVORA Kitchen & Table](/projects/savora-kitchen-table)** (agency demo): the dish customiser is a labelled dialog that closes with Escape, and the case study says plainly that no conformance level is claimed.",
          ]),
          "How a focus-keeping menu should behave, step by step, is in the [keyboard-accessible mobile menu checklist](/blog/keyboard-accessible-mobile-menu-checklist).",
        ],
      },
      {
        heading: "A 15-minute purchase test",
        blocks: [
          "Run this on your own store before and after any theme, app or payment change. Use one real product that has options.",
          steps([
            {
              title: "Keyboard only (5 minutes)",
              body: "Put the mouse away. Tab from the home page to a product, choose an option, add it to the cart, open the cart, change the quantity and reach the payment step. Note anywhere focus disappears, jumps backwards or cannot get out.",
            },
            {
              title: "Screen reader (5 minutes)",
              body: "Repeat with VoiceOver on a Mac or iPhone, or NVDA on Windows. Listen for the product name, price and selected option, the cart count after adding, and every error message at checkout.",
            },
            {
              title: "Zoom and reflow (5 minutes)",
              body: "Zoom the browser to 200% and check nothing is cut off. Then narrow the window to 320 CSS pixels (WCAG 1.4.10 Reflow, AA, 2.1): the cart, totals and checkout should fit without scrolling sideways.",
            },
          ]),
          "Write down each failure with the page, the step and what happened. That list is the start of a fix plan, and it is far more useful than an automated score.",
        ],
      },
      {
        heading: "Payment iframes, address lookup and widgets",
        blocks: [
          "Much of a checkout is not your own code: the payment fields, an address lookup, a review widget, a chat bubble. Shoppers experience them as your store all the same.",
          checklist([
            "Ask the vendor for an accessibility conformance report and which WCAG version it covers.",
            "Test the component inside your own checkout with a keyboard and a screen reader, not only on the vendor's demo page.",
            "Check that chat and review widgets do not cover the pay button at 200% zoom or on a phone.",
            "Prefer vendors that let you set your own labels and error text.",
          ], "For every third-party component"),
          "An overlay toolbar does not fix any of this. MSPixelPulse's approach is fixes, not overlays: the barriers are in the underlying labels, focus order and keyboard behaviour, so repairs are made in the store's own code and content.",
        ],
      },
      {
        heading: "Who must comply in Ontario",
        blocks: [
          "According to ontario.ca, as summarised on our accessibility service page, the website requirement applies to designated public sector organizations and to businesses and non-profits with 50 or more employees. Smaller businesses are not covered by the website requirement, although an accessible store still serves their customers. This is general information, not legal advice.",
          "If you are buying an audit or a new store, the [AODA and WCAG procurement checklist](/blog/aoda-wcag-website-procurement-checklist) lists what to ask for in writing.",
        ],
      },
      {
        heading: "Next step",
        blocks: [
          "MSPixelPulse [website accessibility](/services/website-accessibility) audits are quoted after a scope call, because the price depends on how many pages, templates and forms are tested. Small approved fixes are billed at $25 CAD per hour.",
          "Still choosing a platform? Put accessibility into the comparison: [Shopify vs WooCommerce vs a custom store](/blog/ecommerce-platform-choice-canada). For what the checkout must show about price, delivery and returns, see the [checkout trust checklist](/blog/checkout-trust-canadian-online-store).",
        ],
      },
    ],
  },
  {
    slug: "woocommerce-maintenance-small-business-store",
    title: "WooCommerce Maintenance for a Small Business Store",
    category: "E-commerce Maintenance",
    pillar: "Platforms & Growth",
    tags: ["WooCommerce", "Website maintenance", "Online store"],
    readingTime: "9 min read",
    excerpt: "Protect product, checkout, payment, shipping, email, backups, updates, security, speed, and recovery with a staged maintenance routine.",
    seoTitle: "WooCommerce Maintenance for Small Business Stores",
    metaDescription: "Maintain a WooCommerce store with staged updates, backups, checkout tests, payment, shipping, email, security, performance, monitoring, and recovery ownership.",
    openingHeading: "A store update affects revenue and customer data",
    challenge: "WordPress core, WooCommerce, the theme, payment, shipping, tax, email, security, analytics, and custom extensions can change independently. Updating directly in production without a backup or transaction test can break the most valuable customer path.",
    priorities: ["Maintain tested backups of files, database, configuration, and recovery access.", "Review updates, compatibility, changelogs, and known issues before production.", "Test products, cart, checkout, payment, email, account, refund, and webhook flows.", "Monitor security, performance, errors, uptime, certificates, domain, and provider status."],
    steps: [{ title: "Build a staging routine", body: "Clone safely, protect private data, apply updates, and run a documented transaction checklist." }, { title: "Release with rollback", body: "Schedule change windows, preserve backups, monitor logs, and define a reversal point." }, { title: "Review monthly health", body: "Remove unused extensions, verify ownership, test recovery, and prioritize performance or accessibility debt." }],
    measurement: "Track failed transactions, checkout errors, update incidents, vulnerabilities, recovery time, page speed, email delivery, support volume, and maintenance effort.",
    nextStep: "Assign one accountable owner for platform care and document what the hosting provider, developer, business team, and payment vendors each handle.",
    resourceKeys: ["webSecurity", "pageSpeed", "ecommerce"],
    updatedAt: "2026-12-13",
    extraSections: [
      {
        heading: "A monthly WooCommerce care routine",
        blocks: [
          "Most small stores do not need daily attention, but they do need the same checks every month, done in the same order, by someone who writes down what they found. This routine fits in one or two hours for a typical catalogue of a few hundred products.",
          table({
            caption: "One month of WooCommerce maintenance",
            columns: ["Check", "How", "Why it matters"],
            rows: [
              ["Backup before anything else", "Confirm last night's backup finished and includes the database and uploads", "Orders and customer accounts live in the database, not in the theme files"],
              ["Updates on a staging copy", "Update WordPress, WooCommerce, the theme and plugins on a copy first", "Payment and shipping extensions often depend on a specific WooCommerce version"],
              ["A real test order", "Place an order with a test payment method, then refund it", "Proves cart, checkout, emails and the payment connection still work together"],
              ["Order and stock emails", "Check that customer receipts and admin notifications arrive and are not in spam", "A store can take orders for days before anyone notices nobody was told"],
              ["Speed on a phone", "Load the home page, a category and a product page on a mobile connection", "Plugins and large product photos add weight month by month"],
              ["Unused extensions", "Deactivate and remove plugins nobody can explain", "Every extra plugin is another update and another way in"],
            ],
          }),
          "If you would rather hand this to someone, MSPixelPulse [maintains WooCommerce and WordPress stores](/services/website-maintenance) for businesses across Toronto, Mississauga, Brampton, the GTA and Canada remotely, at a published hourly rate and with a short written report after each session. Larger store changes, such as a new payment provider or a redesign, belong under [e-commerce development](/services/ecommerce-development) and are quoted separately.",
        ],
      },
    ],
    journeyLinks: [
      { label: "Website maintenance and support from MSPixelPulse", to: "/services/website-maintenance" },
      { label: "See the published maintenance rate", to: "/pricing" },
    ],
    finalCta: maintenanceQuoteCta("woocommerce-maintenance-small-business-store"),
  },
];
const performancePosts = [
  {
    slug: "website-performance-budget-before-redesign",
    title: "Set a Website Performance Budget Before the Redesign",
    category: "Performance Planning",
    pillar: "Performance & Care",
    tags: ["Performance budget", "Website redesign", "Core Web Vitals"],
    readingTime: "6 min read",
    excerpt: "A performance budget a redesign can be held to, with lab numbers from our own site, a template by page type, a way to enforce it, and what lab and field data mean for a small site.",
    seoTitle: "Website Performance Budget Before a Redesign",
    metaDescription: "A performance budget a redesign can be held to: page-type targets for LCP, INP and CLS, resource limits, an exceptions log, and lab numbers from our own site.",
    resourceKeys: ["coreWebVitals", "pageSpeed"],
    updatedAt: "2026-12-15",
    extraResources: [sources.webDevPerformanceBudgets, sources.webDevLabField, sources.searchConsoleCwvReport],
    sections: [
      {
        heading: "Performance is easier to protect than to rescue",
        blocks: [
          "A redesign is when speed is usually lost: bigger photos, a background video, a second font, a chat widget, three new tracking tags. Each choice looks small in a design review. Together they produce a page that someone then has to optimize, often after launch, when changing the design is expensive.",
          "A performance budget turns 'keep it fast' into numbers that the design, the content and every new tool have to fit inside, agreed before anyone opens a design file. This guide shows our own numbers, a template by page type, how to enforce it, and how to read lab and field data on a small site.",
        ],
      },
      {
        heading: "Our own numbers, and what changed",
        blocks: [
          "In December 2026 we reworked parts of this site with performance as the brief. The figures below are **lab data**: Lighthouse on the production site, median of three runs, 13 December 2026. They are not measurements from real visitors; this site has no field (Chrome UX Report) data yet.",
          table({
            caption: "Lighthouse lab results, mobile, 13 December 2026",
            columns: ["Page", "Mobile performance score", "Mobile LCP (lab)", "Note"],
            rows: [
              ["Home page", "97", "2.28 s", "Desktop score 100"],
              ["Blog index", "97, up from 77 before the changes", "2.30 s", "The one before-and-after figure we quote"],
              ["Free website demo page", "95", "2.44 s", "Within the 2.5 s LCP target"],
              ["Website maintenance service page", "92", "2.90 s", "Over the 2.5 s LCP target"],
              ["A long local SEO guide", "91", "3.19 s", "Over the 2.5 s LCP target"],
            ],
            note: "Accessibility, best practices and SEO scored 100 on every page tested, and lab Cumulative Layout Shift was at most 0.034. Lab scores are diagnostics, not a promise of rankings.",
          }),
          "What changed, across two releases:",
          ul([
            "**Static heroes.** The home and blog heroes are written into the prerendered HTML, so the main image can paint before the JavaScript arrives.",
            "**Video on demand.** Players download no video until pressed and prepare their sources only near the viewport; the hero loop waits until the page has loaded.",
            "**Smaller posters on small screens.** Every video poster has 480, 720 and 960 pixel copies, and a test fails if one is missing.",
            "**Less JavaScript.** The main JavaScript is 39% smaller, and the blog loads only the article being read rather than the whole library.",
            "**Leaner CSS.** 359 unused CSS rules were removed.",
            "**Lighter effects on weaker devices.** Cosmetic effects such as background blur are dropped on low-power devices; content and features are unchanged.",
          ]),
          "The useful lesson is in the last two rows of the table: even after the work, two of these pages miss the 2.5-second LCP target in the lab. A budget makes that visible instead of letting a good home-page score hide it.",
        ],
      },
      {
        heading: "A budget template by page type",
        blocks: [
          "Take metric targets from Google's published 'good' thresholds on [web.dev](https://web.dev/articles/vitals): LCP 2.5 seconds or less, INP 200 milliseconds or less and CLS 0.1 or less, at the 75th percentile of real visits. Take resource limits from your own measurements: start each at the lightest current page of that type, then tighten.",
          table({
            caption: "Performance budget by page type",
            columns: ["Page type", "Metrics", "JavaScript", "Images", "Fonts", "Third-party scripts"],
            rows: [
              ["Home", "LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1", "No more than today; anything added means something removed", "One hero image, sized per screen and never lazy-loaded", "One or two self-hosted files with a matched fallback", "None before consent"],
              ["Service page", "As home", "As home or less", "Hero plus a few supporting images, lazy-loaded below the fold", "As home", "None before consent; a booking tool only on a booking page"],
              ["Article", "As home", "Only the article's own code", "Images at display size with width and height set", "As home", "None; video and other embeds load on click"],
              ["Gallery or portfolio", "As home, watching CLS closely", "Viewer code loaded when first opened", "Grid-sized thumbnails; full size on demand", "As home", "None"],
              ["Contact or booking", "As home; INP matters most", "Form and validation code only", "Minimal", "As home", "A scheduler or map here only, if at all"],
            ],
            note: "Kilobyte limits are yours to set from your baseline. web.dev's [Performance budgets 101](https://web.dev/articles/performance-budgets-101) explains quantity-based and user-centric budgets with worked examples.",
          }),
          "Write each line so anyone can check it. 'Service pages: one font file, no third-party script before consent, lab LCP at or under 2.5 seconds on the mobile profile' can be tested by a designer, a developer or the owner. 'Keep images small' cannot, so it will not survive the first deadline.",
        ],
      },
      {
        heading: "Enforce it: who checks, when, and what happens on a miss",
        blocks: [
          table({
            caption: "Budget checkpoints",
            columns: ["When", "Who", "Check"],
            rows: [
              ["Design review", "Designer and developer", "Count fonts, hero media and widgets against the budget before the design is approved"],
              ["Before launch", "Developer", "Lighthouse on each page type, mobile, median of three runs; record the numbers"],
              ["Any new tool or tag", "Business owner and developer", "Add it to the [third-party script inventory](/blog/third-party-script-audit-small-business) with an owner and a cost"],
              ["Monthly after launch", "Whoever maintains the site", "Re-test two page types; check Search Console's Core Web Vitals report once it has data"],
            ],
          }),
          "Misses go in an **exceptions log**: page, metric, measured value, reason, who approved it and a review date. 'Booking page loads the scheduler, lab LCP 2.8 s, accepted until the vendor's lighter embed is available, review in March' is a useful entry. 'Raised the limit', with no reason, is not.",
          callout("Automated checks help, but people decide", "A build check can fail a release that adds too much JavaScript. It cannot decide whether a new video is worth its cost. The exceptions log is where that judgment is written down, so the next person can see why."),
        ],
      },
      {
        heading: "Lab data and field data, for a small site",
        blocks: [
          "Lab tools such as Lighthouse load a page once on a simulated device and network. Field data comes from real Chrome users and is what Google's Core Web Vitals assessment uses. web.dev explains [why the two can differ](https://web.dev/articles/lab-and-field-data-differences).",
          ul([
            "Small sites often have no field data at all. Until there are enough real visits, Search Console's Core Web Vitals report shows 'No data available'. That is where this site is today.",
            "Without field data, use lab results as the gate, test on a real mid-range phone, and record numbers for the same pages each time so you can compare.",
            "Lab results vary from run to run. Take the median of at least three runs with the same tool settings, as we did above, before deciding that a change helped or hurt.",
            "When field data arrives, it wins: set the budget against the 75th percentile it reports.",
            "Neither kind of score is a ranking promise. Speed helps visitors; it is one factor among many in search.",
          ]),
          "For the metrics themselves see [Core Web Vitals for small business websites](/blog/core-web-vitals-small-business-websites); for heavy images, the [image optimization guide](/blog/website-image-optimization-guide); for slow taps, [Interaction to Next Paint](/blog/interaction-to-next-paint-business-website); and for the wider project, the [website redesign checklist](/blog/website-redesign-checklist-small-business).",
        ],
      },
      {
        heading: "Building it into your project",
        blocks: [
          "Accessibility and performance improvements, including lighter images and fewer blocking scripts, are part of a [website redesign](/services/website-redesign) with MSPixelPulse; keeping the budget after launch belongs to [website maintenance](/services/website-maintenance). To see a fast direction for your site before you commit, request a [free website demo](/free-website-demo?ref=blog:website-performance-budget-before-redesign).",
        ],
        links: [
          { label: "Website redesign", to: "/services/website-redesign" },
          { label: "Website maintenance", to: "/services/website-maintenance" },
        ],
      },
    ],
  },
  {
    slug: "interaction-to-next-paint-business-website",
    title: "Interaction to Next Paint for Business Websites: A Plain-English Guide",
    category: "Core Web Vitals",
    pillar: "Performance & Care",
    tags: ["INP", "Website responsiveness", "JavaScript"],
    readingTime: "5 min read",
    excerpt: "Find and fix slow taps on menus, filters, forms and consent banners: measuring INP without field data, its three phases, techniques from our own code, and a component checklist.",
    seoTitle: "Improve INP: Fix Slow Taps on a Business Website",
    metaDescription: "Find and fix slow taps on menus, filters, forms and cookie banners: measure INP without field data, learn its three phases and work through a checklist.",
    resourceKeys: ["coreWebVitals", "pageSpeed"],
    updatedAt: "2026-12-15",
    extraResources: [sources.webDevInp, sources.webDevOptimizeInp, sources.devtoolsPerformance, sources.searchConsoleCwvReport],
    sections: [
      {
        heading: "A page can load quickly and still feel slow when used",
        blocks: [
          "Interaction to Next Paint (INP) measures how long a page takes to show a visible response after a tap, click or key press. It is the Core Web Vital people notice without knowing its name: the menu that opens a beat late, the filter that freezes while you type, the Accept button that seems to do nothing.",
          "This guide covers how to measure INP on a small site, where the delay comes from, techniques we use in our own code, and a checklist for the components most business sites have. The thresholds themselves are in our [Core Web Vitals guide](/blog/core-web-vitals-small-business-websites).",
        ],
      },
      {
        heading: "Measuring INP when you have no field data",
        blocks: [
          "INP is a field metric, collected from real visitors. web.dev notes that a page's INP is its longest interaction, ignoring outliers, so one slow menu can define the whole page. Many small sites do not have enough Chrome traffic for field data, so Search Console's [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520?hl=en) shows 'No data available' and PageSpeed Insights shows lab results only. You can still find slow interactions yourself.",
          steps([
            {
              title: "Use live metrics",
              body: "Open Chrome DevTools and the Performance panel. The live metrics screen shows INP for your own clicks and taps as you use the page, and keeps a list of each interaction.",
            },
            {
              title: "Slow your computer down",
              body: "Turn on CPU throttling so a laptop behaves more like a mid-range phone. Slow interactions that hide on a fast machine will show.",
            },
            {
              title: "Record one interaction",
              body: "Start a recording, open the menu or apply a filter, then stop. Find it on the Interactions track and look at the long tasks beneath it.",
            },
            {
              title: "Treat TBT as a hint",
              body: "Lighthouse cannot press your buttons, but its Total Blocking Time shows how busy the main thread is while the page loads. web.dev describes TBT as a reasonable proxy for INP, not a substitute.",
            },
            { title: "Try a real phone", body: "A mid-range Android phone on mobile data is a better judge than any emulator." },
          ]),
          "Write down each slow interaction: the page, the control, the device and which phase took longest. That note is what you test against after the fix.",
        ],
      },
      {
        heading: "The three parts of every interaction",
        blocks: [
          "web.dev's [INP article](https://web.dev/articles/inp) splits each interaction into three phases. Knowing which phase is slow tells you where to look.",
          table({
            caption: "INP phases, common causes and fixes",
            columns: ["Phase", "What is happening", "Common cause on business sites", "Typical fix"],
            rows: [
              ["Input delay", "The tap waits because the main thread is busy with something else", "Analytics, chat or plugin scripts still starting up; a page doing heavy work just after load", "Load fewer scripts, later; break long start-up work into smaller pieces"],
              ["Processing duration", "Your event handlers run", "A filter recalculating and redrawing a long list on every keystroke; a form validating everything at once", "Do less in the handler, update what the visitor sees first, defer the rest"],
              ["Presentation delay", "The browser works out the layout and paints the new frame", "Opening a menu that makes the whole page re-layout; very large pages", "Smaller pages, simpler layout changes, animations that only move or fade elements"],
            ],
            note: "web.dev's [Optimize INP guide](https://web.dev/articles/optimize-inp) recommends yielding to the main thread after the visible update, so the screen responds before non-urgent work runs.",
          }),
          h3("A worked example: a service filter"),
          "Say a service page lists a few dozen treatments with category buttons, and tapping 'Facials' feels sticky. A trace shows one long task under the tap: the handler filters the list, redraws every card and sends an analytics event before the browser can paint. The fix, in order: show the button as pressed and the filtered cards first, send the analytics event after yielding, and if the list is long, show fewer cards at once with a 'Show more' button.",
        ],
      },
      {
        heading: "Techniques from this site's code",
        blocks: [
          ul([
            "**Search that keeps up with typing.** The guide library on our blog uses React's useDeferredValue for its search box. The field updates the moment you type, and the filtered list catches up a moment later instead of blocking each keystroke.",
            "**Non-essential sections load when the browser is idle.** On the home and service pages, below-the-fold sections wait until about a second and a half after the page has loaded and the browser is idle, or until the first scroll, so their code is not competing with a visitor's first taps.",
            "**Video work kept off the critical moment.** The hero video is attached in an idle callback after load, and other players and below-the-fold extras attach only when an IntersectionObserver reports them near the viewport.",
            "**No analytics before consent.** The analytics script loads only after 'Accept analytics', so it is not competing with the banner itself; the [privacy-friendly analytics guide](/blog/privacy-friendly-analytics-cookie-consent-canada) explains the setup.",
            "**Less JavaScript overall.** Our main JavaScript is 39% smaller after recent work, and the blog loads only the article being read; the [performance budget guide](/blog/website-performance-budget-before-redesign) has the details.",
          ]),
        ],
      },
      {
        heading: "A component checklist",
        blocks: [
          checklist([
            "**Mobile menu:** a visible change on the first tap, no re-layout of the whole page when it opens, and focus moved into the menu. The [keyboard-accessible menu checklist](/blog/keyboard-accessible-mobile-menu-checklist) covers the rest.",
            "**Filters and search:** the input responds at once and results follow; long lists are paged or shortened.",
            "**Accordions and FAQs:** the answers are already in the page, so opening one is a style change, not a download.",
            "**Consent banner:** both choices respond instantly, and anything loaded after 'Accept' starts after the banner has closed.",
            "**Forms:** validate the field that changed, not the whole form on every keystroke, and show 'Sending…' immediately on submit.",
            "**Booking widget:** loaded on the booking page only; if it stays sluggish, link to the vendor's booking page instead.",
            "**Chat widget:** the full widget loads on the first tap of a chat button, not on every page view.",
          ], "Check each component with throttling on"),
          h3("WordPress sites"),
          "On WordPress, slow interactions usually come from page-builder scripts and plugins that run on every page: sliders, animation libraries, pop-ups and several analytics tools at once. Record an interaction, look for plugin files among the long tasks, then use the [WordPress plugin audit](/blog/wordpress-plugin-audit-small-business) and the [third-party script audit](/blog/third-party-script-audit-small-business) to decide what stays.",
          "Content that jumps while it loads is a different metric with its own fixes; see the [Cumulative Layout Shift checklist](/blog/cumulative-layout-shift-small-business-site).",
        ],
      },
      {
        heading: "Getting slow taps fixed",
        blocks: [
          "Reworking interactive components in custom code is part of [React development](/services/react-development) with MSPixelPulse. On an existing site, tracing and fixing slow interactions fits within [website maintenance](/services/website-maintenance) at $25 CAD per approved hour. To see a fast, responsive direction for your business first, request a [free website demo](/free-website-demo?ref=blog:interaction-to-next-paint-business-website).",
        ],
        links: [
          { label: "React development", to: "/services/react-development" },
          { label: "Website maintenance", to: "/services/website-maintenance" },
        ],
      },
    ],
  },
  {
    slug: "cumulative-layout-shift-small-business-site",
    title: "Cumulative Layout Shift Checklist for Small Business Websites",
    category: "Core Web Vitals",
    pillar: "Performance & Care",
    tags: ["CLS", "Layout stability", "Website UX"],
    readingTime: "7 min read",
    excerpt: "Reserve space for images, embeds, banners, fonts, ads, reviews, and dynamic messages so content and buttons do not move while customers read or tap.",
    seoTitle: "CLS Checklist for Small Business Websites",
    metaDescription: "Reduce Cumulative Layout Shift by reserving image and embed space, stabilizing fonts, banners, reviews, forms, dynamic messages, responsive media, and testing.",
    openingHeading: "Unexpected movement breaks trust and causes mistakes",
    challenge: "A late image, font, cookie banner, review widget, validation message, or promotion can push content after the visitor begins reading. On a phone, even a small shift can move the intended button and create an accidental tap.",
    priorities: ["Set explicit dimensions or aspect ratios for images, video, maps, and embeds.", "Reserve predictable space for banners, notices, validation, and asynchronous content.", "Use stable font loading and compatible fallbacks.", "Avoid inserting content above the current viewport unless the user requested it."],
    steps: [{ title: "Reproduce shifts", body: "Test cold loads, slow connections, consent states, form errors, embeds, and late personalized content." }, { title: "Identify the source", body: "Use layout-shift regions and component boundaries to trace movement." }, { title: "Stabilize the pattern", body: "Fix shared media, notification, card, and form components rather than one screenshot." }],
    measurement: "Review field and lab CLS, accidental clicks, form errors, visual regression results, and complaints. Test multiple viewport sizes because a stable desktop page can still shift on mobile.",
    nextStep: "Document space-reservation rules for content editors and third-party embeds before adding new media or promotional modules.",
    resourceKeys: ["coreWebVitals", "pageSpeed", "wcag"],
  },
  {
    slug: "third-party-script-audit-small-business",
    title: "Third-Party Script Audit for a Small Business Website",
    category: "Performance Audit",
    pillar: "Performance & Care",
    tags: ["Third-party scripts", "Website performance", "Privacy"],
    readingTime: "5 min read",
    excerpt: "A third-party script inventory you can finish in an afternoon, a lean example from this site, lighter alternatives for common widgets, and a safe way to remove what you do not need.",
    seoTitle: "Third-Party Script Audit for a Faster Business Site",
    metaDescription: "Inventory every third-party script on your site in an afternoon: a template, lighter options for maps, video and chat, and how to measure and remove safely.",
    resourceKeys: ["coreWebVitals", "pageSpeed", "privacyCanada"],
    updatedAt: "2026-12-15",
    extraResources: [sources.webDevThirdParty, sources.devtoolsNetwork, sources.devtoolsPerformance],
    sections: [
      {
        heading: "Every outside script is a decision someone made once",
        blocks: [
          "Analytics, a chat widget, a map, a review badge, an embedded video, a booking tool: each was added for a reason, often by someone who has since moved on. Each one adds downloads, work for the visitor's phone, and another company receiving information about your visitors. Over a few years they pile up, and nobody is sure which ones still matter.",
          "This guide gives you an inventory you can finish in an afternoon, a lean example to compare against, lighter alternatives for the usual widgets, the free tools that show what each script costs, and a removal procedure with a way back.",
        ],
      },
      {
        heading: "A lean example: what this site loads",
        blocks: [
          "We checked the raw HTML of the MSPixelPulse home page on 15 December 2026, which is what the server sends before any JavaScript runs.",
          ul([
            "**One script file, from our own domain.** The page loads a single module script from mspixelpulse.com. The only other script tags are a few inline lines that apply the saved light or dark theme before the page paints, and a block of structured data, which browsers do not run.",
            "**Self-hosted fonts.** The typeface is one variable font file served from our own domain, with a size-matched system font standing in while it loads. No font service is contacted.",
            "**No tag manager container.** Google Analytics 4 is the only script from another domain, and it is added only after a visitor accepts analytics; our [privacy-friendly analytics guide](/blog/privacy-friendly-analytics-cookie-consent-canada) explains how.",
            "**Speed measurement, served from our own domain.** On the live site, the app adds Vercel Speed Insights after the page loads. Its script comes from our own domain, it sets no cookies, and it reports public pages only, with query strings removed before anything is sent.",
            "**Self-hosted video.** Video files are served from our own domain. Click-to-play players download no video until pressed, and the decorative hero loop waits until the page has loaded.",
            "**A linked scheduler.** Our booking links open a hosted scheduler in a new tab, so its scripts never run on our pages.",
          ]),
          "The point is not that every site should look like this. It is that each item has an owner and a reason, which is what the inventory below is for.",
        ],
      },
      {
        heading: "The inventory template",
        blocks: [
          "Open a spreadsheet with these columns and add one row for each script or embed, including anything a plugin or tag manager adds.",
          table({
            caption: "Third-party script inventory columns",
            columns: ["Column", "What to write", "Example entry"],
            rows: [
              ["Script", "Its name as it appears in the Network panel", "Chat widget loader"],
              ["Provider", "The company behind it", "The chat vendor"],
              ["Purpose", "The customer task or business question it serves", "Answer pre-sales questions after hours"],
              ["Business owner", "The person who decides whether it stays", "Office manager"],
              ["Pages", "Where it loads; 'every page' is a warning sign", "Every page"],
              ["Data sent", "What leaves the visitor's browser", "Page address, device details, chat messages"],
              ["Consent category", "Essential, functional, analytics or advertising", "Functional"],
              ["Loading strategy", "Blocking, async, deferred, on interaction or after consent", "Async on every page view"],
              ["Cost", "Transfer size and main-thread time, from DevTools", "Measured on the home page with mobile throttling"],
              ["Review date", "When someone next checks it still earns its place", "Next spring"],
              ["Removal plan", "What replaces it and how to put it back", "A 'Chat with us' link; re-enable in plugin settings"],
            ],
          }),
          checklist([
            "View the page source and search for script tags and iframes.",
            "Open the Network panel with the third-party filter on (see below).",
            "List the tags in your tag manager, if you use one.",
            "Check plugin and app lists in WordPress, Shopify or your site builder.",
            "Look for embeds pasted into page content: maps, video, forms and review badges.",
          ], "Where to find them"),
        ],
      },
      {
        heading: "Lighter alternatives for common scripts",
        blocks: [
          table({
            caption: "Common widgets, lighter alternatives and the trade-off",
            columns: ["Script", "Lighter alternative", "Trade-off"],
            rows: [
              ["Map embed", "A static map image or a clear address block, linking to the map service", "No pan or zoom on your page; one tap opens the full map app"],
              ["Embedded video player", "A poster image with a play button that loads the player only when pressed", "The first play takes a moment longer; you need a good poster"],
              ["Chat widget", "A 'Chat with us' button that loads the widget only when tapped", "Automatic pop-up greetings stop, which many visitors will not miss"],
              ["Review widget", "A few short, genuine reviews quoted as text, with a link to the full profile", "Not live; someone updates the quotes, and each must be real and attributed"],
              ["Social media feed", "Links to your profiles, or a few chosen posts as images", "Not automatic, but feeds rarely help a visitor decide"],
              ["Several analytics or heatmap tools", "One analytics tool, set up well", "Fewer dashboards; usually no decision is lost"],
            ],
            note: "For whatever remains, load it only on the pages that need it, after consent where consent is needed, and with async or defer so it does not hold up the page, as web.dev's guide to [efficiently loading third-party JavaScript](https://web.dev/articles/efficiently-load-third-party-javascript) recommends.",
          }),
        ],
      },
      {
        heading: "Measure the cost with free tools",
        blocks: [
          steps([
            {
              title: "Network panel",
              body: "Open Chrome DevTools, tick 'Disable cache' and reload. Under More filters, choose 3rd-party requests to see only requests to other origins, then note each provider and its transfer size.",
            },
            {
              title: "Performance panel",
              body: "Record a page load with CPU throttling on. The Summary tab's 1st / 3rd party table lists transfer size and main-thread time by company, and 'Dim 3rd parties' makes your own code easier to separate.",
            },
            {
              title: "PageSpeed Insights",
              body: "Test the page on [PageSpeed Insights](https://pagespeed.web.dev/). Its lab diagnostics include third-party code, and if the site has enough Chrome visitors it also shows real-user data.",
            },
            {
              title: "Test without it",
              body: "Use request blocking in DevTools to block the script's domain and reload. If the page still does everything customers need, you have a removal candidate.",
            },
          ]),
          "Two related guides go further: what slow scripts do to taps and clicks is covered in [Interaction to Next Paint for business websites](/blog/interaction-to-next-paint-business-website), and how to set limits before a redesign adds more in [a performance budget before the redesign](/blog/website-performance-budget-before-redesign).",
        ],
      },
      {
        heading: "Remove safely, with a way back",
        blocks: [
          ol([
            "Confirm with the business owner on the inventory that nothing depends on the script: a report, an ad conversion, a staff workflow.",
            "Record exactly how to restore it: the tag, the plugin and version, or the setting, plus a backup if the platform allows it.",
            "Remove it on a staging copy first, or during a quiet period with someone watching.",
            "Check forms, booking, checkout and the cookie banner on a phone and a desktop.",
            "Watch for a week: errors, gaps in reports someone relies on, customer questions.",
            "Update the inventory with the date and who approved it. If you need to roll back, step 2 tells you how.",
          ]),
          "Fewer outside sources also make your [security headers](/blog/website-security-headers-form-spam-basics) simpler, because a content security policy has fewer domains to allow. And every script that receives visitor data is a disclosure to another organization, which is why the Privacy Commissioner's [guidance for businesses](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/) belongs in the review.",
        ],
      },
      {
        heading: "Getting help",
        blocks: [
          "A script review fits inside [website maintenance](/services/website-maintenance) speed work, billed at $25 CAD per approved hour. If the site is due for a rebuild, the inventory becomes part of the plan for a [website redesign](/services/website-redesign). To see a lighter direction for your own site first, request a [free website demo](/free-website-demo?ref=blog:third-party-script-audit-small-business).",
        ],
        links: [
          { label: "Website maintenance", to: "/services/website-maintenance" },
          { label: "Website redesign", to: "/services/website-redesign" },
        ],
      },
    ],
  },
  {
    slug: "wordpress-plugin-audit-small-business",
    title: "WordPress Plugin Audit Checklist for Small Businesses",
    relatedProject: "aimze-salon",
    category: "WordPress Care",
    pillar: "Performance & Care",
    tags: ["WordPress plugins", "Website maintenance", "Security"],
    readingTime: "9 min read",
    excerpt: "Review purpose, owner, updates, compatibility, security, performance, data access, licences, duplicates, and safe removal before the plugin stack grows risky.",
    seoTitle: "WordPress Plugin Audit Checklist for Small Business",
    metaDescription: "Audit WordPress plugins for purpose, ownership, updates, compatibility, security, performance, privacy, licences, duplicate functions, staging, and removal.",
    openingHeading: "Every plugin becomes part of the operating system",
    challenge: "A plugin can solve a useful problem quickly, but each one adds code, updates, settings, vendor access, and potential conflicts. Businesses often keep inactive, abandoned, duplicate, or unlicensed plugins because no one knows whether they are still needed.",
    priorities: ["Document the business purpose, owner, vendor, licence, data access, and pages affected.", "Check update history, compatibility, support status, known issues, and replacement risk.", "Measure performance and review overlapping features.", "Test deactivation and removal in staging with a verified backup."],
    steps: [{ title: "Inventory the stack", body: "Export active and inactive plugins, versions, owners, renewal dates, and dependencies." }, { title: "Classify risk", body: "Flag abandoned, vulnerable, duplicate, heavy, unowned, and unnecessary extensions." }, { title: "Reduce safely", body: "Back up, stage, deactivate, test, remove, monitor, and document the result." }],
    measurement: "Track plugin count by purpose, update lag, vulnerabilities, site errors, page speed, licence cost, maintenance time, and incidents. A lower count is useful only when required functionality remains reliable.",
    nextStep: "Create an approval rule for new plugins and prefer a maintained shared component or platform capability when it meets the same need safely.",
    resourceKeys: ["webSecurity", "pageSpeed", "privacyCanada"],
  },
  {
    slug: "website-backup-recovery-plan-small-business",
    title: "Website Backup and Recovery Plan for a Small Business",
    category: "Recovery Planning",
    pillar: "Performance & Care",
    tags: ["Website backups", "Disaster recovery", "Small business"],
    readingTime: "7 min read",
    excerpt: "What to back up on WordPress, WooCommerce, Moodle and static sites, how to set recovery targets, a 30-minute restore drill, and the accounts and privacy duties that come with backups.",
    seoTitle: "Small Business Website Backup and Recovery Plan",
    metaDescription: "A backup plan by platform (WordPress, WooCommerce, Moodle, static sites), recovery targets in plain words, and a 30-minute drill that proves a restore works.",
    resourceKeys: ["webSecurity", "privacyCanada"],
    finalCta: maintenanceQuoteCta("website-backup-recovery-plan-small-business"),
    updatedAt: "2026-12-15",
    extraResources: [sources.wordpressUpdating, sources.wordpressBackups, sources.moodleSiteBackup, sources.opcBreach],
    sections: [
      {
        heading: "A backup is only real once you have restored it",
        blocks: [
          "Most small businesses have some kind of backup. Fewer know what it contains, where it is kept, who can reach it, or whether it has ever been restored. When something breaks (a failed update, a compromised plugin, a hosting problem, an accidental delete), those are the questions that decide whether you are back in an hour or rebuilding from memory.",
          "This guide covers what to back up on each platform, recovery targets in plain words, a 30-minute restore drill, the accounts you need to control, and the privacy duties of keeping copies of customer data.",
        ],
      },
      {
        heading: "What to back up, platform by platform",
        blocks: [
          table({
            caption: "Backup plan by platform",
            columns: ["Platform", "What to back up", "How often", "Where", "Restore test"],
            rows: [
              ["WordPress", "The database (pages, posts, settings, users) and the files: uploads, themes, plugins and the configuration file, stored securely", "As often as content changes, and always before an update, as WordPress's own documentation advises", "Outside the hosting account, in storage the business controls", "Restore to a staging copy; check pages, media, forms and admin sign-in"],
              ["WooCommerce", "Everything a WordPress site needs, with extra attention to the database, where orders, customers and stock change all day", "Database more often than files, matched to how many orders you could re-enter by hand; always before updates", "As for WordPress, plus your payment provider's own records", "Restore to staging, check the latest orders are present, place a test order"],
              ["Moodle", "Three parts together: the database, the data directory of uploaded files, and the code with its plugins. Course backups are a useful extra, not a replacement", "Database and data directory at the same time so they match; always before an upgrade", "Off the server, with access limited to the people who restore", "Restore to a test site; open a course, a quiz and a recent submission"],
              ["Static or Git-deployed site", "The repository covers code and anything committed to it. Back up what lives elsewhere: form submissions, CMS content, media storage, environment settings", "Code with every commit; other data on its own schedule", "The Git host plus a second copy; exports from each data service", "Redeploy an earlier version to a preview; export and re-import a sample of records"],
            ],
            note: "A host's own snapshots are useful, but they usually sit with the same provider and account as the site. Keep at least one copy that a hosting problem or a locked account cannot reach.",
          }),
          h3("Two examples from our own work"),
          ul([
            "**A Moodle platform.** For the [Nexus Education LMS](/projects/nexus-education-private-school-lms), a client project, MSPixelPulse keeps a version-controlled Moodle 4.5 LTS codebase and Docker Compose environment with backup and restore scripts. A backup produces a database dump, archives of the application and file storage, a redacted copy of the configuration, a manifest and SHA-256 checksums, and restore refuses to run without an explicit confirmation.",
            "**A static site.** This website is the Git-deployed case: its code is in a repository and an earlier version can be redeployed. The inquiries it collects, though, are stored by a separate back-end service, so rolling back the code restores nothing about leads. A plan for a site like this has to name both.",
          ]),
        ],
      },
      {
        heading: "Recovery point and recovery time, in plain words",
        blocks: [
          "Two questions shape the whole plan. **Recovery point**: how much recent work could you afford to lose? If the last good backup is from last night, anything since (orders, form entries, edits) is gone. **Recovery time**: how long can the site be down before it really hurts? An hour, a day, a week?",
          table({
            caption: "Recovery worksheet",
            columns: ["Question", "Example answer for a small service business", "Your answer"],
            rows: [
              ["What changes on the site, and how often?", "A blog post each week; contact form entries most days", "Fill in"],
              ["How much of that could we lose without serious harm?", "A day of form entries, because each one is also emailed to us", "Fill in"],
              ["So, the longest gap allowed between backups (recovery point)", "24 hours", "Fill in"],
              ["How long can the site be down?", "Half a working day", "Fill in"],
              ["So, who restores it, and by when (recovery time)?", "Our developer, the same business day", "Fill in"],
              ["Where is the runbook if the website and email are both down?", "A printed copy, plus a shared folder outside the website's hosting", "Fill in"],
            ],
            note: "An online store answers differently: if orders arrive around the clock, a day-old backup can mean re-entering a day of orders by hand.",
          }),
        ],
      },
      {
        heading: "A 30-minute restore drill",
        blocks: [
          "Run this every few months, and after any change of host, backup tool or developer. Use a staging site or a local copy, never the live site.",
          steps([
            {
              title: "Minutes 0–5: find the backup",
              body: "Locate the latest backup without being told where it is. If that takes more than five minutes, write it down; it is your first finding.",
            },
            {
              title: "Minutes 5–15: restore somewhere safe",
              body: "Restore the database and files (or Moodle's data directory) to staging. Stop the copy from sending email and from being indexed, so customers are not contacted twice and search engines do not find it.",
            },
            {
              title: "Minutes 15–25: check that it works",
              body: "Open the home page, a service page and a recent post; sign in to the admin; submit the contact form. For a store, find the latest order. For Moodle, open a course and a recent submission.",
            },
            {
              title: "Minutes 25–30: record the result",
              body: "Note the backup's date, how long the restore took, what was missing and who did it. A dashboard tick saying 'backup complete' is not a test.",
            },
          ]),
          callout("If the drill fails", "That is the point of running it. Fix the gap (a missing folder, an expired login, a backup that left out the database) and run the drill again before calling the plan tested."),
        ],
      },
      {
        heading: "Who holds what",
        blocks: [
          "Backups do not help if nobody can sign in to use them. Keep a short, private record of each account the site depends on.",
          table({
            caption: "Accounts to record in the recovery plan",
            columns: ["Account", "Why it matters in an incident", "What to record"],
            rows: [
              ["Domain registrar", "Without it you cannot point the domain at a restored site", "Account owner (a business address, not a personal one), renewal date, two-factor method"],
              ["DNS", "Often at the registrar, sometimes elsewhere; needed to move hosts", "Provider and who can edit records"],
              ["Hosting", "Where the live site, and often the backups, sit", "Account owner, backup settings, support contact"],
              ["Business email", "Password resets for everything else arrive here", "Provider, administrator accounts, recovery method"],
              ["Backup storage", "The copy that survives a hosting problem", "Location, who can access it, how long copies are kept"],
            ],
          }),
          "Our [domain, DNS and business email ownership checklist](/blog/domain-dns-email-ownership-checklist) goes through each account in more detail.",
        ],
      },
      {
        heading: "What MSPixelPulse does before any update",
        blocks: [
          "On [website maintenance](/services/website-maintenance) work, updates are applied only after a backup is confirmed, and key pages and forms are checked afterwards. If an update causes a problem, the site can be restored from that backup while the cause is investigated. The routine includes a backup confirmation: checking that backups are running, where they are stored, and that one can be restored.",
          "If your site was built elsewhere, the first approved task is a baseline: what platform it runs on, who holds the hosting and domain, whether backups exist, and what is out of date. [WordPress projects](/services/wordpress-development) include confirmation that backups exist and can be restored, and [Moodle work](/services/moodle-lms-development) includes a tested backup and restore routine with an administrator guide.",
          "Custom systems such as [client portals](/services/client-portal-development) keep their most valuable information in a database, so their plan should name that database, its backup schedule and the person who can restore it.",
        ],
      },
      {
        heading: "Personal information lives in your backups too",
        blocks: [
          "A backup holds everything the live site holds: customer names, emails, order histories, student records. The privacy duties travel with it.",
          ul([
            "**Retention.** Deleting a record from the live site does not remove it from last month's backup. Decide how long backups are kept, and make sure your privacy policy is consistent with it.",
            "**Access and encryption.** The Canadian Centre for Cyber Security's [baseline controls](https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations) recommend storing backups encrypted, limiting access to the people who test and run restores, and keeping a copy offsite.",
            "**Breaches.** A lost or exposed backup is a privacy breach like any other. Under PIPEDA, organizations must report breaches that pose a real risk of significant harm to the Privacy Commissioner, notify the people affected, and keep a record of every breach for two years ([OPC guidance](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/privacy-breaches-at-your-business/gd_pb_201810/)).",
            "**Fewer reasons to restore.** Keeping software current reduces the chance you will need a restore at all; see WordPress's [Updating WordPress](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/) guidance and our notes on [security headers and form spam](/blog/website-security-headers-form-spam-basics).",
          ]),
        ],
      },
      {
        heading: "Next steps",
        blocks: [
          "For the routine this plan sits inside, read [website maintenance for small businesses](/blog/website-maintenance-small-businesses). If you would like someone to check your backups and run the first drill with you, MSPixelPulse maintenance is billed at $25 CAD per approved hour, with no monthly contract. Planning a new site instead? A [free website demo](/free-website-demo?ref=blog:website-backup-recovery-plan-small-business) is the place to start.",
        ],
        links: [
          { label: "Website maintenance and support from MSPixelPulse", to: "/services/website-maintenance" },
          { label: "See the published maintenance rate", to: "/pricing" },
        ],
      },
    ],
  },
  {
    slug: "domain-dns-email-ownership-checklist",
    title: "Who Owns Your Website and Domain? What If a Past Designer Has Them?",
    category: "Digital Ownership",
    pillar: "Performance & Care",
    tags: ["Domain ownership", "Website handover", "Business email"],
    excerpt: "Check who controls your domain in five minutes, ask a past designer for it back politely, and move it without losing your email.",
    seoTitle: "Who Owns Your Website and Domain? A Five-Minute Check",
    metaDescription: "Find out who controls your domain, website and email. Includes a handover checklist, a message for a silent designer and fake renewal letter signs.",
    resourceKeys: [],
    updatedAt: "2026-12-29",
    shortAnswer: {
      text: "The registrant, meaning the person or business named on the registration, has the strongest hold on a domain, whoever paid for it. Look up your domain, note the registrar, then try to sign in to that account yourself. If a past designer holds it, ask in writing for a transfer, gather proof that the domain serves your business, and contact the registrar if nobody replies.",
      points: [
        "Get the domain first. A lost website can be rebuilt, but your domain also carries your email.",
        "Copy every DNS record before you change anything, or your email may stop.",
        "Never pay a renewal letter until you have checked it against your own registrar account.",
      ],
    },
    sections: [
      {
        heading: "Who actually owns a business website?",
        blocks: [
          "You paid for the website, so it feels like one thing that belongs to you. In practice it is five things, often in five accounts, and a past designer may still hold some of them, usually for convenience.",
          table({
            caption: "The five parts of a website, and who really controls each one",
            columns: ["Part", "Who controls it", "If someone else has it"],
            rows: [
              ["Domain name", "The registrant on record, and whoever can sign in to the registrar account", "They can let it expire, point it elsewhere or block a move"],
              ["DNS settings", "Whoever can sign in where the name servers point", "They can switch off your website or email, even by accident"],
              ["Hosting or site builder", "The account owner, not an invited editor", "The site can go offline when their card is declined"],
              ["Design, code, text and photos", "Whoever holds the copyright, or a licence to use it", "You may not be free to copy or rework it"],
              ["Email, analytics and Google profile", "The administrator of each account", "You lose messages, history and control of your reviews"],
            ],
          }),
          "The fourth row surprises people. Canada's intellectual property office says that when you commission someone to create content, that person may legally own the copyright. A paid invoice does not settle it. A written agreement does.",
        ],
      },
      {
        heading: "How do I check who owns my domain name?",
        blocks: [
          steps([
            { title: "Look it up", body: "Enter your domain at [ICANN's lookup tool](https://lookup.icann.org/en). It is built for names such as .com and .org. If a .ca name returns nothing useful, use the WHOIS search on a Canadian registrar's website." },
            { title: "Write down three things", body: "The registrar (the company the domain is registered with), the expiry date, and the name servers (where the DNS settings live)." },
            { title: "Look for the registrant", body: "This is the owner on record. It may be hidden by a privacy service, which is normal." },
            { title: "Sign in to the registrar", body: "This is the real test. Try the password reset with your business email. If nothing arrives, the account probably belongs to somebody else." },
            { title: "Check the name inside", body: "Your business should be the registrant, with an email address you will still have in five years. Then turn on auto-renew and two-step sign-in." },
          ]),
          "We looked up our own domain on 29 December 2026. The public record showed the registrar, expiry date, name servers and a transfer lock, but a privacy service stood in for the owner. So a lookup tells you which company to call. Only signing in proves you have control.",
        ],
      },
      {
        heading: "What should a web designer hand over?",
        blocks: [
          "Ask for everything on this list when a project ends. Share passwords through a password manager, not email, and change each one once you are in.",
          checklist(
            [
              "**Domain:** moved to a registrar account in the business's name, with the expiry date noted.",
              "**DNS:** an export or screenshots of every record, with a note on what each one does.",
              "**Hosting or site builder:** you are the account owner and your card pays the bill.",
              "**WordPress:** an administrator login of your own, plus a list of paid themes and plugins and who holds each licence.",
              "**Custom-coded site:** the code repository, build instructions, and access to the hosting project and its settings.",
              "**Backup:** a full copy of files and database, stored somewhere you control.",
              "**Email:** administrator access, not just your own mailbox.",
              "**Google accounts:** owner access to Analytics, Search Console and your Business Profile.",
              "**Rights:** written confirmation of who owns the design, code, text and photos.",
              "**Old access:** the designer's logins removed after testing.",
            ],
            "Website handover checklist",
          ),
          "A backup only counts once someone has restored it. Our [backup and recovery guide](/blog/website-backup-recovery-plan-small-business) shows how to test one.",
        ],
      },
      {
        heading: "My web designer has my domain and won't reply. What do I do?",
        blocks: [
          "Start friendly. People change jobs, close businesses and miss emails. A polite, specific request is easy to say yes to, and it reads well later if a registrar sees it.",
          callout(
            "Copy this message",
            "Subject: Moving [yourdomain.ca] into our account. Hi [name], I hope you're well. We're putting all of our business accounts in one place, and I'd like to move [yourdomain.ca] into an account in our company's name. Could you please tell me which registrar it is with, and either move it to our account there or unlock it and send me the authorization code? Please leave the DNS settings as they are so our email keeps working. If there's a fee or an unpaid invoice, send me the details and I'll look at it this week. Could you reply by [date, one week away]? Thank you. [Your name, business, phone]",
          ),
          "If the date passes, send one reminder and phone. Then take these steps in order.",
          ol([
            "**Gather proof.** Invoices that mention the domain, bank records, emails about it, your business registration, and dated copies of the site and email addresses using it.",
            "**Contact the registrar.** Explain the situation and ask what evidence it needs. Rules differ: one registrar, NameSilo, publishes a process with two 72-hour waits before it reviews evidence, and says it stays out of payment disputes.",
            "**Use your position if you are the registrant.** For names such as .com, ICANN says the registrar must provide the authorization code within five calendar days of your request. If it does not, you can file a transfer complaint with ICANN.",
            "**Watch the expiry date.** Ask the registrar whether you can pay for a renewal without having account access.",
          ]),
          "It can work. A 2014 post on the blog of Webnames, a Canadian registrar, describes a community group whose domain sat in an account nobody could open. A letter from the group's president and some security questions got them in. It helped that the group was listed as the organization on the record.",
        ],
      },
      {
        heading: "How do I move a domain without losing email?",
        blocks: [
          "Your website and email both depend on the domain's DNS. The records that deliver mail are called MX records. Lose those in a move and mail can stop while the website looks perfectly fine.",
          ol([
            "**Copy every DNS record first.** Include MX records and the text records used by your email and newsletter tools.",
            "**Ask where the DNS lives.** If it is with the old registrar or host, rebuild the records at the new provider before switching name servers.",
            "**Change one thing at a time.** Move the domain, test, then move hosting another week. Keep the old services running meanwhile.",
            "**Mind the 60-day lock.** For .com and similar names, changing the registrant's name, organization or email can block a move to another registrar for 60 days. ICANN suggests moving first and updating the details afterwards. For .ca, ask your registrar what applies.",
            "**Pick a quiet day.** Google says new MX records can take up to 72 hours to be recognized.",
            "**Test from outside.** Send and receive mail with a personal account, then submit your own contact form.",
          ]),
          "Use a recovery email on a different domain, so one failure does not lock you out.",
        ],
      },
      {
        heading: "Is this domain renewal letter real?",
        blocks: [
          "If you were not expecting it, be suspicious. The trick is known as domain slamming: an official-looking notice that is really a request to move your domain to another company. Webnames points out that the official registry for .ca is CIRA, not a sender calling itself “Domain Registry”. Carleton University warned in October 2026 that these notices often charge five times the average price.",
          table({
            caption: "Real renewal notice or sales trick?",
            columns: ["Check", "Probably real", "Treat as a trick"],
            rows: [
              ["Who sent it", "The registrar you found in the five-minute check", "A company you have never dealt with"],
              ["What it asks for", "A renewal you can also see when you sign in", "A transfer, or a “notification service”"],
              ["Timing", "Matches the expiry date in your account", "Years early, or urgent for no clear reason"],
              ["Price", "Close to what you paid last time", "Several times more, such as the $180 emails Webnames describes"],
            ],
            note: "Based on warnings from Webnames and Carleton University, checked 29 December 2026.",
          }),
          "Ignore the link and phone number in the notice and sign in to your registrar directly. Warn whoever pays your bills too.",
        ],
      },
      {
        heading: "What should my next web design contract say?",
        blocks: [
          "Five plain lines prevent most of this. Have a lawyer adapt them if the project is large.",
          ol([
            "“The domain will be registered in the Client's name, in an account the Client controls.”",
            "“Hosting, email, analytics and other accounts will be opened in the Client's name. The Designer will be given access, which the Client can remove.”",
            "“When the final invoice is paid, the Designer assigns copyright in the custom design, code and content to the Client in writing. Third-party and reused items are listed, with their licences.”",
            "“The Designer will hand over the items on the attached checklist within [10] business days of launch or cancellation.”",
            "“A payment dispute will not affect the Client's control of its domain or email.”",
          ]),
          "The word “assigns” matters. Canadian law firm Smart & Biggar explains that a contractor's copyright moves to the client only through a signed, written assignment. If you are offered a licence instead, ask whether you can change the work and take it to another provider.",
          "Our own published promise is short: your domain, website and accounts stay in your name. Ask every provider for the same, and see our [maintenance plan buying guide](/blog/website-maintenance-plan-buying-guide).",
        ],
      },
      {
        heading: "When is it time to call a lawyer?",
        blocks: [
          "Get advice before you send anything angry, especially when:",
          ul([
            "the designer refuses to release the domain, or demands money you do not owe;",
            "you disagree about an unpaid invoice or what the contract says;",
            "someone is using the domain to impersonate you or collect your customers' messages.",
          ]),
          "Have a fallback too: a second domain in your own account, with email ready, that you could put on your Google profile and invoices.",
          callout("General information, not legal advice", "The rules and sources here were checked on 29 December 2026. Your contract and your province's law decide your own case.", "caution"),
          "Not sure what is safe to touch? Our [website maintenance service](/services/website-maintenance) can record your accounts and DNS, plan a move and test your email afterwards. It costs $25 CAD per approved hour, with no monthly contract. We cannot force a registrar or former designer to act, and we will say so when you need a lawyer instead.",
        ],
      },
    ],
    faq: [
      {
        question: "Can a web designer hold my website until I pay?",
        answer: "It depends on your contract and the law where you are, so ask a lawyer before you withhold payment or accept a shutdown. Meanwhile, keep the two issues apart in writing: the invoice in one message, control of the domain and email in another.",
      },
      {
        question: "My domain has expired. Is it gone?",
        answer: "Not necessarily. Sign in or call the registrar today. For .com and similar names, ICANN describes a redemption period in which the current registrar can still restore a name, possibly for an extra fee.",
      },
      {
        question: "My site is on a builder such as Wix or Squarespace. What do I ask for?",
        answer: "Ask to become the owner of the site's account, not a contributor or editor. Then check where the domain is registered.",
      },
      {
        question: "Should the domain and hosting be with the same company?",
        answer: "Either works. One company means one bill and one support line; two keeps a hosting dispute away from your domain. What matters is that the business owns both accounts and two trusted people can get in.",
      },
    ],
    extraResources: [
      {
        label: "ICANN FAQs for registrants: Transferring your domain name",
        url: "https://www.icann.org/resources/pages/name-holder-faqs-2017-10-10-en",
        note: "The 60-day lock, authorization codes within five calendar days, and expired names. Covers names such as .com, not .ca. Checked 29 December 2026.",
      },
      {
        label: "ICANN: About Auth-Code",
        url: "https://www.icann.org/resources/pages/auth-2013-05-03-en",
        note: "What the transfer code is, and where to complain if a registrar does not supply it. Checked 29 December 2026.",
      },
      {
        label: "ICANN: About Change of Registrant",
        url: "https://www.icann.org/resources/pages/ownership-2013-05-03-en",
        note: "Why to move registrar before changing registrant details. Checked 29 December 2026.",
      },
      {
        label: "Webnames.ca: Who owns your domain name?",
        url: "https://blog.webnames.ca/who-owns-your-domain-name/",
        note: "A 2014 first-hand account of recovering a community group's .ca domain. Checked 29 December 2026.",
      },
      {
        label: "Webnames.ca: Domain expiration notices from “Domain Registry”",
        url: "https://blog.webnames.ca/potential-scam-alert-domain-expiration-notices-from-domain-registry/",
        note: "How domain slamming letters work, and CIRA's role as the .ca registry. Checked 29 December 2026.",
      },
      {
        label: "Webnames.ca: Misleading domain renewal emails",
        url: "https://blog.webnames.ca/protecting-your-domains-beware-of-misleading-renewal-emails/",
        note: "Sample subject lines, the $180 “notification service” and how to report it. Checked 29 December 2026.",
      },
      {
        label: "Carleton University: Beware of deceptive domain renewal practices",
        url: "https://carleton.ca/cutheme-docs/2026/beware-of-domain-renewal-practices/",
        note: "Warning signs and typical overcharging. Checked 29 December 2026.",
      },
      {
        label: "NameSilo: Your web designer registered your domain",
        url: "https://www.namesilo.com/blog/en/domain-disputes/your-web-designer-registered-your-domain-how-to-get-it-into-your-name",
        note: "One registrar's published process. It applies only to domains held there. Checked 29 December 2026.",
      },
      {
        label: "Canadian Intellectual Property Office: Learn why copyright matters",
        url: "https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/copyright-learn-basics/copyright-learn-basics-protect-your-original-works-learn-why-copyright-matters",
        note: "Why commissioned work needs a written agreement on ownership. Checked 29 December 2026.",
      },
      {
        label: "Smart & Biggar: How to ensure your ownership in copyright",
        url: "https://www.smartbiggar.ca/insights/publication/how-to-ensure-your-ownership-in-copyright",
        note: "Contractors, signed written assignments and licences in Canada. Checked 29 December 2026.",
      },
      {
        label: "Google Workspace Help: Set up MX records",
        url: "https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace?hl=en",
        note: "What MX records do, and the wait of up to 72 hours. Checked 29 December 2026.",
      },
    ],
    relatedService: { to: "/services/website-maintenance" },
    related: [
      "website-backup-recovery-plan-small-business",
      "website-maintenance-plan-buying-guide",
      "website-security-checklist-small-business-canada",
    ],
    finalCta: maintenanceQuoteCta("domain-dns-email-ownership-checklist", {
      heading: "Not sure who holds your domain?",
      body: "Send us your website address and what you know so far, but no passwords. We will tell you what the public record shows, what to ask for first, and what any hands-on work would cost before you approve it.",
    }),
  },
  {
    slug: "website-security-headers-form-spam-basics",
    title: "Website Security Headers and Form Spam: Practical Basics",
    category: "Website Security",
    pillar: "Performance & Care",
    tags: ["Security headers", "Form spam", "Small business"],
    readingTime: "9 min read",
    excerpt: "Use HTTPS, appropriate browser security headers, server-side validation, rate limits, honeypots, safe uploads, logging, and accessible anti-spam fallbacks.",
    seoTitle: "Website Security Headers and Form Spam Basics",
    metaDescription: "Improve website security with HTTPS, browser headers, server validation, rate limits, honeypots, safe uploads, accessible anti-spam, and monitoring.",
    openingHeading: "Controls should reduce abuse without blocking real customers",
    challenge: "Forms attract automated spam and malicious input, while restrictive CAPTCHAs can block legitimate visitors. Security headers can reduce browser attack surface, but they must match the site's actual scripts, frames, forms, and third-party integrations.",
    priorities: ["Enforce HTTPS and choose headers based on the deployed application and content sources.", "Validate and sanitize on the server even when client validation exists.", "Use rate limiting, honeypots, timing, reputation, and escalation before adding heavy challenges.", "Protect uploads, secrets, logs, error details, and notification channels."],
    steps: [{ title: "Map attack surfaces", body: "Inventory forms, uploads, authentication, APIs, embeds, scripts, headers, and public error behaviour." }, { title: "Layer controls", body: "Add validation, limits, safe storage, headers, monitoring, and accessible fallbacks proportionate to risk." }, { title: "Test failure safely", body: "Verify malicious input, duplicates, timeouts, blocked requests, keyboard use, and legitimate recovery without exposing secrets." }],
    measurement: "Track spam volume, blocked and accepted requests, false positives, form completion, server errors, response time, security reports, and support complaints. Use qualified review for high-risk systems.",
    nextStep: "Document every header and anti-spam dependency so future analytics, widgets, or form changes do not silently break production.",
    resourceKeys: ["webSecurity", "waiForms", "privacyCanada"],
  },
  {
    slug: "website-maintenance-plan-buying-guide",
    title: "Website Maintenance Plan Buying Guide for Small Businesses",
    category: "Maintenance Planning",
    pillar: "Performance & Care",
    tags: ["Website maintenance plan", "Support", "Small business"],
    readingTime: "9 min read",
    excerpt: "Compare updates, backups, monitoring, content edits, security, performance, accessibility, response times, ownership, exclusions, and recovery—not just monthly price.",
    seoTitle: "Website Maintenance Plan Buying Guide",
    metaDescription: "Compare maintenance plans across updates, backups, monitoring, content, security, speed, accessibility, support, ownership, exclusions, and recovery.",
    openingHeading: "A maintenance plan should define responsibilities and outcomes",
    challenge: "The word maintenance can mean plugin updates, content hours, uptime monitoring, emergency support, backups, SEO reporting, or all of these. A low monthly price is difficult to compare when response times, exclusions, access, and recovery responsibilities are unclear.",
    priorities: ["List the platform, integrations, business-critical paths, content needs, and internal skills.", "Compare update, backup, monitoring, security, performance, accessibility, and content coverage.", "Clarify support hours, response targets, emergency handling, included time, and extra work.", "Confirm account ownership, source access, reporting, handoff, cancellation, and recovery."],
    steps: [{ title: "Define the operating need", body: "Identify what changes, what can fail, how quickly help is needed, and who owns each system." }, { title: "Compare scope documents", body: "Normalize inclusions, exclusions, frequency, evidence, response, and pricing across providers." }, { title: "Test the relationship", body: "Start with an audit or limited period and verify communication, documentation, and issue resolution." }],
    measurement: "Review incidents prevented or resolved, backup tests, update success, response time, content turnaround, Core Web Vitals, errors, security findings, and business satisfaction. Avoid fake uptime guarantees.",
    nextStep: "Choose a plan that can explain what was checked, what changed, what remains risky, and what the business should prioritize next.",
    resourceKeys: ["webSecurity", "coreWebVitals", "wcag"],
    updatedAt: "2026-12-13",
    extraSections: [
      {
        heading: "Monthly plan or pay by the hour?",
        blocks: [
          "Maintenance is usually sold in one of two ways. Neither is better in general; the right one depends on how often your site changes and how much risk it carries.",
          table({
            caption: "Two common ways to buy website maintenance",
            columns: ["", "Monthly plan", "Pay for approved hours"],
            rows: [
              ["You pay", "A fixed fee every month, whether or not anything was done", "Only for the time you approve, request by request"],
              ["Best for", "Busy online stores, booking sites and sites that change weekly", "Brochure and service sites that change a few times a year"],
              ["Watch for", "Vague inclusions, unused content hours and long cancellation terms", "No scheduled checks unless you ask for them"],
              ["Ask for", "Last month's report and a restored backup", "A written estimate before each piece of work"],
            ],
          }),
          "MSPixelPulse uses the second model: routine maintenance is billed at $25 CAD per approved hour, with no monthly contract, and recurring checks can be scheduled on request. It works with businesses in Toronto, Mississauga, Brampton and across the GTA remotely. The [website maintenance service page](/services/website-maintenance) lists what is and is not included.",
        ],
      },
    ],
    journeyLinks: [
      { label: "Website maintenance and support from MSPixelPulse", to: "/services/website-maintenance" },
      { label: "See the published maintenance rate", to: "/pricing" },
    ],
    finalCta: maintenanceQuoteCta("website-maintenance-plan-buying-guide"),
  },
];
const trustPosts = [
  {
    slug: "aoda-wcag-website-procurement-checklist",
    title: "AODA and WCAG Website Procurement Checklist for Ontario Businesses",
    category: "Accessibility Planning",
    pillar: "Content & Brand",
    tags: ["AODA", "WCAG", "Ontario"],
    readingTime: "8 min read",
    excerpt: "Contract clauses, vendor questions and launch acceptance tests for buying an accessible website in Ontario, with the evidence to ask for and the promises to walk away from.",
    seoTitle: "AODA Website Compliance Checklist for Buying a Website",
    metaDescription: "Buying a website in Ontario? AODA and WCAG contract clauses, vendor questions with red flags, and launch tests you can copy. General guidance, not legal advice.",
    resourceKeys: ["ontarioAccessibility", "wcag", "waiForms"],
    updatedAt: "2026-12-15",
    extraResources: [sources.ontarioComplianceReport, sources.ontarioAccessibilityRules, sources.wcag20, sources.moodleAccessibility],
    sections: [
      {
        heading: "Why accessibility belongs in the contract",
        blocks: [
          callout("General information, not legal advice", "This checklist summarizes Government of Ontario guidance read on 15 December 2026. Confirm which rules apply to your organization with a qualified adviser.", "caution"),
          "A proposal that says the site “will be accessible” is hard to hold anyone to. Ontario's guidance says the organization that controls a website, “either directly or through a contractual relationship”, must meet the requirements, so hiring a developer does not move the responsibility. The contract is where a promise becomes something you can test.",
          table({
            caption: "Ontario's website rule in five answers",
            columns: ["Question", "What ontario.ca says"],
            rows: [
              ["Who must have an accessible public website?", "Designated public sector organizations, and businesses and non-profits with 50 or more employees"],
              ["Which standard?", "WCAG 2.0 Level AA, except success criteria 1.2.4 (live captions) and 1.2.5 (pre-recorded audio descriptions)"],
              ["Which content?", "Public websites and web content published after 1 January 2012. Intranets and extranets do not have to meet WCAG 2.0 Level A or AA, but you must still work with anyone who asks for information in an accessible format"],
              ["Who is responsible?", "The organization that controls the website's appearance, functionality and content, directly or through a contract"],
              ["Compliance reports?", "Businesses and non-profits with 20 or more employees file every three years; ontario.ca lists 31 December 2026 as the deadline. Designated public sector organizations file every two years; their last deadline was 31 December 2025"],
            ],
            note: "Sources: ontario.ca, “How to make websites accessible” and “Completing your accessibility compliance report”, checked 15 December 2026. Confirm dates on ontario.ca before you rely on them.",
          }),
          "The full breakdown of duties by employee count, including the ones that apply below 50 employees, is in [accessible website design for Ontario businesses](/blog/accessible-website-design-ontario-businesses). Under 50 employees, the checklist is still worth using: it describes a site that works for customers who use a keyboard, a screen reader or zoom.",
        ],
      },
      {
        heading: "Contract and RFP clauses you can copy",
        blocks: [
          "Ontario's own advice for working with a developer is to ask for a project plan that names the accessible techniques used, explains how the site will be tested (automated and manual tests, plus assistive technology such as screen readers) and says how it will be maintained, including training your staff. These clauses turn that advice into wording. Adapt them with your adviser and your procurement rules.",
          ol([
            "**Standard.** “The Supplier will design, build and test the public website to WCAG 2.0 Level AA, the standard referenced by Ontario Regulation 191/11 under the Accessibility for Ontarians with Disabilities Act. WCAG 2.1 and 2.2 Level AA criteria that are not met will be reported as recommendations.”",
            "**Scope.** “Accessibility applies to every page template and component, not only pages reviewed at launch: navigation, forms and their error messages, dialogs, documents we supply for publication, video captions, and any embedded third-party booking, payment, chat, map or learning-platform tool. Where a third-party tool cannot meet the standard, the Supplier will tell us in writing before launch and propose an alternative.”",
            "**Method.** “Testing will combine automated scans with manual keyboard testing and screen-reader testing on desktop and phone. An automated score on its own is not accepted as evidence.”",
            "**Evidence.** “Before acceptance, the Supplier will deliver a findings report listing each issue with its page or component, the WCAG success criterion, who it affects, the fix applied or recommended, and the date it was retested.”",
            "**No overlays.** “The Supplier will not install an accessibility overlay, toolbar or widget as a substitute for fixing the site's code and content.”",
            "**Handover.** “At launch, the Supplier will show our content editors how to add headings, descriptive link text, image alternatives, captions and accessible documents, and will provide short written notes.”",
            "**Known limits.** “Anything the Supplier cannot make accessible will be listed with the reason and the alternative offered to visitors.”",
          ]),
          callout("The clause that is skipped most often", "Scope. A site's own pages can pass while the embedded booking calendar, payment step or course login fails with a keyboard. Visitors do not see where your developer's work stops and a vendor's widget starts, so list every third-party tool in the contract and ask how each one will be tested."),
        ],
      },
      {
        heading: "Questions to ask a vendor, with good answers and red flags",
        blocks: [
          "Ontario's guidance suggests asking developers whether they know WCAG 2.0, whether you can see accessible sites they built, and how they test. These follow-ups separate a tested site from a confident pitch.",
          table({
            caption: "Vendor questions: what to listen for",
            columns: ["Ask", "A good answer sounds like", "Red flag"],
            rows: [
              ["Which standard will you build and test to?", "WCAG 2.0 Level AA, the level Ontario names, with newer 2.1 and 2.2 criteria reported as recommendations", "“Fully accessible” with no standard or level named"],
              ["How do you test?", "An automated scan first, then keyboard and screen-reader testing of menus, forms and dialogs on desktop and phone", "Only an automated checker, or a score out of 100"],
              ["What do I get as evidence?", "A findings report with location, criterion, who it affects, the fix and a retest date", "A badge, a certificate image or a screenshot of a score"],
              ["Do you use an overlay widget?", "No. Problems are fixed in the templates, components and content", "An overlay offered as the compliance solution"],
              ["Will you certify that we comply?", "No. You get a record of what was tested, fixed and left outstanding; whether you meet your legal duties is for your adviser", "“We certify 100% AODA compliance” or a promise that you cannot be fined"],
              ["What about our booking, payment or course platform?", "It goes into the test plan, and anything that fails is reported with options", "“That is the vendor's problem”"],
              ["How does the site stay accessible after launch?", "Editor training, written notes and a way for visitors to report a problem", "No mention of content added after launch"],
              ["Can I see a site you built and tested?", "Live client examples, described honestly, with demos labelled as demos", "Unlabelled concepts presented as client work"],
            ],
          }),
          "Here is our own limit, in the words of the MSPixelPulse accessibility service page: “No one can honestly certify a website as permanently compliant, because content changes every week. MSPixelPulse is a web studio, not a law firm or a certification body.” A vendor who promises more is promising something nobody can deliver.",
        ],
      },
      {
        heading: "Launch acceptance tests to run before you sign off",
        blocks: [
          "Run these on the finished site, not on design files. Each takes minutes and maps to WCAG 2.0 Level AA unless noted.",
          table({
            caption: "Acceptance tests for an accessible website",
            columns: ["Test", "How to run it", "It passes when"],
            rows: [
              ["Keyboard path", "Put the mouse aside. Press Tab from the top of the home page through the menu, a service page, the contact form and any pop-up", "Every link and control can be reached and used, focus is always visible, and you are never stuck"],
              ["Mobile menu", "Narrow the window until the menu button appears, then open it with Enter, Tab through it and press Escape", "The button reports open or closed, focus moves sensibly, and Escape closes the menu"],
              ["Forms", "Submit the contact form empty, then with one mistake", "Every field has a visible label, each error names the field and the fix, and success is announced"],
              ["Screen reader", "Use VoiceOver on a Mac or iPhone, or NVDA on Windows, on the home page and main form", "Headings form an outline, informative images are described and every button has a name"],
              ["Zoom", "Zoom the browser to 200%", "Text grows and nothing is cut off or overlapping (criterion 1.4.4)"],
              ["Reflow", "Make the window 320 CSS pixels wide", "Ordinary text does not scroll sideways (criterion 1.4.10 from WCAG 2.1, recommended)"],
              ["Contrast", "Check body text, links, buttons, placeholder text and focus outlines in every theme", "Normal text reaches 4.5:1 and large text 3:1 (criterion 1.4.3)"],
              ["Captions", "Play every video with the sound off", "Pre-recorded speech has accurate, edited captions (criterion 1.2.2)"],
              ["Documents", "Open each PDF linked from a key page", "Text can be selected, headings are tagged and the reading order makes sense, or an accessible web version exists"],
            ],
            note: "The keyboard pattern for menus is covered step by step in the [keyboard-accessible mobile menu checklist](/blog/keyboard-accessible-mobile-menu-checklist).",
          }),
          "Do not sign off on a pass rate. Check that each high-impact finding was retested, and agree in writing what remains open. Ontario's guidance suggests keeping a record of resolved issues; the retest record is that record.",
        ],
      },
      {
        heading: "What passing looks like on real projects",
        blocks: [
          "Two MSPixelPulse client websites show the behaviour these tests look for. The [Unity & Hope Home Care](/projects/unity-and-hope-home-care) case study records a skip-to-main-content link, landmark regions, alt attributes on every image checked, and a mobile menu that returns focus to the menu button when it closes. On the [Nexus Education Private School](/projects/nexus-education-private-school) website, the menu button and FAQ questions are real buttons that report their expanded state, and menus close with Escape.",
          "Both case studies end with the same sentence: “These are considerations, not a conformance claim.” Expect that tone from an honest vendor.",
        ],
      },
      {
        heading: "Schools and learning platforms",
        blocks: [
          "Ontario names district school boards, public colleges and publicly funded universities among designated public sector organizations, which are covered at any size. A private school generally falls under businesses and non-profits, so its employee count decides what applies. The school-specific rules, including the extra duties for educational and training institutions, are in [AODA and WCAG essentials for Ontario school websites](/blog/school-website-accessibility-performance-ontario).",
          "For schools, the scope clause matters more, because students spend most of their time in the learning platform. Moodle's accessibility documentation notes that themes and user-created content affect the result, so put the theme, the login, a course page and a quiz in the test plan, and show teachers how to keep uploaded documents accessible. Our [school website service](/services/school-websites) treats the public site and the platform as one journey.",
        ],
      },
      {
        heading: "How MSPixelPulse runs an accessibility audit",
        blocks: [
          "If you would rather have someone run the tests above for you, this is the process from our [website accessibility service](/services/website-accessibility):",
          steps([
            { title: "Scope", body: "Agree the pages, templates, and journeys to test, starting with the ones customers use most." },
            { title: "Test", body: "Run automated scans, then test by keyboard and screen reader on desktop and phone." },
            { title: "Report", body: "Deliver the prioritized findings with a recommended fix for each issue." },
            { title: "Fix", body: "Repair the agreed issues in the site's code and content, on a copy where possible." },
            { title: "Retest", body: "Confirm the fixes, record what remains, and show your team how to keep new content accessible." },
          ]),
          "Audits are quoted after a scope call, because the price depends on how many pages, templates and forms are tested. Small approved fixes can be billed at $25 CAD per hour. The [free website audit](/free-website-audit) is a useful first look at one page, but it is not a full accessibility audit with manual keyboard and screen-reader testing. Planning a new site instead? A [free website demo](/free-website-demo?ref=blog:aoda-wcag-website-procurement-checklist) shows a direction first, and the clauses above can go into the quote.",
        ],
        links: [
          { label: "Website accessibility audits and fixes", to: "/services/website-accessibility" },
          { label: "School websites", to: "/services/school-websites" },
        ],
      },
    ],
  },
  {
    slug: "accessible-contact-form-small-business",
    title: "Accessible Contact Forms for Small Business Websites",
    category: "Accessible Forms",
    pillar: "Content & Brand",
    tags: ["Accessible forms", "Contact form", "WCAG"],
    readingTime: "8 min read",
    excerpt: "Use visible labels, useful instructions, programmatic relationships, clear errors, status announcements, keyboard flow, zoom support, and contact alternatives.",
    seoTitle: "Accessible Contact Forms for Small Business",
    metaDescription: "Build accessible contact forms with visible labels, instructions, autocomplete, errors, status announcements, keyboard flow, zoom, privacy, and alternatives.",
    openingHeading: "A form should explain what it needs and what happened",
    challenge: "Placeholder-only labels disappear as people type, generic errors force guesswork, and silent success or failure leaves screen-reader users uncertain. Accessibility and conversion align when the form communicates purpose, requirements, errors, and next steps clearly.",
    priorities: ["Associate visible labels, descriptions, required state, and errors with each control.", "Use appropriate input types and autocomplete while allowing paste and password managers where relevant.", "Move focus thoughtfully and announce submission status without stealing context.", "Support keyboard, zoom, high contrast, touch, slower connections, and an alternative contact path."],
    steps: [{ title: "Review the fields", body: "Remove unnecessary questions and explain why sensitive or unusual information is requested." }, { title: "Build error recovery", body: "Validate near controls, summarize when useful, preserve values, and identify a specific fix." }, { title: "Test the real delivery", body: "Verify client and server validation, spam controls, confirmation, notifications, and assistive technology." }],
    measurement: "Track completion, field errors, abandoned steps, accessibility defects, spam false positives, delivery failures, and repeated support questions. Separate usability testing from automated conformance scans.",
    nextStep: "Use the same clear language in the form, confirmation page, email receipt, and staff follow-up so the handoff remains understandable.",
    resourceKeys: ["waiForms", "wcag", "privacyCanada"],
  },
  {
    slug: "alt-text-local-business-website-images",
    title: "Alt Text for Local Business Website Images: A Practical Guide",
    category: "Accessible Content",
    pillar: "Content & Brand",
    tags: ["Alt text", "Website images", "Accessibility"],
    readingTime: "6 min read",
    excerpt: "Worked alt text examples for salons, restaurants, clinics and trades, a decision table by image role, a real correction from this website, and where to set alt text in WordPress and online stores.",
    seoTitle: "Alt Text Examples for Local Business Websites",
    metaDescription: "Alt text examples for salon, restaurant, clinic and trades websites: why one photo needs different alt in different places, and when to leave it empty.",
    resourceKeys: ["waiImages", "wcag", "helpfulContent"],
    updatedAt: "2026-12-15",
    extraResources: [sources.googleImageSeo, sources.waiAltDecisionTree, sources.wordpressImageBlock],
    sections: [
      {
        heading: "The same photo can need three different alt texts",
        blocks: [
          "Alt text describes what an image contributes in the place it appears, not the image in general. Take one photo from a salon shoot: a stylist painting highlights onto a client's hair.",
          ul([
            "**On the highlights service page,** where the photo shows the work: “Stylist painting balayage highlights onto long brown hair.”",
            "**As a linked card on the home page** that opens the highlights page: “Balayage and highlights.” A link's alt names where it goes.",
            "**As a faded background** behind the words “Book your appointment”: empty alt (alt=\"\"), because the words already say everything and the photo is decoration.",
          ]),
          callout("About the examples in this guide", "The salon, restaurant, clinic and trades examples here were written for this guide. They are illustrations, not descriptions of client projects."),
        ],
      },
      {
        heading: "Alt text by image role: a decision table",
        blocks: [
          table({
            caption: "What alt text should do for each kind of image",
            columns: ["Image role", "What the alt should do", "Salon or restaurant example", "Clinic or trades example"],
            rows: [
              ["Informative photo", "Say what matters in this context, in one plain sentence", "“Butter chicken with naan and rice on a slate board”", "“Plumber fitting a new shut-off valve under a kitchen sink”"],
              ["Linked image or icon button", "Name the destination or action, not the picture", "A card linking to the menu: “Dinner menu”", "A logo that links home: “[Business name] home page”"],
              ["Decorative image", "Use empty alt (alt=\"\") so screen readers skip it", "A watercolour leaf border behind a heading", "An abstract wave behind a “Request a quote” band"],
              ["Text in an image", "Repeat the text, or better, put the text in the page itself", "A promo graphic: “Tuesdays: 20% off all haircuts”", "A poster: “Free estimates across Peel Region”"],
              ["Complex image: map, chart or floor plan", "Give a short alt, and put the full information in text nearby", "Delivery map: “Map of our delivery area”, with the neighbourhoods listed below it", "Floor plan: “Ground-floor layout of the clinic”, with step-free entrance details in text"],
              ["Image already explained by text beside it", "Do not repeat the caption or name; empty alt is often right", "A team card with the name and role printed under the photo", "A before-and-after pair where the caption already describes the change"],
            ],
            note: "Based on the W3C WAI images tutorial and its alt decision tree.",
          }),
          "Leave out “image of”; screen readers already announce an image. Keep “illustration” or “stock photo” when the reader needs to know.",
        ],
      },
      {
        heading: "A correction we made on this website",
        blocks: [
          "In our December 2026 blog audit, 32 stock cover photos on this blog had alt text that read “A real small-business professional featured on the cover of …” followed by the article title. It was wrong twice. It described the article instead of the photo, and it called a stock model a real small-business professional.",
          "The fix uses each photo's own description and says what it is, for example: “Stock photo: A carpenter is using a saw to cut wood.” The alt is now built from the photo library's description with the “Stock photo:” prefix added in code, so a new cover cannot fall back to the old wording. Every stock cover on the blog now uses this form.",
          "The lesson applies to any business: alt text has to be true as well as descriptive. If the person in a photo is not your employee or customer, the alt text should not suggest they are.",
        ],
      },
      {
        heading: "What our published case studies show",
        blocks: [
          ul([
            "**Aurelia Restaurant & Bar (agency demo):** “menu photos are described by dish and category”, which is the restaurant row of the table above in practice.",
            "**Bloom by Maryam Flower Boutique (industry concept):** “the decorative petal animation is hidden from screen readers”, and icon-only controls have text labels: “the cart link announces its item count and wishlist buttons name the product.”",
            "**Dazzling Smile Dental Clinic (founder freelance project, described from an archived copy):** “All 14 images in the archived page have an alt attribute, seven of them empty.” Empty alt is the correct choice for decorative images, and a present but empty attribute tells screen readers to skip the image instead of reading its file name. Whether each of those seven was truly decorative is what a reviewer has to check by looking.",
            "**Unity & Hope Home Care (client project):** photographs are labelled as illustrative, and the site carries a note that the models are not identified as clients or employees.",
          ]),
        ],
      },
      {
        heading: "Where alt text lives in WordPress and online stores",
        blocks: [
          "WordPress keeps alt text in two places, and the difference matters for the “same photo, different alt” problem. According to the WordPress documentation, alt text added in the Media Library sets the default when an image is inserted, while alt text added in an Image block's settings applies only to that page or post. The block settings also let you mark an image as decorative.",
          checklist([
            "Write a sensible default in the Media Library as soon as photos arrive, while you still remember what each one shows.",
            "Change it in the block settings wherever the photo plays a different role, such as a linked card or a background.",
            "If your theme or page builder has its own image widget, publish one page and check the alt in the browser, because some widgets pull the library default and some do not.",
            "In an online store, describe the product and the visible option on the main image, such as “Linen tote bag in olive, front view”, and say which view each gallery thumbnail shows.",
            "Give colour swatches text names. A swatch that is only a colour is unusable for many shoppers.",
            "Do not put meaningful images in CSS backgrounds. They cannot carry alt text, and Google's image guidance notes that it does not index CSS images.",
          ], "Set alt text at upload, then adjust in context"),
          "Store-specific checks, including variant pickers and cart updates, are in [accessible online stores](/blog/accessible-online-store-product-cart-checkout).",
        ],
      },
      {
        heading: "Alt text and search, without keyword stuffing",
        blocks: [
          "Google's image SEO guidance calls alt text the most important attribute for image metadata and says Google uses it together with computer vision and the page's content to understand an image. It also warns that filling alt attributes with keywords is a poor experience and may be treated as spam. Its own example moves from “puppy” to “Dalmatian puppy playing fetch”: specific, accurate and short.",
          "For a local business, that means “Stylist cutting a short layered bob” rather than “best hair salon Brampton haircut salon near me”. The city belongs in the alt text only when it is visible and relevant, such as a photo of your storefront sign. Good photos help too: [authentic website photography](/blog/authentic-website-photography-business-trust) covers what to shoot, and the [image optimization guide](/blog/website-image-optimization-guide) covers file size and formats.",
        ],
      },
      {
        heading: "Check your own site in five minutes",
        blocks: [
          ol([
            "Run the [free website audit](/free-website-audit) on your home page. Its mobile and accessibility basics include image alt text, form labels and link text. It reads one page's markup, so it is a first check, not a full accessibility review.",
            "Open your most important service page with a screen reader (VoiceOver on a Mac or iPhone, NVDA on Windows) and listen to each image.",
            "Note any file names read aloud, such as “IMG 4032 dot jpg”. Those images have no alt attribute at all.",
            "Note any alt that starts with “image of”, lists keywords or repeats the caption word for word.",
            "Check that every linked image and icon button says where it goes or what it does.",
            "Check that any text inside an image also appears as real text on the page.",
          ]),
          "If you find more than a few problems, our [website accessibility service](/services/website-accessibility) can review and fix them in the site itself, and a new build through [website design](/services/website-design) sets alt text as part of the content handover. To see how your photos could work on a new site, start with a [free website demo](/free-website-demo?ref=blog:alt-text-local-business-website-images).",
        ],
        links: [
          { label: "Website accessibility audits and fixes", to: "/services/website-accessibility" },
          { label: "Website design", to: "/services/website-design" },
        ],
      },
    ],
  },
  {
    slug: "accessible-brand-colour-contrast-palette",
    title: "Build an Accessible Brand Colour and Contrast Palette",
    category: "Accessible Brand Design",
    pillar: "Content & Brand",
    tags: ["Colour contrast", "Brand palette", "Accessibility"],
    readingTime: "8 min read",
    excerpt: "Define tested text, surface, border, focus, status, and button pairs for light and dark themes instead of checking isolated hex colours.",
    seoTitle: "Accessible Brand Colour and Contrast Palette",
    metaDescription: "Create an accessible brand palette with tested text, background, border, focus, button, link, status, light-theme, dark-theme, hover, and disabled colour pairs.",
    openingHeading: "Contrast belongs to colour pairs and interaction states",
    challenge: "A brand colour may pass on white and fail on a tinted card, gradient, image, or dark-theme surface. Borders, placeholder text, focus indicators, errors, disabled controls, and hover states also need intentional combinations.",
    priorities: ["Define semantic tokens for text, muted text, surfaces, borders, links, focus, status, and actions.", "Test actual foreground-background pairs at their rendered size and weight.", "Do not use colour alone for status, selection, validation, or required fields.", "Review light and dark themes, gradients, transparency, images, and forced-colour behaviour."],
    steps: [{ title: "Inventory combinations", body: "Capture every brand and utility colour pair used across common components and states." }, { title: "Create accessible roles", body: "Adjust shades and assign tokens rather than applying one accent everywhere." }, { title: "Test components", body: "Review buttons, links, inputs, cards, charts, banners, menus, and focus states at all breakpoints." }],
    measurement: "Track contrast defects, theme regressions, forced-colour issues, visual QA findings, and customer feedback. Passing a palette sample does not prove every rendered component passes.",
    nextStep: "Publish a small approved token table and require designers and developers to use it before introducing another hardcoded colour.",
    resourceKeys: ["wcag", "ontarioAccessibility"],
  },
  {
    slug: "keyboard-accessible-mobile-menu-checklist",
    title: "Keyboard-Accessible Mobile Menu Checklist",
    category: "Navigation Accessibility",
    pillar: "Content & Brand",
    tags: ["Keyboard navigation", "Mobile menu", "Accessibility"],
    readingTime: "7 min read",
    excerpt: "Choose a disclosure or a modal drawer, wire up aria-expanded, focus and Escape, map each behaviour to WCAG 2.2, and test a hamburger menu in about two minutes.",
    seoTitle: "Accessible Mobile Menu Checklist: Keyboard, ARIA, Focus",
    metaDescription: "An accessible mobile menu, tested: aria-expanded button, focus moved in and returned, Escape to close, the WCAG 2.2 criteria involved and a two-minute test.",
    resourceKeys: ["wcag", "ontarioAccessibility"],
    updatedAt: "2026-12-15",
    extraResources: [sources.apgDisclosure, sources.apgModalDialog, sources.wcagTargetSize, sources.wcagFocusNotObscured, sources.mdnInert],
    sections: [
      {
        heading: "Pick the pattern first: disclosure or modal drawer",
        blocks: [
          "Most mobile menu bugs come from mixing two patterns. A **disclosure** shows links below the header with the page still there. A **modal drawer** covers the page, and the page behind should be out of reach until it closes. Each needs its own focus rules.",
          table({
            caption: "Two menu patterns and the focus rules each needs",
            columns: ["Behaviour", "Inline disclosure", "Modal drawer or full-screen menu"],
            rows: [
              ["Trigger", "A real button with aria-expanded and aria-controls", "The same, and the panel has role=\"dialog\", aria-modal=\"true\" and a label"],
              ["Focus on open", "Stays on the button; the next Tab enters the menu", "Moves into the panel, usually to the first link"],
              ["Tab past the last item", "Continues into the page", "Loops back to the first item; the page behind is inert"],
              ["Escape", "Helpful: closes the menu and leaves focus on the button", "Expected: closes the menu and returns focus to the button"],
              ["Page scrolling", "Unchanged", "Locked while the menu is open"],
            ],
            note: "Based on the W3C ARIA Authoring Practices disclosure and modal dialog patterns.",
          }),
          "Trap focus only when the menu behaves as a modal. A disclosure that traps focus stops a keyboard user from reaching the page. A drawer that does not contain focus lets Tab wander behind the overlay into links nobody can see.",
        ],
      },
      {
        heading: "How this website's own header does it",
        blocks: [
          "The MSPixelPulse header uses the modal drawer pattern below 1,280 CSS pixels. You can try it now by narrowing this window. Here is what the code in the header component does, step by step.",
          ol([
            "The trigger is a real button with aria-expanded, aria-controls=\"public-mobile-navigation\", and a label that switches between “Open menu” and “Close menu”. It is 2.75rem, or 44 CSS pixels, square.",
            "While closed, the panel has aria-hidden and the inert attribute, so its links cannot be reached with Tab or read by a screen reader.",
            "The panel itself has role=\"dialog\", aria-modal=\"true\" and the label “Site navigation”.",
            "On opening, focus moves to the first link after 80 milliseconds, which lets the opening animation start first.",
            "Tab on the last item returns to the first, and Shift+Tab on the first goes to the last.",
            "Escape closes the menu and puts focus back on the menu button. The same clean-up runs however the menu closes, including choosing a link.",
            "Scrolling is locked on both the html and body elements while the menu is open, and their previous values are restored on close.",
          ]),
          callout("One thing to improve if you copy it", "The close button is the same header button that opened the menu, and it sits outside the looped panel. Keyboard users close the menu with Escape rather than tabbing to it. That works, and touch users tap the button, but a close control inside the loop is clearer for anyone who does not know about Escape."),
        ],
      },
      {
        heading: "A minimal version you can adapt",
        blocks: [
          "This framework-neutral outline follows the same steps. Use hidden if the panel does not animate; use inert with aria-hidden, as our header does, if it does.",
          ol([
            "Markup: <button type=\"button\" aria-expanded=\"false\" aria-controls=\"site-menu\">Menu</button> and <div id=\"site-menu\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Site navigation\" hidden> containing a <nav> with your links.",
            "open(): remove hidden, set aria-expanded=\"true\", set overflow: hidden on html and body, then move focus to the first link in the panel.",
            "While open, listen for keydown: Escape calls close(); Tab on the last item focuses the first; Shift+Tab on the first item focuses the last.",
            "close(): set hidden, set aria-expanded=\"false\", restore the previous overflow values, then call button.focus().",
            "In a single-page app, call close() when a menu link is chosen, so focus and scrolling are reset on the new page.",
            "For a disclosure instead of a drawer, keep aria-expanded and Escape, but do not move focus on open and do not loop Tab.",
          ]),
        ],
      },
      {
        heading: "Client sites that pass the same checks",
        blocks: [
          "On the [Unity & Hope Home Care](/projects/unity-and-hope-home-care) website, a client project, the case study records that “The mobile menu keeps keyboard focus inside the panel, closes with Escape and returns focus to the menu button.” Below 1,100 pixels the desktop navigation gives way to a menu button and a slide-in panel with 56-pixel rows.",
          "On the [Nexus Education Private School](/projects/nexus-education-private-school) website, also a client project, “The menu button and FAQ questions are real buttons that report their expanded state, and menus close with Escape.” LUMINA Dental Studio, an agency demo, shows the same pattern: its mobile menu keeps tabbing inside the panel and closes with Escape.",
          "Each case study calls these considerations, not a conformance claim.",
        ],
      },
      {
        heading: "Which WCAG criteria a mobile menu touches",
        blocks: [
          table({
            caption: "WCAG 2.2 success criteria for a mobile menu",
            columns: ["Criterion", "Level", "What it means for the menu"],
            rows: [
              ["2.1.1 Keyboard", "A", "The menu button and every link work with a keyboard alone"],
              ["2.1.2 No Keyboard Trap", "A", "You can always get out. A focus loop inside a modal menu is fine because Escape closes it"],
              ["2.4.3 Focus Order", "A", "Focus moves into the menu when it opens and back to the button when it closes"],
              ["2.4.7 Focus Visible", "AA", "Every item shows a visible focus indicator, in every colour theme"],
              ["2.4.11 Focus Not Obscured (Minimum)", "AA, new in 2.2", "A sticky header, cookie banner or chat bubble does not completely hide the focused item"],
              ["4.1.2 Name, Role, Value", "A", "The button has a name and reports whether the menu is expanded"],
              ["1.4.10 Reflow", "AA, from 2.1", "The open menu works at 320 CSS pixels wide; a long menu scrolls inside its panel"],
              ["2.5.8 Target Size (Minimum)", "AA, new in 2.2", "Targets are at least 24 by 24 CSS pixels, or spaced so a 24-pixel circle around each does not overlap another"],
              ["2.5.5 Target Size (Enhanced)", "AAA", "44 by 44 CSS pixels. A good goal for the menu button and rows, not the AA minimum"],
            ],
            note: "Ontario's website rule refers to WCAG 2.0 Level AA. Reflow, Focus Not Obscured and Target Size come from WCAG 2.1 and 2.2 and are recommendations there.",
          }),
          callout("Correction", "An earlier version of this checklist listed 44-pixel touch targets as if they were the requirement. The WCAG 2.2 Level AA minimum is 24 by 24 CSS pixels (criterion 2.5.8). 44 by 44 is the Level AAA target (criterion 2.5.5), and we still recommend it for primary controls such as the menu button.", "caution"),
        ],
      },
      {
        heading: "A two-minute test script",
        blocks: [
          steps([
            {
              title: "Find the button",
              body: "Narrow the window or use a phone. Press Tab until the menu button is focused. You should see a focus outline, and a screen reader should announce a button that is collapsed.",
            },
            {
              title: "Open it",
              body: "Press Enter. In a drawer, focus should land inside the menu. In a disclosure, it stays on the button and the button now reports expanded.",
            },
            {
              title: "Tab through",
              body: "Tab past the last item. A drawer loops to the first item; a disclosure continues into the page. Nothing invisible should receive focus.",
            },
            { title: "Escape", body: "Press Escape. The menu closes and focus is back on the menu button, not at the top of the page." },
            {
              title: "Follow a link, then go Back",
              body: "Open the menu and choose a page. The new page should load with the menu closed and scrolling working. Press the browser's Back button and check the same.",
            },
            {
              title: "Resize while open",
              body: "Open the menu and widen the window past the desktop breakpoint, or rotate the phone. The page must not stay scroll-locked behind a menu that is no longer visible.",
            },
            { title: "Switch theme", body: "With the menu open, switch between light and dark themes. Text and focus outlines should stay visible." },
          ]),
        ],
      },
      {
        heading: "Common bugs and how to fix them",
        blocks: [
          table({
            caption: "Mobile menu bugs",
            columns: ["Bug", "What the user experiences", "Fix"],
            rows: [
              ["Hidden links still focusable", "Tab disappears into invisible links", "Use hidden, or inert with aria-hidden, on the closed panel; hiding it with opacity alone is not enough"],
              ["Focus dropped on close", "The next Tab starts again from the top of the page", "Return focus to the menu button whenever the menu closes"],
              ["No expanded state", "A screen reader says “button” but not whether the menu is open", "Toggle aria-expanded on the button with the panel"],
              ["A div or icon as the trigger", "It cannot be reached with Tab or activated with Enter or Space", "Use a real button element with a text label"],
              ["Scroll bleed on iPhone", "The page scrolls behind the open menu", "Lock html and body, give the panel its own scroll with overscroll-behavior: contain, and test on a real iPhone"],
              ["Scroll lock left behind", "After navigating, the page will not scroll", "Restore overflow in every close path, including route changes"],
            ],
          }),
          "What goes in the menu is covered in [small business website navigation](/blog/website-navigation-small-business-ux); whole-site launch tests are in the [AODA and WCAG procurement checklist](/blog/aoda-wcag-website-procurement-checklist); the wider phone experience is in [mobile-friendly website design](/blog/mobile-friendly-website-design-local-businesses). If your menu fails these checks, our [website accessibility service](/services/website-accessibility) fixes it in the site's code, and [UX/UI design](/services/ui-ux-design) covers navigation structure. To see one on a design for your business, ask for a [free website demo](/free-website-demo?ref=blog:keyboard-accessible-mobile-menu-checklist).",
        ],
        links: [
          { label: "Website accessibility audits and fixes", to: "/services/website-accessibility" },
          { label: "UX/UI design", to: "/services/ui-ux-design" },
        ],
      },
    ],
  },
  {
    slug: "privacy-friendly-analytics-cookie-consent-canada",
    title: "Privacy-Friendly Website Analytics and Cookie Consent in Canada",
    category: "Privacy UX",
    pillar: "Content & Brand",
    tags: ["Cookie consent", "Website analytics", "Canada privacy"],
    readingTime: "6 min read",
    excerpt: "Consent-first analytics on a small Canadian website: how this site does it, how to test yours in four consent states, and which storage needs permission.",
    seoTitle: "Cookie Consent and Privacy-Friendly Analytics in Canada",
    metaDescription: "Load analytics only after consent on a small Canadian website: a worked example, a four-state DevTools test, safe event design and a storage decision table.",
    resourceKeys: ["privacyCanada"],
    updatedAt: "2026-12-15",
    extraResources: [sources.opcConsent, sources.opcPipedaBrief, sources.ga4Pii, sources.devtoolsNetwork],
    sections: [
      {
        heading: "A banner is only one part of the privacy system",
        blocks: [
          "A cookie banner is easy to add and easy to get wrong. The common failure is not the wording; it is that analytics or advertising tags load before anyone has chosen, or keep running after someone says no. A banner that changes nothing in the browser is decoration.",
          "This guide shows how this website handles consent, how to test your own site in four states with nothing more than your browser's developer tools, how to design events that do not collect personal information, and how to decide which kinds of storage need permission. It is practical guidance, not legal advice.",
        ],
      },
      {
        heading: "How this site does it",
        blocks: [
          "This website measures visits with Google Analytics 4. Here is what happens in the browser, as written in the site's public code:",
          ul([
            "**Nothing from Google loads until 'Accept analytics'.** The Google Analytics 4 script is created and added to the page only after a visitor grants analytics consent. Before that there is no tag manager container, no Google script and no analytics cookie.",
            "**Page-speed monitoring is separate.** The live site also runs Vercel Speed Insights, which reports how quickly public pages load. It is served from our own domain, sets no cookies, skips sign-in and account pages and strips query strings, so it is not tied to the analytics choice.",
            "**Two plain choices, side by side.** The banner shows 'Essential only' and 'Accept analytics' on its first screen, at the same size and weight, with a 'Cookie details' link. Closing it with the X counts as essential only.",
            "**Advertising stays off, even after acceptance.** Consent signals for ad storage, ad user data and ad personalization are always sent as denied, and Google signals and ad personalization are switched off in the configuration.",
            "**Private areas are never tracked.** Sign-in, registration and account portal pages are excluded whatever the visitor chose.",
            "**Page addresses are trimmed.** Before an address is sent, it is reduced to the path plus recognised campaign and ad-click parameters. Values that look like an email address or phone number are dropped, and the same check runs on every event parameter.",
            "**The choice can be changed.** 'Cookie preferences' in the footer reopens the banner. Switching from accepted to essential only reloads the page, so the analytics script is gone rather than paused.",
          ]),
          callout("What is stored either way", "The choice itself is kept in the browser's local storage, so the banner does not return on every page. The site also keeps a first-party session entry noting the first page and traffic source of the visit. It holds no personal data and is sent to us only if the visitor submits a form."),
        ],
      },
      {
        heading: "Test your site in four consent states",
        blocks: [
          "Open a private browser window and its developer tools (F12, or Cmd+Option+I on a Mac). Use the Network panel with 'Preserve log' ticked, and the Application panel (Storage in Firefox) to see cookies and local storage. Then work through each state:",
          table({
            caption: "Four-state consent test",
            columns: ["State", "How to get there", "Network panel: expect", "Storage: expect"],
            rows: [
              ["Unset (first visit)", "A fresh private window, with the banner showing", "No requests to analytics or ad domains; filter for 'google', 'facebook' and any other tool you use to be sure", "No analytics cookies (for Google Analytics they start with _ga)"],
              ["Essential only", "Choose the essential option, then visit three pages", "Still no analytics or ad requests, on any page", "The saved choice and genuinely essential items only"],
              ["Granted", "Accept analytics, then visit three pages", "The analytics script loads once, then a page-view request on each page", "Analytics cookies appear"],
              ["Changed later", "Reopen preferences and switch to essential only", "No analytics requests after the change, including after the next page", "The choice is updated; older analytics cookies may remain until they expire unless your site removes them"],
            ],
            note: "Make sure your cookie notice describes what really happens in the last row. Repeat the essential and granted tests on a phone, because mobile layouts sometimes use a different banner.",
          }),
          checklist([
            "Reload after each choice. A choice that does not survive a reload is not a choice.",
            "Submit a test form in the essential-only state. Forms must work without analytics.",
            "Visit pages with maps, videos or booking widgets. Embeds can set their own cookies regardless of your banner.",
            "Check that the banner can be reached and used with a keyboard, and that its buttons are announced by a screen reader.",
          ], "While you are in there"),
        ],
      },
      {
        heading: "Record what happened, not what was written",
        blocks: [
          "Useful analytics answer business questions: which pages lead to inquiries, which campaigns bring people who get in touch. None of that needs a name. Google's [policy on personally identifiable information](https://support.google.com/analytics/answer/6366371?hl=en) forbids sending names, emails or phone numbers to Analytics, and warns that they leak in through page addresses, page titles and form fields.",
          ul([
            "Name events after actions: form sent, phone number tapped, booking button pressed.",
            "Send the type of form and where it was, never its contents. On this site the lead event carries only the lead type and the form it came from.",
            "Count a conversion only after your server confirms it. [Website form to CRM lead routing](/blog/website-form-crm-lead-routing) explains why.",
            "Never put personal details in an address, such as a thank-you page URL that includes the visitor's email.",
            "Keep the list short. Each event should answer a question someone will actually ask.",
          ]),
          table({
            caption: "Safer event design",
            columns: ["Instead of", "Send"],
            rows: [
              ["A form event containing the message text", "A lead event with only the type of request, such as a quote request"],
              ["A page view of a thank-you address containing the visitor's email", "A page view of the plain thank-you address"],
              ["A click event that records the phone number dialled", "A phone-tap event with the page it happened on"],
            ],
          }),
        ],
      },
      {
        heading: "Which storage needs permission?",
        blocks: [
          table({
            caption: "Essential, analytics and advertising storage",
            columns: ["Category", "Examples", "Cautious default for a small site", "Watch out for"],
            rows: [
              ["Essential", "Sign-in sessions, security tokens, a shopping cart, the saved cookie choice, a theme preference", "No opt-in needed; describe it in your cookie notice", "Calling something essential because it is convenient"],
              ["Analytics", "Google Analytics 4, privacy-focused analytics tools, heatmaps, session recordings", "Off until the visitor opts in", "Session recordings can capture what people type; treat them as higher risk"],
              ["Advertising", "Ad pixels, remarketing tags, ad conversion linking", "A separate opt-in, never bundled into 'analytics'", "Ad platforms can combine data across many sites"],
            ],
            note: "This table describes a cautious default, not a legal threshold.",
          }),
          "Canada's federal private-sector privacy law, PIPEDA, rests on consent and on limiting collection to identified purposes; the Privacy Commissioner's [PIPEDA in brief](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/) explains which organizations it covers, and notes that Alberta, British Columbia and Quebec have their own private-sector laws. The Commissioner's [guidelines for meaningful consent](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/) describe what makes consent count: key information up front, in plain language, with real choices.",
          callout("Not legal advice", "Your obligations depend on your province, your sector and what you collect. Confirm them with a qualified adviser, especially before adding advertising tags.", "caution"),
        ],
      },
      {
        heading: "Where advertising fits, and how we can help",
        blocks: [
          "Running ads changes the picture. Ad conversion measurement may need advertising consent signals and a separate visitor choice. Our [Google Ads management](/services/google-ads-management) service measures calls, forms and bookings with Google Analytics 4 and Google Tag Manager, set up to respect visitor consent.",
          "For a website project, the $150 CAD Analytics setup add-on (consent-aware measurement for agreed website actions) is listed in the [pricing builder](/pricing). Search Console needs no cookies on your site at all, and is part of [website SEO](/services/website-seo) work.",
          "Before adding any new tag, run it through a [third-party script audit](/blog/third-party-script-audit-small-business), and read [how to measure website and ad performance](/blog/measure-website-and-ad-performance) for what to do with the numbers. To see a consent-first design for your own site, request a [free website demo](/free-website-demo?ref=blog:privacy-friendly-analytics-cookie-consent-canada).",
        ],
        links: [
          { label: "Website SEO", to: "/services/website-seo" },
          { label: "Google Ads management", to: "/services/google-ads-management" },
        ],
      },
    ],
  },
  {
    slug: "real-photos-stock-ai-website-trust",
    title: "Real Photos, Stock Images, or AI Visuals: What Supports Website Trust?",
    category: "Visual Trust",
    pillar: "Content & Brand",
    tags: ["Website photography", "AI images", "Brand trust"],
    readingTime: "8 min read",
    excerpt: "Use real photography when customers need evidence, licensed stock for supporting context, and clearly illustrative AI visuals where they cannot be mistaken for people, places, or results.",
    seoTitle: "Real Photos vs Stock vs AI Visuals for Website Trust",
    metaDescription: "Choose real photos, licensed stock, or AI visuals by evidence needs, permissions, disclosure, alt text, responsive crops, performance, and brand trust.",
    openingHeading: "Choose the image based on what it needs to prove",
    challenge: "A synthetic storefront, employee, project, customer, or product can be mistaken for evidence. Real photography is strongest where identity and workmanship matter. Stock and AI visuals can support abstract ideas, but their role and licensing or disclosure need care.",
    priorities: ["Use current real photos for people, locations, products, facilities, and completed work when evidence matters.", "Confirm licences, model or property permissions, and usage restrictions for stock assets.", "Avoid AI visuals that invent clients, reviews, awards, staff, results, or physical premises.", "Provide suitable alternatives, responsive crops, dimensions, and optimized files."],
    steps: [{ title: "Create an evidence map", body: "List the visual questions customers need answered on each page." }, { title: "Build a shot and asset plan", body: "Choose real, stock, illustration, or AI support based on purpose, risk, budget, and maintenance." }, { title: "Review for misrepresentation", body: "Check labels, captions, context, permissions, alt text, and whether a reasonable visitor could misunderstand." }],
    measurement: "Review proof-section use, customer questions, image performance, accessibility, source records, and corrections. Do not claim one visual type always converts better without testing.",
    nextStep: "Prioritize a small library of real, reusable people, place, process, and detail photos instead of filling every section with generic imagery.",
    resourceKeys: ["waiImages", "helpfulContent", "wcag"],
  },
  {
    slug: "honest-case-studies-demo-labels-website-agency",
    title: "Case Studies You Can Trust: Reading a Web Designer's Portfolio, and Writing Your Own",
    category: "Portfolio Trust",
    pillar: "Content & Brand",
    tags: ["Case studies", "Demo websites", "Agency trust"],
    readingTime: "9 min read",
    excerpt: "What each portfolio label proves and what it does not, eight questions to ask a web designer, the red flags, and a case-study template for your own website that never needs an invented number.",
    seoTitle: "How to Check a Web Designer's Portfolio and Case Studies",
    metaDescription: "Check a web designer's portfolio: what client, freelance and demo labels prove, the red flags to spot, and a case study template that needs no invented numbers.",
    resourceKeys: ["helpfulContent", "reviews", "privacyCanada"],
    updatedAt: "2026-12-15",
    extraResources: [sources.competitionGeneralImpression],
    sections: [
      {
        heading: "One standard for buyers and for writers",
        blocks: [
          "A portfolio is the main evidence most small businesses use to choose a web designer, and a case study is one of the most persuasive pages any service business can publish. Both depend on every claim being checkable. Part 1 is for buyers reading a designer's portfolio. Part 2 is for any business writing its own case studies, whether you build websites, renovate kitchens or run a salon.",
          "We use our own portfolio as the worked example throughout, including its limits.",
        ],
      },
      {
        heading: "Part 1: What portfolio labels prove, and what they do not",
        blocks: [
          "A label tells you what kind of evidence you are looking at. On 15 December 2026 the [MSPixelPulse projects page](/projects) listed 20 published projects: 3 client projects, 2 founder freelance projects, 1 piece of founder's in-house work and 14 demos or concepts (8 labelled Agency Demo, 3 Concept Website, 2 Industry Concept and 1 Concept Project).",
          table({
            caption: "Portfolio labels and what each one can show",
            columns: ["Label", "Examples on our site", "What it proves", "What it does not prove"],
            rows: [
              ["Client project", "Nexus Education Private School website and LMS codebase; Unity & Hope Home Care", "A business hired the agency, and the work is live or documented in a way you can check", "That the client is happy, or any traffic, ranking or revenue result. Our case study pages say “No traffic, ranking or revenue results are claimed.”"],
              ["Founder freelance project", "Aimze Studio Salon & Spa; Dazzling Smile Dental Clinic", "The founder's own design and build skill on real businesses", "An agency engagement. The disclosure says each was “Not contracted through MSPixelPulse.”"],
              ["Founder's in-house work", "CanSTEM Education Private School", "Experience inside a working school website team", "A client relationship: “Not an MSPixelPulse client engagement.” The case study says the site belongs to the school and is not one person's build"],
              ["Agency Demo, Concept Website, Industry Concept", "Bloom by Maryam Flower Boutique; Yemi Hair Affordables; LUMINA Dental Studio", "Interface craft, responsive layouts and accessibility behaviour you can test yourself on a live address", "That a real business uses it, or any customer result. Products, prices, menus and reviews are sample content"],
              ["Concept Project", "BrightPath Autism & Child Development Center", "How the studio would approach a sector", "Client work. Our projects page describes concepts as ideas for fictional organizations, “Not client work.”"],
            ],
            note: "Counts and labels from src/data/projects.js on 15 December 2026.",
          }),
          "Demos are not second-class evidence. You can often learn more from a working demo than from screenshots, because you can try it: open the menu with a keyboard, narrow the window, submit a form with a mistake. What a demo cannot show is how a studio handles a real client's content, deadlines and approvals. For that, look at labelled client work and ask the questions below.",
        ],
      },
      {
        heading: "Eight questions to ask before you trust a portfolio",
        blocks: [
          ol([
            "**Is it live?** Open it. If it is not, ask why. Our Dazzling Smile case study, for example, is described from an Internet Archive copy and says plainly that the live site is unavailable.",
            "**Whose domain is it on?** A real business's site usually sits on its own domain. Our demos run on our own subdomains, such as flower.mspixelpulse.com, which is one quick way to tell them apart.",
            "**What exactly was your role?** Design, build, writing, hosting, updates? On a team project, the honest version names one person's part, as our CanSTEM case study does.",
            "**Was it contracted through your business?** Work a founder did before starting the agency is real experience, but it is not proof of how the agency delivers.",
            "**Which numbers are verified, and how?** A count such as 207 courses can be checked on the live site. “Leads up 300%” needs a source, a period and the client's permission.",
            "**When was this last checked?** Look for a date. Every MSPixelPulse case study shows when its statements were last verified.",
            "**Can I speak to the client?** A reasonable request for client work. A refusal can be fair, but then weigh the example less.",
            "**What was left out or did not work?** Honest case studies name limits. If every project was flawless, the page is marketing, not evidence.",
          ]),
        ],
      },
      {
        heading: "Red flags in a web designer's portfolio",
        blocks: [
          ul([
            "Concept or practice sites with no label, or a label hidden on the detail page only.",
            "Round-number results with no source, period or client name, such as “3x more leads”.",
            "Testimonials with only a first name and a stock photo, or praise you cannot trace to a real review.",
            "Logos of well-known companies with no case study or explanation behind them.",
            "Badges or certifications you cannot confirm with the organization that issues them.",
            "Screenshots only, with no live links and no reason given.",
          ]),
          "These are not only trust problems. Competition Bureau Canada explains that a court judging whether marketing is misleading looks at the general impression it creates, not only its literal words, and it lists the use of tests and testimonials among the provisions where that test applies. An unlabelled demo next to the words “our clients” can create a false impression even if no single sentence is untrue. For reviews in particular, see [how to show Google reviews on your website](/blog/google-reviews-on-business-website).",
        ],
      },
      {
        heading: "Part 2: The anatomy of a case study page",
        blocks: [
          "The second half of this guide is for writing your own. Each MSPixelPulse case study is built from the same fields, and each field answers a question a buyer would otherwise have to ask you.",
          table({
            caption: "Case study sections and the question each one answers",
            columns: ["Section", "The reader's question", "Example from our case studies"],
            rows: [
              ["Overview", "What is this, and who did what?", "Nexus Education: “The project repository describes the site as built and maintained by MSPixelPulse Web Solutions, and the live footer carries the same credit.”"],
              ["Problem", "Is their situation like mine?", "Unity & Hope: families usually look for home care “when something has changed”"],
              ["Audience", "Who was it built for?", "Older adults: “Read comfortably and reach the phone number in one tap.”"],
              ["Objectives", "What were you trying to achieve?", "“Ask only for what is needed for a first conversation.”"],
              ["Design and development", "How did you approach it?", "Nexus Education: catalogue search puts an exact course code first, then code prefixes, then title matches"],
              ["Features", "What does it actually do?", "Unity & Hope's Request Care form, which warns visitors against sending medical records"],
              ["Responsive", "Will it work on my customers' phones?", "“Checked at 390 pixels wide, the home page did not scroll sideways.”"],
              ["Accessibility", "Can everyone use it?", "Specific behaviours, ending with “These are considerations, not a conformance claim.”"],
              ["Challenges and solutions", "What went wrong, and how was it handled?", "“Stock photography could be read as real clients or staff.” Solution: “Photos carry a note that the models are not identified as clients or employees.”"],
              ["Outcome", "What can I verify for myself?", "A live address and facts anyone can count"],
              ["Verified on", "Is this still true?", "A date, such as 12 December 2026"],
            ],
          }),
          "Writing challenges as pairs, a challenge and the solution, does two jobs: it shows judgment, and it admits the project had constraints, which makes the rest of the page more believable. For a demo, our project page changes the problem heading to “What a business like this needs”, so no one reads it as a real client's brief.",
        ],
      },
      {
        heading: "Outcomes without invented numbers",
        blocks: [
          "Most small businesses do not have clean before-and-after analytics for a project, and that is fine. These outcomes are true, checkable and still persuasive:",
          ul([
            "**Counts anyone can check, with a date.** Bloom by Maryam (Industry Concept): “Counted in source and confirmed live: 16 products, 16 occasion pages, 13 event pages, three subscription plans and nine delivery areas.”",
            "**A verified date.** Yemi Hair Affordables (Agency Demo) is verified on 12 December 2026 and states that “No orders are placed and no payments are taken through the site.” Our case study pages add: “Every statement on this page was checked against the live site or the project source” on that date.",
            "**What was deliberately not built.** AUREL FRAME (Agency Demo): “Not configured by design: booking, payment, email delivery and analytics.” For Aimze Studio, a founder freelance project, the case study says appointments are requested by phone or WhatsApp rather than through an online booking system.",
            "**What the evidence cannot show.** Dazzling Smile: “No inner pages, live behaviour or results can be verified at this time.”",
            "**Real performance numbers, only with permission and a source.** If a client gives you enquiry counts from their own analytics, name the period and the source, and get written permission to publish them.",
          ]),
          "For evidence inside articles and service pages, rather than project pages, including how to use AI drafting without inventing experience, see [original evidence and E-E-A-T for small business content](/blog/original-evidence-eeat-small-business-content).",
        ],
      },
      {
        heading: "Permissions and attribution checklist",
        blocks: [
          checklist([
            "Written permission to name the client, link to the site and show screenshots.",
            "Agreement on who is credited. Our site credits founder freelance and in-house work to Mahak Patel rather than the agency, and an automated test fails if the structured data for those projects names the agency as creator.",
            "Screenshots cleaned of personal data: names, email addresses, student or patient details, order numbers.",
            "Licences confirmed for every photo, with stock photos labelled as stock wherever they could be mistaken for staff, customers or results.",
            "Reviews and quotes used only with consent and a source; a review you moderate is not evidence of results.",
            "A label and a one-sentence disclosure on every demo, concept or non-client project, on both the card and the detail page.",
            "A verified-on date, and a reminder to re-check the page when the client's site changes or the relationship ends.",
          ], "Before a case study goes live"),
        ],
      },
      {
        heading: "A fill-in case study template for a salon or contractor",
        blocks: [
          "Copy this structure for one project. The bracketed parts are prompts, not facts; replace each with something you can show or check.",
          steps([
            {
              title: "Headline",
              body: "[Service] for [type of customer] in [area], [month and year]. For example: “Kitchen refit for a family home in Brampton, spring 2026.”",
            },
            {
              title: "The situation",
              body: "Two or three sentences in the customer's words: what was wrong, what they had tried, what they were worried about.",
            },
            { title: "What we did", body: "The work in plain steps, with the one decision that mattered most and why you made it." },
            {
              title: "What we did not do",
              body: "Anything excluded or handed to someone else, such as permits, electrical work or colour correction by a specialist.",
            },
            { title: "Photos", body: "Before and after photos you took, dated, from the same angle. Say if any image is illustrative." },
            {
              title: "What you can check",
              body: "A fact from your own records, such as finished within the quoted dates, or a link to the customer's own review with their permission.",
            },
            { title: "One clear next step", body: "A single action named for what happens next, such as “Ask about a similar project”." },
          ]),
          "Place the action twice: near the top for visitors who already know they want to talk, and at the end for everyone else. Our own project pages do this with a “Request a similar project” button in the opening section and again at the end, beside a link to browse all projects. If you would like to see how a project page like this could look for your business, start with a [free website demo](/free-website-demo?ref=blog:honest-case-studies-demo-labels-website-agency).",
        ],
        links: [
          { label: "Browse labelled MSPixelPulse projects", to: "/projects" },
          { label: "About the founder and how work is credited", to: "/about" },
        ],
      },
    ],
  },
];

export const leadGenerationBlogPosts = [
  ...localSeoPosts,
  ...conversionPosts,
  ...aiSearchPosts,
  ...platformPosts,
  ...performancePosts,
  ...trustPosts,
].map(makePost);

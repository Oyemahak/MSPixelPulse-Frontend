import { callout, checklist, figure, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, demoCta, founderByline, sources } from "./sources.js";

// Existing URL, substantially expanded on 12 December 2026 with published CAD
// ranges, Toronto and GTA context, recurring costs and a worked example. It
// owns the informational "how much does a website cost" question; /pricing
// owns MSPixelPulse's own packages. The slug and publish date are unchanged.
const slug = "small-business-website-cost-canada";

export const smallBusinessWebsiteCostPost = {
  slug,
  title: "How Much Does a Small Business Website Cost in Canada?",
  category: "Planning",
  tags: ["Website cost", "Small business", "Canada", "Toronto", "GTA"],
  excerpt:
    "Published CAD price ranges for every route, from do-it-yourself builders to Toronto agencies, plus the recurring costs quotes leave out and a worked example you can copy.",
  seoTitle: "Small Business Website Cost in Canada and the GTA",
  metaDescription:
    "What a small business website costs in Canada and the Toronto area: published CAD ranges by route, recurring costs, a worked example and quote tips.",
  cover: "/blog/small-business-website-cost-canada.webp",
  coverAlt: "Editorial cover showing a laptop website estimate with pricing cards and Canadian small business planning cues",
  ...founderByline,
  publishedAt: "2026-07-12",
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "A Canadian small business can spend anything from a few hundred dollars a year on a do-it-yourself builder to $3,000–$20,000 for a professionally built site, plus recurring costs for the domain, hosting and upkeep. In the Toronto area, one agency's 2026 guide puts 1–5 page sites at $3,000–$7,500 and 6–20 page sites at $7,500–$20,000.",
    points: [
      "MSPixelPulse publishes starting prices of **$1,000 CAD** (one page), **$2,000** (up to five core pages) and **$3,000** (up to ten). Our packages and plan builder are on the [pricing](/pricing) page.",
      "The build is one cost. The domain, hosting, maintenance and payment fees continue every year.",
      "Compare quotes by what is included, not by the headline number.",
    ],
  },
  sections: [
    {
      heading: "Published price ranges, by route",
      blocks: [
        "There is no single fixed price, because a one-page brochure site, a WordPress site, an online store and a custom application need very different amounts of planning, design, development, content and testing. The table uses prices that vendors and providers publish, so you can check each one.",
        table({
          caption: "What each route costs, from published sources",
          columns: ["Route", "Published price (CAD unless noted)", "Suits"],
          rows: [
            ["Do-it-yourself website builder", "Squarespace lists four plans at CA$21–$109 a month, billed annually. GoDaddy's Canadian guide says builders typically cost $170–$336 a year", "Owners with time, simple needs and a willingness to learn the tool"],
            ["Online store on a hosted platform", "Shopify Canada lists Basic at $37, Grow at $99 and Advanced at $389 a month, billed yearly, plus online card fees of 2.8% + 30¢ on Basic", "Selling products without managing servers"],
            ["Founder-led studio (MSPixelPulse)", "From $1,000 (one page), $2,000 (up to five core pages), $3,000 (up to ten); e-commerce from $4,000", "Small businesses that want a custom site and one named contact"],
            ["Toronto agency, brochure site (1–5 pages)", "$3,000–$7,500", "Businesses wanting an agency team and process"],
            ["Toronto agency, small business site (6–20 pages)", "$7,500–$20,000", "Established businesses with many services or locations"],
            ["Toronto agency, standard online store", "$15,000–$60,000 for up to about 500 SKUs (products and their variants)", "Retailers with larger catalogues or integrations"],
            ["Custom web application", "$35,000–$150,000 or more", "Businesses whose website is really software"],
          ],
          note: "Sources: squarespace.com/pricing; shopify.com/ca/pricing; GoDaddy Canada, “How much does it cost to build a website in Canada?”, 22 April 2026; MSPixelPulse [pricing](/pricing); Shift8 Web, “Pricing Web Design in Toronto: 2026 Guide for Business Owners”, 23 April 2026. All checked 12 December 2026. Prices exclude tax and change over time.",
        }),
      ],
    },
    {
      heading: "Why Toronto and GTA quotes vary so much",
      blocks: [
        "Two businesses asking for “a five-page website” in the same city can receive quotes of $750 and $7,500. Both can be honest. The difference is mostly time, and who is spending it.",
        ul([
          "**Hourly rates differ.** The Toronto agency guide cited above lists freelance developers at $60–$120 an hour and senior agency work at $100–$185 an hour.",
          "**The amount of thinking differs.** A template with your logo takes hours. Planning the structure around how your customers decide, writing the copy and designing from scratch takes weeks.",
          "**Team size differs.** An agency quote includes project management, design, development and testing by different people. A solo developer or founder-led studio carries less overhead.",
          "**Inclusions differ.** One quote includes copywriting, photography direction, redirects and a month of fixes; another includes none of them.",
        ]),
        "At the lower end of the GTA market, including monthly plans, the trade-offs are different again. We go through them in [affordable website design in Brampton: budget by budget](/blog/affordable-website-design-brampton-budget-guide).",
      ],
    },
    {
      heading: "What actually changes the price",
      blocks: [
        "The biggest cost drivers are page count, depth of custom design, content writing, booking or payment features, product catalogue setup, integrations, accessibility work, speed optimization and what happens after launch. To make that concrete, these are the add-on prices shown in our own plan builder.",
        table({
          caption: "Examples of how features add to a base price (MSPixelPulse plan builder)",
          columns: ["Add-on", "Published price (CAD)", "What it covers"],
          rows: [
            ["Copywriting support", "$450", "Shaping clear page copy from approved business information"],
            ["Content migration", "$350", "Moving and formatting agreed content from an existing site"],
            ["Blog or resource setup", "$300", "A reusable article listing and article layout"],
            ["Booking integration", "$450", "Connecting an agreed third-party appointment tool"],
            ["Advanced forms", "$350", "Multi-step or conditional inquiry forms"],
            ["Analytics setup", "$150", "Consent-aware measurement of agreed actions"],
            ["Expanded local SEO setup", "$300", "Additional local intent, metadata and structured content"],
          ],
          note: "Source: the plan builder on MSPixelPulse [pricing](/pricing), checked 12 December 2026. Other providers price these differently or bundle them.",
        }),
        "An online store adds product data, payments, shipping, taxes, policies, emails and operational testing. A custom web application adds user accounts, data, permissions and integration work. Those categories are not interchangeable with a brochure site, which is why their ranges sit so much higher.",
      ],
    },
    {
      heading: "Recurring costs most quotes leave out",
      blocks: [
        figure({
          src: "/blog/illustrations/website-cost-one-time-vs-recurring.svg",
          alt: "Two columns comparing one-time website costs, such as planning, design, build and content, with recurring costs, such as domain, hosting, maintenance, tools and payment fees",
          width: 880,
          height: 660,
          caption: "A website has a one-time cost and a yearly cost. Budget for both.",
        }),
        table({
          caption: "Typical recurring costs",
          columns: ["Item", "Published figure", "Source"],
          rows: [
            ["Domain name", "About $20 a year", "GoDaddy Canada guide"],
            ["Hosting", "Roughly $6–$100 a month, depending on the type of site; the Toronto agency guide lists $40–$150 a month for hosting alone", "GoDaddy Canada guide; Shift8 Web guide"],
            ["Maintenance", "$75–$250 a month for basic managed WordPress care, or hourly. MSPixelPulse charges $25 per approved hour", "Shift8 Web guide; MSPixelPulse pricing"],
            ["Website builder subscription", "CA$21–$109 a month on Squarespace, billed annually", "Squarespace pricing"],
            ["Card processing", "2.9% + C$0.30 per domestic card payment on Stripe", "Stripe Canada pricing"],
            ["Paid plugins, booking tools, email", "Varies by tool", "Each vendor's price list"],
          ],
          note: "All checked 12 December 2026.",
        }),
        "A responsible proposal says which of these are included and which stay with you. Also confirm who owns the domain, source files, accounts, content and analytics. Clear ownership stops you paying again for access later. What ongoing care should involve is covered in [what is included in professional website maintenance](/blog/website-maintenance-small-businesses).",
      ],
    },
    {
      heading: "A worked example",
      blocks: [
        callout(
          "This is an illustration, not a quote",
          "The business is fictional. The figures are arithmetic on published prices so you can see how a first-year budget is put together.",
        ),
        "A plumbing company in the GTA wants five pages (home, services, service area, about, contact), online booking and basic measurement.",
        table({
          caption: "First-year budget from published figures",
          columns: ["Line", "Figure (CAD)", "Basis"],
          rows: [
            ["New website, 2–5 pages", "$2,000", "MSPixelPulse plan builder: $1,000 base plus $1,000 for 2–5 pages"],
            ["Booking integration", "$450", "Plan builder add-on"],
            ["Analytics setup", "$150", "Plan builder add-on"],
            ["Plan builder estimate", "$2,600", "Confirmed or adjusted in a written quote"],
            ["Domain", "About $20", "GoDaddy Canada guide"],
            ["Hosting for a year", "About $72–$1,200", "$6–$100 a month, depending on the host chosen"],
            ["Maintenance", "$300", "Illustration: one approved hour a month at $25"],
          ],
          note: "The booking tool's own subscription, if it has one, is extra. Prices exclude tax.",
        }),
        "The point of the exercise is the shape, not the total: a one-time figure you can plan for, and a yearly figure that never goes away.",
      ],
    },
    {
      heading: "How to compare quotes",
      blocks: [
        "Compare what is included, not just the headline price. A lower quote may simply cover fewer pages, less content support, a reused theme or no checks after launch. Ask every provider to describe the final pages, the editing workflow and the launch responsibilities in plain language.",
        checklist([
          "How many pages and how many rounds of revisions?",
          "Is the design custom, or an adapted template?",
          "Who writes the copy and sources the images?",
          "Are mobile layouts tested on real phones?",
          "Are page titles, descriptions and redirects from the old site included?",
          "Is the contact form tested, and are analytics set up?",
          "What happens in the first weeks after launch if something is wrong?",
          "Which recurring costs will I pay, to whom, and in whose name are the accounts?",
        ]),
      ],
    },
    {
      heading: "Prepare for a more accurate estimate",
      blocks: [
        "Before requesting a quote, list your services or products, the pages you think you need, your current website, examples you like, the content you already have, any integrations, deadlines, and the action you want visitors to take. Separate what must be there at launch from ideas for later. That lets a provider recommend a useful first phase instead of hiding uncertainty inside a wide range.",
        ul([
          "Name the main audience and the area you serve.",
          "Identify required forms, payments, bookings, catalogues or private areas.",
          "Confirm who will provide copy, photography, logos and policies.",
          "Ask for mobile, accessibility, search, analytics and post-launch checks in writing.",
        ]),
        h3("Where our own prices live"),
        "This guide describes the market. Our own packages, the plan builder and the scope notes are on the [pricing](/pricing) page, and the [small-business website service](/services/small-business-websites) page explains how a project runs. If you run a school, the numbers are different: see [how much a private school website costs in Canada](/blog/private-school-website-cost-canada).",
      ],
    },
  ],
  faq: [
    {
      question: "Why is one quote $750 and another $15,000 for the same site?",
      answer: "They are rarely for the same site. The cheaper quote usually assumes a template, your own text and little planning. The dearer one includes strategy, custom design, writing, testing and a team. Line the quotes up by inclusion and the gap makes sense.",
    },
    {
      question: "Is a website a one-time cost?",
      answer: "No. The build is one-time. The domain, hosting, maintenance, paid tools and payment fees recur for as long as the site is live.",
    },
    {
      question: "Is it cheaper to pay monthly?",
      answer: "At first, yes. Over three years a monthly plan can cost as much as or more than a one-time build, and you may not own the result. Work out the 36-month total and ask what you keep if you cancel.",
    },
    {
      question: "Do published prices include tax?",
      answer: "Ours do not. MSPixelPulse prices are in CAD and exclude applicable tax unless stated otherwise. Check each provider's terms.",
    },
  ],
  resources: [
    sources.godaddyCaCost,
    sources.torontoAgencyGuide,
    sources.squarespaceCa,
    {
      label: "Shopify Canada: Pricing",
      url: "https://www.shopify.com/ca/pricing",
      note: "Published plan prices and card rates in CAD (checked 12 December 2026).",
    },
    sources.stripeCa,
  ],
  relatedService: { to: "/services/small-business-websites" },
  related: [
    "affordable-website-design-brampton-budget-guide",
    "website-maintenance-small-businesses",
    "free-website-demo-before-you-pay",
  ],
  finalCta: demoCta(slug, {
    heading: "See your website direction before you commit a budget",
    body: "Tell us what your business does and what the site needs to achieve. MSPixelPulse prepares a free personalised demo, so the quote that follows is for something you have already seen.",
    label: "Request my free demo",
  }),
};

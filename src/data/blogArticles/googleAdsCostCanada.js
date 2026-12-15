import { callout, checklist, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, consultationCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "google-ads-cost-small-business-canada";

export const googleAdsCostCanadaPost = {
  slug,
  title: "How Much Do Google Ads Cost for a Small Business in Canada?",
  category: "Google Ads",
  pillar: "Marketing & Ads",
  tags: ["Google Ads", "Advertising budget", "Small business", "Canada", "PPC management"],
  excerpt:
    "Two separate costs: what you pay Google for clicks, and what you pay someone to manage the account. What Canadian businesses actually spend on each, what Google's billing rules mean for your budget, and how to set a first test budget you can afford to learn from.",
  seoTitle: "Google Ads Cost for Small Businesses in Canada",
  metaDescription:
    "What Google Ads costs a Canadian small business: click prices, a realistic test budget, published management fees, and Google's billing rules.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a dollar symbol beside the words Google Ads costs in Canada, with chips for ad spend, management and setup",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  // 15 Dec 2026: the FAQ on our own Google Ads price now says the packages are published.
  updatedAt: "2026-12-15",
  shortAnswer: {
    text: "Google Ads has two costs. **Ad spend** is what Google charges for clicks; you set the budget and there is no minimum. **Management** is what an agency or freelancer charges to run the account. Canadian published management fees for small accounts mostly start between about $300 and $800 a month, and Canadian agency guides we read suggest roughly $500 to a few thousand dollars a month in ad spend depending on how competitive your trade and city are. Start with a budget you can afford to lose while you learn, and make sure calls and forms are tracked before you spend it.",
    points: [
      "One click on a competitive Toronto search can cost $10 to $30 or more, so a small budget may buy only a few dozen clicks a month.",
      "Google can spend up to twice your daily budget on a busy day, but not more than 30.4 times it in a month.",
      "Ask any manager for their fee in writing, and keep the Google Ads account in your own name.",
    ],
  },
  sections: [
    {
      heading: "The two bills: ad spend and management",
      blocks: [
        "Owners often ask “how much is Google Ads?” and get answers that mix two different things. Keep them apart from the start, because they behave differently.",
        table({
          caption: "What you pay for, and to whom",
          columns: ["Cost", "Who you pay", "How it is set", "What changes it"],
          rows: [
            ["Ad spend (clicks)", "Google, directly, from your own account", "Your average daily budget; you pay per click in most Search campaigns", "Competition for your keywords, your area, and how relevant your ads and landing page are"],
            ["Management fee", "An agency, freelancer or employee", "A flat monthly fee, a percentage of spend, or hourly", "How many campaigns, how much reporting, and whether landing pages are included"],
            ["Setup (one-time)", "The same manager, if they charge it", "Some charge nothing; others charge for account, tracking and first campaigns", "Whether conversion tracking and a landing page already exist"],
            ["Sales tax", "Google, on your ad spend", "GST/HST for Canadian billing addresses without a registration number on file (plus QST in Quebec)", "Your billing address and whether you add a registration number"],
          ],
        }),
        "If you manage the account yourself, the management fee is your own time. That is a real cost too: a small account still needs its search terms reviewed every week or two.",
      ],
    },
    {
      heading: "What one click costs",
      blocks: [
        "Google Search ads are sold in an auction that runs every time someone searches. Google's help pages say your actual cost per click is often less than your maximum bid, because “you only pay what's minimally required” to beat the ad ranked below yours. Your bid matters, but so does the quality of your ad and landing page.",
        "Published click prices vary a lot by trade and city. Some examples from two third-party sources:",
        table({
          caption: "Example cost-per-click figures (third-party data, not quotes)",
          columns: ["Search or category", "Average cost per click", "Source and notes"],
          rows: [
            ["“plumber toronto”", "$23.71", "Canopy Media, republishing Semrush data, December 2026. CAD as converted by the publisher"],
            ["“dentist toronto”", "$10.76", "Same source"],
            ["“personal injury lawyer toronto”", "$32.50", "Same source"],
            ["All industries (LocaliQ/WordStream customers)", "$5.42", "LocaliQ 2026 search advertising benchmarks. Country and currency not stated, likely mostly USD"],
          ],
          note: "Figures read on 12 December 2026. Your own prices depend on your keywords, area, schedule and ad quality, and can change week to week.",
        }),
        "The useful sum is simple. If clicks in your trade cost around $10, a $600 monthly budget buys roughly 60 clicks. If one in ten clicks becomes an inquiry, that is about six inquiries, and you still have to win the work. Those are invented round numbers to show the arithmetic, not a forecast.",
      ],
    },
    {
      heading: "How much ad spend to start with",
      blocks: [
        "Google does not set a minimum budget. Canadian guides do suggest practical starting ranges, and they are estimates, not rules.",
        ul([
          "**MarketingFlow** (a Canadian agency's own unsourced estimate, updated October 2026) suggests $500 to $1,000 a month for low to moderate competition in a smaller city, $1,500 to $3,000 for competitive categories in Toronto, Vancouver or Calgary, and $3,000 to $5,000 or more for legal, financial and busy home services in major cities.",
          "**The Social Shepherd** (a Toronto agency) says $1,500 to $3,000 a month is where campaigns have enough data to optimise, and that below about $1,000 progress is usually slow.",
        ]),
        "A sensible first budget is one you could lose entirely without harming the business, large enough that, as a rough rule of thumb, you aim for at least 100 clicks over the test. Below that, you will struggle to tell a good keyword from a lucky week.",
        h3("How Google spends your budget"),
        "You set an **average daily budget**. Google's billing page says that on any one day you may be charged up to twice that amount for most campaigns, and in any month no more than 30.4 times it. So a $20 daily budget can spend $40 on a busy Tuesday, but no more than $608 across the month. Google's own example divides a monthly amount by 30.4 to find the daily budget.",
        callout(
          "Budget in plain numbers",
          "Monthly budget ÷ 30.4 = average daily budget. $600 a month ÷ 30.4 ≈ $19.74 a day. Expect individual days to be uneven.",
        ),
        "Google's help page says GST/HST applies to Canadian billing addresses that have not added a GST/HST registration number to the payments profile (Quebec also has QST), and accounts served by Google Canada are charged sales tax based on the billing address. Ask your accountant how this applies to you.",
      ],
    },
    {
      heading: "What management costs in Canada",
      blocks: [
        "These are published list prices from Canadian providers, read on 12 December 2026. They are **third-party prices**, shown so you can recognise a normal range; they are not MSPixelPulse prices and not a recommendation of any provider. Most pages do not state a currency for every figure.",
        table({
          caption: "Published Google Ads management fees (third-party, monthly)",
          columns: ["Provider", "Published fee", "Pricing model"],
          rows: [
            ["Casa Media House (Toronto)", "From $299", "Flat packages by number of campaigns"],
            ["Digital Shift (Calgary)", "From $499 for Search", "Flat, month-to-month"],
            ["The Social Shepherd (Toronto)", "$500 / $800 / $1,200", "Flat, banded by ad spend; 90 days then monthly"],
            ["Canopy Media (Toronto)", "15–20% of ad spend, minimum $800", "Percentage of spend"],
            ["Choice OMG (Edmonton)", "From CAD $1,200", "Flat, CAD stated"],
          ],
          note: "Sources linked below. Prices change; check the provider's page before relying on any figure.",
        }),
        "Across these pages, entry-level flat fees cluster between about $300 and $800 a month. Higher tiers on these pages run from about $600 to $1,200 a month (Choice OMG's second tier is CAD $2,000), usually tied to more campaigns or higher ad spend. Canopy, the only percentage-based provider here, charges 15–20% of spend with an $800 minimum, so the percentage only matters once spend is in the thousands each month (about $4,000+ at 20%). Of these five, only Casa Media House lists a setup charge ($199 for a new account plus $99 for Google Tag Manager); Canopy and The Social Shepherd state no setup fee.",
        h3("Flat fee or percentage?"),
        "A flat fee is easier to budget and does not reward the manager for spending more of your money. A percentage scales with the work on large accounts but gives the manager a reason to recommend higher budgets. Neither is wrong. Ask how the fee changes if your budget doubles or halves.",
      ],
    },
    {
      heading: "What Google requires of anyone managing your ads",
      blocks: [
        "Google publishes rules for agencies and consultants who manage ads for other businesses. They are useful as a checklist when you hire someone:",
        checklist(
          [
            "Tell you the management fee in writing before the first purchase, separate from what Google charges.",
            "Show Google's actual costs in reports, or let you sign in and see them yourself.",
            "Give you your Google Ads customer ID when you ask.",
            "Be honest about services, costs and expected results.",
          ],
          "From Google's policies for third-party managers",
        ),
        "Google also publishes an “Advertiser guide: Working with third parties” written for business owners. It is short and worth reading before you sign anything.",
        "Two warning signs: a manager who will not let the account be in your name, and anyone who guarantees a number of leads, a ranking position or a return on ad spend. Results depend on your market, offer, budget and website, which no manager controls.",
      ],
    },
    {
      heading: "Costs people forget",
      blocks: [
        ul([
          "**A landing page that converts.** Sending paid clicks to a vague home page wastes them. A focused service page is often the best first spend.",
          "**Conversion tracking.** Without it you can see clicks but not calls or forms, and cannot tell which keywords pay for themselves.",
          "**Your reply time.** An inquiry answered the next day is worth less than one answered within the hour.",
          "**Wasted searches.** Ads can show for loosely related searches. Reviewing search terms and adding negative keywords is ongoing work.",
        ]),
        "If your website is not converting the visitors it already has, fix that first. More traffic into a broken form only makes the problem more expensive. The [website lead diagnostic](/blog/why-business-website-not-generating-leads) shows how to check.",
      ],
    },
    {
      heading: "A first-month plan for a small budget",
      blocks: [
        table({
          caption: "Example first month for a fictional local service business",
          columns: ["Week", "What happens", "Why"],
          rows: [
            ["Before launch", "Set up conversion tracking for calls and forms; choose one service and one landing page", "So the test measures inquiries, not just clicks"],
            ["Week 1", "Launch one Search campaign, a handful of tightly related keywords, your real service area", "Small and specific is easier to read"],
            ["Week 2", "Review the search terms report; add negative keywords for irrelevant searches", "A common source of early waste"],
            ["Weeks 3–4", "Compare cost per inquiry with what a new customer is worth to you", "Decide to stop, adjust or continue with evidence"],
          ],
        }),
        "How Google decides which ads show, and why the landing page matters to the price, is explained in [how Google Ads works for local businesses](/blog/how-google-ads-works-local-business). Whether to spend on ads, on search visibility, or both, is covered in [Google Ads vs SEO](/blog/google-ads-vs-seo-small-business).",
      ],
    },
  ],
  faq: [
    {
      question: "Is there a minimum budget for Google Ads?",
      answer: "Google does not state one. The practical minimum is the amount that buys enough clicks to learn from, which depends on what clicks cost in your trade and area.",
    },
    {
      question: "Do I pay Google or the agency for the ads?",
      answer: "The ad spend should be charged by Google to a payment method on your own account. The management fee is a separate bill from whoever manages it. Ask for both in writing.",
    },
    {
      question: "Does MSPixelPulse publish a Google Ads management price?",
      answer: "Yes. Google Ads management has three published packages with a flat monthly fee and a one-time setup fee, listed on the [Google Ads management](/services/google-ads-management) page. The ad budget you pay Google is always separate.",
    },
    {
      question: "Can Google Ads guarantee leads?",
      answer: "No one can honestly guarantee leads, rankings or a return on ad spend. Treat any guarantee as a warning sign.",
    },
  ],
  resources: [
    sources.adsActualCpc,
    sources.adsDailyBudget,
    sources.adsTaxCanada,
    sources.adsTransparency,
    sources.adsThirdPartyPolicy,
    sources.adsThirdPartyGuide,
    sources.marketCasaMedia,
    sources.marketDigitalShift,
    sources.marketSocialShepherd,
    sources.marketCanopy,
    sources.marketChoiceOmg,
    sources.marketMarketingFlow,
    sources.localiqBenchmarks,
  ],
  // MSPixelPulse Google Ads prices live in src/data/marketingPricing.js and on the
  // service page; link to them rather than typing a figure here.
  relatedService: { to: "/services/google-ads-management" },
  related: [
    "how-google-ads-works-local-business",
    "google-ads-vs-seo-small-business",
    "measure-website-and-ad-performance",
  ],
  finalCta: consultationCta(slug, "google-ads-management", {
    heading: "Want a second opinion on your Google Ads budget?",
    body: "Tell us your trade, your service area and what you are spending or planning to spend. You will get a plain-language reply on whether the budget and landing page make sense, with no obligation and no promise of results.",
  }),
};

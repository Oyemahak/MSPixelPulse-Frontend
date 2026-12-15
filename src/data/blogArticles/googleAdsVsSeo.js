import { callout, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, consultationCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "google-ads-vs-seo-small-business";

export const googleAdsVsSeoPost = {
  slug,
  title: "Google Ads vs SEO: Which Should a Small Business Start With?",
  category: "Google Ads",
  pillar: "Marketing & Ads",
  tags: ["Google Ads", "SEO", "Local SEO", "Small business", "Marketing budget"],
  excerpt:
    "Ads rent visibility by the click and stop when you stop paying. SEO builds visibility slowly and keeps working. How they differ on cost, speed, control and risk, and a simple way to decide what your business should do first.",
  seoTitle: "Google Ads vs SEO for Small Businesses",
  metaDescription:
    "Google Ads or SEO first? Compare cost, speed, control and risk for a small business, with a simple decision guide and an example split.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a balance scale beside the words Google Ads vs SEO, with chips for speed, cost and control",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Google Ads is fast and controllable: you can appear for chosen searches this week, and stop tomorrow, but every click costs money and the visibility ends when the budget does. SEO is slow and less predictable, but the pages you build keep working without a per-click cost. Buying ads does not improve your free rankings; Google says no one can buy better placement in organic results. Most small businesses should first make their website convert, then use ads to test demand while SEO builds.",
    points: [
      "Choose ads first when you need inquiries soon, have a clear offer and can afford to test.",
      "Choose SEO first when your budget is small, your service is searched steadily, and you can wait months.",
      "Either way, the landing page and the reply to inquiries decide whether the visit is worth anything.",
    ],
  },
  sections: [
    {
      heading: "The two kinds of result on the page",
      blocks: [
        "A Google results page can show two very different things. **Ads** appear in clearly labelled sponsored positions, and the advertiser pays when someone clicks. **Organic results**, sometimes called free listings, are ranked by Google's search systems, and nobody pays for the click.",
        "Google's explanation of ads on Search is direct: because Google only sells ad space, “no one can buy better placement in organic Search results”, and advertisers are “not given special advantages or ranking boosts”. Spending on ads does not help your SEO, and stopping ads does not hurt it.",
        "For local searches there is often a third block: the map results with Business Profiles. Those are free too, and they depend on your Google Business Profile as well as your website.",
      ],
    },
    {
      heading: "How they compare",
      blocks: [
        table({
          caption: "Google Ads and SEO side by side",
          columns: ["", "Google Ads", "SEO"],
          rows: [
            ["How you pay", "Per click, to Google, plus any management fee", "In time or fees for content, technical work and your Business Profile"],
            ["Speed", "Ads can run within days of setup", "Google says changes can take from a few hours to several months to show; for a new local site, expect months rather than weeks"],
            ["When you stop", "Visibility stops with the budget", "Pages keep their visibility for a while, then drift if neglected"],
            ["Control", "You choose searches, areas, hours and daily budget", "You control the pages; Google decides rankings"],
            ["Predictability", "Spend is predictable; results still are not", "Neither spend nor results are guaranteed"],
            ["What you keep", "Data on which searches convert", "Pages, content and reputation that build over time"],
            ["Biggest risk", "Paying for clicks that never become inquiries", "Waiting months for visibility that does not come"],
          ],
        }),
        "Neither is “better”. They answer different questions: ads answer “can I reach people searching for this now?”, SEO answers “can my website be a good answer to this search for years?”",
      ],
    },
    {
      heading: "When to start with Google Ads",
      blocks: [
        ul([
          "**You need inquiries soon,** for example a new business, a new location or a seasonal service.",
          "**Your offer is clear and specific,** so an ad can say exactly what you do and where.",
          "**A new customer is worth enough** to pay for the clicks it takes to win one. If clicks in your trade cost $10 and one in fifteen becomes a paying customer, each customer costs about $150 in clicks alone (invented round numbers to show the arithmetic, not a benchmark). Use your own numbers.",
          "**You want to test demand** before investing in pages, for example to see whether people search for a new service at all.",
          "**Your landing page is ready,** with tracked calls and forms.",
        ]),
        "The costs, including published Canadian management fees, are set out in [how much Google Ads cost for a small business in Canada](/blog/google-ads-cost-small-business-canada).",
      ],
    },
    {
      heading: "When to start with SEO",
      blocks: [
        ul([
          "**Your budget cannot support paid clicks** in a competitive trade.",
          "**People search for your service steadily** all year, so a page that ranks keeps paying back.",
          "**Your website has gaps** that hurt both channels: one generic Services page, no area information, a slow mobile site.",
          "**You can wait.** Google says changes can take from a few hours to several months to show; for a new local site, expect months rather than weeks. No one can honestly promise a ranking.",
        ]),
        "For a small local business, SEO starts with basics: a complete and accurate Google Business Profile, one clear page per main service, the area you serve, real proof, and a site that is fast on phones. Google's SEO Starter Guide is a good, plain introduction. Local specifics are in the [local SEO audit for GTA small businesses](/blog/local-seo-audit-gta-small-business).",
      ],
    },
    {
      heading: "Why most businesses end up using both",
      blocks: [
        "The two channels help each other in practical ways, without any ranking “boost”:",
        ul([
          "**Ads give you search data quickly.** The search terms report shows the words customers actually use, which tells you which pages to write.",
          "**SEO lowers how much you rely on ads.** As service pages start to rank, you can reduce bids on searches where you already appear in the free results.",
          "**The same landing page serves both.** A clear service page improves ad quality and is what organic visitors need too.",
          "**Brand searches grow from both.** People who saw your ad or page often search your name later, which your profile and site should answer well.",
        ]),
        h3("An example split for a small budget"),
        "This example is invented, to show how one fictional business could think about it, not a recommendation for yours. A home-services business with $1,000 a month to spend and a weak website might use months 1 to 3 to fix the landing pages and tracking, while running a small, tightly targeted ad campaign for its most profitable service. From month 4 it might move part of the ad budget into new service pages for the searches the ads proved were worth winning, and keep ads only where organic visibility is still missing.",
        callout(
          "A rule of thumb",
          "Fix the page before you buy traffic for it. Paid or free, a visitor who cannot see what you do, where, and how to reach you will leave.",
        ),
        "If you want one plan that covers the website, Google Ads and social media, our [website and marketing bundles](/services/digital-growth-bundles) set out what each package includes and what it does not.",
      ],
    },
    {
      heading: "Questions to ask anyone selling you either",
      blocks: [
        table({
          caption: "Questions that separate careful providers from risky ones",
          columns: ["Ask", "A good answer sounds like"],
          rows: [
            ["Who owns the accounts and the website?", "You do. They work through access you grant and can remove"],
            ["What exactly is the monthly fee, and what is separate?", "A fee in writing; ad spend paid to Google directly"],
            ["What will you report, and how often?", "Inquiries, calls and costs you can check, not only clicks or rankings"],
            ["What results do you guarantee?", "None. They explain what they will do, not what Google will do"],
          ],
        }),
        "Google's own rules for agencies require them to be honest about services, costs and expected results. The Competition Bureau judges marketing claims by their general impression, so a promise of “page one” or “guaranteed leads” should make you more cautious, not less.",
      ],
    },
  ],
  faq: [
    {
      question: "Will running Google Ads help my organic rankings?",
      answer: "No. Google states that advertisers get no ranking boost and no one can buy better placement in organic results. Ads can still teach you which searches convert, which helps you plan pages.",
    },
    {
      question: "Is SEO free?",
      answer: "The clicks are free; the work is not. It costs your time or someone's fees for content, technical fixes and keeping your Business Profile accurate.",
    },
    {
      question: "How long does SEO take for a local business?",
      answer: "Google says changes can take from a few hours to several months to show; for a new local site, expect months rather than weeks. It also depends on competition, how much useful content you have and how established the site is. Treat any fixed timeline or guaranteed position as a warning sign.",
    },
    {
      question: "Can I stop ads once SEO works?",
      answer: "Often you can reduce them, especially on searches where you already appear near the top for free. Many businesses keep a small campaign for their most valuable service or for times of year when demand peaks.",
    },
  ],
  resources: [
    sources.adsOnSearch,
    sources.googleSeoStarter,
    sources.adsAdRank,
    sources.adsThirdPartyPolicy,
    sources.competitionMisleading,
    sources.searchConsolePerformance,
  ],
  // Both options are offered: the related service is Google Ads management and
  // the closing Contact CTA is Website SEO, because the article stays neutral.
  relatedService: { to: "/services/google-ads-management" },
  related: [
    "google-ads-cost-small-business-canada",
    "how-google-ads-works-local-business",
    "local-seo-audit-gta-small-business",
  ],
  finalCta: consultationCta(slug, "google-ads-management", {
    heading: "Not sure whether to start with ads or SEO?",
    body: "Tell us what you sell, where, and what you can spend each month. You will get a plain-language view of which to start with and what to fix on the website first. No obligation, and no promised rankings or leads.",
  }),
};

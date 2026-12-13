import { callout, checklist, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, auditCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "how-google-ads-works-local-business";

export const howGoogleAdsWorksLocalPost = {
  slug,
  title: "How Google Ads Works for Local Businesses: A Plain-Language Guide",
  category: "Google Ads",
  pillar: "Marketing & Ads",
  tags: ["Google Ads", "Search ads", "Local business", "Ad auction", "Landing pages"],
  excerpt:
    "What actually happens between someone typing “electrician near me” and your ad appearing: the auction, why a better ad can cost less per click, how keywords and locations decide who sees you, and what the landing page has to do.",
  seoTitle: "How Google Ads Works for Local Businesses",
  metaDescription:
    "A plain guide to Google Search ads for local businesses: the auction, Ad Rank, Quality Score, keywords, location targeting, budgets and landing pages.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a target symbol beside the words how Google Ads works, with chips for auction, keywords and location",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Every time someone searches, Google runs an auction among the ads whose keywords match the search and whose location settings include the searcher. Google ranks the ads using your bid **and** the quality of your ad and landing page, and you often pay less than your maximum bid for each click. For a local business, the parts you control are which searches you appear for, where, when, how much per day, and what the visitor finds after the click.",
    points: [
      "A relevant ad with a useful landing page can show above a competitor who bids more.",
      "Broad match is Google's default and can show your ad for loosely related searches, so check the search terms report from the first week.",
      "Location settings can include people interested in your area, not only people in it. Check the option you choose.",
    ],
  },
  sections: [
    {
      heading: "What happens when someone searches",
      blocks: [
        steps([
          { title: "A search is typed", body: "For example, “emergency electrician brampton” on a phone at 9 pm." },
          { title: "Google finds eligible ads", body: "Ads whose keywords match the search, whose location targeting includes the person, and whose schedule and budget allow them to run." },
          { title: "An auction runs", body: "Google calculates Ad Rank for each ad, first to decide whether it can show at all and then where it appears." },
          { title: "The ad is shown, labelled as sponsored", body: "Ads appear in clearly marked ad sections, above or below the free results, which are ranked separately." },
          { title: "You pay only if someone clicks", body: "For most Search campaigns you are charged per click, often less than your maximum bid." },
        ]),
        "Google's own explanation says it runs a separate auction for each ad location on the page, and that your Ad Rank is calculated every time someone searches. That is why your position and price change from one search to the next.",
      ],
    },
    {
      heading: "Why the best ad is not always the highest bid",
      blocks: [
        "Google says Ad Rank combines your bid with “auction-time quality”, which can include expected clickthrough rate, ad relevance and landing page experience. In practice, a small business with a specific, honest ad and a page that answers the search can compete with a bigger business bidding more.",
        h3("Quality Score: a diagnostic, not a lever"),
        "In your account you will see a **Quality Score** from 1 to 10 for each keyword. Google is clear that Quality Score “is not an input in the ad auction”. It is a summary to help you find weak spots, built from three parts:",
        table({
          caption: "The three parts of Quality Score, and what usually fixes them",
          columns: ["Component", "Google's description", "Typical local-business fix"],
          rows: [
            ["Expected clickthrough rate", "How likely your ad is to be clicked when shown", "Say the service and the area in the headline; remove vague slogans"],
            ["Ad relevance", "How closely the ad matches the intent behind the search", "Group keywords by service, so a drain-cleaning search sees a drain-cleaning ad"],
            ["Landing page experience", "How relevant and useful the page is to people who click", "Send the click to the matching service page, not the home page"],
          ],
        }),
        "Your actual cost per click is often lower than your maximum bid, because Google charges only what is needed to beat the ad ranked below yours and clear its minimum thresholds. Better relevance therefore tends to lower what each click costs, though Google does not promise any particular price.",
      ],
    },
    {
      heading: "Keywords: choosing which searches you appear for",
      blocks: [
        "A keyword is not the exact text you will appear for. Its **match type** decides how closely a search has to match.",
        table({
          caption: "Keyword match types (from Google Ads Help)",
          columns: ["Match type", "How you write it", "What it can match", "Risk for a small budget"],
          rows: [
            ["Broad match (the default)", "emergency electrician", "Searches related to the meaning, even without the words", "Spend on loosely related searches unless you watch the search terms"],
            ["Phrase match", "\"emergency electrician\"", "Searches that include the meaning of the phrase", "A good middle ground for most local services"],
            ["Exact match", "[emergency electrician]", "Searches with the same meaning", "Fewer impressions, tighter control"],
          ],
        }),
        "Google notes that broad match is the default match type and that broader types capture everything the narrower ones do, plus more. That can help when your conversion tracking is solid and the budget is large enough to learn. On a small budget it can spend quickly on searches you never meant to pay for.",
        h3("Negative keywords"),
        "Negative keywords stop your ad showing for searches you do not want. For a local service business the usual first list includes jobs, training, free, DIY and the names of places you do not serve. You will find most of them by reading the **search terms report**, which shows what people actually typed before clicking.",
      ],
    },
    {
      heading: "Location and schedule: the local part",
      blocks: [
        "Location targeting is a common place local businesses waste money without noticing. Google lets you target people who are “in, regularly in, or who've shown interest in” your locations. The “interest” part can include someone in another city searching about yours.",
        checklist(
          [
            "Target the area you actually serve: a radius or a list of cities, not the whole province.",
            "Check the location option in the campaign settings: people in or regularly in your area, or also people who have shown interest in it. For most local services, people in or regularly in your area is the safer choice.",
            "Exclude places you do not serve if they sit inside your radius.",
            "Run ads during hours someone can answer the phone, or make the ad send people to a booking form instead.",
            "Review results by location after a few weeks and remove areas that never convert.",
          ],
          "Location and schedule checklist",
        ),
        "Google detects location from signals such as IP address, device location and searches that mention a place, and notes that accuracy varies. Expect some clicks from just outside your area.",
      ],
    },
    {
      heading: "Budget: what the daily number means",
      blocks: [
        "You set an average daily budget. Google may spend up to twice that amount on a busy day for most campaigns, but will not charge more than 30.4 times it in a month. A $15 daily budget means up to $30 on a single day and no more than $456 for the month.",
        "What you can buy with that depends on what clicks cost in your trade and area. Real Canadian price ranges, published management fees and a sensible test budget are covered in [how much Google Ads cost for a small business in Canada](/blog/google-ads-cost-small-business-canada).",
      ],
    },
    {
      heading: "After the click: the landing page does the selling",
      blocks: [
        "The ad's only job is to bring the right person to the right page. The page has to finish the work: confirm the service, the area and the next step, quickly, on a phone.",
        ul([
          "**Match the search.** Someone who searched for furnace repair should land on furnace repair, with those words near the top.",
          "**Show the area and availability.** “Serving Brampton and Mississauga, same-week appointments” answers two questions at once, if it is true.",
          "**Make calling or booking easy.** A tap-to-call number and a short form, both tracked.",
          "**Give proof.** Real photos, real reviews with a source, a named person. No invented testimonials.",
          "**Load fast.** Paid visitors leave slow pages as quickly as anyone else.",
        ]),
        "How to set up the tracking that tells you which keywords produce calls and forms, rather than just clicks, is covered in [measuring website and ad performance](/blog/measure-website-and-ad-performance).",
        callout(
          "A fair test of your landing page",
          "Open your ad's landing page on your phone, on mobile data, and give yourself five seconds. If you cannot see what the business does, where, and how to contact it, fix the page before raising the budget.",
        ),
      ],
    },
    {
      heading: "What Google Ads cannot do",
      blocks: [
        ul([
          "It does not improve your free search rankings. Google says advertisers get no ranking boost and no one can buy better placement in organic results. See [Google Ads vs SEO](/blog/google-ads-vs-seo-small-business).",
          "It does not fix an unclear offer, a slow page or a form that fails. It sends more people to them.",
          "It does not guarantee leads. Anyone promising a number of leads or a return on ad spend is guessing.",
        ]),
        "What it does well: put a clear, relevant offer in front of people who are searching for it right now, in your area, at a cost you control day by day.",
      ],
    },
  ],
  faq: [
    {
      question: "Do I need a website to run Google Ads?",
      answer: "Search ads need somewhere useful to send people. Some campaign types can drive calls without a website, but a focused page usually performs better and lets you measure what happens after the click.",
    },
    {
      question: "Why does my ad not show when I search for it myself?",
      answer: "Your own searches are a poor test: budget, schedule, location and the auction all change whether an ad shows each time. Use the account's reports to see when and where your ads appeared.",
    },
    {
      question: "How long before I know if it works?",
      answer: "Most small accounts need a few weeks before patterns mean anything; as a rough rule of thumb, aim for at least 100 clicks. Decide in advance what cost per inquiry would be acceptable, and judge against that.",
    },
    {
      question: "Should I use Google's automated campaign types?",
      answer: "They can work, but they rely on good conversion tracking and enough data. For a new, small local account, a simple Search campaign with phrase-match keywords is easier to understand and control.",
    },
  ],
  resources: [
    sources.adsAdRank,
    sources.adsQualityScore,
    sources.adsActualCpc,
    sources.adsMatchTypes,
    sources.adsNegativeKeywords,
    sources.adsLocations,
    sources.adsDailyBudget,
    sources.adsOnSearch,
  ],
  // TODO(NS): link the dedicated Google Ads management service page once it exists.
  relatedService: { to: "/services/website-seo" },
  related: [
    "google-ads-cost-small-business-canada",
    "google-ads-vs-seo-small-business",
    "landing-page-conversion-small-business",
  ],
  finalCta: auditCta(slug, {
    heading: "Is your landing page ready for paid clicks?",
    body: "Before you spend on ads, check the page they will land on. Enter its address for a free first-pass check of search basics, mobile and accessibility markup, security and speed signals, explained in plain language. No account or email is needed to see the results.",
  }),
};

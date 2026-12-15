import { callout, checklist, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, consultationCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "measure-website-and-ad-performance";

export const measureWebsiteAdPerformancePost = {
  slug,
  title: "How to Measure Website and Ad Performance Without a Marketing Team",
  category: "Analytics",
  pillar: "Marketing & Ads",
  tags: ["Analytics", "Google Ads", "Search Console", "Conversion tracking", "Small business"],
  excerpt:
    "Clicks and followers are easy to count and easy to be fooled by. Which numbers actually tell a small business whether its website and ads are working, which free tools give them, how to set up the few things that need setting up, and a one-page monthly report you can fill in yourself.",
  seoTitle: "Measure Website and Ad Performance for Small Businesses",
  metaDescription:
    "Measure what matters: inquiries, cost per inquiry and where visitors come from, using GA4 key events, Search Console, Google Ads conversions and tagged links.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a column chart beside the words measure what matters, with chips for inquiries, sources and cost",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: "2026-12-13",
  shortAnswer: {
    text: "Measure the things that pay the bills: inquiries (calls, forms, bookings), where they came from, and what each one cost. Four free tools cover most small businesses: Google Analytics for what visitors do on the site, Search Console for how you appear in Google Search, your Google Business Profile performance report, and Google Ads conversion tracking if you advertise. Set up key events and tagged links once, then fill in the same short table every month.",
    points: [
      "Mark form submissions, phone taps and bookings as key events in Google Analytics. Without them, you are counting visits, not results.",
      "Tag the links you control (profile, social, email) so Analytics can tell sources apart.",
      "Judge ads by cost per inquiry and the quality of those inquiries, not by clicks.",
    ],
  },
  sections: [
    {
      heading: "Measure outcomes, not activity",
      blocks: [
        "Most dashboards lead with what is easy to count: visits, impressions, clicks, followers, likes. Those show activity. They do not tell you whether the phone rang.",
        table({
          caption: "Activity numbers and the outcome numbers to put first",
          columns: ["Easy to count", "What to count instead", "Why"],
          rows: [
            ["Website visits", "Inquiries from the website: forms, calls, bookings", "Visits without inquiries cost you time and sometimes money"],
            ["Ad clicks and clickthrough rate", "Cost per inquiry from ads", "A cheap click that never converts is expensive"],
            ["Search impressions", "Clicks to service pages, and inquiries from them", "Being seen for the wrong searches is not useful"],
            ["Followers and likes", "Visits and inquiries from tagged social links", "Shows whether social reaches people who buy"],
            ["Rankings for one keyword", "Search Console clicks across a group of related searches", "One ranking varies by place and person; trends across searches are steadier"],
          ],
        }),
        "Then add one number only you can record: **how many inquiries became customers**. That is what turns a cost per inquiry into a cost per customer you can compare with what a customer is worth.",
      ],
    },
    {
      heading: "The free tools and what each one sees",
      blocks: [
        table({
          caption: "Four tools, four different views",
          columns: ["Tool", "What it shows", "What it cannot show"],
          rows: [
            ["Google Analytics (GA4)", "What visitors do on your site, where they came from, and which actions you marked as key events", "What happened before they reached your site, or on the phone after"],
            ["Google Search Console", "How often your pages appeared in Google Search, the searches, and clicks", "Anything after the click; paid ads"],
            ["Google Business Profile performance", "Views of your profile, searches that showed it, calls, direction requests, website clicks", "What those website visitors did next"],
            ["Google Ads", "Cost, clicks and, once set up, conversions by campaign and keyword", "Inquiries it was not set up to track"],
          ],
        }),
        "No single tool sees the whole journey, and they count in different ways, so their numbers will never match exactly. Use each for the question it answers, and look for big gaps and trends rather than identical totals.",
      ],
    },
    {
      heading: "Set up the few things that need setting up",
      blocks: [
        steps([
          { title: "Mark your key events in Analytics", body: "Google defines a key event as one that “measures an action that's particularly important to the success of your business”. For most small businesses: a successful form submission, a tap on the phone number, and a completed booking." },
          { title: "Verify the site in Search Console", body: "Its performance report shows impressions, clicks, average position and the queries people typed." },
          { title: "Tag the links you control", body: "Add utm_source, utm_medium and utm_campaign to links in your Business Profile, social bios and emails. Google's help page says to always use all three." },
          { title: "If you advertise, set up Google Ads conversions", body: "Track the same actions as your key events, so Google Ads reports inquiries, not just clicks. Google Ads Help explains the options, including importing key events from Analytics." },
          { title: "Test it", body: "Submit your own form and tap your own number from a phone, then check Analytics Realtime (or DebugView) within a few minutes; standard reports and Google Ads can take a day or two to show it." },
        ]),
        callout(
          "Respect privacy while you measure",
          "Track that a form was sent, not what was written in it. Google Analytics policies do not allow personally identifiable information such as names, emails or phone numbers to be sent to Analytics, and Google warns that it can leak in through page addresses, page titles and form fields. Canada's federal private-sector privacy law, PIPEDA, also sets principles such as limiting collection and openness, so collect only what you need and say on your site what you measure. If you show a cookie banner, make sure tags actually respect the choice.",
        ),
        "If you would rather not do this yourself, MSPixelPulse lists consent-aware analytics setup for agreed website actions as a $150 CAD add-on in the [pricing](/pricing) plan builder.",
      ],
    },
    {
      heading: "Reading ad performance honestly",
      blocks: [
        "Ads produce a lot of numbers. Three matter most for a small account:",
        ul([
          "**Cost per inquiry:** total ad cost for the month divided by tracked inquiries from ads.",
          "**Inquiry quality:** how many of those were real prospects in your area for a service you offer. Only you can judge this, so note it.",
          "**Search terms:** what people actually typed. Wasted spend usually hides here.",
        ]),
        h3("A worked example (invented numbers)"),
        "A fictional cleaning company spends $600 on ads in a month. Google Ads reports 14 conversions. Checking the inbox and call log, the owner finds that 4 were spam or out-of-area, 10 were real, and 3 became customers. Cost per real inquiry: $60. Cost per new customer: $200 in ad spend. If a new customer brings in $900 of profit (after materials and labour) over a year, the campaign is earning its place even after management time; if they bring in $150, it is not. Neither verdict comes from the click numbers.",
        "Google's billing and auction rules, which explain why costs move from week to week, are covered in [how Google Ads works for local businesses](/blog/how-google-ads-works-local-business).",
      ],
    },
    {
      heading: "Reading search and local results honestly",
      blocks: [
        "Search and Business Profile numbers need the same treatment as ad numbers: group them, compare them over time, and tie them back to real inquiries. These five checks fit into the monthly report below.",
        table({
          caption: "Search and local checks, and what a problem usually means",
          columns: ["Check", "Where", "If you see this", "What usually helps"],
          rows: [
            ["Group searches by service", "Search Console: Performance, Queries tab, with a query filter such as “maintenance”", "A service you sell barely appears", "A clearer, fuller page for that service, not a new page for every way of phrasing it"],
            ["Find near-miss pages", "Search Console: Performance, Pages tab, sorted by impressions", "Many impressions but an average position beyond 10", "Better content and internal links on that page, rather than a second page on the same topic"],
            ["Check new pages are indexed", "Search Console: Pages report", "“Discovered – currently not indexed” or “Crawled – currently not indexed”", "Stronger internal links and more useful content. Requesting indexing does not guarantee it"],
            ["Compare the profile with the website", "Business Profile performance, then Analytics", "Profile website clicks rise but website inquiries do not", "A closer look at the page the profile links to"],
            ["Compare with the inbox", "Your inbox, call log or CRM", "More inquiries, but few real prospects", "Clearer service area, scope and price context on the pages they came from"],
          ],
        }),
        "For the profile check, [the landing page for Google Business Profile visitors](/blog/google-business-profile-landing-page-conversion) covers what that page needs.",
        h3("Decide what counts as a qualified lead"),
        "Agree a definition with whoever answers the phone and the inbox, for example: a real person, in your service area, asking about a service you offer, at a size of job you take on. Count those, not every form equally. Beside the numbers, note anything that could explain a change: a profile edit, a website release, a campaign, a holiday season or a change to tracking.",
        "Then give each number an owner and a rule for what happens when it moves, such as “if a service page gets impressions but almost no clicks for two months, rewrite its title and description”. A report that never leads to a decision is only a collection of screenshots. Search results also depend on competitors and many factors outside your website, so use these checks to find the next useful fix, not to forecast rankings.",
      ],
    },
    {
      heading: "A one-page monthly report",
      blocks: [
        "Copy these lines into a spreadsheet with one column per month, and fill it in on the same day each month. It takes about twenty minutes once the setup above is done, and the trend across months is what tells you what to change.",
        table({
          caption: "Monthly performance report template",
          columns: ["Line", "Where to find it"],
          rows: [
            ["Website visits", "Analytics: reports overview"],
            ["Inquiries from the website (forms + calls + bookings)", "Analytics: key events"],
            ["Visits and inquiries by source (search, profile, social, ads, email)", "Analytics: traffic acquisition, with tagged links"],
            ["Search clicks to service pages", "Search Console: performance, filtered by page"],
            ["Profile calls and website clicks", "Business Profile: performance"],
            ["Ad cost, conversions, cost per inquiry", "Google Ads: campaigns"],
            ["Real inquiries and new customers", "Your inbox, call log or CRM"],
            ["One change made this month, and why", "Your notes"],
          ],
        }),
        "The last line matters. Writing down what you changed is how you learn whether it helped, instead of guessing months later.",
        "On our monthly [website and marketing bundles](/services/digital-growth-bundles), one combined report covers the website, ads and social media in the same way.",
      ],
    },
    {
      heading: "Common traps",
      blocks: [
        checklist(
          [
            "Counting a “thank you” page view as an inquiry when people can reach it without sending the form.",
            "Counting every phone tap as a call: some people tap and hang up. Compare with your call log.",
            "Judging SEO by one ranking you checked on your own phone. Results vary by location and person.",
            "Letting Google Ads optimise for clicks or page views instead of real inquiries.",
            "Comparing a short month or a holiday month with a normal one without noting it.",
            "Believing any report, from any provider, that cannot be checked against your own inbox and call log.",
          ],
          "Watch for these",
        ),
        "Good measurement does not guarantee better results. It stops you spending more on what is not working, and shows you where to look first. If visits arrive but inquiries do not, start with the [website lead diagnostic](/blog/why-business-website-not-generating-leads).",
      ],
    },
  ],
  faq: [
    {
      question: "Do I need paid analytics software?",
      answer: "Not usually. Google Analytics, Search Console, your Business Profile report and Google Ads reporting are free and cover most small-business questions. A spreadsheet is enough for the monthly report.",
    },
    {
      question: "Why do Analytics and Google Ads show different numbers?",
      answer: "They count differently: different time zones, attribution rules, consent choices and what counts as a conversion. Expect gaps. Investigate only large or sudden differences.",
    },
    {
      question: "How do I track phone calls?",
      answer: "At minimum, track taps on your phone number as a key event. Some businesses add call tracking numbers for more detail; if you do, keep your main number consistent on your Business Profile and directories.",
    },
    {
      question: "How long before the numbers mean something?",
      answer: "A small business often needs two or three months of data before trends are clear. Record what you change each month so you can connect changes to results.",
    },
  ],
  resources: [
    sources.ga4KeyEvents,
    sources.searchConsolePerformance,
    sources.searchConsoleIndexing,
    sources.ga4CampaignUrls,
    sources.gbpPerformance,
    sources.adsConversions,
    sources.ga4Pii,
    sources.opcPipedaBrief,
  ],
  relatedService: { to: "/services/google-ads-management" },
  related: [
    "local-keyword-research-customer-questions",
    "google-ads-cost-small-business-canada",
    "why-business-website-not-generating-leads",
  ],
  finalCta: consultationCta(slug, "google-ads-management", {
    heading: "Want help reading your website and ad numbers?",
    body: "Tell us which tools you use and what you are spending. In a free consultation we will look at how your website and ads are measured, point out the gaps, and suggest a sensible first step, with no promise of results.",
  }),
};

import { callout, checklist, h3, steps, table, ul } from "../blogBlocks.js";
import { auditCta, founderByline } from "./sources.js";

const slug = "why-website-not-showing-up-on-google";

// Every source below was reopened on 29 December 2026.
const missingPageHelp = {
  label: "Search Console Help: Why is my page missing from Google Search?",
  url: "https://support.google.com/webmasters/answer/7474347?hl=en",
  note: "The site: check, the common causes of a missing page, and how long to wait before assuming a problem. Checked 29 December 2026.",
};
const siteOperator = {
  label: "Google Search Central: site: search operator",
  url: "https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site",
  note: "What a site: search shows, and why it does not always list every indexed page. Checked 29 December 2026.",
};
const howSearchWorks = {
  label: "Google Search Central: In-depth guide to how Google Search works",
  url: "https://developers.google.com/search/docs/fundamentals/how-search-works",
  note: "Crawling, indexing and serving, no guarantee of indexing, and no paid crawling or ranking. Checked 29 December 2026.",
};
const pageIndexing = {
  label: "Search Console Help: Page indexing report",
  url: "https://support.google.com/webmasters/answer/7440203?hl=en",
  note: "What each indexing status means, and why not every address should be indexed. Checked 29 December 2026.",
};
const recrawl = {
  label: "Google Search Central: Ask Google to recrawl your URLs",
  url: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl",
  note: "How to request indexing, who can do it, and why repeat requests do not speed it up. Checked 29 December 2026.",
};
const performanceReport = {
  label: "Search Console Help: Performance report",
  url: "https://support.google.com/webmasters/answer/7576553?hl=en",
  note: "Impressions, clicks and average position, and why your own search may not match the report. Checked 29 December 2026.",
};
const starterGuide = {
  label: "Google Search Central: SEO Starter Guide",
  url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  note: "How Google finds pages, what useful content looks like, and how long changes can take. Checked 29 December 2026.",
};
const sitemapOverview = {
  label: "Google Search Central: Learn about sitemaps",
  url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
  note: "When a sitemap helps, and when a small, well-linked site may not need one. Checked 29 December 2026.",
};
const localRanking = {
  label: "Google Business Profile Help: Tips to improve your local ranking on Google",
  url: "https://support.google.com/business/answer/7091?hl=en",
  note: "Relevance, distance and prominence in local results. Checked 29 December 2026.",
};
const wixHelp = {
  label: "Wix Help Center: Site or pages not appearing in search engine results",
  url: "https://support.wix.com/en/article/site-or-pages-not-appearing-in-search-engine-results",
  note: "Publishing, the site-wide and page-level indexing settings, and passwords. Checked 29 December 2026.",
};
const squarespaceHelp = {
  label: "Squarespace Help: Why doesn't my site appear in Google search results?",
  url: "https://support.squarespace.com/hc/en-us/articles/205813898-Why-doesn-t-my-site-appear-in-Google-search-results",
  note: "Trial sites, passwords, hidden pages and noindex code. Checked 29 December 2026.",
};
const squarespaceCrawlers = {
  label: "Squarespace Help: Hiding your site from search results",
  url: "https://support.squarespace.com/hc/en-us/articles/21829426828045-Hiding-your-site-from-search-results",
  note: "Where the site-wide search engine crawler setting is. Checked 29 December 2026.",
};
const wordpressReading = {
  label: "WordPress.org Documentation: Settings Reading screen",
  url: "https://wordpress.org/documentation/article/settings-reading-screen/",
  note: "The search engine visibility checkbox and what it adds to the site. Checked 29 December 2026.",
};

export const websiteNotOnGooglePost = {
  slug,
  title: "Why Is My Website Not Showing Up on Google? Find Your Cause",
  category: "Search Visibility",
  pillar: "AI & Search",
  tags: ["Google Search", "Google indexing", "Search Console", "Website SEO", "Small business"],
  excerpt:
    "Your site may be missing from Google, ranking low, or fine and hard for you to spot. A two-minute search tells you which.",
  seoTitle: "Why Your Website Is Not Showing Up on Google",
  metaDescription:
    "Is your website missing from Google, or just ranking low? Tell the difference in two minutes, then check the right Wix, Squarespace or WordPress setting.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a woman in glasses looking closely at her computer screen",
  coverCaption: "Stock photo. Start with a two-minute search, not a new website.",
  ...founderByline,
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  shortAnswer: {
    text: "A website that seems missing from Google has one of three problems: Google has not indexed it, Google has indexed it but ranks it low, or your own search is misleading you. Search Google for site:yourdomain.ca to find out. No results usually points to a new site or a blocking setting. If your pages appear, the problem is usually ranking.",
    points: [
      "Indexed means Google has stored your page. It does not mean customers will see it.",
      "A new page can take from a day or two to a few weeks to be indexed, according to Google.",
      "Check for a “hide from search engines” setting before you pay anyone for SEO.",
    ],
  },
  sections: [
    {
      heading: "Is my website missing from Google, or just hard to find?",
      blocks: [
        "You paid for a website, typed your service into Google, and a competitor came up instead. It feels as if your site does not exist, but often it does. Google's own help page says many people assume they are missing when their page “simply appears low in Search results”.",
        "Do these three searches in order. Replace the example with your own address.",
        steps([
          { title: "Search site:yourdomain.ca", body: "No space after the colon, and leave out https and www. This asks Google for pages from your site only." },
          { title: "Search your exact business name and city", body: "This is what a referred customer does. Look for the website itself, not your map listing or Instagram." },
          { title: "Search your service and city", body: "For example, “emergency plumber Guelph”. This is the hardest one: you are up against every plumber who serves Guelph." },
        ]),
        table({
          caption: "What your three searches are telling you",
          columns: ["What you see", "What it probably means", "Where to start"],
          rows: [
            ["Nothing for site:", "Google has not indexed the site, or something is blocking it", "The settings check below"],
            ["Some pages for site:, but not an important one", "That page may be blocked, new, too similar to another, or passed over", "Inspect that page in Search Console"],
            ["Pages for site:, but not for your business name", "Google does not connect the site strongly with your name", "Put your full business name and city on the home page, and link to the site from your profiles"],
            ["Found by name, but not by service", "You are indexed and ranking low", "Your service pages, not your settings"],
            ["You see it, but customers say they do not", "Different people get different results", "Average position in Search Console, not your own phone"],
          ],
          note: "A site: search is a quick check. Google says it does not always list every indexed page, so confirm a missing page in Search Console.",
        }),
      ],
    },
    {
      heading: "What stops a website from being indexed at all?",
      blocks: [
        "Start with the dullest cause: a switch. Website builders let you hide a site from search engines while you work on it. Visitors can still open it, so if nobody switches that off at launch, nothing looks wrong.",
        table({
          caption: "The setting to check on Wix, Squarespace and WordPress",
          columns: ["Platform", "Whole site", "Single page", "Also check"],
          rows: [
            ["Wix", "SEO & GEO, then SEO Settings: “Let search engines index your site” should be on", "Page menu, then SEO basics: “Let search engines index this page” should be on", "You clicked Publish after your last edits"],
            ["Squarespace", "Settings, then Crawlers: the option to block search engine crawlers should not be ticked", "Page settings, SEO tab: the option to hide the page from search results should be off", "The plan is paid and the site is published. Search engines will not find trial or expired sites"],
            ["WordPress", "Settings, then Reading: “Discourage search engines from indexing this site” should not be ticked", "Your SEO plugin, if you use one, may have its own setting for each page", "No “coming soon” or password screen is still active"],
          ],
          note: "From each platform's own help pages, checked 29 December 2026, except the per-page WordPress and “coming soon” notes, which are our advice.",
        }),
        "If the switches are fine, look at these next:",
        ul([
          "**The site is very new.** Google mainly finds pages through links from pages it already knows. If nobody links to you yet, add your address to your business and social profiles, and to any association or supplier page that already lists you.",
          "**A password or login is in the way.** Open your site in a private browser window. If you are asked for a password, Google is too.",
          "**You are checking the wrong address.** Google may have the free address your builder gave you, or an old domain, instead of the one on your business card.",
          "**The site moved.** If you changed domains or rebuilt the site, old addresses need permanent redirects to the new ones. Our [redesign and SEO migration plan](/blog/website-redesign-seo-migration-plan) covers that step.",
        ]),
      ],
    },
    {
      heading: "How do I ask Google what is wrong?",
      blocks: [
        "Use Google Search Console. It is free, and it shows Google's own record of your site. Prove you own the site, then paste a page address into the inspection bar at the top.",
        "If the page is not indexed, you will usually get a reason. These are worth understanding:",
        table({
          caption: "Search Console messages in plain words",
          columns: ["Message", "In plain words", "What to do"],
          rows: [
            ["URL marked ‘noindex’", "Your page is telling Google to leave it out", "Remove the instruction if you want the page found"],
            ["Blocked by robots.txt", "A file on your site is telling Google not to visit", "Have the blocking rule corrected"],
            ["Duplicate, or alternate page", "Google chose another version of the same page", "Often fine. Act only if it chose the wrong one"],
            ["Discovered, currently not indexed", "Google knows the address but has not visited yet", "Wait, and link to the page from your main pages"],
            ["Crawled, currently not indexed", "Google visited and did not add the page", "Check for a technical problem, then ask if the page says anything your other pages do not"],
          ],
          note: "Meanings are paraphrased from Google's Page indexing report help. The last column includes our own advice.",
        }),
        "After fixing a page, click Request indexing once. Google says that asking again for the same page will not speed it up.",
      ],
    },
    {
      heading: "What we found on our own website",
      blocks: [
        "We build websites, and Google does not index every page of ours either. On 23 December 2026, 130 of the 143 pages in our sitemap were indexed. Thirteen were not. Two of those were service pages Google knew about but had never visited, eight days after we asked it to index them.",
        "On 29 December we requested all 143 pages in our sitemap. Every one loaded, none carried a noindex instruction, and our robots.txt file blocked none of them. So there was no switch to flip, and Google says it does not index every page it processes. Our job now is to make the missing pages better and link to them more clearly.",
        callout(
          "Indexed is not the same as ranking",
          "Our three-month Search Console report also showed many of our indexed pages far down the results. An indexed page is allowed to appear. It has not earned a good spot. If someone reports that “all your pages are indexed”, ask which searches those pages appear for, and where.",
        ),
      ],
    },
    {
      heading: "My site is indexed. Why can't customers find it?",
      blocks: [
        "Because Google considers other pages a better answer, and more indexing requests will not change that. Open the page a customer should land on and be strict about it.",
        checklist(
          [
            "Each main service has its own page. A single line in a list is hard to match to a search.",
            "The page title and main heading name the service in your customers' words, not your internal ones.",
            "The page says which towns or areas you serve, and it is true.",
            "It answers what people ask on the phone: what is included, what affects the price, how long it takes, what happens next.",
            "It has something only you could supply, such as your own photos or a real example.",
            "Your home page or menu links to it.",
            "It does not repeat another page on your site with the city name swapped.",
          ],
          "Seven checks for a page that is indexed but ranking low",
        ),
        "Start with the one service that brings you the best work. Our guide to [service page content](/blog/service-page-content-strategy-local-business) shows what to put on its page. [Customer questions](/blog/local-keyword-research-customer-questions) will give you the words people really use.",
        "For nearby customers, your Google Business Profile matters too. Google says local results are mainly based on relevance, distance and how well known a business is. Someone across the city may not see you. Check that the website link on every listing still works, too: in our [Brampton website report](/blog/brampton-small-business-website-report-2027), about 1 in 12 listed websites did not lead to a working site.",
      ],
    },
    {
      heading: "Why do I see my website when customers don't?",
      blocks: [
        "Searching for yourself is a poor test. Google says results depend on the time, place, device and recent history of the person searching. You may be in your shop, on a phone that opens your site every day. Your customer is not.",
        "A private window helps a little, but it does not hide your location. For a fairer answer, open the Performance report in Search Console, turn on Average position, and look at the Queries tab. Ignore searches for your business name and read the ones that describe your services.",
      ],
    },
    {
      heading: "How long should I wait before I worry?",
      blocks: [
        ul([
          "**New site or page:** Google says indexing typically takes from a day or two to a few weeks. Allow at least a week after you submit a sitemap or request indexing.",
          "**Improved page:** some changes show within hours and others take several months. Google suggests waiting a few weeks before judging the result.",
          "**A site that was there and vanished:** do not wait. Check the settings above, then the Manual actions and Security issues reports in Search Console.",
        ]),
      ],
    },
    {
      heading: "What should I send my web person?",
      blocks: [
        "If someone else looks after your site, copy this message. It asks for evidence, not reassurance.",
        callout(
          "Copy and send",
          "Hi [name], I can't find [page address] on Google when I search for [words]. Could you please send me: 1) a screenshot of the URL Inspection result for that page and our home page; 2) confirmation that neither page is set to noindex, blocked in robots.txt or behind a password; 3) confirmation that our old and alternate addresses redirect to the current one; 4) confirmation that our sitemap is submitted in Search Console; and 5) owner access to Search Console for [your email]. Please tell me what you find before you change anything. Thank you.",
        ),
        h3("When is it worth paying for help?"),
        "If the cause is a switch, you may not need anyone. Help makes sense when the reason is unclear, when a redesign lost pages, or when your service pages are indexed but not found. A fair provider shows you the cause first, gives you a short list in priority order, and never promises a position. That is how we approach [website SEO](/services/website-seo).",
      ],
    },
  ],
  faq: [
    {
      question: "Can I pay Google to list my website or rank it higher?",
      answer: "No. Google says it does not accept payment to crawl a site more often or to rank it higher. Google Ads can put you in the labelled ad spaces, but that is separate from the regular results. See [Google Ads or SEO](/blog/google-ads-vs-seo-small-business) for when each makes sense.",
    },
    {
      question: "Why does my Google Business Profile show up but not my website?",
      answer: "They are two separate things. Your profile can appear on Maps while your website is missing or ranks low. Check that the website link on your profile opens the right address, then run the site: search on it.",
    },
    {
      question: "Do I need a sitemap for a five-page website?",
      answer: "Perhaps not. Google says a small site whose pages are all linked together may not need one. It can still help a new site that few others link to. Your website builder may already create one, so check before paying.",
    },
    {
      question: "I got an email saying my site is not on Google. Is it real?",
      answer: "Check before you reply. Run the site: search yourself. If your pages appear, the claim is wrong. Do not hand over your domain or website password to someone who emailed you out of the blue.",
    },
  ],
  resources: [
    missingPageHelp,
    siteOperator,
    howSearchWorks,
    pageIndexing,
    recrawl,
    performanceReport,
    starterGuide,
    sitemapOverview,
    localRanking,
    wixHelp,
    squarespaceHelp,
    squarespaceCrawlers,
    wordpressReading,
  ],
  relatedService: { to: "/services/website-seo" },
  related: [
    "why-business-website-not-generating-leads",
    "local-seo-audit-gta-small-business",
    "service-page-content-strategy-local-business",
  ],
  finalCta: auditCta(slug, {
    heading: "Not sure whether something is blocking your site?",
    body: "Enter your most important page in our free audit. It checks that page for noindex, robots.txt, sitemap and title problems, then explains the results in plain language. No account or email needed. It cannot see your Search Console data, so use the two together.",
    label: "Check my page for free",
  }),
};

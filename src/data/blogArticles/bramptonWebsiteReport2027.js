import { bars, callout, checklist, table, ul } from "../blogBlocks.js";
import { auditCta, founderByline } from "./sources.js";

const slug = "brampton-small-business-website-report-2027";

// Every figure comes from one snapshot taken on 29 December 2026. The same
// totals are in public/reports/<slug>.csv; change both together, and only after
// repeating the survey.
const CSV = "https://mspixelpulse.com/reports/brampton-small-business-website-report-2027.csv";

const directorySource = {
  label: "City of Brampton GeoHub: Brampton Business Directory",
  url: "https://geohub.brampton.ca/datasets/3cd59a895f404612b57e4c84fc8931be",
  note: "Published by Brampton Economic Development under CC BY 4.0. We used the copy available on 29 December 2026.",
};
const indicatorsSource = {
  label: "Invest Brampton: Economic Indicators, Q2 2026 (PDF)",
  url: "https://investbrampton.ca/wp-content/uploads/2026/10/Brampton-Economic-Indicators-Q2-2026-Revised.pdf",
  note: "Business counts for June 2026, citing Statistics Canada: 30,929 Brampton businesses with employees. Checked 29 December 2026.",
};
const isedSource = {
  label: "Government of Canada: Key Small Business Statistics 2025",
  url: "https://ised-isde.canada.ca/site/sme-research-statistics/en/key-small-business-statistics/key-small-business-statistics-2025",
  note: "The federal definition of a small business: 1 to 99 paid employees. Checked 29 December 2026.",
};
const googleTitles = {
  label: "Google Search Central: Title links",
  url: "https://developers.google.com/search/docs/appearance/title-link",
  note: "Why each page needs its own title, and why “Home” is too vague. Checked 29 December 2026.",
};
const googleSnippets = {
  label: "Google Search Central: Snippets and meta descriptions",
  url: "https://developers.google.com/search/docs/appearance/snippet",
  note: "Google mostly writes snippets from the page itself, and sometimes uses the description. Checked 29 December 2026.",
};
const viewportGuide = {
  label: "web.dev: Responsive web design basics",
  url: "https://web.dev/articles/responsive-web-design-basics",
  note: "What phones do when a page has no mobile setting. Checked 29 December 2026.",
};
const entrepreneurCentre = {
  label: "Brampton Entrepreneur Centre: Business consultation",
  url: "https://www.brampton.ca/EN/Business/BEC/Resources/Pages/Business-Consultation.aspx",
  note: "Free 30-minute meetings with a City business advisor. Checked 29 December 2026.",
};

export const bramptonWebsiteReport2027Post = {
  slug,
  title: "Brampton Small Business Website Report 2027",
  category: "Local Research",
  pillar: "Local SEO",
  tags: ["Brampton", "Small business", "Website statistics", "Local research", "Open data"],
  excerpt:
    "We checked 2,691 smaller local businesses in the City of Brampton's open directory. One in five lists no website, and most of the working sites are missing at least one basic. See the numbers, the method and the fixes.",
  seoTitle: "Brampton Small Business Website Report 2027: The Data",
  metaDescription:
    "How many Brampton small businesses have a website, and do those sites work? Results from 2,691 listings and 1,798 home pages, with charts, method and fixes.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a baker in an apron working beside a mixer, with a fresh loaf on the counter",
  coverCaption: "Stock photo. No business in this report is named or pictured.",
  ...founderByline,
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  shortAnswer: {
    text: "On 29 December 2026, 21% of the 2,691 smaller local businesses we studied in the City of Brampton's open directory listed no website. The directory does not cover every business in the city. Of the websites we could check, about 1 in 12 did not lead to a working site for that business. Of the 1,798 that worked, 41% had all five basics we looked for.",
    points: [
      "Businesses with one to four staff were the least likely to list a website: 29.7% had none.",
      "The most common gap was a phone number you can tap. 44% of working home pages did not have one.",
      "In our view, a missing phone link, page title or description can usually be fixed without a new website.",
    ],
  },
  sections: [
    {
      heading: "How many Brampton small businesses have a website?",
      blocks: [
        "The City of Brampton publishes a directory of local employers as open data. We took the copy available on 29 December 2026, removed chains, large employers and public bodies, and were left with 2,691 smaller businesses that appear to be locally run. MSPixelPulse builds and maintains websites, so we have an interest in this subject. The full method and its limits are at the end.",
        "Of those, 2,102 (78.1%) list their own website and 565 (21.0%) list no website, although 97 of the 565 do give a social media page in a separate field. Another 24 (0.9%) put a social media or booking page where the website should be. The gap closes quickly as a business grows.",
        bars({
          caption: "Businesses with no website listed, by number of employees",
          items: [
            { label: "1 to 4 employees", value: 29.7, detail: "441 of 1,486" },
            { label: "5 to 9", value: 15.6, detail: "97 of 623" },
            { label: "10 to 19", value: 6.8, detail: "21 of 311" },
            { label: "20 to 99", value: 2.2, detail: "6 of 271" },
          ],
        }),
        "The type of work matters too. Repair shops, salons and stores were far more likely to have no website listed than wholesalers or professional firms.",
        bars({
          caption: "Businesses with no website listed, by type of work",
          items: [
            { label: "Repair, salons and personal services", value: 40.7, detail: "184 of 452" },
            { label: "Retail", value: 38.4, detail: "161 of 419" },
            { label: "Restaurants and food", value: 19.3, detail: "55 of 285" },
            { label: "Health care", value: 17.3, detail: "78 of 452" },
            { label: "Manufacturing", value: 12.4, detail: "35 of 282" },
            { label: "Transport and warehousing", value: 11.8, detail: "8 of 68" },
            { label: "Professional services", value: 7.5, detail: "18 of 240" },
            { label: "Construction and trades", value: 7.1, detail: "9 of 126" },
            { label: "All other types", value: 5.2, detail: "9 of 172" },
            { label: "Education and training", value: 4.4, detail: "4 of 90" },
            { label: "Wholesale", value: 3.8, detail: "4 of 105" },
          ],
        }),
        "“None listed” is not quite the same as “none exists”. We searched the web for a random 100 of the 565 businesses with no website listed. Seven had a website of their own, 46 had only social media, booking or directory pages, and four turned out to be branches of larger brands. For the other 43 we found no website or could not find the business at all, so some may have closed or changed name.",
      ],
    },
    {
      heading: "Do Brampton small business websites work?",
      blocks: [
        "Mostly, yes. Some businesses share a website, so the 2,102 listings lead to 2,042 different sites. From here on we count websites, not businesses. We could check 1,958 of them: 1,798 (91.8%) worked and 160 did not.",
        table({
          caption: "What happened when we opened 1,958 websites",
          columns: ["Result", "Websites", "Share"],
          rows: [
            ["Worked (62 of them only without a secure connection)", "1,798", "91.8%"],
            ["The web address did not lead to any server", "59", "3.0%"],
            ["An error page, or no response", "47", "2.4%"],
            ["A parked, suspended, unfinished, blank or “coming soon” page", "31", "1.6%"],
            ["The browser showed a security error instead of the site", "17", "0.9%"],
            ["The address showed an unrelated site, such as gambling or payday loans", "6", "0.3%"],
          ],
          note: "The remaining 84 of the 2,042 are left out because the site blocked our check, asked automated visitors to stay away or gave an unclear result. That does not mean anything is wrong with them. Some errors may have been temporary, and some of these businesses may have closed, moved or changed name since they were listed.",
        }),
        "If your website has moved, asking for the link in a public directory to be corrected costs nothing, and that link may be the first thing a new customer clicks. The City's directory page gives contact details for its Economic Development Office, so start there.",
      ],
    },
    {
      heading: "What are Brampton small business websites missing?",
      blocks: [
        "On each of the 1,798 working home pages we looked for five basics. None of them is a matter of taste. We checked only whether each one was there, not how good it was. A page can have the phone setting, for example, and still be awkward to use on a phone.",
        bars({
          caption: "Working home pages that had each basic",
          items: [
            { label: "A specific page title, not just “Home”", value: 97.3, detail: "1,750 of 1,798" },
            { label: "A secure connection that works", value: 96.6, detail: "1,736 of 1,798" },
            { label: "A setting that fits the page to phones", value: 93.7, detail: "1,684 of 1,798" },
            { label: "A page description for search engines", value: 68.6, detail: "1,233 of 1,798" },
            { label: "A phone number you can tap to call", value: 55.8, detail: "1,003 of 1,798" },
          ],
          note: "744 home pages (41.4%) had all five, and 630 (35.0%) had four.",
        }),
        "What each one does for a customer:",
        ul([
          "**Tap to call.** 795 home pages had no phone link. On 468 of those, the page text included what looks like a phone number, but not as a link. Some phones turn plain numbers into links by themselves, but you cannot rely on it.",
          "**Description.** This does not lift a page's position by itself. Google mostly writes the preview from your page, and sometimes uses your description when it is the better summary.",
          "**Fits a phone.** Without this setting, many phones draw the page at desktop width and shrink it, so people have to zoom in to read.",
          "**Secure connection.** Without one, browsers mark the site “Not secure” or show a warning in front of it.",
          "**Page title.** It is often the main thing people read before choosing a result. Google advises against vague titles such as “Home”.",
        ]),
      ],
    },
    {
      heading: "Which types of Brampton business have the website basics?",
      blocks: [
        table({
          caption: "Working home pages with each basic, by type of work",
          columns: ["Type of work", "Home pages checked", "Tap to call", "Page description", "All five basics"],
          rows: [
            ["Health care", "326", "72%", "76%", "58%"],
            ["Manufacturing", "223", "44%", "66%", "30%"],
            ["Retail", "217", "44%", "71%", "34%"],
            ["Professional services", "197", "58%", "64%", "45%"],
            ["Repair, salons and personal services", "191", "56%", "63%", "36%"],
            ["Restaurants and food", "176", "53%", "66%", "38%"],
            ["Construction and trades", "108", "60%", "69%", "44%"],
            ["Wholesale", "93", "44%", "63%", "31%"],
            ["Education and training", "75", "51%", "76%", "40%"],
            ["Transport and warehousing", "51", "55%", "61%", "37%"],
          ],
          note: "Shares are rounded. Groups under 100 are small, so a gap of a few points means little. The mixed “all other types” group (146 home pages) is in the data file. A few websites are shared by businesses in two types of work and are counted in both, so the groups add up to slightly more than 1,798.",
        }),
        "Health care stands out: it leads on phone links and on having all five. We do not know why. Many clinics take bookings by phone, which may be part of the reason, but our data cannot show that.",
      ],
    },
    {
      heading: "What should a Brampton business owner fix first?",
      blocks: [
        "Work down this list on your own phone, using a computer where it says so. Stop when something fails, because that is your first job.",
        checklist(
          [
            "Search your business name, open the City directory, Google and your social pages, and tap your website link on each one",
            "Type your address with https:// in front, both with and without www. Neither should show a warning",
            "Tap your phone number on the home page. It should start a call. Try a second phone too, because some phones make plain numbers tappable by themselves",
            "Read the home page without zooming in",
            "Search your business name on Google. The title should say what you do, not “Home”",
            "On a computer, open your home page, choose View Page Source and search for “description”. You should find a sentence or two about your business",
            "Send yourself a message through the contact form and check that it arrives",
          ],
          "A ten-minute check",
        ),
        "If you have no website, that is not always urgent. A full appointment book and an accurate Google Business Profile may be enough for now. A site starts to matter when people ask the same questions every week, compare you with others, or cannot find your prices, hours or service area.",
        "The Brampton Entrepreneur Centre offers free 30-minute meetings with a business advisor, which is a sensible first stop if you are still planning. To compare costs, see [website budgets for Brampton businesses](/blog/affordable-website-design-brampton-budget-guide).",
        "Adding a phone link, a page title or a description is usually a small job. Replacing a site that has disappeared is not. If you already have someone who looks after your site, send them the list above. If you do not, our [website maintenance service](/services/website-maintenance) covers this kind of work, and [small-business websites](/services/small-business-websites) explains what a new site includes. If your site works but cannot be found, start with [why a website does not show up on Google](/blog/why-website-not-showing-up-on-google).",
      ],
    },
    {
      heading: "How we did this report, and what it cannot tell you",
      blocks: [
        "Here is how we got these numbers, so you can judge them for yourself.",
        ul([
          "**Source.** The Brampton Business Directory held 4,727 records on 29 December 2026. Its own description says it has more than 9,700, and we do not know why the two numbers differ.",
          "**Who we kept.** We removed 225 records with 100 or more employees, 837 whose name appears three or more times, 179 whose website does, 481 with a head office elsewhere and 12 linking to a branch page. Each record is counted once, under the first rule that removed it. We then removed 212 recognised national brands, franchises and large companies, and 90 public bodies, places of worship, unions and similar. That last step was a judgement based on each listing, so a few may be sorted wrongly. The federal definition of a small business is 1 to 99 employees.",
          "**How we checked.** An automated tool opened each home page once, plus the site's rules for automated visitors, which we followed. We read the page code the server sent, before any scripts ran, so anything added later by scripts counts as missing. Failed and unclear pages were tried again and then opened in Chrome. We did not contact any business.",
          "**How we tested ourselves.** We opened 160 randomly chosen sites from the full scan in Chrome, and 156 loaded and could be compared. Titles, descriptions and phone settings matched on at least 153. Phone links matched on 152: the other four were added after the page loaded, so our tap-to-call figure is slightly low. A second, separate count of the data also found sites we had first marked as working that were not, and we corrected the figures before publishing.",
        ]),
        callout(
          "Read these numbers with care",
          "The directory lists employers with a physical location in Brampton. It is not a count of every business: it held 4,727 records, while Brampton had 30,929 businesses with employees in June 2026. Businesses run from home or by one person are mostly outside its scope. Newer businesses also seem to be under-represented. About 1,900 of the businesses we studied give a start year in Brampton, and only 76 of those say 2020 or later, so some listings may be out of date. This is one day's snapshot of home pages. It does not measure design, content, sales, speed, full accessibility or Google rankings.",
          "caution",
        ),
        `You are welcome to quote these figures with a link to this page. The totals are also in a [data file (CSV)](${CSV}). It contains no business names. If you think a number is wrong, [tell us](/contact) and we will check it and publish a correction if one is needed.`,
        "Contains data from the Brampton Business Directory, Brampton Economic Development, City of Brampton, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We filtered and analysed it. The City did not take part in this report and does not endorse it.",
      ],
    },
  ],
  faq: [
    {
      question: "What percentage of Brampton small businesses have a website?",
      answer: "In the City's directory, 78.1% of the 2,691 smaller local businesses we studied list their own website and 21.0% list no website. The true share with a website is probably a little higher, because 7 of the 100 “none listed” businesses we searched for did have one. On the other hand, about 1 in 12 of the listed websites did not work, so the share with a working website is probably lower.",
    },
    {
      question: "Is my business in this report?",
      answer: "It may have been counted, but nobody is named, and we will not publish a list. The report only shows totals. You can look up your own entry in the City's public directory and ask the City to correct it.",
    },
    {
      question: "Why is the 2027 report based on December 2026 data?",
      answer: "The survey was done on 29 December 2026 so that owners could use it when planning for 2027. We state the date beside the figures so nobody mistakes it for a full year of data.",
    },
    {
      question: "Will fixing the five basics put my business at the top of Google?",
      answer: "No one can promise that. These basics help people and search engines use your site, but position also depends on what the search is, how useful your page is, your reviews and links, and who else is competing.",
    },
  ],
  resources: [directorySource, indicatorsSource, isedSource, googleTitles, googleSnippets, viewportGuide, entrepreneurCentre],
  relatedService: { to: "/services/small-business-websites" },
  related: [
    "why-website-not-showing-up-on-google",
    "affordable-website-design-brampton-budget-guide",
    "website-maintenance-small-businesses",
  ],
  finalCta: auditCta(slug, {
    heading: "See how your own home page does",
    body: "Our free check looks at one page for search basics, phone and accessibility markup, security and speed signals, and explains the results in plain language. No account or email is needed.",
  }),
};

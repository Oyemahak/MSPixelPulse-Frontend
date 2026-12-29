import { callout, checklist, figure, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, auditCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "why-business-website-not-generating-leads";

export const websiteNotGeneratingLeadsPost = {
  slug,
  title: "Why Your Business Website Is Not Generating Leads",
  category: "Lead Generation",
  pillar: "Design & UX",
  tags: ["Website leads", "Conversion", "Small business", "Lead generation", "Website audit"],
  excerpt:
    "A diagnostic for owners, not marketers. Find out which of five links is broken, from being found to being answered, and fix the weakest one before paying for a redesign or ads.",
  seoTitle: "Why Your Business Website Is Not Generating Leads",
  metaDescription:
    "A plain diagnostic for owners: find whether the problem is traffic, message, trust, the contact path or follow-up, then fix the weakest link first.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a chain of five links from found to answered, with one link highlighted as broken",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "A website fails to produce inquiries for one of five reasons: too few of the right people find it, they cannot tell quickly what you offer, they do not trust it enough, contacting you is harder than it should be, or inquiries arrive and nobody answers in time. Work out which link is weakest before you spend on a redesign or advertising. The fix is often much smaller than a new website.",
    points: [
      "Start by testing your own contact form. Sometimes the “no leads” problem is leads going to an inbox nobody reads.",
      "Use free tools: Google Search Console shows whether you are being found; analytics shows where people give up.",
      "Fix from the bottom of the chain upward. More visitors into a broken form is wasted money.",
    ],
  },
  sections: [
    {
      heading: "First, make sure leads are not already arriving",
      blocks: [
        "Before diagnosing anything, spend fifteen minutes confirming that the route from visitor to you actually works. Forms break quietly: a plugin update, a changed email address, a spam filter.",
        checklist(
          [
            "Submit your own contact form from a phone, using a personal email address.",
            "Check that the notification arrives, and look in the spam folder.",
            "Confirm the receiving mailbox belongs to someone who still works with you.",
            "Tap the phone number on a mobile phone. It should start a call.",
            "Send a message through every other route you advertise: chat, booking tool, social links.",
            "Check that the visitor sees a clear confirmation after sending.",
          ],
          "The fifteen-minute check",
        ),
        "If any of these fail, you have found the problem, and it costs very little to fix. How to make form delivery reliable is covered in [website form to CRM lead routing](/blog/website-form-crm-lead-routing).",
      ],
    },
    {
      heading: "The five links in the chain",
      blocks: [
        figure({
          src: "/blog/illustrations/website-lead-leak-diagnosis.svg",
          alt: "Chain of five links between a visitor and an inquiry: found, understood, trusted, able to act, and answered, each with the sign that it is broken",
          width: 880,
          height: 660,
          caption: "An inquiry needs all five links. Find the weakest one and fix it first.",
        }),
        table({
          caption: "How to tell which link is broken",
          columns: ["Link", "What you will see", "Where to look", "First fix"],
          rows: [
            ["1. Found", "Very few visitors, or visitors searching for things you do not sell", "Search Console: impressions, clicks and queries", "One clear page per service; a complete Google Business Profile"],
            ["2. Understood", "People arrive on the home page and leave without visiting another page", "Analytics: pages viewed per visit; a five-second test with a stranger", "A first screen that says what you do, for whom, and where"],
            ["3. Trusted", "People read service and pricing pages, then leave", "Analytics: visits to service pages versus the contact page", "Real photos, real reviews, a named person, and how pricing works"],
            ["4. Able to act", "People reach the contact page but do not send anything", "Analytics: contact page views versus form submissions", "A shorter form, a tap-to-call number, and clear error messages"],
            ["5. Answered", "Inquiries arrive, but few turn into conversations", "Your inbox: time between inquiry and first reply", "Reliable notifications, and a same-day reply habit"],
          ],
        }),
      ],
    },
    {
      heading: "How to measure it without a marketing team",
      blocks: [
        "You need two free tools and one small monthly table.",
        h3("Google Search Console: are you being found?"),
        "Its performance report shows impressions (“how many times your site appeared in Search results”), clicks, and the queries people typed. If impressions are low, the problem is visibility. If impressions are healthy but for irrelevant queries, your pages are describing the wrong things.",
        h3("Analytics: where do people stop?"),
        "In Google Analytics, mark the actions that matter as key events. Google defines a key event as one “that measures an action that's particularly important to the success of your business”. For most small businesses that means a form submission, a tap on the phone number and a booking.",
        h3("A monthly tally"),
        "Write down five numbers each month. The example below uses invented figures to show how to read the table, not to suggest what is normal.",
        table({
          caption: "Reading a monthly tally (invented example figures)",
          columns: ["Step", "Count", "What it tells you"],
          rows: [
            ["Visits to the site", "900", "People are finding it"],
            ["Visits to a service page", "410", "They are interested enough to look"],
            ["Visits to the contact page", "60", "Some intend to get in touch"],
            ["Inquiries sent", "4", "Most of those 60 gave up at the form"],
            ["Replied to within one business day", "2", "Half of the few inquiries waited"],
          ],
        }),
        "In this example the sharpest drop is between the contact page and a sent inquiry, so the form is the first thing to fix, followed by reply time. Advertising would simply send more people to the same form. Your own table will point somewhere else, which is the reason to make it. A fuller approach, with a one-page monthly report, is in [how to measure website and ad performance](/blog/measure-website-and-ad-performance).",
      ],
    },
    {
      heading: "Fixing each link",
      blocks: [
        h3("Found: match pages to what people search for"),
        "Search engines match pages to queries. If you offer six services and have one “Services” page, you have one chance to match where you could have six. Give each main service its own page that describes the work, the area you serve and what happens next. Small, new websites rarely rank for broad terms; specific services and locations are more realistic. If you are not sure Google has your pages at all, start with [why a website does not show up on Google](/blog/why-website-not-showing-up-on-google).",
        h3("Understood: pass the five-second test"),
        "Show your home page to someone outside your trade for five seconds, then ask what you do and where. If they cannot say, visitors cannot either. The fix is words, not design. See the [small business homepage first-screen checklist](/blog/small-business-homepage-first-screen-checklist).",
        h3("Trusted: replace claims with specifics"),
        ul([
          "Photos of your real work, premises or team instead of stock images.",
          "Reviews with a link to where they can be verified.",
          "A named person, with a face, who answers inquiries.",
          "Prices, starting prices or a clear explanation of how quoting works.",
          "Licences, insurance or memberships, where they are real and current.",
        ]),
        h3("Able to act: remove effort"),
        "Offer one obvious next step on every page. Ask only for what you need to reply: usually a name, a way to reach the person and what they need. Make the phone number a tappable link, and make error messages say what to correct. Speed matters here too. Google's “good” threshold for the main content to load is 2.5 seconds or less. More detail is in [contact form conversion without sacrificing lead quality](/blog/contact-form-conversion-lead-quality).",
        h3("Answered: treat reply time as part of the website"),
        "A website's job ends when the inquiry reaches a person, and yours begins. Decide who replies, by when, and what happens when that person is away. An automatic acknowledgement that states your normal reply time sets expectations and tells the sender that the form worked.",
      ],
    },
    {
      heading: "What is usually not the problem",
      blocks: [
        ul([
          "**The colours.** Readable contrast matters. A different shade of blue does not.",
          "**Not enough animation.** Motion rarely helps anyone decide to call a plumber.",
          "**Needing “more SEO” in general.** That only helps if link 1 is the weak one, and even then the fix is specific pages.",
          "**The lack of a chatbot.** A chat tool nobody monitors adds a sixth link that can break.",
          "**Social media feeds on the home page.** They send visitors away from the page you wanted them to act on.",
        ]),
      ],
    },
    {
      heading: "When a redesign is the right answer",
      blocks: [
        "Sometimes the structure itself is the obstacle: the site cannot be edited, does not work on phones, is slow by construction, or has no room for separate service pages. Then patching costs more than rebuilding. How to tell the difference is covered in [website redesign vs content refresh](/blog/website-redesign-vs-content-refresh). Our focused redesign work starts at $400 CAD, and larger redesigns are quoted after reviewing the current site. See [website redesign](/services/website-redesign).",
        callout(
          "A fair test",
          "If you can list the three specific things that are wrong and the current site can be changed to fix them, you need fixes. If you cannot change them, you need a rebuild.",
        ),
      ],
    },
    {
      heading: "A two-week action plan",
      blocks: [
        steps([
          { title: "Day 1: run the fifteen-minute check", body: "Test every contact route and fix anything that fails." },
          { title: "Days 2–3: set up measurement", body: "Verify the site in Search Console and mark form submissions and phone taps as key events in analytics." },
          { title: "Day 4: do the five-second test", body: "Ask three people outside your trade. Rewrite the first screen if they cannot say what you do." },
          { title: "Days 5–8: fix the weakest link", body: "Use the table above. Do one link properly before starting another." },
          { title: "Days 9–10: set your reply rule", body: "Decide who replies and by when, and switch on an acknowledgement message." },
          { title: "Day 14, then monthly: fill in the tally", body: "Five numbers. Watch which step has the sharpest drop, and work on that next." },
        ]),
        "No change to a website guarantees more inquiries, and anyone who promises a number is guessing. What this method does is stop you spending on the wrong link.",
      ],
    },
  ],
  faq: [
    {
      question: "How many leads should a website generate?",
      answer: "There is no universal figure. It depends on how many people search for what you sell in your area and how many of them you reach. Compare against your own tally from previous months instead of an industry average.",
    },
    {
      question: "Should I run ads to get more leads?",
      answer: "Only after links 2 to 5 work. Ads fix “found” and nothing else. Sending paid visitors to a page that does not convert makes the problem more expensive.",
    },
    {
      question: "How soon will changes make a difference?",
      answer: "Fixes to the form, the first screen and reply time apply to the very next visitor. Changes aimed at search visibility take longer to show and are never guaranteed, because rankings depend on competitors and on the search engine.",
    },
    {
      question: "Do I need a new website to fix this?",
      answer: "Usually not. Most of the fixes above are changes to words, forms and habits. A rebuild makes sense when the current site cannot be changed.",
    },
  ],
  resources: [
    sources.searchConsolePerformance,
    sources.ga4KeyEvents,
    sources.webVitals,
    sources.pageSpeed,
  ],
  relatedService: { to: "/services/website-redesign" },
  relatedProject: "unity-and-hope-home-care",
  related: [
    "why-website-not-showing-up-on-google",
    "contact-form-conversion-lead-quality",
    "small-business-homepage-first-screen-checklist",
  ],
  finalCta: auditCta(slug, {
    heading: "Not sure which link is broken?",
    label: "Run a free website audit",
  }),
};

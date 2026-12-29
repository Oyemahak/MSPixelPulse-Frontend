import { callout, checklist, steps, table, ul } from "../blogBlocks.js";
import { auditCta, founderByline } from "./sources.js";

const slug = "fix-or-rebuild-ai-built-website";

const lovableSeo = {
  label: "Lovable documentation: Optimize your app for SEO and AI search",
  url: "https://docs.lovable.dev/features/seo-aeo",
  note: "How newer and older Lovable apps are served to search engines, what is never listed, and the generic starting metadata. Checked 29 December 2026.",
};
const lovableStacks = {
  label: "Lovable documentation: Newer and older app stacks",
  url: "https://docs.lovable.dev/features/projects/overview",
  note: "The dates that separate newer from older apps, and how to ask which one you have. Checked 29 December 2026.",
};
const lovableHosting = {
  label: "Lovable documentation: How Lovable hosts your app",
  url: "https://docs.lovable.dev/features/hosting",
  note: "Why outside SEO scanners may report an older app as empty. Checked 29 December 2026.",
};
const lovableExport = {
  label: "Lovable documentation: Deploy and migrate your app to your own hosting",
  url: "https://docs.lovable.dev/tips-tricks/external-deployment-hosting",
  note: "Two ways to get the source code, and what a code copy leaves out. Checked 29 December 2026.",
};
const lovableSecurity = {
  label: "Lovable documentation: Security overview",
  url: "https://docs.lovable.dev/features/security",
  note: "What the built-in checks look for, and the limits Lovable states. Checked 29 December 2026.",
};
const base44Seo = {
  label: "Base44 documentation: Getting your app found in search",
  url: "https://docs.base44.com/Performance-and-SEO/SEO-and-search-visibility",
  note: "Base44 says it serves crawlers a rendered version of each public app. Checked 29 December 2026.",
};
const googleJavaScript = {
  label: "Google Search Central: Understand the JavaScript SEO basics",
  url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
  note: "Google can run JavaScript, but still recommends server-side or pre-rendering because not all bots can. Checked 29 December 2026.",
};
const googleInspection = {
  label: "Search Console Help: URL Inspection tool",
  url: "https://support.google.com/webmasters/answer/9012289?hl=en",
  note: "How to see the version of a page that Google has read. Checked 29 December 2026.",
};
const googleAiContent = {
  label: "Google Search Central: Using generative AI content on your website",
  url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
  note: "Fact-checking AI text, and when mass-produced pages may break the spam policy. Checked 29 December 2026.",
};
const googleSiteMove = {
  label: "Google Search Central: How to move a site",
  url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
  note: "Redirects, temporary ranking changes and timing when page addresses change. Checked 29 December 2026.",
};

export const fixOrRebuildAiWebsitePost = {
  slug,
  title: "Built Your Website With AI and Now It's Stuck? Repair or Rebuild",
  category: "Redesign Planning",
  pillar: "Design & UX",
  tags: ["AI-built website", "Website redesign", "Website repair", "Lovable", "Small business"],
  excerpt:
    "Your AI-built site got you online, but now the form fails or every edit breaks something else. Here is how to choose between keeping, repairing and rebuilding it, with a test we ran on our own pages.",
  seoTitle: "Fix or Rebuild an AI-Built Website? How to Decide",
  metaDescription:
    "AI-built website stuck? Use a 15-minute check to decide whether to keep, repair or rebuild it, and see what we found when we tested 19 of our own pages.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a woman frowning slightly at an open laptop",
  coverCaption: "Stock photo. Find the fault before you decide to start again.",
  ...founderByline,
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  shortAnswer: {
    text: "If your AI-built website is stuck, you may not need to start again. Repair it when you can list the faults and fix them one at a time. Rebuild it when ordinary changes keep breaking other pages, nobody can explain how it works, or you need something it was never planned to do. Check the contact form first.",
    points: [
      "Built with AI does not mean invisible. Lovable and Base44 both say they give search engines a readable version of published sites.",
      "We tested 19 of our own pages. All 19 had a title and description, but nine demos had almost no text before scripts ran.",
      "Copying the code may not copy your customer records or uploaded files. Ask about those separately.",
    ],
  },
  sections: [
    {
      heading: "Should I keep, repair or rebuild my AI-built website?",
      blocks: [
        "You got a real website online without waiting for anyone. Even if the last few prompts have made things worse, it shows what you want to say, and that gives any developer a better start than a blank page.",
        "Start with what is going wrong, not with how the site was made.",
        table({
          caption: "Match the problem to the smallest sensible fix",
          columns: ["What you notice", "Start with", "Why"],
          rows: [
            ["It works, you can edit it and customers contact you", "Keep it", "How it was made is not a fault"],
            ["Form messages never arrive", "Repair", "Delivery is usually separate from the design"],
            ["Every page has the same title in Google", "Repair", "Titles and descriptions can be rewritten page by page"],
            ["It looks wrong on phones", "Repair, if it is a few layouts", "The same fix often covers several pages"],
            ["Changing one page breaks another", "Diagnose, then decide", "It may be one shared piece, or the whole structure"],
            ["You now need bookings, accounts or a store", "Compare both quotes", "The first version was not planned for it"],
            ["Nobody can get into the project or the domain", "Recover access first", "Neither job can go live safely without it"],
          ],
        }),
        "If only the words and photos feel tired, you may need even less. See [redesign or content refresh](/blog/website-redesign-vs-content-refresh).",
      ],
    },
    {
      heading: "Can an AI-built website show up on Google?",
      blocks: [
        "Yes. You may have read that AI-built sites cannot rank because search engines see a blank page. As a blanket rule, that is out of date.",
        "Lovable's documentation says its apps “can rank like other modern web apps”. How it works depends on the age of your project:",
        ul([
          "**Newer apps** send finished pages to everyone. Lovable has used this setup for new apps since 13 May 2026, or 22 June 2026 for Enterprise workspaces. Projects copied from an older app or template may still use the old setup.",
          "**Older apps** send finished pages to verified crawlers, including Google and Bing. People and unverified tools get a version that needs scripts to fill it in. Lovable can upgrade an older app to the newer setup, at its normal usage cost, so ask about that before you pay for a rebuild.",
        ]),
        "To find out which you have, ask Lovable in the project chat: “What stack is this project on?” Base44 also says it gives crawlers a finished version of public apps. If you used another tool, check its current help pages.",
        "That handles access, not quality. Lovable says its starting titles and descriptions are generic, and a sitemap (the list of pages you give search engines) is not always created. You still need clear services, honest proof and a separate title for each important page. An unpublished or restricted project will not appear in search at all.",
      ],
    },
    {
      heading: "What happened when we tested our own pages",
      blocks: [
        "Lovable sites are built with React, a popular toolkit for web pages. So are our own site and our demos, so we ran the blank-page test on ourselves. On 29 December 2026, we downloaded 19 pages with a basic tool that does not run scripts: five from our main site and the home pages of 14 live demos.",
        "We counted the words in the page body, leaving out code and any backup message shown only when scripts are off. Counts include menus and footers.",
        table({
          caption: "Readable words before any script runs, 29 December 2026",
          columns: ["Page tested", "Words", "Own title and description?", "Open to search?"],
          rows: [
            ["Our home page", "1,555", "Yes", "Yes"],
            ["Our website redesign page", "1,455", "Yes", "Yes"],
            ["Our website maintenance page", "1,778", "Yes", "Yes"],
            ["Our redesign checklist guide", "776", "Yes", "Yes"],
            ["Our website cost guide", "1,858", "Yes", "Yes"],
            ["Demo: immigration", "1,528", "Yes", "No, on purpose"],
            ["Demo: [photographer](/projects/aurel-frame)", "901", "Yes", "No, on purpose"],
            ["Demo: dental studio", "780", "Yes", "No, on purpose"],
            ["Demo: [pet grooming](/projects/stephy-pet-grooming-studio)", "746", "Yes", "No, on purpose"],
            ["Demo: restaurant", "687", "Yes", "No, on purpose"],
            ["Demo: flower boutique", "13 (a concept notice)", "Yes", "No, on purpose"],
            ["Demo: home care", "4 (a skip link)", "Yes", "No, on purpose"],
            ["Demos: home services, [real estate](/projects/ms-pixelpulse-realty-group), wellness, [autism centre](/projects/brightpath-autism-child-development), hair salon, [weddings](/projects/wedding-and-events), [bar](/projects/aurelia-restaurant-bar)", "0 on each", "Yes", "No, on purpose"],
          ],
          note: "One download per page, home pages only for demos. The pet grooming and weddings demos also had backup messages of 28 and 30 words, not counted. This is not a speed, accessibility or ranking test.",
        }),
        "So nine of our 14 demos failed the text test. All 14 carry a “noindex” instruction, which asks search engines not to list them. That is deliberate, because they are demonstrations and not trading businesses. You can see them, labelled, in [our projects](/projects).",
        "All 19 pages had their own title and description, so a check of those alone would have missed nine nearly empty pages. Look at the page text too.",
        "An empty first download is not proof that Google sees nothing. Google can run scripts, but it still recommends sending finished pages, partly because not every bot can. For a business that needs to be found, this is worth fixing, and it does not automatically call for a new design.",
      ],
    },
    {
      heading: "How to check your own site in 15 minutes",
      blocks: [
        steps([
          { title: "Send yourself an enquiry", body: "Use your phone and a personal email address. Check that the message arrives, that you can reply to it, and that the visitor sees a clear confirmation." },
          { title: "Try the site like a customer", body: "On the same phone, find your main service, your area and your phone number. Tap every main button. Note the page where anything fails." },
          { title: "Look for your words", body: "On a computer, right-click the page and choose View Page Source. Search that view for a sentence from the middle of your page. If it is there, basic crawlers can read it too." },
          { title: "Ask Google before you worry", body: "If the sentence is missing, open the page in Search Console's URL Inspection tool and view the crawled page. An older Lovable app can look empty to you and still be complete for Google." },
          { title: "Check who holds the keys", body: "Sign in to the project, the domain and the inbox that receives enquiries. Our [domain and email ownership checklist](/blog/domain-dns-email-ownership-checklist) covers what to record." },
        ]),
        callout(
          "Be careful with automatic scanners, including ours",
          "Our free audit reads one page before scripts run. Lovable warns that outside scanners may call an older app empty when Google can see it. Treat “no text found” as a question to check, not a verdict.",
        ),
      ],
    },
    {
      heading: "When does a rebuild make more sense than another fix?",
      blocks: [
        "Our rule of thumb: if the same fault returns after two proper repairs, stop paying for patches and ask for the cause. Then compare a repair quote and a rebuild quote side by side. A rebuild is easier to justify when several of these are true:",
        ul([
          "A small text change regularly breaks something unrelated.",
          "The same header, form or price is copied into many places, and each copy is different.",
          "Nobody can make a safe test copy or return to yesterday's version.",
          "What you sell has changed so much that most pages need replacing anyway.",
          "A developer has looked at the code and can explain, in plain words, why repair would take longer.",
        ]),
        "“AI wrote it” is not a reason on its own. Ask to see the fault.",
        "Move faster if the site has logins, takes payments or stores customer details. Lovable offers security checks, but says they cannot guarantee an app is secure and that you remain responsible for it. Have access to that data reviewed before spending money on looks.",
        "A rebuild can also keep a lot: your wording, photos, domain, page addresses and the lessons from the first version. If addresses must change, use a [search migration plan](/blog/website-redesign-seo-migration-plan) so old links lead to the right new pages.",
      ],
    },
    {
      heading: "What should I send a developer?",
      blocks: [
        "Good notes save paid detective work. Copy this message, fill in the brackets and send the same version to everyone you ask.",
        callout(
          "Copy this message",
          "Hi, I built [website address] with [tool] in [month and year]. The main problem is [what happens], on [page and device]. It started after [change, or “not sure”]. The site must be able to [take enquiries, bookings or payments]. I can get into [project, code copy, hosting, domain, database, form inbox]. I cannot get into [list]. Please tell me what is causing the problem, what you would keep, and the price to repair it. If you recommend a rebuild, please explain why and price it separately.",
        ),
        "Do not put passwords in that message. Invite the person you hire as a user on each account, and remove them when the work is done.",
        "Ask what your code copy leaves out, too. Lovable's code sync works on all plans, and a one-time download needs a paid plan. Neither includes the records in your database or the files in storage.",
        checklist(
          [
            "The cause of each fault, not only the symptom",
            "The pages and features that will change, and those that will not",
            "A backup and a test copy before work starts",
            "A form test, a phone test and a check of page titles at the end",
            "What costs extra, including hosting and paid tools",
            "Who owns the code and accounts afterwards",
            "Whether you can keep editing with your AI tool",
          ],
          "A fair repair quote should list",
        ),
        "For a price reference, our approved small updates are $25 CAD per hour, focused redesign work starts at $400 CAD, and a new website of up to five core pages starts at $2,000 CAD. Larger development work is quoted separately after a review. The [website redesign service](/services/website-redesign) page explains what each covers.",
      ],
    },
  ],
  faq: [
    {
      question: "Can I export a Lovable website to WordPress?",
      answer: "Not as a straight copy. Lovable apps are built with React-based code, which is not a WordPress theme. You can reuse your words, images and page plan, but the design and features have to be made again in WordPress. Choose that route because you want WordPress, not because you think Google requires it.",
    },
    {
      question: "Will I lose my place on Google if I rebuild?",
      answer: "Changes are possible while Google reads the new version. Keep the same page addresses where you can, and redirect any that change. Google says a medium-sized site can take a few weeks or more to start showing new addresses. Nobody can promise that positions will stay the same.",
    },
    {
      question: "Can I keep using my AI tool after a developer repairs the site?",
      answer: "Often, yes. Lovable, for example, can keep syncing with a code repository a developer also uses. Agree on who edits what, and test changes on a copy first. Otherwise a new prompt can undo a repair you have just paid for.",
    },
    {
      question: "Should I tell a developer the site was built with AI?",
      answer: "Yes. Name the tool and share the prompts or change history if you have them. It helps them find the right accounts and code sooner.",
    },
    {
      question: "Do I need to rewrite text that AI wrote for me?",
      answer: "Read all of it and correct anything untrue, such as services you do not offer or reviews nobody gave. Google asks site owners to fact-check AI text before publishing, and warns against producing many pages that add nothing for readers. Accurate, specific text can stay.",
    },
  ],
  resources: [
    lovableSeo,
    lovableStacks,
    lovableHosting,
    lovableExport,
    lovableSecurity,
    base44Seo,
    googleJavaScript,
    googleInspection,
    googleAiContent,
    googleSiteMove,
  ],
  relatedService: { to: "/services/website-redesign" },
  related: [
    "website-redesign-vs-content-refresh",
    "website-redesign-seo-migration-plan",
    "domain-dns-email-ownership-checklist",
  ],
  finalCta: auditCta(slug, {
    heading: "Start with a free check of your most important page",
    body: "Enter your website address for a free first check of one page: search basics, phone and accessibility markup, security and speed signals, in plain language. No account or email is needed.",
  }),
};

import { callout, checklist, figure, h3, steps, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "replace-spreadsheets-with-web-application";

export const replaceSpreadsheetsWebAppPost = {
  slug,
  title: "How to Replace Manual Spreadsheets With a Web Application",
  category: "Business Systems",
  pillar: "Custom Systems",
  tags: ["Web application", "Spreadsheets", "Business process automation", "Custom development", "Small business"],
  excerpt:
    "How to tell when a spreadsheet has quietly become a business system, which of three routes to take, seven automation examples, and how to move the data without losing any.",
  seoTitle: "Replace Manual Spreadsheets With a Web Application",
  metaDescription:
    "When a spreadsheet stops being enough, how to plan a small web application to replace it, seven automation examples, and how to migrate data safely.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: scattered spreadsheet copies on the left becoming one web application with forms and reports on the right",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "Replace a spreadsheet with a web application when several people edit it, when daily work depends on it, and when a mistake in it costs money. Do not rebuild the whole thing. Pick the one process that hurts most, write down its data, rules and people, try an off-the-shelf tool first, and build custom only for what those tools cannot do. Run old and new side by side before you switch.",
    points: [
      "Spreadsheets rarely run out of room. They run out of control: no enforced rules, no per-person permissions, no reliable history.",
      "For a small team, a no-code tool is usually cheaper than custom software. Custom wins on unusual rules, customer access and integration.",
      "Automate a process only after it is stable, and keep a human approval wherever money or customers are involved.",
    ],
  },
  sections: [
    {
      heading: "Spreadsheets are not the enemy",
      blocks: [
        "A spreadsheet is the right tool for analysis, one-person models and quick lists. Capacity is seldom the problem: Google states that a Sheets file can hold up to 20 million cells, and Microsoft lists an Excel worksheet at 1,048,576 rows by 16,384 columns.",
        "The trouble starts when a spreadsheet becomes the shared, live record of the business. It was not designed to stop two people overwriting each other, to make a field mandatory, to show one person only their own rows, or to record who changed what. People compensate with colour-coding, “do not touch” notes and copies. Each workaround is a sign.",
      ],
    },
    {
      heading: "Eight signs a spreadsheet has become a system",
      blocks: [
        checklist([
          "More than two or three people edit it, sometimes at once.",
          "There are several copies, and nobody is sure which is current.",
          "A broken formula has gone unnoticed for days.",
          "The same information is typed into it and into something else.",
          "New staff need a walkthrough before they are allowed near it.",
          "Colour means something, and only some people know what.",
          "Customers or field staff need information from it and have to ask the office.",
          "It contains personal or financial information that everyone with the link can see.",
        ]),
      ],
    },
    {
      heading: "Three routes, with published prices",
      blocks: [
        table({
          caption: "Tidy, no-code or custom",
          columns: ["Route", "Best when", "Watch for", "Published price"],
          rows: [
            ["Tidy the spreadsheet", "One or two editors, simple data", "It only postpones the problem if the team is growing", "Staff time. Use data validation, protected ranges and a single master file"],
            ["No-code or low-code tool", "A small team, standard records, forms and simple automations", "Per-user fees as the team grows; limits on custom logic and on giving customers access", "Airtable lists Team at $20 and Business at $45 per user per month, billed annually. Google AppSheet lists Starter at US$5 and Core at US$10 per user per month"],
            ["Custom web application", "Unusual rules, many users, customer or field access, or connections to other systems", "Needs a clear scope and a maintenance arrangement", "MSPixelPulse lists custom development from $4,000 CAD plus custom scoping. A Toronto agency guide lists custom web applications at $35,000 to $150,000 or more"],
          ],
          note: "Sources: airtable.com/pricing; about.appsheet.com/pricing; MSPixelPulse [pricing](/pricing) plan builder; Shift8 Web, “Pricing Web Design in Toronto: 2026 Guide for Business Owners”, 23 April 2026. All checked 12 December 2026. Airtable's page shows a dollar sign without naming the currency.",
        }),
        "A quick calculation shows why no-code is the usual starting point. Eight people on a $20 per-user plan is $160 a month, or $1,920 a year at the listed price. That is hard for custom software to beat on cost. It stops being the cheaper option when the user count climbs, when customers need their own logins, or when the tool cannot express your rules.",
      ],
    },
    {
      heading: "How to plan the replacement in six steps",
      blocks: [
        figure({
          src: "/blog/illustrations/spreadsheet-to-web-app.svg",
          alt: "Before and after diagram: on the left, several spreadsheet copies passed around by email; on the right, one database behind forms, role-based views, automations and reports",
          width: 880,
          height: 660,
          caption: "One source of truth, with forms to put data in, rules to keep it clean and views to get it out.",
        }),
        steps([
          { title: "Pick one process", body: "Not “the operations spreadsheet”. Choose a single flow, such as job scheduling or order tracking, that causes the most rework." },
          { title: "Map the data", body: "Each tab usually becomes a type of record. Each column becomes a field with a type: text, date, number, choice. Repeated values, such as client names, become their own list." },
          { title: "Write down the rules", body: "What is mandatory? What may change after approval? What should happen when a status changes? These rules live in people's heads today." },
          { title: "List the people", body: "Who creates records, who edits, who only views, and who must never see certain fields." },
          { title: "Sketch the screens", body: "Most small applications need four: a list, a detail view, a form and a summary." },
          { title: "Define “done” with real rows", body: "Take twenty past records and state what the new system should show for each. That is your acceptance test." },
        ]),
        h3("Translating spreadsheet habits"),
        table({
          caption: "What each spreadsheet habit becomes",
          columns: ["In the spreadsheet", "In a web application"],
          rows: [
            ["A tab", "A type of record, such as clients, jobs or invoices"],
            ["A row", "One record with its own page and history"],
            ["A column", "A field with a set type and validation"],
            ["Colour-coding", "A status field that can be filtered and reported on"],
            ["A formula", "A calculated value or a rule that runs on the server"],
            ["A “do not edit” note", "A permission"],
            ["Emailing the file", "A notification with a link to the record"],
            ["A new copy each month", "A date filter and a report"],
          ],
        }),
      ],
    },
    {
      heading: "Business-process automation examples",
      blocks: [
        "Once the data lives in one place, the application can act on it. These seven patterns cover most small-business needs.",
        table({
          caption: "Seven automations and what they replace",
          columns: ["Trigger", "What happens automatically", "What it replaces"],
          rows: [
            ["A website inquiry is submitted", "A record is created, assigned to a person, and acknowledged", "Copying emails into a sheet"],
            ["A customer approves a quote", "A job is created from the quote and a deposit invoice is drafted", "Re-typing the quote into the schedule"],
            ["A job is marked complete", "The customer is notified and an invoice is drafted for review", "Invoicing from memory at the end of the week"],
            ["Stock falls below a set level", "A reorder task is created for a named person", "Noticing an empty shelf"],
            ["A licence or insurance document nears expiry", "Reminders go to the holder and their manager at set intervals", "Scanning a column of dates"],
            ["A booking is made online", "The slot is held, and a confirmation and reminder are sent", "Phone tag"],
            ["The month ends", "A summary is compiled from live records", "Copying tabs into a report"],
          ],
        }),
        "Related detail is in [website form to CRM lead routing](/blog/website-form-crm-lead-routing) and [online booking flow for a local service business](/blog/online-booking-flow-local-service-business).",
        callout(
          "Three rules for automation",
          "Automate only a process that already works by hand. Keep a human approval before money moves or a customer is contacted. Marketing messages need consent under Canada's anti-spam law, so do not let an automation send them to people who have not agreed.",
          "caution",
        ),
        "For a public example of connected systems, see our [SAVORA restaurant platform](/projects/savora-kitchen-table). It is a fictional agency demo, not client work, in which a customer-facing ordering site and a separate kitchen operations application share one ordering service and one order database, so an order is entered once and its status flows through.",
      ],
    },
    {
      heading: "Moving the data without losing any",
      blocks: [
        steps([
          { title: "Freeze the structure", body: "Stop adding columns and tabs while the replacement is built." },
          { title: "Clean before you move", body: "Remove duplicates, standardize dates and phone numbers, and decide what old data is not worth migrating." },
          { title: "Import into a test version", body: "Never test with the only copy." },
          { title: "Reconcile", body: "Row counts and key totals must match between old and new. Investigate every difference." },
          { title: "Run both for an agreed period", body: "Enter real work in the new system while the spreadsheet remains the fallback. Choose a period that covers at least one full cycle of the process, such as a billing run." },
          { title: "Switch, and archive", body: "Make the spreadsheet read-only and keep it. Tell everyone the date it stopped being the record." },
        ]),
      ],
    },
    {
      heading: "Security, privacy and ownership",
      blocks: [
        ul([
          "**Individual logins.** Shared passwords erase the history of who did what.",
          "**Least access.** Each role sees and edits only what it needs.",
          "**Backups, tested.** Ask how to restore yesterday's data, then try it.",
          "**Safeguards that fit the data.** The Privacy Commissioner's guidance asks for protection appropriate to the sensitivity of personal information, through access limits, encryption, updates and staff training.",
          "**An exit.** You should be able to export all your records in a common format at any time, and the contract should say who owns the code and the data.",
        ]),
      ],
    },
    {
      heading: "Keeping the first version small",
      blocks: [
        "A common way for these projects to go wrong is trying to replace every tab at once. Build the one process, use it for a month, then decide what comes next with real experience instead of guesses. If part of the need is giving customers a login, read [when a business needs a custom client portal](/blog/when-business-needs-custom-client-portal). Custom builds are scoped under our [business automation](/services/business-automation), [client portal development](/services/client-portal-development) and [web development](/services/web-development) services.",
      ],
    },
  ],
  faq: [
    {
      question: "Can we still export to Excel?",
      answer: "Yes, and you should ask for it. A good application lets you export any list to a spreadsheet for analysis. The difference is that the spreadsheet becomes a report, not the record.",
    },
    {
      question: "Do we need a mobile app?",
      answer: "Rarely at first. A web application built responsively works in a phone's browser, which is enough for most field and customer use.",
    },
    {
      question: "What if our process changes?",
      answer: "It will. That is a reason to start small and to keep the rules visible in a written specification, so changes can be costed instead of discovered.",
    },
    {
      question: "How do we know it was worth it?",
      answer: "Before you start, write down what the spreadsheet costs you now: hours of re-typing a week, errors found a month, time to answer a customer's status question. Measure the same things three months after the switch.",
    },
  ],
  resources: [
    sources.sheetsLimits,
    sources.excelLimits,
    sources.airtablePricing,
    sources.appsheetPricing,
    sources.opcSafeguards,
    sources.torontoAgencyGuide,
    {
      label: "Government of Canada: Canada's anti-spam legislation",
      url: "https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en",
      note: "Official overview of the consent requirement for commercial electronic messages.",
    },
  ],
  relatedService: { to: "/services/business-automation" },
  relatedProject: "savora-kitchen-table",
  related: [
    "when-business-needs-custom-client-portal",
    "website-form-crm-lead-routing",
    "online-booking-flow-local-service-business",
  ],
  finalCta: contactCta(slug, "web-development", {
    heading: "Have a spreadsheet that runs part of your business?",
    body: "Send us its column headings and a sentence on what goes wrong, not the data itself. We will tell you honestly whether to tidy it, move it to a no-code tool, or build something small.",
    label: "Describe your spreadsheet",
  }),
};

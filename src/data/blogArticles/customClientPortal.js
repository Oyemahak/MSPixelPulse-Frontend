import { callout, checklist, figure, h3, table, ul } from "../blogBlocks.js";
import { BATCH_DATE, contactCta, founderByline, illustrationCaption, sources } from "./sources.js";

const slug = "when-business-needs-custom-client-portal";

export const customClientPortalPost = {
  slug,
  title: "When Does a Business Need a Custom Client Portal?",
  category: "Client Portals",
  pillar: "Custom Systems",
  tags: ["Client portal", "Custom development", "Professional services", "Web application", "Privacy"],
  excerpt:
    "Eight signs a business has outgrown email and shared folders, when ready-made portal software is enough, and the narrower set of cases where a custom client portal earns its cost.",
  seoTitle: "When Does a Business Need a Custom Client Portal?",
  metaDescription:
    "Signs a business has outgrown email and shared folders, when off-the-shelf portal software is enough, and when a custom client portal is worth building.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Illustrated cover: a secure client portal window showing documents, status and messages for one client",
  coverCaption: illustrationCaption,
  ...founderByline,
  publishedAt: BATCH_DATE,
  updatedAt: BATCH_DATE,
  shortAnswer: {
    text: "A business needs a client portal when clients keep asking for the same things (status, documents, invoices) and staff keep answering by hand. It needs a custom one only when ready-made portal software cannot match how the business actually works, or when the portal is part of what clients are paying for. Most small firms should try a ready-made tool first.",
    points: [
      "Cost alone rarely justifies building. Fit does.",
      "A first version should do three things well: secure login, each client's own documents, and one clear status tracker.",
      "The rule that matters most: each client must only ever see their own information, and that has to be tested, not assumed.",
    ],
  },
  sections: [
    {
      heading: "What a client portal is, and is not",
      blocks: [
        "A client portal is a private, logged-in area of the web where each client sees only their own information: files, the status of their work, messages, approvals and invoices. It replaces the long email thread and the shared folder link.",
        "It is not a page protected by one shared password, and it is not your internal system with a client login bolted on. A portal shows clients a deliberately limited view. Deciding what belongs in that view is most of the design work.",
      ],
    },
    {
      heading: "Eight signs you have outgrown email and shared folders",
      blocks: [
        checklist([
          "Clients ask “where are we with this?” often enough that someone's day is built around answering.",
          "Sensitive documents travel as email attachments.",
          "Nobody is sure which version of a file the client approved.",
          "Approvals are buried in threads and have to be searched for.",
          "Setting up a new client involves the same six manual steps every time.",
          "One staff member has become the human portal, and things stall when they are away.",
          "You could not quickly answer “who has access to this client's files?”",
          "Clients have started to compare you with competitors who offer a login.",
        ]),
        "Two or three ticks suggest a portal would help. They do not yet say which kind.",
      ],
    },
    {
      heading: "Four levels, from shared folders to custom",
      blocks: [
        figure({
          src: "/blog/illustrations/client-portal-readiness-ladder.svg",
          alt: "Ladder of four levels: email and shared folders, ready-made portal software, a configured platform, and a custom client portal, with the trigger for moving up each step",
          width: 880,
          height: 660,
          caption: "Move up one step at a time, and only when the step below has clearly stopped working.",
        }),
        table({
          caption: "Buy, configure or build",
          columns: ["Level", "What it is", "Right when", "Cost signal"],
          rows: [
            ["1. Email and shared folders", "What you have now, tidied up with naming rules and one folder per client", "Few clients, low sensitivity, simple work", "Staff time"],
            ["2. Ready-made portal software", "A subscription product with logins, file sharing, messaging and invoices", "Your needs are the standard ones and you can adapt your process to the tool", "For example, SuiteDash lists flat plans at $19, $49 and $99 a month (the page does not name a currency)"],
            ["3. Configured platform", "A membership or portal add-on for the system your website already runs on, or a low-code tool", "You need your own branding and a few custom fields, not custom logic", "Add-on licences plus setup time"],
            ["4. Custom portal", "Software designed around your process and data", "The process is unusual, must connect to your other systems, or is part of your product", "MSPixelPulse lists custom development from $4,000 CAD plus custom scoping; a Toronto agency guide lists custom web applications from $35,000"],
          ],
          note: "Sources: suitedash.com/pricing; MSPixelPulse [pricing](/pricing) plan builder; Shift8 Web, “Pricing Web Design in Toronto: 2026 Guide for Business Owners”, 23 April 2026. All checked 12 December 2026. SuiteDash is named as an example of published pricing, not as a recommendation.",
        }),
        "Do the arithmetic before deciding. Three years of a $99 monthly plan is $3,564. A custom build has a similar or higher starting point and then needs hosting and maintenance on top. On price alone, ready-made software wins for most small firms. Custom wins on fit.",
      ],
    },
    {
      heading: "When custom is the right call",
      blocks: [
        table({
          caption: "Ready-made versus custom, by situation",
          columns: ["Situation", "Ready-made software", "Custom portal"],
          rows: [
            ["File exchange, messages and invoices", "Good fit", "Unnecessary"],
            ["Your process has steps no product models", "You bend the process to the tool, or work around it", "Good fit"],
            ["The portal must read or write data in your own systems", "Limited to the integrations on offer", "Good fit"],
            ["Clients experience the portal as part of your service", "Looks like everyone else's", "Good fit"],
            ["Contracts specify where data is stored or how it is handled", "Depends on the vendor's terms", "You choose the hosting"],
            ["Nobody on staff can own a software project", "Good fit", "Risky without a support arrangement"],
          ],
        }),
        "If the people logging in are students and what they do is coursework, you are probably describing a learning platform rather than a portal. That choice is covered in [Moodle customization vs a custom learning platform](/blog/moodle-customization-vs-custom-learning-platform).",
      ],
    },
    {
      heading: "What a first version should include",
      blocks: [
        "Start small. A sensible first release has six parts.",
        ul([
          "**Secure sign-in** for each person, with a safe password reset.",
          "**A home screen per client** showing what is in progress and what needs their attention.",
          "**Documents**, both directions, with clear names and dates.",
          "**One status tracker** for the thing clients ask about most.",
          "**Messages or notifications** tied to the work, so context is not lost in email.",
          "**A staff view** to manage clients, permissions and content.",
        ]),
        "Leave online payments, electronic signatures, a mobile app and reporting dashboards for later versions, once people are actually using the first one.",
        "We use this pattern ourselves. On MSPixelPulse projects that need it, files, notes, messages and approvals stay together in a private client workspace instead of scattered across email.",
      ],
    },
    {
      heading: "Security and privacy basics you cannot skip",
      blocks: [
        callout(
          "General information, not legal advice",
          "Regulated professions such as law, accounting and health care have their own rules about client information. Check with your regulator or adviser.",
          "caution",
        ),
        h3("Each client sees only their own data"),
        "This is the defining requirement, and it must be enforced on the server for every request, then tested by trying to open another client's file while logged in as someone else. A portal that fails this test is worse than email.",
        h3("Logins done properly"),
        "The OWASP Authentication Cheat Sheet, a widely used security reference, calls multi-factor authentication “by far the best defense against the majority of password-related attacks”. It also recommends that sign-in and password-reset messages never reveal whether an account exists, and that authenticated pages are served only over an encrypted connection.",
        h3("Safeguards that match the sensitivity"),
        "Canada's Privacy Commissioner describes the PIPEDA safeguards principle as protecting personal information “in a way that is appropriate to how sensitive it is”, using physical, organizational and technological measures. In portal terms: limited staff access, encryption, timely security updates and staff training. Where PIPEDA applies, a breach that poses a real risk of significant harm must be reported, and records of every breach kept for two years.",
        h3("Decide retention and exit on day one"),
        "Know how long documents stay, how a departing client's data is removed, where backups live, and how you would export everything if you changed supplier.",
      ],
    },
    {
      heading: "Three worked examples",
      blocks: [
        callout("These are illustrations", "The businesses below are fictional, written to show how the reasoning runs."),
        h3("An accounting practice collecting tax documents"),
        "Three hundred clients upload the same kinds of documents every spring and want to know when their return is filed. The need is standard. Verdict: ready-made portal software, chosen for where it stores data.",
        h3("A renovation contractor"),
        "Clients want progress photos, approvals for change orders and a running total that matches the contractor's own costing sheet. No product models change orders the way this firm prices them. Verdict: a small custom portal, starting with photos, approvals and the running total. It pairs naturally with [replacing the costing spreadsheet with a web application](/blog/replace-spreadsheets-with-web-application).",
        h3("An immigration consultancy"),
        "Each file has a checklist of documents that differs by application type, with expiry dates that matter. Verdict: try a configurable ready-made tool first. Go custom only if the checklists and reminders cannot be modelled. The public website needs care too: see our [immigration consultant website checklist](/blog/immigration-consultant-website-checklist-canada).",
      ],
    },
    {
      heading: "Questions to answer before you commission one",
      blocks: [
        checklist([
          "What are the three things clients ask for most often?",
          "Which of those could a client safely get for themselves?",
          "What information must a client never see?",
          "Which existing systems hold the data, and can they share it?",
          "Who inside the business will own the portal after launch?",
          "What will you measure to know it worked: fewer status emails, faster approvals, quicker onboarding?",
        ]),
        "If the answers point to custom work, it is scoped under our [client portal development](/services/client-portal-development), [web development](/services/web-development) and [React development](/services/react-development) services, and the plan builder on the [pricing](/pricing) page shows the published starting point.",
      ],
    },
  ],
  faq: [
    {
      question: "How much does a custom client portal cost?",
      answer: "It depends on features and integrations. As published reference points, our plan builder lists custom development from $4,000 CAD plus custom scoping, and a Toronto agency guide published in April 2026 lists custom web applications at $35,000 to $150,000 or more. A written scope is the only way to get a real figure.",
    },
    {
      question: "Can a portal be added to our existing website?",
      answer: "Usually it runs alongside it, at an address such as portal.yourbusiness.ca, with a login link from the main site. Keeping the two separate means a problem in one does not take down the other.",
    },
    {
      question: "Is a client portal the same as a CRM?",
      answer: "No. A CRM is your internal record of clients and conversations. A portal is what a client sees. A portal may draw on CRM data, but it shows a limited, client-safe view.",
    },
    {
      question: "Will clients actually use it?",
      answer: "They use portals that save them effort, such as finding a document without emailing you. Launch with the one thing they ask for most, and keep email working as a fallback while habits change.",
    },
  ],
  resources: [
    sources.owaspAuth,
    sources.opcSafeguards,
    sources.opcBreach,
    sources.opcPipedaBrief,
    sources.suitedashPricing,
    sources.torontoAgencyGuide,
  ],
  relatedService: { to: "/services/client-portal-development" },
  relatedProject: "savora-kitchen-table",
  related: [
    "replace-spreadsheets-with-web-application",
    "wordpress-vs-react-business-website",
    "website-form-crm-lead-routing",
  ],
  finalCta: contactCta(slug, "client-portal-development", {
    heading: "Wondering whether a portal is worth it for you?",
    body: "Tell us the three things clients ask you for most. We will reply with an honest view of whether ready-made software would do, and what a small first version would involve if it would not.",
    label: "Talk about a client portal",
  }),
};

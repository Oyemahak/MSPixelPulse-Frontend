import { callout, checklist, figure, h3, table, ul } from "../blogBlocks.js";
import { demoCta, founderByline } from "./sources.js";

const slug = "fresha-fee-change-salon-own-website-canada";
const PUBLISHED = "2026-12-29";

// Fresha's fee rule changes on 1 January 2027. Recheck these pages after that
// date and before changing any fee statement below.
const freshaSources = {
  fee: {
    label: "Fresha Help Center: About the marketplace new client fee",
    url: "https://www.fresha.com/help-center/knowledge-base/billing-and-fees/101357-about-the-marketplace-new-client-fee",
    note: "When the fee applies, the rule up to 31 December 2026, the rule from 1 January 2027, cancellations, discounts and the countries covered, including Canada. Checked 29 December 2026.",
  },
  pricing: {
    label: "Fresha: Pricing",
    url: "https://www.fresha.com/pricing",
    note: "Canadian-dollar plan prices, the 20% new client commission with a CA$6 minimum, free direct links and the Smart Website add-on. Rates exclude sales tax. Checked 29 December 2026.",
  },
  newClients: {
    label: "Fresha Help Center: How Fresha brings you new clients",
    url: "https://www.fresha.com/help-center/knowledge-base/online-presence/155147-how-fresha-brings-you-new-clients",
    note: "What the Partner Network covers, including Google, AI assistants and Reserve with Google. Checked 29 December 2026.",
  },
  directLinks: {
    label: "Fresha Help Center: Create direct links",
    url: "https://www.fresha.com/help-center/knowledge-base/online-presence/101325-create-direct-links",
    note: "Links to one service, category or team member, QR codes, link reports and adding a book button to your own website. Checked 29 December 2026.",
  },
  profile: {
    label: "Fresha Help Center: Manage your marketplace profile",
    url: "https://www.fresha.com/help-center/knowledge-base/online-presence/101324-manage-your-marketplace-profile",
    note: "Unlisting a marketplace profile also disables online bookings and existing booking links. Checked 29 December 2026.",
  },
  smartWebsite: {
    label: "Fresha Help Center: Launch your website",
    url: "https://www.fresha.com/help-center/knowledge-base/online-presence/109897-launch-your-website",
    note: "How the Smart Website add-on works, domain choices and what happens when the subscription ends. Checked 29 December 2026.",
  },
  exportClients: {
    label: "Fresha Help Center: Export your client list",
    url: "https://www.fresha.com/help-center/knowledge-base/clients/58-export-your-client-list",
    note: "Client lists export to Excel or CSV; stored card details do not. Checked 29 December 2026.",
  },
  terms: {
    label: "Fresha: Partner Terms of Business",
    url: "https://terms.fresha.com/partner-terms",
    note: "Which button links bring a new client fee, and the rules on avoiding fees, steering clients elsewhere, surcharges and profile links. Checked 29 December 2026.",
  },
  googleLinks: {
    label: "Google Business Profile Help: Manage your local business links",
    url: "https://support.google.com/business/answer/6218037?hl=en",
    note: "Adding your own booking link, setting a preferred link and hiding a third-party booking provider. Checked 29 December 2026.",
  },
};

export const freshaFeeSalonWebsitePost = {
  slug,
  title: "Fresha's 2027 Fee Change: Does Your Salon Need Its Own Website?",
  category: "Booking UX",
  pillar: "Platforms & Growth",
  tags: ["Fresha", "Salon website", "Online booking", "Marketplace fees", "Canada"],
  excerpt:
    "From 1 January 2027, Fresha says its new client fee depends only on where the client books. Here is what that means in Canadian dollars, which links to check, and when a salon website is worth paying for.",
  seoTitle: "Fresha New Client Fee 2027: A Guide for Canadian Salons",
  metaDescription:
    "Fresha's new client fee changes on 1 January 2027. See what Canadian salons pay, which booking links avoid the fee, and when your own website is worth it.",
  cover: `/blog/covers/${slug}.webp`,
  coverAlt: "Stock photo: a hand scrolling through a page of pictures on a phone beside a coffee mug",
  coverCaption: "Stock photo. Open your booking links on a phone, the way a new client would.",
  ...founderByline,
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  shortAnswer: {
    text: "Paying 20% of a first appointment stings when you thought the client came to you directly. From 1 January 2027, Fresha says its new client fee depends only on where the client books, so bookings through your own link are not charged. You do not need a website for that. You need one when clients want more than a booking page shows.",
    points: [
      "In Canada, Fresha lists the fee as 20% of a new client's first booking, with a CA$6 minimum. Returning clients are free.",
      "Fresha's direct booking links are free. Put them on Google, Instagram and any website you have.",
      "Keep your marketplace profile listed. If you unlist it, Fresha says your booking links stop working too.",
    ],
  },
  sections: [
    {
      heading: "What is changing with Fresha's new client fee?",
      blocks: [
        "Under the rule Fresha gives for the period up to 31 December 2026, a client could find you on its marketplace, leave, book through your own website or Instagram, and still trigger the fee. Fresha's own help page says this can make it “less clear when the fee applies”.",
        "From 1 January 2027, Fresha says planned improvements will base the fee only on where the client books.",
        table({
          caption: "When a brand-new client can trigger the fee",
          columns: ["How the client books", "Up to 31 December 2026", "From 1 January 2027"],
          rows: [
            ["On the Fresha marketplace, in its app or on its website", "Fee applies", "Fee applies"],
            ["Through Fresha's Partner Network, such as an AI assistant", "Fee applies", "Fee applies"],
            ["Finds you on Fresha, then books through your website, direct link, Instagram or Facebook", "Fee may apply", "No fee, Fresha says"],
            ["Never saw you on Fresha and books through your own link", "No fee", "No fee"],
            ["Has been to you before and is in your client list", "No fee", "No fee"],
          ],
          note: "Our summary of Fresha's help pages, checked 29 December 2026. Fresha can change its rules, so read its fee page before you decide anything. MSPixelPulse is not affiliated with Fresha.",
        }),
      ],
    },
    {
      heading: "How much does Fresha charge for a new client in Canada?",
      blocks: [
        "Fresha's pricing page lists a one-time 20% commission, with a minimum of CA$6 per client. Sales tax is extra. The help page says a maximum also applies to higher-value appointments, but the pricing page we checked did not show the amount. Ask Fresha if you sell long colour or medspa appointments.",
        table({
          caption: "Worked example: the fee on a first visit booked in the marketplace",
          columns: ["First appointment", "20% of the price", "Fee before tax", "Same client's second visit"],
          rows: [
            ["Brow tint, $25", "$5", "$6 (the minimum)", "$0"],
            ["Cut and style, $90", "$18", "$18", "$0"],
            ["Colour, $220", "$44", "$44, unless Fresha's maximum is lower", "$0"],
          ],
          note: "Example only. The services and prices are made up; the rate and minimum are Fresha's, in CAD, checked 29 December 2026.",
        }),
        "That is not always a bad deal. If Fresha brings you someone who would never have found you, and they come back every six weeks, $18 once is a modest price for an introduction. The fee to avoid is the one on a client you attracted yourself, who booked in the marketplace because it was the easiest button to find.",
      ],
    },
    {
      heading: "Will a website pay for itself in saved Fresha fees?",
      blocks: [
        "Usually not on fees alone. Take the $90 cut above. Each first booking that moves from the marketplace to your own link saves $18. Our Starter website starts at $2,000 CAD, so it would take 112 of those bookings to cover the build, before hosting and a domain. A free direct link in your Instagram bio saves the same $18.",
        "So fix your links this week, whatever you decide. Then judge a website on a different question: does it help people choose you, or only book you?",
      ],
    },
    {
      heading: "Which booking links should a salon check first?",
      blocks: [
        "Open your own profiles on a phone, signed out, and tap Book as a new client would.",
        checklist(
          [
            "In Fresha, open Online presence, then Direct links, and copy your booking link there. Do not copy a link from the marketplace itself. Fresha's terms say the wrong link can bring the fee, and that Fresha is not responsible for refunding it.",
            "Put that link in your Instagram bio, your Facebook page and your email signature.",
            "On Google, open your Business Profile, choose Booking, add your link and set it as preferred.",
            "Create separate links for your most-booked services, so a client who wants a balayage does not scroll past waxing.",
            "Download the QR code for the front desk, business cards and the window.",
            "Import your older clients, with current email addresses and mobile numbers. Fresha uses those details to recognize regulars.",
            "Make a test booking from each place, up to the last screen.",
          ],
          "Salon booking link check",
        ),
        h3("Look twice at the Google button"),
        "Fresha counts Partner Network bookings as marketplace bookings, and it describes Reserve with Google as part of that network. Read together, a new client who taps Fresha's own button on your Google listing could trigger the fee, while one who taps the direct link you added should not. Google lets you hide a booking provider's button, but you may lose bookings from it. Fresha's pages do not spell out this exact case, so ask first. You can copy this:",
        callout(
          "Message to Fresha support",
          "Hi, I run a salon in Canada. From 1 January 2027, if a brand-new client books through the Reserve with Google button on my Google Business Profile, does the marketplace new client fee apply? Does it apply if they use a direct link I added to the same profile? What is the maximum fee per client in Canadian dollars? Please confirm in writing. Thank you.",
        ),
      ],
    },
    {
      heading: "What does Fresha not allow?",
      blocks: [
        "Sharing your own Fresha link is fine. Steering people away from Fresha is not. Its partner terms rule out:",
        ul([
          "Encouraging a client who wants to book on Fresha to book another way, or asking one who has booked to cancel and rebook with you.",
          "Listing a service as free, or at a false low price, to shrink the fee.",
          "Adding a surcharge to pass the fee on to Fresha clients, unless the law allows it.",
          "Putting your website address or contact details in your marketplace profile.",
        ]),
        "If you take phone or WhatsApp bookings beside Fresha, read the fees section of those terms first. This is general information, not legal advice, from the terms as they stood on 29 December 2026.",
      ],
    },
    {
      heading: "Fresha only, Smart Website or your own site?",
      blocks: [
        table({
          caption: "Four setups for a Canadian salon",
          columns: ["Setup", "Cost to expect", "Good fit", "Watch for"],
          rows: [
            ["Fresha profile and direct links", "Your Fresha plan: CA$29.95 a month solo, or CA$19.95 per bookable team member. The links are free", "A short menu, a full calendar, clients who come by referral", "You have less say over the layout and wording than on your own site"],
            ["Fresha Smart Website", "CA$22.95 a month on top of your plan", "You want a simple site this week that copies your services and team from Fresha", "It goes offline when the subscription ends"],
            ["Your own website with a Fresha button", "With us, from $1,000 CAD for one page or $2,000 CAD for up to five, plus hosting and a domain", "Many services, courses, bridal work, or treatments people research first", "Prices now live in two places, so someone has to update both"],
            ["Your own website with phone, WhatsApp or another booking tool", "The website, plus the tool. Connecting an agreed tool is a $450 CAD add-on with us", "You approve each booking or do not use Fresha", "Requests need a fast reply, day and evening"],
          ],
          note: "Fresha prices are from its pricing page and exclude tax, checked 29 December 2026. Our prices are published on the [pricing page](/pricing).",
        }),
        "If you choose the Smart Website, register your domain yourself and connect it. Fresha says a domain bought through it stops renewing automatically while the add-on is inactive, and may expire. Our [domain and email ownership checklist](/blog/domain-dns-email-ownership-checklist) shows what to keep in your own name.",
        "For the third setup, Fresha's instructions are simple: add a button to your site that opens your Fresha booking page. You keep the calendar you already use. The [online booking guide](/blog/online-booking-flow-local-service-business) covers the other options.",
      ],
    },
    {
      heading: "What should a salon website do that a booking page cannot?",
      blocks: [
        "A booking page is built for someone ready to pick a time. Your website is for the person still deciding, often with a question they feel awkward asking by phone.",
        ul([
          "**Answer the nervous questions.** Does it hurt? How long will the colour last? Do I need a patch test? What happens if I am late?",
          "**Show your own work.** Real before-and-after photos, with the client's permission, grouped by service.",
          "**Give big services their own page.** Bridal hair, extensions and laser need more room than a menu line, and each page can answer a specific search.",
          "**Stay put when software changes.** If you switch booking tools, your address stays the same and only the button changes.",
        ]),
        h3("How to show 70 services without a wall of text"),
        "[Aimze Studio](/projects/aimze-salon) is a Brampton salon and spa site our founder built as freelance work from July 2025, before and alongside the launch of MSPixelPulse. It has more than 70 priced items. They sit in collapsible groups, and cards on the home page open the right one. Booking there is by phone or WhatsApp, not Fresha.",
        figure({
          src: "/projects/screens/aimze-salon/services-and-pricing-desktop-1440.webp",
          alt: "Aimze Studio Services and Pricing page with five collapsed groups: aesthetic, laser, hair styling and colour, massage therapy, and chiropractor and physiotherapy",
          width: 1440,
          height: 900,
          caption: "Aimze Studio, a founder freelance project: a long price list folded into five groups.",
        }),
        "Our [wellness studio demo](/projects/ms-pixelpulse-wellness-studio) tries another approach for a fictional spa: 36 treatments you can search and filter by category, length and price.",
      ],
    },
    {
      heading: "When does a salon not need its own website?",
      blocks: [
        "Keep your money for now if most of these are true:",
        ul([
          "Your calendar is full, mostly with regulars and referrals.",
          "You offer a handful of services, and the names explain themselves.",
          "You rent a chair and may move within the year.",
          "Your Fresha photos, prices and hours are out of date. Fix those first. It costs nothing.",
          "Nobody on the team has time to keep a second price list correct.",
        ]),
        "A website starts to earn its cost when clients keep asking the same questions, when your best-paid services need explaining, or when you want to be found for something more specific than “hair salon near me”. At that point, look at our [small business website packages](/services/small-business-websites) and compare them with [what a small-business website costs in Canada](/blog/small-business-website-cost-canada).",
      ],
    },
  ],
  faq: [
    {
      question: "Can I leave the Fresha marketplace but keep my booking links?",
      answer: "No. Fresha says unlisting your profile disables online bookings, and existing Book Now buttons and booking links stop working. To leave the marketplace and still take online bookings, you would need a different booking tool.",
    },
    {
      question: "What if the new client cancels or does not show up?",
      answer: "Fresha says that if the client cancels online or you mark a no-show, the fee moves to the next appointment they attend. If you cancel the appointment yourself, the fee applies at that point.",
    },
    {
      question: "Is the fee based on the full price or the discounted price?",
      answer: "On the price the client booked online. A discount already applied at booking lowers the fee. A discount you add later, or at checkout, does not.",
    },
    {
      question: "What can I do if Fresha charged me for a regular client?",
      answer: "Open the appointment and check the client's marketplace journey, which shows how they found and booked you. Fresha says these fees are non-refundable, but its support team can review a charge you think is wrong. A regular who books with a new phone number and email may not match your records.",
    },
    {
      question: "Can I take my client list with me if I change systems?",
      answer: "Fresha lets you export the client list to Excel or CSV. Stored card details cannot be exported. Keep any copy private, because it holds your clients' personal information.",
    },
  ],
  resources: [
    freshaSources.fee,
    freshaSources.pricing,
    freshaSources.newClients,
    freshaSources.directLinks,
    freshaSources.profile,
    freshaSources.smartWebsite,
    freshaSources.exportClients,
    freshaSources.terms,
    freshaSources.googleLinks,
  ],
  relatedService: { to: "/services/small-business-websites" },
  relatedProject: "ms-pixelpulse-wellness-studio",
  related: [
    "online-booking-flow-local-service-business",
    "best-website-features-salons-dental-service-businesses",
    "small-business-website-cost-canada",
  ],
  finalCta: demoCta(slug, {
    heading: "See what your salon's own page could look like",
    body: "Send us your Fresha or Instagram link and the services you most want to be booked for. We will prepare a free demo of a possible direction, so you can decide whether a website is worth it for you.",
  }),
};

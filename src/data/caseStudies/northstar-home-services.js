export default {
  slug: "northstar-home-services",
  category: "demo",
  tagline:
    "A nine-page concept website for a multi-trade home services company, built around a service finder, service-area pages and a demonstration quote form.",
  overview: [
    "NorthStar Home Services is a fictional Canadian company offering plumbing, electrical, HVAC, cleaning and other household trades. MSPixelPulse built the site as an industry concept for local service businesses.",
    "The pages are Home, About, Services, Areas, Pricing, Reviews, FAQ, Contact and Quote. Services, prices, plans, reviews and contact details are placeholders, and the quote form is a demonstration that schedules nothing.",
  ],
  problem: [
    "People usually reach a home services site with a job in mind and a phone in hand: a leaking tap, a furnace check before winter, a move-out clean. They need to see that the company does that job, covers their town, and can be reached quickly.",
    "Trade websites often list services as one long paragraph, leave out the service area, and bury the quote form.",
  ],
  audience: [
    { who: "Homeowners with a specific job", need: "Find the service, see a sample price and request a quote." },
    { who: "Landlords and property managers", need: "Compare recurring care plans for several units." },
    { who: "Trades and service business owners", need: "See how categories, areas and quote requests could be laid out for their own company." },
  ],
  objectives: [
    "Let a visitor find a service by typing or by tapping a trade.",
    "Keep a quote request one tap away on every page and screen size.",
    "Label every price, offer and review as sample content.",
  ],
  design: [
    "The design is practical: a blue and white palette, Open Sans type, large buttons and card layouts. The home page opens with a headline, three actions and four sample offers, then moves through the service finder, nine category panels, work visuals, care plans and sample feedback.",
    "Each category panel carries the same parts in the same order: photo, package name, sample price, ten common tasks and a booking button, which keeps a long page easy to scan.",
  ],
  development: [
    "One array of nine categories, each with ten tasks, drives three views: the 36 finder cards, the category panels and the trade options in the quote form. Finder results are filtered in the browser, with a live result count.",
    "The quote form uses native validation, a consent checkbox and a hidden spam-trap field. Requests go to MSPixelPulse as demo inquiries, and the confirmation says no visit has been booked. The site is hosted on Vercel.",
  ],
  stack: [
    { name: "React", role: "Components, finder and form state." },
    { name: "Vite", role: "Development server and production build." },
    { name: "React Router", role: "The nine client-side routes." },
    { name: "Lucide React", role: "Trade and interface icons." },
  ],
  features: [
    {
      title: "Quick service finder",
      detail: "A search box and category chips filter 36 service cards instantly, each with a sample price and a quote button.",
    },
    {
      title: "Service areas page",
      detail: "Sixteen Greater Toronto and nearby communities, filtered by a city search field.",
    },
    {
      title: "Care plans",
      detail: "Four sample subscription plans, three monthly and one annual, marked as placeholders.",
    },
    {
      title: "Quote request form",
      detail: "Asks for trade, urgency, plan of interest, city and a message.",
    },
  ],
  responsive: [
    "At 900 pixels and below the desktop navigation is replaced by a menu button that opens a full-screen menu, card grids drop to two columns, and a fixed bottom bar offers call, message, services and quote shortcuts. Below 620 pixels the grids become one column, buttons take the full width and the category chips scroll sideways. The home page showed no horizontal overflow at 390 pixels wide.",
  ],
  accessibility: [
    "A skip link on every page jumps to the main content.",
    "Both search fields and all quote form fields have visible text labels.",
    "Every image on the pages checked has an alt attribute.",
    "The FAQ uses native details and summary elements.",
  ],
  challenges: [
    {
      challenge: "Nine trades and 90 tasks could bury the visitor.",
      solution: "The finder shows four cards per trade and filters them as the visitor types, while the full task lists stay in the category panels.",
    },
    {
      challenge: "Offer prices and reviews make a demo look like a trading business.",
      solution: "The footer, FAQ and plan section each state that the content is sample material, and the form confirms that nothing is booked.",
    },
  ],
  outcome: [
    "Live at https://homeservices.mspixelpulse.com with nine pages that each open at their own address.",
    "Counted in the source and on the live site: nine trades, 36 finder cards, 16 service areas, four care plans and eight FAQs.",
    "No bookings, payments or service visits are handled. The quote form is a demonstration.",
  ],
  verifiedOn: "2026-12-12",
};

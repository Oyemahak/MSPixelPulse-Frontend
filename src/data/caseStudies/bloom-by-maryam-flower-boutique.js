export default {
  slug: "bloom-by-maryam-flower-boutique",
  category: "demo",
  tagline:
    "A concept flower shop storefront with a filterable catalogue, occasion and event landing pages, and a demonstration cart and order form.",
  overview: [
    "Bloom by Maryam is a fictional flower boutique set in the Greater Toronto Area. MSPixelPulse built it as an industry concept to show what a small florist's online storefront can look like. It is not a real business, and no orders or payments are taken.",
    "The React site covers a shop, product pages, occasion and event landing pages, wedding flowers, subscriptions, delivery areas, a cart and an order form. Products, prices and delivery fees are illustrative.",
  ],
  problem: [
    "People buy flowers for a date and a person: a birthday tomorrow, a funeral on Friday, a wedding next summer. A florist's website has to show what can be sent, whether it will arrive in time, and what it costs with delivery.",
    "Small shop sites often make this hard: catalogues are awkward to narrow down on a phone, and delivery areas and cut-off times are buried.",
  ],
  audience: [
    { who: "Gift buyers", need: "Choose a bouquet for an occasion, check the same-day cut-off, add a gift message." },
    { who: "Couples and event hosts", need: "Review wedding and event floral services with sample starting prices." },
    { who: "Florists considering a new website", need: "Judge how this structure could fit their own products and delivery area." },
  ],
  objectives: [
    "Let visitors narrow 16 sample products by occasion, colour and flower type on one page.",
    "Give every occasion and event type its own landing page.",
    "Show the full path from product to cart to order form without taking real orders.",
  ],
  design: [
    "The look is soft and floral: a rose and plum palette on cream, Playfair Display headings over Inter body text, rounded cards and large photography. The header groups the site under four menus. The product page keeps every choice in one panel: four sizes, delivery date and time window, gift message, six add-ons and quantity.",
  ],
  development: [
    "Products, occasions, events and plans are plain data arrays in the source. Two dynamic routes render the 16 occasion pages and 13 event pages from those arrays, and each occasion page picks matching products by occasion or category, falling back to a default set when few match.",
    "The cart is held in React context for the current session. There is no account system, product database or payment provider. The site is deployed on Vercel.",
  ],
  stack: [
    { name: "React 19", role: "Components, cart context and form state." },
    { name: "Vite 6", role: "Development server and production build." },
    { name: "React Router 7", role: "Routing, including dynamic product, occasion and event routes." },
    { name: "Framer Motion 11", role: "Transitions for the dropdowns and mobile accordion menu." },
  ],
  features: [
    {
      title: "Shop filters and sorting",
      detail: "Search, three filters, four sort orders and an \"Available only\" toggle combine instantly in the browser.",
    },
    {
      title: "Occasion and event pages",
      detail: "Each of the 29 landing pages has its own headline, description and image; occasion pages also have their own call to action.",
    },
    {
      title: "Cart and order demonstration",
      detail: "The cart adds a delivery estimate and estimated HST. The order form builds a summary on screen as the visitor types.",
    },
    {
      title: "Delivery areas page",
      detail: "Nine GTA areas, three sample fee tiers, the 12 PM same-day cut-off and an FAQ list in one place.",
    },
  ],
  responsive: [
    "Below 1080 pixels the desktop menus give way to a menu button with an accordion of the same four groups, and the product grid drops from three columns to two. Below 680 pixels the product, occasion, gallery and form grids become one column. The home page showed no horizontal overflow at 390 pixels wide.",
  ],
  accessibility: [
    "Every image on the pages checked has an alt attribute; the decorative petal animation is hidden from screen readers.",
    "Icon-only controls have text labels: the cart link announces its item count and wishlist buttons name the product.",
    "Form fields have visible labels, and the FAQ uses native details and summary elements.",
  ],
  challenges: [
    {
      challenge: "Showing a believable shopping flow without running a real shop.",
      solution: "The cart lives in browser state only, and the order page states that no order is placed.",
    },
    {
      challenge: "Six shop controls do not fit across a phone screen.",
      solution: "The filter bar reflows to two columns below 1080 pixels and one below 680, so each control keeps a usable width.",
    },
  ],
  outcome: [
    "Live at https://flower.mspixelpulse.com, with the source in a public GitHub repository.",
    "Counted in source and confirmed live: 16 products, 16 occasion pages, 13 event pages, three subscription plans and nine delivery areas.",
    "No real orders or payments are handled; all products and prices are sample content.",
  ],
  verifiedOn: "2026-12-12",
};

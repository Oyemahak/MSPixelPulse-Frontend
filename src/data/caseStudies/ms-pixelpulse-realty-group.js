export default {
  slug: "ms-pixelpulse-realty-group",
  category: "demo",
  tagline:
    "A concept real estate website with a filterable listing search, property detail pages, a mortgage estimator and buyer and seller inquiry forms.",
  overview: [
    "MS PixelPulse Realty Group is a fictional real estate brand. MSPixelPulse built the site as an industry concept for agents and property consultants. It is not a real brokerage, and its footer states that the listings do not represent real available properties.",
    "The site has eleven pages plus a detail page for each of 12 sample listings. Addresses, prices and testimonials are placeholders, no MLS or IDX feed is connected, and the forms are demonstrations.",
  ],
  problem: [
    "Buyers come to an agent's site to search: by city, property type, budget and bedrooms, usually on a phone. Sellers come to ask what their home is worth and how a sale would run.",
    "Many agent websites are a portrait, a paragraph and a contact form, with listings that cannot be filtered.",
  ],
  audience: [
    { who: "Home buyers", need: "Filter listings, open a property, estimate a monthly payment and ask about it." },
    { who: "Home sellers", need: "Follow the selling steps and request a home valuation." },
    { who: "Agents and property consultants", need: "See how search, community pages and lead forms could work on their own site." },
  ],
  objectives: [
    "Put property search first, on the home page and the listings page.",
    "Give buyers, sellers and mortgage inquiries their own page and form.",
    "Mark listings, figures and advice-related content as demonstration only.",
  ],
  design: [
    "The style is navy and ivory with terracotta accents, Playfair Display headings and Inter body text. The home page opens on a search panel, followed by popular searches, six featured listings, buyer and seller panels, community cards and the mortgage estimator.",
    "Listing cards share one layout: photo, status badge, price, address, beds, baths, area and tags.",
  ],
  development: [
    "Listings, communities, services and FAQs are data files. One search component runs in three modes: a compact bar on the home page, a six-card preview, and the full listings page with sorting and a map-style panel. Filters travel to the listings page in the address, so a filtered search can be linked.",
    "A shared form component serves the buyer, seller, mortgage, contact and listing inquiries with different fields and a consent checkbox. Requests go to MSPixelPulse as demo inquiries.",
  ],
  stack: [
    { name: "React 19", role: "Components, search filters and form state." },
    { name: "Vite 7", role: "Development server and production build." },
    { name: "React Router 7", role: "Page routes, listing detail routes and search parameters." },
    { name: "Framer Motion 12", role: "Card reveals and the assistant panel transition." },
  ],
  features: [
    {
      title: "Listing search and filters",
      detail: "Keyword, property type, price band and bedroom filters, a drawer of further filters and five sort orders.",
    },
    {
      title: "Property detail pages",
      detail: "Three photos, key facts, features, neighbourhood notes, an inquiry form and up to three similar listings.",
    },
    {
      title: "Mortgage estimator",
      detail: "Calculates a monthly payment from price, down payment, rate and term, and is labelled as not financial advice.",
    },
    {
      title: "Community cards",
      detail: "Twelve Ontario community cards that open the listings page filtered to that city.",
    },
    {
      title: "Scripted assistant panel",
      detail: "A chat-style panel with preset prompts that returns a fixed demo reply. No AI service is connected.",
    },
  ],
  responsive: [
    "Below 1160 pixels the navigation becomes a toggle panel and multi-column sections stack. Below 720 pixels listing grids become one column, the filter drawer rises from the bottom of the screen, and a fixed bottom bar offers search, listings, the assistant and contact. The home page showed no horizontal overflow at 390 pixels wide.",
  ],
  accessibility: [
    "Every image on the pages checked has an alt attribute.",
    "Icon-only buttons are labelled, including save, close and the navigation toggle, which reports its expanded state.",
    "Search and form fields have visible labels, and FAQ buttons report whether their answer is open.",
  ],
  challenges: [
    {
      challenge: "A map view without a paid map service.",
      solution: "The listings page draws an abstract panel with price pins from the filtered results and labels it as having no live map.",
    },
    {
      challenge: "Real estate and mortgage content can read as professional advice.",
      solution: "The mortgage page, estimator and footer carry disclaimers and point real clients to licensed professionals.",
    },
  ],
  outcome: [
    "Live at https://realestate.mspixelpulse.com, with listing and inner pages opening at their own addresses.",
    "Counted in the source and on the live site: 12 sample listings, 12 community cards and five inquiry forms.",
    "No real properties, brokerage services or advice are offered. Inquiries are demo requests to MSPixelPulse.",
  ],
  verifiedOn: "2026-12-12",
};

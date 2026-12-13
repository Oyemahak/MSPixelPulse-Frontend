export default {
  slug: "aurel-frame",
  category: "demo",
  tagline:
    "An editorial website for a fictional wedding and event photography studio, with filterable galleries, sample collections in two currencies and a demo inquiry.",
  overview: [
    "AUREL FRAME is a photography studio website built by MSPixelPulse as a demonstration. The studio, its photographer and its client stories are fictional. The site shows how a wedding, event and portrait photographer could present work, explain services and pricing, and invite an inquiry.",
    "All 64 photographs are licensed stock images arranged as mood boards, and the five films are licensed stock footage. Prices are illustrative, testimonials are labelled as samples, and the inquiry form sends nothing.",
  ],
  problem: [
    "A photographer's website must let the images make the first impression and answer the practical questions a couple or an event planner brings: what kind of work this is, what it costs, how the process runs and how to ask about a date. Sites in this field often hide prices, load slowly under heavy galleries, or use an image viewer that is awkward on a phone.",
  ],
  audience: [
    {
      who: "Couples planning a wedding or engagement session",
      need: "Judge the visual style, compare collections and start an inquiry.",
    },
    {
      who: "Event and corporate planners",
      need: "Check coverage types and hourly rates for gatherings and launches.",
    },
    {
      who: "Photographers considering a new website",
      need: "See a working gallery, pricing and inquiry structure they could adapt.",
    },
  ],
  objectives: [
    "Put photography first without hiding services and pricing.",
    "Make frames, collections and films browsable through one search and filter system.",
    "Show sample prices in Canadian and US dollars without implying live exchange rates.",
    "Disclose stock imagery and the non-sending form wherever they appear.",
  ],
  design: [
    "The direction is editorial: Bodoni Moda headlines, DM Sans body text, warm ivory surfaces, an original camera mark and a compact glass header. The home page runs from a full-height hero through selected stories, a film study, services, starting collections and testimonials.",
    "Captions carry the disclosures. Story cards read \"Illustrative stock editorial\", films read \"Stock film study\", and the portrait of the fictional photographer is identified as a generated image.",
  ],
  development: [
    "The site uses the Next.js App Router with TypeScript and Tailwind CSS 4. Pages are generated statically at build time. Every price display reads from one pricing catalogue of 15 service rates and eight collections, each configured separately in both currencies.",
    "The server renders Canadian dollars by default, and a saved preference is applied in the browser. Search and filters write their state to the address bar, so a filtered view can be shared. There is no database or inquiry backend.",
  ],
  stack: [
    { name: "Next.js 16", role: "App Router, static generation and per-route metadata." },
    { name: "React 19", role: "Gallery, filters, currency switcher and inquiry form." },
    { name: "TypeScript", role: "Typed data for collections, pricing and validation." },
    { name: "Tailwind CSS 4", role: "Styling alongside shared design tokens." },
    { name: "Lucide React", role: "Icons for navigation and controls." },
  ],
  features: [
    {
      title: "Portfolio discovery",
      detail: "Collections, films and frames in one view with search, category filters and sorting.",
    },
    {
      title: "Fullscreen viewer",
      detail: "Images open in a native dialog with previous and next buttons, arrow-key navigation and touch swipes.",
    },
    {
      title: "Collections in CAD and USD",
      detail: "Eight collections and optional additions with a currency switch.",
    },
    {
      title: "Film studies",
      detail: "Silent stock clips that play only when the visitor starts them.",
    },
    {
      title: "Demo inquiry",
      detail: "A validated form that runs in the browser and stores nothing.",
    },
  ],
  responsive: [
    "Below 1400 pixels the header navigation and currency selector are replaced by a menu button that opens a dialog, so laptops and tablets get a compact header. Card grids drop to a single column on phones. At 390 pixels the home page had no horizontal overflow.",
  ],
  accessibility: [
    "Skip link, landmarks and a labelled main navigation that marks the current page.",
    "Alt text written for each photograph on the pages checked.",
    "Inquiry errors linked to their fields, reduced-motion rules and no autoplaying film. These are design considerations, not a statement of conformance.",
  ],
  challenges: [
    {
      challenge: "Showing a portfolio without real client work.",
      solution:
        "Stock photographs are grouped into themed mood boards and labelled on cards, story pages and a credits page.",
    },
    {
      challenge: "Two currencies without a conversion service.",
      solution:
        "Each rate is entered separately in CAD and USD and labelled as an example, and price sorting uses the selected currency.",
    },
  ],
  outcome: [
    "Live at https://photographer.mspixelpulse.com.",
    "22 pages in the sitemap, counted on December 12, 2026: eight main pages, six story pages, six journal articles, plus privacy and image credits.",
    "Not configured by design: booking, payment, email delivery and analytics.",
  ],
  verifiedOn: "2026-12-12",
};

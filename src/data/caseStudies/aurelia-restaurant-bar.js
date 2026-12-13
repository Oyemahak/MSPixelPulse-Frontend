export default {
  slug: "aurelia-restaurant-bar",
  category: "demo",
  tagline:
    "A restaurant and bar website for a fictional venue, covering menus, reservation requests, private events, catering, a journal and downloadable menu PDFs.",
  overview: [
    "Aurelia Restaurant & Bar is an agency demo by MSPixelPulse for a fictional dining room and late-night bar. It shows how a hospitality venue could present its atmosphere, food and drink, private events and visiting information in one site.",
    "Menu items, prices, hours, reviews, the address and contact details are illustrative. The reservation and inquiry forms do not create a table, booking or order. The site states that requests are received by MSPixelPulse and answered by email.",
  ],
  problem: [
    "Restaurant visitors usually arrive with a simple task: see the menu, check tonight's hours, find the address or book a table, most often from a phone. A venue with a bar and event space has more to explain, including drinks, private dining and catering. Common failures are menus posted only as a PDF, hours that are hard to find and photo-heavy pages that load slowly on mobile data.",
  ],
  audience: [
    { who: "Diners and bar guests", need: "Read the menu, check hours and request a table." },
    {
      who: "Event hosts and planners",
      need: "Understand private dining, banquet and catering options and send an inquiry.",
    },
    {
      who: "Restaurant owners",
      need: "Evaluate a structure for their own menu, hours and booking platform.",
    },
  ],
  objectives: [
    "Present food and drink as a browsable on-page menu, not only a download.",
    "Keep calling, directions and reserving reachable from every page on a phone.",
    "Give private events, catering and visiting hours their own pages.",
    "Mark placeholder content so it can be replaced before a real launch.",
  ],
  design: [
    "The design uses a near-black and espresso base with warm ivory panels, bronze accents, a serif display face and glass surfaces for the header, category tabs and quick actions. Photography of food, the bar and the room leads each section.",
    "Placeholders are stated in context: offers are tagged as demo promotions, banquet formats read \"capacity to be confirmed\", and the hours page notes that the schedule is a demo.",
  ],
  development: [
    "Aurelia is a single-page React application built with Vite. React Router defines twelve routes plus a not-found page. Content comes from data modules, so a venue's real menu and hours can replace the samples.",
    "Before bundling, the build runs a script that generates the three menu PDFs. All forms share one submission hook with a consent checkbox and a honeypot field.",
  ],
  stack: [
    { name: "React", role: "Pages, menu tabs, gallery and forms." },
    { name: "Vite", role: "Development server and production build." },
    { name: "React Router", role: "Client-side routing, including one route per journal article." },
    { name: "Lucide React", role: "Interface icons." },
    { name: "Vanilla CSS", role: "All layout, colour and responsive rules." },
  ],
  features: [
    {
      title: "Tabbed menu",
      detail: "Sixteen category tabs across food and drinks. The eight food categories hold 58 dishes, each with a photo, description and price.",
    },
    {
      title: "Reservation request",
      detail: "Party size, date, time and requests, with a statement that no booking is created.",
    },
    {
      title: "Events, catering and hours",
      detail: "Separate banquet, catering and visiting-hours pages.",
    },
    {
      title: "Gallery",
      detail: "Five category filters and a keyboard-operable lightbox.",
    },
    {
      title: "Journal and menu kit",
      detail: "48 demo articles, plus three illustrated menu PDFs to open or download.",
    },
  ],
  responsive: [
    "On phones the header reduces to the brand and a menu button that opens a single-column drawer. A fixed bar at the bottom of the screen offers Call, Directions and Reserve. Menu cards become one column with the image first. The home page and the menu showed no horizontal overflow at 390 pixels.",
  ],
  accessibility: [
    "Header, navigation, main and footer landmarks, with labelled primary and mobile navigation.",
    "Alt attributes on every image checked; menu photos are described by dish and category.",
    "Reduced-motion rules across the stylesheets and an alert role for form errors. These are considerations only; conformance is not claimed.",
  ],
  challenges: [
    {
      challenge: "Downloadable menus that stay in step with the site.",
      solution:
        "The PDFs are produced by a build script in the site's colours and type, so they are regenerated with every build.",
    },
    {
      challenge: "Forms on a venue that does not exist.",
      solution:
        "A note under each form states that no table or order is created and that the request goes to the agency.",
    },
  ],
  outcome: [
    "Live at https://bar.mspixelpulse.com.",
    "Eleven pages and 48 journal articles, counted on December 12, 2026. Every route is marked noindex, so the fictional venue stays out of search results.",
    "58 dishes across eight food categories counted on the live menu.",
    "Placeholder by design: menu, prices, hours, reviews, contact details and banquet capacities.",
  ],
  verifiedOn: "2026-12-12",
};

export default {
  slug: "savora-kitchen-table",
  category: "demo",
  tagline:
    "A fictional restaurant ordering platform: a 73-dish storefront connected to a separate kitchen and operations workspace, with no real payments.",
  overview: [
    "SAVORA Kitchen & Table is a demonstration restaurant platform built by MSPixelPulse for a fictional Toronto kitchen. It consists of two separately deployed applications: a customer storefront for browsing and ordering, and an operations workspace for the kitchen and management. Both use one ordering API and one PostgreSQL order store.",
    "No payments are taken and no food is prepared or delivered. Orders are synthetic, and prices, hours and dietary tags are illustrative. The public operations preview opens an isolated demo workspace; owner administration is access-protected.",
  ],
  problem: [
    "Guests ordering online want to find a dish quickly, adjust it, see the total and know when it will be ready. Staff need each order to appear in the kitchen without retyping and to match what the guest sees. When the website and the kitchen run on separate systems, prices drift, sold-out items stay on sale and order status is relayed by phone.",
  ],
  audience: [
    { who: "Restaurant guests", need: "Browse the menu, customise a dish, build a bag and follow an order." },
    {
      who: "Kitchen and front-of-house staff",
      need: "Move incoming tickets through preparation to pickup.",
    },
    {
      who: "Restaurant owners evaluating a platform",
      need: "Try menu management, reports and settings in a sandbox.",
    },
  ],
  objectives: [
    "Make a 73-dish menu easy to search, filter and customise on any screen.",
    "Price orders on the server so the bag, the checkout and the kitchen agree.",
    "Give the kitchen a live board that updates without a page reload.",
    "Let anyone try the operations side without access to owner data.",
  ],
  design: [
    "The storefront uses warm food photography, a chef-hat mark and a hero film with its own play control. On the menu page, an All chip and 14 category chips, search, sorting and a filter panel sit above the dish grid.",
    "The operations workspace is denser: a sidebar with Orders, Kitchen, Menu, Customers, Reports and Settings, and a kitchen board with a column for each ticket status.",
  ],
  development: [
    "Both applications are built with Next.js, React and TypeScript. Orders are stored in PostgreSQL and sign-in uses Better Auth. The tracking page refreshes every five seconds and opens only for the ordering session or with a private access token, never from the order number alone.",
    "Entering the public demo opens a private sandbox that already holds three sample orders, so visitors can work tickets without affecting anyone else.",
  ],
  stack: [
    { name: "Next.js", role: "Framework for both applications." },
    { name: "React", role: "Menu, customiser, bag, kitchen board and reports." },
    { name: "TypeScript", role: "Typed code across both applications." },
    { name: "PostgreSQL", role: "Order store behind the single ordering API." },
    { name: "Better Auth", role: "Owner and staff sign-in; the public demo grants no owner permissions." },
  ],
  features: [
    {
      title: "Searchable menu",
      detail: "Search, sorting and filters for dietary preference, maximum price, sample allergens and availability.",
    },
    {
      title: "Dish customiser",
      detail: "A dialog for portion, add-ons, spice preference, instructions and quantity.",
    },
    {
      title: "Bag, checkout and tracking",
      detail: "A demo checkout for sample pickup or delivery with no payment, followed by private order tracking.",
    },
    {
      title: "Kitchen board and pickup display",
      detail: "Tickets move between status columns. A separate customer board shows order numbers only.",
    },
    {
      title: "Menu, reports and settings",
      detail: "Availability switches, dish editing, order reports with CSV export, and settings for hours, fees and tax.",
    },
  ],
  responsive: [
    "At a 390 pixel viewport the storefront header reduces to icons and a menu button, and a fixed bottom dock adds Menu, Search, Saved and Bag shortcuts. The operations workspace hides its sidebar behind a navigation button. Neither home view showed horizontal overflow at that width.",
  ],
  accessibility: [
    "Both applications have a skip link, and the storefront uses header, navigation, main and footer landmarks.",
    "Storefront images checked have alt attributes; the customiser is a labelled dialog that closes with Escape.",
    "Both stylesheets include reduced-motion rules and visible focus styles. These are considerations; no conformance level is claimed.",
  ],
  challenges: [
    {
      challenge: "Keeping two applications consistent.",
      solution:
        "Both work from one ordering API and one order store, so a status change in the kitchen is the status the guest reads on the tracking page.",
    },
    {
      challenge: "Letting the public try staff tools safely.",
      solution:
        "The preview runs in an isolated workspace with synthetic orders and fictional customer details, separate from owner administration.",
    },
  ],
  outcome: [
    "Storefront live at https://restaurant.mspixelpulse.com and operations preview at https://orders.restaurant.mspixelpulse.com.",
    "73 dishes in 14 categories counted on the live menu on December 12, 2026, matching the 73 on the operations menu screen.",
    "Not configured: payment processing, real fulfilment and physical printer or point-of-sale hardware.",
  ],
  verifiedOn: "2026-12-12",
};

export default {
  slug: "yemi-hair-affordables",
  category: "demo",
  tagline:
    "An e-commerce demo for a fictional wig and human-hair retailer serving Canada and Nigeria, with two currencies and an order-request checkout.",
  overview: [
    "Yemi Hair Affordables is an e-commerce demo built by MSPixelPulse for a fictional hair retailer with customers in Nigeria and Canada. It shows a full shopping journey, from browsing a catalogue to preparing an order.",
    "It is a demonstration, not a working shop. Products and prices are illustrative, the checkout prepares an order summary in the visitor's browser, no card details are collected, and no real orders or payments are processed.",
  ],
  problem: [
    "Hair shoppers want to compare texture, length and lace type, see a price in their own currency and ask a question before committing. Small hair retailers often sell through social media, where options and prices are scattered across posts and chats.",
    "A retailer serving two countries also needs prices that make sense in each market and an ordering step that works before online payment is set up.",
  ],
  audience: [
    { who: "Shoppers in Nigeria and Canada", need: "Browse styles, compare options and see prices in naira or Canadian dollars." },
    { who: "Shoppers wanting something specific", need: "Describe a custom style in a short form." },
    { who: "Small retail owners", need: "See how a catalogue can take order requests without a payment gateway." },
  ],
  objectives: [
    "Present 18 products with clear options and two-currency prices.",
    "Make the catalogue searchable, sortable and filterable.",
    "Keep the cart and wishlist between visits without an account.",
    "Replace payment with an honest order-request step.",
  ],
  design: [
    "The site uses an editorial retail layout: a large hero, short looping inspiration videos, category tiles and product cards with a quick-view panel. A currency switcher sits in the header beside the cart icon, and the cart opens as a side drawer.",
    "Product pages put the decisions in order: length, lace type, density and cap size, then quantity and two actions, add to cart or order this style. A line beside the buttons states that no card details are collected.",
  ],
  development: [
    "The shop is a React single-page application bundled with Vite and routed with React Router. Each product stores a separate price for each currency, so switching currency involves no conversion calculation.",
    "A shared store context holds the currency, cart, wishlist and recently viewed items and saves them to the browser's local storage. Checkout validates a short contact form and builds a text summary with an order reference that the visitor can copy. Nothing is sent to a server.",
  ],
  stack: [
    { name: "React 18", role: "Pages, product options, cart drawer and forms." },
    { name: "Vite 6", role: "Local development and the production bundle." },
    { name: "React Router 7", role: "Routing for shop, product, collection and article pages." },
    { name: "Plain CSS", role: "Design tokens, layout and responsive rules." },
    { name: "Browser local storage", role: "Keeps currency, cart and wishlist on the visitor's device." },
  ],
  features: [
    { title: "Two-currency catalogue", detail: "Prices display in Nigerian naira by default, with a switch to Canadian dollars." },
    { title: "Shop filters", detail: "Search, six sort orders and category, texture and length filters." },
    { title: "Product options", detail: "Length, lace type, density and cap size." },
    { title: "Cart and wishlist", detail: "Saved in the browser between visits, without sign-in." },
    { title: "Custom order form", detail: "A short request form for styles that are not in the catalogue." },
  ],
  responsive: [
    "Below 1,180 pixels the desktop navigation is replaced by a menu button and four-column product grids drop to three. At 900 pixels the hero stacks into one column. Below 820 pixels the currency switcher moves to its own row under the header. The home page did not scroll sideways at 390 pixels wide.",
  ],
  accessibility: [
    "A skip link, landmark regions and image alt text were present on every page checked.",
    "The menu, cart drawer and quick-view panel are dialogs that trap keyboard focus while open.",
    "Looping videos pause when reduced motion is requested.",
    "Form fields have labels and flag invalid entries.",
  ],
  challenges: [
    { challenge: "Converted prices rarely look right in a second market.", solution: "Each product carries its own naira and dollar price instead of a calculated rate." },
    { challenge: "A cart needs to persist, but a demo should not hold customer accounts.", solution: "Cart, wishlist and currency are stored only in the visitor's browser." },
    { challenge: "A checkout without payment can mislead.", solution: "A required checkbox confirms that the request does not complete payment." },
  ],
  outcome: [
    "Live at https://salon.mspixelpulse.com as a public agency demo.",
    "The catalogue data holds 18 products in eight collections, with five articles.",
    "No orders are placed and no payments are taken through the site.",
  ],
  verifiedOn: "2026-12-12",
};

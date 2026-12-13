export default {
  slug: "ms-pixelpulse-wellness-studio",
  category: "demo",
  tagline:
    "A demo spa and wellness website for a fictional Toronto studio, with a searchable catalogue of 36 treatments and a seven-step booking request.",
  overview: [
    "MS PixelPulse Wellness Studio is a demo website built by MSPixelPulse for a fictional Toronto spa. It shows how a studio with a long treatment menu can help visitors find a service, compare prices and prepare an appointment request.",
    "There is no operating spa behind it. Services and prices are illustrative, photographs and videos are licensed stock, and reviews are labelled samples. The studio's own email delivery and private feedback storage are not configured, and no real appointments or payments happen.",
  ],
  problem: [
    "Someone choosing a spa treatment wants to know what is offered, how long it takes, what it costs and how to ask for a time. Spa menus are often long lists that are hard to compare on a phone, booking forms ask for everything on one screen, and atmospheric video makes pages heavy.",
  ],
  audience: [
    { who: "Spa and wellness guests", need: "Find a treatment by category, duration or price and request a preferred day and time." },
    { who: "Couples and gift buyers", need: "Filter for shared experiences and compare packages." },
    { who: "Spa and salon owners", need: "See how a large service menu and booking request fit on one website." },
  ],
  objectives: [
    "Make 36 treatments easy to search, filter and compare.",
    "Break the booking request into small steps with a review before submitting.",
    "Use ambient video without forcing motion on visitors.",
    "Label illustrative prices, reviews and bookings.",
  ],
  design: [
    "The layout is white and blush with pink and purple accents, serif display headings and rounded media. A floating pill-shaped header carries the main links and a request button, above a strip that identifies the site as a fictional studio.",
    "The home page moves from a video hero to six collection tiles and three featured treatments. Each treatment page lists the duration, a demo price, what the ritual includes and related treatments.",
  ],
  development: [
    "The site is a React single-page application built with Vite and React Router. Treatments, categories and gallery items live in one data module, and a single template renders all 36 treatment pages.",
    "Booking and feedback forms post to serverless functions that validate input on the server. A status endpoint tells the forms whether submission is available. Submitted requests reach MSPixelPulse as labelled demo requests, not a spa.",
  ],
  stack: [
    { name: "React 19", role: "Pages, catalogue filters, booking flow and forms." },
    { name: "Vite 8", role: "Bundles the site for production." },
    { name: "React Router 7", role: "Routing for main pages and treatment pages." },
    { name: "Plain CSS", role: "Layout, the glass header and responsive rules." },
    { name: "Vercel Functions", role: "Server-side validation and status checks for the forms." },
  ],
  features: [
    { title: "Treatment catalogue", detail: "36 treatments in six collections: Massage, Facials, Body, Wellness, Packages and Beauty." },
    { title: "Search and filters", detail: "Keyword search with category, duration, price and for-two filters." },
    { title: "Seven-step booking request", detail: "Service, date, time, details, review, submit and complete, with editing before submission." },
    { title: "Ambient video", detail: "50 distinct silent clips, each with a poster image, that play only while visible." },
    { title: "Sample reviews", detail: "Review cards are marked as demo examples and can be filtered by rating." },
  ],
  responsive: [
    "Below 1,280 pixels the header links move into a panel opened by a menu button. At 760 pixels page gutters and section spacing tighten, and further rules cover screens narrower than 360 pixels. At 390 pixels wide the home page fit the screen without sideways scrolling.",
  ],
  accessibility: [
    "Every page checked had a skip link, landmark regions and image alt text.",
    "Category and service pickers work with the arrow, Home, End and Escape keys.",
    "Ambient video stops for reduced-motion or data-saving settings, and the footer offers a pause control.",
    "Booking steps mark the current step, and errors are announced.",
  ],
  challenges: [
    { challenge: "Fifty video clips could overwhelm a phone connection.", solution: "Each clip shows a poster first, preloads no video data and plays only while it is on screen." },
    { challenge: "A demo form must not suggest that a spa has reserved a time.", solution: "The booking flow states at every step that no reservation or payment is made." },
    { challenge: "Sample reviews could be mistaken for real ones.", solution: "Each card carries a not-a-real-review label." },
  ],
  outcome: [
    "Live at https://wellness.mspixelpulse.com as a public demo.",
    "Counted in the repository: 36 treatments across six collections, 50 distinct video clips and a seven-step booking request.",
    "Email delivery and private feedback storage remain not configured, and no real appointments are made.",
  ],
  verifiedOn: "2026-12-12",
};

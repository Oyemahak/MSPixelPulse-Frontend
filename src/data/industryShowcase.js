// Homepage industry showcase ("Imagine what we could build for your
// business"). Each industry links to one published project and names only
// features that project really has. Evidence, checked on 13 Dec 2026 against
// the demo QA records (SEO-Growth-2026-12/qa/demos/*.md, audited 12 Dec) and a
// read-only visit to each live site (every non-GET request blocked):
//
// - restaurant.mspixelpulse.com: dish search ("Find your next favourite…"),
//   /menu with categories, bag, checkout and /track; the operations dashboard
//   at orders.restaurant.mspixelpulse.com offers "Explore the live demo".
// - aimzestudio.com: Services & Pricing page grouped by service, Workshops /
//   Certificate Courses pages, "Book Now via WhatsApp" and call links.
// - nexuseps.com: course search, grade and department browsing, course pages
//   with outlines, /admissions, /enroll and /inquiry.
// - wedding.mspixelpulse.com: site search with popular suggestions, filterable
//   portfolio, multi-step inquiry form with progress.
// - realestate.mspixelpulse.com: search-first hero, /listings with filters,
//   listing detail pages, /mortgage calculator.
// - homeservices.mspixelpulse.com: /services search and category lists,
//   /quote request form, call / WhatsApp / quote bar on phones.
// - uhhomehealth.com: seven service pages, /request-care form, /careers; the
//   owner portal (repo MSPixelPulseAgency/unity-hope-home-care) manages
//   services, copy, reviews and inquiries.
// - immigration.mspixelpulse.com: site search, /pathway-explorer that suggests
//   services, /consultation preview form.
// - dental, photographer, flower, petgrooming, wellness, autism: see `more`.
//
// `bar` is the top colour of the project's phone capture, used for the phone
// frame's status strip so the camera never sits over the page.
// `industry` is the value passed to /free-website-demo?industry=…; values that
// match an option in freeDemoIndustries preselect it, others fill "Other" and
// a note.
//
// Labels and classifications always come from the project record (projects.js),
// never from here, so a demo or concept can never be presented as client work.

export const industryShowcase = [
  {
    key: "restaurants",
    name: "Restaurants and cafés",
    slug: "savora-kitchen-table",
    bar: "#201814",
    industry: "Restaurant or café",
    benefits: [
      "A searchable menu guests can browse and customize",
      "Online ordering with a bag, checkout and order tracking",
      "A connected kitchen dashboard for incoming orders",
    ],
    admin: {
      href: "https://orders.restaurant.mspixelpulse.com",
      external: true,
      label: "the SAVORA kitchen dashboard demo",
    },
  },
  {
    key: "salons",
    name: "Salons and wellness",
    slug: "aimze-salon",
    bar: "#f2f0fe",
    industry: "Salon, spa or wellness",
    benefits: [
      "Services and prices grouped so clients can compare",
      "Booking by phone or WhatsApp from every page",
      "Workshop and course pages for training offers",
    ],
  },
  {
    key: "schools",
    name: "Schools and education",
    slug: "nexus-education-private-school",
    bar: "#fbf6f8",
    industry: "School or education",
    benefits: [
      "Course search across a large catalogue",
      "A page for every course, with its outline",
      "Clear admissions, enrolment and inquiry paths",
    ],
  },
  {
    key: "weddings",
    name: "Weddings and events",
    slug: "wedding-and-events",
    bar: "#6d5e5a",
    industry: "Wedding or events",
    benefits: [
      "Site search with popular planning topics",
      "A portfolio couples can filter by style",
      "A step-by-step inquiry form with progress",
    ],
  },
  {
    key: "real-estate",
    name: "Real estate",
    slug: "ms-pixelpulse-realty-group",
    bar: "#ffffff",
    industry: "Real estate",
    benefits: [
      "Search-first listings with filters",
      "Listing pages with photo galleries",
      "A mortgage calculator and buyer guides",
    ],
  },
  {
    key: "home-services",
    name: "Home services",
    slug: "northstar-home-services",
    bar: "#101f33",
    industry: "Construction or home services",
    benefits: [
      "Instant service search by job or category",
      "A quote request form for every service",
      "Call, WhatsApp and quote buttons on phones",
    ],
  },
  {
    key: "home-care",
    name: "Home care and clinics",
    slug: "unity-and-hope-home-care",
    bar: "#ffffff",
    industry: "Home care",
    benefits: [
      "Clear service pages families can understand",
      "Care requests and job applications online",
      "Content the owner updates in a dashboard",
    ],
    admin: { href: "#home-control", external: false, label: "the Unity & Hope owner dashboard" },
  },
  {
    key: "professional-services",
    name: "Professional services",
    slug: "aurel-immigration-legal",
    bar: "#6a7585",
    industry: "Professional services",
    benefits: [
      "A pathway explorer that suggests the right service",
      "Site search across services and guides",
      "A consultation request preview",
    ],
  },
];

// Other industries the published demos support: one line each.
export const industryShowcaseMore = [
  {
    key: "dental",
    name: "Dental clinics",
    slug: "lumina-dental-studio",
    industry: "Health or dental clinic",
    benefit: "Appointment request flow and a new-patient guide",
  },
  {
    key: "photography",
    name: "Photographers",
    slug: "aurel-frame",
    industry: "Photography",
    benefit: "Portfolio stories and a CAD/USD investment page",
  },
  {
    key: "florists",
    name: "Florists and gift shops",
    slug: "bloom-by-maryam-flower-boutique",
    industry: "Retail or e-commerce",
    benefit: "A shop with product pages and an order request",
  },
  {
    key: "pet-services",
    name: "Pet services",
    slug: "stephy-pet-grooming-studio",
    industry: "Pet services",
    benefit: "Grooming packages and an appointment request",
  },
  {
    key: "spas",
    name: "Spas and wellness studios",
    slug: "ms-pixelpulse-wellness-studio",
    industry: "Salon, spa or wellness",
    benefit: "A treatment finder and a step-by-step booking request",
  },
  {
    key: "child-development",
    name: "Therapy and child development",
    slug: "brightpath-autism-child-development",
    industry: "Health or dental clinic",
    benefit: "Funding guides and a family intake form",
  },
];

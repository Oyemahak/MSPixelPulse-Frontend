export default {
  slug: "serenity-home-care",
  category: "demo",
  tagline:
    "A calm, senior-friendly demo website for a fictional non-medical home-care provider, with service pages, family resources and a care request form.",
  overview: [
    "Serenity Home Care is a demo website built by MSPixelPulse for a fictional home-care provider. It shows how a non-medical care business can explain its services to older adults and their families and collect a first request.",
    "No care provider operates behind the site. The phone number, email address and Dayton-area service region are placeholders, testimonial cards are marked as sample content, and the footer labels the site a portfolio demonstration.",
  ],
  problem: [
    "Families usually look for home care under pressure, often on behalf of a parent. They need to understand in plain words what help is available, which areas are served and how to start a conversation. Older visitors may have reduced vision or limited dexterity.",
    "Home-care websites often rely on small text and long intake forms, and some blur the line between everyday support and medical care.",
  ],
  audience: [
    { who: "Adult children and family caregivers", need: "Compare types of support and request a care conversation." },
    { who: "Older adults", need: "Read comfortably, find the phone number quickly and tap large buttons." },
    { who: "Home-care business owners", need: "See how services and enquiry forms can be presented responsibly." },
  ],
  objectives: [
    "Describe each service in plain, non-medical language on its own page.",
    "Keep calling and requesting care within reach on every screen.",
    "Ask only for the details needed for a first conversation.",
    "Mark sample content clearly.",
  ],
  design: [
    "The visual language is warm and quiet: plum, lavender, cream and sage colours, serif headings and photographs of everyday moments at home. A sticky header carries a Request Care button, with the service region and phone number in a bar above it.",
    "The home page follows the questions a family tends to ask: what support exists, the four steps to get started, which communities are covered and common questions.",
  ],
  development: [
    "MSPixelPulse built the site as a single-page React application using Vite and React Router. Ten services and six resource articles are stored as data and rendered through shared templates. Contact details sit in one configuration file.",
    "The care, contact and career forms post to a serverless endpoint that validates the fields again and applies a honeypot and a rate limit. If a request is not accepted, the form shows an error and points to the phone and email links.",
  ],
  stack: [
    { name: "React", role: "Pages, the care finder, accordions and forms." },
    { name: "Vite", role: "Build tooling and local development." },
    { name: "React Router", role: "Routing for main, service and resource pages." },
    { name: "Lucide React", role: "Service and interface icons." },
    { name: "Vercel", role: "Hosting and the serverless form endpoint." },
  ],
  features: [
    { title: "Service pages", detail: "Each page lists what support can include, who it may help and related services." },
    { title: "Care need finder", detail: "Eight starting points, such as companionship or respite, lead to suggested services. It is labelled as not a clinical assessment." },
    { title: "Request Care form", detail: "Asks who needs care, the support wanted, schedule and timeframe." },
    { title: "Resources", detail: "Six articles for families, such as questions to ask when choosing home care." },
    { title: "Service areas", detail: "Eight placeholder communities, with a note that boundaries must be confirmed by the business." },
  ],
  responsive: [
    "Below 1,180 pixels the desktop navigation gives way to a menu button and a slide-in panel. At 900 pixels two-column sections stack. At 640 pixels and below, a fixed bar at the bottom of the screen offers Call Now and Request Care. Checked at 390 pixels wide, the home page did not scroll sideways.",
  ],
  accessibility: [
    "A skip-to-main-content link, landmark regions and alt text on all images checked.",
    "Main buttons have a minimum height of 54 pixels and navigation links 44 pixels.",
    "A visible focus outline, and reduced animation on request.",
    "The mobile menu closes with Escape, and care finder results are announced to assistive technology.",
  ],
  challenges: [
    { challenge: "Home-care wording can drift into medical promises.", solution: "Service pages state that the information is general and not medical advice." },
    { challenge: "A care request form could attract sensitive details.", solution: "The form asks visitors not to include medical information and says it is not for emergencies." },
    { challenge: "A demo has no real testimonials.", solution: "The layout is shown with cards labelled as sample content, not verified reviews." },
  ],
  outcome: [
    "Live at https://homecare.mspixelpulse.com as a public agency demo.",
    "The repository holds ten service pages and six resource articles.",
    "No care is arranged through the site, and no licences, ratings or credentials are claimed.",
  ],
  verifiedOn: "2026-12-12",
};

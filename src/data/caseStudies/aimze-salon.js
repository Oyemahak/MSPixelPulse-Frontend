export default {
  slug: "aimze-salon",
  category: "freelance",
  tagline:
    "A founder freelance project: a WordPress website for a Brampton salon and spa, built around a full price list, current offers, certificate courses and WhatsApp booking.",
  overview: [
    "Aimze Studio is a salon and spa in Brampton, Ontario, offering hair, aesthetics, laser, massage and wellness services along with beauty certificate courses. Its live website introduces the newly renovated studio, lists services with prices and gives visitors several ways to book.",
    "Mahak Patel, the founder of MSPixelPulse, built the site as his own freelance work: the repository starts in July 2025, before MSPixelPulse launched, and the live footer credits the design and development to him personally. It was not contracted through MSPixelPulse.",
    "The site runs on WordPress. Custom page sections such as the pricing list, offers grid and course tables are kept in a separate code repository with development and production versions.",
  ],
  problem: [
    "A multi-service studio has a lot to show, from nails and facials to laser, colour, massage and training courses. On one long page that list becomes hard to scan, especially on a phone.",
    "A new studio also has to earn trust quickly. Visitors want to see the space, examples of work and what other clients have said, and they want to book without filling in a long form.",
  ],
  audience: [
    { who: "Local beauty and spa clients", need: "Find a service, check the price and book an appointment." },
    { who: "Visitors comparing studios", need: "See the work, the studio and published client stories before deciding." },
    { who: "Aspiring beauty professionals", need: "Review certificate course options and ask about enrolment." },
  ],
  objectives: [
    "Group a long price list so each category can be found quickly.",
    "Keep calling and WhatsApp booking within reach on every page.",
    "Give offers, courses and wellness services their own pages.",
  ],
  design: [
    "The home page opens with a headline about the newly renovated space and a Book Now via WhatsApp button. Eight service cards follow, then an about section, a See Our Work gallery, a set of client stories published on the site, a map and a closing call-to-book band follow.",
    "The palette uses a deep purple with soft lilac backgrounds and white cards. The header keeps navigation short: Home, Services & Pricing, Special Offers, Certificate Courses and About Us, with a phone button.",
  ],
  development: [
    "The site uses WordPress with the Astra theme and Elementor. Larger sections are hand-written HTML, CSS and JavaScript placed into pages, while a PHP snippet styles the blog archive banner. The repository keeps separate development and production files for the pricing, offers, workshops, yoga, Reiki and blog sections.",
    "On the Services & Pricing page, each category is an accordion section with its own anchor. The home page cards link straight to those anchors, and a short script opens the matching section and scrolls to it when the page loads with an anchor or the anchor changes.",
  ],
  stack: [
    { name: "WordPress", role: "Pages, blog posts and content management." },
    { name: "Astra", role: "Theme, header, footer and blog layout." },
    { name: "Elementor", role: "Page building for home and inner pages." },
    { name: "HTML, CSS and JavaScript", role: "Custom pricing accordion, offer cards and course tables." },
    { name: "PHP", role: "A WordPress snippet that styles the blog archive." },
  ],
  features: [
    {
      title: "Services & Pricing accordion",
      detail: "Five categories with priced items, from manicures and facials to massage lengths and chiropractic assessments.",
    },
    {
      title: "Special Offers page",
      detail: "Grand opening prices grouped into facials and skin, haircuts and styling, waxing and laser, and nails.",
    },
    {
      title: "Certificate Courses page",
      detail: "Aesthetics, hairdressing and business basics programs with descriptions and frequently asked questions.",
    },
    {
      title: "WhatsApp and phone booking",
      detail: "A WhatsApp booking button in the hero and call actions in the header and closing band.",
    },
    {
      title: "Blog and wellness pages",
      detail: "Five blog articles plus dedicated pages for Reiki, yoga and meditation, NuFree hair removal and partners.",
    },
  ],
  responsive: [
    "Below 768 pixels the certificate course tables are replaced by stacked cards, and the course grid moves from three columns to two at 980 pixels and one at 640. Offer cards run three across on desktop, two from 600 pixels and one on small phones. At 390 pixels wide, the home, pricing and courses pages did not scroll sideways.",
  ],
  accessibility: [
    "A skip-to-content link and header, navigation, main and footer landmarks on the main pages checked.",
    "Every image checked on the home, pricing, offers and courses pages has an alt attribute.",
    "Prices are real text, not images, so they can be read aloud and zoomed.",
    "The course section respects reduced-motion settings. These are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "More than 70 priced items would overwhelm a single scrolling page.",
      solution: "Items sit in collapsible categories, and links from elsewhere open the right category automatically.",
    },
    {
      challenge: "Wide course tables do not fit a phone screen.",
      solution: "Each course group has a desktop table and a separate card layout shown only on small screens.",
    },
    {
      challenge: "Custom code pasted into WordPress is easy to lose or overwrite.",
      solution: "Each section is kept in the repository as a development file and a production file, so changes can be compared before going live.",
    },
  ],
  outcome: [
    "Live at https://www.aimzestudio.com.",
    "On December 12, 2026 the page sitemap listed 12 pages and the post sitemap listed five blog articles plus the blog index.",
    "Appointments are requested by phone or WhatsApp rather than through an online booking system.",
  ],
  verifiedOn: "2026-12-12",
};

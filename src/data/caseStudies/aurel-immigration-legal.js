export default {
  slug: "aurel-immigration-legal",
  category: "demo",
  tagline:
    "A fictional Canadian immigration consultancy website concept with ten service guides, a student hub, instant search and a consultation preview.",
  overview: [
    "Northstead Immigration is a website concept for a fictional Canadian immigration consultancy, built by MSPixelPulse to show how a professional-services practice could present complex information. The business does not exist. The site offers no licensed immigration or legal advice and claims no licences, clients or approval rates.",
    "The live site has 27 pages, including ten service guides, an international student hub, a resource library, a pathway explorer and a consultation preview.",
  ],
  problem: [
    "People researching immigration arrive anxious and short on time. They want to know which pathway applies to them, what documents to gather, what the official rules say and whether the firm can be trusted. Many consultancy sites answer with long undifferentiated pages, undated summaries and promises about outcomes that no honest practice can make.",
  ],
  audience: [
    {
      who: "International students and recent graduates",
      need: "Understand study permits and post-graduation work planning.",
    },
    {
      who: "Workers, families and visitors",
      need: "Find the guide that matches their goal and the official pages to read next.",
    },
    {
      who: "Immigration consultants and law firms",
      need: "See how services, resources and a consultation request could be organised.",
    },
  ],
  objectives: [
    "Let a visitor reach the right service guide by goal, by menu or by search.",
    "Pair every summary with official government links and a review date.",
    "Follow the student journey before arrival, during studies and after graduation.",
    "Demonstrate a consultation request without booking, storing or sending anything.",
  ],
  design: [
    "The identity uses navy, ivory and gold with a compass-star and homestead-arch mark, serif headings and locally hosted photography. The home page opens on a muted Toronto skyline film with a pause control, a search field and four popular pathways. Service guides share one structure: numbered sections, a document checklist, official resources and questions.",
  ],
  development: [
    "The site is a React and TypeScript application built with Vite and React Router, with data-driven components for services, resources and search. Each route is prerendered to static HTML with its own title, description and canonical URL, so the text is readable before any script runs. Unknown addresses return a real 404 response.",
    "Search, filters, the explorer and the consultation preview run in the browser. Only the contact and feedback forms send anything, and they reach MSPixelPulse.",
  ],
  stack: [
    { name: "React", role: "Pages and interactive tools such as search and filters." },
    { name: "TypeScript", role: "Type checking for components and content data." },
    { name: "Vite", role: "Local development and the production build." },
    { name: "React Router", role: "Clean URLs for all 27 pages." },
    { name: "Lucide", role: "Icons for navigation, cards and controls." },
  ],
  features: [
    {
      title: "Ten service guides",
      detail: "From study permits to family sponsorship and citizenship, each with documents and official links.",
    },
    {
      title: "Instant search",
      detail: "Ranked results appear as the visitor types, with arrow-key selection and tolerance for a misspelled query.",
    },
    {
      title: "Pathway explorer",
      detail: "Eight goal statements lead to a topic, documents to think about and an official link. It does not assess eligibility.",
    },
    {
      title: "Resource library",
      detail: "48 resources with ten category filters, and official videos that connect to YouTube only on play.",
    },
    {
      title: "Consultation preview",
      detail: "A request form that confirms in the browser. Nothing is sent, stored or booked.",
    },
  ],
  responsive: [
    "On a phone the header reduces to the logo, search, the consultation button and a menu button that locks page scrolling while open and closes with Escape. The three-column grid of service cards becomes one column. The home page showed no horizontal overflow at a 390 pixel viewport.",
  ],
  accessibility: [
    "A skip link, page landmarks and a page language set to Canadian English.",
    "Search is a combobox with arrow-key selection; header menus expose their expanded state.",
    "Alt attributes on every image checked, and a labelled pause button on the hero film.",
    "Reduced-motion rules and a live region for filter counts. These are considerations, not a claim of conformance.",
  ],
  challenges: [
    {
      challenge: "Presenting regulated subject matter without giving advice.",
      solution:
        "Each guide is framed as general education, links to the governing official page and shows its review date.",
    },
    {
      challenge: "Showing social proof for a business that has no clients.",
      solution:
        "Six testimonials are labelled as samples written by the agency, with no ratings or review counts.",
    },
  ],
  outcome: [
    "Live at https://immigration.mspixelpulse.com.",
    "27 pages in the sitemap, counted on December 12, 2026: 14 main and policy pages, ten service guides and three reading guides.",
    "Not configured by design: a booking calendar, client portal or practice contact details. Contact reaches MSPixelPulse.",
  ],
  verifiedOn: "2026-12-12",
};

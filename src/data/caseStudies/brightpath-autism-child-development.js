export default {
  slug: "brightpath-autism-child-development",
  category: "concept",
  tagline:
    "A concept website for a fictional autism support and child development centre, organised around source-backed Ontario and Canadian resource information for families.",
  overview: [
    "BrightPath Autism & Child Development Center is a concept project built by MSPixelPulse. The centre is fictional. The site explores how such an organisation could present programs, public funding pathways and a first-contact form in calm, plain language.",
    "The content is informational and does not replace professional advice. The site links to official Ontario and Government of Canada pages and to Autism Ontario. Its forms are presentation forms: no appointment or booking is created, and visitors are asked not to enter personal health information.",
  ],
  problem: [
    "Families looking for child development support are often trying to understand several public programs at once. They need clear page names, short explanations, and links to the official source for anything involving eligibility, funding or registration.",
    "Websites in this field can overwhelm with dense text, use language that treats a child as a problem to fix, or promise outcomes. Forms need care too: a family should know what happens to a message.",
  ],
  audience: [
    { who: "Parents and caregivers", need: "Understand the main Ontario pathways and find the official page for each." },
    { who: "Families preparing for a first conversation", need: "See what to organise beforehand." },
    { who: "Organisations serving children and families", need: "See a respectful, resource-led website structure." },
  ],
  objectives: [
    "Point to official sources for every program and funding topic.",
    "Use calm, respectful, non-clinical language throughout.",
    "Keep each page short and easy to scan on a phone.",
    "State plainly what the site and its forms do not do.",
  ],
  design: [
    "The visual language is soft and uncluttered: rounded cards, a warm off-white background with mint and coral accents, and photographs of play and learning. Content is broken into small cards and numbered steps.",
    "A Resource Safety note in the footer of every page repeats that the brand is fictional and that the site gives no medical, clinical, legal or therapeutic advice.",
  ],
  development: [
    "The site is a React single-page application built with Vite and React Router, with ten routes. Programs, services, resource links and questions live in one data file, so wording can be reviewed in one place.",
    "The intake and contact forms require consent and include a hidden spam-trap field. A submitted message is treated as a labelled demo inquiry to MSPixelPulse, not to any care provider. The site is public but sends a noindex instruction to search engines.",
  ],
  stack: [
    { name: "React 19", role: "Pages, cards, forms and the guide panel." },
    { name: "Vite 8", role: "Builds the static site that is deployed." },
    { name: "React Router 7", role: "Routing between the ten pages." },
    { name: "Framer Motion", role: "Gentle fade-in of sections on scroll." },
  ],
  features: [
    { title: "Official resource links", detail: "Seven cards link to public pages, including the Ontario Autism Program, AccessOAP and Autism Ontario." },
    { title: "Pathway cards", detail: "Short cards outline registration, early years, school entry and urgent response topics." },
    { title: "Family intake page", detail: "Shows five predictable steps and an intake form with a privacy note beside it." },
    { title: "Family Support Guide", detail: "A static helper panel that groups pathways, intake questions and funding links." },
    { title: "Disclaimers in context", detail: "Funding sections state that links do not imply eligibility, approval or funding." },
  ],
  responsive: [
    "Below 1,080 pixels the navigation collapses behind a menu button and two-column sections stack. At 720 pixels and below, card grids become a single column and a fixed bar at the bottom offers Programs, Intake, Funding and Contact. The home page fit a 390-pixel viewport without horizontal scrolling.",
  ],
  accessibility: [
    "Page landmarks, and alt text on every image found on the pages checked.",
    "Form fields are wrapped in visible text labels.",
    "A visible focus outline, and CSS animations and transitions that switch off when the device requests reduced motion.",
    "The menu button and question accordions expose their open or closed state.",
  ],
  challenges: [
    { challenge: "Program rules change, and a concept site cannot keep them current.", solution: "Pages summarise briefly and send readers to the official source for details." },
    { challenge: "A realistic intake form could invite sensitive information.", solution: "A privacy note sits beside the form, and the consent line says no appointment is created." },
    { challenge: "The topic calls for careful wording.", solution: "Copy avoids diagnosis, cure and outcome claims." },
  ],
  outcome: [
    "Live at https://autism.mspixelpulse.com as a public concept project that is kept out of search results.",
    "Ten pages, with seven official resource links on the home page.",
    "The centre is fictional: no assessments, services, appointments or funding decisions are offered.",
  ],
  verifiedOn: "2026-12-12",
};

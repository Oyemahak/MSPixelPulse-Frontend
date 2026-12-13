export default {
  slug: "lumina-dental-studio",
  category: "demo",
  tagline:
    "A 24-page website concept for a fictional Brampton dental studio, with 13 service pages and a browser-only appointment demonstration.",
  overview: [
    "LUMINA Dental Studio is a dental clinic website concept by MSPixelPulse. The practice is fictional, set in Brampton, Ontario, and exists to demonstrate how a family and cosmetic dental office could introduce itself, explain its services and take an appointment request.",
    "No dental services, advice or real appointments are offered. Photographs are licensed stock images, not premises or patient results. Team profiles are fictional illustrations, and the appointment form runs entirely in the browser.",
  ],
  problem: [
    "People usually look for a dentist when something prompts them: a move, a child's first visit, a toothache or interest in a cosmetic option. They want to know whether the clinic offers the treatment, what a first visit involves, whether insurance is handled and how to book. Clinic websites often answer with one long services list, clinical language and a booking form that asks for too much too early.",
  ],
  audience: [
    { who: "New patients and families", need: "Find out what a first visit involves and request an appointment." },
    {
      who: "People considering a specific treatment",
      need: "Read a plain description of the service and what to ask.",
    },
    {
      who: "Dental practice owners",
      need: "Assess a page structure, tone and booking flow for their own clinic website.",
    },
  ],
  objectives: [
    "Give each of 13 services its own page with a consistent, non-clinical structure.",
    "Explain the first visit and common questions before asking for a booking.",
    "Demonstrate an appointment form with clear validation and no data collection.",
    "Keep the demonstration status and stock-image notices visible throughout.",
  ],
  design: [
    "The look is editorial and unhurried: Cormorant Garamond headings with DM Sans text and generous spacing. A slim bar above the header states that the studio is fictional. Service pages follow one template: an introduction, who may benefit, three numbered expectations, a question worth asking and related care.",
  ],
  development: [
    "The site is a Next.js 16 App Router project in TypeScript, exported as static HTML, so it needs no server runtime. Services, questions, team profiles and gallery items are defined in one shared data file, and a single dynamic route generates the 13 service pages with their metadata.",
    "The appointment form has no API, email, database, cookies or browser storage. It validates entries, moves focus to the first error and displays a simulated confirmation.",
  ],
  stack: [
    { name: "Next.js 16", role: "App Router with static export of every page." },
    { name: "React 19", role: "Navigation, service filter, gallery and appointment form." },
    { name: "TypeScript", role: "Typed site data and components." },
    { name: "Tailwind CSS 4", role: "Utility styling alongside a custom stylesheet." },
    { name: "Motion", role: "Reveal and accordion animation with a reduced-motion check." },
    { name: "Lucide React", role: "Icons in navigation and buttons." },
  ],
  features: [
    {
      title: "13 service pages",
      detail: "From dental exams and cleanings to implants, clear aligners and emergency dentistry, each on its own URL.",
    },
    {
      title: "Filterable services index",
      detail: "Five category buttons narrow the list of services.",
    },
    {
      title: "Appointment demonstration",
      detail: "Seven fields, a sample-fill button and inline errors. Nothing is sent or saved.",
    },
    {
      title: "Gallery with viewer",
      detail: "Six stock photographs in three categories, opening in a dialog.",
    },
  ],
  responsive: [
    "Below 1100 pixels the desktop navigation gives way to a menu button, and on phones the appointment button label shortens to \"Book a visit\". Under 768 pixels the hero and card grids become a single column. The mobile menu keeps tabbing inside the panel and closes with Escape. The home page showed no horizontal overflow at 390 pixels.",
  ],
  accessibility: [
    "Skip link, landmarks, a Canadian English page language and the current page marked in the navigation.",
    "Form fields have visible labels and required markers, and error text is linked to its field.",
    "Alt attributes on every image checked.",
    "A focus-visible style and reduced-motion handling. They are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "Writing about treatments without making clinical claims.",
      solution:
        "Each service page describes what a real consultation would explore and states that it is not a diagnosis, recommendation or offer of treatment.",
    },
    {
      challenge: "A booking form that must never collect health information.",
      solution:
        "The form runs only in the browser, warns against entering real or health details and confirms that no appointment was booked.",
    },
  ],
  outcome: [
    "Live at https://dental.mspixelpulse.com.",
    "24 pages confirmed on December 12, 2026: the sitemap lists 24 URLs and each one loaded. They are 13 service pages and 11 others, from home to privacy and terms.",
    "Not configured by design: an appointment backend, patient data handling and insurance processing.",
  ],
  verifiedOn: "2026-12-12",
};

export default {
  slug: "unity-and-hope-home-care",
  category: "client",
  tagline:
    "A React website for a non-medical home care provider in Riverside, Ohio, with seven service pages, family guides and a care request form.",
  overview: [
    "Unity & Hope Home Care LLC provides non-medical home care for older adults and families in Montgomery County, Ohio, and surrounding counties. Its website explains the services, the area served and how to start a care conversation.",
    "MSPixelPulse built the production site from the business's supplied official logo and brochure. Claims on the site are tied to that material: for example, the statement that caregivers are carefully screened and trained is attributed to the brochure, and photographs are labelled as illustrative.",
  ],
  problem: [
    "Families usually look for home care when something has changed: a parent needs more help, or a family caregiver is exhausted. They need to know quickly what kind of help is offered, whether their town is covered and how to talk to someone. Many readers are older adults, for whom small text gets in the way.",
    "A non-medical provider also has to be clear about its limits, so visitors do not mistake it for a home health or emergency service.",
  ],
  audience: [
    { who: "Adult children and family caregivers", need: "Understand the services and request a first conversation." },
    { who: "Older adults", need: "Read comfortably and reach the phone number in one tap." },
    { who: "Care coordinators and referral partners", need: "Check the service area and payment options." },
  ],
  objectives: [
    "Describe each service in plain, non-medical language on its own page.",
    "Keep calling and requesting care within reach on every screen.",
    "State clearly what non-medical care is and is not.",
    "Ask only for what is needed for a first conversation.",
  ],
  design: [
    "The visual identity follows the supplied logo and brochure, and the home page hero carries the line We treat your loved ones like family. Headings use Atkinson Hyperlegible, a typeface designed for readers with low vision. A top bar keeps the phone number visible.",
    "The home page follows the order a family tends to think in: services, reasons to trust the provider, four steps to getting started, caregiver matching, a reviews section, service area, payment options and frequently asked questions. A Know who to call section directs emergencies to 911 and explains that the provider is not an emergency service.",
  ],
  development: [
    "The site is a single-page React application built with Vite and React Router. Seven services, ten resource articles, the service areas and site-wide contact details live in structured data files, rendered through shared templates. Each route sets its own title and description, and the code adds structured data for the business, services, articles, breadcrumbs and FAQs.",
    "The care request, contact and careers forms post to a server-side endpoint that validates every field again, screens spam with a hidden field and timing checks, and limits repeated submissions. Automated tests cover the form endpoint, content and reviews.",
  ],
  stack: [
    { name: "React", role: "Pages, navigation, accordions and forms." },
    { name: "Vite", role: "Development server and production build." },
    { name: "React Router", role: "Service, resource and main page routes." },
    { name: "Lucide React", role: "Service and interface icons." },
    { name: "Serverless API", role: "Form validation, spam screening and review handling." },
  ],
  features: [
    { title: "Seven service pages", detail: "Personal care, companionship, meal preparation, light housekeeping, medication reminders, respite care and errands, each with what support may include." },
    { title: "Request Care form", detail: "Asks who needs care, preferred contact method, services of interest and schedule, and warns against sending medical records or other sensitive details." },
    { title: "Service area page", detail: "Montgomery County and eight neighbouring counties, with Riverside and Dayton at the centre." },
    { title: "Resources", detail: "Ten guides for families, such as questions to ask a home care provider and medication reminders versus medical assistance." },
    {
      title: "Review submission and moderation",
      detail: "A consent-based review form stores each submission privately as pending. The business approves or declines it from a signed email link or its admin portal, can hide a published review later, and the home page shows an empty-state invitation when nothing is approved.",
    },
  ],
  responsive: [
    "Below 1,100 pixels the desktop navigation and header phone link give way to a menu button and a slide-in panel with 56-pixel menu rows. At 760 pixels and below, a fixed bar at the bottom of the screen offers Call Unity & Hope and the main request button. Checked at 390 pixels wide, the home page did not scroll sideways.",
  ],
  accessibility: [
    "A skip-to-main-content link, landmark regions and alt attributes on every image checked.",
    "The mobile menu keeps keyboard focus inside the panel, closes with Escape and returns focus to the menu button.",
    "Visible focus styles, reduced animation on request and a typeface chosen for legibility.",
    "Required form fields are clearly marked. These are considerations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "Home care wording can drift into medical promises.",
      solution: "Services are described as non-medical support, and medication help is framed as reminders only.",
    },
    {
      challenge: "Stock photography could be read as real clients or staff.",
      solution: "Photos carry a note that the models are not identified as clients or employees.",
    },
  ],
  outcome: [
    "Live at https://uhhomehealth.com.",
    "On December 12, 2026 the sitemap listed 27 public URLs: seven main pages, a services index, seven service pages, a resources index, ten articles and a privacy page.",
    "No licences, ratings or clinical services are claimed beyond the supplied business material.",
    "This case study describes how the review system works. Reviews shown on the live site are moderated by the business and are not offered here as evidence of results.",
  ],
  verifiedOn: "2026-12-12",
};

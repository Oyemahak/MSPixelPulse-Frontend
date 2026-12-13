export default {
  slug: "dazzling-smile-dental",
  category: "freelance",
  tagline:
    "A founder freelance project: a WordPress home page for a Toronto dental hygiene clinic, organised around services, hours, hygienists and appointment requests.",
  overview: [
    "Dazzling Smile presented itself as a dental hygiene clinic on Wilson Avenue in Toronto. This case study describes its WordPress website as preserved in an Internet Archive snapshot of the home page from April 2025, the most recent copy available.",
    "Mahak Patel, who later founded MSPixelPulse, built the site as his own freelance work before the agency existed, and the archived footer credits him personally. It was not contracted through MSPixelPulse. The original domain no longer serves the website, and only the home page was archived, so this summary is limited to what that one page shows.",
  ],
  problem: [
    "People looking for a dental hygienist usually want quick answers: which services are offered, when the clinic is open, whether there is help in an emergency and how to book. A clinic website that hides hours or contact details, or asks visitors to hunt through several pages before booking, makes that harder than it needs to be.",
  ],
  audience: [
    { who: "Local patients and families", need: "See the services, opening hours and location, then request an appointment." },
    { who: "People with an urgent dental concern", need: "Find an emergency phone line without searching." },
    { who: "Visitors comparing clinics", need: "Learn who the hygienists are and read general dental care articles." },
  ],
  objectives: [
    "Put booking, hours and emergency contact near the top of the home page.",
    "Summarise the main services in short cards.",
    "Introduce the hygienists and link to their profile pages.",
    "Offer a simple appointment request form and a WhatsApp chat link.",
  ],
  design: [
    "The archived home page opens with a welcome to the clinic and two buttons, Book an Appointment and Contact Us, followed by a row of three panels for working hours, booking and the emergency line. An about section, four service cards for teeth cleaning, tooth whitening, dental care and mobile dentistry, a short video, an appointment form, two hygienist profiles and the three latest blog articles follow in that order. The footer repeats contact information, quick links, services and clinic hours.",
  ],
  development: [
    "The site ran on WordPress with the Elementor page builder and a dental-care child theme. The appointment form was built with Contact Form 7, asks for a name, email address and message, and includes a hidden spam-screening field. Navigation linked to separate About Us, Services, Hygienist, Our Blog and Contact Us pages, but those inner pages were not archived and cannot be described here.",
  ],
  stack: [
    { name: "WordPress", role: "Content management for pages, hygienist profiles and blog articles." },
    { name: "Elementor", role: "Layout of the home page sections and responsive breakpoints." },
    { name: "Contact Form 7", role: "The appointment request form." },
  ],
  features: [
    { title: "Hours and emergency panel", detail: "Working hours, a booking prompt and an emergency phone line sit together below the opening section." },
    { title: "Service cards", detail: "Four short cards describe the clinic's main services in plain language." },
    { title: "Hygienist profiles", detail: "Each profile shows credentials and links to a full profile page and to scheduling." },
    { title: "Blog preview", detail: "The three latest articles on topics such as children's dental care appear with Learn More links." },
  ],
  responsive: [
    "The page declares a mobile viewport, and its Elementor settings define a mobile layout at 767 pixels and below and a tablet layout up to 1,024 pixels. Because only an archived copy remains, the actual phone layout could not be checked and is not described here.",
  ],
  accessibility: [
    "The page declares English as its language.",
    "All 14 images in the archived page have an alt attribute, seven of them empty.",
    "Social links and the video popup carry descriptive labels for assistive technology.",
    "No skip link or top-level page heading was found in the archived markup. These are observations, not a conformance claim.",
  ],
  challenges: [
    {
      challenge: "Emergency and booking information can get lost below introductory text.",
      solution: "The hours, booking and emergency panels were placed directly under the opening section.",
    },
    {
      challenge: "A contact form on a clinic site can attract spam.",
      solution: "The form includes a hidden field used to screen automated submissions.",
    },
  ],
  outcome: [
    "Live site unavailable: the original domain fails a certificate check and no longer serves the website.",
    "An Internet Archive copy of the home page from April 2025 shows the WordPress site and its footer credit to Mahak Patel.",
    "The archive did not keep the site's stylesheets, so no faithful screenshot can be made from it; the card image remains an illustration.",
    "No inner pages, live behaviour or results can be verified at this time.",
  ],
  verifiedOn: "2026-12-12",
  verifiedAgainst: "an Internet Archive copy of the home page from April 2025",
};

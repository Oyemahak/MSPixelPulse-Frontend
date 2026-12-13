export default {
  slug: "stephy-pet-grooming-studio",
  category: "demo",
  tagline:
    "A seven-page concept website for a pet grooming studio, with a searchable service menu, filterable gallery and a demonstration enquiry form.",
  overview: [
    "Stephy Pet Grooming is a fictional grooming studio. MSPixelPulse built the site as a concept to show how a pet-care business can present its services and take enquiries. The enquiry form is a demonstration and does not create a grooming appointment.",
    "The seven pages are Home, Our approach, Services, Gallery, Packages, FAQs and Contact. The service menu is illustrative, no prices are quoted, and the photos and films are licensed stock media credited on a public page.",
  ],
  problem: [
    "Pet owners choosing a groomer want to know whether the groomer handles their kind of pet and coat, what a visit involves, and how to book. Owners of puppies or senior pets often want reassurance first.",
    "Grooming sites tend to answer with a price list and a phone number, and booking forms ask too little about the pet to be useful.",
  ],
  audience: [
    { who: "Dog and cat owners", need: "Find the right service for their pet, then send an enquiry." },
    { who: "Owners of puppies, senior or nervous pets", need: "Check that comfort and handling can be discussed before a visit." },
    { who: "Grooming businesses considering a website", need: "See a structure they could fill with their own services and photos." },
  ],
  objectives: [
    "Make 20 services and 10 packages easy to scan and search.",
    "Carry the chosen service from a card into the enquiry form.",
    "Show nothing unverified: no invented prices, address, hours or client results.",
  ],
  design: [
    "The palette is warm ivory, forest green, sage, lavender and peach, with DM Serif Display headings over DM Sans. A frosted header sits above a hero that pairs a silent grooming film with a search bar. Numbered service cards, a four-step visit outline and FAQ previews lead to one action: start an enquiry.",
    "Honest labels are part of the layout: package cards read \"Pricing to be confirmed\" and the gallery is captioned as licensed inspiration.",
  ],
  development: [
    "Services, packages, FAQs and gallery items live in shared data files that also feed a client-side search index. At build time a script renders all seven routes to static HTML with their own titles and descriptions.",
    "The enquiry form reads the service from the link that opened it, requires consent, and sends demo enquiries to MSPixelPulse. The repository holds 15 automated tests for search, the form and the hero film.",
  ],
  stack: [
    { name: "React 19", role: "Page components, search, gallery and form state." },
    { name: "Vite 6", role: "Development server and production build." },
    { name: "React Router 7", role: "Seven routes and a not-found page." },
    { name: "esbuild", role: "Bundles the app for the build-time prerender." },
  ],
  features: [
    {
      title: "Site search",
      detail: "One box searches services, packages, FAQs and pages, and results link to the exact card or answer.",
    },
    {
      title: "Hero background film",
      detail: "A silent looping clip in two sizes with a pause button.",
    },
    {
      title: "Filterable gallery",
      detail: "Nine images in five categories, with a lightbox and previous and next controls.",
    },
    {
      title: "Enquiry form",
      detail: "Collects pet name, type, size, preferred service and preferred date, and states that no time is reserved.",
    },
  ],
  responsive: [
    "The navigation collapses to a menu button at 1100 pixels, with an Enquire button kept in the header. At 680 pixels the hero becomes one column and loads the smaller video file. The home page showed no horizontal overflow at 390 pixels wide.",
  ],
  accessibility: [
    "A skip link leads to the main content, and focus moves there after each page change.",
    "Visible focus outlines are defined for links, buttons and form fields.",
    "The search is a labelled combobox operated with arrow keys, Enter and Escape.",
    "Reduced-motion preferences switch off animations and keep the hero on a still image.",
    "Every image on the pages checked has an alt attribute.",
  ],
  challenges: [
    {
      challenge: "An autoplaying hero film can waste data and distract.",
      solution: "It loads only when the hero is in view, pauses when the tab is hidden, and stays a still image under data saver or very slow connections.",
    },
    {
      challenge: "A single-page React app normally ships empty HTML.",
      solution: "A build step prerenders each route, and host rewrites serve the matching file.",
    },
  ],
  outcome: [
    "Live at https://petgrooming.mspixelpulse.com, with each of the seven pages opening directly at its own address.",
    "Counted in the source and on the live site: 20 services, 10 packages, 10 FAQs and nine gallery images.",
    "Enquiries go to MSPixelPulse as demo requests. No appointment, price or studio location is confirmed.",
  ],
  verifiedOn: "2026-12-12",
};

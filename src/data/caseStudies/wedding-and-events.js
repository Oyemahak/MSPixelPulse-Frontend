export default {
  slug: "wedding-and-events",
  category: "demo",
  tagline:
    "A large, media-rich demo website for a fictional Toronto wedding and event planning studio, built around service discovery and a three-step inquiry.",
  overview: [
    "LUMA Weddings & Events is a demo website built by MSPixelPulse for a fictional Toronto and GTA planning studio. It shows how a planner can present weddings, corporate and social events, production services and locations in one organised site.",
    "LUMA is not an operating company: planning stories, client stories, packages and availability are illustrative, the gallery uses licensed stock photography, and the pages carrying this content say so.",
  ],
  problem: [
    "People planning a wedding or an event usually arrive with a rough idea: a season, a place, a guest estimate. They want to confirm the planner handles their kind of event, see the work, understand pricing and make contact easily.",
    "Planning websites often squeeze every service onto one page, let heavy galleries slow the site down and ask for everything at once in the inquiry form.",
  ],
  audience: [
    { who: "Couples planning a wedding", need: "Compare planning options, browse visual direction and start an inquiry." },
    { who: "Corporate and social event hosts", need: "Find the page for their event type, such as a conference, gala or birthday." },
    { who: "Planning studio owners", need: "See how a large service catalogue and gallery fit on one website." },
  ],
  objectives: [
    "Give each wedding type, event type, production service and location its own page.",
    "Present photography and video without slowing the first view of a page.",
    "Split the inquiry into short, validated steps.",
    "Label illustrative content.",
  ],
  design: [
    "The site uses an editorial layout: a full-height hero with muted video, large serif headings and translucent glass-style panels for the navigation, search box and gallery toolbar. Desktop navigation opens mega menus for Weddings, Events, Services and Explore.",
    "Detail pages share one template: a short promise, what planning can include, a four-stage process, related pages and an inquiry prompt.",
  ],
  development: [
    "The site is a React single-page application. One template renders the 10 wedding, 17 event, 16 production-service and 5 location pages from data modules, and pages load lazily.",
    "A post-build script writes a separate HTML document for each route with its own title, description and structured data. The demo is marked noindex and publishes no sitemap. The inquiry form posts to a serverless endpoint with field validation, a honeypot and a rate limit. If the request is not accepted, the form offers a prepared email instead.",
  ],
  stack: [
    { name: "React 19", role: "Pages, forms, gallery and navigation components." },
    { name: "Vite 8", role: "Development server and production build." },
    { name: "React Router 7", role: "Routing for hubs, detail pages and journal articles." },
    { name: "Framer Motion", role: "Scroll reveals and lightbox transitions." },
    { name: "Vercel", role: "Hosting and the serverless functions behind the forms." },
  ],
  features: [
    { title: "Searchable 70-image gallery", detail: "Images filter by nine categories or a keyword, load twelve at a time and open in a lightbox." },
    { title: "Service discovery", detail: "Four hub pages lead to detail pages, and a home page search suggests matches." },
    { title: "Motion gallery", detail: "Eight short, muted, locally hosted video vignettes, plus external videos that load only on request." },
    { title: "Three-step inquiry", detail: "About you, event details and your vision, validated at each step." },
    { title: "Planning journal", detail: "Ten guide articles on choosing and working with a planner." },
  ],
  responsive: [
    "Below 880 pixels the desktop navigation is replaced by a menu button that opens a full-screen menu with collapsible groups. The gallery lightbox responds to swipes. The home page showed no horizontal overflow at a 390-pixel viewport.",
  ],
  accessibility: [
    "A skip link, page landmarks and alt text on every image found on the pages checked.",
    "Lightboxes close with Escape, move with the arrow keys and return focus to their trigger.",
    "Background videos stay paused when the device requests reduced motion or data saving.",
    "Form errors are linked to their fields and announced.",
  ],
  challenges: [
    { challenge: "Seventy photographs and several videos could make the site slow.", solution: "Images are lazily loaded WebP files, and the gallery renders twelve at a time." },
    { challenge: "A single-page application normally serves the same HTML for every address.", solution: "The build writes one HTML document per route with its own title and description." },
    { challenge: "A demo form should not appear to confirm a booking.", solution: "The contact page explains what a success message means." },
  ],
  outcome: [
    "Live at https://wedding.mspixelpulse.com as a public agency demo.",
    "The build writes 89 route documents, including ten journal articles.",
    "The gallery page reports 70 images, matching the 70 image files in the repository.",
    "No events are booked through the site.",
  ],
  verifiedOn: "2026-12-12",
};

import { serviceCtaLabels } from "./serviceCtaLabels.js";
import { planAddons, planBuilderServices, pricingPlans } from "./plans.js";
import { growthPackages, packageCtaLabel } from "./growthPackages.js";
import { AUDIT_GROUPS } from "../lib/websiteAudit.js";

// Service landing pages. One entry = one permanent `/services/<slug>` page with
// one search intent (see docs/non-branded-seo-release-2026-09-17.md).
//
// Content rules for this file:
// - Experience claims must match what is public in src/data/projects.js and the
//   About page. CanSTEM Education is the founder's employer, never a client.
// - Prices are never typed as new numbers: every dollar amount must already be
//   published in src/data/plans.js. `pricing.plans` / `pricing.builder` point at
//   those records, and scripts/validate-seo-release.mjs rejects other amounts.
// - Timelines are confirmed in the written quote; no typical ranges are published.
// - `video` is optional: { mp4, webm, poster, captions, title }. Leave it unset
//   until a real, captioned video exists.
// - `engagement: "consultation"` marks a marketing service whose page leads with
//   a free consultation (Google Ads, social media, video production, bundles).
//   - `pricing.published: true` (Google Ads, social media, bundles; owner
//     approval 13 Dec 2026): prices are shown, but they are never typed here.
//     They come from src/data/marketingPricing.js; FAQ answers may quote them,
//     and scripts/validate-seo-release.mjs checks every amount against it.
//   - `pricing.onRequest: true` (video production): "pricing on request", and
//     no figure is ever shown.
//   Ad spend is always described as paid by the client directly to Google or
//   Meta, separate from our fee. No guarantees, and no Google Partner or Meta
//   partner claim.
// - `addOn` (optional): a bounded extra service shown in its own section, with
//   responsibilities, platforms, hours and limits (community management).
// - `ctaLabel` is the primary action on a consultation page. Primary actions for
//   every page come from serviceActions() below (owner decision, 13 Dec 2026).

export const serviceGroups = [
  {
    id: "websites",
    title: "Websites",
    description: "New, redesigned and content-managed websites for businesses and organizations.",
  },
  {
    id: "marketing",
    title: "Digital marketing",
    description: "Google Ads, social media, video production and website-and-marketing packages planned alongside your website. Google Ads, social media and the packages have published prices; video production is quoted. Ad budgets are paid directly to Google or Meta.",
  },
  {
    id: "education",
    title: "Education technology",
    description: "School websites, Moodle learning platforms, enrolment journeys and portals for schools and training providers.",
  },
  {
    id: "systems",
    title: "Custom systems",
    description: "Client portals, web applications and process automation built around how your organization works.",
  },
  {
    id: "care",
    title: "Care, accessibility & performance",
    description: "Maintenance, accessibility, search foundations and interface reviews that keep a working site useful.",
  },
];

const quoteTimeline =
  "MSPixelPulse does not publish a standard turnaround, because the honest answer depends on your content, approvals and integrations. Your written quote states the timeline, the review points and what could move the date before any work begins.";

export const servicePages = [
  {
    slug: "web-development",
    group: "systems",
    name: "Web Development",
    shortName: "Web development",
    category: "Development",
    platforms: ["React", "WordPress"],
    iconKey: "development",
    image: "/services/web-development.webp",
    imageAlt: "Developer workstation displaying website code on a laptop",
    heroProjects: ["nexus-education-private-school", "unity-and-hope-home-care"],
    catalogueDescription: "Responsive websites, custom interfaces, forms, portals, and API-connected workflows built for dependable launches.",
    tags: ["Custom interfaces", "API-ready", "Responsive"],
    keywords: ["frontend", "web applications", "portals", "integrations", "JavaScript"],
    lastModified: "2026-12-12",
    primaryIntent: "web development Toronto",
    seoTitle: "Web Development Toronto | Custom Websites | MSPixelPulse",
    metaDescription:
      "Custom web development in Toronto for business websites, React interfaces, forms, portals, integrations, and maintainable launches across Canada.",
    eyebrow: "Web development",
    headline: "Custom web development for Toronto businesses and organizations.",
    summary:
      "MSPixelPulse builds responsive websites and web interfaces for small businesses, schools, and organizations in Toronto, the GTA, Ontario, and across Canada.",
    intro:
      "The work starts with the customer journey and the business workflow, then uses the simplest suitable technology. That can mean a focused marketing website, a reusable React interface, a WordPress build, or a custom portal connected to an approved backend.",
    audience: [
      "Businesses replacing a limited or difficult-to-maintain website",
      "Organizations that need custom forms, dashboards, or portal workflows",
      "Teams that need a responsive, accessible frontend connected to existing systems",
    ],
    problems: [
      { title: "The site cannot do what the business now needs", body: "A template or page builder handled the first version, but it cannot support the catalogue, form logic, sign-in area, or integration you need next." },
      { title: "Important actions are hard to complete on a phone", body: "Menus, forms, and booking or enquiry steps were designed for a desktop screen and lose people on mobile." },
      { title: "Nobody is sure how the site was built", body: "Pages, plugins, and scripts were added by different people, so every change feels risky and slow." },
      { title: "The website and your other tools do not talk", body: "Staff re-type enquiries, orders, or registrations into a spreadsheet or another system by hand." },
    ],
    deliverables: [
      { title: "Responsive pages and components", body: "Page templates and reusable components built for phone, tablet, and desktop, with consistent spacing, type, and states." },
      { title: "Accessible navigation and forms", body: "Keyboard-usable menus, labelled fields, clear error messages, visible focus, and readable contrast." },
      { title: "Integrations through a safe boundary", body: "Connections to an approved API, booking tool, payment provider, or email service, with secrets kept on the server rather than in browser code." },
      { title: "Search-ready routes", body: "Unique titles and descriptions, canonical URLs, a sitemap, structured data where it fits, and crawlable content." },
      { title: "A tested production build", body: "Checks on important routes, forms, links, mobile layouts, and launch configuration before the site goes live." },
      { title: "Handoff notes", body: "A plain-language record of what was built, where it is hosted, which accounts you own, and how routine updates work." },
    ],
    sections: [
      {
        heading: "Choosing the platform honestly",
        body: "There is no single best platform. WordPress suits teams that publish and edit content often. React suits interfaces with reusable components, sign-in areas, filters, or data from an API. Some projects need both: a public website and a separate application.",
        bullets: [
          "Content your team edits weekly points toward a content-managed build",
          "Catalogues, dashboards, and multi-step workflows point toward a custom interface",
          "Anything that stores personal information needs a server-side boundary, not just a form plugin",
        ],
        links: [
          { to: "/services/wordpress-development", label: "WordPress development" },
          { to: "/services/react-development", label: "React development" },
          { to: "/blog/wordpress-vs-react-business-website", label: "WordPress vs React for a business website" },
        ],
      },
      {
        heading: "When the project is really a system",
        body: "If the brief includes user accounts, roles, uploaded files, invoices, enrolment, or staff workflows, it is a web application rather than a website. Those projects have their own pages so the scope, risks, and pricing are described properly.",
        links: [
          { to: "/services/client-portal-development", label: "Client portal development" },
          { to: "/services/business-automation", label: "Business process automation" },
          { to: "/services/education-technology", label: "Education technology" },
        ],
      },
    ],
    process: [
      { title: "Define", body: "Confirm audiences, required actions, content, integrations, and launch constraints." },
      { title: "Structure", body: "Plan routes, reusable components, data boundaries, and responsive behaviour." },
      { title: "Build", body: "Implement the agreed interface with clear states, accessible controls, and maintainable code." },
      { title: "Verify", body: "Test the production build, important routes, mobile layouts, forms, links, metadata, and launch configuration." },
    ],
    clientProvides: [
      "A description of who uses the site and what they need to get done",
      "Access to the current website, hosting, and domain accounts where they exist",
      "Approved logo, brand colours, text, and photography, or agreement on who prepares them",
      "Details of any system the site must connect to, and who administers it",
      "One person who can review work and make decisions",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["starter", "growth"],
      builder: ["custom-development"],
      lead: "Standard business websites start from the published website plans. Portals, applications, integrations, and workflows are custom development and are scoped after a call.",
      note: "Hosting, domains, paid tools, and third-party fees are separate unless written into the quote.",
    },
    technologies: ["React", "Vite", "WordPress", "JavaScript", "HTML", "CSS", "REST APIs"],
    relatedProjects: ["nexus-education-private-school", "unity-and-hope-home-care", "nexus-education-private-school-lms"],
    relatedServices: ["react-development", "client-portal-development", "business-automation", "website-design"],
    guideSlug: "small-business-website-features",
    guides: [
      { slug: "small-business-website-features", label: "Website features that matter for a small business" },
      { slug: "wordpress-vs-react-business-website", label: "WordPress vs React for a business website" },
      { slug: "domain-dns-email-ownership-checklist", label: "Domain, DNS and email ownership checklist" },
    ],
    faq: [
      { question: "What types of web development projects can MSPixelPulse support?", answer: "MSPixelPulse supports responsive business websites, React interfaces, WordPress websites, school websites, Moodle LMS work, redesigns, custom forms, portals, and agreed integrations." },
      { question: "Can MSPixelPulse work with an existing backend or platform?", answer: "Yes. When the project already has an approved backend or platform, the scope can focus on the public interface, API integration, accessibility, responsive behaviour, and launch testing." },
      { question: "Do web development projects include mobile testing?", answer: "Responsive behaviour is part of the build and verification process. The exact devices, browsers, routes, and interaction states are confirmed in the project scope." },
      { question: "How much does custom web development cost?", answer: "Standard websites start from the published plans: from $2,000 CAD for a Starter site and from $3,000 CAD for a Growth site. Custom development such as portals, applications, and integrations starts from $4,000 CAD plus custom scoping in the pricing builder. The written quote confirms the final price before work begins." },
      { question: "Who owns the website and the code after launch?", answer: "Ownership, hosting accounts, domain registration, and access are confirmed in writing before production work. MSPixelPulse recommends that the business owns its own domain, hosting, and third-party accounts so it is never locked out of its website." },
      { question: "Do you work with businesses outside Toronto?", answer: "Yes. MSPixelPulse serves Toronto, Brampton, Mississauga, the wider GTA, and Ontario, and works remotely with organizations across Canada." },
    ],
  },
  {
    slug: "website-design",
    group: "websites",
    name: "Website Design",
    shortName: "Website design",
    category: "Design",
    platforms: ["Platform-independent"],
    iconKey: "design",
    image: "/services/website-design.webp",
    imageAlt: "Desktop monitor showing a professional website interface design system",
    heroProjects: ["unity-and-hope-home-care", "aimze-salon"],
    catalogueDescription: "Custom page systems, content hierarchy, and responsive visual direction for businesses and organizations that have outgrown a template.",
    tags: ["Custom visual direction", "Content hierarchy", "Design systems"],
    keywords: ["custom website design", "information architecture", "wireframes", "design system", "website strategy"],
    lastModified: "2026-12-15",
    primaryIntent: "website design Toronto",
    seoTitle: "Website Design Toronto | Custom & Responsive | MSPixelPulse",
    metaDescription:
      "Custom Toronto website design for established businesses and organizations: page structure, visual direction, responsive layouts and accessible design systems.",
    eyebrow: "Custom website design",
    headline: "Custom website design for Toronto organizations that have outgrown a template.",
    summary:
      "MSPixelPulse designs the structure and visual system of a website before it is built: what each page has to say, in what order, and how it should look and behave on every screen.",
    intro:
      "This is the design-led engagement. It suits an established business, clinic, school, professional firm, or non-profit with several audiences, a real brand, and more to explain than a few pages can hold. If you are launching a first website on a tight budget, the small-business website packages are the better starting point.",
    audience: [
      "Established businesses and professional firms with several services or audiences",
      "Schools, clinics, and non-profits that must present official information clearly",
      "Teams that want the design agreed before choosing WordPress, React, or another platform",
    ],
    problems: [
      { title: "The website looks like everyone else's", body: "A purchased theme set the layout, so the site says little about what makes the organization different or credible." },
      { title: "Visitors cannot tell where to start", body: "Several audiences land on one homepage and there is no clear path for a client, a parent, a patient, or a partner." },
      { title: "Every page was designed separately", body: "Buttons, headings, cards, and spacing change from page to page, which makes the site feel unfinished and harder to maintain." },
      { title: "Design decisions keep being reopened", body: "Without an agreed structure and visual system, each new page starts a new debate about layout and style." },
    ],
    deliverables: [
      { title: "Sitemap and page hierarchy", body: "A map of the pages the site needs, what each one is for, and how people move between them." },
      { title: "Content outline for key pages", body: "The order of sections on the homepage, service or program pages, and contact path, written around real customer questions." },
      { title: "Visual direction", body: "Typography, colour, spacing, imagery guidance, and component styling that fit your approved brand." },
      { title: "Responsive page layouts", body: "Representative layouts for phone and desktop, so mobile is designed rather than squeezed." },
      { title: "A reusable component system", body: "Consistent patterns for heroes, cards, proof, FAQs, forms, and calls to action that later pages can reuse." },
      { title: "Build-ready notes", body: "States, accessibility expectations, and content rules written down for whoever develops the site." },
    ],
    sections: [
      {
        heading: "Design before platform",
        body: "Design can be agreed before the platform is chosen. Once the pages, content types, and editing needs are clear, the platform decision is usually obvious: WordPress when your team will publish and edit often, React when the site needs custom interactions or connects to a system.",
        links: [
          { to: "/services/wordpress-development", label: "WordPress development" },
          { to: "/services/web-development", label: "Web development" },
        ],
      },
      {
        heading: "Design decisions in published work",
        body: "Three published websites show the kind of decisions this service makes before anything is built. Each is labelled for what it is.",
        bullets: [
          "Unity & Hope Home Care (live client website): headings use Atkinson Hyperlegible, a typeface designed for readers with low vision, and a top bar keeps the phone number visible. The home page follows the order a family tends to think in, from services and reasons to trust the provider to payment options and frequently asked questions",
          "Nexus Education Private School (live client website): navy with a warm orange accent, the Manrope typeface and rounded cards. Every course page follows the same order: breadcrumbs, a summary of code, grade, type and credit, the prerequisite, a link to the outline, curriculum sources, questions and related courses",
          "Aimze Studio Salon & Spa (founder freelance project, not contracted through MSPixelPulse): a deep purple palette with soft lilac backgrounds and white cards, and a short header of Home, Services & Pricing, Special Offers, Certificate Courses and About Us, with a phone button",
        ],
        links: [
          { to: "/projects/unity-and-hope-home-care", label: "Unity & Hope Home Care case study" },
          { to: "/projects/nexus-education-private-school", label: "Nexus Education case study" },
          { to: "/projects/aimze-salon", label: "Aimze Studio Salon & Spa case study" },
        ],
      },
      {
        heading: "Responsive design: phone layouts are designed, not squeezed",
        body: "Representative layouts are drawn for phone and desktop before the build, so the mobile version is a design decision rather than whatever the desktop layout collapses into.",
        bullets: [
          "Navigation, content order, forms, touch targets and spacing are decided for phone, tablet and desktop",
          "Layouts are reviewed for readability, accessibility and mobile behaviour before the design is handed over for the build",
          "Published case studies record the width they were checked at: the Unity & Hope and Nexus Education home pages, for example, did not scroll sideways at 390 pixels wide",
        ],
        links: [
          { to: "/blog/mobile-friendly-website-design-local-businesses", label: "Mobile-friendly design and a ten-minute phone test" },
        ],
      },
      {
        heading: "How this differs from the small-business packages",
        body: "Both services produce a professional, responsive website. The difference is the amount of design work before the build.",
        bullets: [
          "Small-business packages: a defined page count, a proven page structure, and a published starting price",
          "Custom website design: more discovery, more audiences, a visual system designed for your organization, and a scope set after a call",
          "Either route can begin with a free planning demo, so you can see a direction before you commit",
        ],
        links: [
          { to: "/services/small-business-websites", label: "Small-business website packages" },
          { to: "/services/ui-ux-design", label: "UX/UI design and UX reviews" },
        ],
      },
    ],
    process: [
      { title: "Discover", body: "Review the audiences, services, proof, existing content, and the action each visitor should take." },
      { title: "Organize", body: "Turn that information into a sitemap and a section-by-section outline for the key pages." },
      { title: "Design", body: "Create the visual direction and responsive layouts for representative pages." },
      { title: "Refine", body: "Review readability, accessibility, mobile behaviour, and build readiness, then document the system." },
    ],
    clientProvides: [
      "Your logo files and any existing brand guidelines",
      "A list of services, programs, or products, and who each one is for",
      "Two or three websites you like or dislike, with a sentence on why",
      "Real photography where you have it, or agreement on how images will be sourced",
      "A decision-maker who can approve the structure and the visual direction",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["starter", "growth"],
      lead: "Design is included in every published website plan. A design-led project with more pages, audiences, or custom components is quoted after a scope call.",
      note: "A design-only engagement without development is also quoted after a scope call.",
    },
    technologies: ["Figma-ready workflows", "Responsive design", "Design systems", "WCAG-aware UX", "React", "WordPress"],
    relatedProjects: ["unity-and-hope-home-care", "aimze-salon", "nexus-education-private-school"],
    relatedServices: ["small-business-websites", "ui-ux-design", "website-redesign", "web-development"],
    guideSlug: "professional-website-builds-local-trust",
    guides: [
      { slug: "professional-website-builds-local-trust", label: "How a professional website builds trust" },
      { slug: "small-business-homepage-first-screen-checklist", label: "Homepage first-screen checklist" },
      { slug: "website-navigation-small-business-ux", label: "Website navigation that people can follow" },
      { slug: "mobile-friendly-website-design-local-businesses", label: "Mobile-friendly design and a ten-minute phone test" },
      { slug: "alt-text-local-business-website-images", label: "Writing useful alt text for your photos" },
      { slug: "bilingual-website-planning-canada", label: "Planning a bilingual website" },
    ],
    faq: [
      { question: "Does website design include mobile layouts?", answer: "Yes. Website design considers phone, tablet, and desktop layouts, including navigation, content order, forms, touch targets, and responsive spacing." },
      { question: "Can MSPixelPulse design before deciding on a platform?", answer: "Yes. The design and content structure can be planned first, then matched to WordPress, React, or another agreed platform based on editing, workflow, and maintenance needs." },
      { question: "Will the design match an existing brand?", answer: "MSPixelPulse can work from approved logos, colours, typography, photography, and brand guidance. Missing brand decisions are identified before they are treated as final." },
      { question: "What is the difference between website design and small-business website packages?", answer: "The small-business packages have a defined page count and a published starting price, and suit a first or straightforward website. Custom website design adds more discovery and a visual system designed for an organization with several services or audiences, so it is scoped after a call." },
      { question: "How much does website design cost in Toronto?", answer: "Design is part of every MSPixelPulse website plan: from $1,000 CAD for a one-page site, from $2,000 CAD for a Starter site, and from $3,000 CAD for a Growth site. Larger design-led projects are quoted after a scope call, and the written quote confirms the price." },
      { question: "Can I see a design direction before I pay?", answer: "Yes. MSPixelPulse offers a free planning demo: a personalized preview of a possible direction for your website. It is a planning preview, not a finished website, and the scope, revisions, and timeline are confirmed before production work." },
      { question: "Do you write the website content?", answer: "Page structure and headings are part of the design work. Copywriting support from your approved business information is a published add-on in the pricing builder, and the quote states who writes what." },
    ],
  },
  {
    slug: "wordpress-development",
    group: "websites",
    name: "WordPress Development",
    shortName: "WordPress development",
    category: "Development",
    platforms: ["WordPress"],
    iconKey: "wordpress",
    image: "/services/wordpress-development.webp",
    imageAlt: "Laptop displaying a website development workspace for content-managed pages",
    heroProjects: ["aimze-salon", "canstem-education"],
    catalogueDescription: "WordPress and Elementor websites built, repaired, and handed over so your team can keep editing them with confidence.",
    tags: ["Elementor support", "Block editor", "Editor training"],
    keywords: ["WordPress developer", "Elementor developer", "CMS", "themes", "plugins"],
    lastModified: "2026-12-15",
    primaryIntent: "WordPress developer Toronto",
    seoTitle: "WordPress Developer Toronto | WordPress & Elementor | MSPixelPulse",
    metaDescription:
      "WordPress developer for Toronto and GTA businesses: new WordPress sites, Elementor fixes and rebuilds, plugin clean-up, speed work, and a clear handoff.",
    eyebrow: "WordPress and Elementor",
    headline: "WordPress and Elementor development for Toronto businesses that edit their own site.",
    summary:
      "MSPixelPulse builds new WordPress websites and repairs existing ones, including sites made with Elementor, so your team can publish and update pages without breaking the layout.",
    intro:
      "WordPress is a sound choice when your team needs a familiar editor and wants to add pages, posts, and landing pages without a developer. It stays sound when the build is disciplined: a small set of trusted plugins, templates that are hard to break, and a written record of who updates what.",
    audience: [
      "Service businesses that want to manage routine page and blog updates themselves",
      "Owners of an existing WordPress or Elementor site that has become slow or fragile",
      "Teams that need structured service, location, resource, or landing pages",
    ],
    problems: [
      { title: "Editing a page breaks the layout", body: "The site was assembled without reusable templates, so a small text change moves columns, buttons, or mobile spacing." },
      { title: "Too many plugins, and nobody knows which matter", body: "Overlapping plugins slow the site and make every update a risk." },
      { title: "The site is slow on a phone", body: "Large images, unused scripts, and heavy page-builder output delay the first screen." },
      { title: "The previous developer is gone", body: "There are no notes, shared logins are unclear, and updates have been postponed for months." },
    ],
    deliverables: [
      { title: "Page templates your team can reuse", body: "Templates for services, landing pages, posts, and contact pages, so new pages start from a tested layout." },
      { title: "Content and navigation setup", body: "Menus, forms, reusable blocks, and content types organized around the way your business explains its services." },
      { title: "A documented plugin and theme list", body: "Each plugin has a stated purpose and an owner. Anything redundant is removed with your approval." },
      { title: "Search and performance basics", body: "Metadata, sitemap, indexability checks, image handling, and sensible caching for the hosting you use." },
      { title: "Backups and update plan", body: "Confirmation that backups exist and can be restored, and an agreed routine for core, theme, and plugin updates." },
      { title: "Editor walkthrough", body: "A recorded or live walkthrough showing your team how to edit pages safely, plus short written notes." },
    ],
    sections: [
      {
        heading: "Published WordPress work",
        body: "Three WordPress websites the founder built or worked on are published with case studies. None was an MSPixelPulse client engagement, and each is labelled for what it is.",
        bullets: [
          "Aimze Studio Salon & Spa: a live WordPress site for a Brampton salon and spa, built with Elementor. Custom sections such as the price list, offers and course tables are kept in a separate code repository with development and production versions. Founder freelance project; not contracted through MSPixelPulse",
          "CanSTEM Education Private School: a large WordPress school website with one reusable layout for every course page, and courses published as WooCommerce product pages. The founder's in-house work at the school, as part of a wider team; not a client engagement",
          "Dazzling Smile Dental Clinic: a WordPress site for a Toronto dental hygiene clinic, built with Elementor and Contact Form 7 before MSPixelPulse existed. Founder freelance project. The site is no longer online and is described from an April 2025 archive copy",
        ],
        links: [
          { to: "/projects/aimze-salon", label: "Aimze Studio Salon & Spa case study" },
          { to: "/projects/canstem-education", label: "CanSTEM Education case study" },
          { to: "/projects/dazzling-smile-dental", label: "Dazzling Smile Dental Clinic case study" },
        ],
      },
      {
        heading: "Elementor: fixes, rebuilds, and handoff",
        body: "Many small-business WordPress sites are built with Elementor, and some agencies decline to work on page-builder sites at all. MSPixelPulse works with existing Elementor sites rather than insisting on a rebuild.",
        bullets: [
          "Fixes: broken mobile layouts, inconsistent spacing, global styles that were never set, forms that do not send, and pages that render slowly",
          "Rebuilds: replacing one-off page layouts with reusable Elementor templates, global colours and fonts, and a header and footer that behave the same everywhere",
          "Handoff: showing your team which parts are safe to edit, which are templates, and what to leave alone",
          "Honest advice when a site would be simpler, faster, and cheaper to maintain in the block editor or on another platform",
        ],
        links: [
          { to: "/blog/wordpress-plugin-audit-small-business", label: "How to audit WordPress plugins" },
          { to: "/services/website-redesign", label: "Website redesign" },
        ],
      },
      {
        heading: "Block editor or page builder?",
        body: "The block editor that ships with WordPress is lighter and has no licence to renew. Elementor gives non-technical editors more visual control and suits teams that already know it. Elementor Pro and other premium plugins are paid licences owned by you; they are included in a quote only when listed.",
        links: [
          { to: "/blog/wordpress-vs-react-business-website", label: "WordPress vs React for a business website" },
        ],
      },
      {
        heading: "WooCommerce on an existing WordPress site",
        body: "If your business already runs on WordPress, WooCommerce can add a store to the site your team already edits, so products, pages and posts live in one place. It is not the right choice for everyone, and the quote says which route fits before any work starts.",
        bullets: [
          "WooCommerce suits a business that already uses WordPress, wants control over its store and is prepared to keep plugins and the theme updated",
          "A hosted store platform suits owners who would rather not manage updates themselves",
          "Online stores start from $4,000 CAD. Payment-provider fees, platform plans and paid extensions are separate unless written into the quote",
        ],
        links: [
          { to: "/services/ecommerce-development", label: "E-commerce development" },
          { to: "/blog/ecommerce-platform-choice-canada", label: "Choosing an e-commerce platform in Canada" },
          { to: "/blog/woocommerce-maintenance-small-business-store", label: "Keeping a WooCommerce store healthy" },
        ],
      },
      {
        heading: "After launch",
        body: "WordPress needs regular updates. You can handle them in-house using the handoff notes, or ask MSPixelPulse to do approved maintenance at the published hourly rate. Online stores built on WooCommerce have their own page.",
        links: [
          { to: "/services/website-maintenance", label: "Website maintenance and support" },
          { to: "/services/ecommerce-development", label: "E-commerce development" },
          { to: "/blog/woocommerce-maintenance-small-business-store", label: "WooCommerce maintenance for a small store" },
        ],
      },
    ],
    process: [
      { title: "Audit", body: "Review hosting, theme, page builder, plugins, content, users, forms, performance, and update risks." },
      { title: "Plan", body: "Choose the page system and the smallest dependable set of plugins and integrations." },
      { title: "Implement", body: "Build or repair templates, content, forms, responsive behaviour, and editor workflows on a safe copy where possible." },
      { title: "Launch", body: "Verify backups, redirects, indexing, forms, and analytics readiness, then hand over with notes." },
    ],
    clientProvides: [
      "An administrator login for WordPress, and hosting access where changes need it",
      "Details of any paid theme, Elementor Pro, or plugin licences you already hold",
      "The pages and content that must be kept, and anything that can be retired",
      "The names of the people who will edit the site after launch",
      "Approval before any plugin is removed or replaced",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["starter", "growth", "maintenance"],
      builder: ["wordpress"],
      lead: "A new WordPress website follows the published website plans. Fixes and small improvements to an existing site are billed for approved time at the maintenance rate.",
      note: "Hosting, domains, premium themes, Elementor Pro, and paid plugins are separate unless written into the quote.",
    },
    technologies: ["WordPress", "Elementor", "Block editor", "PHP-aware theming", "HTML", "CSS", "JavaScript"],
    relatedProjects: ["aimze-salon", "canstem-education", "dazzling-smile-dental"],
    relatedServices: ["website-maintenance", "website-redesign", "small-business-websites", "ecommerce-development"],
    guideSlug: "wordpress-vs-react-business-website",
    guides: [
      { slug: "wordpress-plugin-audit-small-business", label: "How to audit WordPress plugins" },
      { slug: "wordpress-vs-react-business-website", label: "WordPress vs React for a business website" },
      { slug: "website-backup-recovery-plan-small-business", label: "Website backup and recovery plan" },
      { slug: "woocommerce-maintenance-small-business-store", label: "Maintaining a WooCommerce store" },
    ],
    faq: [
      { question: "Does MSPixelPulse build new WordPress websites?", answer: "Yes. MSPixelPulse can plan and build responsive WordPress websites when a content-management workflow is a good fit for the project." },
      { question: "Do you work on Elementor websites?", answer: "Yes. MSPixelPulse fixes and improves existing Elementor sites, rebuilds messy pages into reusable Elementor templates, and shows your team how to edit them safely. If a different approach would be simpler to maintain, you will be told before any work is quoted." },
      { question: "Can MSPixelPulse improve an existing WordPress site?", answer: "Yes. Existing work can include content structure, responsive layout, usability, performance basics, plugin review, forms, search setup, and maintenance planning." },
      { question: "How much does a WordPress website cost in Canada?", answer: "With MSPixelPulse, a WordPress website starts from $2,000 CAD for a Starter site of up to five core pages and from $3,000 CAD for a Growth site of up to ten. Small fixes to an existing site are billed at $25 CAD per hour for approved time. Your written quote confirms the price." },
      { question: "Is every WordPress plugin included?", answer: "No. Paid themes, plugins, subscriptions, hosting, and third-party services are included only when they are listed in the agreed scope or quote." },
      { question: "Will I be able to edit the site myself?", answer: "Yes. That is the main reason to choose WordPress. Pages are built from reusable templates, and you receive a walkthrough and short notes covering routine edits such as text, images, new pages, and blog posts." },
      { question: "Should I move from WordPress to something else?", answer: "Only if WordPress is the cause of the problem. A slow or fragile site is more often caused by its theme, plugins, or hosting than by WordPress itself. MSPixelPulse reviews the site first and recommends a move only when it would clearly reduce cost or risk." },
    ],
  },
  {
    slug: "react-development",
    group: "systems",
    name: "React Development",
    shortName: "React development",
    category: "Development",
    platforms: ["React"],
    iconKey: "react",
    image: "/projects/mockups/savora-kitchen-table.webp",
    imageAlt: "SAVORA Kitchen and Table agency demo storefront, a React application, shown on desktop and mobile",
    heroProjects: ["nexus-education-private-school", "unity-and-hope-home-care"],
    catalogueDescription: "Reusable React and Vite interfaces for routed websites, custom interactions, portals, and application-style experiences.",
    tags: ["React Router", "Reusable UI", "API integration"],
    keywords: ["Vite", "single-page application", "frontend", "Framer Motion", "JavaScript"],
    lastModified: "2026-12-12",
    primaryIntent: "React developer Toronto",
    seoTitle: "React Developer Toronto | Custom Web Development | MSPixelPulse",
    metaDescription:
      "React development in Toronto for responsive Vite websites, reusable interfaces, portals, API-connected workflows, accessibility, and production QA.",
    eyebrow: "React development",
    headline: "React development for Toronto teams building custom web experiences.",
    summary:
      "MSPixelPulse develops reusable React interfaces for websites and web applications that need custom interactions, structured routes, API connections, or application-like workflows.",
    intro:
      "React is a strong fit when the interface has reusable stateful components, custom workflows, or data from an API. It is not automatically the right choice for every brochure website, so the platform decision is tied to editing needs, complexity, performance, and long-term ownership.",
    audience: [
      "Organizations building a custom website or web application interface",
      "Teams that need dashboards, portals, filters, forms, or API-connected views",
      "Projects that need a maintainable component and route system",
    ],
    problems: [
      { title: "The same pattern is rebuilt on every page", body: "Cards, tables, forms, and filters are copied rather than shared, so a small change has to be made in many places." },
      { title: "Loading and error states confuse people", body: "The interface shows stale data, an empty screen, or a vague failure instead of saying what happened and what to do next." },
      { title: "A site builder has reached its limit", body: "The project needs custom interactions, a large data-driven catalogue, or a sign-in area that a conventional builder cannot provide." },
      { title: "A React site is invisible to search", body: "Public routes ship without unique metadata or meaningful initial HTML, so search engines and link previews see very little." },
    ],
    deliverables: [
      { title: "Component and route architecture", body: "A clear structure for pages, shared components, and data, so the interface stays consistent as it grows." },
      { title: "Responsive, accessible interface states", body: "Layouts and controls that work with touch, keyboard, and assistive technology, including focus and reduced-motion behaviour." },
      { title: "Complete data states", body: "Loading, empty, success, and error handling for every agreed data flow." },
      { title: "API integration through approved boundaries", body: "Requests go through an agreed API. Secrets and privileged credentials stay on the server." },
      { title: "Search-ready public routes", body: "Unique titles, descriptions, canonical URLs, sitemap coverage, and crawlable content for pages meant to be found." },
      { title: "Verified production build", body: "Checks on deep links, bundle output, responsive behaviour, and deployment configuration before release." },
    ],
    sections: [
      {
        heading: "What this looks like in published work",
        body: "The Nexus Education Private School website is a production React and Vite build with a catalogue of 207 Ontario courses, reusable course routes, discovery tools, and a course cart, kept separate from the school's Moodle learning environment. The Unity & Hope Home Care website is a production React build with accessible mobile navigation and an enquiry workflow connected to a backend.",
        links: [
          { to: "/projects/nexus-education-private-school", label: "Nexus Education Private School case study" },
          { to: "/projects/unity-and-hope-home-care", label: "Unity & Hope Home Care case study" },
        ],
      },
      {
        heading: "Portals and internal tools",
        body: "React is the interface layer MSPixelPulse uses for sign-in areas and staff tools, including its own client, admin, and developer portal. If you are looking for the outcome rather than the framework, start with the page that describes it.",
        links: [
          { to: "/services/client-portal-development", label: "Client portal development" },
          { to: "/services/business-automation", label: "Business process automation" },
        ],
      },
    ],
    process: [
      { title: "Model the interface", body: "Define routes, components, data ownership, and user states before implementation." },
      { title: "Build the system", body: "Create reusable components and predictable state transitions." },
      { title: "Connect safely", body: "Integrate approved APIs without moving secrets or authorization into browser code." },
      { title: "Test the release", body: "Verify build output, deep links, responsive behaviour, accessibility, and production configuration." },
    ],
    clientProvides: [
      "A description of the users, their roles, and the tasks they must complete",
      "API documentation or access to the system the interface will connect to",
      "Existing designs, a design system, or agreement that design is part of the scope",
      "Hosting and deployment preferences, and who owns those accounts",
      "A technical or business contact who can answer questions about data and permissions",
    ],
    timeline: quoteTimeline,
    pricing: {
      builder: ["custom-development"],
      lead: "React interfaces, portals, and application-style projects are custom development. A React marketing website with a defined page count can follow the published website plans.",
      note: "Backend work, hosting, and third-party services are scoped separately and listed in the quote.",
    },
    technologies: ["React", "Vite", "React Router", "JavaScript", "REST APIs", "Framer Motion", "Lucide React"],
    relatedProjects: ["nexus-education-private-school", "unity-and-hope-home-care", "savora-kitchen-table"],
    relatedServices: ["web-development", "client-portal-development", "business-automation", "ui-ux-design"],
    guideSlug: "wordpress-vs-react-business-website",
    guides: [
      { slug: "wordpress-vs-react-business-website", label: "WordPress vs React for a business website" },
      { slug: "interaction-to-next-paint-business-website", label: "Interaction to Next Paint explained" },
      { slug: "small-business-pricing-page-trust", label: "Publishing prices and quote estimators" },
    ],
    faq: [
      { question: "When is React a good choice for a website?", answer: "React can be a good fit for custom interactions, reusable interface systems, portals, dashboards, filters, application-like workflows, and projects connected to an API." },
      { question: "Does a React website still need SEO planning?", answer: "Yes. Public React routes need unique metadata, canonical URLs, crawlable links, useful page content, sitemap coverage, and meaningful initial HTML or another dependable rendering strategy." },
      { question: "Can MSPixelPulse connect React to an existing API?", answer: "Yes, when the API contract and authorization model are approved. Secrets and privileged provider credentials remain on the server rather than in browser code." },
      { question: "Can my team edit content on a React website?", answer: "It depends on how content is stored. Content can live in structured data files, a headless content system, or an API. If non-technical staff need to edit pages often, that is decided at the start, and WordPress may be the better fit." },
      { question: "How is a React project priced?", answer: "Custom development starts from $4,000 CAD plus custom scoping in the pricing builder. The final price depends on the number of views, roles, integrations, and the backend involved, and is confirmed in a written quote." },
      { question: "Do you take over an existing React codebase?", answer: "Yes, after a review. MSPixelPulse looks at the structure, dependencies, build, and deployment first, then tells you what can be improved in place and what would be risky to change." },
    ],
  },
  {
    slug: "ui-ux-design",
    group: "care",
    name: "UX/UI Design",
    shortName: "UX/UI design",
    category: "Design",
    platforms: ["Platform-independent"],
    iconKey: "ux",
    image: "/services/ui-ux-design.webp",
    imageAlt: "Designer refining a professional user interface on a large monitor",
    heroProjects: ["unity-and-hope-home-care", "nexus-education-private-school"],
    catalogueDescription: "UX reviews, user flows, navigation, forms, and interface systems made easier to understand across devices and input methods.",
    tags: ["UX review", "User flows", "Interface systems"],
    keywords: ["UX audit", "usability", "prototyping", "interaction design", "WCAG"],
    lastModified: "2026-12-12",
    primaryIntent: "UX UI design Toronto",
    seoTitle: "UX/UI Design Toronto for Websites & Web Apps | MSPixelPulse",
    metaDescription:
      "UX/UI design in Toronto for websites and web apps: UX reviews, information architecture, responsive interfaces, accessible flows, forms, and design systems.",
    eyebrow: "UX/UI design",
    headline: "UX/UI design for Toronto websites and web applications.",
    summary:
      "MSPixelPulse improves how website and application interfaces are organized, understood, and used across phones, tablets, desktops, keyboards, and assistive technology.",
    intro:
      "UX work focuses on what people need to understand and complete. UI work turns that structure into consistent components, hierarchy, spacing, colour, typography, and feedback. The two are reviewed together so visual polish does not hide usability problems.",
    audience: [
      "Businesses with confusing navigation, forms, or service journeys",
      "Product teams that need a reusable responsive interface system",
      "Organizations preparing a website, portal, or dashboard redesign",
    ],
    problems: [
      { title: "People do not know where to start", body: "The first screen offers several competing actions, or none, so visitors leave without taking the step you wanted." },
      { title: "Forms are abandoned halfway", body: "Fields are unclear, errors appear late, or the form asks for more than a first enquiry needs." },
      { title: "Controls depend on hover or colour", body: "Menus, status labels, and links fail on touch screens or for people who cannot distinguish the colours." },
      { title: "Each screen behaves differently", body: "Components were designed one at a time, so the same action looks and works differently across the product." },
    ],
    deliverables: [
      { title: "Information architecture and task flows", body: "A map of the tasks people come to complete and the shortest sensible path through each one." },
      { title: "Wireframes or representative layouts", body: "Low-detail layouts for key screens on phone and desktop, used to agree structure before visual design." },
      { title: "Component and state guidance", body: "Reusable patterns with their default, hover, focus, error, loading, and empty states defined." },
      { title: "Accessibility review", body: "Keyboard use, focus order, labels, contrast, touch-target size, and error feedback checked on the agreed screens." },
      { title: "Content and microcopy notes", body: "Clearer button labels, field hints, and error messages written in plain language." },
      { title: "Design QA during the build", body: "A check that the implemented interface matches the agreed design and behaves properly on real devices." },
    ],
    sections: [
      {
        heading: "A UX review without a rebuild",
        body: "You do not need a redesign to find out what is wrong. A scoped UX review looks at an existing website, portal, or application and returns a prioritized list of problems with a suggested fix for each.",
        bullets: [
          "Agreed pages or flows are reviewed on phone and desktop, with keyboard and screen-reader spot checks",
          "Findings are ranked by how much they block people, not by how easy they are to fix",
          "Each finding includes a screenshot, the reason it matters, and a practical recommendation",
          "You can act on the list with your own developer or ask MSPixelPulse to quote the fixes",
        ],
        links: [
          { to: "/free-website-audit", label: "Run a free website audit first" },
          { to: "/services/website-accessibility", label: "Website accessibility audits" },
        ],
      },
      {
        heading: "Where interface work connects",
        body: "Interface design is rarely the whole project. It usually leads into a redesign, a custom website design, or a portal build, and those pages describe the full scope.",
        links: [
          { to: "/services/website-redesign", label: "Website redesign" },
          { to: "/services/website-design", label: "Custom website design" },
          { to: "/services/client-portal-development", label: "Client portal development" },
        ],
      },
    ],
    process: [
      { title: "Understand", body: "Identify users, tasks, constraints, content, and evidence rather than guessing at behaviour." },
      { title: "Simplify", body: "Remove avoidable steps and organize information around decisions people need to make." },
      { title: "Systemize", body: "Define reusable interface patterns, responsive rules, and accessible states." },
      { title: "Validate", body: "Review representative tasks with keyboard, mobile, content, and error-state checks." },
    ],
    clientProvides: [
      "Access to the website or application, including a test login for private areas",
      "The three or four tasks that matter most to your users and to your business",
      "Any analytics, support messages, or customer feedback you already have",
      "Existing brand guidelines or design files",
      "A person who knows the product and can answer questions about how it is used",
    ],
    timeline: quoteTimeline,
    pricing: {
      lead: "UX reviews and interface design are quoted after a scope call, because the price depends on how many screens and flows are covered.",
      note: "Interface design is already included in every published website plan, so a new website does not need a separate UX quote.",
    },
    technologies: ["Information architecture", "Responsive UI", "Design systems", "WCAG 2.2 AA review", "React", "WordPress"],
    relatedProjects: ["unity-and-hope-home-care", "nexus-education-private-school", "ms-pixelpulse-wellness-studio"],
    relatedServices: ["website-accessibility", "website-redesign", "website-design", "react-development"],
    guideSlug: "mobile-friendly-website-design-local-businesses",
    guides: [
      { slug: "mobile-friendly-website-design-local-businesses", label: "Mobile-friendly design for local businesses" },
      { slug: "contact-form-conversion-lead-quality", label: "Contact forms that bring better enquiries" },
      { slug: "service-page-content-strategy-local-business", label: "Service pages that bring qualified enquiries" },
      { slug: "website-navigation-small-business-ux", label: "Planning website navigation" },
      { slug: "keyboard-accessible-mobile-menu-checklist", label: "Keyboard-accessible mobile menus" },
      { slug: "small-business-pricing-page-trust", label: "Publishing prices buyers trust" },
    ],
    faq: [
      { question: "What is the difference between UX and UI design?", answer: "UX design focuses on structure, tasks, content, and ease of use. UI design focuses on the visual and interactive component system that communicates that structure." },
      { question: "Can MSPixelPulse review an interface without rebuilding it?", answer: "Yes. A scoped review can identify navigation, content hierarchy, form, accessibility, responsive, and interaction issues before development decisions are made." },
      { question: "What do I receive from a UX review?", answer: "A prioritized list of findings for the agreed pages or flows. Each finding has a screenshot, an explanation of why it matters, and a recommended fix, so the list can be handed to any developer." },
      { question: "Does UX/UI work include accessibility?", answer: "Accessibility is considered throughout structure and interface work, including semantics, keyboard use, focus, labels, contrast, touch targets, error feedback, and reduced motion where applicable." },
      { question: "How much does a UX review cost?", answer: "MSPixelPulse does not publish a fixed price for UX reviews. The cost depends on the number of pages, flows, and roles covered, and is quoted after a short scope call." },
      { question: "Do you test with real users?", answer: "User testing can be included when you can provide access to real customers, learners, or staff. Otherwise the review uses expert evaluation, your analytics, and existing feedback. The quote states which method applies." },
    ],
  },
  {
    slug: "small-business-websites",
    group: "websites",
    name: "Small Business Websites",
    shortName: "Small-business websites",
    category: "Business Websites",
    platforms: ["React", "WordPress"],
    iconKey: "business",
    image: "/projects/mockups/aimze-studio.webp",
    imageAlt: "Aimze Studio Salon and Spa website, a founder freelance project, shown in desktop and mobile frames",
    heroProjects: ["aimze-salon", "unity-and-hope-home-care"],
    catalogueDescription: "Affordable website packages for local service businesses, with published starting prices and a free demo before you commit.",
    tags: ["Published packages", "Lead generation", "Mobile-first"],
    keywords: ["small business website packages", "affordable web design", "local SEO", "contact forms", "Toronto"],
    lastModified: "2026-12-29",
    primaryIntent: "small business web design Toronto",
    seoTitle: "Small Business Web Design Toronto | Packages & Prices | MSPixelPulse",
    metaDescription:
      "Small business web design in Toronto and the GTA with published packages from $1,000 CAD, mobile-first pages, local search basics, and a free planning demo.",
    eyebrow: "Small-business websites",
    headline: "Affordable small business web design for Toronto and GTA service companies.",
    summary:
      "MSPixelPulse builds practical small-business websites with published starting prices, so you know the range before you call, and a free demo so you can see a direction before you pay.",
    intro:
      "A small-business website does not need unnecessary complexity. It needs accurate service information, a clear service area, useful proof, a dependable way to get in touch, pages that work on a phone, and a platform the owner can realistically maintain.",
    audience: [
      "Local service businesses launching their first professional website",
      "Owners replacing a dated, do-it-yourself, or mobile-unfriendly site",
      "Salons, clinics, trades, home-care providers, consultants, and other owner-run businesses",
    ],
    problems: [
      { title: "Customers cannot tell what you do or where", body: "The homepage talks about the business rather than the service, the area served, and the next step." },
      { title: "The site is hard to use on a phone", body: "Most local searches happen on mobile, and a site built for desktop loses those visitors first." },
      { title: "Enquiries arrive incomplete, or not at all", body: "The contact form is hard to find, asks the wrong questions, or sends messages nobody sees." },
      { title: "Quotes are impossible to compare", body: "One quote is a few hundred dollars and the next is five figures, with no explanation of what is included." },
    ],
    deliverables: [
      { title: "A focused set of pages", body: "Homepage, services, about, and contact as a minimum, with more service or location pages in the larger packages." },
      { title: "Mobile-first layouts", body: "Navigation, buttons, forms, and text sized for a phone first and scaled up for larger screens." },
      { title: "A clear enquiry path", body: "Click-to-call, a short enquiry form, and messaging options placed where people look for them." },
      { title: "Local search basics", body: "Unique page titles and descriptions, a sitemap, structured business information, and honest service-area wording." },
      { title: "Trust content", body: "Space for real photos, reviews you are entitled to publish, credentials, policies, and answers to common questions." },
      { title: "Launch and handoff", body: "Pre-launch checks, a walkthrough of how to make routine changes, and a list of the accounts you own." },
    ],
    sections: [
      {
        heading: "Web design packages for Toronto and Ontario small businesses",
        body: "The three core packages differ mainly in page count. All include custom design, responsive layouts, an enquiry form, basic search setup, and launch support. Prices are starting prices in CAD, before tax. Hosting, your domain and paid tools are separate.",
        bullets: [
          "One-Page Website, from $1,000: one page with up to six sections, for a new offer, a personal brand, or a single service",
          "Starter Business Website, from $2,000: up to five core pages, for a service business that needs services, about, and contact pages",
          "Growth Website, from $3,000: up to ten core pages, for more services, locations, or customer journeys",
        ],
        links: [
          { to: "/pricing", label: "Compare packages and build an estimate" },
          { to: "/blog/small-business-website-cost-canada", label: "What a small-business website costs in Canada" },
          { to: "/blog/small-business-website-2026-planning-guide", label: "Plan your pages before choosing a package" },
        ],
      },
      {
        heading: "What makes a website affordable",
        body: "The cheapest quote is rarely the cheapest website. Costs you can control are page count, how ready your text and photos are, and how many custom features you ask for. Costs to ask every provider about are hosting, the domain, paid plugins, and what happens when you want a change after launch.",
        bullets: [
          `Optional extras have published prices too, so you can leave them out or add them later: ${planAddons
            .filter((addon) => ["copy-support", "content-migration", "booking", "advanced-forms"].includes(addon.id))
            .map((addon) => `${addon.label.toLowerCase()} $${addon.price.toLocaleString("en-CA")} CAD`)
            .join(", ")}`,
          "Maintenance after launch is billed at $25 CAD per hour for actual approved time, with no monthly subscription required",
        ],
        links: [
          { to: "/blog/small-business-website-features", label: "Features a small-business website needs" },
          { to: "/blog/domain-dns-email-ownership-checklist", label: "Make sure you own your domain and email" },
        ],
      },
      {
        heading: "What a nine-page site can look like",
        body: "NorthStar Home Services is an industry concept MSPixelPulse built for local service businesses, not client work. Its nine pages are Home, About, Services, Areas, Pricing, Reviews, FAQ, Contact and Quote, which is about the size of a Growth Website. A search box and category chips filter 36 service cards, and every price, review and contact detail on it is labelled as sample content.",
        links: [
          { to: "/projects/northstar-home-services", label: "NorthStar Home Services concept" },
        ],
      },
      {
        heading: "When to look at a different service",
        body: "If you already have a website that mostly works, a redesign may cost less than starting again. If you sell products online, the e-commerce page covers stores. If you have several audiences and need a designed brand system, see custom website design. If you want analytics, expanded local SEO and social profiles set up at launch, Digital Launch is your website at its published price plus $650 CAD one-time.",
        links: [
          { to: "/services/website-redesign", label: "Website redesign" },
          { to: "/services/ecommerce-development", label: "E-commerce development" },
          { to: "/services/website-design", label: "Custom website design" },
          { to: "/services/digital-growth-bundles", label: "Digital Launch and the other website and marketing bundles" },
        ],
      },
    ],
    process: [
      { title: "Clarify the offer", body: "Confirm services, customers, service area, proof, contact path, and launch priority." },
      { title: "See a free demo", body: "Review a personalized preview of a possible direction before choosing a package." },
      { title: "Design and build", body: "Create a distinct responsive website around the approved content and brand." },
      { title: "Launch and maintain", body: "Check the site, forms, search files, and analytics readiness, then agree how updates will be handled." },
    ],
    clientProvides: [
      "Your business name, logo, and the services you want to be known for",
      "The towns or areas you actually serve",
      "Text for your services, or notes that copywriting support can be built from",
      "Real photos of your work, team, or premises where you have them",
      "Your domain login, or agreement to register one in your own name",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["one-page", "starter", "growth"],
      planDetails: true,
      lead: "These are the published starting prices. Your quote confirms the pages, revisions, exclusions, and final price before work begins.",
      note: "All prices are in CAD and exclude applicable tax. Hosting, domains, and paid tools are separate unless written into the quote.",
    },
    technologies: ["WordPress", "React", "Responsive design", "Local SEO structure", "Accessible forms", "Analytics readiness"],
    relatedProjects: ["aimze-salon", "unity-and-hope-home-care", "dazzling-smile-dental"],
    relatedServices: ["website-design", "wordpress-development", "website-maintenance", "website-seo"],
    guideSlug: "small-business-website-cost-canada",
    guides: [
      { slug: "small-business-website-cost-canada", label: "What a small-business website costs in Canada" },
      { slug: "free-website-demo-before-you-pay", label: "How the free website demo works" },
      { slug: "small-business-website-2026-planning-guide", label: "Small-business website planning guide" },
      { slug: "affordable-website-design-brampton-budget-guide", label: "Affordable web design in Brampton, budget by budget" },
    ],
    faq: [
      { question: "How much does a small-business website cost?", answer: "MSPixelPulse publishes starting prices: from $1,000 CAD for a one-page website, from $2,000 CAD for a Starter site of up to five core pages, and from $3,000 CAD for a Growth site of up to ten. Page count, content readiness, and custom features change the final price, which is confirmed in a written quote." },
      { question: "What is included in a small-business website package?", answer: "Every package includes custom design, phone, tablet, and desktop layouts, an enquiry form, basic technical SEO setup, and build, launch, and handoff checks. The package sets the page count, and your quote states the revision rounds." },
      { question: "Are there monthly fees?", answer: "The published website plans are project prices, not monthly subscriptions. You pay your own hosting and domain providers, and any maintenance you approve is billed at $25 CAD per hour for actual time." },
      { question: "Can I see what my website might look like before I pay?", answer: "Yes. You can request a free personalized demo. It is a planning preview that shows a possible direction, not a finished website. Scope, revisions, hosting, and timeline are confirmed before production work." },
      { question: "Does MSPixelPulse build websites for small businesses?", answer: "Yes. Small-business websites are a primary MSPixelPulse service, including new websites, redesigns, WordPress or React builds, service pages, forms, search setup, and ongoing support." },
      { question: "Where does MSPixelPulse provide small-business website services?", answer: "MSPixelPulse serves businesses in Toronto, Brampton, Mississauga, the Greater Toronto Area, Ontario, and remote clients across Canada." },
      { question: "Will my website show up on Google?", answer: "The build includes the foundations search engines need: crawlable pages, unique titles, a sitemap, and structured business information. Rankings cannot be guaranteed, because they also depend on competition, reviews, your Google Business Profile, and time." },
      { question: "Can I update the website myself?", answer: "Yes, if that is agreed at the start. A WordPress build lets you edit pages and posts yourself, and you receive a walkthrough at handoff. If you would rather not, updates can be requested at the published hourly rate." },
    ],
  },
  {
    slug: "website-redesign",
    group: "websites",
    name: "Website Redesign",
    shortName: "Website redesign",
    category: "Optimization",
    platforms: ["React", "WordPress"],
    iconKey: "redesign",
    image: "/projects/mockups/unity-and-hope-home-care.webp",
    imageAlt: "Unity and Hope Home Care website, live client work, shown in desktop and mobile layouts",
    heroProjects: ["unity-and-hope-home-care", "canstem-education"],
    catalogueDescription: "Focused redesigns that improve structure, mobile UX, accessibility, and performance while protecting useful content and URLs.",
    tags: ["SEO migration", "UX refresh", "Launch QA"],
    keywords: ["website redesign cost", "content audit", "responsive redesign", "redirects", "accessibility"],
    lastModified: "2026-12-15",
    primaryIntent: "website redesign Toronto",
    seoTitle: "Website Redesign Toronto | UX, SEO & Mobile | MSPixelPulse",
    metaDescription:
      "Website redesign services in Toronto for clearer content, mobile UX, accessibility, performance, SEO preservation, redirects, and launch QA.",
    eyebrow: "Website redesign",
    headline: "Website redesign for Toronto businesses with outdated or difficult sites.",
    summary:
      "MSPixelPulse redesigns websites that have become difficult to understand, use, update, or trust, while protecting valuable content, URLs, and working functionality.",
    intro:
      "A redesign should solve specific problems rather than replace everything by default. The work begins with the current site, its search-visible URLs, its content, analytics evidence when available, technical constraints, and the customer journeys that must survive the change.",
    audience: [
      "Businesses with dated or inconsistent public websites",
      "Organizations with mobile, accessibility, navigation, or performance issues",
      "Teams preparing a platform migration or major content restructure",
    ],
    problems: [
      { title: "The site looks older than the business", body: "The design, photos, and wording no longer match the quality of the work you do today." },
      { title: "It was never designed for phones", body: "Text is small, buttons are hard to tap, and the menu hides the pages people need most." },
      { title: "Nobody can update it", body: "The platform, theme, or builder makes small changes slow or risky, so the content has gone stale." },
      { title: "A previous redesign lost traffic", body: "Pages were renamed or removed without redirects, and enquiries from search dropped afterwards." },
    ],
    deliverables: [
      { title: "Current-site review", body: "An inventory of pages, content, forms, links, and technical issues, with a note on what works and should be kept." },
      { title: "Revised structure", body: "A clearer sitemap and page hierarchy built around what customers look for." },
      { title: "Responsive redesign", body: "New layouts and a consistent component system for the agreed pages, designed for phone first." },
      { title: "Search migration plan", body: "A URL map with redirects, preserved titles and descriptions where they perform, canonical tags, and an updated sitemap." },
      { title: "Accessibility and performance improvements", body: "Better contrast, labels, focus, and keyboard use, plus lighter images and fewer blocking scripts." },
      { title: "Before-and-after checks", body: "Regression checks on forms, links, redirects, and key journeys before and after launch." },
    ],
    sections: [
      {
        heading: "Redesign, refresh, or rebuild?",
        body: "These are three different jobs with three different costs. Deciding which one you need is the first deliverable.",
        bullets: [
          "Refresh: the structure works, but text, photos, or a few pages need updating. This is small approved work",
          "Focused redesign: selected pages or templates are redesigned and the rest of the site stays",
          "Rebuild: the platform or structure is the problem, so the site is planned again as a new website",
        ],
        links: [
          { to: "/blog/website-redesign-vs-content-refresh", label: "Redesign or content refresh?" },
          { to: "/blog/website-redesign-checklist-small-business", label: "Website redesign checklist" },
        ],
      },
      {
        heading: "Start with a free website audit",
        body: "Before deciding how much to change, the free website audit reads one page of your current site, once, before JavaScript runs, and reports what it finds in five groups. It is not a crawl of the whole site or a full accessibility review, but it gives the first conversation something concrete to work from.",
        bullets: AUDIT_GROUPS.map((group) => group.label),
        links: [
          { to: "/free-website-audit", label: "Run a free website audit" },
        ],
      },
      {
        heading: "What the published redesign price means",
        body: "Focused redesign work starts at $400 CAD. That starting point covers a small, clearly bounded redesign, such as a homepage or a key template. It is not the price of rebuilding a whole website. A smaller approved update can cost less at the hourly maintenance rate, and a full multi-page rebuild is scoped like a new website, so the website plans are the better reference.",
        links: [
          { to: "/pricing", label: "See all published prices" },
        ],
      },
      {
        heading: "Protecting search visibility",
        body: "A redesign is the moment a website is most likely to lose search traffic. Every indexable URL is listed before work starts, each one is kept or redirected, and the live site is checked after launch for broken links, missing pages, and changed titles.",
        links: [
          { to: "/blog/website-redesign-seo-migration-plan", label: "SEO migration plan for a redesign" },
          { to: "/blog/website-performance-budget-before-redesign", label: "Set a performance budget before a redesign" },
          { to: "/services/website-seo", label: "Website SEO and search readiness" },
        ],
      },
    ],
    process: [
      { title: "Inventory", body: "Capture current pages, content, forms, links, search signals, integrations, and measurable issues." },
      { title: "Prioritize", body: "Separate redesign needs from content fixes, technical repairs, and optional improvements." },
      { title: "Rebuild carefully", body: "Implement the new system while preserving approved content and working routes." },
      { title: "Migrate and verify", body: "Test redirects, canonicals, metadata, forms, analytics, mobile layouts, and key customer journeys." },
    ],
    clientProvides: [
      "The address of the current website and administrator access to it",
      "Access to Google Search Console and analytics, if they are set up",
      "A list of what frustrates you and your customers about the current site",
      "Content that must stay, content that can go, and anything new to add",
      "Hosting and domain logins, or the contact details of whoever holds them",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["redesign", "maintenance", "growth"],
      lead: "Focused redesign work has a published starting price. Smaller approved updates use the hourly rate, and a full rebuild is quoted against the website plans after the current site is reviewed.",
      note: "A free website audit is a sensible first step: it shows what is wrong before you decide how much to change.",
    },
    technologies: ["Content inventory", "Responsive redesign", "SEO migration", "WordPress", "React", "Accessibility review"],
    relatedProjects: ["unity-and-hope-home-care", "canstem-education", "aimze-salon"],
    relatedWorkHeading: "Published work showing the standards a redesign is built to (none of these is a before-and-after redesign case study)",
    relatedServices: ["ui-ux-design", "wordpress-development", "website-seo", "website-maintenance"],
    guideSlug: "website-redesign-checklist-small-business",
    guides: [
      { slug: "website-redesign-checklist-small-business", label: "Website redesign checklist" },
      { slug: "website-redesign-seo-migration-plan", label: "SEO migration plan for a redesign" },
      { slug: "website-redesign-vs-content-refresh", label: "Redesign or content refresh?" },
      { slug: "website-image-optimization-guide", label: "Image optimization before and after a redesign" },
      { slug: "third-party-script-audit-small-business", label: "Audit scripts before the redesign" },
    ],
    faq: [
      { question: "How much does a website redesign cost?", answer: "Focused redesign work starts at $400 CAD. A smaller approved update may cost less at $25 CAD per hour, and a larger redesign is quoted separately after the current site is reviewed. A full rebuild is scoped like a new website, where published plans start from $2,000 CAD for up to five core pages." },
      { question: "Does a website redesign require a full rebuild?", answer: "Not always. MSPixelPulse first separates content, UX, performance, accessibility, and platform problems so the scope can focus on the changes that provide real value." },
      { question: "How can a redesign protect existing search visibility?", answer: "A redesign should inventory indexable URLs, content, metadata, internal links, analytics, and backlinks, then plan redirects and validate canonicals, sitemap entries, status codes, and source HTML before launch." },
      { question: "Can MSPixelPulse redesign only selected pages?", answer: "Yes. A focused redesign can target the highest-impact templates or customer journeys when the rest of the site remains useful and technically compatible." },
      { question: "How often should a website be redesigned?", answer: "There is no fixed interval. Redesign when the site no longer reflects the business, fails on phones, cannot be updated, or blocks enquiries. If only the content is out of date, a refresh costs less and carries less risk." },
      { question: "Will my website be offline during the redesign?", answer: "Normally not. The redesign is built separately from the live website. The current site stays online until the new version has been checked and you approve the switch." },
      { question: "Can you redesign a site built by someone else?", answer: "Yes. After a review of the platform, theme, plugins, and hosting, MSPixelPulse tells you what can be improved in place and what would be more reliable to rebuild." },
    ],
  },
  {
    slug: "website-maintenance",
    group: "care",
    name: "Website Maintenance & Support",
    shortName: "Website maintenance",
    category: "Support",
    platforms: ["React", "WordPress"],
    iconKey: "support",
    image: "/services/website-maintenance.webp",
    imageAlt: "Website performance and analytics dashboard displayed on a laptop",
    heroProjects: ["canstem-education", "aimze-salon"],
    catalogueDescription: "Content updates, WordPress updates, speed fixes, and health checks billed only for the time you approve.",
    tags: ["Pay for approved time", "WordPress updates", "Speed fixes"],
    keywords: ["website support and maintenance", "website maintenance Mississauga", "website maintenance cost", "WordPress maintenance", "speed optimization", "backups"],
    lastModified: "2026-12-29",
    primaryIntent: "website maintenance Toronto",
    seoTitle: "Website Maintenance & Support Toronto & GTA | MSPixelPulse",
    metaDescription:
      "Website maintenance for Toronto, Mississauga and GTA businesses at a published $25 CAD per hour: updates, backups, speed fixes, content changes and form checks.",
    eyebrow: "Website support and maintenance",
    headline: "Website maintenance and support for Toronto, Mississauga and GTA businesses.",
    summary:
      "Website maintenance keeps a working site secure, fast and accurate: software and plugin updates, tested backups, form and link checks, speed fixes and content changes. MSPixelPulse provides it remotely for businesses across Toronto, Mississauga, Brampton and the GTA at a published $25 CAD per approved hour, with no monthly contract.",
    intro:
      "Maintenance keeps a working website useful as the business, its content, browsers, and the underlying software change. You get one accountable person for the site, an estimate before each piece of work, and a short report afterwards. Redesigns, new features, paid services and infrastructure work are quoted separately, so the line between support and a new project is always clear.",
    audience: [
      "Businesses that need dependable help after a website launch",
      "WordPress owners managing updates, plugins, content, and forms",
      "Organizations whose previous developer is no longer available",
    ],
    problems: [
      { title: "Small changes take weeks", body: "A new price, staff member, or opening hour waits because nobody is responsible for the website." },
      { title: "Updates have been ignored", body: "WordPress, the theme, and plugins are several versions behind, and each delay makes the eventual update riskier." },
      { title: "The site has become slow", body: "Images, scripts, and plugins have accumulated, and pages now take noticeably longer to appear on a phone." },
      { title: "Nobody knows if the form still works", body: "Enquiries stopped arriving and it is unclear whether the form, the email delivery, or the spam filter is at fault." },
    ],
    deliverables: [
      { title: "Content updates", body: "Agreed changes to text, images, links, prices, hours, staff, and page sections." },
      { title: "WordPress core, theme, and plugin updates", body: "Updates applied with a backup first and a check of key pages afterwards." },
      { title: "Form and link checks", body: "Test submissions through each form and a sweep for broken internal and external links." },
      { title: "Backup confirmation", body: "A check that backups are running, where they are stored, and that one can be restored." },
      { title: "Speed and health review", body: "A look at page weight, image sizes, third-party scripts, and mobile layout on important pages." },
      { title: "A short report", body: "What was changed, what was checked, and anything that needs a separate decision." },
    ],
    sections: [
      {
        heading: "What website maintenance costs in Toronto",
        body: "Many providers sell maintenance as a fixed monthly plan. MSPixelPulse charges one published rate instead, $25 CAD per hour, only for time you approve. These are examples of the arithmetic, not quotes. Each request gets its own estimate first.",
        bullets: [
          "One approved hour, for example new prices, staff changes and a tested contact form: $25 CAD",
          "Three approved hours, for example WordPress and plugin updates with a backup and checks afterwards: three times $25 CAD",
          "A month when nothing needs doing: no maintenance charge",
        ],
        links: [
          { to: "/blog/website-maintenance-plan-buying-guide", label: "Monthly plan or hourly: how to compare" },
          { to: "/pricing", label: "See the published rate" },
        ],
      },
      {
        heading: "If your website is already broken",
        body: "Send the address, what you see, and roughly when it started. A broken contact form, a failed update, a missing page or a login nobody has any more is looked at first for the cause. You then get an estimate for the repair, or a plain explanation if a rebuild would cost you less.",
        bullets: [
          "Do not delete anything or reinstall plugins first: the current state shows what went wrong",
          "Find out who holds your domain, hosting and administrator login, and ask your host whether a recent backup exists",
          "If a past designer has your accounts, start with the ownership guide below",
        ],
        links: [
          { to: "/blog/domain-dns-email-ownership-checklist", label: "Who owns your website and domain?" },
          { to: "/blog/why-website-not-showing-up-on-google", label: "Website not showing up on Google?" },
          { to: "/contact?service=Website%20Maintenance%20%26%20Support&interest=website-maintenance", label: "Describe the problem" },
        ],
      },
      {
        heading: "Remote support for Toronto, Mississauga and GTA businesses",
        body: "MSPixelPulse is an online-first Canadian agency, so maintenance runs remotely wherever your business is. You send a request by email, WhatsApp or the private client portal, receive an estimate, and approve it before any time is spent. Access is shared through your own hosting and WordPress accounts, and removed when you ask.",
        bullets: [
          "Toronto, Mississauga, Brampton and the rest of the GTA, plus clients across Canada",
          "One person who knows your site, instead of a new technician for every ticket",
          "A short written report after each session: what changed, what was checked, what needs a decision",
          "Urgent problems such as a broken contact form are prioritized when you report them",
        ],
        links: [
          { to: "/blog/website-maintenance-small-businesses", label: "What website maintenance includes" },
          { to: "/blog/woocommerce-maintenance-small-business-store", label: "WooCommerce store maintenance" },
          { to: "/web-design-brampton", label: "Web design and support for Brampton businesses" },
        ],
      },
      {
        heading: "How maintenance is billed",
        body: "There is no monthly retainer to sign. Routine maintenance and small updates are billed at $25 CAD per hour for actual approved time. You describe what you need, MSPixelPulse confirms the estimated time, and work starts once you approve it.",
        bullets: [
          "You pay only for approved time",
          "If a request is really a redesign or a new feature, you are told before any time is spent, and it is quoted separately",
          "Hosting, domains, paid plugins, and subscriptions are paid to those providers and are not part of the hourly rate",
          "If you would like recurring checks on a schedule, an ongoing arrangement can be scoped on request",
        ],
        links: [
          { to: "/pricing", label: "See maintenance on the pricing page" },
          { to: "/blog/website-maintenance-plan-buying-guide", label: "How to compare maintenance plans" },
        ],
      },
      {
        heading: "Speed fixes for a slow website",
        body: "A slow site is usually a maintenance problem rather than a reason to rebuild. A speed review measures the important pages, then works through the common causes in order of effect.",
        bullets: [
          "Oversized hero and gallery images",
          "Third-party scripts such as chat widgets, trackers, and embedded feeds",
          "Plugins that load on every page but are used on one",
          "Missing caching, or hosting that is underpowered for the site",
        ],
        links: [
          { to: "/blog/core-web-vitals-small-business-websites", label: "Core Web Vitals for small-business websites" },
          { to: "/blog/third-party-script-audit-small-business", label: "How to audit third-party scripts" },
          { to: "/blog/website-image-optimization-guide", label: "Website image optimization guide" },
          { to: "/blog/interaction-to-next-paint-business-website", label: "Slow taps and menus (INP)" },
          { to: "/blog/website-performance-budget-before-redesign", label: "Setting a performance budget" },
        ],
      },
      {
        heading: "Hourly support or an ongoing plan",
        body: "Most small business sites are well served by paying for approved hours as needs come up. If you want scheduled checks, or maintenance together with SEO, ads and social media under one monthly scope, the Complete Digital Partnership bundle covers that, with a published monthly fee on the bundles page.",
        links: [
          { to: "/pricing", label: "Maintenance on the pricing page" },
          { to: "/services/digital-growth-bundles", label: "Website and digital marketing bundles" },
          { to: "/blog/website-maintenance-plan-buying-guide", label: "Monthly plan or hourly: how to choose" },
        ],
      },
      {
        heading: "Sites MSPixelPulse did not build",
        body: "You do not need to have been a client. For a site built elsewhere, the first piece of approved work is a baseline: what platform it runs on, who holds the hosting and domain, whether backups exist, and what is out of date.",
        links: [
          { to: "/blog/website-backup-recovery-plan-small-business", label: "Website backup and recovery plan" },
          { to: "/blog/website-security-checklist-small-business-canada", label: "Website security checklist" },
        ],
      },
    ],
    process: [
      { title: "Establish the baseline", body: "Document the platform, hosting, access, backups, current issues, and approved update scope." },
      { title: "Prioritize requests", body: "Separate routine maintenance from larger content, design, feature, or infrastructure work." },
      { title: "Update and test", body: "Make the agreed changes and verify affected pages, forms, links, and responsive states." },
      { title: "Report", body: "Record what changed, what was checked, and any follow-up that needs a separate decision." },
    ],
    clientProvides: [
      "Administrator access to the website, and hosting access where updates need it",
      "A clear description of each change, with final text and images",
      "The name of the person who approves work and estimates",
      "Details of any paid plugin, theme, or service licences",
      "Notice of busy periods when changes should be avoided",
    ],
    timeline: "Small approved updates are scheduled when you approve the estimate. Response and completion times are confirmed with each request rather than promised in advance, and urgent problems such as a broken form are prioritized.",
    pricing: {
      plans: ["maintenance"],
      lead: "Maintenance has one published rate, charged for actual approved time. Larger development work is quoted separately.",
      note: "Hosting, domains, paid plugins, subscriptions, and other third-party costs are not included unless written into the quote.",
    },
    technologies: ["WordPress", "React", "Vercel", "Content updates", "Form and link QA", "Performance and accessibility checks"],
    relatedProjects: ["canstem-education", "aimze-salon", "unity-and-hope-home-care"],
    relatedServices: ["wordpress-development", "website-redesign", "website-accessibility", "website-seo"],
    guideSlug: "website-maintenance-small-businesses",
    guides: [
      { slug: "website-maintenance-small-businesses", label: "Website maintenance for small businesses" },
      { slug: "website-maintenance-plan-buying-guide", label: "How to compare maintenance plans" },
      { slug: "wordpress-plugin-audit-small-business", label: "How to audit WordPress plugins" },
      { slug: "woocommerce-maintenance-small-business-store", label: "WooCommerce store maintenance routine" },
    ],
    faq: [
      { question: "What is website support and maintenance?", answer: "Maintenance is the routine work that keeps a site secure and working: software and plugin updates, backups, form and link checks, and speed reviews. Support is help when something needs changing or has gone wrong, such as new content, a broken form or an error message. MSPixelPulse provides both under the same published hourly rate." },
      { question: "Do you provide website maintenance in Toronto and Mississauga?", answer: "Yes. MSPixelPulse is an online-first Canadian agency and maintains websites for businesses in Toronto, Mississauga, Brampton and across the GTA remotely, as well as clients elsewhere in Canada. There is no office visit needed: requests, estimates, approvals and reports are handled by email, WhatsApp, phone or the private client portal." },
      { question: "How much does website maintenance cost per month?", answer: "Maintenance on its own has no fixed monthly fee. Routine maintenance and small updates are billed at $25 CAD per hour for actual approved work, so the monthly cost depends on how much you ask for, and recurring checks can be scheduled on request. If you also want Google Ads and social media handled, the Complete Digital Partnership is $1,825 CAD a month plus $550 setup, plus applicable taxes, and includes 3 hours of website maintenance a month at $25 an hour; ad budgets are paid directly to Google or Meta. Hosting, domains, and paid plugins are paid separately to those providers." },
      { question: "What can website maintenance include?", answer: "Maintenance can include agreed content updates, small layout or image changes, form and link checks, routine website review, WordPress updates, and basic accessibility, performance, or search cleanup." },
      { question: "Are redesigns and new features included in maintenance?", answer: "Not automatically. Full redesigns, complex features, large page additions, e-commerce expansion, custom application work, hosting, and third-party subscriptions require an agreed scope." },
      { question: "Does MSPixelPulse publish maintenance pricing?", answer: "Yes. Routine maintenance and small updates are billed at $25 CAD per hour for actual approved work. Larger development and third-party costs are scoped separately before work begins." },
      { question: "Do you maintain WordPress websites built by another developer?", answer: "Yes. The first approved task is a baseline review of the platform, plugins, hosting, and backups, so both sides know the condition of the site before changes are made." },
      { question: "Can you make my website faster?", answer: "Usually, yes. A speed review identifies the heaviest images, scripts, and plugins on your important pages and fixes them in order of effect. No specific score is promised, because results also depend on hosting and third-party tools you choose to keep." },
      { question: "What happens if an update breaks something?", answer: "Updates are applied after a backup is confirmed, and key pages and forms are checked afterwards. If an update causes a problem, the site can be restored from the backup while the cause is investigated." },
    ],
  },
  {
    slug: "moodle-lms-development",
    group: "education",
    name: "Moodle & LMS Development",
    shortName: "Moodle LMS development",
    category: "Education",
    platforms: ["Moodle"],
    iconKey: "moodle",
    image: "/projects/mockups/nexus-moodle-lms.webp",
    imageAlt: "Illustrative learning portal dashboard shown in desktop and mobile frames, not a capture of a client LMS",
    heroProjects: ["nexus-education-private-school", "nexus-education-private-school-lms"],
    catalogueDescription: "Moodle setup, customization, hosting planning, upgrades, and support for private schools and training organizations in Canada.",
    tags: ["Moodle setup", "Roles and enrolment", "Hosting and upgrades"],
    keywords: ["Moodle developer", "Moodle customization", "Moodle hosting Canada", "learning management system", "online learning"],
    lastModified: "2026-12-29",
    primaryIntent: "Moodle LMS development Canada",
    seoTitle: "Moodle LMS Development & Customization Canada | MSPixelPulse",
    metaDescription:
      "Moodle LMS development and customization for Canadian schools and training providers, from $1,000 CAD: setup, themes, roles, enrolment, upgrades and support.",
    eyebrow: "Moodle LMS development",
    headline: "Moodle LMS development and customization for Canadian schools and training organizations.",
    summary:
      "MSPixelPulse is a Canadian Moodle LMS developer for private schools, online schools and training providers: Moodle implementation, customization, hosting planning, upgrades and ongoing support, delivered remotely across Ontario and Canada. Work starts from $1,000 CAD, confirmed in a written quote.",
    intro:
      "Most small schools do not need an enterprise learning platform or an enterprise partner. They need Moodle installed properly, organized so learners can find their courses, branded to match the school, backed up, and looked after by someone who answers. That is the scope of this service.",
    audience: [
      "Private schools and online schools offering credit or non-credit courses",
      "Training providers, tutoring centres, and professional education teams",
      "Organizations with an existing Moodle site that has become hard to use or maintain",
    ],
    problems: [
      { title: "Learners cannot find their courses", body: "The dashboard is cluttered, course categories are inconsistent, and the first screen after sign-in does not say what to do next." },
      { title: "Enrolment is manual", body: "Staff create accounts and enrol learners one at a time, or keep a spreadsheet beside the LMS to track who paid and who has access." },
      { title: "The site is several versions behind", body: "Upgrades were postponed, plugins are unmaintained, and nobody is sure whether a backup could be restored." },
      { title: "It looks nothing like the school", body: "The default theme and a mismatched public website make the learning platform feel like someone else's product." },
    ],
    deliverables: [
      { title: "Moodle setup or environment review", body: "A new installation on agreed hosting, or a written review of your current site covering version, plugins, performance, and risks." },
      { title: "Course and category structure", body: "Categories, course templates, and naming rules so every course is organized the same way." },
      { title: "Roles and enrolment workflows", body: "Student, teacher, manager, and administrator access configured, with self-enrolment, manual, or cohort methods chosen to fit how you register learners." },
      { title: "Branded, responsive learner experience", body: "Theme configuration, dashboard layout, navigation, and mobile behaviour aligned with your school's identity." },
      { title: "Plugins, email, and integrations", body: "A reviewed plugin list, working email delivery for notifications, and agreed connections such as video meetings or single sign-on." },
      { title: "Backups, upgrades, and documentation", body: "A backup and restore routine that has been tested, an upgrade path, and an administrator guide for your staff." },
    ],
    sections: [
      {
        heading: "What Moodle customization covers",
        body: "Customization here means configuring and extending Moodle so it fits the school, not replacing it with new software. Each item is agreed in the written scope.",
        bullets: [
          "Theme configuration, dashboard layout, navigation and mobile behaviour aligned with your school's identity",
          "Course categories, course templates and naming rules, so every course is organized the same way",
          "Student, teacher, manager and administrator roles, with self-enrolment, manual or cohort enrolment chosen to fit how you register learners",
          "A reviewed plugin list and working email delivery for notifications",
          "Agreed connections such as video meetings or single sign-on",
        ],
        links: [
          { to: "/blog/moodle-customization-vs-custom-learning-platform", label: "Customize Moodle or build a custom platform?" },
        ],
      },
      {
        heading: "Hosting options and Canadian data residency",
        body: "Moodle is open-source software, so you choose where it runs. That choice affects cost, control, and where learner data is stored.",
        bullets: [
          "MoodleCloud: hosting sold by Moodle HQ. It is quick to start and has limits on plugins and customization",
          "Self-hosted Moodle: installed on a server you rent. It gives full control over plugins, themes, backups, and upgrades, and it needs someone to maintain it",
          "Canadian data residency: if your school needs learner records stored in Canada, a self-hosted site can use a provider with a Canadian data-centre region. Confirm your own privacy obligations with your privacy officer or legal adviser",
          "Hosting fees are paid to the hosting provider. They are not part of an MSPixelPulse quote unless written into it",
        ],
        links: [
          { to: "/blog/custom-moodle-lms-development-canada", label: "Planning a Moodle LMS in Canada" },
          { to: "/blog/website-backup-recovery-plan-small-business", label: "Backup and recovery planning" },
        ],
      },
      {
        heading: "Published Moodle work",
        body: "The Nexus Education Private School LMS is a Moodle 4.5 LTS environment built with PHP 8.3, MariaDB, Redis, and Docker Compose, with persistent data, backup and restore procedures, health checks, and migration guidance. It is published as a technical project: the repository is verified and no public LMS address is claimed. The school's public React website is a separate live project.",
        links: [
          { to: "/projects/nexus-education-private-school-lms", label: "Nexus Education LMS technical project" },
          { to: "/projects/nexus-education-private-school", label: "Nexus Education public website" },
        ],
      },
      {
        heading: "Accessibility and the public website",
        body: "Learners use the LMS on phones and with assistive technology, so keyboard access, contrast, and readable course pages are checked as part of the work. The public website that sends learners to the LMS is a separate system with its own page.",
        links: [
          { to: "/services/website-accessibility", label: "Website accessibility audits" },
          { to: "/services/school-websites", label: "School website development" },
          { to: "/services/education-technology", label: "All education technology services" },
        ],
      },
    ],
    process: [
      { title: "Review", body: "Assess the environment, users, courses, hosting, integrations, pain points, and required outcomes." },
      { title: "Plan", body: "Agree the smallest reliable implementation or improvement path before adding complexity." },
      { title: "Configure", body: "Implement the agreed learner, teacher, manager, and administrator workflows on a test copy first." },
      { title: "Validate", body: "Test roles, courses, mobile use, email, backups, and restore before learners are moved across." },
      { title: "Support", body: "Hand over an administrator guide and agree how updates and questions will be handled." },
    ],
    clientProvides: [
      "Administrator access to the existing Moodle site, or a decision on where a new one will be hosted",
      "A list of courses, programs, and terms, and how learners are registered today",
      "The roles your staff need and who holds each one",
      "Logo, colours, and any brand guidelines for the learner interface",
      "Your privacy and data-residency requirements",
      "One staff member who will act as the LMS administrator after handoff",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["moodle", "maintenance"],
      lead: "Moodle and education-portal work has a published starting price. The final price depends on courses, roles, integrations, migration, hosting, and support needs.",
      note: "Moodle itself has no licence fee. Hosting, paid plugins, and third-party services are separate unless written into the quote. MSPixelPulse is an independent service provider and is not affiliated with or endorsed by Moodle HQ.",
    },
    technologies: ["Moodle", "PHP", "MariaDB", "Redis", "Docker", "Responsive theming", "REST APIs"],
    processHeading: "How a Moodle implementation runs",
    relatedProjects: ["nexus-education-private-school-lms", "nexus-education-private-school", "canstem-education"],
    relatedServices: ["education-technology", "school-websites", "client-portal-development", "website-maintenance"],
    guideSlug: "custom-moodle-lms-development-canada",
    guides: [
      { slug: "moodle-4-5-to-5-3-upgrade-plan-small-schools", label: "Moodle 4.5 to 5.3 LTS upgrade plan" },
      { slug: "custom-moodle-lms-development-canada", label: "Planning a Moodle LMS in Canada" },
      { slug: "moodle-lms-setup-private-schools", label: "Moodle LMS setup for private schools" },
      { slug: "moodle-customization-vs-custom-learning-platform", label: "Customize Moodle or build a custom platform?" },
      { slug: "website-backup-recovery-plan-small-business", label: "Backup and recovery planning" },
      { slug: "accessible-website-design-ontario-businesses", label: "Accessible design for Ontario organizations" },
    ],
    faq: [
      { question: "What does a Moodle implementation involve?", answer: "A typical implementation reviews how you register learners and run courses, agrees the hosting, installs and configures Moodle on a test copy, sets up course categories, roles and enrolment, applies your branding, checks email and backups, and hands over an administrator guide before learners are moved across. The written quote lists each step and the timeline." },
      { question: "Can you also build our school's public website?", answer: "Yes. School websites are a separate service with program, admissions and contact journeys, and the public site links clearly to the LMS sign-in. The Nexus Education Private School website is a published live example, and its Moodle environment is published separately as a technical project." },
      { question: "Does MSPixelPulse develop Moodle LMS websites?", answer: "Yes. MSPixelPulse supports Moodle setup, customization, responsive UI, course and role structure, plugins, upgrades, hosting planning, administration, and ongoing technical support." },
      { question: "How much does a Moodle site cost?", answer: "MSPixelPulse Moodle and education-portal work starts from $1,000 CAD. The final price depends on the number of courses, roles, integrations, migration, hosting, and support, and is confirmed in a written quote. Hosting is paid separately to the provider you choose." },
      { question: "Is Moodle free for schools?", answer: "The Moodle software is open source and has no licence fee. A school still pays for hosting, setup, customization, and ongoing administration, either with its own staff or with a service provider." },
      { question: "Moodle, Brightspace, or Google Classroom: which should a small school choose?", answer: "Moodle is open source, can be self-hosted, and suits schools that want control over courses, enrolment, and data. Brightspace is a commercial hosted LMS from D2L, an Ontario company, and suits institutions that want a vendor-managed platform. Google Classroom is a lighter tool for distributing and collecting assignments inside Google Workspace. The right choice depends on budget, staff time, and how much structure your programs need." },
      { question: "Can MSPixelPulse improve an existing Moodle site?", answer: "Yes. Existing environments can be reviewed for usability, roles, course structure, plugins, performance, backups, upgrades, integrations, and administration workflows." },
      { question: "Can Moodle be hosted in Canada?", answer: "Yes. A self-hosted Moodle site can run with a hosting provider that offers a Canadian data-centre region. MSPixelPulse can help plan and configure the environment. Whether you are required to keep data in Canada is a question for your privacy officer or legal adviser." },
      { question: "Does Moodle work include course content creation?", answer: "Course structure and learning activities can be supported, but writing all instructional content, assessments, or policies is included only when it is explicitly part of the agreed scope." },
      { question: "Is MSPixelPulse a Moodle Partner?", answer: "No. MSPixelPulse is an independent service provider and is not affiliated with or endorsed by Moodle HQ. Moodle is an open-source learning platform that any developer can install and customize." },
    ],
  },
  {
    slug: "school-websites",
    group: "education",
    name: "School Website Development",
    shortName: "School websites",
    category: "Education",
    platforms: ["React", "WordPress", "Moodle"],
    iconKey: "school",
    image: "/projects/mockups/canstem-education.webp",
    imageAlt: "CanSTEM Education website, the founder's in-house work, shown in desktop and mobile frames",
    heroProjects: ["nexus-education-private-school", "canstem-education"],
    catalogueDescription: "School and private-school websites for programs, course catalogues, admissions, and a clear route to the learning platform.",
    tags: ["Course catalogues", "Admissions journey", "LMS connection"],
    keywords: ["private school website design", "education website development", "school website cost", "course catalogue", "admissions"],
    lastModified: "2026-12-15",
    primaryIntent: "school website design Ontario",
    seoTitle: "School Website Design Ontario | Private Schools | MSPixelPulse",
    metaDescription:
      "School website design in Ontario for private schools, tutoring centres, and training providers: programs, course catalogues, admissions, and LMS connections.",
    eyebrow: "School websites",
    headline: "School website design for Ontario private schools and training providers.",
    summary:
      "MSPixelPulse builds school websites that help families, learners, and staff find programs, courses, admissions steps, fees, policies, and the way into the learning platform.",
    intro:
      "A school website answers to several audiences at once: a parent comparing schools, a student choosing a course, an adult learner checking prerequisites, and a current student looking for the login. The page system has to serve each of them without burying official information.",
    audience: [
      "Private schools and online schools in Ontario",
      "Tutoring centres, language schools, and career or training colleges",
      "Schools improving course discovery, admissions, or mobile accessibility",
    ],
    problems: [
      { title: "Families cannot find the admissions steps", body: "How to apply, what it costs, and which documents are needed are spread across several pages and PDFs." },
      { title: "The course list is a wall of text", body: "A large catalogue has no search, filters, or consistent course pages, so learners email the office instead." },
      { title: "Public and private content are mixed", body: "Marketing pages, student notices, and learning-platform links share one menu, and nobody is sure which login is which." },
      { title: "Staff cannot keep it current", body: "Term dates, fees, and course details change every year, and each change needs a developer." },
    ],
    deliverables: [
      { title: "Information architecture for every audience", body: "Clear routes for prospective families, new applicants, current students, and staff, starting from the homepage." },
      { title: "Program and course templates", body: "Reusable pages for programs, courses, and outlines, so every course shows the same facts in the same place." },
      { title: "Searchable course catalogue", body: "Search, filters, and summaries for large catalogues, driven by structured course data rather than hand-built pages." },
      { title: "Admissions journey", body: "A step-by-step path from first visit to enquiry, application, or enrolment, with the forms that support it." },
      { title: "Accessible, mobile-first pages", body: "Navigation, forms, tables, and documents checked for keyboard use, contrast, and readable structure." },
      { title: "A clear boundary with the LMS", body: "Obvious sign-in routes for students and staff, with private learning data kept out of the public website." },
    ],
    sections: [
      {
        heading: "The admissions journey",
        body: "Most school websites describe the school well and the next step badly. The admissions journey is planned as a sequence, and each step has one page and one action.",
        bullets: [
          "Discover: who the school is for, programs, accreditation or inspection status you are entitled to state, and fees or how to request them",
          "Compare: course details, schedules, delivery method, and answers to the questions families ask before they call",
          "Enquire: a short form or booking option that reaches a named person or shared inbox",
          "Apply or enrol: requirements, documents, deadlines, and what happens after submission",
        ],
        links: [
          { to: "/services/client-portal-development", label: "Parent and student portals" },
          { to: "/services/business-automation", label: "Enrolment and booking workflows" },
        ],
      },
      {
        heading: "Published school work",
        body: "The Nexus Education Private School website is live client work: a React website with a catalogue of 207 Ontario courses, reusable course and outline routes, discovery tools, and a course cart. The CanSTEM Education Private School website is the founder's in-house work as an employee of that school, not an MSPixelPulse client engagement: a WordPress website organizing programs, credit courses, admissions, student services, and forms.",
        links: [
          { to: "/projects/nexus-education-private-school", label: "Nexus Education Private School case study" },
          { to: "/projects/canstem-education", label: "CanSTEM Education (founder's in-house work)" },
        ],
      },
      {
        heading: "Accessibility rules for Ontario schools",
        body: "Under Ontario's accessibility law, district school boards, public colleges, and publicly funded universities are designated public sector organizations and must make their public websites accessible. A private school or training provider falls under the rules for businesses and non-profits: the website requirement applies at 50 or more employees. Smaller organizations are not covered by that requirement, although an accessible site still serves every family that visits it. The standard is WCAG 2.0 Level AA. This is general information, not legal advice.",
        links: [
          { to: "/services/website-accessibility", label: "AODA and WCAG accessibility audits" },
          { to: "/blog/aoda-wcag-website-procurement-checklist", label: "AODA and WCAG procurement checklist" },
        ],
      },
    ],
    process: [
      { title: "Map audiences", body: "Identify the needs of prospective families, current students, staff, and administrators." },
      { title: "Structure information", body: "Organize programs, courses, admissions, policies, news, and contact routes." },
      { title: "Build reusable pages", body: "Create accessible responsive templates and the content or data workflow behind them." },
      { title: "Verify boundaries", body: "Test public discovery, forms, course routes, mobile navigation, and the separation from private LMS data." },
    ],
    clientProvides: [
      "Your program and course list, ideally as a spreadsheet, with codes, descriptions, and prerequisites",
      "Admissions steps, fees or fee policy, term dates, and required documents",
      "Official statements you are entitled to publish, such as inspection or accreditation details",
      "Policies, handbooks, and forms that must be available to families",
      "Photography you have permission to use, especially where students appear",
      "The address of your learning platform and who administers it",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["starter", "growth", "moodle"],
      lead: "A small school or tutoring-centre website can follow the published website plans. A large course catalogue, enrolment workflow, or portal is quoted after a scope call.",
      note: "Moodle and education-portal work is priced separately from the public website.",
    },
    technologies: ["React", "WordPress", "Moodle", "Structured course data", "Accessible responsive design", "Search and filtering"],
    relatedProjects: ["nexus-education-private-school", "canstem-education", "nexus-education-private-school-lms"],
    relatedServices: ["education-technology", "moodle-lms-development", "website-accessibility", "client-portal-development"],
    guideSlug: "aoda-wcag-website-procurement-checklist",
    guides: [
      { slug: "aoda-wcag-website-procurement-checklist", label: "AODA and WCAG procurement checklist" },
      { slug: "private-school-website-cost-canada", label: "What a private school website costs in Canada" },
      { slug: "online-enrolment-systems-private-schools", label: "Online enrolment systems for private schools" },
      { slug: "school-website-accessibility-performance-ontario", label: "AODA and WCAG essentials for Ontario school websites" },
      { slug: "digital-marketing-private-schools-ontario", label: "Digital marketing for Ontario private schools" },
      { slug: "custom-moodle-lms-development-canada", label: "Planning a Moodle LMS in Canada" },
    ],
    faq: [
      { question: "How much is a school website?", answer: "A small school or tutoring-centre website can start from the published plans: from $2,000 CAD for up to five core pages or from $3,000 CAD for up to ten. A school with a large course catalogue, enrolment forms, or a portal is quoted after a scope call, because the catalogue and workflows drive the cost." },
      { question: "Does MSPixelPulse build websites for schools?", answer: "Yes. MSPixelPulse builds and supports public school websites, course and program discovery experiences, admissions-focused pages, and separate Moodle LMS environments." },
      { question: "Can a school website include a large course catalogue?", answer: "Yes. Course data can use reusable routes, filtering, summaries, and structured content. The data source and update workflow are confirmed before implementation." },
      { question: "Should a public school website and LMS be the same system?", answer: "They can be connected, but public marketing and admissions content should remain clearly separated from authenticated learner, teacher, and administration workflows." },
      { question: "Does a private school website have to meet AODA?", answer: "In Ontario, the website accessibility requirement applies to designated public sector organizations and to businesses and non-profits with 50 or more employees. A private school below that size is not covered by the website requirement, although meeting WCAG 2.0 Level AA is still good practice. This is general information from ontario.ca, not legal advice." },
      { question: "Can our staff update courses and term dates themselves?", answer: "Yes, when that is planned from the start. Course and program information can live in a content-managed system or a structured data file with a documented update routine, so yearly changes do not need a rebuild." },
      { question: "Do you work with tutoring centres and training colleges?", answer: "Yes. The same approach applies to tutoring centres, language schools, and career or training colleges: clear programs, schedules, fees, an enquiry or booking path, and a route into the learning platform where one exists." },
    ],
  },
  {
    slug: "ecommerce-development",
    group: "websites",
    name: "E-commerce Website Development",
    shortName: "E-commerce development",
    category: "Development",
    platforms: ["WordPress", "React", "Platform-independent"],
    iconKey: "ecommerce",
    image: "/projects/mockups/bloom-by-maryam-flower-boutique.webp",
    imageAlt: "Responsive flower boutique storefront showing product discovery and online shopping flows",
    heroProjects: ["bloom-by-maryam-flower-boutique", "yemi-hair-affordables"],
    catalogueDescription: "Conversion-focused online stores with clear products, mobile checkout paths, payment integrations, and practical launch support.",
    tags: ["Online stores", "Product UX", "Checkout planning"],
    keywords: ["e-commerce", "online store", "WooCommerce", "shopping cart", "payments"],
    lastModified: "2026-12-12",
    primaryIntent: "ecommerce website development Toronto",
    seoTitle: "E-commerce Website Development Toronto | MSPixelPulse",
    metaDescription:
      "E-commerce website development in Toronto and the GTA, including product UX, mobile shopping, payments, search foundations, and launch QA.",
    eyebrow: "E-commerce development",
    headline: "E-commerce website development for Toronto and GTA retailers.",
    summary:
      "MSPixelPulse plans and builds responsive e-commerce websites for businesses serving Brampton, Toronto, the GTA, and customers across Canada.",
    intro:
      "An online store has to make products easy to understand, reduce friction between discovery and checkout, and give the business a manageable operating workflow. The platform and scope are selected around catalogue size, payments, shipping, taxes, content ownership, integrations, and post-launch support.",
    audience: [
      "Retailers and product businesses preparing to sell online",
      "Businesses replacing a difficult or dated online store",
      "Service brands adding a focused product, gift-card, or paid-resource experience",
    ],
    problems: [
      { title: "Products are hard to compare on a phone", body: "Small photos, missing sizes or options, and long pages make shoppers give up before the cart." },
      { title: "Checkout adds doubt", body: "Shipping costs, taxes, and return terms appear late, or the checkout asks for an account before a first purchase." },
      { title: "Orders are handled by hand", body: "Stock, order emails, and fulfilment live in different places, so each order needs manual checking." },
      { title: "The platform was chosen first", body: "The store was built on a platform before anyone asked how many products, variants, and integrations it needed to handle." },
    ],
    deliverables: [
      { title: "Store structure", body: "Categories, collections, filters, and product information organized around how customers shop." },
      { title: "Product pages", body: "Photos, options, pricing, availability, delivery details, and trust information in a consistent layout." },
      { title: "Cart and checkout journey", body: "A short, clear path with costs shown early and guest checkout where the platform allows it." },
      { title: "Payments, shipping, and tax setup", body: "Configuration of the providers you have chosen and approved, tested with representative orders." },
      { title: "Search foundations", body: "Crawlable category and product pages, metadata, product structured data, and image guidance." },
      { title: "Owner handoff", body: "A walkthrough of adding products, handling orders, issuing refunds, and updating content." },
    ],
    sections: [
      {
        heading: "Choosing a store platform in Canada",
        body: "The right platform depends on your catalogue, who will run the store, and what it must connect to. WooCommerce suits businesses that already use WordPress and want control. A hosted platform suits owners who would rather not manage updates. A custom React storefront suits unusual catalogues or ordering flows.",
        links: [
          { to: "/blog/ecommerce-platform-choice-canada", label: "Shopify vs WooCommerce vs a custom store" },
        ],
      },
      {
        heading: "About the published store examples",
        body: "The store projects shown on this page are labelled demos and concepts. They show product discovery, cart, and ordering interfaces built by MSPixelPulse. They are not presented as client stores, and demo checkouts take no real payments.",
        links: [
          { to: "/blog/checkout-trust-canadian-online-store", label: "Checkout trust for a Canadian online store" },
          { to: "/blog/accessible-online-store-product-cart-checkout", label: "Accessible product, cart, and checkout pages" },
        ],
      },
    ],
    process: [
      { title: "Define the store", body: "Confirm products, variants, customers, fulfilment, payments, taxes, shipping, policies, and ownership." },
      { title: "Design the journey", body: "Plan product discovery, comparison, trust information, cart states, checkout, and post-purchase communication." },
      { title: "Build and connect", body: "Implement the approved storefront and third-party services without exposing private credentials in browser code." },
      { title: "Test the transaction", body: "Verify representative products, devices, payment states, emails, policies, analytics readiness, and launch configuration." },
    ],
    clientProvides: [
      "Your product list with names, prices, options, and stock approach",
      "Product photography, or a plan for producing it",
      "Accounts with the payment and shipping providers you want to use",
      "Shipping zones and rates, tax registration details, and return policy",
      "The person who will process orders day to day",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["ecommerce", "maintenance"],
      lead: "E-commerce websites have a published starting price. Product volume, paid apps, shipping tools, and advanced store workflows are scoped separately.",
      note: "Payment-provider fees, platform plans, premium apps, and product photography are not included unless written into the quote.",
    },
    technologies: ["WooCommerce", "WordPress", "React", "Product catalogues", "Payment integrations", "Responsive commerce UX"],
    relatedProjects: ["bloom-by-maryam-flower-boutique", "yemi-hair-affordables", "savora-kitchen-table"],
    relatedServices: ["wordpress-development", "web-development", "website-maintenance", "website-seo"],
    guideSlug: "ecommerce-platform-choice-canada",
    guides: [
      { slug: "ecommerce-platform-choice-canada", label: "Choosing an e-commerce platform in Canada" },
      { slug: "ecommerce-product-page-schema-checklist", label: "Product page schema checklist" },
      { slug: "woocommerce-maintenance-small-business-store", label: "Keeping a WooCommerce store healthy after launch" },
    ],
    faq: [
      { question: "What type of online store can MSPixelPulse build?", answer: "MSPixelPulse can scope product catalogues, responsive storefronts, WooCommerce work, custom React commerce interfaces, and approved payment or operational integrations. The platform depends on the catalogue, editing, fulfilment, and maintenance needs." },
      { question: "How much does an e-commerce website cost?", answer: "MSPixelPulse e-commerce websites start from $4,000 CAD. Product volume, paid apps, payment fees, shipping tools, and advanced store workflows are scoped separately, and the written quote confirms the final price." },
      { question: "Are payment, shipping, and subscription fees included?", answer: "Not automatically. Payment-provider charges, platform plans, premium apps, shipping services, tax tools, product entry volume, photography, and other third-party costs are included only when written into the agreement." },
      { question: "Does e-commerce development include SEO?", answer: "The build can include crawlable category and product foundations, metadata, internal links, structured content, image guidance, sitemap checks, and performance review. Ongoing search growth and rankings cannot be guaranteed." },
      { question: "Who adds the products?", answer: "That is agreed in the quote. A typical arrangement is that MSPixelPulse sets up the structure and a first group of products, shows you how to add the rest, and can enter more at the hourly rate if you prefer." },
      { question: "Can you add a store to my existing website?", answer: "Often, yes. A WordPress site can usually add WooCommerce. For other platforms, MSPixelPulse reviews the site first and tells you whether adding a store or connecting a separate storefront is the more reliable route." },
    ],
  },
  {
    slug: "website-seo",
    group: "care",
    name: "Website SEO & Search Readiness",
    shortName: "Website SEO",
    category: "Growth",
    platforms: ["Platform-independent"],
    iconKey: "seo",
    image: "/services/website-maintenance.webp",
    imageAlt: "Website review workspace showing technical checks, search content, and performance planning",
    heroProjects: ["unity-and-hope-home-care", "nexus-education-private-school"],
    catalogueDescription: "Technical SEO, local search foundations, content architecture, and AI discovery improvements tied to useful website pages.",
    tags: ["Technical SEO", "Local search", "AI discovery"],
    keywords: ["website SEO", "technical SEO", "local SEO", "search readiness", "structured data"],
    lastModified: "2026-12-12",
    primaryIntent: "website SEO Toronto",
    seoTitle: "Website SEO Toronto | Technical & Local SEO | MSPixelPulse",
    metaDescription:
      "Website SEO in Toronto for technical audits, local search foundations, content architecture, schema, internal links, indexability, and AI discovery.",
    eyebrow: "Website SEO and search readiness",
    headline: "Website SEO for Toronto businesses that need stronger search foundations.",
    summary:
      "MSPixelPulse improves the technical and content foundations that help search engines and people understand a website, with Brampton as a primary local focus and the GTA and Canada as broader service areas.",
    intro:
      "Useful SEO work connects each search intent to the right permanent page, then removes the technical barriers that weaken discovery or trust. This is website-side SEO: structure, content, and technical signals. It does not manufacture locations, reviews, or ranking promises.",
    audience: [
      "Local businesses with useful services that are difficult to find in search",
      "Teams planning a new website, redesign, migration, or content expansion",
      "Organizations that need clearer service, location, project, and guide relationships",
    ],
    problems: [
      { title: "Pages compete with each other", body: "Several pages target the same phrase, or an important service has no page of its own." },
      { title: "Search engines see less than visitors do", body: "Content appears only after scripts run, or titles, canonicals, and sitemaps describe the site inaccurately." },
      { title: "Local relevance is a list of city names", body: "The site repeats place names instead of giving accurate service-area information and real evidence." },
      { title: "Nobody can say what is working", body: "Search Console and analytics are not set up, or reports count visits rather than qualified enquiries." },
    ],
    deliverables: [
      { title: "Technical review", body: "Crawl, indexability, canonical, redirect, sitemap, robots, and metadata checks with a prioritized fix list." },
      { title: "Search-intent and page map", body: "Each important query assigned to one page, with gaps and overlaps identified." },
      { title: "On-page improvements", body: "Titles, descriptions, headings, internal links, and content structure for the agreed pages." },
      { title: "Structured data", body: "Organization, service, FAQ, breadcrumb, and article markup that matches what is visible on the page." },
      { title: "Local search foundations", body: "Factual service-area content and consistent business details across the website." },
      { title: "Measurement setup and a plan", body: "Search Console and consent-aware analytics readiness, plus recommendations for content and external authority work." },
    ],
    sections: [
      {
        heading: "What website SEO does and does not cover",
        body: "MSPixelPulse works on the website itself. That is the part a web studio can do well and verify.",
        bullets: [
          "Covered: site structure, page content, technical signals, structured data, internal links, speed, and measurement",
          "Advised but owned by you: your Google Business Profile, reviews, citations, and local partnerships",
          "Not offered: paid link schemes, fabricated reviews, doorway pages for cities you do not serve, or guaranteed positions",
        ],
        links: [
          { to: "/blog/local-seo-toronto-small-business-guide", label: "Local SEO guide for Toronto small businesses" },
          { to: "/blog/local-seo-audit-gta-small-business", label: "Local SEO audit for GTA businesses" },
          { to: "/blog/service-area-pages-without-doorway-content", label: "Service-area pages without doorway content" },
        ],
      },
      {
        heading: "Search and AI discovery share foundations",
        body: "Clear facts, one focused page per topic, crawlable content, accurate structured data, and honest sourcing help both conventional search and AI-assisted answers. Inclusion or citation in an AI answer is never guaranteed.",
        links: [
          { to: "/blog/ai-search-optimization-small-business-canada", label: "AI search readiness checklist" },
          { to: "/blog/measure-website-and-ad-performance", label: "Measuring search visibility, inquiries and lead quality" },
        ],
      },
    ],
    process: [
      { title: "Audit", body: "Review public routes, rendered content, search directives, metadata, performance, structured data, and current page responsibilities." },
      { title: "Assign intent", body: "Give each important query and customer need one strongest canonical destination." },
      { title: "Improve", body: "Strengthen useful pages, internal links, technical signals, local context, and machine-readable discovery files." },
      { title: "Measure", body: "Verify the release and use Search Console, analytics, and real enquiry quality to guide future iterations." },
    ],
    clientProvides: [
      "Access to Google Search Console and analytics, or permission to set them up",
      "Administrator access to the website",
      "The services and areas you genuinely serve, in priority order",
      "Access to, or details of, your Google Business Profile",
      "Examples of the enquiries you want more of",
    ],
    timeline: "Technical fixes are scoped and scheduled in your quote. Search results change gradually and depend on competition and factors outside the website, so no ranking date is promised.",
    pricing: {
      lead: "Website SEO work is quoted after a scope call, because it depends on the size and condition of the site. Basic technical SEO setup is included in every published website plan.",
      note: "Expanded local SEO setup is a published $300 CAD add-on in the pricing builder for new website projects.",
    },
    technologies: ["Google Search Console", "Schema.org JSON-LD", "XML sitemaps", "Core Web Vitals", "Local SEO", "Content architecture"],
    relatedProjects: ["unity-and-hope-home-care", "nexus-education-private-school", "canstem-education"],
    relatedServices: ["website-redesign", "website-maintenance", "website-accessibility", "small-business-websites"],
    guideSlug: "local-seo-toronto-small-business-guide",
    guides: [
      { slug: "local-seo-toronto-small-business-guide", label: "Local SEO guide for Toronto small businesses" },
      { slug: "local-business-schema-markup-guide", label: "Local business schema markup guide" },
      { slug: "measure-website-and-ad-performance", label: "Measuring SEO with Search Console and Analytics" },
      { slug: "local-seo-audit-gta-small-business", label: "Local SEO audit for GTA businesses" },
      { slug: "local-keyword-research-customer-questions", label: "Keyword research from customer questions" },
      { slug: "content-clusters-local-service-website", label: "Content clusters for service websites" },
    ],
    faq: [
      { question: "Does MSPixelPulse guarantee first-place rankings?", answer: "No. Search results depend on competition, authority, relevance, reviews, links, platform changes, and many factors outside the website. MSPixelPulse can improve truthful technical and content foundations but cannot guarantee a ranking." },
      { question: "Can website SEO support Brampton and Toronto searches?", answer: "Yes, when the business genuinely serves those areas. The work uses accurate service-area language, useful local pages where justified, clear service content, projects, internal links, and external business-profile or citation recommendations." },
      { question: "Is AI search optimization separate from useful SEO?", answer: "The foundations overlap: clear facts, focused canonical pages, crawlable content, structured data, source transparency, and strong internal relationships help both conventional search and AI-assisted discovery. Inclusion or citation is never guaranteed." },
      { question: "How much does website SEO cost?", answer: "MSPixelPulse does not publish a fixed SEO price. Basic technical SEO setup is part of every website plan, expanded local SEO setup is a $300 CAD add-on for new website projects, and work on an existing site is quoted after a scope call." },
      { question: "Do you manage Google Business Profiles?", answer: "MSPixelPulse advises on categories, service areas, and the landing page your profile links to, and makes sure the website supports it. The profile itself belongs to the business and should stay under the owner's account." },
      { question: "How will I know if the work helped?", answer: "Before work starts, the current state is recorded in Search Console and analytics. Afterwards, you can compare impressions, clicks, and enquiries for the pages that were changed. Results are reported as they are, including when a change made no difference." },
    ],
  },
  {
    slug: "education-technology",
    group: "education",
    name: "Education Technology",
    shortName: "Education technology",
    category: "Education",
    platforms: ["React", "WordPress", "Moodle"],
    iconKey: "education",
    image: "/projects/mockups/nexus-education-private-school.webp",
    imageAlt: "Nexus Education Private School website shown in desktop and mobile layouts",
    heroProjects: ["nexus-education-private-school", "canstem-education"],
    catalogueDescription: "One team for a school's website, Moodle learning platform, enrolment journey, portals, and accessibility, planned as connected systems.",
    tags: ["Website + LMS", "Enrolment journeys", "Phased roadmap"],
    keywords: ["education technology", "edtech development", "school systems", "enrolment", "private school"],
    lastModified: "2026-12-12",
    primaryIntent: "education technology services Ontario",
    seoTitle: "Education Technology Services Ontario | Schools | MSPixelPulse",
    metaDescription:
      "Education technology for Ontario schools and training providers: school websites, Moodle LMS, enrolment workflows, parent and student portals and accessibility.",
    eyebrow: "Education technology",
    headline: "Education technology for Ontario schools: website, LMS, enrolment, and portals that work together.",
    summary:
      "MSPixelPulse plans and builds the connected systems a small school or training provider runs on: the public website, the Moodle learning platform, the enrolment journey, and the portals families and staff sign in to.",
    intro:
      "Schools rarely have one technology problem. The website sends families to a form, the form feeds a spreadsheet, the spreadsheet is retyped into the learning platform, and nobody owns the gaps. This page is the starting point for schools that want those pieces planned together, even if they are built one at a time.",
    audience: [
      "Private schools and online schools in Ontario",
      "Tutoring centres, language schools, and career or training colleges",
      "School owners, principals, and administrators who are responsible for the technology but are not technical",
    ],
    problems: [
      { title: "Every system was bought separately", body: "The website, the forms, the payment step, and the learning platform came from different suppliers and share no data." },
      { title: "Enrolment depends on one person and one spreadsheet", body: "Registrations arrive by email and form, are copied by hand, and stall when that person is away." },
      { title: "Families and learners get lost between logins", body: "The public site, the student login, and the parent login look unrelated, and support requests are mostly people who cannot find the right door." },
      { title: "Suppliers speak in platforms, not outcomes", body: "You are offered a product before anyone asks how your school admits, teaches, and reports." },
    ],
    deliverables: [
      { title: "A plain-language systems map", body: "One diagram of how a learner moves from first visit to enquiry, enrolment, course access, and completion, and which system handles each step." },
      { title: "A phased roadmap", body: "The order to tackle things in, so the most painful gap is fixed first and nothing has to be rebuilt later." },
      { title: "Public school website", body: "Programs, course catalogue, admissions steps, fees or fee policy, policies, and clear sign-in routes." },
      { title: "Moodle learning platform", body: "Setup or improvement of Moodle: courses, roles, enrolment methods, branding, backups, and upgrades." },
      { title: "Enrolment and portal workflows", body: "Online forms, approvals, notifications, and sign-in areas for families, learners, or staff where the school needs them." },
      { title: "Accessibility and handoff", body: "Accessibility checks on public pages, plus administrator guides so your staff can run each system." },
    ],
    sections: [
      {
        heading: "The four building blocks",
        body: "Each block has its own page with full detail. Most schools start with one and add the others when they are ready.",
        bullets: [
          "School website: how families find you, compare programs, and take the first step",
          "Moodle LMS: where courses, assignments, grades, and learner activity live",
          "Enrolment and portals: forms, approvals, documents, fees, and notices for parents, students, and staff",
          "Accessibility: making sure public pages can be used by everyone, and meet Ontario's standard where it applies",
        ],
        links: [
          { to: "/services/school-websites", label: "School website development" },
          { to: "/services/moodle-lms-development", label: "Moodle LMS development" },
          { to: "/services/client-portal-development", label: "Parent, student, and client portals" },
          { to: "/services/business-automation", label: "Enrolment and admin automation" },
          { to: "/services/website-accessibility", label: "AODA and WCAG accessibility" },
        ],
      },
      {
        heading: "Where the experience comes from",
        body: "MSPixelPulse is led by Mahak Patel, who also works in-house as a Web Developer and Programmer at CanSTEM Education, a private school. That role is employment, not an agency contract, and its website is shown as the founder's in-house work. As an agency, MSPixelPulse built the live Nexus Education Private School website, with a catalogue of 207 Ontario courses, and a separate Moodle 4.5 LTS technical project for the same school. MSPixelPulse also runs its own Academy, which issues certificates of completion that can be checked on a public verification page.",
        links: [
          { to: "/projects/nexus-education-private-school", label: "Nexus Education website (live client work)" },
          { to: "/projects/nexus-education-private-school-lms", label: "Nexus Education LMS (technical project)" },
          { to: "/projects/canstem-education", label: "CanSTEM Education (founder's in-house work)" },
          { to: "/about", label: "About MSPixelPulse" },
        ],
      },
      {
        heading: "Where to start",
        body: "The right first project is the one that removes the most manual work or the most lost enquiries.",
        bullets: [
          "Families cannot find programs or fees: start with the school website",
          "Teachers and learners struggle inside the platform: start with a Moodle review",
          "Registrations are copied by hand: start with the enrolment workflow",
          "You are not sure: start with a call and a systems map before any build is quoted",
        ],
      },
    ],
    process: [
      { title: "Listen", body: "Walk through how your school admits, enrols, teaches, and reports today, and where the time goes." },
      { title: "Map", body: "Draw the systems and the gaps between them, and agree which gap matters most." },
      { title: "Build one phase", body: "Deliver the first system or improvement, tested with a small group before everyone uses it." },
      { title: "Hand over", body: "Train the staff who will run it and document accounts, backups, and routine tasks." },
      { title: "Plan the next phase", body: "Decide together whether and when to connect the next piece." },
    ],
    clientProvides: [
      "A walkthrough of how a learner is admitted and enrolled today",
      "A list of the systems you already pay for and who administers each",
      "Your course and program list, term dates, and fee policy",
      "Your privacy requirements for student and family information",
      "One decision-maker and one day-to-day administrator",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["growth", "moodle"],
      builder: ["custom-development"],
      lead: "Each building block is priced on its own. A school website follows the website plans, Moodle and education-portal work has a published starting price, and custom enrolment or portal workflows are scoped after a call.",
      note: "Hosting, paid plugins, payment-provider fees, and third-party services are separate unless written into the quote.",
    },
    technologies: ["React", "WordPress", "Moodle", "Structured course data", "Role-based access", "Accessible responsive design"],
    relatedProjects: ["nexus-education-private-school", "nexus-education-private-school-lms", "canstem-education"],
    relatedServices: ["school-websites", "moodle-lms-development", "client-portal-development", "website-accessibility"],
    guideSlug: "custom-moodle-lms-development-canada",
    guides: [
      { slug: "custom-moodle-lms-development-canada", label: "Planning a Moodle LMS in Canada" },
      { slug: "aoda-wcag-website-procurement-checklist", label: "AODA and WCAG procurement checklist" },
      { slug: "online-booking-flow-local-service-business", label: "Designing an online booking flow" },
    ],
    faq: [
      { question: "We are a small school. Where should we start?", answer: "Start with the gap that costs the most time or loses the most enquiries. For many small schools that is the public website or the enrolment process. A first call produces a simple systems map, so the first project is chosen on evidence rather than on what a supplier sells." },
      { question: "Do you replace our student information system?", answer: "No. MSPixelPulse is not a student information system vendor. The work covers the school website, Moodle, enrolment workflows, and portals, and can connect to or sit alongside the systems you already use where they allow it." },
      { question: "Can you work with tools we already have, such as Google Workspace or Microsoft 365?", answer: "Usually. Sign-in, email, calendars, and shared documents can often be connected or linked. Each integration is checked for what the tool permits before it is included in a quote." },
      { question: "How much does education technology cost for a small school?", answer: "Each part is priced separately. A school website can start from $3,000 CAD for up to ten core pages, Moodle and education-portal work starts from $1,000 CAD, and custom development such as enrolment workflows starts from $4,000 CAD plus custom scoping. The written quote confirms the price of each phase." },
      { question: "How is student and family information protected?", answer: "Private information is kept behind sign-in, access is limited by role, and public pages do not expose learner data. Your school remains responsible for its own privacy obligations, and MSPixelPulse does not provide legal advice." },
      { question: "Do you train our staff?", answer: "Yes. Each phase ends with a walkthrough for the staff who will run the system and a short written administrator guide, so the school is not dependent on one person's memory." },
      { question: "Do you only work with schools in Ontario?", answer: "No. MSPixelPulse is an online-first Canadian agency and works remotely with schools and training providers across Ontario and the rest of Canada. Ontario-specific points, such as accessibility rules and course catalogues, are handled where they apply." },
    ],
  },
  {
    slug: "client-portal-development",
    group: "systems",
    name: "Client Portal Development",
    shortName: "Client portal development",
    category: "Custom Systems",
    platforms: ["React", "Moodle"],
    iconKey: "portal",
    image: "/projects/mockups/savora-restaurant-platform.webp",
    imageAlt: "SAVORA demo storefront and isolated operations workspace shown on desktop and mobile",
    heroProjects: ["savora-kitchen-table", "nexus-education-private-school-lms"],
    catalogueDescription: "Secure sign-in areas where clients, customers, parents, or students see their documents, status, messages, and invoices in one place.",
    tags: ["Secure sign-in", "Documents and status", "Role-based access"],
    keywords: ["client portal", "customer portal", "parent portal", "student portal", "web application"],
    lastModified: "2026-12-12",
    primaryIntent: "client portal development Toronto",
    seoTitle: "Client Portal Development Toronto | Custom Portals | MSPixelPulse",
    metaDescription:
      "Client portal development in Toronto for professional firms and schools: secure sign-in, document sharing, status, messages, invoices, and role-based access.",
    eyebrow: "Client portal development",
    headline: "Client portal development for professional firms, schools, and service businesses.",
    summary:
      "MSPixelPulse builds secure sign-in areas where your clients, customers, parents, or students can see their documents, status, messages, and invoices without emailing your office.",
    intro:
      "A portal is worth building when the same questions arrive every week: where is my file, what do you still need from me, has my payment been received, what happens next. It gives each person one private place to find the answer, and gives your staff one place to update it.",
    audience: [
      "Accounting, bookkeeping, tax, legal, immigration, and consulting firms that exchange documents with clients",
      "Private schools and training providers that need a parent or student area outside the learning platform",
      "Service businesses and agencies that manage projects, approvals, and invoices for clients",
    ],
    problems: [
      { title: "Sensitive documents travel by email", body: "Tax slips, identification, contracts, and reports are sent as attachments, saved in several inboxes, and hard to find later." },
      { title: "Staff answer the same status questions all day", body: "Clients call or email to ask what stage their file is at because there is nowhere for them to look." },
      { title: "Chasing missing documents takes longer than the work", body: "There is no shared checklist showing what has been received and what is outstanding." },
      { title: "Off-the-shelf portals almost fit", body: "A generic tool forces your process into its steps, shows another company's branding, or charges per user as you grow." },
    ],
    deliverables: [
      { title: "Secure sign-in and roles", body: "Individual accounts for clients and staff, with access limited by role so each person sees only their own records." },
      { title: "Document exchange", body: "Upload and download areas tied to a client, case, or project, with files served through authorized links rather than public URLs." },
      { title: "Status and next steps", body: "A clear view of where each file, project, or application stands and what is needed from the client." },
      { title: "Messages and notifications", body: "Conversation threads attached to the record, with in-app notifications and email alerts for new activity." },
      { title: "Invoices and receipts", body: "A read-only billing view where clients see invoices, payment status, and receipts for their own account." },
      { title: "Staff workspace", body: "An administrator area to create accounts, assign work, update status, and review activity." },
    ],
    sections: [
      {
        heading: "A portal MSPixelPulse runs itself",
        body: "MSPixelPulse built and operates its own role-based portal for clients, developers, and administrators. Clients sign in to submit project requirements, upload files, exchange messages, and view invoices and receipts for their own projects, and each role sees only what it is permitted to. It is the agency's own system rather than a client project, and it is the working reference for this service.",
        links: [
          { to: "/services/react-development", label: "React development" },
          { to: "/services/business-automation", label: "Business process automation" },
        ],
      },
      {
        heading: "Build or buy?",
        body: "A custom portal is not always the right answer, and you should hear that before paying for one.",
        bullets: [
          "Buy an existing product when your process is standard for your profession and the product's limits do not bother you",
          "Build when your workflow has steps a product cannot model, when the portal must match your brand and website, or when it has to connect to systems you already use",
          "Start small either way: one client type, one workflow, and the documents that cause the most email",
        ],
        links: [
          { to: "/blog/website-form-crm-lead-routing", label: "Routing form leads without silent failures" },
        ],
      },
      {
        heading: "Parent and student portals for schools",
        body: "A school portal is not the same as a learning platform. Moodle is where courses and grades live. A parent or student portal handles the administrative side: applications, documents, fees, notices, and forms. Some schools need both, connected by a single sign-in route from the public website.",
        links: [
          { to: "/services/moodle-lms-development", label: "Moodle LMS development" },
          { to: "/services/education-technology", label: "Education technology for schools" },
        ],
      },
      {
        heading: "Privacy and professional obligations",
        body: "Portals hold personal and sometimes confidential information. Access control, private file storage, and server-side authorization are part of the build. Your firm remains responsible for its own privacy, record-keeping, and professional rules, and should confirm them with its regulator or adviser. MSPixelPulse does not provide legal or compliance advice.",
        links: [
          { to: "/security", label: "MSPixelPulse security overview" },
          { to: "/privacy", label: "Privacy policy" },
        ],
      },
    ],
    process: [
      { title: "Map the workflow", body: "List who signs in, what each person needs to see and do, and which steps cause the most email today." },
      { title: "Define roles and data", body: "Agree the records, files, permissions, and notifications before any screen is designed." },
      { title: "Design the screens", body: "Plan the client view and the staff view for phone and desktop, including empty, loading, and error states." },
      { title: "Build and secure", body: "Implement the interface and the server-side rules that enforce who can read or change each record." },
      { title: "Pilot and hand over", body: "Test with a small group of real users, adjust, then document administration and support." },
    ],
    clientProvides: [
      "A description of the client journey from first contact to completed work",
      "The types of documents exchanged and how long they must be kept",
      "The roles in your team and what each is allowed to see",
      "Any system the portal must connect to, such as accounting or practice software",
      "Your privacy and professional obligations for client information",
      "A small group of clients or staff willing to pilot it",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["moodle"],
      builder: ["custom-development"],
      lead: "A custom portal is custom development and is scoped after a call. School portals built around Moodle fall under the published education-portal starting price.",
      note: "Hosting, email delivery, storage, and third-party services are separate unless written into the quote.",
    },
    technologies: ["React", "REST APIs", "Role-based access", "Secure file handling", "Transactional email", "Responsive UI"],
    relatedProjects: ["savora-kitchen-table", "nexus-education-private-school-lms", "unity-and-hope-home-care"],
    relatedServices: ["business-automation", "react-development", "education-technology", "web-development"],
    guideSlug: "website-form-crm-lead-routing",
    guides: [
      { slug: "website-form-crm-lead-routing", label: "Routing form leads without silent failures" },
      { slug: "website-security-checklist-small-business-canada", label: "Website security checklist" },
      { slug: "privacy-friendly-analytics-cookie-consent-canada", label: "Privacy-friendly analytics and consent" },
      { slug: "website-backup-recovery-plan-small-business", label: "Backups for portals that hold client files" },
    ],
    faq: [
      { question: "How much does it cost to build a client portal?", answer: "A custom portal is custom development, which starts from $4,000 CAD plus custom scoping in the MSPixelPulse pricing builder. The price depends on the number of roles, record types, document workflows, and integrations, and is confirmed in a written quote after a scope call." },
      { question: "Do you build client portals for accountants and law firms?", answer: "Yes. Professional firms are a good fit because they exchange sensitive documents and answer frequent status questions. The first step is a call to compare a custom portal with the products already sold to your profession, so you only build what a product cannot do." },
      { question: "What is the difference between a client portal and a website?", answer: "A website is public and the same for everyone. A portal is private: each person signs in and sees their own documents, status, messages, and invoices. Most organizations keep both, with a sign-in link on the public site." },
      { question: "Is a WordPress plugin enough for a client portal?", answer: "Sometimes. A plugin can work for simple document sharing with a few clients. Once you need roles, per-client permissions, status tracking, or an audit of who accessed what, a purpose-built portal with server-side access rules is more dependable." },
      { question: "How are client files kept private?", answer: "Files are stored privately and served only to signed-in users who are authorized for that record. Links are not public, access is checked on the server, and each role is limited to its own data. The exact storage provider is agreed in the scope." },
      { question: "Can a portal connect to the software we already use?", answer: "Often, when that software offers an interface for it. Each integration is reviewed before it is quoted, because some products allow only limited access." },
      { question: "Do clients need to install an app?", answer: "No. The portal is a responsive web application that works in the browser on a phone, tablet, or computer." },
    ],
  },
  {
    slug: "business-automation",
    group: "systems",
    name: "Business Process Automation",
    shortName: "Business automation",
    category: "Custom Systems",
    platforms: ["React", "WordPress"],
    iconKey: "automation",
    image: "/projects/mockups/savora-restaurant-operations.webp",
    imageAlt: "SAVORA demo operations workspace sign-in shown on desktop and mobile",
    heroProjects: ["savora-kitchen-table", "nexus-education-private-school"],
    catalogueDescription: "Web apps and connected forms that replace spreadsheets, retyping, and reminder emails with one workflow your team can see.",
    tags: ["Forms to workflows", "Bookings and enrolment", "Notifications and reports"],
    keywords: ["business process automation", "workflow automation", "AI automation", "replace spreadsheets", "custom web app", "online forms"],
    lastModified: "2026-12-29",
    primaryIntent: "business process automation Toronto",
    seoTitle: "Business Process & AI Automation Toronto | MSPixelPulse",
    metaDescription:
      "Business process and AI automation in Toronto: replace spreadsheets and manual admin with web apps, form workflows, bookings, notifications, and reporting.",
    eyebrow: "Business process automation",
    headline: "Business process automation that replaces spreadsheets and manual admin with a web app.",
    summary:
      "MSPixelPulse turns repeated office work, such as retyping form submissions, tracking requests in a spreadsheet, and sending reminder emails, into a web workflow your team and customers can use.",
    intro:
      "Automation here does not mean robots or a large software project. It means one repeated process, written down, then built so information is entered once, moves to the right person, and leaves a record. The best first candidate is the task everyone agrees is tedious.",
    audience: [
      "Small businesses running bookings, quotes, or orders from spreadsheets and email",
      "Schools and training providers handling registrations and enrolment by hand",
      "Offices where one person's spreadsheet is the only record of who asked for what",
    ],
    problems: [
      { title: "The same information is typed several times", body: "A customer fills in a form, someone copies it into a spreadsheet, and someone else copies it into an invoice or schedule." },
      { title: "The process lives in one person's head", body: "Requests are tracked in an inbox and a personal spreadsheet, and things stall when that person is busy or away." },
      { title: "Customers are not told what is happening", body: "Confirmations, reminders, and status updates are sent by hand, late, or not at all." },
      { title: "There are no numbers to manage by", body: "Nobody can easily say how many requests came in, how long they took, or where they are stuck." },
    ],
    deliverables: [
      { title: "A written process map", body: "The steps, the people, the decisions, and the exceptions, agreed before anything is built." },
      { title: "Online forms that feed the workflow", body: "Forms with validation and conditional questions, so submissions arrive complete and in a consistent shape." },
      { title: "A shared work queue", body: "A staff view of every request with its status, owner, and history, replacing the shared spreadsheet." },
      { title: "Automatic notifications", body: "Email confirmations, reminders, and status updates sent when a step is completed, with wording you approve." },
      { title: "Bookings and enrolment steps", body: "Appointment, registration, or enrolment flows, built in or connected to a scheduling tool you already use." },
      { title: "Reporting and export", body: "Simple counts and filters for the questions you ask most, plus export so your data is never locked in." },
    ],
    sections: [
      {
        heading: "What can be automated",
        body: "Most small-office automation falls into a few patterns. Each can be built alone or combined.",
        bullets: [
          "Form to workflow: an enquiry, application, or order becomes a tracked record instead of an email",
          "Bookings and enrolment: people choose a time, course, or service, and staff see a confirmed list",
          "Approvals: a request moves to the right person, who accepts, declines, or asks for more",
          "Notifications: confirmations and reminders go out without anyone remembering to send them",
          "Reporting: the figures you compile by hand each month are available on a screen",
        ],
        links: [
          { to: "/blog/website-form-crm-lead-routing", label: "Routing website form leads to a CRM" },
          { to: "/blog/online-booking-flow-local-service-business", label: "Adding online booking to your website" },
        ],
      },
      {
        heading: "Where AI automation helps, and where it does not",
        body: "Clear rules come first: when this happens, do that. AI is worth adding for the steps that involve reading or writing text, as a helper inside the workflow and not as the one making decisions. Before anything is built, the scope says what information the AI service receives, what it costs to run, and how the step works if the service is unavailable.",
        bullets: [
          "Sorting enquiries by topic so they reach the right person",
          "Drafting a reply or a summary that a person checks before it is sent",
          "Pulling dates, names, or amounts out of documents, with a review step",
          "Answering common website questions from content you have approved",
        ],
        links: [
          { to: "/blog/ai-chatbot-small-business-website-guide", label: "Planning an AI chatbot for a small-business website" },
          { to: "/contact", label: "Ask about an AI-assisted step" },
        ],
      },
      {
        heading: "Connect before you build",
        body: "Custom software is the last option, not the first. If a booking tool, a form connected to your existing CRM, or a better-structured spreadsheet would solve the problem, MSPixelPulse will say so. Smaller connections are published add-ons in the pricing builder: a booking integration and advanced multi-step or conditional forms. A custom web app makes sense when your process has rules those tools cannot follow.",
        links: [
          { to: "/pricing", label: "See add-ons in the pricing builder" },
        ],
      },
      {
        heading: "Examples you can look at",
        body: "MSPixelPulse runs its own client work through a portal it built: project requirements, files, messages, invoices, receipts, and notifications are handled in one system with persistent records. The SAVORA restaurant platform is a labelled agency demo, not a client project: an order placed on the storefront appears in a kitchen workspace, moves through statuses, and updates the customer's tracking page, with no real payments. The live Nexus Education Private School website includes a course cart for selecting courses.",
        links: [
          { to: "/projects/savora-kitchen-table", label: "SAVORA restaurant platform (agency demo)" },
          { to: "/projects/nexus-education-private-school", label: "Nexus Education website (live client work)" },
          { to: "/services/client-portal-development", label: "Client portal development" },
        ],
      },
    ],
    process: [
      { title: "Pick one process", body: "Choose the repeated task that wastes the most time, and write down how it works today." },
      { title: "Map and simplify", body: "Remove steps that exist only because of the spreadsheet, and agree the rules and exceptions." },
      { title: "Prototype", body: "Show the forms and screens early, so staff can react before the logic is built." },
      { title: "Build and test with real cases", body: "Run past requests through the new workflow to find the exceptions nobody mentioned." },
      { title: "Switch over", body: "Import the data that matters, train the team, and keep the old spreadsheet read-only as a fallback." },
    ],
    clientProvides: [
      "The spreadsheet, form, or email thread the process runs on today",
      "A walkthrough from the person who actually does the work",
      "Examples of normal cases and awkward exceptions",
      "The wording of confirmations and reminders you want customers to receive",
      "A list of the tools you already pay for",
      "Agreement on who owns the process after launch",
    ],
    timeline: quoteTimeline,
    pricing: {
      builder: ["custom-development"],
      lead: "A custom workflow or web app is custom development and is scoped after a call. Smaller connections, such as a booking integration or advanced forms, are published add-ons in the pricing builder for website projects.",
      note: "Subscriptions for third-party tools, email delivery, and hosting are separate unless written into the quote.",
    },
    technologies: ["React", "REST APIs", "Online forms", "Transactional email", "Role-based access", "Data export"],
    relatedProjects: ["savora-kitchen-table", "nexus-education-private-school", "unity-and-hope-home-care"],
    relatedServices: ["client-portal-development", "web-development", "react-development", "education-technology"],
    guideSlug: "website-form-crm-lead-routing",
    guides: [
      { slug: "website-form-crm-lead-routing", label: "Routing website form leads to a CRM" },
      { slug: "online-booking-flow-local-service-business", label: "Designing an online booking flow" },
      { slug: "google-review-request-workflow-canada", label: "A review-request workflow for Canadian businesses" },
    ],
    faq: [
      { question: "Do I need custom software, or would an existing tool do?", answer: "Often an existing tool is enough. If a scheduling product, a form connected to your CRM, or a tidier spreadsheet solves the problem, that is the cheaper answer. A custom web app is worth it when your process has rules, roles, or steps those tools cannot handle." },
      { question: "How much does business process automation cost?", answer: "Custom development starts from $4,000 CAD plus custom scoping in the MSPixelPulse pricing builder. Smaller pieces are published add-ons for website projects: a booking integration at $450 CAD and advanced multi-step or conditional forms at $350 CAD. The written quote confirms the price." },
      { question: "Can you connect our website form to a spreadsheet or CRM?", answer: "Yes, when the spreadsheet or CRM provides a supported way to receive data. The connection is tested with real submissions, and personal information is sent only to the systems you approve." },
      { question: "What happens to the data in our current spreadsheet?", answer: "The records you still need can be cleaned and imported into the new workflow. What is imported, and what is archived, is agreed in the scope. Your data can also be exported again at any time." },
      { question: "Can the system send emails and reminders automatically?", answer: "Yes. Confirmations, reminders, and status updates can be sent by email when a step is completed. Text-message reminders need a third-party messaging service, which is scoped and charged by that provider." },
      { question: "Is this AI automation?", answer: "It can include AI, but it does not have to. Most office workflows are better served by clear rules: when this happens, do that. Where an AI step would save real time, such as sorting enquiries or drafting replies, it is scoped separately, a person reviews the result, and its limits are explained." },
      { question: "Who owns the system and the data?", answer: "Ownership of the code, hosting accounts, and data is confirmed in writing before production work. MSPixelPulse recommends that your organization holds its own hosting and third-party accounts." },
    ],
  },
  {
    slug: "website-accessibility",
    group: "care",
    name: "Website Accessibility (AODA & WCAG)",
    shortName: "Website accessibility",
    category: "Accessibility",
    platforms: ["Platform-independent"],
    iconKey: "accessibility",
    image: "/projects/mockups/unity-and-hope-home-care.webp",
    imageAlt: "Unity and Hope Home Care website shown in desktop and mobile layouts",
    heroProjects: ["unity-and-hope-home-care", "nexus-education-private-school"],
    catalogueDescription: "AODA and WCAG accessibility audits with a prioritized fix list, plus the repairs themselves, for Ontario organizations and schools.",
    tags: ["AODA and WCAG audits", "Manual testing", "Fixes, not overlays"],
    keywords: ["AODA website compliance", "WCAG 2.0 AA audit", "accessibility audit Ontario", "accessible website", "remediation"],
    lastModified: "2026-12-29",
    primaryIntent: "AODA website compliance Ontario",
    seoTitle: "AODA Website Compliance Ontario | WCAG Audits & Fixes | MSPixelPulse",
    metaDescription:
      "AODA and WCAG website accessibility audits and fixes for Ontario businesses, non-profits and schools: who must comply, what is tested and how issues get fixed.",
    eyebrow: "Website accessibility",
    headline: "AODA and WCAG website accessibility audits and fixes for Ontario organizations.",
    summary:
      "MSPixelPulse tests your website against WCAG, explains which problems matter and why, and fixes them in the site's own code and content rather than hiding them behind an overlay widget.",
    intro:
      "Accessibility means people can use your website with a keyboard, a screen reader, zoomed text, or a phone in bright sunlight. In Ontario it is also a legal requirement for some organizations. This page explains who the rule applies to, what an audit covers, and how the fixes are done. It is general information, not legal advice.",
    audience: [
      "Ontario businesses and non-profits with 50 or more employees",
      "Schools, colleges, clinics, and public-facing organizations",
      "Smaller organizations that want an accessible site because their customers need one",
    ],
    problems: [
      { title: "You do not know whether the rule applies to you", body: "The requirement depends on the type and size of your organization, and most summaries online are written by companies selling a product." },
      { title: "An automated checker gave a score, and nothing else", body: "Scanning tools find only some kinds of problem, and a score does not say what to fix first." },
      { title: "An overlay widget was installed", body: "A toolbar was added to the site, but the underlying menus, forms, and headings still fail with a keyboard or screen reader." },
      { title: "Forms and menus do not work without a mouse", body: "The parts of the site that matter most, enquiry forms, booking, and navigation, are the parts that fail." },
    ],
    deliverables: [
      { title: "Scope and applicability note", body: "Which pages and templates are tested, and a plain-language summary of how Ontario's website rule is described for an organization of your type." },
      { title: "Automated scan", body: "A scan of the agreed pages to catch detectable issues such as missing alternative text, low contrast, and unlabelled fields." },
      { title: "Manual keyboard and screen-reader testing", body: "Hands-on testing of navigation, forms, menus, dialogs, and other interactive parts, where automated tools find the least." },
      { title: "Prioritized findings report", body: "Each issue with its location, the WCAG success criterion, who it affects, and a recommended fix, ordered by impact." },
      { title: "Fixes in code and content", body: "Repairs to templates, components, colours, headings, labels, and alternative text, done in the site itself." },
      { title: "Retest and record", body: "A second pass confirming what was fixed, plus a record of resolved and outstanding issues that you can keep on file." },
    ],
    sections: [
      {
        heading: "Who has to comply in Ontario",
        body: "According to the Government of Ontario, as of January 1, 2021 the Accessibility for Ontarians with Disabilities Act (AODA) requires all public websites to be accessible if the organization is a designated public sector organization, or a business or non-profit with 50 or more employees. The organization that controls the website, directly or through a contract, is responsible for meeting the requirement.",
        bullets: [
          "Designated public sector organizations are defined in Ontario Regulation 191/11 and include municipalities, district school boards, public colleges, and publicly funded universities",
          "Businesses and non-profits with fewer than 50 employees are not covered by the website requirement, although other accessibility duties still apply",
          "The requirement applies to public websites and to web content published after January 1, 2012",
          "Internal websites such as intranets and extranets do not have to meet WCAG 2.0 Level A or AA, though people can still ask for information in an accessible format",
        ],
        links: [
          { href: "https://www.ontario.ca/page/how-make-websites-accessible", label: "ontario.ca: How to make websites accessible" },
          { href: "https://www.ontario.ca/page/when-public-websites-are-not-accessible", label: "ontario.ca: When public websites are not accessible" },
        ],
      },
      {
        heading: "The standard and the reporting cycle",
        body: "The required standard is WCAG 2.0 Level AA, with two exceptions: success criterion 1.2.4 (live captions) and 1.2.5 (pre-recorded audio descriptions). Separately, businesses and non-profits with 20 or more employees must file an accessibility compliance report every three years. The deadline in the current cycle is December 31, 2026. If you have missed it, start with the government page below, which explains how to file.",
        bullets: [
          "MSPixelPulse tests against WCAG 2.0 Level AA, the level Ontario names, and notes newer WCAG 2.1 and 2.2 criteria as recommendations",
          "Ontario's guidance suggests keeping a record of the accessibility issues that have been resolved, which the retest record supports",
          "If something cannot be made accessible, the guidance describes documenting why and providing a summary or alternative on request",
        ],
        links: [
          { href: "https://www.ontario.ca/page/completing-your-accessibility-compliance-report", label: "ontario.ca: Completing your accessibility compliance report" },
          { href: "https://www.ontario.ca/page/accessibility-rules-businesses-and-non-profits", label: "ontario.ca: Accessibility rules for businesses and non-profits" },
        ],
      },
      {
        heading: "What MSPixelPulse does not claim",
        body: "No one can honestly certify a website as permanently compliant, because content changes every week. MSPixelPulse is a web studio, not a law firm or a certification body. You receive a tested site, a clear record of what was checked and fixed, and a list of anything still outstanding. Whether your organization has met its legal obligations is a question for your legal adviser.",
        links: [
          { to: "/accessibility", label: "MSPixelPulse accessibility statement" },
          { to: "/blog/aoda-wcag-website-procurement-checklist", label: "AODA and WCAG procurement checklist" },
          { to: "/blog/accessible-website-design-ontario-businesses", label: "Accessible website design for Ontario businesses" },
        ],
      },
      {
        heading: "The most common fixes",
        body: "Most accessibility failures on small-organization websites come from the same handful of causes, and each has a practical guide.",
        links: [
          { to: "/blog/keyboard-accessible-mobile-menu-checklist", label: "Keyboard-accessible mobile menus" },
          { to: "/blog/accessible-contact-form-small-business", label: "Accessible contact forms" },
          { to: "/blog/accessible-brand-colour-contrast-palette", label: "Colour contrast and brand palettes" },
          { to: "/blog/alt-text-local-business-website-images", label: "Writing alternative text for images" },
          { to: "/blog/accessible-online-store-product-cart-checkout", label: "Accessible product, cart and checkout pages" },
        ],
      },
    ],
    process: [
      { title: "Scope", body: "Agree the pages, templates, and journeys to test, starting with the ones customers use most." },
      { title: "Test", body: "Run automated scans, then test by keyboard and screen reader on desktop and phone." },
      { title: "Report", body: "Deliver the prioritized findings with a recommended fix for each issue." },
      { title: "Fix", body: "Repair the agreed issues in the site's code and content, on a copy where possible." },
      { title: "Retest", body: "Confirm the fixes, record what remains, and show your team how to keep new content accessible." },
    ],
    clientProvides: [
      "The website address and administrator access, including any test login",
      "The number of employees in Ontario and your organization type, so the right rule is described",
      "The pages and forms that matter most to your customers",
      "Brand colours and any guidelines that limit how they can change",
      "Documents such as PDFs that are published on the site",
      "The person who publishes content, so they can be shown how to keep it accessible",
    ],
    timeline: quoteTimeline,
    pricing: {
      plans: ["maintenance"],
      lead: "Accessibility audits are quoted after a scope call, because the price depends on how many pages, templates, and forms are tested. Small approved fixes can be done at the published hourly rate.",
      note: "The free website audit is a general first review. It is not a full accessibility audit with manual keyboard and screen-reader testing.",
    },
    technologies: ["WCAG 2.0 Level AA", "WCAG 2.2 recommendations", "Keyboard testing", "Screen-reader testing", "Semantic HTML", "ARIA where needed"],
    relatedProjects: ["unity-and-hope-home-care", "nexus-education-private-school", "serenity-home-care"],
    relatedServices: ["ui-ux-design", "website-maintenance", "school-websites", "website-redesign"],
    guideSlug: "accessible-website-design-ontario-businesses",
    guides: [
      { slug: "aoda-wcag-website-procurement-checklist", label: "AODA website procurement checklist" },
      { slug: "accessible-website-design-ontario-businesses", label: "Accessible website design for Ontario businesses" },
      { slug: "faq-section-conversion-accessibility", label: "Accessible FAQ sections" },
    ],
    faq: [
      { question: "Does my website need to be AODA compliant?", answer: "According to ontario.ca, the website requirement applies to designated public sector organizations and to businesses and non-profits with 50 or more employees. Organizations with fewer than 50 employees are not covered by the website requirement, although an accessible site still helps their customers. This is general information, not legal advice." },
      { question: "Is AODA mandatory for small businesses in Ontario?", answer: "The AODA applies to organizations with employees in Ontario, but its requirements vary by size. The website accessibility requirement specifically applies at 50 or more employees. Smaller businesses still have other accessibility duties, such as providing accessible formats on request, described on ontario.ca." },
      { question: "What standard does an Ontario website have to meet?", answer: "WCAG 2.0 Level AA, except success criteria 1.2.4 (live captions) and 1.2.5 (pre-recorded audio descriptions). It applies to public websites and web content published after January 1, 2012." },
      { question: "Is a free accessibility checker enough?", answer: "No. Automated checkers are a useful first step and catch issues such as missing alternative text and low contrast, but they cannot judge whether a menu works by keyboard or whether a form makes sense in a screen reader. Ontario's own guidance recommends both automated and manual testing." },
      { question: "Do accessibility overlay widgets make a site compliant?", answer: "MSPixelPulse does not rely on them. An overlay adds a toolbar on top of the page but does not repair the underlying headings, labels, focus order, or keyboard behaviour, which is where the barriers are. The audit and fixes are done in the site itself." },
      { question: "How much does an accessibility audit cost?", answer: "MSPixelPulse does not publish a fixed audit price. The cost depends on the number of pages, templates, and forms tested, and is quoted after a scope call. Small approved fixes can be billed at $25 CAD per hour." },
      { question: "Will you certify that our website is AODA compliant?", answer: "No. MSPixelPulse provides testing, fixes, and a written record of what was checked, fixed, and left outstanding. It is not a certification body or a law firm, and a website's accessibility changes as content is added." },
      { question: "Can you fix a site you did not build?", answer: "Usually, yes. Most fixes are made in templates, styles, and content. If the platform or theme prevents a proper fix, that is reported with the options, which may include a focused redesign of the affected templates." },
    ],
  },
  {
    slug: "google-ads-management",
    group: "marketing",
    engagement: "consultation",
    secondaryCta: "audit",
    ctaLabel: "Request a Free Consultation",
    name: "Google Ads Management",
    shortName: "Google Ads management",
    category: "Marketing",
    platforms: ["Google Ads", "Google Analytics 4"],
    iconKey: "ads",
    image: "/services/google-ads-management.webp",
    imageAlt: "Illustration for Google Ads management: the service name beside a target icon",
    heroProjects: [],
    catalogueDescription: "Professional campaign setup, management, monitoring and optimization for local businesses, in your own Google Ads account, with monthly reports that show exactly what Google charged.",
    tags: ["Search campaigns", "Local advertising", "Conversion tracking"],
    keywords: ["Google Ads", "PPC management", "search ads", "local advertising", "conversion tracking"],
    lastModified: "2026-12-13",
    primaryIntent: "Google Ads management Toronto",
    seoTitle: "Google Ads Management Toronto | Small Business PPC | MSPixelPulse",
    metaDescription:
      "Google Ads management for Toronto and GTA small businesses, in your own account. Packages from $450 CAD a month; your ad budget is paid directly to Google.",
    eyebrow: "Google Ads management",
    headline: "Google Ads management for small businesses in Toronto and the GTA.",
    summary:
      "When people search for what you offer, Google Ads can put your business in front of them. MSPixelPulse provides professional campaign setup, management, monitoring and optimization: focused Search campaigns for local businesses, proper conversion tracking, and every dollar explained in plain language.",
    intro:
      "The same person who builds websites runs your ads, so your ads and your landing pages work together. You own the account and pay Google directly; our management fee is published below, separate from your ad spend, and confirmed in writing before anything starts.",
    deliverablesLead:
      "Your package sets the number of campaigns, keywords and conversion actions. The ad budget is paid by you directly to Google and is never part of our fee.",
    audience: [
      "Local service businesses that want to appear when nearby customers search for them",
      "Businesses with a website that can turn a click into a call, a form or a booking",
      "Owners who want the cost and the work explained in plain language every month",
    ],
    problems: [
      { title: "Money goes out, but nobody can say what it bought", body: "Clicks are counted but calls, forms and bookings are not, so the account cannot tell a useful keyword from an expensive one." },
      { title: "Ads show for searches you never wanted", body: "Broad keywords without negative keywords spend the budget on job seekers, do-it-yourselfers and people outside your service area." },
      { title: "The ad promises one thing and the page shows another", body: "Clicks land on a general homepage that does not match the search, so visitors leave before they contact you." },
      { title: "Someone else owns the account", body: "When the account sits under another company's login, you can lose its history and data the day you stop working together." },
    ],
    deliverables: [
      { title: "Account setup", body: "Google Ads account and campaign setup in your own account, linked to our manager account only with your approval." },
      { title: "Search campaign management", body: "Focused Search campaigns built around the services people already search for, managed week by week." },
      { title: "Local business advertising", body: "Location targeting for your service area, ad schedules around your opening hours, and call and location details where they fit." },
      { title: "Keyword and competitor research", body: "The searches people really use for your services and area, and a review of how competitors advertise for them." },
      { title: "Ad copy", body: "Ads written around your real services, service area and offer, with no claim you cannot back up." },
      { title: "Negative keyword management", body: "Regular search-term reviews that add negative keywords, so the budget is not spent on searches you never wanted." },
      { title: "Conversion tracking", body: "Calls, forms and bookings measured with Google Analytics 4 and Google Tag Manager, set up to respect visitor consent." },
      { title: "Budget monitoring", body: "Spend checked regularly against the budget you approved, and any change proposed to you before it is made." },
      { title: "Campaign optimization", body: "Keywords, ads, bids and targeting adjusted from real search and conversion data, with each change explained." },
      { title: "Landing page recommendations", body: "Specific changes to the page each ad sends people to, and a landing page build if you want one, quoted separately." },
      { title: "Performance reporting", body: "A clear monthly report: what Google charged, which searches showed your ads, and which calls and forms were tracked." },
      { title: "Your approval first", body: "New campaigns, new ads and budget changes go live only after your written approval." },
    ],
    sections: [
      {
        heading: "You stay in control",
        body: "Your account, your billing and your data stay with you from the first day.",
        bullets: [
          "You own your Google Ads account and pay Google directly with your own payment method",
          "Your ad budget is separate from our management fee, and both are agreed in writing",
          "You can see the account at any time and get your customer ID whenever you ask",
          "If you stop working with us, you keep the account, the campaigns and their history",
        ],
        links: [
          { href: "https://support.google.com/adspolicy/answer/9457109", label: "Google's Advertiser guide: Working with third parties" },
        ],
      },
      {
        heading: "What we do not do",
        body: "We do not promise a number of leads, sales or a return on ad spend. Results depend on your market, budget, offer and website. We focus on doing the work carefully and reporting it honestly.",
        bullets: [
          "No guaranteed leads, sales, rankings or return on ad spend",
          "No launch, new ad or budget change without your written approval",
          "No Google Partner claim: MSPixelPulse does not hold that status",
          "No campaign type we cannot manage properly; Search campaigns come first",
        ],
      },
      {
        heading: "How reporting works",
        body: "Each month you receive a short report in plain language: what Google charged, which searches showed your ads, which calls and forms were tracked, and what we changed and why. The figures come from your own Google Ads and Analytics accounts, so you can check every number yourself.",
        links: [
          { to: "/blog/measure-website-and-ad-performance", label: "Measuring website and ad performance" },
          { to: "/blog/privacy-friendly-analytics-cookie-consent-canada", label: "Consent-aware tracking" },
        ],
      },
      {
        heading: "Honest limitations",
        body: "Google Ads is not the right first step for every business or every budget, and we will say so.",
        bullets: [
          "A small budget in an expensive trade may buy too few clicks to learn from; we tell you before you spend it",
          "Ads cannot fix an unclear offer or a page that does not explain your service",
          "The cost of each click is set by Google's auction and changes with competition",
          "New campaigns need time and data before optimisation decisions are reliable",
        ],
        links: [
          { to: "/blog/how-google-ads-works-local-business", label: "How Google Ads works for local businesses" },
          { to: "/blog/google-ads-vs-seo-small-business", label: "Google Ads vs SEO" },
        ],
      },
    ],
    process: [
      { title: "Free consultation", body: "A free call to understand your services, service area, goals and the website your ads would send people to." },
      { title: "Written plan", body: "A written plan with the package, its published fee, the campaigns and a recommended ad budget, before any work begins." },
      { title: "Setup and approval", body: "Campaigns and tracking are built in your account. Nothing goes live until you approve it in writing." },
      { title: "Manage, monitor and report", body: "Search-term reviews, budget monitoring, optimization, a monthly report and regular check-ins while the campaigns run." },
    ],
    clientProvides: [
      "Admin access to your Google Ads account, or approval to create one in your business's name",
      "Your own payment method on the account, so Google bills you directly",
      "An ad budget, paid to Google and separate from our fee",
      "Access to Google Analytics 4, Google Tag Manager and your website, or approval to set them up",
      "Your services, service area and the kind of inquiries you want more of",
      "Written approval before campaigns launch and before budget changes",
    ],
    timeline: "Setup is scheduled in your written plan and starts only after you approve it. Results build gradually and depend on your market, budget and website, so no date for leads or sales is promised.",
    pricing: {
      published: true,
      title: "What Google Ads management costs",
      lead: "Three packages with a flat monthly management fee and a one-time setup fee. The fee does not change with your ad spend, so we have no reason to push you to spend more. Your ad budget is paid by you directly to Google and is never part of our fee.",
      note: "Ad spend is paid by you directly to Google and is never part of our fee. Google's own invoices show what Google charged.",
      adPayee: "Google",
      highlightsTitle: "Included in management",
      highlights: [
        "Account setup and conversion tracking",
        "Search campaigns for your service area",
        "Keyword, negative keyword and budget monitoring",
        "Ongoing optimization and landing page advice",
        "Monthly performance reporting",
      ],
      planPoints: [
        "The monthly management fee",
        "Any one-time setup or conversion tracking work",
        "Which campaigns we run, and what is not included",
        "How often you get a report and a review call",
        "That the account, campaigns and data stay yours if you stop",
      ],
    },
    technologies: ["Google Ads", "Search campaigns", "Google Analytics 4", "Google Tag Manager", "Conversion tracking", "Search Console"],
    relatedProjects: [],
    relatedServices: ["social-media-management", "website-seo", "digital-growth-bundles", "website-redesign"],
    guideSlug: "how-google-ads-works-local-business",
    guides: [
      { slug: "how-google-ads-works-local-business", label: "How Google Ads works for local businesses" },
      { slug: "google-ads-cost-small-business-canada", label: "What Google Ads costs a small business in Canada" },
      { slug: "google-ads-vs-seo-small-business", label: "Google Ads vs SEO for a small business" },
    ],
    faq: [
      { question: "Is the ad budget included in the management fee?", answer: "No. You pay Google directly for your ads with your own payment method. Our management fee is separate, stated in writing before work starts and shown on every invoice." },
      { question: "Who owns the Google Ads account?", answer: "You do. Campaigns are built in your own account and linked to our manager account only with your approval. You can see the account at any time, get your customer ID whenever you ask, and keep everything if you leave." },
      { question: "How much should I spend on Google Ads?", answer: "The lowest Google ad budget we accept is $750 a month, and for competitive Toronto categories we usually advise $1,500 or more. Each package has a recommended range: Starter $1,000 to $2,500, Growth $2,500 to $6,000 and Advanced $6,000 to $10,000 a month, paid directly to Google. We check the numbers for your market before you spend, and tell you if a budget is too small to be useful." },
      { question: "Do you guarantee leads or a return on ad spend?", answer: "No, and be wary of anyone who does. Results depend on your market, budget, offer and website. We focus on careful work and honest reporting, including when something is not working." },
      { question: "Which campaign types do you manage?", answer: "Search campaigns on every package, set up for local businesses: location targeting for your service area, ad schedules around your opening hours, and call and location details where they fit. Growth adds call assets and call reporting. Advanced adds one remarketing campaign, or Local Services Ads where your business is eligible. Performance Max, Shopping and video campaigns are not offered at this stage." },
      { question: "How much does Google Ads management cost?", answer: "Starter is $450 a month with a $450 setup fee, Growth is $750 a month with a $700 setup fee, and Advanced is $1,100 a month with a $950 setup fee, in CAD plus applicable taxes. Above $10,000 a month in ad spend, management is a custom quote. The ad budget you pay Google is never part of these fees." },
      { question: "Is there a minimum term?", answer: "Yes. Every package has a minimum term of three months, then continues month to month with 30 days' notice. The first weeks are spent collecting search-term data, so judging results after one month is not fair to either side." },
      { question: "Are you a Google Partner?", answer: "No. MSPixelPulse does not hold Google Partner status and does not claim it. You work directly with the founder, and every change to your account is explained in plain language." },
      { question: "Will ads go live without my approval?", answer: "No. New campaigns, new ads and budget changes go live only after your written approval." },
    ],
  },
  {
    slug: "social-media-management",
    group: "marketing",
    engagement: "consultation",
    secondaryCta: "demo",
    ctaLabel: "Request a Free Consultation",
    name: "Social Media Management",
    shortName: "Social media management",
    category: "Marketing",
    platforms: ["Facebook & Instagram", "LinkedIn", "TikTok", "YouTube"],
    iconKey: "social",
    image: "/services/social-media-management.webp",
    imageAlt: "Illustration for social media management: the service name beside a share icon",
    heroProjects: [],
    catalogueDescription: "Organic content on the platforms your customers use, and optional Facebook and Instagram ads through Meta Ads, published only after you approve.",
    tags: ["Organic content", "Branded video", "Approval first"],
    keywords: ["social media management", "Instagram", "Facebook", "LinkedIn", "TikTok", "content calendar"],
    lastModified: "2026-12-13",
    primaryIntent: "social media management Toronto",
    seoTitle: "Social Media Management for Small Businesses | MSPixelPulse",
    metaDescription:
      "Social media management for Toronto and GTA businesses: content calendars, branded posts and short videos, published after your approval. From $600 CAD a month.",
    eyebrow: "Social media management",
    headline: "Social media management for small businesses.",
    summary:
      "Keep your social profiles active, consistent and on-brand without doing it all yourself. MSPixelPulse plans your content, designs branded graphics and short videos, writes captions and supports scheduling, publishing only what you have approved. Replies to comments and messages are handled only in set weekday check-ins on the packages that include them, never around the clock. Paid social, if you want it, runs on Facebook and Instagram through Meta Ads.",
    intro:
      "Your website and your social profiles should look and sound like the same business. Because one studio designs both, posts reuse your real brand colours, type and photography, and link people to pages that answer their questions.",
    deliverablesLead:
      "Organic management and paid social are priced separately. Your package fixes the platforms and the number of posts and videos; shoots, influencer fees and ad budgets are never assumed.",
    audience: [
      "Small businesses whose profiles have gone quiet or no longer match their website",
      "Owners who know they should post regularly but do not have the time",
      "Businesses that want to approve every post before it goes live",
    ],
    problems: [
      { title: "Profiles go quiet for weeks", body: "Posting happens when someone has a spare hour, so the last update is months old when a customer checks." },
      { title: "Every post looks different", body: "Colours, fonts and tone change from post to post, so the profile does not feel like the business behind the website." },
      { title: "Posts do not lead anywhere", body: "Links point to a general homepage, or nowhere, so interested people have no clear next step." },
      { title: "Nobody can say what is working", body: "There is no simple monthly view of what was posted and how people responded." },
    ],
    deliverables: [
      { title: "Profile branding", body: "Profile images, cover art, bios and links that match your website, on the platforms agreed in your plan." },
      { title: "Content strategy", body: "Which platforms to use, what to post about and how often, based on your customers and services." },
      { title: "Content calendars", body: "Topics, formats and dates planned a month ahead around your services, seasons and events." },
      { title: "Branded graphics", body: "Posts and carousels designed to match your brand, made from your photos and properly licensed stock." },
      { title: "Promotional and short-form video", body: "Short videos and reels for your services and offers, edited from your footage with licensed music." },
      { title: "Captions", body: "Written in your voice, with hashtags chosen for relevance rather than volume." },
      { title: "Scheduling support", body: "Approved posts scheduled for the agreed dates, using each platform's official tools." },
      { title: "Reporting where it helps", body: "A short report on what was published and how people responded, where the platform provides useful data." },
      { title: "Community management", body: "Replies to comments and messages on your own accounts during set weekday check-ins, on Social Growth and Social Premium. Not 24/7, and not unlimited." },
      { title: "Paid social through Meta Ads", body: "An optional add-on: Facebook and Instagram campaigns in your own Meta ad account, with the ad budget paid directly to Meta." },
    ],
    sections: [
      {
        heading: "Organic social media management",
        body: "Organic means the profiles, posts and videos people see without you paying the platform. We manage it on Instagram, Facebook, LinkedIn, TikTok and YouTube, and on other platforms when your customers are there.",
        bullets: [
          "Usually one or two platforms where your customers already are, rather than all of them",
          "Profile branding, content strategy, branded graphics and short-form video",
          "Captions, content calendars and scheduling support",
          "Reporting where the platform provides useful data",
        ],
      },
      {
        heading: "Paid social: Meta Ads only",
        body: "Paid social campaigns run only on Facebook and Instagram, through Meta Ads. We do not manage paid campaigns on LinkedIn, TikTok, YouTube or any other platform.",
        bullets: [
          "Campaigns run in your own Meta ad account",
          "The ad budget is paid directly to Meta and is separate from our fee",
          "No campaign launch or budget change without your written approval",
          "No guaranteed conversions, sales or return on ad spend",
        ],
      },
      {
        heading: "How approval works",
        body: "You see every post before it goes live. Nothing is published without your written approval, and you can ask for changes before anything is scheduled.",
        bullets: [
          "The calendar is shared before the month begins",
          "Each post is approved in writing before it is scheduled",
          "Changes or removals are handled during business hours",
        ],
      },
      {
        heading: "You stay in control",
        body: "Your accounts stay yours. We work through the official partner and manager roles each platform provides, and our access is removed when the engagement ends.",
        bullets: [
          "Facebook and Instagram: you keep full control; we receive partner or task access",
          "LinkedIn: you stay Super admin; we work as Content admin",
          "YouTube: you stay Owner; we work as Manager or Editor",
          "Google Business Profile: you stay Primary owner; we work as Manager",
        ],
      },
      {
        heading: "Good to know",
        bullets: [
          "Videos are made from your own footage, licensed stock, and screen and graphic animation",
          "On-location photo or video shoots are available only by custom arrangement and quotation",
          "Influencer fees and ad budgets are always separate",
          "Music in videos comes only from licensed or commercial-use libraries",
        ],
        links: [
          { to: "/services/video-production", label: "Video production" },
        ],
      },
      {
        heading: "What we do not do",
        body: "We do not promise follower growth, reach or viral posts. We focus on consistent, on-brand content that represents your business well.",
        bullets: [
          "No guaranteed followers, likes, reach or sales",
          "No publishing or ad launches without your written approval",
          "No bought followers, engagement schemes or invented reviews",
          "No open-ended posting: post and video volumes are fixed by your package",
          "No round-the-clock replies: community management runs in set weekday check-ins only",
        ],
        links: [
          { to: "/blog/website-and-social-media-work-together", label: "How your website and social media work together" },
          { to: "/blog/professional-brand-identity-small-business", label: "Building a professional brand identity" },
        ],
      },
    ],
    process: [
      { title: "Free consultation", body: "A free call about your business, your customers and the platforms worth your time." },
      { title: "Plan the month", body: "A written plan and a content calendar for the month ahead, with the platforms, posts and videos agreed." },
      { title: "Create and approve", body: "Posts, carousels and short videos are designed and written, then sent to you for written approval." },
      { title: "Publish and report", body: "Approved posts are scheduled, and a short monthly report shows what was published and how people responded." },
    ],
    addOn: {
      id: "community-management",
      eyebrow: "Community management",
      title: "Community management, with clear limits",
      lead: "Replying to comments and messages is a paid service with defined responsibilities, platforms, hours and limits. It is included in Social Growth and Social Premium at the levels below and is not part of Social Essentials. More frequent check-ins, or community management on its own, are quoted separately. It is never 24/7 and never unlimited.",
      groups: [
        {
          key: "responsibilities",
          heading: "What we do",
          items: [
            "Reply to comments and direct messages on your own business accounts, using a reply guide you approve at setup",
            "Hide or flag spam and abusive comments, following a moderation policy agreed with you",
            "Escalate complaints, reviews, refund requests and any legal, medical or safety matter to you the same business day it is seen",
            "Send a short weekly summary of what was handled and what was escalated",
          ],
        },
        {
          key: "platforms",
          heading: "Platforms",
          items: [
            "Only the platforms this service already supports: Instagram, Facebook, LinkedIn, TikTok and YouTube",
            "Only the business accounts in your package, where the platform allows comments or messages",
            "Through the official partner and manager roles each platform provides",
          ],
        },
        {
          key: "hours",
          heading: "Hours and response times",
          items: [
            "Set check-in windows during Eastern-time business hours, Monday to Friday",
            "Social Growth: Monday, Wednesday and Friday, up to 20 minutes per check; routine replies within 2 business days",
            "Social Premium: every business day, up to 20 minutes per check; routine replies within 1 business day",
            "Social Essentials: one check a week, with comments and messages flagged for you to answer",
            "No evenings, weekends or statutory holidays unless separately quoted",
          ],
        },
        {
          key: "limits",
          heading: "Limits",
          items: [
            "Not a 24/7 service, and not unlimited: check-ins are timed and fixed by your package",
            "No crisis PR, legal or medical advice: those matters go straight to you",
            "No buying followers, likes or fake engagement, ever",
            "You approve replies on sensitive topics before they are sent",
            "You keep ownership of your accounts and your own admin access",
          ],
        },
      ],
      note: "A new type of answer that the reply guide does not cover needs your approval first. Your written plan names the accounts, the check-in days and the person we escalate to.",
    },
    clientProvides: [
      "Access to each profile through the platform's official partner or manager roles",
      "Your logo, brand colours, photos and any footage you want used",
      "The services, offers and events you want to promote",
      "One person who approves posts in writing",
      "For community management: an approved reply guide and a contact for same-day escalations",
      "An ad budget paid directly to Meta, only if you choose paid social on Facebook or Instagram",
    ],
    timeline: "The first calendar is scheduled after your consultation and written plan. Audience growth depends on your market, content and consistency, so no follower or reach number is promised.",
    pricing: {
      published: true,
      title: "What social media management costs",
      lead: "Three organic packages with fixed platforms, post and video counts, plus a one-time setup fee that covers a profile audit, a brand template kit, content pillars, the reply guide and access setup. Meta Ads is a separate add-on, and its ad budget is paid by you directly to Meta.",
      note: "Any paid social budget is paid directly to Meta and is separate from our fee. Shoots and influencer fees are not included.",
      adPayee: "Meta",
      highlightsTitle: "Included in management",
      highlights: [
        "Profile branding and content strategy",
        "Branded graphics and short-form video",
        "Captions, calendars and scheduling support",
        "Reporting where it helps",
        "Optional Meta Ads on Facebook and Instagram",
      ],
      planPoints: [
        "The platforms we manage",
        "How many posts and short videos you get each month",
        "How approvals and revisions work",
        "The monthly fee",
      ],
    },
    technologies: ["Meta Business Suite", "Meta Ads", "Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube", "Google Business Profile"],
    relatedProjects: [],
    relatedServices: ["google-ads-management", "video-production", "digital-growth-bundles", "website-design", "website-seo"],
    guideSlug: "website-and-social-media-work-together",
    guides: [
      { slug: "website-and-social-media-work-together", label: "How your website and social media work together" },
      { slug: "professional-brand-identity-small-business", label: "A professional brand identity for a small business" },
      { slug: "measure-website-and-ad-performance", label: "Measuring website and ad performance" },
    ],
    faq: [
      { question: "Will you post anything without my approval?", answer: "No. You see every post before it goes live, and nothing is published without your written approval." },
      { question: "Who owns my social media accounts?", answer: "You do. We work through the official partner and manager roles each platform provides, you keep the owner or full-control role, and our access is removed when the engagement ends." },
      { question: "Which platforms do you manage?", answer: "For organic content: Instagram, Facebook, LinkedIn, TikTok and YouTube, and other platforms when your customers are there. We usually recommend the one or two platforms where your customers already are, rather than all of them. Paid advertising is offered on Facebook and Instagram only, through Meta Ads." },
      { question: "Do you run paid ads on TikTok, LinkedIn or YouTube?", answer: "No. Paid social campaigns are managed only on Facebook and Instagram, through Meta Ads. On other platforms we manage organic content only." },
      { question: "Do you guarantee more followers or sales?", answer: "No. Follower growth, reach and sales depend on your market, your offer and many things outside our control. We focus on consistent, on-brand content and report honestly on how it performs." },
      { question: "Do you reply to comments and messages?", answer: "Yes, within set limits. Social Growth includes check-ins on Monday, Wednesday and Friday with routine replies within 2 business days, and Social Premium includes a check-in every business day with routine replies within 1 business day, during Eastern-time business hours. Social Essentials does not include replies: we check once a week and flag comments and messages for you. Replies follow a guide you approve, and it is never a 24/7 or unlimited service." },
      { question: "What happens with complaints or sensitive messages?", answer: "We do not answer them ourselves. Complaints, reviews, refund requests and any legal, medical or safety matter are passed to you the same business day they are seen, and sensitive replies are sent only after you approve them. We do not provide crisis PR, legal or medical advice." },
      { question: "Do you cover evenings, weekends or holidays?", answer: "No. Check-ins happen in set windows during Eastern-time business hours, Monday to Friday. Evenings, weekends and statutory holidays are not covered unless they are separately quoted." },
      { question: "Is advertising spend included?", answer: "No. If you choose paid social on Facebook or Instagram, the ad budget is paid directly to Meta from your own ad account and is separate from our fee." },
      { question: "How much does social media management cost?", answer: "Social Essentials is $600 a month, Social Growth $1,200 and Social Premium $1,700, each with a $400 one-time setup fee, in CAD plus applicable taxes. Meta Ads management is an add-on at $450 a month with a $350 setup fee, and the ad budget is paid directly to Meta. Every package has a minimum term of three months." },
      { question: "Do you photograph or film my business?", answer: "Shoots are not part of the standard service. Content is made from your own photos and footage, properly licensed stock, and screen and graphic animation. On-location filming is available only by custom arrangement and quotation, where we have the resources to deliver it." },
    ],
  },
  {
    slug: "video-production",
    group: "marketing",
    engagement: "consultation",
    secondaryCta: "demo",
    ctaLabel: serviceCtaLabels.consultation,
    name: "Video Production",
    shortName: "Video production",
    category: "Marketing",
    platforms: ["Platform-independent", "YouTube", "TikTok", "Facebook & Instagram"],
    iconKey: "video",
    image: "/services/video-production.webp",
    imageAlt: "Illustration for video production: the service name beside a clapperboard icon",
    heroProjects: [],
    catalogueDescription: "Promotional videos, website walkthroughs, branded social media cuts, voice-over and motion graphics, produced remotely from screen recordings, your footage and licensed stock.",
    tags: ["Remote production", "Website walkthroughs", "Honest labels"],
    keywords: ["video production", "promotional video", "website walkthrough video", "social media video", "voice-over", "motion graphics"],
    lastModified: "2026-12-13",
    primaryIntent: "video production for small businesses Toronto",
    seoTitle: "Video Production for Small Businesses | MSPixelPulse",
    metaDescription:
      "Remote video production for Toronto and GTA businesses: promo videos, website walkthroughs, social cuts, voice-over and motion graphics, priced on request.",
    eyebrow: "Video production",
    headline: "Video production for small businesses, produced remotely.",
    summary:
      "Short, branded videos that explain your business, show your website at work and give your social profiles something worth watching. MSPixelPulse produces promotional videos, website walkthroughs, vertical social media cuts, voice-over, motion graphics and captions, remotely, from screen recordings, your own footage and licensed stock. On-location filming is available only by custom arrangement and quotation.",
    intro:
      "The studio that designs your website can also explain it on video. Because the same person builds the pages and the video, a walkthrough shows the real site, and a promo uses the same colours, type and message as everything else your customers see.",
    deliverablesLead:
      "Your written plan fixes the number of videos, their length, the formats, the voice and the revision rounds. On-location filming, voice artists and ad budgets are never assumed.",
    audience: [
      "Businesses that want a short promo for their website, profiles or presentations",
      "Owners who want a walkthrough that shows customers how to use their website, portal or booking flow",
      "Teams that need vertical cuts for Reels, TikTok and Shorts made from the same message",
    ],
    problems: [
      { title: "Your website has no video, or an outdated one", body: "Visitors who would rather watch than read get nothing that explains your service in under a minute." },
      { title: "Customers do not know how your site works", body: "Booking, ordering or a client area gets the same questions again and again, because nobody has shown how it works." },
      { title: "Social video looks different every time", body: "Clips are edited in different styles and lengths, so they do not feel like the business behind the website." },
      { title: "Filming feels out of reach", body: "A crew and a shoot day can cost more than the message needs, when screen recordings, your own footage and licensed stock would do the job." },
    ],
    deliverables: [
      { title: "Promotional videos", body: "Short brand or offer videos for your website, profiles and presentations, scripted around one clear message and ending with one next step." },
      { title: "Website walkthrough videos", body: "Narrated tours of your website, portal or booking flow, recorded from the real pages on laptop and phone frames, with sample data where privacy needs it." },
      { title: "Branded social media videos", body: "Vertical cuts for Reels, TikTok and YouTube Shorts, and square cuts where they fit, made from the same script so every version stays on message." },
      { title: "Voice-over", body: "A synthetic (AI text-to-speech) voice, always described as synthetic, or a voice artist arranged and quoted separately." },
      { title: "Motion graphics and captions", body: "Animated titles, logo reveals and on-screen labels, a captions file and a transcript, and on-screen captions for social cuts if you want them." },
      { title: "Licensed music and stock", body: "Music and stock footage only from licensed or commercial-use libraries, with stock actors labelled as stock and never presented as your customers." },
    ],
    sections: [
      {
        heading: "Remote-first production",
        body: "Most videos are produced without a film crew. Remote production can be part of a package, and it is built from material that already exists or can be recorded on screen.",
        bullets: [
          "Screen recordings of your website, portal or app, shown on laptop and phone frames",
          "Photos and footage you own, and licensed stock footage",
          "Motion graphics, captions and a voice-over chosen by you",
          "Delivered in the formats your website and social profiles need",
        ],
      },
      {
        heading: "On-location filming: by custom arrangement only",
        body: "On-location shoots are not a standard part of this service and are never promised. If your project needs filming at your premises, we will tell you honestly whether we have the resources to deliver it, and quote it separately before anything is booked.",
      },
      {
        heading: "Voice-over: synthetic or human, always labelled",
        body: "The videos on this page use synthetic (AI text-to-speech) narration, and they say so where they are shown.",
        bullets: [
          "A synthetic voice, clearly described as synthetic wherever the video is published",
          "A professional voice artist, arranged and quoted separately",
          "A synthetic voice is never presented as a human recording",
        ],
      },
      {
        heading: "What we do not do",
        body: "We do not promise views, reach, followers or leads. A video helps explain your business; what it achieves depends on your offer, your audience and where it is shown.",
        bullets: [
          "No guaranteed views, reach, followers or leads",
          "No on-location shoot unless it is agreed and quoted in writing",
          "No stock actor presented as a customer, client or member of your team",
          "No unlicensed music or footage",
        ],
      },
      {
        heading: "Our own videos, labelled honestly",
        body: "Every video shown on this page was produced by MSPixelPulse for its own website. The narration is synthetic, people on screen are licensed stock footage of actors and never clients, and each project walkthrough is labelled as a live client website or a demo website.",
        links: [
          { to: "/projects/nexus-education-private-school#project-video", label: "Nexus Education walkthrough" },
          { to: "/projects/unity-and-hope-home-care#project-video", label: "Unity & Hope walkthrough" },
          { to: "/projects/savora-kitchen-table#project-video", label: "SAVORA walkthroughs" },
        ],
      },
    ],
    process: [
      { title: "Free consultation", body: "A free call about what the video should explain, who will watch it and where it will be shown." },
      { title: "Script and storyboard", body: "A written script and a simple storyboard, approved by you before any production starts." },
      { title: "Produce", body: "Screen recordings, footage, motion graphics, voice-over and captions put together into a first cut." },
      { title: "Review and deliver", body: "Changes within the agreed revision rounds, then the final files in the formats in your plan." },
    ],
    clientProvides: [
      "The message, the offer and the one action you want viewers to take",
      "Access to the website, portal or app to record, ideally a copy with sample data rather than real customer details",
      "Your logo, colours, fonts and any photos or footage you own",
      "Confirmation that anyone of yours who appears on screen has agreed to it",
      "Written approval of the script, the voice and the final cut",
    ],
    timeline: quoteTimeline,
    pricing: {
      onRequest: true,
      lead: "Pricing for video production is available on request after a free consultation. Your written plan states the videos, their length and formats, the voice, the revision rounds and the fee before anything starts.",
      note: "On-location filming and voice artists are quoted separately, only when agreed. Video production involves no ad spend; if you later promote a video, the ad budget is paid directly to the platform and is not part of our fee.",
      highlightsTitle: "What video production can cover",
      highlights: [
        "Promotional and website walkthrough videos",
        "Vertical and square cuts for social media",
        "Synthetic voice-over, or a voice artist quoted separately",
        "Motion graphics, captions and a transcript",
        "Remote production; on-location filming by custom quote only",
      ],
      planPoints: [
        "The videos, their length and the formats you receive",
        "Whether the voice is synthetic or a voice artist",
        "How many revision rounds are included",
        "The timeline and the fee",
        "How you may use the finished files, and the licences for stock and music",
      ],
    },
    technologies: ["Screen recording", "Motion graphics", "Text-to-speech voice-over", "Captions (WebVTT)", "Licensed stock footage", "Vertical video"],
    relatedProjects: [],
    relatedServices: ["social-media-management", "digital-growth-bundles", "website-design", "google-ads-management"],
    guideSlug: "website-and-social-media-work-together",
    guides: [
      { slug: "website-and-social-media-work-together", label: "How your website and social media work together" },
      { slug: "professional-brand-identity-small-business", label: "A professional brand identity for a small business" },
    ],
    faq: [
      { question: "Do you film on location?", answer: "Not as a standard service. Videos are produced remotely from screen recordings, your own footage and licensed stock. On-location filming is available only by custom arrangement and quotation, where we have the resources to deliver it, and it is never assumed in a plan." },
      { question: "Is the narration in your videos a real person?", answer: "No. The narration in our own videos is synthetic (AI text-to-speech), and each video says so. For your video you can choose a synthetic voice, clearly described as synthetic, or a voice artist arranged and quoted separately." },
      { question: "Are the people in your videos your clients?", answer: "No. People in our promotional videos are licensed stock footage of actors, labelled as stock. They are not MSPixelPulse clients, and stock actors are never presented as your customers or staff either." },
      { question: "Can video be part of a package?", answer: "Yes. Remote video production can be added to a website and marketing package as an optional add-on, scoped and priced in your written plan." },
      { question: "Will a video get views or leads?", answer: "No one can promise that. Views, reach and leads depend on your offer, your audience and where the video is shown. We focus on a clear, honest video that represents your business well." },
      { question: "How much does video production cost?", answer: "Pricing is available on request after a free consultation. Your written plan states the videos, formats, voice, revisions and fee before anything starts." },
      { question: "Do you add captions?", answer: "Yes. Every video can come with a captions file and a transcript, and social cuts can have on-screen captions if you want them." },
      { question: "Who can use the finished video?", answer: "Your written plan states the files you receive and how you may use them. Licensed stock footage and music stay under their own licence terms, which we explain before delivery." },
    ],
  },
  {
    slug: "digital-growth-bundles",
    group: "marketing",
    engagement: "consultation",
    secondaryCta: "demo",
    ctaLabel: packageCtaLabel,
    name: "Website & Digital Marketing Bundles",
    shortName: "Website and marketing bundles",
    category: "Marketing",
    platforms: ["Platform-independent"],
    iconKey: "bundle",
    image: "/services/digital-growth-bundles.webp",
    imageAlt: "Illustration for website and marketing bundles: the title beside a layers icon",
    heroProjects: [],
    catalogueDescription: "Three packages, Digital Launch, Business Growth and Complete Digital Partnership, that combine your website and marketing under one written plan.",
    tags: ["Three packages", "One proposal", "One point of contact"],
    keywords: ["digital marketing packages", "website and marketing bundle", "small business marketing", "Google Ads", "social media"],
    lastModified: "2026-12-15",
    primaryIntent: "website and digital marketing bundles",
    seoTitle: "Website and Digital Marketing Bundles | MSPixelPulse",
    metaDescription:
      "Website and marketing bundles for small businesses: a website, Google Ads, social media and local SEO planned together by one studio, at published prices.",
    eyebrow: "Website and digital marketing bundles",
    headline: "Website and digital marketing bundles for small businesses.",
    summary:
      "Get your website, social media and Google Ads planned together and handled by one founder-led studio. A bundle combines website work with marketing set-up or ongoing marketing, so your pages, profiles, posts and ads support each other instead of being run by three different suppliers.",
    intro:
      "A package is one plan, one written proposal and one point of contact for work that is often split between a web designer, an ads freelancer and a social media agency. There are three packages with published prices, each confirmed after a free consultation and scoped to what one founder-led studio can deliver well.",
    deliverablesLead:
      "Every package shares the same ground rules. Your written proposal confirms the exact contents, and ad budgets are paid directly to Google or Meta, never as part of a package.",
    audience: [
      "New businesses that need a website, profiles and analytics set up properly from the start",
      "Established businesses ready to add advertising and social content to a new or redesigned website",
      "Owners who would rather work with one studio than coordinate several suppliers",
    ],
    problems: [
      { title: "Three suppliers, three plans", body: "The website, the ads and the social posts are each handled by someone different, and none of them sees the whole picture." },
      { title: "Ads and posts send people to the wrong page", body: "Campaigns point at a homepage that was never designed for them, so interested visitors do not find what they came for." },
      { title: "Nobody measures the whole journey", body: "Each supplier reports its own numbers, so it is hard to see which work actually led to inquiries." },
      { title: "Accounts are scattered", body: "Logins for the domain, the website, the ad account and the profiles sit with different people, which makes changes slow and risky." },
    ],
    packages: growthPackages,
    deliverables: [
      { title: "One written proposal", body: "What is included, what is not, the timeline and the price, confirmed in writing before any work starts." },
      { title: "One point of contact", body: "You work with the founder who plans the website and the marketing, so nothing is lost between suppliers." },
      { title: "Accounts in your name", body: "Your domain, website, Google Ads account and social profiles stay in your name throughout." },
      { title: "Your approval first", body: "Pages, posts and campaigns go live only after you approve them in writing." },
      { title: "Joined-up measurement", body: "Tracking set up once and shared by your website, ads and social media, so the reports tell one story." },
      { title: "Ad budgets kept separate", body: "Any ad budget is paid by you directly to Google or Meta and is never part of a package fee." },
    ],
    sections: [
      {
        heading: "How a package is put together",
        body: "Every package starts from what your business needs now. The consultation looks at your current website, your customers and your budget, and the proposal recommends only the parts that make sense, even if that means a smaller package or a single service.",
        bullets: [
          "A website first when the current one cannot support ads or social traffic",
          "Google Ads when people already search for what you offer",
          "Social content when your customers choose businesses through those platforms",
          "Maintenance and reporting when you want the whole system looked after",
        ],
      },
      {
        heading: "Good to know",
        bullets: [
          "Ad budgets are paid directly to Google or Meta and are not part of any bundle",
          "You own all your accounts, and you keep everything if you leave",
          "Nothing is published and no campaign launches without your written approval",
          "No bundle guarantees leads, sales, followers or rankings",
        ],
      },
      {
        heading: "Optional add-ons",
        body: "Two services can be added to a package when they fit your plan. Each is agreed in writing before it starts.",
        bullets: [
          "Remote video production: a promotional video, a website walkthrough or short social media cuts, made from screen recordings, your footage and licensed stock, quoted separately",
          "Community management beyond your package: more frequent weekday check-ins, with the same limits, quoted separately",
        ],
        links: [
          { to: "/services/video-production", label: "Video production" },
          { to: "/services/social-media-management#community-management", label: "Community management limits" },
        ],
      },
      {
        heading: "When a package is not the right fit",
        body: "If you only need a website, the published website plans are simpler. If you only need ads or social content, the individual services can be arranged on their own.",
        links: [
          { to: "/pricing", label: "Published website plans" },
          { to: "/services/google-ads-management", label: "Google Ads management" },
          { to: "/services/social-media-management", label: "Social media management" },
        ],
      },
    ],
    process: [
      { title: "Free consultation", body: "A free call about your business, your current website and accounts, and what you want to improve first." },
      { title: "Written proposal", body: "A proposal that names the bundle contents, the timeline and the price, with ad budgets listed separately." },
      { title: "Build and set up", body: "Website work, tracking, profiles and campaigns are prepared, and each goes live only after your approval." },
      { title: "Run, report and review (monthly packages)", body: "On Business Growth and Complete Digital Partnership: ongoing marketing and care, one combined monthly report and a regular call to agree what comes next. Digital Launch is a one-time project and ends at launch." },
    ],
    clientProvides: [
      "Access to your domain, current website, analytics and social profiles, or approval to set them up in your name",
      "Your logo, brand colours, photos and the services you want to promote",
      "An ad budget paid directly to Google or Meta, if the bundle includes advertising",
      "One person who approves pages, posts and campaigns in writing",
    ],
    timeline: quoteTimeline,
    pricing: {
      published: true,
      title: "What a website and marketing bundle costs",
      lead: "Website work is charged at its published price. The bundle saving comes only from the marketing fees: setup fees are halved and the monthly fees are lower than buying each service separately. Prices are in CAD, plus applicable taxes.",
      note: "Ad budgets are paid directly to Google or Meta and are never part of a bundle. Website plans keep their published starting prices on the pricing page.",
      adPayee: "Google or Meta",
      highlightsTitle: "Three packages",
      highlights: [
        "Digital Launch: website, foundational SEO, analytics and profile setup for a new online presence",
        "Business Growth: website, SEO, Google Ads and social media for established businesses",
        "Complete Digital Partnership: ongoing monthly website care, SEO, marketing and reporting",
      ],
      planPoints: [
        "Which services the bundle includes, and what each covers",
        "Any one-time fee and the monthly fee",
        "The timeline for the website and the first campaigns or posts",
        "Who approves pages, posts and campaigns",
        "That every account stays in your name",
      ],
    },
    technologies: ["Website design and development", "Google Ads", "Social media", "Local SEO", "Google Analytics 4", "Client portal"],
    relatedProjects: [],
    relatedServices: ["google-ads-management", "social-media-management", "small-business-websites", "website-maintenance"],
    guideSlug: "google-ads-vs-seo-small-business",
    guides: [
      { slug: "google-ads-vs-seo-small-business", label: "Google Ads vs SEO for a small business" },
      { slug: "website-and-social-media-work-together", label: "How your website and social media work together" },
      { slug: "measure-website-and-ad-performance", label: "Measuring website and ad performance" },
    ],
    faq: [
      { question: "What is included in a website and marketing bundle?", answer: "Digital Launch is a one-time project: a website, analytics setup, expanded local SEO, a social template kit and up to 2 social profiles set up. Business Growth adds monthly marketing to a new or redesigned website: copywriting, expanded local SEO, Google Ads Starter, Social Essentials and conversion tracking. Complete Digital Partnership is ongoing: Google Ads Growth, Social Growth, 3 hours of website maintenance a month, one combined report and call, client portal access and a quarterly local SEO check." },
      { question: "Is ad spend included in a bundle?", answer: "No. Ad budgets are paid by you directly to Google or Meta and are never part of a bundle fee." },
      { question: "How much does a bundle cost?", answer: "Digital Launch is your website at its published price plus $650 one-time. Business Growth is $950 a month plus $425 one-time setup, with the website, copywriting and local SEO at their published prices. Complete Digital Partnership is $1,825 a month plus $550 one-time setup. All prices are in CAD, plus applicable taxes, and ad budgets are paid separately to Google or Meta." },
      { question: "Where does the bundle saving come from?", answer: "Only from the marketing fees. Setup fees for Google Ads and social media are halved, and the monthly fees are lower than buying the same services separately. Website plans, add-ons and the $25 hourly maintenance rate are never discounted." },
      { question: "Do bundles guarantee more leads?", answer: "No. No bundle guarantees leads, sales, followers or rankings. Results depend on your market, offer and budget; we focus on careful work and honest reporting." },
      { question: "Who owns the website and the accounts?", answer: "You do. The domain, website, Google Ads account and social profiles stay in your name, and you keep everything if you stop working with us." },
      { question: "Can I start with a website and add marketing later?", answer: "Yes. Many businesses start with a website and add Google Ads or social media once the site is ready to turn visitors into inquiries." },
      { question: "Can I try the website part before committing?", answer: "Yes. The free website demo shows a personalized home-page concept before you pay for anything, and there is no obligation to continue." },
    ],
  },
];

// Marketing services that lead with a free consultation (engagement: "consultation").
export function isConsultationService(service) {
  return service?.engagement === "consultation";
}

// Consultation services whose prices are published (from marketingPricing.js).
export function hasPublishedPrices(service) {
  return service?.pricing?.published === true;
}

// The card shown instead of a price on those pages. No figure is ever shown
// for these services. Each page's pricing note says who the ad budget is paid
// to; pricing.adPayee names that platform for the contact form hint.
export function onRequestPricingFor(service) {
  return {
    name: "Pricing on request",
    priceLine: "Free consultation first",
    summary: "After a free consultation we send a written plan with the price. Nothing starts until you approve it.",
    highlightsTitle: service?.pricing?.highlightsTitle || "Included",
    highlights: service?.pricing?.highlights || [],
    pointsTitle: "Your written plan states",
    points: service?.pricing?.planPoints || [],
  };
}

// Primary and secondary actions on each service page (owner decision, 13 Dec
// 2026). Shared by ServiceDetail.jsx and the prerendered snapshot so both show
// the same buttons in the same order.
// - Website development and design services lead with the free website demo.
// - Search and accessibility work lead with the free website audit.
// - Website maintenance leads with a personalized quote.
// - Services priced on request lead with their own consultation label.
export { serviceCtaLabels };

const auditFirstServices = new Set(["website-seo", "website-accessibility"]);
const quoteFirstServices = new Set(["website-maintenance"]);

export function serviceActions(service) {
  if (isConsultationService(service)) {
    const secondary = service.secondaryCta === "demo" ? "demo" : "audit";
    return {
      primary: "contact",
      contactLabel: service.ctaLabel || serviceCtaLabels.consultation,
      hero: ["contact", secondary],
      band: ["contact", secondary],
    };
  }
  if (quoteFirstServices.has(service?.slug)) {
    return {
      primary: "contact",
      contactLabel: serviceCtaLabels.quote,
      hero: ["contact", "audit"],
      band: ["contact", "audit", "demo"],
    };
  }
  if (auditFirstServices.has(service?.slug)) {
    return { primary: "audit", contactLabel: serviceCtaLabels.discuss, hero: ["audit", "demo"], band: ["audit", "demo", "contact"] };
  }
  return { primary: "demo", contactLabel: serviceCtaLabels.discuss, hero: ["demo", "audit"], band: ["demo", "audit", "contact"] };
}
export const marketingPricingPath = "/pricing#digital-marketing-pricing";

export function getServicePage(slug) {
  return servicePages.find((service) => service.slug === slug);
}

export function servicePath(slug) {
  return `/services/${slug}`;
}

const cadFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

function planPriceLine(plan) {
  return [plan.pricePrefix, cadFormatter.format(plan.price), plan.priceSuffix].filter(Boolean).join(" ");
}

// Price cards for a service page. Every figure comes from src/data/plans.js
// (the same records the /pricing page renders), so a service page can never
// show a price that /pricing does not.
export function servicePricingItems(service) {
  const pricing = service?.pricing || {};
  const planItems = (pricing.plans || [])
    .map((key) => pricingPlans.find((plan) => plan.key === key))
    .filter(Boolean)
    .map((plan) => ({
      key: `plan-${plan.key}`,
      name: plan.name,
      priceLine: planPriceLine(plan),
      summary: plan.summary,
      // Opt-in per page, so only pages that compare packages show the
      // audience and feature list from /pricing.
      ...(pricing.planDetails
        ? { bestFor: plan.bestFor || "", features: plan.features || [] }
        : {}),
    }));
  const builderItems = (pricing.builder || [])
    .map((id) => planBuilderServices.find((item) => item.id === id))
    .filter(Boolean)
    .map((item) => ({
      key: `builder-${item.id}`,
      name: item.label,
      priceLine: item.mode === "custom"
        ? `From ${cadFormatter.format(item.basePrice)} CAD + custom scoping`
        : `From ${cadFormatter.format(item.basePrice)} CAD`,
      summary: `${item.description} Listed in the pricing builder.`,
    }));
  return [...planItems, ...builderItems];
}

export function servicesByGroup(items = servicePages) {
  return serviceGroups
    .map((group) => ({
      ...group,
      services: items.filter((service) => service.group === group.id),
    }))
    .filter((group) => group.services.length > 0);
}

const labelRoutes = [
  [/e-?commerce|online store|shopping|storefront|woocommerce/i, "ecommerce-development"],
  [/google ads|\bppc\b|pay[- ]per[- ]click|paid search|search ads/i, "google-ads-management"],
  [/video production|promo(tional)? video|walkthrough video|voice-?over|motion graphics/i, "video-production"],
  [/social media|instagram|facebook|tiktok|linkedin posts/i, "social-media-management"],
  [/local seo|technical seo|search readiness|seo support|seo-ready|search optimization|structured data/i, "website-seo"],
  [/moodle|lms/i, "moodle-lms-development"],
  [/school|course catalogue|education website/i, "school-websites"],
  [/wordpress|elementor/i, "wordpress-development"],
  [/client portal|customer portal|parent portal|student portal/i, "client-portal-development"],
  [/react|frontend development/i, "react-development"],
  [/maintenance|support|updates/i, "website-maintenance"],
  [/accessib|aoda|wcag/i, "website-accessibility"],
  [/ux|interface/i, "ui-ux-design"],
  [/redesign|improvement/i, "website-redesign"],
  [/small business/i, "small-business-websites"],
  [/design|content structure|strategy/i, "website-design"],
  [/development|engineering|\bcustom\b/i, "web-development"],
];

export function servicePathForLabel(label = "") {
  const match = labelRoutes.find(([pattern]) => pattern.test(label));
  return match ? servicePath(match[1]) : "/services";
}

const editorialPillarRoutes = new Map([
  ["AI & Search", "website-seo"],
  ["Local SEO", "website-seo"],
  ["Performance & Care", "website-maintenance"],
  ["Design & UX", "ui-ux-design"],
  ["Content & Brand", "website-design"],
  ["Planning", "small-business-websites"],
  ["Platforms & Growth", "web-development"],
]);

export function servicePathForEditorialTopic(post = {}) {
  const topicalLabel = [post.category, ...(post.tags || [])].filter(Boolean).join(" ");
  const specificPath = servicePathForLabel(topicalLabel);

  if (specificPath !== "/services") return specificPath;

  const fallbackSlug = editorialPillarRoutes.get(post.pillar);
  return fallbackSlug ? servicePath(fallbackSlug) : "/services";
}

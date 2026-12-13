// Location hubs. There is one, on purpose: MSPixelPulse serves Brampton but has
// no Brampton storefront, and templated city pages would be doorway pages.
// Prices are referenced through `pricing.plans` (src/data/plans.js) only.
export const locationPages = [
  {
    slug: "web-design-brampton",
    path: "/web-design-brampton",
    city: "Brampton",
    region: "Ontario",
    name: "Web Design Brampton",
    eyebrow: "Serving Brampton businesses",
    title: "Web design for Brampton businesses that need a clearer path to customers.",
    summary:
      "MSPixelPulse plans, designs, builds, and improves responsive websites for businesses serving Brampton and the wider Greater Toronto Area, with published prices and a free demo before you commit.",
    intro:
      "A useful local-business website should make the offer, service area, proof, and next step easy to understand on a phone. MSPixelPulse combines content structure, responsive design, development, search foundations, and launch testing in one practical workflow, led by the person who builds the site.",
    seoTitle: "Web Design Brampton | Websites for Local Businesses | MSPixelPulse",
    metaDescription:
      "Web design for Brampton businesses: responsive websites from $1,000 CAD, WordPress, redesigns, e-commerce, local SEO foundations, and a free website demo.",
    image: "/hero/mspixelpulse-web-design-collaboration.webp",
    imageAlt: "A business owner and web designer planning a responsive website on a laptop and phone",
    heroProjects: ["unity-and-hope-home-care", "aimze-salon"],
    lastModified: "2026-12-12",
    transparency:
      "MSPixelPulse serves Brampton businesses remotely and across the GTA. This page describes a service area; it does not represent a Brampton storefront.",
    needs: [
      { title: "Say what you do and where", body: "Name the service and the areas you actually cover in plain words, on the first screen, without vague marketing language." },
      { title: "Make contact easy from a phone", body: "Calls, messages, quote requests, bookings, or purchases should take one tap from any page." },
      { title: "Show real proof", body: "Genuine work, accurate business details, clear policies, and useful answers do more than slogans." },
      { title: "Give each service its own page", body: "One focused page per service is easier for both customers and search engines to understand." },
    ],
    sections: [
      {
        heading: "What is specific to a Brampton business website",
        body: "Local customers usually compare more than one provider on their phone before they call, so a Brampton business website has to answer a few practical questions quickly. These points matter more than a generic checklist suggests.",
        bullets: [
          "Service area: many Brampton businesses also serve Mississauga, Caledon, Vaughan, and Etobicoke. List the places you genuinely travel to, and keep the same list on your Google Business Profile",
          "Language: if your customers are more comfortable in another language, plan which pages need it and who will translate them properly",
          "Address: show a street address only if customers visit you. A home-based or mobile business can state its service area instead",
          "Reviews: link to reviews on independent platforms rather than copying them into the site without a source",
        ],
        links: [
          { to: "/blog/brampton-web-design-conversion-checklist", label: "Brampton web design conversion checklist" },
          { to: "/blog/service-area-pages-without-doorway-content", label: "Service-area pages without doorway content" },
          { to: "/blog/bilingual-website-planning-canada", label: "Planning a bilingual website in Canada" },
          { to: "/blog/google-business-profile-website-leads", label: "Turning a Google Business Profile into website leads" },
        ],
      },
      {
        heading: "How to compare web designers in Brampton",
        body: "Quotes for the same website can differ by thousands of dollars. These questions make them comparable, whoever you hire.",
        bullets: [
          "Who does the work, and will you speak to that person?",
          "Which examples are live client websites, and which are demos or templates?",
          "Who will own the domain, the hosting account, and the website files?",
          "What exactly is included: pages, revisions, content, forms, and search setup?",
          "What does a change cost after launch, and is there a monthly fee?",
        ],
        links: [
          { to: "/blog/honest-case-studies-demo-labels-website-agency", label: "Why honest case-study labels matter" },
          { to: "/blog/domain-dns-email-ownership-checklist", label: "Domain, DNS, and email ownership checklist" },
          { to: "/about", label: "About MSPixelPulse and its founder" },
        ],
      },
      {
        heading: "How MSPixelPulse works with Brampton clients",
        body: "MSPixelPulse is a founder-led studio. Mahak Patel plans and builds the work, so the person you brief is the person who delivers it. Projects run remotely by video call, phone, WhatsApp, and email, and every scope is confirmed in a written quote before production starts. Project examples on this page are labelled as live client work, the founder's own freelance projects, the founder's in-house work, or demos.",
        links: [
          { to: "/projects", label: "Browse all projects with their labels" },
          { to: "/faq", label: "Read common questions" },
        ],
      },
    ],
    services: [
      {
        slug: "small-business-websites",
        title: "Small-business websites",
        body: "Published packages for a first or replacement website, from a one-page site to ten core pages.",
      },
      {
        slug: "website-redesign",
        title: "Website redesign",
        body: "Focused redesigns of dated or hard-to-use sites, with existing URLs and search visibility protected.",
      },
      {
        slug: "wordpress-development",
        title: "WordPress and Elementor",
        body: "New WordPress sites, plus fixes and rebuilds for existing WordPress and Elementor websites.",
      },
      {
        slug: "ecommerce-development",
        title: "E-commerce development",
        body: "Product discovery, mobile shopping, cart and checkout planning, payments, and launch checks for online stores.",
      },
      {
        slug: "website-seo",
        title: "Website SEO",
        body: "Technical checks, local search foundations, content architecture, internal links, structured data, and measurement readiness.",
      },
      {
        slug: "website-maintenance",
        title: "Website maintenance",
        body: "Content updates, WordPress updates, speed fixes, and health checks billed only for approved time.",
      },
    ],
    process: [
      { title: "Understand the business", body: "Confirm the customers, services, service area, proof, content, and most valuable next action." },
      { title: "Plan the page system", body: "Assign each search and customer intent to the right service, location, project, or guide page." },
      { title: "Design and build", body: "Create the agreed responsive experience with reusable components and truthful local context." },
      { title: "Verify the launch", body: "Check mobile layouts, forms, links, metadata, indexability, analytics readiness, and the production domain." },
    ],
    clientProvides: [
      "Your business name, logo, and the services you want to be found for",
      "The neighbourhoods and nearby cities you actually serve",
      "Real photos of your work, team, vehicle, or premises",
      "Your Google Business Profile link, if you have one",
      "Your domain login, or agreement to register one in your own name",
    ],
    pricing: {
      plans: ["one-page", "starter", "growth", "redesign"],
      lead: "Prices are the same wherever you are in the GTA. These are published starting points, and your written quote confirms the final scope and price.",
      note: "All prices are in CAD and exclude applicable tax. Hosting, domains, and paid tools are separate unless written into the quote.",
    },
    relatedProjects: [
      "unity-and-hope-home-care",
      "aimze-salon",
      "nexus-education-private-school",
    ],
    faq: [
      {
        question: "Does MSPixelPulse serve businesses in Brampton?",
        answer: "Yes. MSPixelPulse provides website design, development, redesign, e-commerce, SEO foundations, and support for businesses serving Brampton and the wider GTA. The site does not claim a Brampton storefront or office address.",
      },
      {
        question: "Is MSPixelPulse located in Brampton?",
        answer: "MSPixelPulse is a founder-led web studio in the Greater Toronto Area. Its published business location is Toronto, Ontario, and it serves Brampton clients remotely. There is no Brampton office to visit.",
      },
      {
        question: "How much does a website cost in Brampton?",
        answer: "MSPixelPulse publishes its starting prices: from $1,000 CAD for a one-page website, from $2,000 CAD for a Starter site of up to five core pages, and from $3,000 CAD for a Growth site of up to ten. Focused redesign work starts at $400 CAD. The written quote confirms the final price.",
      },
      {
        question: "Can you redesign an existing Brampton business website?",
        answer: "Yes. A redesign starts with a review of the current site so useful content and URLs are kept. Focused redesign work starts at $400 CAD, and a larger rebuild is quoted after the review. You can also run a free website audit first to see what needs attention.",
      },
      {
        question: "How do I choose the best web designer in Brampton for my business?",
        answer: "Ask who does the work, which portfolio pieces are live client sites rather than demos, who will own the domain and hosting, what is included in the price, and what changes cost after launch. A designer who answers those in writing is easier to trust than one with the lowest headline price.",
      },
      {
        question: "What kind of Brampton business website can MSPixelPulse build?",
        answer: "Projects can include small-business websites, service websites, WordPress sites, React interfaces, online stores, education websites, redesigns, forms, and approved integrations. The statement of work confirms the exact pages and features.",
      },
      {
        question: "Can my website be in more than one language?",
        answer: "Yes. Additional language versions can be scoped for the pages that need them. Translation should come from you or a professional translator rather than an automatic tool, and the quote states how many pages and languages are included.",
      },
      {
        question: "Can a new website guarantee better local rankings?",
        answer: "No. A website can improve relevance, clarity, indexability, speed, and conversion paths, but rankings also depend on competition, genuine reviews, local profiles, links, citations, authority, and ongoing business activity.",
      },
    ],
  },
];

export function getLocationPage(slug) {
  return locationPages.find((location) => location.slug === slug);
}

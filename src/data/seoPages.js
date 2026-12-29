import { site } from "./site.js";
import { pricingFaqs } from "./plans.js";
import { freeDemoFaqs } from "./freeDemo.js";

const absolute = (path = "/") => (path.startsWith("http") ? path : `${site.url}${path}`);
export const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const founderId = `${site.url}/about#mahak-patel`;
// Named references. A bare {"@id"} only means something on a page that also
// defines the entity, and most pages do not, so every author, publisher,
// provider and creator carries its type and name (checked by seo:validate).
export const organizationRef = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: `${site.url}/`,
};
export const founderRef = {
  "@type": "Person",
  "@id": founderId,
  name: "Mahak Patel",
  url: absolute("/about"),
};
// Project relationships whose work is credited to the founder rather than the agency.
const founderCredited = new Set(["founder-in-house", "founder-freelance"]);
export const seoReleaseDate = "2026-09-17";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  alternateName: site.alternateName,
  url: `${site.url}/`,
  email: site.email,
  logo: {
    "@type": "ImageObject",
    "@id": `${site.url}/#logo`,
    url: absolute("/icon-512.png"),
    contentUrl: absolute("/icon-512.png"),
    width: 512,
    height: 512,
    caption: site.name,
  },
  description: site.description,
  knowsAbout: [
    "Website design",
    "Web development",
    "WordPress development",
    "React development",
    "E-commerce development",
    "Moodle LMS development",
    "UX/UI design",
    "Technical SEO",
    "Website maintenance",
    "School website development",
    "Google Ads management",
    "Social media management",
    "Business process automation",
    "AI-assisted workflow automation",
  ],
  founder: founderRef,
  areaServed: [
    { "@type": "City", name: "Toronto, Ontario, Canada" },
    { "@type": "City", name: "Brampton, Ontario, Canada" },
    { "@type": "City", name: "Mississauga, Ontario, Canada" },
    { "@type": "AdministrativeArea", name: "Greater Toronto Area, Ontario, Canada" },
    { "@type": "Country", name: "Canada" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneDisplay,
    email: site.email,
    contactType: "sales and customer support",
    areaServed: "CA",
    availableLanguage: "English",
  },
  // Agency profiles only. The founder's own profiles belong to the Person below.
  sameAs: [site.linkedin, site.github, site.youtube],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  alternateName: site.alternateName,
  url: `${site.url}/`,
  description: site.description,
  inLanguage: "en-CA",
  publisher: organizationRef,
  creator: organizationRef,
};

export const founderJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": founderId,
  name: "Mahak Patel",
  url: absolute("/about"),
  jobTitle: "Founder, Web Developer & UX Designer",
  worksFor: organizationRef,
  sameAs: [site.portfolio, site.founderLinkedin],
};

export const seoPages = {
  home: {
    path: "/",
    title: "Web Design & Development Toronto | MSPixelPulse",
    description:
      "Online-first Canadian web design for businesses and schools in Toronto, Brampton, Mississauga and the GTA: WordPress, React, e-commerce, Moodle and SEO.",
    canonical: "/",
    image: "/hero/mspixelpulse-web-design-collaboration.webp",
    component: "src/pages/Home.jsx",
    jsonLd: [organizationJsonLd, websiteJsonLd],
    // Homepage redesign and free-demo promotion shipped 2026-12-12.
    lastModified: "2026-12-29",
  },
  projects: {
    path: "/projects",
    title: "Toronto Web Design Projects & Website Examples | MSPixelPulse",
    description:
      "Explore live MSPixelPulse web design work and clearly labeled website demos for small businesses, service brands, and education teams.",
    canonical: "/projects",
    image: "/projects/mockups/canstem-education.webp",
    component: "src/pages/Projects.jsx",
    jsonLd: [
      webPageJsonLd("/projects", "MSPixelPulse website projects and case studies", "CollectionPage"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Website projects", path: "/projects" },
      ]),
    ],
    lastModified: "2026-12-12",
  },
  services: {
    path: "/services",
    title: "Website Services Toronto | Design, Development & SEO",
    description:
      "Toronto web services: design, development, WordPress, React, e-commerce, SEO, Google Ads, social media, video, maintenance, Moodle LMS and education platforms.",
    canonical: "/services",
    component: "src/pages/Services.jsx",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${absolute("/services")}#webpage`,
        name: "MSPixelPulse web design and development services",
        url: absolute("/services"),
        isPartOf: { "@id": websiteId },
        about: organizationRef,
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
    lastModified: "2026-12-13",
  },
  pricing: {
    path: "/pricing",
    title: "Website Design Pricing & Cost Calculator | MSPixelPulse",
    description:
      "Published CAD prices for websites, online stores, website support, Google Ads, social media and growth packages, with setup fees and ad spend shown.",
    canonical: "/pricing",
    component: "src/pages/Pricing.jsx",
    jsonLd: [
      webPageJsonLd("/pricing", "MSPixelPulse website pricing"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Website pricing", path: "/pricing" },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${absolute("/pricing")}#faq`,
        mainEntity: pricingFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
    lastModified: "2026-12-15",
  },
  contact: {
    path: "/contact",
    title: "Contact MSPixelPulse | Brampton & Toronto Web Design",
    description:
      "Contact MSPixelPulse about website design, redesign, WordPress, React, Moodle LMS, e-commerce, maintenance, or small-business website support.",
    canonical: "/contact",
    component: "src/pages/Contact.jsx",
    jsonLd: [
      organizationJsonLd,
      webPageJsonLd("/contact", "Contact MSPixelPulse", "ContactPage"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
    lastModified: "2026-12-13",
  },
  freeWebsiteDemo: {
    path: "/free-website-demo",
    title: "Free Website Demo for Your Business | MSPixelPulse",
    description:
      "Request a free personalized website demo from MSPixelPulse. See a home-page concept for your business on desktop and mobile before choosing a website plan.",
    canonical: "/free-website-demo",
    image: "/hero/mspixelpulse-web-design-collaboration.webp",
    component: "src/pages/FreeWebsiteDemo.jsx",
    jsonLd: [
      webPageJsonLd("/free-website-demo", "Free website demo from MSPixelPulse"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Free website demo", path: "/free-website-demo" },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${absolute("/free-website-demo")}#faq`,
        url: absolute("/free-website-demo"),
        isPartOf: { "@id": websiteId },
        mainEntity: freeDemoFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
    lastModified: "2026-12-13",
  },
  blog: {
    path: "/blog",
    title: "Website & Local SEO Guides for Canadian Businesses — MSPixelPulse",
    description:
      "Practical website, local SEO, AI search, accessibility, performance, Moodle LMS, and growth guides for businesses and education teams in Canada.",
    canonical: "/blog",
    image: "/hero/mspixelpulse-web-design-collaboration.webp",
    component: "src/pages/Blog.jsx",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${absolute("/blog")}#webpage`,
        name: "MSPixelPulse website and digital growth guides",
        description:
          "People-first website, local SEO, AI search, accessibility, performance, content, learning platform, and conversion guidance for Canadian organizations.",
        url: absolute("/blog"),
        inLanguage: "en-CA",
        isPartOf: { "@id": websiteId },
        publisher: organizationRef,
      },
      // Matches the "Website design blog" crumb every article breadcrumb uses.
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Website design blog", path: "/blog" },
      ]),
    ],
    lastModified: seoReleaseDate,
  },
  about: {
    path: "/about",
    title: "About MSPixelPulse | Online-First Canadian Digital Agency",
    description:
      "MSPixelPulse is an online-first Canadian digital agency led by founder Mahak Patel, serving Toronto, Brampton, Mississauga, the GTA and clients across Canada.",
    canonical: "/about",
    image: "/about/mahak-patel.webp",
    component: "src/pages/About.jsx",
    jsonLd: [
      organizationJsonLd,
      founderJsonLd,
      webPageJsonLd("/about", "About MSPixelPulse", "AboutPage"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "About MSPixelPulse", path: "/about" },
      ]),
    ],
    // Online-first positioning and remote-working section added 2026-12-13.
    lastModified: "2026-12-29",
  },
  websiteAudit: {
    path: "/free-website-audit",
    title: "Free Website Audit | No Account Needed | MSPixelPulse",
    description:
      "Run a free website audit without an account: a plain-language report on any page's search basics, mobile and accessibility markup, security and speed signals.",
    canonical: "/free-website-audit",
    component: "src/pages/WebsiteAudit.jsx",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${absolute("/free-website-audit")}#tool`,
        name: "MSPixelPulse Free Website Audit",
        url: absolute("/free-website-audit"),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        description:
          "A first-pass audit of one web page covering search visibility basics, mobile and accessibility markup, security, link previews, and speed signals.",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
        provider: organizationRef,
      },
      webPageJsonLd("/free-website-audit", "Free website audit"),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Free website audit", path: "/free-website-audit" },
      ]),
    ],
    lastModified: "2026-12-12",
  },
  login: {
    path: "/login",
    title: "Portal Login — MSPixelPulse",
    description:
      "Secure access for approved MSPixelPulse client, developer, and admin workspaces.",
    canonical: "/login",
    robots: "noindex, nofollow",
    component: "src/pages/auth/Login.jsx",
  },
  // Unlisted page shared directly with clients. Never indexed, never in a sitemap.
  shareExperience: {
    path: "/share-your-experience",
    title: "Share your experience — MSPixelPulse",
    description:
      "A private page for MSPixelPulse clients to send a short testimonial for review before anything is published.",
    canonical: "/share-your-experience",
    robots: "noindex, nofollow",
    component: "src/pages/ShareExperience.jsx",
  },
  notFound: {
    path: "/404",
    title: "Page not found — MSPixelPulse",
    description:
      "The requested MSPixelPulse page could not be found. Return home or browse our website projects.",
    canonical: "/404",
    robots: "noindex, nofollow",
    component: "src/pages/NotFound.jsx",
  },
};

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function webPageJsonLd(path, name, type = "WebPage") {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    isPartOf: { "@id": websiteId },
    about: organizationRef,
    inLanguage: "en-CA",
  };
}

/**
 * VideoObject JSON-LD for one walkthrough. Only videos with the fields Google
 * requires (name, description, thumbnail, upload date) and a file to play are
 * described; anything else returns null.
 */
export function videoObjectJsonLd(video, { pageUrl, about } = {}) {
  const file = video?.sources?.find((source) => source.type === "video/mp4") || video?.sources?.[0];
  if (!video?.title || !video.description || !video.poster || !video.uploadDate || !file) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${pageUrl}#${video.id || "video"}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absolute(video.poster)],
    uploadDate: video.uploadDate,
    ...(video.isoDuration ? { duration: video.isoDuration } : {}),
    contentUrl: absolute(file.src),
    inLanguage: "en",
    ...(video.transcript?.length ? { transcript: video.transcript.join(" ") } : {}),
    ...(about ? { about } : {}),
    publisher: organizationRef,
  };
}

// `videos`: the page's walkthroughs (projectVideosFor in showcaseVideos.js).
// `verifiedOn`: the case study's verifiedOn date (caseStudyFor in
// caseStudies/index.js). Both are passed in rather than imported here, so the
// video catalogue and the case-study copy stay out of the main bundle that
// every page loads (this module is part of it).
// Search engines show about 160 characters of a meta description, and Bing
// reports longer ones as an error. Add the suffix only when it still fits.
export const META_DESCRIPTION_MAX = 160;
function withinDescriptionLimit(base, suffix) {
  const full = `${base}${suffix}`;
  return full.length <= META_DESCRIPTION_MAX ? full : base;
}

export function projectSeo(project, videos = [], { verifiedOn } = {}) {
  const path = `/projects/${project.slug}`;
  const projectId = `${absolute(path)}#project`;
  return {
    path,
    title: project.seoTitle || `${project.title} | MSPixelPulse Portfolio`,
    description:
      project.metaDescription ||
      withinDescriptionLimit(project.shortDescription || project.summary, " See the context, solution, technology, and outcome."),
    canonical: path,
    image: project.thumb,
    component: "src/pages/ProjectDetail.jsx",
    // A walkthrough video added to the page is a real content change.
    lastModified: [
      project.lastModified || seoReleaseDate,
      verifiedOn,
      ...videos.map((video) => String(video.uploadDate || "").slice(0, 10)),
    ]
      .filter(Boolean)
      .sort()
      .at(-1),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "@id": projectId,
        name: project.title,
        url: absolute(path),
        description: [project.shortDescription || project.summary, project.disclosure].filter(Boolean).join(" "),
        image: absolute(project.thumb),
        genre: project.websiteType,
        about: project.industry,
        // Founder in-house (employer) work and the founder's own freelance work are
        // credited to the founder, not the agency.
        creator: founderCredited.has(project.relationship) ? founderRef : organizationRef,
        keywords: [...(project.stack || []), ...(project.services || [])].join(", "),
      },
      {
        ...webPageJsonLd(path, `${project.title} case study`),
        mainEntity: { "@id": projectId },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Website projects", path: "/projects" },
        { name: project.title, path },
      ]),
      ...videos.map((video) => videoObjectJsonLd(video, { pageUrl: absolute(path), about: { "@id": projectId } })).filter(Boolean),
    ],
  };
}

export function blogPostSeo(post) {
  const path = `/blog/${post.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absolute(path)}#article`,
    headline: post.title,
    description: post.metaDescription,
    image: {
      "@type": "ImageObject",
      url: absolute(post.cover),
      caption: post.coverAlt,
      width: 1200,
      height: 675,
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.pillar || post.category,
    inLanguage: "en-CA",
    isAccessibleForFree: true,
    keywords: post.tags.join(", "),
    citation: post.resources?.map((resource) => resource.url),
    // Guides credited to the founder point at the Person entity on /about;
    // every other guide stays credited to the organization.
    author: post.author === "Mahak Patel"
      ? founderRef
      : organizationRef,
    publisher: {
      ...organizationRef,
      logo: { "@type": "ImageObject", url: absolute("/icon-512.png"), width: 512, height: 512 },
    },
    mainEntityOfPage: { "@id": `${absolute(path)}#webpage` },
  };

  return {
    path,
    title: post.seoTitle,
    description: post.metaDescription,
    canonical: path,
    image: post.cover,
    type: "article",
    component: "src/pages/BlogPost.jsx",
    lastModified: post.updatedAt,
    jsonLd: [
      article,
      {
        ...webPageJsonLd(path, post.title),
        mainEntity: { "@id": `${absolute(path)}#article` },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Website design blog", path: "/blog" },
        { name: post.title, path },
      ]),
    ],
  };
}

export function legalSeo(page, content) {
  const path = `/${page}`;
  return {
    path,
    title: `${content.title} — MSPixelPulse`,
    description: content.description,
    canonical: path,
    robots: "noindex, nofollow",
    component: "src/pages/LegalPage.jsx",
  };
}

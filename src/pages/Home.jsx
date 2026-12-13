import { lazy, Suspense, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuBriefcaseBusiness,
  LuCheck,
  LuChevronDown,
  LuCodeXml,
  LuGraduationCap,
  LuLayoutDashboard,
  LuLifeBuoy,
  LuMessageSquareText,
  LuPalette,
  LuPlay,
  LuPuzzle,
  LuSearchCheck,
  LuShare2,
  LuSparkles,
  LuTarget,
  LuX,
} from "react-icons/lu";
import Container from "../components/layout/Container.jsx";
import Feedback from "@/components/Feedback.jsx";
import { usePublicPortfolio } from "@/hooks/usePublicPortfolio.js";
import Meta from "@/components/Meta.jsx";
import ContactActions from "@/components/ContactActions.jsx";
import HeroVideo from "@/components/public/HeroVideo.jsx";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import PortalExperience from "@/components/public/PortalExperience.jsx";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { seoPages } from "@/data/seoPages.js";
import { applyProjectImageFallback } from "@/lib/projectImageFallback.js";
import { publishedProjects } from "@/data/projects.js";
import { isLiveClientWebsite, portfolioStats } from "@/lib/portfolioStats.js";
import { hasService, serviceCount, serviceUrl } from "@/data/serviceSlugs.js";
import { pricingPlans } from "@/data/plans.js";
import { allFaqs } from "@/data/faqs.js";
import { agencyPromoVideo, heroMedia } from "@/data/media.js";
import { freeDemoIncluded, freeDemoPath } from "@/data/freeDemo.js";
import { growthConsultCard, growthPackagesIntro, growthPricingNote, growthServices } from "@/data/growthServices.js";
import { projectCardSummary } from "@/lib/projectCardSummary.js";
import { useScrollReveal } from "@/hooks/useScrollReveal.js";

// Hero device mockups: loaded on demand so the capture catalogue stays out of
// the main bundle. Laptops and up fetch the chunk straight away; phones and
// tablets (where the devices sit under the copy) only a moment after the page
// has loaded, so neither the chunk nor its captures compete with the hero
// poster, the LCP element. Until it arrives an empty stage of the same size
// holds the space, so the page below never shifts. If the chunk fails to load
// (e.g. an old page after a deploy), it renders nothing, so the hero copy and
// buttons always stay up.
function afterPageLoad() {
  if (window.matchMedia?.("(min-width: 1024px)").matches) return Promise.resolve();
  return new Promise((resolve) => {
    const idle = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(resolve, { timeout: 2000 });
      else resolve();
    };
    const later = () => window.setTimeout(idle, 1500);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  });
}
// The package cards, and the growth section's styles (growth-services.css),
// arrive in their own chunk, outside the render-blocking stylesheet.
const PackageCards = lazy(() => import("@/components/services/PackageCards.jsx"));
const HeroShowcase = lazy(() =>
  afterPageLoad()
    .then(() => import("@/components/public/HeroShowcase.jsx"))
    .catch(() => ({ default: () => null })),
);

// Link to a dedicated service page when it exists, otherwise to its closest parent.
const servicePath = (slug, fallback) => serviceUrl(hasService(slug) ? slug : fallback);

const pillars = [
  {
    icon: LuBriefcaseBusiness,
    eyebrow: "Websites",
    title: "Websites that win trust for small businesses",
    body: "Clear, fast, mobile-first websites that explain what you do and make it easy for customers to contact, book or buy.",
    links: [
      ["Small business website design", servicePath("small-business-websites", "website-design")],
      ["WordPress and Elementor development", servicePath("wordpress-development", "web-development")],
      ["Website redesign", servicePath("website-redesign", "website-design")],
      ["UX and UI design", servicePath("ui-ux-design", "website-design")],
    ],
  },
  {
    icon: LuGraduationCap,
    eyebrow: "Education technology",
    title: "School websites and learning platforms",
    body: "Websites, Moodle learning environments and student-facing systems for private schools, tutoring centres and training providers.",
    links: [
      ["School website development", servicePath("school-websites", "web-development")],
      ["Moodle LMS development and customization", servicePath("moodle-lms-development", "web-development")],
      ["Education technology solutions", servicePath("education-technology", "moodle-lms-development")],
    ],
    featured: true,
  },
  {
    icon: LuLayoutDashboard,
    eyebrow: "Custom business systems",
    title: "Portals, web apps and automation",
    body: "When a brochure website is not enough: private client portals, custom web applications and automated workflows built around how you work.",
    links: [
      ["Client portals and web applications", servicePath("client-portal-development", "web-development")],
      ["Business process automation", servicePath("business-automation", "web-development")],
      ["Accessibility and performance", servicePath("website-accessibility", "website-seo")],
      ["Maintenance and support", servicePath("website-maintenance", "web-development")],
    ],
  },
];

const growthIcons = {
  development: LuCodeXml,
  brand: LuPalette,
  seo: LuSearchCheck,
  ads: LuTarget,
  social: LuShare2,
  support: LuLifeBuoy,
  custom: LuPuzzle,
};

const industries = [
  { name: "Restaurants and cafés", slug: "savora-kitchen-table" },
  { name: "Salons and wellness", slug: "aimze-salon" },
  { name: "Schools and education", slug: "nexus-education-private-school" },
  { name: "Weddings and events", slug: "wedding-and-events" },
  { name: "Real estate", slug: "ms-pixelpulse-realty-group" },
  { name: "Home services", slug: "northstar-home-services" },
  { name: "Home care and clinics", slug: "unity-and-hope-home-care" },
  { name: "Professional services", slug: "aurel-immigration-legal" },
];

const redesignBefore = [
  "Visitors cannot tell what you offer within a few seconds",
  "Layouts that break or feel cramped on a phone",
  "Contact details and forms that are hard to find",
  "Slow pages and outdated design that undermine trust",
  "Content only a developer can update",
];

const redesignAfter = [
  "A clear message and one obvious next step on every page",
  "Layouts designed for phones first, then larger screens",
  "Quote, call and booking paths placed where people look",
  "Lightweight pages, modern design and accessible contrast",
  "A handoff you understand, with support if you want it",
];

const processSteps = [
  {
    title: "Start with a free website demo",
    body: "Tell us about your business. We prepare a personalized home-page concept so you can see a direction before choosing a plan.",
  },
  {
    title: "Agree the plan in plain language",
    body: "You receive a written scope with pages, features, timeline and price. Nothing is built until you approve it.",
  },
  {
    title: "Design, build and review together",
    body: "We design responsively, build with maintainable code or WordPress, and share progress so you can give feedback early.",
  },
  {
    title: "Launch, hand over and support",
    body: "Forms, links, mobile layouts and search basics are checked before launch. Ongoing care is available when you need it.",
  },
];

const homeFaqQuestions = [
  "What does MSPixelPulse do?",
  "Where does MSPixelPulse provide services?",
  "How much does website development cost?",
  "How long does a website project take?",
  "Does MSPixelPulse provide website maintenance and support?",
  "Does MSPixelPulse develop Moodle LMS websites?",
];

const portfolio = portfolioStats(publishedProjects);

export default function Home() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);
  const { projects: portfolioProjects } = usePublicPortfolio();
  const bySlug = (slug) =>
    portfolioProjects.find((project) => (project.slug || project.id) === slug) ||
    publishedProjects.find((project) => (project.slug || project.id) === slug);

  const featured = [
    "nexus-education-private-school",
    "unity-and-hope-home-care",
    "aimze-salon",
    "wedding-and-events",
  ]
    .map(bySlug)
    .filter(Boolean);
  const [activeSlug, setActiveSlug] = useState(featured[0]?.slug || featured[0]?.id || "");
  const active = featured.find((project) => (project.slug || project.id) === activeSlug) || featured[0];

  // Derived from the published catalogue so the figures stay accurate: client
  // work, demos and concepts are counted separately and never blended.
  const proofStats = [
    { value: publishedProjects.filter(isLiveClientWebsite).length, label: "Live client websites" },
    { value: portfolio.demo + portfolio.concept, label: "Industry demos and concepts" },
    { value: portfolio.total, label: "Published case studies" },
    { value: serviceCount, label: "Specialist service areas" },
  ];

  const corePlans = pricingPlans.filter((plan) => plan.group === "core");
  const maintenancePlan = pricingPlans.find((plan) => plan.price === 25);
  const lmsProject = bySlug("nexus-education-private-school-lms");
  const faqs = homeFaqQuestions
    .map((question) => allFaqs.find((item) => item.question === question))
    .filter(Boolean);

  return (
    <div ref={rootRef} className="hx-home relative">
      <Meta {...seoPages.home} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hx-hero" aria-labelledby="home-hero-title">
        <HeroVideo media={heroMedia} />
        <Container className="hx-hero-inner">
          <div className="hx-hero-copy">
            <p className="hx-hero-eyebrow">Toronto web design and development agency</p>
            <h1 id="home-hero-title">
              <span>Build your brand.</span> <span>Make your business stand out.</span>
            </h1>
            <p className="hx-hero-lead">
              Professional websites, memorable brand experiences and powerful digital solutions designed to help your
              business make a lasting impression.
            </p>
            <p className="hx-hero-sub">
              Web design and development for small businesses and organizations across Toronto, Brampton and the GTA.
            </p>
            <div className="hx-hero-actions">
              <Link
                className="btn btn-primary btn-lg hx-hero-primary"
                to={freeDemoPath}
                data-analytics-cta="request_free_demo"
                data-analytics-placement="home_hero"
              >
                <LuSparkles aria-hidden="true" />
                Get Your Free Website Demo
              </Link>
              <Link
                className="btn btn-lg hx-hero-secondary"
                to="/projects"
                data-analytics-cta="view_work"
                data-analytics-placement="home_hero"
              >
                Explore Our Work
                <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
            <p className="hx-hero-note">
              <LuCheck aria-hidden="true" /> Free to review. No card, no obligation.
              {agencyPromoVideo && (
                <a className="hx-hero-watch" href="#agency-video" data-analytics-cta="watch_intro" data-analytics-placement="home_hero">
                  <LuPlay aria-hidden="true" /> Watch the intro
                </a>
              )}
            </p>
          </div>
          <Suspense fallback={<div className="hx-hero-showcase-stage" aria-hidden="true" />}>
            <HeroShowcase />
          </Suspense>
        </Container>
        <p className="hx-hero-credit">Background footage: stock actors</p>
      </section>

      {/* ── Proof strip ──────────────────────────────────────── */}
      <section className="hx-proof" aria-label="MSPixelPulse work at a glance">
        <Container>
          <dl className="hx-proof-grid">
            {proofStats.map((stat) => (
              <div key={stat.label} className="hx-proof-stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="hx-proof-note">
            Counted from our published portfolio. Client work, the founder's freelance projects, demos and concepts are always labelled separately.{" "}
            <Link to="/projects">See every project</Link>
          </p>
        </Container>
      </section>

      {/* ── What we do ───────────────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="home-pillars-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">What we do</p>
            <h2 id="home-pillars-title">One founder-led studio for your website, your school platform and your business systems.</h2>
            <p>
              Most agencies stop at the website. We also build the learning platforms, portals and automation that sit
              behind it.
            </p>
          </header>
          <div className="hx-pillars">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className={`hx-pillar${pillar.featured ? " hx-pillar--featured" : ""}`}>
                  <span className="hx-pillar-icon" aria-hidden="true"><Icon /></span>
                  <p className="hx-pillar-eyebrow">{pillar.eyebrow}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                  <ul>
                    {pillar.links.map(([label, to]) => (
                      <li key={label}>
                        <Link to={to}>
                          <span>{label}</span>
                          <LuArrowRight aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="hx-center-link">
            <Link to="/services">Browse all {serviceCount} services <LuArrowRight aria-hidden="true" /></Link>
          </p>
        </Container>
      </section>

      {/* ── Free demo offer ──────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--tight" aria-labelledby="home-demo-title">
        <Container>
          <div className="hx-demo">
            <div className="hx-demo-copy">
              <p className="hx-eyebrow hx-eyebrow--light">Free website demo</p>
              <h2 id="home-demo-title">See your website idea before you pay for anything.</h2>
              <p>
                Tell us about your business and we will design a personalized home-page concept you can open on your
                phone and computer. It is a planning concept, not a finished website, and there is no obligation to
                continue.
              </p>
              <div className="hx-demo-actions">
                <ButtonLink
                  size="lg"
                  to={freeDemoPath}
                  data-analytics-cta="request_free_demo"
                  data-analytics-placement="home_demo_offer"
                >
                  Request my free demo
                  <LuArrowRight aria-hidden="true" />
                </ButtonLink>
                <Link className="hx-demo-link" to={`${freeDemoPath}#how-it-works`}>How it works</Link>
              </div>
            </div>
            <ul className="hx-demo-list" aria-label="What the free demo includes">
              {freeDemoIncluded.map((item) => (
                <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── Featured work ────────────────────────────────────── */}
      {active && (
        <section data-reveal className="hx-section hx-section--band" aria-labelledby="home-work-title">
          <Container>
            <header className="hx-heading">
              <p className="hx-eyebrow">Featured work</p>
              <h2 id="home-work-title">Real websites, shown honestly.</h2>
              <p>Every project is labelled as client work, the founder's freelance or in-house work, a demo or a concept, so you always know what you are looking at.</p>
            </header>
            <div className="hx-showcase">
              <div className="hx-showcase-tabs" role="tablist" aria-label="Featured projects">
                {featured.map((project) => {
                  const slug = project.slug || project.id;
                  const selected = slug === (active.slug || active.id);
                  return (
                    <button
                      key={slug}
                      type="button"
                      role="tab"
                      id={`home-work-tab-${slug}`}
                      aria-selected={selected}
                      aria-controls="home-work-panel"
                      tabIndex={selected ? 0 : -1}
                      className={`hx-showcase-tab${selected ? " is-active" : ""}`}
                      onClick={() => setActiveSlug(slug)}
                      onKeyDown={(event) => {
                        if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(event.key)) return;
                        event.preventDefault();
                        const index = featured.findIndex((item) => (item.slug || item.id) === slug);
                        const step = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
                        const next = featured[(index + step + featured.length) % featured.length];
                        const nextSlug = next.slug || next.id;
                        setActiveSlug(nextSlug);
                        document.getElementById(`home-work-tab-${nextSlug}`)?.focus();
                      }}
                    >
                      <span className="hx-showcase-tab-label">{project.label}</span>
                      <strong>{project.title}</strong>
                      <small>{project.industry}</small>
                    </button>
                  );
                })}
              </div>
              <div
                className="hx-showcase-panel"
                role="tabpanel"
                id="home-work-panel"
                aria-labelledby={`home-work-tab-${active.slug || active.id}`}
              >
                <Link to={`/projects/${active.slug || active.id}`} className="hx-showcase-frame">
                  <span className="hx-browser-bar" aria-hidden="true"><i /><i /><i /><small>{active.platform} preview</small></span>
                  <img
                    key={active.thumb}
                    src={active.thumb}
                    alt={active.imageAlt || `${active.title} website preview`}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="750"
                    onError={(event) => applyProjectImageFallback(event, active.title)}
                  />
                </Link>
                <div className="hx-showcase-copy" key={active.slug || active.id}>
                  <span className="hx-badge">{active.label}</span>
                  <h3>{active.title}</h3>
                  <p>{projectCardSummary(active)}</p>
                  <div className="hx-showcase-links">
                    <ButtonLink variant="card" size="compact" to={`/projects/${active.slug || active.id}`} aria-label={`Read the case study: ${active.title}`}>
                      Read the case study <LuArrowRight aria-hidden="true" />
                    </ButtonLink>
                    {active.live && (
                      <a className="hx-text-link" href={active.live} target="_blank" rel="noreferrer">
                        Visit the website <LuArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ── Agency video ─────────────────────────────────────── */}
      {agencyPromoVideo && (
        <section data-reveal className="hx-section hx-section--video" id="agency-video" aria-labelledby="home-video-title">
          <Container>
            <div className="hx-split hx-split--video">
              <header className="hx-heading">
                <p className="hx-eyebrow">Meet MSPixelPulse</p>
                <h2 id="home-video-title">How we help a business show up online.</h2>
                <p>
                  A short introduction to what we build and how the free website demo works. Sound stays off until you
                  press play, and captions are included.
                </p>
              </header>
              <VideoPlayer {...agencyPromoVideo} />
            </div>
          </Container>
        </section>
      )}

      {/* ── More than websites: digital growth services ──────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="home-growth-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">Digital growth</p>
            <h2 id="home-growth-title">More than websites. Complete digital growth solutions.</h2>
            <p>
              Your website, search, ads, social media and ongoing care, planned together by one founder-led studio
              so every part points customers to the same next step.
            </p>
          </header>
          <ul className="hx-growth-grid">
            {growthServices.map((item) => {
              const Icon = growthIcons[item.icon] || LuSparkles;
              return (
                <li key={item.key}>
                  <Link
                    className="hx-growth-card"
                    to={item.to}
                    data-analytics-cta="view_service"
                    data-analytics-placement="home_growth"
                  >
                    <span className="hx-growth-top">
                      <span className="hx-growth-icon" aria-hidden="true"><Icon /></span>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <span className="hx-growth-more">
                      View service
                      <LuArrowRight aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <div className="hx-growth-card hx-growth-card--consult">
                <span className="hx-growth-top">
                  <span className="hx-growth-icon" aria-hidden="true"><LuMessageSquareText /></span>
                </span>
                <h3>{growthConsultCard.title}</h3>
                <p>{growthConsultCard.body}</p>
                <ButtonLink
                  className="hx-growth-consult-button"
                  to={growthConsultCard.to}
                  data-analytics-cta="request_consultation"
                  data-analytics-placement="home_growth"
                >
                  {growthConsultCard.ctaLabel}
                </ButtonLink>
                <Link className="hx-text-link" to="/services">
                  Browse all services <LuArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          </ul>
          <div className="hx-packages">
            <div className="hx-packages-head">
              <div>
                <h3 id="home-packages-title">{growthPackagesIntro.title}</h3>
                <p>{growthPackagesIntro.body}</p>
              </div>
              <Link className="hx-text-link" to={growthPackagesIntro.to}>
                {growthPackagesIntro.linkLabel} <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
            <Suspense fallback={null}>
              <PackageCards headingLevel={4} placement="home_packages" />
            </Suspense>
          </div>
          <p className="hx-growth-note">{growthPricingNote}</p>
        </Container>
      </section>

      {/* ── Education technology ─────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="home-edtech-title">
        <Container>
          <div className="hx-split">
            <div className="hx-heading">
              <p className="hx-eyebrow">Our specialization</p>
              <h2 id="home-edtech-title">Education technology is where we go deeper.</h2>
              <p>
                Schools and training providers need more than pages. They need course catalogues, admissions paths,
                learning platforms and student accounts that work together.
              </p>
              <ul className="hx-checks">
                <li><LuCheck aria-hidden="true" /> <span>School and private-school websites with program and admissions journeys</span></li>
                <li><LuCheck aria-hidden="true" /> <span>Moodle LMS setup, theming, course structure and customization</span></li>
                <li><LuCheck aria-hidden="true" /> <span>Student, tutor and administrator portals built as custom web applications</span></li>
                <li><LuCheck aria-hidden="true" /> <span>Founder-led delivery, informed by the founder&rsquo;s in-house work for a private school</span></li>
              </ul>
              <div className="hx-inline-actions">
                <ButtonLink to={servicePath("education-technology", "moodle-lms-development")}>
                  Explore education technology
                  <LuArrowRight aria-hidden="true" />
                </ButtonLink>
                <Link className="hx-text-link" to="/projects/canstem-education">
                  Founder&rsquo;s in-house school work <LuArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
            {lmsProject && (
              <Link to={`/projects/${lmsProject.slug || lmsProject.id}`} className="hx-media-card">
                <img
                  src={lmsProject.thumb}
                  alt={lmsProject.imageAlt || `${lmsProject.title} preview`}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                  onError={(event) => applyProjectImageFallback(event, lmsProject.title)}
                />
                <span className="hx-media-caption">
                  <span className="hx-badge">{lmsProject.label}</span>
                  <strong>{lmsProject.title}</strong>
                  <LuArrowRight aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </Container>
      </section>

      {/* ── Industries ───────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="home-industries-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">Industries</p>
            <h2 id="home-industries-title">See what a website could look like in your industry.</h2>
            <p>Explore client work and clearly labelled concept websites, then request a free demo shaped around your own business.</p>
          </header>
          <div className="hx-industries">
            {industries.map((industry) => {
              const project = bySlug(industry.slug);
              if (!project) return null;
              return (
                <Link key={industry.name} to={`/projects/${industry.slug}`} className="hx-industry">
                  <img
                    src={project.thumb}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="750"
                    onError={(event) => applyProjectImageFallback(event, project.title)}
                  />
                  <span className="hx-industry-copy">
                    <strong>{industry.name}</strong>
                    <small><span className="hx-industry-project">{project.title} · </span>{project.label}</small>
                  </span>
                </Link>
              );
            })}
          </div>
          <p className="hx-center-link">
            <Link to={freeDemoPath} data-analytics-cta="request_free_demo" data-analytics-placement="home_industries">
              Request a free demo for your industry <LuArrowRight aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      {/* ── Redesign comparison ──────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="home-redesign-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">Website redesign</p>
            <h2 id="home-redesign-title">What changes when an older website is rebuilt properly.</h2>
            <p>These are the problems we are most often asked to fix, and what we design toward instead.</p>
          </header>
          <div className="hx-compare">
            <article className="hx-compare-col hx-compare-col--before">
              <h3>Where many websites start</h3>
              <ul>
                {redesignBefore.map((item) => (
                  <li key={item}><LuX aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
            </article>
            <article className="hx-compare-col hx-compare-col--after">
              <h3>What we build toward</h3>
              <ul>
                {redesignAfter.map((item) => (
                  <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
            </article>
          </div>
          <p className="hx-center-link">
            <Link to={servicePath("website-redesign", "website-design")}>How a redesign project works <LuArrowRight aria-hidden="true" /></Link>
          </p>
        </Container>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="home-process-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">How it works</p>
            <h2 id="home-process-title">A simple path from idea to launch.</h2>
          </header>
          <ol className="hx-steps">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="hx-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── Client portal ────────────────────────────────────── */}
      <PortalExperience headingId="home-portal-title" />

      {/* ── Pricing guidance and care ────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="home-pricing-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">Pricing guidance</p>
            <h2 id="home-pricing-title">Published starting prices, in Canadian dollars.</h2>
            <p>Every project receives a written quote before work begins. These starting points help you plan.</p>
          </header>
          <div className="hx-prices">
            {corePlans.map((plan) => (
              <article key={plan.key} className={`hx-price${plan.featured ? " hx-price--featured" : ""}`}>
                <h3>{plan.name}</h3>
                <p className="hx-price-value">
                  <small>{plan.pricePrefix}</small> ${plan.price.toLocaleString("en-CA")} <small>{plan.priceSuffix}</small>
                </p>
                <p>{plan.bestFor}</p>
              </article>
            ))}
            {maintenancePlan && (
              <article className="hx-price hx-price--care">
                <LuLifeBuoy aria-hidden="true" />
                <h3>Maintenance after launch</h3>
                <p className="hx-price-value">
                  $25 <small>CAD per hour</small>
                </p>
                <p>Content updates, fixes and small improvements, billed only for approved time.</p>
              </article>
            )}
          </div>
          <div className="hx-inline-actions hx-inline-actions--center">
            <ButtonLink variant="glass" to="/pricing" data-analytics-cta="view_pricing" data-analytics-placement="home_pricing">
              Compare plans and build an estimate
              <LuArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ── Founder ──────────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="home-founder-title">
        <Container>
          <div className="hx-founder">
            <img
              src="/about/mahak-patel.webp"
              alt="Mahak Patel, founder of MSPixelPulse"
              loading="lazy"
              decoding="async"
              width="1100"
              height="1100"
            />
            <div>
              <p className="hx-eyebrow">Founder-led</p>
              <h2 id="home-founder-title">You work directly with the person who designs and builds your website.</h2>
              <p>
                MSPixelPulse is led by Mahak Patel, founder, web developer and UX designer. The studio focuses on
                honest project scoping, clean UX, accessible interfaces and websites owners can understand after
                launch.
              </p>
              <div className="hx-inline-actions">
                <ButtonLink variant="glass" to="/about">
                  Meet the studio
                  <LuArrowRight aria-hidden="true" />
                </ButtonLink>
                <Link className="hx-text-link" to="/web-design-brampton">
                  Web design for Brampton businesses <LuArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      {faqs.length > 0 && (
        <section data-reveal className="hx-section" aria-labelledby="home-faq-title">
          <Container>
            <div className="hx-faq">
              <header className="hx-heading">
                <p className="hx-eyebrow">Questions</p>
                <h2 id="home-faq-title">Answers before you get in touch.</h2>
                <p>Straightforward answers about services, pricing, timelines and support.</p>
                <Link className="hx-text-link" to="/faq">Read all questions <LuArrowRight aria-hidden="true" /></Link>
                <Link className="hx-text-link" to="/blog">
                  <LuSearchCheck aria-hidden="true" /> Website guides for Canadian businesses
                </Link>
              </header>
              <div className="hx-faq-list">
                {faqs.map((item) => (
                  <details key={item.question}>
                    <summary>
                      <span>{item.question}</span>
                      <LuChevronDown aria-hidden="true" />
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ── Final call to action ─────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--tight" aria-labelledby="home-final-title">
        <Container>
          <div className="hx-final">
            <p className="hx-eyebrow hx-eyebrow--light">Build your brand. Strengthen your digital presence.</p>
            <h2 id="home-final-title">Ready to see what your website could be?</h2>
            <p>Start with a free website demo, or tell us about your project and we will recommend a clear next step.</p>
            <div className="hx-final-actions">
              <ButtonLink
                size="lg"
                to={freeDemoPath}
                data-analytics-cta="request_free_demo"
                data-analytics-placement="home_final"
              >
                <LuSparkles aria-hidden="true" />
                Get your free website demo
              </ButtonLink>
              <ButtonLink
                size="lg"
                variant="glass"
                to="/contact"
                data-analytics-cta="start_project"
                data-analytics-placement="home_final"
              >
                Request a quote
              </ButtonLink>
            </div>
            <ContactActions
              className="hx-final-contact"
              analyticsPlacement="home_final"
              whatsappLabel="Chat on WhatsApp"
              message="Hi MSPixelPulse, I would like to discuss a website project."
            />
          </div>
        </Container>
      </section>

      <Feedback />
    </div>
  );
}

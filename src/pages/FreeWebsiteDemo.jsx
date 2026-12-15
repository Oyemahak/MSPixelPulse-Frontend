import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  LuArrowDown,
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuShieldCheck,
  LuSparkles,
  LuUserCheck,
  LuX,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import Meta from "@/components/Meta.jsx";
import ContactActions from "@/components/ContactActions.jsx";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import HumanPhoto from "@/components/public/HumanPhoto.jsx";
import { sitePhotos } from "@/data/sitePhotos.js";
import QuickContact from "@/components/contact/QuickContact.jsx";
import { applyProjectImageFallback } from "@/lib/projectImageFallback.js";
import { seoPages } from "@/data/seoPages.js";
import { publishedProjects } from "@/data/projects.js";
import { servicePages } from "@/data/servicePages.js";
import { freeDemoPromoVideo } from "@/data/media.js";
import {
  freeDemoFaqs,
  freeDemoForm,
  freeDemoIncluded,
  freeDemoIndustries,
  freeDemoNotIncluded,
  freeDemoSteps,
} from "@/data/freeDemo.js";
import { useScrollReveal } from "@/hooks/useScrollReveal.js";
import "@/styles/growth-services.css";
import { mockupImageProps } from "@/lib/projectImage.js";

const exampleSlugs = [
  "wedding-and-events",
  "savora-kitchen-table",
  "aurel-frame",
  "northstar-home-services",
];

// A service page can link here with ?service=<slug>; the lead keeps the
// service "Free website demo" and notes the related service in the message.
const relatedServices = new Map(
  ["google-ads-management", "social-media-management"]
    .map((slug) => servicePages.find((service) => service.slug === slug))
    .filter(Boolean)
    .map((service) => [service.slug, service.shortName]),
);

// Only short, plain reference values are accepted from the query string.
const cleanParam = (value) => String(value || "").replace(/[^\w\s&/,.:'-]/g, "").trim().slice(0, 80);

export default function FreeWebsiteDemo() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);
  const [searchParams] = useSearchParams();
  const requestedIndustry = cleanParam(searchParams.get("industry"));
  const requestedService = cleanParam(searchParams.get("service"));
  const reference = cleanParam(searchParams.get("ref"));
  const matchedIndustry = freeDemoIndustries.find(
    (item) => item.toLowerCase() === requestedIndustry.toLowerCase(),
  );
  const alsoInterested = relatedServices.get(requestedService);

  const extraLines = [
    ...(requestedIndustry ? [`Industry: ${matchedIndustry || requestedIndustry}`] : []),
    ...(alsoInterested ? [`Also interested in: ${alsoInterested}`] : []),
    ...(requestedService && !alsoInterested ? [`Related service: ${requestedService}`] : []),
    ...(reference ? [`Requested from: ${reference}`] : []),
  ];

  const examples = exampleSlugs
    .map((slug) => publishedProjects.find((project) => (project.slug || project.id) === slug))
    .filter(Boolean);

  return (
    <div ref={rootRef} className="hx-demo-page">
      <Meta {...seoPages.freeWebsiteDemo} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hx-lp-hero" aria-labelledby="demo-hero-title">
        <Container>
          <div className="hx-lp-hero-grid">
            <div className="hx-lp-hero-copy">
              <p className="hx-eyebrow"><LuSparkles aria-hidden="true" /> Free website demo</p>
              <h1 id="demo-hero-title">See your new website before you pay for it.</h1>
              <p className="hx-lp-lead">
                Tell us about your business and we will design a personalized home-page concept for you to review.
                It is free, there is no obligation, and you do not need an account.
              </p>
              <ul className="hx-lp-points">
                <li><LuCheck aria-hidden="true" /> <span>Free to review, with no card required</span></li>
                <li><LuUserCheck aria-hidden="true" /> <span>Every request is read by a person</span></li>
                <li><LuShieldCheck aria-hidden="true" /> <span>Nothing is published without your approval</span></li>
              </ul>
              <div className="hx-inline-actions">
                <a
                  className="btn btn-primary btn-lg"
                  href="#request"
                  data-analytics-cta="request_free_demo"
                  data-analytics-placement="demo_page_hero"
                >
                  {freeDemoForm.submitLabel}
                  <LuArrowDown aria-hidden="true" />
                </a>
                <a className="hx-text-link" href="#how-it-works">How it works <LuArrowRight aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hx-lp-hero-visual">
              {freeDemoPromoVideo ? (
                <VideoPlayer {...freeDemoPromoVideo} />
              ) : (
                <figure className="hx-lp-photo">
                  <img
                    src="/hero/mspixelpulse-web-design-collaboration-1080.webp"
                    srcSet="/hero/mspixelpulse-web-design-collaboration-720.webp 720w, /hero/mspixelpulse-web-design-collaboration-1080.webp 1080w"
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    alt="Two people reviewing a website design together on a laptop"
                    width="1080"
                    height="720"
                    decoding="async"
                    fetchPriority="high"
                  />
                </figure>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Request form ─────────────────────────────────────── */}
      <section className="hx-section hx-section--band" id="request" aria-labelledby="demo-form-title">
        <Container>
          <div className="hx-lp-form-grid hx-lp-form-grid--form-first">
            <QuickContact
              idPrefix="demo"
              headingId="demo-form-title"
              heading={freeDemoForm.heading}
              description={freeDemoForm.description}
              hint="One is enough. Use whichever you prefer."
              submitLabel={freeDemoForm.submitLabel}
              reassurance={freeDemoForm.reassurance}
              interest="free-website-demo"
              interestLabel="Free website demo"
              service="Free website demo"
              source="free_website_demo_page"
              leadSource="free-website-demo"
              leadType="free_demo"
              inquiryType="Free Website Demo Request"
              sourceTitle={reference || "Free website demo page"}
              sourceSlug={reference}
              extraLines={extraLines}
              className="hx-lp-form"
            />
            <div className="hx-heading hx-demo-form-aside">
              <p className="hx-eyebrow">What you receive</p>
              <h3 className="hx-demo-form-subtitle">A concept of your home page, not a finished website.</h3>
              <p>{freeDemoForm.honestyNote}</p>
              <ul className="hx-checks">
                {freeDemoForm.nextSteps.map((item) => (
                  <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
              <p className="hx-form-privacy">
                Your details are used only to discuss this request. Read our <Link to="/privacy">privacy policy</Link>.
              </p>
              <HumanPhoto photo={sitePhotos.reviewingWebsite} className="hp-photo--demo-form" sizes="(min-width: 1280px) 30rem, 38vw" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Examples ─────────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--tight" aria-labelledby="demo-examples-title">
        <Container>
          <header className="hx-heading">
            <p className="hx-eyebrow">Examples</p>
            <h2 id="demo-examples-title">Concept websites we have designed.</h2>
            <p>These are MSPixelPulse concept and demonstration websites, not client projects. Your demo is designed around your own business.</p>
          </header>
          <div className="hx-examples">
            {examples.map((project) => (
              <Link key={project.slug || project.id} to={`/projects/${project.slug || project.id}`} className="hx-example">
                <img
                  src={project.thumb}
                  {...mockupImageProps(project.thumb, "(min-width: 960px) 25vw, (min-width: 600px) 46vw, 92vw")}
                  alt={project.imageAlt || `${project.title} concept website preview`}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                  onError={(event) => applyProjectImageFallback(event, project.title)}
                />
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.industry} · {project.label}</small>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── What is included ─────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="demo-included-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">The offer, clearly</p>
            <h2 id="demo-included-title">What the free demo includes, and what it does not.</h2>
            <p>The demo is a planning concept that helps you decide. A complete website is a separate, quoted project.</p>
          </header>
          <div className="hx-compare">
            <article className="hx-compare-col hx-compare-col--after">
              <h3>Included, free</h3>
              <ul>
                {freeDemoIncluded.map((item) => (
                  <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
            </article>
            <article className="hx-compare-col hx-compare-col--before">
              <h3>Not included</h3>
              <ul>
                {freeDemoNotIncluded.map((item) => (
                  <li key={item}><LuX aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
              <p className="hx-compare-note">
                These are part of a paid website project. <Link to="/pricing">See published starting prices</Link>
              </p>
            </article>
          </div>
          <p className="hx-center-link">
            <Link to="/blog/lead-magnet-vs-free-consultation-website">
              When a demo is the right offer <LuArrowRight aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section data-reveal className="hx-section" id="how-it-works" aria-labelledby="demo-steps-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">How it works</p>
            <h2 id="demo-steps-title">Four steps, no pressure.</h2>
          </header>
          <ol className="hx-steps">
            {freeDemoSteps.map((step, index) => (
              <li key={step.title}>
                <span className="hx-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <TrustPoints placement="freeDemo" />
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="demo-faq-title">
        <Container>
          <div className="hx-faq">
            <header className="hx-heading">
              <p className="hx-eyebrow">Questions</p>
              <h2 id="demo-faq-title">Free website demo questions.</h2>
              <p>Prefer to talk first? Use the option that is easiest for you.</p>
              <ContactActions
                analyticsPlacement="demo_page_faq"
                message="Hi MSPixelPulse, I have a question about the free website demo."
              />
            </header>
            <div className="hx-faq-list">
              {freeDemoFaqs.map((item) => (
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
    </div>
  );
}

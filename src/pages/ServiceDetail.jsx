import { Suspense, lazy, useEffect, useState } from "react";
import WhenNearViewport from "@/components/public/WhenNearViewport.jsx";
import { Link, useParams } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuMessageSquareText,
  LuCircleHelp,
  LuCirclePlay,
  LuFolderOpen,
  LuLayers,
  LuListChecks,
  LuMessagesSquare,
  LuPackageCheck,
  LuRoute,
  LuScanSearch,
  LuSparkles,
  LuTarget,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Meta from "@/components/Meta.jsx";
import {
  AddOnGroups,
  DeliverablesGrid,
  Checklist,
  PreparationPanels,
  ProblemList,
  ProcessStrip,
  SectionHead,
  TopicPanels,
} from "@/components/services/ServiceBlocks.jsx";
import MarketingPrices from "@/components/services/MarketingPrices.jsx";
import PackageCards from "@/components/services/PackageCards.jsx";
import ServiceCtaBand from "@/components/services/ServiceCtaBand.jsx";
import { FaqAccordion, ResearchLinks } from "@/components/services/ServiceFaq.jsx";
import { PricingGuidance, RelatedWork } from "@/components/services/ServiceProof.jsx";
import ServiceShowcase from "@/components/services/ServiceShowcase.jsx";
import ServiceVideo from "@/components/services/ServiceVideo.jsx";
import PortalExperience from "@/components/public/PortalExperience.jsx";
import {
  freeAuditPath,
  freeDemoPath,
  heroShots,
  inSentence,
  projectsBySlug,
} from "@/components/services/serviceText.js";
import { servicePageSeo } from "@/data/discoverabilitySeo.js";
import {
  getServicePage,
  hasPublishedPrices,
  isConsultationService,
  marketingPricingPath,
  onRequestPricingFor,
  serviceActions,
  serviceCtaLabels,
  servicePages,
  servicePath,
  servicePricingItems,
} from "@/data/servicePages.js";
import { growthPackages, packageRules } from "@/data/growthPackages.js";
import { serviceAreaLinksFor } from "@/data/serviceAreaLinks.js";
import "@/styles/growth-services.css";

// Resolves 1.5 s after the load event (then idle), or on the first scroll,
// like Home's afterLoadOrScroll. Kept inline so it adds no request of its own.
// `hash`: resolve at once when the page is opened at that anchor.
function afterPageLoad({ hash } = {}) {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve();
    if (hash && window.location.hash === hash) return resolve();
    const go = () => {
      window.removeEventListener("scroll", go);
      resolve();
    };
    const later = () => {
      window.addEventListener("scroll", go, { once: true, passive: true });
      window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(go, { timeout: 2000 }) : go()), 1500);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  });
}

// True once afterPageLoad resolves. The section below is not rendered (so its
// chunk is not requested, and nothing suspends) until then.
function useAfterPageLoad(enabled, hash) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    let live = true;
    afterPageLoad({ hash }).then(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, [enabled, hash]);
  return ready;
}

// Below the fold and on one page: rendered after the page has loaded (or on
// the first scroll), so it never competes with the hero for LCP.
const AdminPortalVideo = lazy(() => import("@/components/public/AdminPortalVideo.jsx"));
// Video production: the studio's own videos, with honest labels.
const VideoProof = lazy(() => import("@/components/services/VideoProof.jsx"));

const assurances = [
  "Founder-led: you brief the person who plans and builds the work",
  "Published starting prices, and a written quote before anything starts",
  "Serving Toronto, Brampton, Mississauga, the GTA, and remote clients across Canada",
];

// Services that lead with a free consultation (Google Ads, social media,
// video production, bundles). The second line depends on whether the prices
// are published or quoted.
function consultationAssurancesFor(service) {
  return [
    "Founder-led: you work with the person who plans and runs the work",
    hasPublishedPrices(service)
      ? "Published prices in CAD, and ad spend is never part of our fee"
      : "Pricing on request after a free consultation, confirmed in writing first",
    "Your accounts stay in your name, and nothing goes live without your approval",
  ];
}

const defaultDeliverablesLead =
  "Your statement of work confirms which items apply. Third-party fees, content volume, custom integrations, and ongoing support are never assumed.";

const bookingUrl = "https://calendly.com/mspixelpulse/30min";

// A stock photo under "Who it is for" on some services. It sits well below
// the fold, so it is imported only when the visitor scrolls near it, never
// while the page is still painting.
const ServicePhoto = lazy(() => import("@/components/services/ServicePhoto.jsx"));

// Marketing services have no published project of their own, so the hero shows
// the page's labelled illustration instead of unrelated website captures.
function illustrationShot(service) {
  return [{ src: service.image, alt: service.imageAlt, label: "Illustration", title: service.name }];
}

export default function ServiceDetail({ slug: slugOverride }) {
  const params = useParams();
  const slug = slugOverride || params.slug;
  const service = getServicePage(slug);
  const showAdminPortal = useAfterPageLoad(service?.slug === "website-maintenance");
  const showVideoProof = useAfterPageLoad(service?.slug === "video-production", "#our-videos");

  if (!service) {
    return (
      <section className="section svc-page">
        <Meta
          title="Service not found — MSPixelPulse"
          description="The requested MSPixelPulse service page could not be found."
          canonical="/services"
          robots="noindex, nofollow"
        />
        <Container>
          <div className="svc-card mx-auto max-w-2xl p-8 text-center">
            <h1 className="public-page-title">Service not found</h1>
            <p className="svc-lead">Browse the service directory to find the closest website or digital-platform option.</p>
            <Link className="btn btn-primary mt-6" to="/services">Browse services</Link>
          </div>
        </Container>
      </section>
    );
  }

  const meta = servicePageSeo(service);
  const sentenceName = inSentence(service.shortName);
  const consultation = isConsultationService(service);
  const publishedPrices = hasPublishedPrices(service);
  const bundlePriceItems = service.packages?.length
    ? growthPackages
        .filter((pkg) => pkg.pricing)
        .map((pkg) => ({
          key: pkg.key,
          name: pkg.name,
          priceLine: pkg.pricing.price,
          summary: `${pkg.pricing.priceLine}. CAD, plus applicable taxes. ${pkg.pricing.adSpendNote}`,
        }))
    : [];
  const shots = service.heroShots || (service.heroProjects?.length ? heroShots(service.heroProjects) : illustrationShot(service));
  const relatedProjects = projectsBySlug(service.relatedProjects).slice(0, 3);
  const relatedServices = service.relatedServices
    .map((serviceSlug) => servicePages.find((item) => item.slug === serviceSlug))
    .filter(Boolean);
  const guides = service.guides?.length
    ? service.guides
    : [{ slug: service.guideSlug, label: "Read the related guide" }];
  // Which button leads, and in what order, comes from serviceActions() so the
  // hydrated page and the prerendered snapshot always agree.
  const actions = serviceActions(service);
  // The Contact page shows the service as "You're asking about: <service>".
  const contactTo = `/contact?interest=${encodeURIComponent(service.slug)}`;
  const contactCta = consultation ? "request_consultation" : actions.primary === "contact" ? "request_quote" : "discuss_service";

  const demoButton = (variant) => (
    <Link
      key="demo"
      className={`btn ${variant}`}
      to={freeDemoPath(service.slug)}
      data-analytics-cta="request_free_demo"
      data-analytics-placement="service_hero"
    >
      {serviceCtaLabels.demo} <LuArrowRight aria-hidden="true" />
    </Link>
  );
  const auditButton = (variant) => (
    <Link
      key="audit"
      className={`btn ${variant}`}
      to={freeAuditPath}
      data-analytics-cta="run_free_audit"
      data-analytics-placement="service_hero"
    >
      <LuScanSearch aria-hidden="true" /> Run a free website audit
    </Link>
  );

  const contactButton = (variant) => (
    <Link
      key="contact"
      className={`btn ${variant}`}
      to={contactTo}
      data-analytics-cta={contactCta}
      data-analytics-placement="service_hero"
    >
      <LuMessageSquareText aria-hidden="true" /> {actions.contactLabel}
    </Link>
  );
  const heroButtonFor = { demo: demoButton, audit: auditButton, contact: contactButton };
  const heroButtons = actions.hero.map((key, index) => heroButtonFor[key](index === 0 ? "btn-primary" : "btn-glass"));

  return (
    <section className="section overflow-x-hidden svc-page">
      <Meta {...meta} />
      <Container>
        <nav aria-label="Breadcrumb" className="svc-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name}</span>
        </nav>

        <header className="svc-hero">
          <div className="svc-hero-copy">
            <p className="public-page-eyebrow"><LuSparkles aria-hidden="true" /><span>{service.eyebrow}</span></p>
            <h1 className="public-page-title">{service.headline}</h1>
            <p className="public-page-description">{service.summary}</p>
            <div className="public-page-actions">
              {heroButtons}
            </div>
            <p className="svc-hero-note">
              {consultation ? (
                <>
                  Prefer a call?{" "}
                  <a href={bookingUrl} target="_blank" rel="noreferrer" data-analytics-cta="book_call" data-analytics-placement="service_hero">
                    Book a 30-minute call
                  </a>{" "}
                </>
              ) : (
                <>
                  Ready to talk?{" "}
                  <Link to={contactTo} data-analytics-cta="discuss_service" data-analytics-placement="service_hero">
                    Discuss {sentenceName}
                  </Link>{" "}
                </>
              )}
              or{" "}
              <Link to="#service-pricing-title" data-analytics-cta="review_pricing" data-analytics-placement="service_hero">
                jump to pricing guidance
              </Link>.
            </p>
            <ul className="svc-assurances">
              {(consultation ? consultationAssurancesFor(service) : assurances).map((item) => (
                <li key={item}><LuCheck aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>

          <ServiceShowcase shots={shots} />
        </header>

        <section className="svc-section svc-fit" aria-labelledby="service-fit-title">
          <div>
            <SectionHead
              eyebrow="Is this for you?"
              icon={LuTarget}
              title="The problems this service solves"
              titleId="service-fit-title"
              lead={service.intro}
            />
            <div className="svc-audience">
              <h3>Who it is for</h3>
              <Checklist items={service.audience} />
            </div>
            <WhenNearViewport>
              <ServicePhoto slug={service.slug} />
            </WhenNearViewport>
          </div>
          <ProblemList items={service.problems} />
        </section>

        {service.packages?.length ? (
          <section className="svc-section" aria-labelledby="service-packages-title">
            <SectionHead
              eyebrow="Packages"
              icon={LuLayers}
              title="Three packages, scoped to what one studio can deliver well"
              titleId="service-packages-title"
              lead="Each package lists what is included, what is not and its limits, with its published price in CAD, plus applicable taxes. Ad budgets are paid directly to Google or Meta and are never part of our fee."
            />
            <PackageCards packages={service.packages} detailed placement="service_packages" />
            <ul className="pkg-rules" aria-label="Ground rules for every package">
              {packageRules.map((rule) => (
                <li key={rule}><LuCheck aria-hidden="true" /><span>{rule}</span></li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="svc-section" aria-labelledby="service-deliverables-title">
          <SectionHead
            eyebrow="What you get"
            icon={LuPackageCheck}
            title={`What ${sentenceName} can include`}
            titleId="service-deliverables-title"
            lead={service.deliverablesLead || defaultDeliverablesLead}
          />
          <DeliverablesGrid items={service.deliverables} />
        </section>

        {service.sections?.length ? (
          <section className="svc-section" aria-labelledby="service-detail-title">
            <SectionHead
              eyebrow="In detail"
              icon={LuListChecks}
              title="What to know before you start"
              titleId="service-detail-title"
            />
            <TopicPanels sections={service.sections} />
          </section>
        ) : null}

        {service.addOn ? (
          <section id={service.addOn.id} className="svc-section svc-addon" aria-labelledby="service-addon-title">
            <SectionHead
              eyebrow={service.addOn.eyebrow}
              icon={LuMessagesSquare}
              title={service.addOn.title}
              titleId="service-addon-title"
              lead={service.addOn.lead}
            />
            <AddOnGroups addOn={service.addOn} />
          </section>
        ) : null}

        <section className="svc-section" aria-labelledby="service-process-title">
          <div className="svc-card svc-process-panel">
            <SectionHead
              eyebrow="How it works"
              icon={LuRoute}
              title={service.processHeading || "A clear process from first call to handoff"}
              titleId="service-process-title"
            />
            <ProcessStrip steps={service.process} />
          </div>
          <PreparationPanels
            clientProvides={service.clientProvides}
            timeline={service.timeline}
            technologies={service.technologies}
          />
        </section>

        <PortalExperience
          headingId="service-portal-title"
          variant="embedded"
          serviceSlug={service.slug}
          className="svc-section"
          placement="service_portal"
          demoTo={freeDemoPath(service.slug)}
        />

        {/* Website maintenance: the option to make everyday updates yourself
            (the website admin portal video, Unity & Hope with sample data). */}
        {showAdminPortal && service.slug === "website-maintenance" && (
          <Suspense fallback={null}>
            <AdminPortalVideo
              variant="embedded"
              headingId="service-admin-portal-title"
              placement="service_admin_portal"
              demoTo={freeDemoPath(service.slug)}
            />
          </Suspense>
        )}

        {showVideoProof && service.slug === "video-production" && (
          <Suspense fallback={null}>
            <VideoProof />
          </Suspense>
        )}

        {service.video ? (
          <section className="svc-section" aria-labelledby="service-video-title">
            <SectionHead
              eyebrow="Watch"
              icon={LuCirclePlay}
              title={service.video.title || `${service.name} explained`}
              titleId="service-video-title"
            />
            <ServiceVideo video={service.video} serviceSlug={service.slug} />
          </section>
        ) : null}

        {relatedProjects.length > 0 ? (
          <section className="svc-section" aria-labelledby="service-projects-title">
            <SectionHead
              row
              eyebrow="Related work"
              icon={LuFolderOpen}
              title={service.relatedWorkHeading || "Published work connected to this service"}
              titleId="service-projects-title"
              lead="Each example carries its own label, so live client work, the founder's freelance and in-house work, demos, and technical projects are never presented as the same thing."
            >
              <Link className="svc-text-link" to="/projects">Browse all projects <LuArrowRight aria-hidden="true" /></Link>
            </SectionHead>
            <RelatedWork projects={relatedProjects} />
          </section>
        ) : null}

        <section className="svc-section" aria-labelledby="service-pricing-title">
          {publishedPrices && !service.packages?.length ? (
            <MarketingPrices
              service={service}
              titleId="service-pricing-title"
              title={service.pricing.title}
              lead={service.pricing.lead}
              note={service.pricing.note}
            />
          ) : (
          <PricingGuidance
            titleId="service-pricing-title"
            title={service.pricing?.title || `What ${sentenceName} costs`}
            lead={service.pricing?.lead}
            note={service.pricing?.note}
            items={bundlePriceItems.length ? bundlePriceItems : servicePricingItems(service)}
            {...(consultation
              ? {
                  emptyItem: onRequestPricingFor(service),
                  pricingTo: marketingPricingPath,
                  consultTo: contactTo,
                  consultLabel: actions.contactLabel,
                }
              : {})}
          />
          )}
        </section>

        <section className="svc-section svc-faq-layout" aria-labelledby="service-faq-title">
          <div>
            <SectionHead
              eyebrow="Frequently asked questions"
              icon={LuCircleHelp}
              title={`Common questions about ${sentenceName}`}
              titleId="service-faq-title"
            />
            <FaqAccordion items={service.faq} />
          </div>
          <ResearchLinks
            groups={[
              {
                heading: "Guides",
                links: [
                  ...guides.map((guide) => ({ to: `/blog/${guide.slug}`, label: guide.label })),
                  { to: "/faq", label: "All frequently asked questions" },
                ],
              },
              {
                heading: "Related services",
                links: relatedServices.map((related) => ({ to: servicePath(related.slug), label: related.name })),
              },
              {
                heading: "Service area",
                links: serviceAreaLinksFor(service.slug),
              },
            ]}
          />
        </section>

        <ServiceCtaBand
          title={`Ready to move forward with ${sentenceName}?`}
          body={consultation
            ? "Start with a free consultation. We will look at your business and your current setup, tell you honestly whether this service makes sense, and send a written plan with the price before anything starts."
            : "See a direction for your website before you pay, run a free audit of the site you have, or tell us what you need and we will reply with a practical next step."}
          serviceSlug={service.slug}
          contactTo={contactTo}
          contactLabel={actions.contactLabel}
          contactCta={contactCta}
          whatsappMessage={`Hi MSPixelPulse, I would like to discuss ${sentenceName}.`}
          primary={actions.primary}
          order={actions.band}
          demoLabel={serviceCtaLabels.demo}
        />
      </Container>
    </section>
  );
}

import { Link, useParams } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuMessageSquareText,
  LuCircleHelp,
  LuCirclePlay,
  LuFolderOpen,
  LuListChecks,
  LuPackageCheck,
  LuRoute,
  LuScanSearch,
  LuSparkles,
  LuTarget,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Meta from "@/components/Meta.jsx";
import {
  DeliverablesGrid,
  Checklist,
  PreparationPanels,
  ProblemList,
  ProcessStrip,
  SectionHead,
  TopicPanels,
} from "@/components/services/ServiceBlocks.jsx";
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
  isConsultationService,
  marketingPricingPath,
  onRequestPricingFor,
  servicePages,
  servicePath,
  servicePricingItems,
} from "@/data/servicePages.js";

// Services where a review of the existing site is the natural first step lead
// with the free audit; the others lead with the free demo.
const auditFirst = new Set([
  "website-redesign",
  "website-maintenance",
  "website-seo",
  "website-accessibility",
  "ui-ux-design",
]);

const assurances = [
  "Founder-led: you brief the person who plans and builds the work",
  "Published starting prices, and a written quote before anything starts",
  "Serving Toronto, Brampton, Mississauga, the GTA, and remote clients across Canada",
];

// Services priced on request (Google Ads, social media, bundles).
const consultationAssurances = [
  "Founder-led: you work with the person who plans and runs the work",
  "Pricing on request after a free consultation, confirmed in writing first",
  "Your accounts stay in your name, and nothing goes live without your approval",
];

const defaultDeliverablesLead =
  "Your statement of work confirms which items apply. Third-party fees, content volume, custom integrations, and ongoing support are never assumed.";

const bookingUrl = "https://calendly.com/mspixelpulse/30min";

// Marketing services have no published project of their own, so the hero shows
// the page's labelled illustration instead of unrelated website captures.
function illustrationShot(service) {
  return [{ src: service.image, alt: service.imageAlt, label: "Illustration", title: service.name }];
}

export default function ServiceDetail({ slug: slugOverride }) {
  const params = useParams();
  const slug = slugOverride || params.slug;
  const service = getServicePage(slug);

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
  const shots = service.heroShots || (service.heroProjects?.length ? heroShots(service.heroProjects) : illustrationShot(service));
  const relatedProjects = projectsBySlug(service.relatedProjects).slice(0, 3);
  const relatedServices = service.relatedServices
    .map((serviceSlug) => servicePages.find((item) => item.slug === serviceSlug))
    .filter(Boolean);
  const guides = service.guides?.length
    ? service.guides
    : [{ slug: service.guideSlug, label: "Read the related guide" }];
  const leadWithAudit = auditFirst.has(service.slug);
  const contactTo = `/contact?service=${encodeURIComponent(service.name)}`;

  const demoButton = (variant) => (
    <Link
      key="demo"
      className={`btn ${variant}`}
      to={freeDemoPath(service.slug)}
      data-analytics-cta="request_free_demo"
      data-analytics-placement="service_hero"
    >
      Get your free website demo <LuArrowRight aria-hidden="true" />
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

  const consultButton = (variant) => (
    <Link
      key="consult"
      className={`btn ${variant}`}
      to={contactTo}
      data-analytics-cta="request_consultation"
      data-analytics-placement="service_hero"
    >
      <LuMessageSquareText aria-hidden="true" /> Request a free consultation
    </Link>
  );
  const heroButtons = consultation
    ? [consultButton("btn-primary"), service.secondaryCta === "demo" ? demoButton("btn-glass") : auditButton("btn-glass")]
    : leadWithAudit
      ? [auditButton("btn-primary"), demoButton("btn-glass")]
      : [demoButton("btn-primary"), auditButton("btn-glass")];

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
              {(consultation ? consultationAssurances : assurances).map((item) => (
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
          </div>
          <ProblemList items={service.problems} />
        </section>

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

        <section className="svc-section" aria-labelledby="service-process-title">
          <div className="svc-card svc-process-panel">
            <SectionHead
              eyebrow="How it works"
              icon={LuRoute}
              title="A clear process from first call to handoff"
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
              title="Published work connected to this service"
              titleId="service-projects-title"
              lead="Each example carries its own label, so live client work, the founder's freelance and in-house work, demos, and technical projects are never presented as the same thing."
            >
              <Link className="svc-text-link" to="/projects">Browse all projects <LuArrowRight aria-hidden="true" /></Link>
            </SectionHead>
            <RelatedWork projects={relatedProjects} />
          </section>
        ) : null}

        <section className="svc-section" aria-labelledby="service-pricing-title">
          <PricingGuidance
            titleId="service-pricing-title"
            title={`What ${sentenceName} costs`}
            lead={service.pricing?.lead}
            note={service.pricing?.note}
            items={servicePricingItems(service)}
            {...(consultation
              ? { emptyItem: onRequestPricingFor(service), pricingTo: marketingPricingPath, consultTo: contactTo }
              : {})}
          />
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
          contactLabel={consultation ? "Request a free consultation" : "Discuss this service"}
          whatsappMessage={`Hi MSPixelPulse, I would like to discuss ${sentenceName}.`}
          primary={consultation ? "contact" : leadWithAudit ? "audit" : "demo"}
          secondary={service.secondaryCta === "demo" ? "demo" : "audit"}
        />
      </Container>
    </section>
  );
}

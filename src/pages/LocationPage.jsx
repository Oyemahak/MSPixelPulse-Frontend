import { Link, useParams } from "react-router-dom";
import {
  LuArrowRight,
  LuCircleHelp,
  LuFolderOpen,
  LuInfo,
  LuLayoutGrid,
  LuListChecks,
  LuMapPin,
  LuRoute,
  LuScanSearch,
  LuTarget,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Meta from "@/components/Meta.jsx";
import {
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
import {
  freeAuditPath,
  heroShots,
  projectsBySlug,
} from "@/components/services/serviceText.js";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { locationPageSeo } from "@/data/discoverabilitySeo.js";
import { getLocationPage } from "@/data/locationPages.js";
import { serviceCtaLabels } from "@/data/serviceCtaLabels.js";
import { servicePath, servicePricingItems } from "@/data/servicePages.js";

export default function LocationPage() {
  const { slug = "web-design-brampton" } = useParams();
  const location = getLocationPage(slug);

  if (!location) {
    return (
      <section className="section svc-page">
        <Meta
          title="Service area not found — MSPixelPulse"
          description="The requested MSPixelPulse service-area page could not be found."
          canonical="/services"
          robots="noindex, nofollow"
        />
        <Container>
          <div className="svc-card mx-auto max-w-2xl p-8 text-center">
            <h1 className="public-page-title">Service area not found</h1>
            <Link className="btn btn-primary mt-6" to="/services">Explore services</Link>
          </div>
        </Container>
      </section>
    );
  }

  const meta = locationPageSeo(location);
  const projects = projectsBySlug(location.relatedProjects);
  const demoPath = `/free-website-demo?ref=${encodeURIComponent(location.slug)}`;
  const contactTo = `/contact?service=Website%20design&location=${encodeURIComponent(location.city)}`;

  return (
    <section className="section overflow-x-hidden svc-page">
      <Meta {...meta} />
      <Container>
        <nav aria-label="Breadcrumb" className="svc-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Web design {location.city}</span>
        </nav>

        <header className="svc-hero">
          <div className="svc-hero-copy">
            <p className="public-page-eyebrow"><LuMapPin aria-hidden="true" /><span>{location.eyebrow}</span></p>
            <h1 className="public-page-title">{location.title}</h1>
            <p className="public-page-description">{location.summary}</p>
            <div className="public-page-actions">
              <Link
                className="btn btn-primary"
                to={demoPath}
                data-analytics-cta="request_free_demo"
                data-analytics-placement="brampton_hero"
              >
                {serviceCtaLabels.demo} <LuArrowRight aria-hidden="true" />
              </Link>
              <Link
                className="btn btn-glass"
                to={freeAuditPath}
                data-analytics-cta="run_free_audit"
                data-analytics-placement="brampton_hero"
              >
                <LuScanSearch aria-hidden="true" /> Run a free website audit
              </Link>
            </div>
            <p className="svc-hero-note">
              Ready to talk?{" "}
              <Link to={contactTo} data-analytics-cta="discuss_brampton_website" data-analytics-placement="brampton_hero">
                Discuss your {location.city} website
              </Link>{" "}
              or{" "}
              <Link to="#location-pricing-title" data-analytics-cta="review_pricing" data-analytics-placement="brampton_hero">
                jump to pricing guidance
              </Link>.
            </p>
            <p className="svc-transparency">
              <LuInfo aria-hidden="true" />
              <span>{location.transparency}</span>
            </p>
          </div>

          <ServiceShowcase shots={heroShots(location.heroProjects)} />
        </header>

        <section className="svc-section svc-fit" aria-labelledby="brampton-needs-title">
          <SectionHead
            eyebrow="Local customer journey"
            icon={LuTarget}
            title={`What a ${location.city} business website needs to do well`}
            titleId="brampton-needs-title"
            lead={location.intro}
          />
          <ProblemList items={location.needs} />
        </section>

        <section className="svc-section" aria-labelledby="brampton-local-title">
          <SectionHead
            eyebrow="Local guidance"
            icon={LuListChecks}
            title={`Practical advice for ${location.city} business owners`}
            titleId="brampton-local-title"
            lead="The goal is not to repeat a city name. It is to give local customers accurate information and a confident next step."
          />
          <TopicPanels sections={location.sections} />
        </section>

        <section className="svc-section" aria-labelledby="brampton-services-title">
          <SectionHead
            eyebrow="Focused services"
            icon={LuLayoutGrid}
            title={`Website services for ${location.city} businesses`}
            titleId="brampton-services-title"
            lead="Each service has its own permanent page, so this hub can guide you without repeating the detail."
          />
          <ul className="svc-service-links">
            {location.services.map((service) => (
              <li key={service.slug}>
                <article className="svc-card svc-service-link">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <ButtonLink
                    variant="card"
                    size="compact"
                    to={servicePath(service.slug)}
                    aria-label={`View service: ${service.title}`}
                  >
                    View service <LuArrowRight aria-hidden="true" />
                  </ButtonLink>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="svc-section" aria-labelledby="brampton-process-title">
          <div className="svc-card svc-process-panel">
            <SectionHead
              eyebrow="How it works"
              icon={LuRoute}
              title="A practical website process"
              titleId="brampton-process-title"
            />
            <ProcessStrip steps={location.process} />
          </div>
          <PreparationPanels
            clientProvides={location.clientProvides}
            timeline="Timelines are confirmed in your written quote, because they depend on page count, how ready your content is, and how quickly drafts are reviewed."
          />
        </section>

        <section className="svc-section" aria-labelledby="brampton-projects-title">
          <SectionHead
            row
            eyebrow="Published proof"
            icon={LuFolderOpen}
            title="Relevant website work"
            titleId="brampton-projects-title"
            lead={`These are published projects selected for relevant website capabilities. They are not presented as ${location.city} client claims unless a project page states that independently.`}
          >
            <Link className="svc-text-link" to="/projects">Browse all work <LuArrowRight aria-hidden="true" /></Link>
          </SectionHead>
          <RelatedWork projects={projects} placement="brampton_related_work" />
        </section>

        <section className="svc-section" aria-labelledby="location-pricing-title">
          <PricingGuidance
            titleId="location-pricing-title"
            title={`What a website costs for a ${location.city} business`}
            lead={location.pricing?.lead}
            note={location.pricing?.note}
            items={servicePricingItems(location)}
            placement="brampton_pricing"
          />
        </section>

        <section className="svc-section svc-faq-layout" aria-labelledby="brampton-faq-title">
          <div>
            <SectionHead
              eyebrow="Frequently asked questions"
              icon={LuCircleHelp}
              title={`${location.city} website questions`}
              titleId="brampton-faq-title"
            />
            <FaqAccordion items={location.faq} />
          </div>
          <ResearchLinks
            title="Plan the next step"
            groups={[
              {
                heading: "Guides",
                links: [
                  { to: "/blog/brampton-web-design-conversion-checklist", label: "Brampton web design conversion checklist" },
                  { to: "/blog/affordable-website-design-brampton-budget-guide", label: "Affordable web design in Brampton" },
                  { to: "/blog/small-business-website-cost-canada", label: "What a small-business website costs in Canada" },
                  { to: "/blog/free-website-demo-before-you-pay", label: "How the free website demo works" },
                ],
              },
              {
                heading: "Explore",
                links: [
                  { to: "/services", label: "All services" },
                  { to: "/pricing", label: "Pricing and plan builder" },
                  { to: "/about", label: "About MSPixelPulse" },
                ],
              },
            ]}
          />
        </section>

        <ServiceCtaBand
          titleId="brampton-cta-title"
          title={`See your ${location.city} website idea before you pay.`}
          body="Share your business, current website, service area, and the action customers should take. MSPixelPulse will prepare a free planning demo or review the site you already have."
          contactTo={contactTo}
          contactLabel="Discuss your website"
          whatsappMessage={`Hi MSPixelPulse, I would like to discuss a website for a ${location.city} business.`}
          placement="brampton_cta_band"
          demoTo={demoPath}
        />
      </Container>
    </section>
  );
}

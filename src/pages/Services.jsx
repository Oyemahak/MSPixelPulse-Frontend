import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import PortalExperience from "@/components/public/PortalExperience.jsx";
import Meta from "@/components/Meta.jsx";
import ContactActions from "@/components/ContactActions.jsx";
import SearchField from "@/components/ui/SearchField.jsx";
import PackageCards from "@/components/services/PackageCards.jsx";
import ServiceCtaBand from "@/components/services/ServiceCtaBand.jsx";
import { seoPages } from "@/data/seoPages.js";
import {
  serviceGroups,
  servicePages,
  servicePath,
  servicesByGroup,
} from "@/data/servicePages.js";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import {
  LuAccessibility,
  LuArrowRight,
  LuBraces,
  LuCalendar,
  LuCodeXml,
  LuGraduationCap,
  LuLayoutDashboard,
  LuLayers,
  LuLayoutTemplate,
  LuLibrary,
  LuLifeBuoy,
  LuMousePointer2,
  LuShare2,
  LuClapperboard,
  LuTarget,
  LuPanelsTopLeft,
  LuRefreshCw,
  LuRotateCcw,
  LuSchool,
  LuSearchCheck,
  LuShoppingCart,
  LuSlidersHorizontal,
  LuStore,
  LuWorkflow,
} from "react-icons/lu";
import "@/styles/growth-services.css";

const allOption = "All";

const serviceIcons = {
  accessibility: LuAccessibility,
  ads: LuTarget,
  bundle: LuLayers,
  social: LuShare2,
  video: LuClapperboard,
  automation: LuWorkflow,
  business: LuStore,
  design: LuLayoutTemplate,
  development: LuCodeXml,
  ecommerce: LuShoppingCart,
  education: LuLibrary,
  moodle: LuGraduationCap,
  portal: LuLayoutDashboard,
  react: LuBraces,
  redesign: LuRefreshCw,
  school: LuSchool,
  seo: LuSearchCheck,
  support: LuLifeBuoy,
  ux: LuMousePointer2,
  wordpress: LuPanelsTopLeft,
};

function normalize(value) {
  return String(value || "").toLowerCase();
}

function uniqueValues(items, key) {
  const values = items.flatMap((item) => {
    const value = item[key];
    return Array.isArray(value) ? value : [value];
  });
  return [allOption, ...Array.from(new Set(values.filter(Boolean))).sort()];
}

export default function Services() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(allOption);
  const [platform, setPlatform] = useState(allOption);

  const platforms = useMemo(() => uniqueValues(servicePages, "platforms"), []);

  const filteredServices = useMemo(() => {
    const normalizedQuery = normalize(query).trim();

    return servicePages.filter((service) => {
      const searchableContent = normalize([
        service.name,
        service.catalogueDescription,
        service.summary,
        service.category,
        ...(service.platforms || []),
        ...(service.technologies || []),
        ...(service.tags || []),
        ...(service.keywords || []),
      ].join(" "));

      return (
        (!normalizedQuery || searchableContent.includes(normalizedQuery)) &&
        (group === allOption || service.group === group) &&
        (platform === allOption || service.platforms.includes(platform))
      );
    });
  }, [group, platform, query]);

  const groupedServices = useMemo(() => servicesByGroup(filteredServices), [filteredServices]);
  const hasFilters = Boolean(query.trim()) || group !== allOption || platform !== allOption;

  function resetFilters() {
    setQuery("");
    setGroup(allOption);
    setPlatform(allOption);
  }

  return (
    <section className="section overflow-x-hidden svc-page">
      <Meta {...seoPages.services} />
      <Container>
        <PageHero
          align="center"
          eyebrow="Services"
          title="Web design and development that supports a real business."
          description="MSPixelPulse is an online-first Canadian agency. It builds websites for businesses in Toronto, Brampton, Mississauga and across Canada, manages Google Ads and social media alongside them, and offers education technology for schools and custom systems such as client portals and process automation."
          contentClassName="max-w-5xl"
        />

        <nav aria-label="Service groups">
          <ul className="svc-group-nav">
            {serviceGroups.map((item) => (
              <li key={item.id}>
                <Link className="svc-pill-link" to={`#services-${item.id}`}>{item.title}</Link>
              </li>
            ))}
            <li>
              <Link className="svc-pill-link" to="/web-design-brampton">Web design in Brampton <LuArrowRight aria-hidden="true" /></Link>
            </li>
          </ul>
        </nav>

        <section className="project-filter-bar service-filter-bar" aria-labelledby="service-filter-heading">
          <div className="project-filter-topline">
            <div className="project-filter-heading">
              <LuSlidersHorizontal aria-hidden="true" />
              <h2 id="service-filter-heading">Find the right service</h2>
            </div>

            <div className="service-filter-meta">
              <output className="project-filter-summary" aria-live="polite" aria-atomic="true">
                <strong>{filteredServices.length}</strong> service{filteredServices.length === 1 ? "" : "s"}
              </output>
              <button
                type="button"
                className="service-filter-reset"
                onClick={resetFilters}
                disabled={!hasFilters}
              >
                <LuRotateCcw aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="project-filter-row service-filter-row">
            <SearchField
              className="project-search-field"
              label="Search website services"
              placeholder="Search services, platforms, or capabilities"
              value={query}
              onValueChange={setQuery}
            />

            <label className="project-filter-control">
              <span className="sr-only">Service group</span>
              <select value={group} onChange={(event) => setGroup(event.target.value)}>
                <option value={allOption}>All service groups</option>
                {serviceGroups.map((item) => (
                  <option key={item.id} value={item.id}>{item.title}</option>
                ))}
              </select>
            </label>

            <label className="project-filter-control">
              <span className="sr-only">Technology or platform</span>
              <select value={platform} onChange={(event) => setPlatform(event.target.value)}>
                {platforms.map((item) => (
                  <option key={item} value={item}>{item === allOption ? "All platforms" : item}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {groupedServices.length > 0 ? (
          groupedServices.map((item) => (
            <section key={item.id} id={`services-${item.id}`} className="svc-group" aria-labelledby={`services-${item.id}-title`}>
              <div className="svc-group-head">
                <div>
                  <h2 id={`services-${item.id}-title`} className="svc-h2">{item.title}</h2>
                  <p>{item.description}</p>
                </div>
                <span className="svc-group-count">
                  {item.services.length} service{item.services.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="service-catalogue-grid">
                {item.services.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
              {item.id === "marketing" ? (
                <div className="svc-packages-block">
                  <div className="svc-packages-head">
                    <h3 id="services-packages-title">Website and marketing packages</h3>
                    <p>
                      Three ways to combine your website and marketing under one written plan, at published prices in
                      CAD. Ad budgets are paid directly to Google or Meta and are never part of the price.
                    </p>
                  </div>
                  <PackageCards placement="services_packages" headingLevel={4} />
                </div>
              ) : null}
            </section>
          ))
        ) : (
          <div className="service-empty-state">
            <h2>No services match those filters.</h2>
            <p>Try a broader group, platform, or search term.</p>
            <button type="button" onClick={resetFilters} className="btn btn-primary">
              Reset filters
            </button>
          </div>
        )}

        <ServiceCtaBand
          titleId="services-cta-title"
          title="Not sure which service you need?"
          body="Start with a free demo of a possible direction, run a free audit of the website you already have, or describe what you want to launch, improve, or maintain and we will suggest a practical starting point."
          contactLabel="Ask which service fits"
          whatsappMessage="Hi MSPixelPulse, I would like help choosing the right website service for my business."
          placement="services_final_cta"
        />

        <div className="mt-12">
          <PortalExperience headingId="services-portal-title" variant="embedded" placement="services_portal" />
        </div>

        <div className="svc-card mt-8 grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <h2 className="svc-h2">Prefer to talk it through?</h2>
            <p className="svc-lead">Book a short call or send a message. You will speak with the person who plans and builds the work.</p>
          </div>

          <ContactActions
            className="cta-panel-actions"
            showPhone={false}
            analyticsPlacement="services_final_cta"
            whatsappLabel="Discuss your project"
            message="Hi MSPixelPulse, I would like help choosing the right website service for my business."
          >
            <a
              className="btn btn-glass"
              href="https://calendly.com/mspixelpulse/30min"
              target="_blank"
              rel="noreferrer"
              data-analytics-placement="services_final_cta"
            >
              <LuCalendar className="h-5 w-5" aria-hidden="true" />
              Book appointment
            </a>
          </ContactActions>
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({ service }) {
  const Icon = serviceIcons[service.iconKey] || LuLayoutTemplate;

  return (
    <article className="service-catalogue-card">
      <Link
        to={servicePath(service.slug)}
        className="service-catalogue-card-link"
        aria-label={`${service.name}: explore service details`}
      >
        <div className="service-catalogue-media">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            width="900"
            height="620"
          />
          <span className="service-catalogue-category">
            <Icon aria-hidden="true" />
            {service.category}
          </span>
        </div>

        <div className="service-catalogue-copy">
          <div className="service-catalogue-heading">
            <h3>{service.name}</h3>
            <span>{service.platforms.join(" · ")}</span>
          </div>

          <p className="service-catalogue-description">{service.catalogueDescription}</p>

          <ul className="service-catalogue-tags" aria-label={`${service.name} capabilities`}>
            {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>

          <span className="card-action-control service-catalogue-cta">
            View service
            <LuArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

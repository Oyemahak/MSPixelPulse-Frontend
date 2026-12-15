import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuFileText, LuMessageSquareText } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { projectCardSummary } from "@/lib/projectCardSummary.js";
import "@/styles/growth-services.css";
import { CARD_IMAGE_SIZES, mockupImageProps } from "@/lib/projectImage.js";

/**
 * Related-work row. Each card shows the project's own category label
 * (live client work, founder freelance or in-house work, demo, concept,
 * technical project) and its disclosure, so examples are never blended into one claim.
 */
export function RelatedWork({ projects = [], placement = "service_related_work" }) {
  if (!projects.length) return null;
  return (
    <ul className="svc-work" style={{ "--svc-work-cols": Math.min(projects.length, 3) }}>
      {projects.map((project) => (
        <li key={project.slug}>
          <article className="svc-card svc-work-card">
            <img src={project.thumb} {...mockupImageProps(project.thumb, CARD_IMAGE_SIZES)} alt={project.imageAlt} width="1200" height="750" loading="lazy" decoding="async" />
            <div className="svc-work-body">
              <span className="svc-label">{project.label}</span>
              <h3>{project.title}</h3>
              <p>{projectCardSummary(project)}</p>
              {project.disclosure ? <p className="svc-work-disclosure">{project.disclosure}</p> : null}
              <span className="svc-work-spacer" aria-hidden="true" />
              <ButtonLink
                variant="card"
                size="compact"
                to={`/projects/${project.slug}`}
                aria-label={`View case study: ${project.title}`}
                data-analytics-cta="view_case_study"
                data-analytics-placement={placement}
              >
                View case study <LuArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

/**
 * Pricing guidance. `items` come from servicePricingItems(), which reads
 * src/data/plans.js, so this block cannot show a price /pricing does not.
 */
const quotedAfterCall = {
  name: "This service",
  priceLine: "Quoted after a scope call",
  summary: "There is no published package for this work. A short call sets the scope, and the written quote states the deliverables, exclusions, and price before anything starts.",
};

export function PricingGuidance({
  titleId,
  title,
  lead,
  note,
  items = [],
  emptyItem = quotedAfterCall,
  pricingTo = "/pricing",
  consultTo = "",
  consultLabel = "Request a Free Consultation",
  placement = "service_pricing",
}) {
  // Services priced on request lead with the consultation; the pricing page
  // has no figure for them, so it is offered as a secondary link only.
  return (
    <div className={`svc-card svc-pricing${consultTo ? " svc-pricing--consultation" : ""}`}>
      <div>
        <p className="public-page-eyebrow"><span>Pricing guidance</span></p>
        <h2 id={titleId} className="svc-h2">{title}</h2>
        {lead ? <p className="svc-lead">{lead}</p> : null}
        <div className="svc-pricing-actions">
          {consultTo ? (
            <>
              <Link
                className="btn btn-primary"
                to={consultTo}
                data-analytics-cta="request_consultation"
                data-analytics-placement={placement}
              >
                <LuMessageSquareText aria-hidden="true" /> {consultLabel}
              </Link>
              <Link
                className="svc-text-link"
                to={pricingTo}
                data-analytics-cta="review_pricing"
                data-analytics-placement={placement}
              >
                See how pricing works <LuArrowRight aria-hidden="true" />
              </Link>
            </>
          ) : (
            <Link
              className="btn btn-primary"
              to={pricingTo}
              data-analytics-cta="review_pricing"
              data-analytics-placement={placement}
            >
              See full pricing <LuArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
        {note ? <p className="svc-pricing-note">{note}</p> : null}
      </div>
      <ul className="svc-prices">
        {items.map((item) => (
          <li key={item.key} className="svc-price">
            <h3>{item.name}</h3>
            <strong>{item.priceLine}</strong>
            <p>{item.summary}</p>
            {item.bestFor ? (
              <p className="svc-price-bestfor"><span>Best for:</span> {item.bestFor}</p>
            ) : null}
            {item.features?.length ? (
              <div className="svc-price-plan">
                <p className="svc-price-plan-title">Included</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}><LuCheck aria-hidden="true" /> {feature}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>
        ))}
        {items.length === 0 ? (
          <li className="svc-price">
            <h3>{emptyItem.name}</h3>
            <strong>{emptyItem.priceLine}</strong>
            <p>{emptyItem.summary}</p>
            {emptyItem.highlights?.length ? (
              <div className="svc-price-plan">
                <p className="svc-price-plan-title">{emptyItem.highlightsTitle}</p>
                <ul>
                  {emptyItem.highlights.map((item) => (
                    <li key={item}><LuCheck aria-hidden="true" /> {item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {emptyItem.points?.length ? (
              <div className="svc-price-plan svc-price-plan--written">
                <p className="svc-price-plan-title">{emptyItem.pointsTitle}</p>
                <ul>
                  {emptyItem.points.map((point) => (
                    <li key={point}><LuFileText aria-hidden="true" /> {point}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>
        ) : null}
      </ul>
    </div>
  );
}

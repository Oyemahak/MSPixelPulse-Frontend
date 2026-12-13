import { Link } from "react-router-dom";
import { LuArrowRight, LuMail, LuScanSearch } from "react-icons/lu";
import { site, whatsappUrl } from "@/data/site.js";
import { serviceCtaLabels } from "@/data/serviceCtaLabels.js";
import { freeAuditPath, freeDemoPath } from "./serviceText.js";


/**
 * Closing band with the two main actions (free demo, free audit) and contact.
 * `primary` chooses the solid button: "demo", "audit" or "contact". With
 * "contact" (services priced on request), the band shows the contact button
 * first and only the `secondary` free action ("audit" or "demo") after it.
 * `order` (a list of "demo", "audit", "contact") overrides both; service pages
 * pass it from serviceActions() so the band matches the hero.
 */
export default function ServiceCtaBand({
  titleId = "service-cta-title",
  title,
  body,
  serviceSlug,
  demoTo,
  contactTo = "/contact",
  contactLabel = "Contact MSPixelPulse",
  whatsappMessage,
  primary = "demo",
  secondary = "audit",
  order,
  demoLabel = serviceCtaLabels.demo,
  contactCta,
  placement = "service_cta_band",
}) {
  const demo = (
    <Link
      key="demo"
      className={`svc-cta-button${primary === "demo" ? " svc-cta-button--solid" : ""}`}
      to={demoTo || freeDemoPath(serviceSlug)}
      data-analytics-cta="request_free_demo"
      data-analytics-placement={placement}
    >
      {demoLabel} <LuArrowRight aria-hidden="true" />
    </Link>
  );
  const audit = (
    <Link
      key="audit"
      className={`svc-cta-button${primary === "audit" ? " svc-cta-button--solid" : ""}`}
      to={freeAuditPath}
      data-analytics-cta="run_free_audit"
      data-analytics-placement={placement}
    >
      <LuScanSearch aria-hidden="true" /> Run a free website audit
    </Link>
  );

  const contact = (
    <Link
      key="contact"
      className={`svc-cta-button${primary === "contact" ? " svc-cta-button--solid" : ""}`}
      to={contactTo}
      data-analytics-cta={contactCta || (primary === "contact" ? "request_consultation" : "discuss_service")}
      data-analytics-placement={placement}
    >
      <LuMail aria-hidden="true" /> {contactLabel}
    </Link>
  );
  const byKey = { demo, audit, contact };
  const buttons = order?.length
    ? order.map((key) => byKey[key]).filter(Boolean)
    : primary === "contact"
      ? [contact, secondary === "demo" ? demo : audit]
      : [...(primary === "audit" ? [audit, demo] : [demo, audit]), contact];

  return (
    <section className="svc-section svc-cta" aria-labelledby={titleId}>
      <div>
        <h2 id={titleId}>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="svc-cta-actions">
        {buttons}
        <p className="svc-cta-contact">
          Prefer to message?{" "}
          <a
            href={whatsappUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-placement={placement}
          >
            Chat on WhatsApp
          </a>{" "}
          or call <a href={site.phoneHref} data-analytics-placement={placement}>{site.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}

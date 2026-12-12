import { Link } from "react-router-dom";
import { LuArrowRight, LuMail, LuScanSearch } from "react-icons/lu";
import { site, whatsappUrl } from "@/data/site.js";
import { freeAuditPath, freeDemoPath } from "./serviceText.js";


/**
 * Closing band with the two main actions (free demo, free audit) and contact.
 * `primary` chooses which of the two is the solid button.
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
      Get your free website demo <LuArrowRight aria-hidden="true" />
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

  return (
    <section className="svc-section svc-cta" aria-labelledby={titleId}>
      <div>
        <h2 id={titleId}>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="svc-cta-actions">
        {primary === "audit" ? [audit, demo] : [demo, audit]}
        <Link
          className="svc-cta-button"
          to={contactTo}
          data-analytics-cta="discuss_service"
          data-analytics-placement={placement}
        >
          <LuMail aria-hidden="true" /> {contactLabel}
        </Link>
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

import { LuArrowRight, LuCheck, LuMonitorSmartphone } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { portalPromoVideo } from "@/data/media.js";
import { freeDemoPath } from "@/data/freeDemo.js";

// "Your project. Your progress. Always connected." The client experience
// section with the client portal video. Every bullet describes a feature the
// client portal really has today (src/portals/client): keep it that way, and
// make no promise about reply times, availability or update frequency.
const portalFeatures = [
  "A dashboard with each project's status, and announcements from our team on every project page",
  "Requirements, page notes and file uploads such as your logo, brief and photos",
  "Progress updates and website previews, posted as the work moves forward",
  "A project room for feedback and messages, with file attachments",
  "Notifications in the portal, which you can check from your phone too",
];

function Copy({ headingId, headingLevel = "h2", embedded, placement, demoTo }) {
  const Heading = headingLevel;
  return (
    <div className="hx-heading">
      {embedded ? (
        // The host pages' own eyebrow (About, Services, service pages): bordered pill with an icon.
        <p className="public-page-eyebrow">
          <LuMonitorSmartphone aria-hidden="true" />
          <span>Client portal</span>
        </p>
      ) : (
        <p className="hx-eyebrow">Client portal</p>
      )}
      <Heading id={headingId}>Your project. Your progress. Always connected.</Heading>
      <p>
        We believe great websites are built on clear communication, transparency and long-term relationships. That is
        why our clients can use a private online portal for their project: one place to share requirements, follow
        updates and talk with our team, from the first plan to launch.
      </p>
      <ul className="hx-checks">
        {portalFeatures.map((feature) => (
          <li key={feature}>
            <LuCheck aria-hidden="true" /> <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="hx-inline-actions">
        <ButtonLink to={demoTo || freeDemoPath} data-analytics-cta="request_free_demo" data-analytics-placement={placement}>
          Request your free website demo
          <LuArrowRight aria-hidden="true" />
        </ButtonLink>
      </div>
    </div>
  );
}

// Service pages where the section is shown (website build services, where the
// client works with our team through the portal during the project).
const portalServiceSlugs = new Set([
  "website-design",
  "web-development",
  "wordpress-development",
  "react-development",
  "small-business-websites",
  "website-redesign",
  "ecommerce-development",
]);

// variant "section": a full homepage section with its own container.
// variant "embedded": inside a page that already has a container (About, Services, a service page).
// serviceSlug: on a service page, render only for the build services listed above.
// placement: analytics placement of the demo button (home_portal, about_portal, services_portal, service_portal).
// demoTo: the demo link; service pages pass freeDemoPath(service.slug) from serviceText.js so the
// ?service= context is kept (that helper is not imported here to keep the project data out of Home).
export default function PortalExperience({
  headingId = "portal-experience-title",
  variant = "section",
  headingLevel,
  serviceSlug,
  className = "",
  placement = "home_portal",
  demoTo,
}) {
  if (!portalPromoVideo) return null;
  if (serviceSlug !== undefined && !portalServiceSlugs.has(serviceSlug)) return null;
  const body = (
    <div className="hx-split hx-split--video portal-experience">
      <Copy
        headingId={headingId}
        headingLevel={headingLevel}
        embedded={variant === "embedded"}
        placement={placement}
        demoTo={demoTo}
      />
      <VideoPlayer {...portalPromoVideo} />
    </div>
  );
  if (variant === "embedded") {
    return (
      <section className={`portal-experience-embedded ${className}`.trim()} aria-labelledby={headingId}>
        {body}
      </section>
    );
  }
  return (
    <section data-reveal className="hx-section hx-section--video" id="client-portal" aria-labelledby={headingId}>
      <Container>{body}</Container>
    </section>
  );
}

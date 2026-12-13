import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuLayoutDashboard } from "react-icons/lu";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { adminPortalVideo } from "@/data/media.js";
import { freeDemoPath } from "@/data/freeDemo.js";

// The website admin portal promo, shown with the Unity & Hope owner portal
// (its real code, run locally with fictional sample data).
//
// Every item below was checked in the Unity & Hope repository
// (MSPixelPulseAgency/unity-hope-home-care: docs/content-management.md,
// src/admin/AdminApp.jsx, api/_cms.js). It has no appointments, analytics or
// payments, so none of those is named. No published plan includes a
// dashboard: it is optional custom work agreed in the written scope.
const ownerPortalFeatures = [
  "Business details, homepage and About copy, and which homepage sections show",
  "Services, service areas and team profiles: add, edit, reorder or hide",
  "Articles with draft or published status, and page titles for search",
  "Private image uploads",
  "Reviews approved by you before they appear on the site",
  "One inbox for inquiries and care requests, with statuses and private notes",
];

const unityPath = "/projects/unity-and-hope-home-care";

function Features() {
  return (
    <ul className="hx-checks cs-checks">
      {ownerPortalFeatures.map((feature) => (
        <li key={feature}>
          <LuCheck aria-hidden="true" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

// variant "case-study": a section of the Unity & Hope project page (case-study styles).
// variant "embedded": a service page section (the host page's container and eyebrow style).
export default function AdminPortalVideo({ variant = "case-study", headingId = "owner-portal-title", demoTo, placement }) {
  if (!adminPortalVideo) return null;

  if (variant === "case-study") {
    return (
      <section id="owner-portal" className="cs-section cs-video-section" aria-labelledby={headingId}>
        <div className="cs-video-head">
          <h2 id={headingId}>The owner portal</h2>
          <span className="cs-category cs-category--demo">Sample data</span>
        </div>
        <p>
          Unity &amp; Hope has its own private owner portal, so everyday website changes do not wait for a developer. This
          short video runs the project’s real code on a local copy with fictional sample data: a service description is
          edited in the portal, and the public service page shows the update.
        </p>
        <Features />
        <div className="cs-video-list">
          <VideoPlayer {...adminPortalVideo} posterLoading="lazy" className="cs-video" />
        </div>
        <p className="cs-verified">
          No real inquiry, review, person or login appears in the video. A dashboard like this is optional custom work,
          agreed in the written scope of a project; no published plan includes one.
        </p>
      </section>
    );
  }

  return (
    <section className="portal-experience-embedded svc-section" aria-labelledby={headingId}>
      <div className="hx-split hx-split--video portal-experience">
        <div className="hx-heading">
          <p className="public-page-eyebrow">
            <LuLayoutDashboard aria-hidden="true" />
            <span>Website admin portal</span>
          </p>
          <h2 id={headingId}>Prefer to make everyday updates yourself?</h2>
          <p>
            A website can come with its own private dashboard, so you can update content, services and photos without
            waiting for a developer, and still ask us for help when you need it. The video shows the Unity &amp; Hope Home
            Care owner portal with sample data. A dashboard is optional
            custom work agreed in your written scope; without one, we make updates for you at $25 CAD per hour.
          </p>
          <Features />
          <div className="hx-inline-actions">
            <ButtonLink to={demoTo || freeDemoPath} data-analytics-cta="request_free_demo" data-analytics-placement={placement}>
              Request your free website demo
              <LuArrowRight aria-hidden="true" />
            </ButtonLink>
            <Link
              className="hx-text-link"
              to={unityPath}
              data-analytics-cta="view_case_study"
              data-analytics-placement={placement}
            >
              See the Unity &amp; Hope project <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <VideoPlayer {...adminPortalVideo} posterLoading="lazy" />
      </div>
    </section>
  );
}

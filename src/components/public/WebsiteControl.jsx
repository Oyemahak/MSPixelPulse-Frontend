import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuMoveRight, LuSparkles } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import { DeviceLaptop, DevicePhone } from "@/components/public/DeviceMockup.jsx";
import { freeDemoPath } from "@/data/freeDemo.js";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import { adminPortalVideo } from "@/data/media.js";

// "Your website. Your business. Your control." The owner dashboard idea, shown
// with the real Unity & Hope owner portal.
//
// Every feature listed exists in MSPixelPulseAgency/unity-hope-home-care
// (docs/content-management.md, src/admin/AdminApp.jsx, api/_cms.js; checked
// 13 Dec 2026 at a0d5b7e). It has no appointments, scheduling, analytics or
// payments, so none of those are named.
//
// No published package includes a dashboard (src/data/plans.js), so it is
// presented as optional custom work, agreed in the written scope.
//
// Images: captured from a local copy of that repo with every API call mocked
// and fictional sample data (MEDIA/05-editable-projects/admin-portal-demo).
// No production admin, credentials, real inquiries, reviews or people.
const SHOTS = "/home/website-control";

const features = [
  "Business details, homepage and About page copy",
  "Show or hide homepage sections",
  "Services, service areas and team members",
  "Articles with draft and published status, plus page SEO",
  "Image uploads, stored privately",
  "Review moderation: approve, decline or hide",
  "One inbox for inquiries, care requests and job applications, with status, notes and follow-up",
];

const laptop = {
  src: `${SHOTS}/owner-portal-dashboard-720.webp`,
  srcSet: `${SHOTS}/owner-portal-dashboard-720.webp 720w, ${SHOTS}/owner-portal-dashboard-1440.webp 1440w`,
  width: 720,
  height: 450,
  alt: "Unity & Hope owner portal dashboard showing counts and recent records, all fictional sample data",
};

const phone = {
  src: `${SHOTS}/service-page-updated-390.webp`,
  width: 390,
  height: 844,
  bar: "#ffffff",
  alt: "Unity & Hope Personal Care service page on a phone, showing the updated description",
};

export default function WebsiteControl() {
  return (
    <section className="hx-section wc-section" id="home-control" aria-labelledby="home-control-title">
      <Container>
        <div className="wc-grid">
          <div className="hx-heading wc-copy">
            <p className="hx-eyebrow">Website management</p>
            <h2 id="home-control-title">Your website. Your business. Your control.</h2>
            <p>
              Update your content, manage your services, add photos and keep your website fresh through a simple
              management dashboard designed around your business.
            </p>
            <ul className="hx-checks wc-features" aria-label="What the Unity & Hope owner dashboard manages">
              {features.map((feature) => (
                <li key={feature}><LuCheck aria-hidden="true" /> <span>{feature}</span></li>
              ))}
            </ul>
            <p className="wc-note">
              <strong>Optional, scoped in writing.</strong> A management dashboard is custom functionality, not part
              of the published website packages. If you want one, we agree what it manages and its price in your
              written scope. Prefer not to edit anything yourself? Updates are $25 CAD per hour, for approved time only.
            </p>
            <div className="hx-inline-actions">
              <Link
                className="btn btn-primary"
                to={freeDemoPath}
                data-analytics-cta="request_free_demo"
                data-analytics-placement="home_control"
              >
                <LuSparkles aria-hidden="true" />
                Get Your Free Website Demo
              </Link>
              <Link
                className="hx-text-link"
                to="/projects/unity-and-hope-home-care"
                data-analytics-cta="view_case_study"
                data-analytics-placement="home_control"
              >
                See the Unity &amp; Hope project <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="wc-visual">
            <div className="is-stage wc-stage">
              <div className="is-devices">
                <span className="is-device is-device--laptop">
                  <DeviceLaptop item={laptop} sizes="(min-width: 1024px) 30rem, 80vw" />
                </span>
                <span className="is-device is-device--phone">
                  <DevicePhone item={phone} />
                </span>
              </div>
            </div>
            <figcaption>
              The Unity &amp; Hope owner portal and public website (live website work), shown with fictional sample data.
            </figcaption>
          </figure>
        </div>

        <figure className="wc-pair">
          <div className="wc-pair-grid">
            <div className="wc-pair-item">
              <p className="wc-pair-step"><span aria-hidden="true">1</span> Edit a service description in the dashboard</p>
              <div className="wc-pair-frame">
                <picture>
                  <source media="(max-width: 767px)" srcSet={`${SHOTS}/edit-in-dashboard-phone-600.webp`} width="600" height="364" />
                  <img
                    src={`${SHOTS}/edit-in-dashboard-560.webp`}
                    srcSet={`${SHOTS}/edit-in-dashboard-560.webp 560w, ${SHOTS}/edit-in-dashboard-960.webp 960w`}
                    sizes="(min-width: 1280px) 34rem, 44vw"
                    alt="Unity & Hope services editor: the Personal Care card description is changed to the sample sentence"
                    width="560"
                    height="463"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
            <span className="wc-pair-arrow" aria-hidden="true"><LuMoveRight /></span>
            <div className="wc-pair-item">
              <p className="wc-pair-step"><span aria-hidden="true">2</span> The public page shows the change</p>
              <div className="wc-pair-frame">
                <picture>
                  <source media="(max-width: 767px)" srcSet={`${SHOTS}/updated-service-page-phone-600.webp`} width="600" height="862" />
                  <img
                    src={`${SHOTS}/updated-service-page-560.webp`}
                    srcSet={`${SHOTS}/updated-service-page-560.webp 560w, ${SHOTS}/updated-service-page-960.webp 960w`}
                    sizes="(min-width: 1280px) 34rem, 44vw"
                    alt="Public Personal Care Assistance page with the updated description under the title"
                    width="560"
                    height="463"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
          <figcaption>
            A small change, before and after: the description changes from &ldquo;Respectful help with bathing,
            dressing, grooming and mobility&rdquo; to a sample sentence marked &ldquo;(Sample edit)&rdquo;. Captured
            from a local copy with fictional data; no real inquiries, reviews or client details are shown.
          </figcaption>
        </figure>

        {/* The website admin portal video: the same owner portal and the same
            sample edit, narrated. Only the lazy poster loads until Play. */}
        {adminPortalVideo && (
          <div className="wc-video">
            <div className="wc-video-copy">
              <h3>Watch the owner portal in action</h3>
              <p>
                A short tour with sample data: edit a service and see the public page update, keep notes on inquiries,
                approve reviews, and publish articles and images.
              </p>
            </div>
            <VideoPlayer {...adminPortalVideo} posterLoading="lazy" />
          </div>
        )}
      </Container>
    </section>
  );
}

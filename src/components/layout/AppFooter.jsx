import Container from "./Container.jsx";
import { Link } from "react-router-dom";
import SocialContactLinks from "@/components/SocialContactLinks.jsx";
import { site } from "@/data/site.js";
import { openAnalyticsPreferences } from "@/lib/analytics.js";

const navigation = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["FAQ", "/faq"],
  ["Free website demo", "/free-website-demo"],
  ["Contact", "/contact"],
];

const serviceLinks = [
  ["Website design", "/services/website-design"],
  ["Web development", "/services/web-development"],
  ["WordPress development", "/services/wordpress-development"],
  ["UX/UI design", "/services/ui-ux-design"],
  ["React development", "/services/react-development"],
  ["E-commerce development", "/services/ecommerce-development"],
  ["Website SEO", "/services/website-seo"],
  ["Google Ads management", "/services/google-ads-management"],
  ["Social media management", "/services/social-media-management"],
  ["Video production", "/services/video-production"],
  ["Moodle LMS development", "/services/moodle-lms-development"],
  ["Website maintenance", "/services/website-maintenance"],
  ["Web design in Brampton", "/web-design-brampton"],
];

export default function AppFooter() {
  return (
    <footer className="app-footer">
      <Container>
        <div className="agency-footer-main">
          <div className="agency-footer-brand">
            <div className="agency-footer-logo">
              <img
                src="/icon.svg?v=black-mark-v10"
                alt=""
                aria-hidden="true"
                className="agency-footer-logo-mark brand-logo-mark"
                width="32"
                height="32"
              />
              <span>MSPixelPulse</span>
            </div>
            <p>
              An online-first Canadian digital agency for web design,
              development, digital marketing and client portals, serving
              {" "}{site.serviceArea} remotely.
            </p>
            <span className="agency-footer-location">{site.location}</span>
            <SocialContactLinks
              include={["linkedin", "github", "portfolio"]}
              variant="icons"
            />
          </div>

          <nav className="agency-footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            {navigation.map(([label, href]) => (
              <Link key={href} to={href}>{label}</Link>
            ))}
          </nav>

          <div className="agency-footer-column">
            <h2>Services</h2>
            {serviceLinks.map(([label, href]) => (
              <Link key={href} to={href}>{label}</Link>
            ))}
          </div>

          <div className="agency-footer-column agency-footer-contact">
            <h2>Contact</h2>
            <p>Have a website, redesign, or portal project in mind?</p>
            <Link
              className="agency-footer-demo"
              to="/free-website-demo"
              data-analytics-cta="request_free_demo"
              data-analytics-placement="footer"
            >
              Get Your Free Website Demo
            </Link>
            <SocialContactLinks
              include={["email", "phone", "messages", "whatsapp"]}
              variant="list"
            />
          </div>
        </div>

        <div className="agency-footer-bottom">
          <span>© 2026 MSPixelPulse. All rights reserved.</span>
          <nav className="agency-footer-legal" aria-label="Legal links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/cookies">Cookies</Link>
            <button
              type="button"
              className="footer-preferences-button"
              onClick={openAnalyticsPreferences}
            >
              Cookie preferences
            </button>
            <Link to="/accessibility">Accessibility</Link>
            <Link to="/security">Security</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}

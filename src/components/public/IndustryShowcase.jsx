import { Link } from "react-router-dom";
import { LuArrowRight, LuArrowUpRight, LuCheck, LuPlay, LuSparkles } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import { DeviceLaptop, DevicePhone } from "@/components/public/DeviceMockup.jsx";
import { projectScreens } from "@/data/caseStudies/screens.js";
import { publishedProjects } from "@/data/projects.js";
import { freeDemoPath } from "@/data/freeDemo.js";
import { industryShowcase, industryShowcaseMore } from "@/data/industryShowcase.js";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";

// "Imagine what we could build for your business." One card per industry, each
// tied to a published project: real captures in CSS-drawn devices (shared with
// the hero), the project's own label, benefits that project really has
// (evidence in src/data/industryShowcase.js) and at most two actions.

const projectBySlug = (slug) => publishedProjects.find((project) => (project.slug || project.id) === slug);
const screen = (slug, id) => (projectScreens[slug] || []).find((item) => item.id === id);
const similarPath = (industry) => `${freeDemoPath}?industry=${encodeURIComponent(industry)}`;
const labelOf = (project) => project.label || categoryInfo(projectCategory(project)).label;

// A project page with a showcase video gets "Watch Demo" (ProjectVideo renders
// in the #video section); until then the card offers "Explore Website".
const hasVideo = (project) => Boolean(project.video?.poster && project.video?.title && (project.video.mp4 || project.video.webm));

function deviceItems(entry) {
  const desktop = screen(entry.slug, "home-desktop");
  const mobile = screen(entry.slug, "home-mobile");
  if (!desktop || !mobile) return null;
  return {
    laptop: {
      src: desktop.srcSmall || desktop.src,
      srcSet: desktop.srcSmall ? `${desktop.srcSmall} ${desktop.smallWidth}w, ${desktop.src} ${desktop.width}w` : undefined,
      width: desktop.smallWidth || desktop.width,
      height: desktop.smallHeight || desktop.height,
    },
    phone: { src: mobile.src, width: mobile.width, height: mobile.height, bar: entry.bar },
  };
}

function Devices({ items, compact = false }) {
  return (
    <div className={`is-stage${compact ? " is-stage--compact" : ""}`} aria-hidden="true">
      <div className="is-devices">
        <span className="is-device is-device--laptop">
          <DeviceLaptop item={items.laptop} sizes={compact ? "(min-width: 1200px) 12rem, (min-width: 640px) 20vw, 40vw" : "(min-width: 1200px) 15rem, (min-width: 640px) 40vw, 80vw"} />
        </span>
        {!compact && (
          <span className="is-device is-device--phone">
            <DevicePhone item={items.phone} />
          </span>
        )}
      </div>
    </div>
  );
}

function PrimaryAction({ project, slug }) {
  const video = hasVideo(project);
  return (
    <Link
      className="btn btn-card btn-compact is-action"
      to={`/projects/${slug}${video ? "#video" : ""}`}
      aria-label={`${video ? "Watch Demo" : "Explore Website"}: ${project.title}`}
      data-analytics-cta={video ? "watch_demo" : "view_case_study"}
      data-analytics-placement="home_industries"
    >
      {video ? <LuPlay aria-hidden="true" /> : null}
      {video ? "Watch Demo" : "Explore Website"}
      {video ? null : <LuArrowRight aria-hidden="true" />}
    </Link>
  );
}

function SecondaryAction({ entry }) {
  if (entry.admin) {
    const label = `Explore Admin Features: ${entry.admin.label}`;
    if (entry.admin.external) {
      return (
        <a
          className="hx-text-link is-link"
          href={entry.admin.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (opens in a new tab)`}
          data-analytics-cta="view_admin_demo"
          data-analytics-placement="home_industries"
        >
          Explore Admin Features <LuArrowUpRight aria-hidden="true" />
        </a>
      );
    }
    return (
      <a className="hx-text-link is-link" href={entry.admin.href} aria-label={label} data-analytics-cta="view_admin_demo" data-analytics-placement="home_industries">
        Explore Admin Features <LuArrowRight aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link
      className="hx-text-link is-link"
      to={similarPath(entry.industry)}
      aria-label={`Get a Similar Website: ${entry.name}`}
      data-analytics-cta="request_similar_project"
      data-analytics-placement="home_industries"
    >
      Get a Similar Website <LuArrowRight aria-hidden="true" />
    </Link>
  );
}

function IndustryCard({ entry }) {
  const project = projectBySlug(entry.slug);
  const items = project && deviceItems(entry);
  if (!project || !items) return null;
  const titleId = `is-card-${entry.key}`;
  return (
    <li className="is-card">
      <article aria-labelledby={titleId}>
        <Devices items={items} />
        <div className="is-body">
          <p className="is-meta">
            <span className="hx-badge">{labelOf(project)}</span>
          </p>
          <h3 id={titleId}>{entry.name}</h3>
          <p className="is-project">{project.title}</p>
          <ul className="is-benefits">
            {entry.benefits.map((benefit) => (
              <li key={benefit}><LuCheck aria-hidden="true" /> <span>{benefit}</span></li>
            ))}
          </ul>
          <div className="is-actions">
            <PrimaryAction project={project} slug={entry.slug} />
            <SecondaryAction entry={entry} />
          </div>
        </div>
      </article>
    </li>
  );
}

function MoreCard({ entry }) {
  const project = projectBySlug(entry.slug);
  const items = project && deviceItems(entry);
  if (!project || !items) return null;
  const titleId = `is-more-${entry.key}`;
  return (
    <li className="is-more-card">
      <article aria-labelledby={titleId}>
        <Devices items={items} compact />
        <div className="is-more-body">
          <span className="hx-badge">{labelOf(project)}</span>
          <h4 id={titleId}>{entry.name}</h4>
          <p>
            <span className="is-project">{project.title}.</span> {entry.benefit}.
          </p>
          <div className="is-more-actions">
            <Link
              className="hx-text-link is-link"
              to={`/projects/${entry.slug}`}
              aria-label={`Explore Website: ${project.title}`}
              data-analytics-cta="view_case_study"
              data-analytics-placement="home_industries_more"
            >
              Explore Website <LuArrowRight aria-hidden="true" />
            </Link>
            <Link
              className="hx-text-link is-link"
              to={similarPath(entry.industry)}
              aria-label={`Get a Similar Website: ${entry.name}`}
              data-analytics-cta="request_similar_project"
              data-analytics-placement="home_industries_more"
            >
              Get a Similar Website <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </li>
  );
}

export default function IndustryShowcase() {
  return (
    <section className="hx-section hx-section--band is-section" aria-labelledby="home-industries-title">
      <Container>
        <header className="hx-heading hx-heading--center">
          <p className="hx-eyebrow">Industries</p>
          <h2 id="home-industries-title">Imagine what we could build for your business.</h2>
          <p>
            Every business is different. Explore what&rsquo;s possible for your industry, discover powerful website
            features, and let us create a free personalized website concept for your brand.
          </p>
        </header>

        <ul className="is-grid">
          {industryShowcase.map((entry) => <IndustryCard key={entry.key} entry={entry} />)}
        </ul>

        <section className="is-more" aria-labelledby="home-industries-more-title">
          <h3 id="home-industries-more-title" className="is-more-title">More industries we have designed for</h3>
          <ul className="is-more-grid">
            {industryShowcaseMore.map((entry) => <MoreCard key={entry.key} entry={entry} />)}
          </ul>
        </section>

        <p className="is-note">
          Each example shows its own label: live website work, the founder&rsquo;s freelance work, or an MSPixelPulse
          demo or concept built to show what is possible. Demos and concepts are not client projects.
        </p>

        <div className="hx-inline-actions hx-inline-actions--center">
          <Link
            className="btn btn-primary btn-lg"
            to={freeDemoPath}
            data-analytics-cta="request_free_demo"
            data-analytics-placement="home_industries"
          >
            <LuSparkles aria-hidden="true" />
            Get Your Free Website Demo
          </Link>
          <Link className="hx-text-link" to="/projects" data-analytics-cta="view_work" data-analytics-placement="home_industries">
            See every project <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

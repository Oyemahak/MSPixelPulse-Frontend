import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuArrowUpRight, LuCheck, LuChevronDown, LuPlay, LuSparkles } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import { DeviceLaptop, DevicePhone } from "@/components/public/DeviceMockup.jsx";
import { projectScreens } from "@/data/caseStudies/screens.js";
import { publishedProjects } from "@/data/projects.js";
import { freeDemoPath } from "@/data/freeDemo.js";
import { industryShowcase, industryShowcaseMore } from "@/data/industryShowcase.js";
import { hasShowcaseVideo, projectVideoPath } from "@/data/showcaseVideoSlugs.js";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";

// "Imagine what we could build for your business." One card per industry, each
// tied to a published project: real captures in CSS-drawn devices (shared with
// the hero), the project's own label, benefits that project really has
// (evidence in src/data/industryShowcase.js) and at most two actions.

const projectBySlug = (slug) => publishedProjects.find((project) => (project.slug || project.id) === slug);
const screen = (slug, id) => (projectScreens[slug] || []).find((item) => item.id === id);
const similarPath = (industry) => `${freeDemoPath}?industry=${encodeURIComponent(industry)}`;
const labelOf = (project) => project.label || categoryInfo(projectCategory(project)).label;

// Two actions per card at most. The first opens the project: "Watch Demo" when
// its page has a walkthrough (straight to /projects/<slug>#project-video, which
// sits on the project page, so the website stays one step away), otherwise
// "Explore Website". The second is "Explore Admin Features" where an admin
// exists, otherwise "Get a Similar Website".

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

function ProjectAction({ project, slug, placement, compact = false }) {
  const video = hasShowcaseVideo(slug);
  const text = video ? "Watch Demo" : "Explore Website";
  return (
    <Link
      className={compact ? "hx-text-link is-link" : "btn btn-card btn-compact is-action"}
      to={video ? projectVideoPath(slug) : `/projects/${slug}`}
      aria-label={`${text}: ${video ? "video walkthrough of " : ""}${project.title}`}
      data-analytics-cta={video ? "watch_demo" : "view_case_study"}
      data-analytics-placement={placement}
    >
      {video && !compact ? <LuPlay aria-hidden="true" /> : null}
      {text}
      {video && !compact ? null : <LuArrowRight aria-hidden="true" />}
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
            <ProjectAction project={project} slug={entry.slug} placement="home_industries" />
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
            <ProjectAction project={project} slug={entry.slug} placement="home_industries_more" compact />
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

// On phones (<640px) the six compact cards sit behind a disclosure button so the
// section stays a sensible length; from 640px up the list is always open and the
// button is hidden (home-showcase.css).
function MoreIndustries() {
  const [open, setOpen] = useState(false);
  const listId = "home-industries-more-list";
  return (
    <section className="is-more" data-open={open ? "true" : "false"} aria-labelledby="home-industries-more-title">
      <h3 id="home-industries-more-title" className="is-more-title">More industries we have designed for</h3>
      <p className="is-more-summary">{industryShowcaseMore.map((entry) => entry.name).join(" · ")}</p>
      <button
        type="button"
        className="btn btn-card btn-compact is-more-toggle"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide these industries" : `Show ${industryShowcaseMore.length} more industries`}
        <LuChevronDown aria-hidden="true" />
      </button>
      <ul id={listId} className="is-more-grid">
        {industryShowcaseMore.map((entry) => <MoreCard key={entry.key} entry={entry} />)}
      </ul>
    </section>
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

        <MoreIndustries />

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

import { Suspense, lazy, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCheck,
  LuExternalLink,
  LuGithub,
  LuInfo,
  LuSparkles,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Meta from "@/components/Meta.jsx";
import ContactActions from "@/components/ContactActions.jsx";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button.jsx";
import ProjectVideo from "@/components/public/ProjectVideo.jsx";
import DeviceShowcase from "@/components/projects/DeviceShowcase.jsx";
import ScreenshotGallery from "@/components/projects/ScreenshotGallery.jsx";
import ProjectCard, { CategoryBadge } from "@/components/projects/ProjectCard.jsx";
import { similarProjectPath } from "@/components/projects/projectLinks.js";
import { caseStudyFor } from "@/data/caseStudies/index.js";
import { screensFor } from "@/data/caseStudies/screens.js";
import { projectSeo } from "@/data/seoPages.js";
import { projectFeatureVideosFor, projectVideosFor } from "@/data/showcaseVideos.js";
import { servicePathForLabel } from "@/data/servicePages.js";
import { serviceAreaLinksForProject } from "@/data/serviceAreaLinks.js";
import { usePublicPortfolio } from "@/hooks/usePublicPortfolio.js";
import { openCleanExternal } from "@/lib/cleanExternalLink";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";

// Resolves 1.5 s after the load event (then idle), or on the first scroll,
// like Home's afterLoadOrScroll. Kept inline so it adds no request of its own.
// `hash`: resolve at once when the page is opened at that anchor.
function afterPageLoad({ hash } = {}) {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve();
    if (hash && window.location.hash === hash) return resolve();
    const go = () => {
      window.removeEventListener("scroll", go);
      resolve();
    };
    const later = () => {
      window.addEventListener("scroll", go, { once: true, passive: true });
      window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(go, { timeout: 2000 }) : go()), 1500);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  });
}

// True once afterPageLoad resolves. The section below is not rendered (so its
// chunk is not requested, and nothing suspends) until then.
function useAfterPageLoad(enabled, hash) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    let live = true;
    afterPageLoad({ hash }).then(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, [enabled, hash]);
  return ready;
}

// Below the fold and on one page: rendered after the page has loaded (or on
// the first scroll), so it never competes with the hero for LCP.
const AdminPortalVideo = lazy(() => import("@/components/public/AdminPortalVideo.jsx"));

const isFictional = (category) => category === "demo" || category === "concept";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function hostOf(url = "") {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function Paragraphs({ items = [] }) {
  return items.map((text) => <p key={text}>{text}</p>);
}

function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`cs-section ${className}`.trim()} aria-labelledby={`${id}-title`}>
      {eyebrow && <p className="hx-eyebrow">{eyebrow}</p>}
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

// Walkthrough video(s) for the page. The stable id lets other pages link
// straight to it (/projects/<slug>#project-video). The honesty label that is
// on screen for the whole clip ("Live website" / "Demo website") is repeated
// above the player, and each player keeps its synthetic-narration note.
function ProjectVideos({ videos }) {
  if (!videos.length) return null;
  const labels = [...new Set(videos.map((video) => video.label).filter(Boolean))];
  const several = videos.length > 1;
  return (
    <section id="project-video" className="cs-section cs-video-section" aria-labelledby="project-video-title">
      <div className="cs-video-head">
        <h2 id="project-video-title">{several ? "Video walkthroughs" : "Video walkthrough"}</h2>
        {labels.map((label) => (
          <span key={label} className={`cs-category cs-category--${label === "Live website" ? "client" : "demo"}`}>
            {label}
          </span>
        ))}
      </div>
      <p>
        {several
          ? "Two short narrated tours: the customer storefront first, then the staff operations dashboard."
          : "A short narrated tour of the site’s strongest features, on a laptop and a phone screen."}
      </p>
      <div className="cs-video-list">
        {videos.map((video) => (
          <ProjectVideo key={video.id || video.title} video={video} className="cs-video" />
        ))}
      </div>
    </section>
  );
}

function relatedProjectsFor(project, projects) {
  const category = projectCategory(project);
  const others = projects.filter((item) => item.slug !== project.slug);
  const score = (item) =>
    (item.industry && item.industry === project.industry ? 2 : 0) + (projectCategory(item) === category ? 1 : 0);
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects: publishedProjects, loading } = usePublicPortfolio();
  const showOwnerPortal = useAfterPageLoad(projectFeatureVideosFor({ slug: id }).length > 0, "#owner-portal");
  const project = publishedProjects.find((item) => item.slug === id || item.id === id);

  if (id === "savora-restaurant-operations") return <Navigate to="/projects/savora-kitchen-table" replace />;

  if (!project && loading) {
    return (
      <section className="section">
        <Container>
          <div className="card-surface p-8" role="status">Loading project…</div>
        </Container>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="section">
        <Meta
          title="Project not found — MSPixelPulse"
          description="The requested MSPixelPulse project could not be found."
          robots="noindex, nofollow"
        />
        <Container>
          <div className="cs-empty">
            <h1>Project not found</h1>
            <ButtonLink to="/projects" className="mt-5">Back to projects</ButtonLink>
          </div>
        </Container>
      </section>
    );
  }

  const study = caseStudyFor(project.slug);
  const category = projectCategory(project);
  const info = categoryInfo(category);
  const screens = screensFor(project.slug);
  const videos = projectVideosFor(project);
  // Unity & Hope: the website admin portal video, in its own section.
  const hasOwnerPortalVideo = projectFeatureVideosFor(project).some((video) => video.id === "website-admin-portal");
  const desktop = screens.find((screen) => screen.id === "home-desktop");
  const mobile = screens.find((screen) => screen.id === "home-mobile");
  const fictional = isFictional(category);
  const projectIndex = publishedProjects.findIndex((item) => item.slug === project.slug);
  const previous = projectIndex > 0 ? publishedProjects[projectIndex - 1] : publishedProjects[publishedProjects.length - 1];
  const next = publishedProjects[(projectIndex + 1) % publishedProjects.length];
  const related = relatedProjectsFor(project, publishedProjects);
  const similarPath = similarProjectPath(project);
  // Prefer the verified case-study stack over the older card tags.
  const stack = study?.stack?.length
    ? study.stack.map((item) => item.name)
    : [...new Set([project.platform, ...(project.stack || [])].filter(Boolean))];
  const services = Array.isArray(project.services) ? project.services : [];
  const facts = [
    ["Category", project.categoryLabel || info.label],
    ["Industry", project.industry],
    ["Website type", project.websiteType],
    ["Platform", project.platform],
    ["Technology", stack.join(", ")],
    ["Services", services.join(", ")],
    ["Public link", hostOf(project.live) || project.liveStatus || "Not publicly linked"],
    ["Last verified", formatDate(study?.verifiedOn)],
  ].filter(([, value]) => value);
  const toc = study
    ? [
        ["overview", "Overview"],
        ["problem", fictional ? "What this business needs" : "The business problem"],
        ["audience", "Who it serves"],
        ["objectives", "Objectives"],
        ["design", "Design approach"],
        ["development", "Development approach"],
        ["features", "Key features"],
        ...(videos.length ? [["project-video", videos.length > 1 ? "Video walkthroughs" : "Video walkthrough"]] : []),
        ...(hasOwnerPortalVideo ? [["owner-portal", "The owner portal"]] : []),
        ["responsive", "Responsive design"],
        ["accessibility", "Accessibility"],
        ["challenges", "Challenges and solutions"],
        ["outcome", "Outcome"],
        ...(screens.length ? [["screenshots", "Screenshots"]] : []),
      ]
    : [];

  return (
    <div className="cs-page">
      <Meta {...projectSeo(project, [...videos, ...projectFeatureVideosFor(project)], { verifiedOn: study?.verifiedOn })} />

      <Container>
        <nav aria-label="Breadcrumb" className="cs-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        {/* ── Hero ─────────────────────────────────────────── */}
        <header className="cs-hero">
          <div className="cs-hero-copy">
            <div className="cs-hero-badges">
              <CategoryBadge project={project} />
              {project.industry && <span className="cs-chip">{project.industry}</span>}
            </div>
            <h1>{project.title}</h1>
            <p className="cs-hero-lead">{study?.tagline || project.shortDescription || project.summary}</p>

            {project.disclosure ? (
              <p className="cs-notice">
                <LuInfo aria-hidden="true" />
                <span>{project.disclosure}</span>
              </p>
            ) : fictional ? (
              <p className="cs-notice">
                <LuInfo aria-hidden="true" />
                <span>
                  {category === "concept" ? "Concept project" : "Demo website"} for a fictional business, built by MSPixelPulse.
                  Names, prices, reviews and bookings shown on it are illustrative. It is not client work.
                </span>
              </p>
            ) : !project.live ? (
              <p className="cs-notice">
                <LuInfo aria-hidden="true" />
                <span>No public link is listed for this project, so it is described from verifiable records only.</span>
              </p>
            ) : null}

            <div className="cs-hero-actions">
              {project.live && (
                <ButtonAnchor
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={openCleanExternal}
                  aria-label={`Visit ${project.operationsUrl ? "the restaurant demo" : "the live site"}: ${project.title} (opens in a new tab)`}
                  data-analytics-cta={`visit_live_project_${project.slug}`}
                  data-analytics-placement="project_detail"
                >
                  {project.operationsUrl ? "Visit the restaurant demo" : "Visit the live site"}
                  <LuExternalLink aria-hidden="true" />
                </ButtonAnchor>
              )}
              <ButtonLink
                to={similarPath}
                variant="glass"
                data-analytics-cta="request_similar_project"
                data-analytics-placement="project_detail_hero"
              >
                <LuSparkles aria-hidden="true" />
                Request a similar project
              </ButtonLink>
            </div>
            {(project.operationsUrl || project.repo) && (
              <p className="cs-hero-links">
                {project.operationsUrl && (
                  <a href={project.operationsUrl} target="_blank" rel="noopener noreferrer" onClick={openCleanExternal}>
                    Operations dashboard demo <LuExternalLink aria-hidden="true" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-cta={`view_project_repository_${project.slug}`}
                    data-analytics-placement="project_detail"
                  >
                    <LuGithub aria-hidden="true" /> Source repository
                  </a>
                )}
              </p>
            )}
          </div>

          <DeviceShowcase project={project} desktop={desktop} mobile={mobile} />
        </header>

        {/* ── Facts ────────────────────────────────────────── */}
        <section className="cs-facts" aria-labelledby="project-facts-title">
          <h2 id="project-facts-title" className="sr-only">Project facts</h2>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {!project.disclosure && <p className="cs-facts-note">{info.description}</p>}
        </section>

        {study ? (
          <div className="cs-layout">
            <nav className="cs-toc" aria-label="On this page">
              <p>On this page</p>
              <ol>
                {toc.map(([anchor, label]) => (
                  <li key={anchor}>
                    <a href={`#${anchor}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="cs-article">
              <Section id="overview" eyebrow="Case study" title="Overview">
                <Paragraphs items={study.overview} />
              </Section>

              <Section id="problem" title={fictional ? "What a business like this needs" : "The business problem"}>
                <Paragraphs items={study.problem} />
              </Section>

              <Section id="audience" title="Who it serves">
                <ul className="cs-audience">
                  {study.audience.map((item) => (
                    <li key={item.who}>
                      <h3>{item.who}</h3>
                      <p>{item.need}</p>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section id="objectives" title="Objectives">
                <ul className="hx-checks cs-checks">
                  {study.objectives.map((item) => (
                    <li key={item}>
                      <LuCheck aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section id="design" title="Design approach">
                <Paragraphs items={study.design} />
              </Section>

              <Section id="development" title="Development approach">
                <Paragraphs items={study.development} />
                <h3 className="cs-subheading">Technology stack</h3>
                <dl className="cs-stack">
                  {study.stack.map((item) => (
                    <div key={item.name}>
                      <dt>{item.name}</dt>
                      <dd>{item.role}</dd>
                    </div>
                  ))}
                </dl>
              </Section>

              <Section id="features" title="Key features">
                <ul className="cs-features">
                  {study.features.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </Section>

              {/* After the features it walks through, and far enough down the
                  page that its lazy poster never competes with the hero (LCP). */}
              <ProjectVideos videos={videos} />

              {hasOwnerPortalVideo && showOwnerPortal && (
                <Suspense fallback={null}>
                  <AdminPortalVideo />
                </Suspense>
              )}

              <Section id="responsive" title="Responsive design">
                <Paragraphs items={study.responsive} />
              </Section>

              <Section id="accessibility" title="Accessibility considerations">
                <ul className="cs-bullets">
                  {study.accessibility.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Section>

              <Section id="challenges" title="Challenges and solutions">
                <ul className="cs-challenges">
                  {study.challenges.map((item) => (
                    <li key={item.challenge}>
                      <p className="cs-challenge">
                        <span>Challenge</span>
                        {item.challenge}
                      </p>
                      <p className="cs-solution">
                        <span>Solution</span>
                        {item.solution}
                      </p>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section id="outcome" title="Outcome" className="cs-outcome">
                <ul className="hx-checks cs-checks">
                  {study.outcome.map((item) => (
                    <li key={item}>
                      <LuCheck aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="cs-verified">
                  Every statement on this page was checked against{" "}
                  {study.verifiedAgainst || "the live site or the project source"} on {formatDate(study.verifiedOn)}. No
                  traffic, ranking or revenue results are claimed.
                </p>
              </Section>

              {project.operationsUrl && (
                <Section id="platform" title="One platform, two connected experiences">
                  <div className="cs-split-lists">
                    <div>
                      <h3>Customer experience</h3>
                      <ul className="cs-bullets">
                        {(project.customerExperience || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>Operations experience</h3>
                      <ul className="cs-bullets">
                        {(project.operationsExperience || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="cs-verified">
                    Owner-protected operations. The public operations demo uses an isolated workspace; owner access requires
                    authorization. No real payments or food delivery.
                  </p>
                </Section>
              )}

              {screens.length > 0 && (
                <Section id="screenshots" title="Screenshots">
                  <p>Captured from the public website. Select a screenshot to view it larger.</p>
                  <ScreenshotGallery screens={screens} projectTitle={project.title} />
                </Section>
              )}
            </article>
          </div>
        ) : (
          <section className="cs-section cs-fallback" aria-labelledby="project-overview-title">
            <h2 id="project-overview-title">Overview</h2>
            <p>{project.overview}</p>
            {project.result && <p>{project.result}</p>}
            <ProjectVideos videos={videos} />
          </section>
        )}

        {/* ── Related services ─────────────────────────────── */}
        {services.length > 0 && (
          <section className="cs-services" aria-labelledby="project-services-title">
            <h2 id="project-services-title">{project.servicesHeading || "Related services"}</h2>
            <ul>
              {services.map((item) => (
                <li key={item}>
                  <Link to={servicePathForLabel(item)}>
                    {item} <LuArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {serviceAreaLinksForProject(project.slug).map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>
                    {link.label} <LuArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Previous / next and related work ─────────────── */}
        {publishedProjects.length > 1 && (
          <nav className="cs-pager" aria-label="More case studies">
            <Link to={`/projects/${previous.slug}`} className="cs-pager-link">
              <span>
                <LuArrowLeft aria-hidden="true" /> Previous
              </span>
              <strong>{previous.title}</strong>
            </Link>
            <Link to={`/projects/${next.slug}`} className="cs-pager-link cs-pager-link--next">
              <span>
                Next <LuArrowRight aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        )}

        {related.length > 0 && (
          <section className="cs-related" aria-labelledby="related-projects-title">
            <div className="cs-related-head">
              <h2 id="related-projects-title">Related projects</h2>
              <Link to="/projects" className="hx-text-link">
                All projects <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="cs-grid">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} placement="project_detail_related" />
              ))}
            </div>
          </section>
        )}

        {/* ── Final CTA ────────────────────────────────────── */}
        <section className="cs-final-wrap" aria-labelledby="project-final-title">
          <div className="hx-final">
            <p className="hx-eyebrow hx-eyebrow--light">Free website demo</p>
            <h2 id="project-final-title">Want something like this for your business?</h2>
            <p>
              {project.similarPitch ||
                "Tell us about your business and MSPixelPulse will prepare a free website demo so you can see the direction before you commit."}
            </p>
            <div className="hx-final-actions">
              <ButtonLink
                size="lg"
                to={similarPath}
                data-analytics-cta="request_similar_project"
                data-analytics-placement="project_detail_final"
              >
                <LuSparkles aria-hidden="true" />
                Request a similar project
              </ButtonLink>
              <ButtonLink size="lg" variant="glass" to="/projects">
                Browse all projects
              </ButtonLink>
            </div>
            <ContactActions
              className="hx-final-contact"
              showPhone={false}
              analyticsPlacement="project_detail_final"
              whatsappLabel="Chat on WhatsApp"
              message={`Hi MSPixelPulse, I would like a website like ${project.title}.`}
            />
          </div>
        </section>
      </Container>
    </div>
  );
}

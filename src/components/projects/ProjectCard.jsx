import { Link } from "react-router-dom";
import { LuArrowRight, LuExternalLink } from "react-icons/lu";
import { openCleanExternal } from "@/lib/cleanExternalLink";
import { applyProjectImageFallback } from "@/lib/projectImageFallback.js";
import { projectCardSummary } from "@/lib/projectCardSummary.js";
import { categoryInfo, projectCategory } from "@/lib/portfolioStats.js";
import { screensFor } from "@/data/caseStudies/screens.js";
import { CARD_IMAGE_SIZES, mockupImageProps } from "@/lib/projectImage.js";

function categoryBadgeLabel(project) {
  return project.categoryLabel || categoryInfo(projectCategory(project)).label;
}

// Founder freelance work shares the amber "founder's own work" badge colour
// with the founder's in-house work; the label text tells the two apart.
const badgeTone = { freelance: "employment" };

export function CategoryBadge({ project, className = "" }) {
  const category = projectCategory(project);
  const tone = badgeTone[category] || category;
  return (
    <span className={`cs-category cs-category--${tone} ${className}`.trim()} data-category={category}>
      {categoryBadgeLabel(project)}
    </span>
  );
}

// Portfolio card: real home-page capture where one exists, honest category,
// industry and a one-line summary. The whole card is not a link, so the two
// actions stay separate, predictable targets.
export default function ProjectCard({ project, headingLevel = "h3", placement = "projects_card" }) {
  const Heading = headingLevel;
  const path = `/projects/${project.slug}`;
  const cover = screensFor(project.slug).find((screen) => screen.id === "home-desktop");
  const image = cover
    ? { src: cover.srcSmall, width: cover.smallWidth, height: cover.smallHeight, alt: cover.alt }
    : { src: project.thumb, width: 1200, height: 750, alt: project.imageAlt || `${project.title} preview` };

  return (
    <article className="cs-card">
      <Link to={path} className="cs-card-media" tabIndex={-1} aria-hidden="true">
        <img
          src={image.src}
          {...mockupImageProps(image.src, CARD_IMAGE_SIZES)}
          alt=""
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={(event) => applyProjectImageFallback(event, project.title)}
        />
        {!cover && project.thumbIsIllustration && <span className="cs-card-flag">Illustration</span>}
      </Link>
      {!cover && project.thumbIsIllustration && (
        <p className="sr-only">The image for {project.title} is an illustration, not a screenshot of the project.</p>
      )}
      <div className="cs-card-body">
        <div className="cs-card-meta">
          <CategoryBadge project={project} />
          {project.industry && <span className="cs-card-industry">{project.industry}</span>}
        </div>
        <Heading className="cs-card-title">
          <Link to={path}>{project.title}</Link>
        </Heading>
        <p className="cs-card-summary">{projectCardSummary(project)}</p>
        <div className="cs-card-actions">
          <Link
            to={path}
            className="cs-card-link"
            aria-label={`Read the case study: ${project.title}`}
            data-analytics-cta={`view_case_study_${project.slug}`}
            data-analytics-placement={placement}
          >
            Read the case study <LuArrowRight aria-hidden="true" />
          </Link>
          {!project.live && project.liveStatus && (
            <span className="cs-card-industry" style={{ alignSelf: "center" }}>
              {project.liveStatus}
            </span>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={openCleanExternal}
              className="cs-card-link cs-card-link--quiet"
              aria-label={`Visit site: ${project.title} (opens in a new tab)`}
              data-analytics-cta={`visit_live_project_${project.slug}`}
              data-analytics-placement={placement}
            >
              Visit site <LuExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

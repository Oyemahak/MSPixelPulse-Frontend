import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LuArrowRight, LuSparkles } from "react-icons/lu";
import Meta from "@/components/Meta.jsx";
import SearchField from "@/components/ui/SearchField.jsx";
import Container from "@/components/layout/Container.jsx";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import { ButtonLink } from "@/components/ui/Button.jsx";
import ProjectCard from "@/components/projects/ProjectCard.jsx";
import { usePublicPortfolio } from "@/hooks/usePublicPortfolio.js";
import { seoPages } from "@/data/seoPages.js";
import { PORTFOLIO_CATEGORIES, portfolioStats, projectCategory } from "@/lib/portfolioStats.js";

const allOption = "all";

function normalize(value) {
  return String(value || "").toLowerCase();
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState(allOption);
  const { projects: publishedProjects, loading, source } = usePublicPortfolio();

  const stats = useMemo(() => portfolioStats(publishedProjects), [publishedProjects]);
  const categories = PORTFOLIO_CATEGORIES.filter((category) => stats[category.id] > 0);
  const requested = searchParams.get("category");
  const category = categories.some((item) => item.id === requested) ? requested : allOption;

  const industries = useMemo(
    () => [...new Set(publishedProjects.map((project) => project.industry).filter(Boolean))].sort(),
    [publishedProjects],
  );

  const filtered = useMemo(() => {
    const q = normalize(query);
    return publishedProjects.filter((project) => {
      const haystack = normalize(
        [
          project.title,
          project.summary,
          project.shortDescription,
          project.cardSummary,
          project.industry,
          project.websiteType,
          project.platform,
          ...(project.stack || []),
          ...(project.services || []),
        ].join(" "),
      );
      return (
        (!q || haystack.includes(q)) &&
        (industry === allOption || project.industry === industry) &&
        (category === allOption || projectCategory(project) === category)
      );
    });
  }, [category, industry, publishedProjects, query]);

  function chooseCategory(value) {
    const next = new URLSearchParams(searchParams);
    if (value === allOption) next.delete("category");
    else next.set("category", value);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  function reset() {
    setQuery("");
    setIndustry(allOption);
    chooseCategory(allOption);
  }

  const groups = categories
    .map((item) => ({ ...item, projects: filtered.filter((project) => projectCategory(project) === item.id) }))
    .filter((group) => group.projects.length > 0);

  return (
    <div className="cs-page cs-index">
      <Meta {...seoPages.projects} />

      <Container>
        <PageHero
          eyebrow="Portfolio"
          eyebrowIcon={LuSparkles}
          title="Web design work and demos for small businesses."
          description="Every project is labelled for what it is: MSPixelPulse client work, the founder's own freelance or in-house work, or a demo or concept for a fictional business. Each case study is written from the live site and the project source, or from archived public records where neither is available."
          actions={
            <Link className="hx-text-link" to="/blog/honest-case-studies-demo-labels-website-agency">
              What our project labels mean <LuArrowRight aria-hidden="true" />
            </Link>
          }
        />

        <dl className="cs-stats" aria-label="Portfolio at a glance">
          <div>
            <dt>Published case studies</dt>
            <dd>{stats.total}</dd>
          </div>
          {categories.map((item) => (
            <div key={item.id}>
              <dt>{item.plural}</dt>
              <dd>{stats[item.id]}</dd>
            </div>
          ))}
        </dl>

        <section className="cs-filters" aria-labelledby="project-filter-heading">
          <h2 id="project-filter-heading" className="sr-only">
            Filter projects
          </h2>
          <div className="cs-filter-chips" role="group" aria-label="Project category">
            {[{ id: allOption, plural: "All projects" }, ...categories].map((item) => (
              <button
                key={item.id}
                type="button"
                className="cs-filter-chip"
                aria-pressed={category === item.id}
                onClick={() => chooseCategory(item.id)}
              >
                {item.plural}
                <span className="cs-filter-count">{item.id === allOption ? stats.total : stats[item.id]}</span>
              </button>
            ))}
          </div>
          <div className="cs-filter-row">
            <SearchField
              className="cs-filter-search"
              label="Search website projects"
              placeholder="Search projects"
              value={query}
              onValueChange={setQuery}
            />
            <label className="cs-filter-select">
              <span className="sr-only">Industry</span>
              <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
                <option value={allOption}>All industries</option>
                {industries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <output className="cs-filter-summary" aria-live="polite" aria-atomic="true">
              Showing <strong>{filtered.length}</strong> of {stats.total}
            </output>
          </div>
        </section>

        {loading && (
          <p className="cs-status" role="status">
            Refreshing published projects…
          </p>
        )}
        {!loading && source === "fallback" && (
          <p className="cs-status" role="status">
            Showing the last published portfolio snapshot while the project service reconnects.
          </p>
        )}

        {groups.map((group) => (
          <section key={group.id} className="cs-group" aria-labelledby={`group-${group.id}`}>
            <div className="cs-group-head">
              <div>
                <h2 id={`group-${group.id}`}>{group.plural}</h2>
                <p>{group.description}</p>
              </div>
              <span className="cs-group-count">
                {group.projects.length} project{group.projects.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="cs-grid">
              {group.projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ))}

        {!filtered.length && (
          <div className="cs-empty">
            <h2>No projects match those filters.</h2>
            <p>Try a broader category, industry or search term.</p>
            <button type="button" onClick={reset} className="btn btn-primary mt-5">
              Reset filters
            </button>
          </div>
        )}

        <section className="cs-final-wrap" aria-labelledby="projects-final-title">
          <div className="hx-final">
            <p className="hx-eyebrow hx-eyebrow--light">Free website demo</p>
            <h2 id="projects-final-title">See your own business in a demo like these.</h2>
            <p>Share a few details and MSPixelPulse will prepare a free website demo for your business. No card, no obligation.</p>
            <div className="hx-final-actions">
              <ButtonLink
                size="lg"
                to="/free-website-demo?ref=projects"
                data-analytics-cta="request_free_demo"
                data-analytics-placement="projects_final"
              >
                <LuSparkles aria-hidden="true" />
                Get Your Free Website Demo
              </ButtonLink>
              <ButtonLink size="lg" variant="glass" to="/contact" data-analytics-cta="start_project" data-analytics-placement="projects_final">
                Talk to Us
              </ButtonLink>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

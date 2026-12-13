import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuBookOpen,
  LuChevronDown,
  LuCompass,
  LuLayers3,
  LuSearch,
  LuSparkles,
  LuTrendingUp,
} from "react-icons/lu";
import Meta from "@/components/Meta.jsx";
import BlogCard from "@/components/blog/BlogCard.jsx";
import BlogTopicGroups from "@/components/blog/BlogTopicGroups.jsx";
import Container from "@/components/layout/Container.jsx";
import { publishedBlogPosts } from "@/data/blogPosts.js";
import { blogPillarOrder, resolveTopicGroups } from "@/data/blogTopicGroups.js";
import { seoPages } from "@/data/seoPages.js";
import { PageEyebrow } from "@/components/public/PublicPageHeader.jsx";
import { useScrollReveal } from "@/hooks/useScrollReveal.js";
import { BLOG_HERO_COVER_SIZES, coverSrcSet } from "@/lib/coverImage.js";

const INITIAL_LIBRARY_COUNT = 9;
const LOAD_INCREMENT = 9;

const normalizedSearch = (value) => value.trim().toLowerCase();

const pillarRank = (pillar) => {
  const index = blogPillarOrder.indexOf(pillar);
  return index === -1 ? blogPillarOrder.length : index;
};

// No animation library on this page: the hero is shown as soon as it renders
// (its intro paragraph and cover image are the page's LCP candidates, and an
// opacity entrance kept them from counting as painted), and sections further
// down use the site's own CSS scroll reveal (useScrollReveal, which already
// skips visitors who prefer reduced motion).
export default function Blog() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  const [activePillar, setActivePillar] = useState("All");
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [visibleCount, setVisibleCount] = useState(INITIAL_LIBRARY_COUNT);

  const pillars = useMemo(
    () => [
      "All",
      ...new Set(
        publishedBlogPosts
          .map((post) => post.pillar)
          .filter(Boolean)
          .sort((a, b) => pillarRank(a) - pillarRank(b) || a.localeCompare(b)),
      ),
    ],
    [],
  );

  const popularPosts = useMemo(
    () =>
      publishedBlogPosts
        .filter((post) => post.popularRank)
        .sort((a, b) => a.popularRank - b.popularRank),
    [],
  );

  const topicGroups = useMemo(() => resolveTopicGroups(publishedBlogPosts), []);
  const heroPost = topicGroups[0]?.featuredPost || popularPosts[0];

  const query = normalizedSearch(deferredSearch);
  const isBrowsingAll = activePillar === "All" && !query;

  const filteredPosts = useMemo(() => {
    const source = isBrowsingAll
      ? publishedBlogPosts.filter((post) => !post.popularRank)
      : publishedBlogPosts;

    return source
      .filter((post) => activePillar === "All" || post.pillar === activePillar)
      .filter((post) => {
        if (!query) return true;
        const haystack = [
          post.title,
          post.excerpt,
          post.pillar,
          post.category,
          ...(post.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        return query.split(/\s+/).every((token) => haystack.includes(token));
      })
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  }, [activePillar, isBrowsingAll, query]);

  useEffect(() => {
    setVisibleCount(INITIAL_LIBRARY_COUNT);
  }, [activePillar, query]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const remainingCount = Math.max(filteredPosts.length - visiblePosts.length, 0);

  return (
    <div ref={pageRef} className="blog-page">
      <Meta {...seoPages.blog} />

      <section className="blog-hero">
        <Container>
          <nav className="blog-section-nav" aria-label="Explore the blog">
            <span className="blog-section-nav-label">
              <LuCompass aria-hidden="true" />
              Explore
            </span>
            <div className="blog-section-nav-links">
              {topicGroups.map((group) => (
                <a key={group.id} href={`#topic-${group.id}`}>
                  {group.label}
                </a>
              ))}
              <a className="blog-section-nav-library" href="#article-library">All guides</a>
              <Link
                to="/free-website-demo?ref=blog"
                aria-label="Free demo: request a personalized website preview"
                data-analytics-cta="request_free_demo"
                data-analytics-placement="blog_navigation"
              >
                Free demo
                <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <div className="blog-hero-grid">
            <div className="blog-hero-copy">
              <PageEyebrow icon={LuBookOpen} className="blog-eyebrow">
                MSPixelPulse insights
              </PageEyebrow>
              <h1 className="public-page-title">Practical guides for growing your business online.</h1>
              <p className="public-page-description blog-hero-intro">
                Clear, Canada-focused guidance for business owners and school
                administrators: website costs, Moodle and school platforms,
                client portals, maintenance, accessibility, and local search.
              </p>
              <div className="blog-hero-actions">
                <a className="btn btn-primary" href="#article-library">
                  Browse all guides
                  <LuArrowRight aria-hidden="true" />
                </a>
                <Link
                  className="blog-secondary-action"
                  to={`/blog/${popularPosts[0].slug}`}
                >
                  <LuBookOpen aria-hidden="true" />
                  Start with our top guide
                </Link>
              </div>
              <ul className="blog-hero-meta" aria-label="Editorial library overview">
                <li>{publishedBlogPosts.length} practical guides</li>
                <li>{pillars.length - 1} clear categories</li>
                <li>Made for Canadian businesses</li>
              </ul>
            </div>

            <div className="blog-hero-visual">
              <img
                src={heroPost.cover}
                srcSet={coverSrcSet(heroPost.cover)}
                sizes={coverSrcSet(heroPost.cover) ? BLOG_HERO_COVER_SIZES : undefined}
                alt={heroPost.coverAlt}
                width="1200"
                height="675"
                fetchPriority="high"
              />
              <div className="blog-hero-story">
                <span>
                  <LuSparkles aria-hidden="true" />
                  Featured guide · {heroPost.readingTime}
                </span>
                <strong>{heroPost.title}</strong>
                <Link to={`/blog/${heroPost.slug}`}>
                  Read the guide
                  <LuArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {topicGroups.length > 0 ? (
        <section
          id="topic-groups"
          className="blog-topic-section"
          aria-labelledby="topic-groups-heading"
        >
          <Container>
            <div className="blog-section-heading">
              <div>
                <p>
                  <LuCompass aria-hidden="true" />
                  Start with your situation
                </p>
                <h2 id="topic-groups-heading">Guides for the decision in front of you</h2>
              </div>
              <span>New long-form guides lead each group, with sources and published prices.</span>
            </div>
            <BlogTopicGroups groups={topicGroups} />
          </Container>
        </section>
      ) : null}

      <section
        id="popular-guides"
        data-reveal
        className="blog-popular-section"
        aria-labelledby="popular-guides-heading"
      >
        <Container>
          <div className="blog-section-heading">
            <div>
              <p>
                <LuTrendingUp aria-hidden="true" />
                Popular now
              </p>
              <h2 id="popular-guides-heading">Ten useful places to begin</h2>
            </div>
            <span>Ranked editorially—not inflated view counts.</span>
          </div>

          <div className="blog-popular-grid">
            {popularPosts.map((post, index) => (
              <div key={post.slug} className={index === 0 ? "blog-popular-lead" : ""}>
                <BlogCard post={post} rank={post.popularRank} featured={index === 0} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="article-library" className="blog-library-section" aria-labelledby="article-library-heading">
        <Container>
          <div className="blog-library-header">
            <div>
              <p className="blog-library-kicker">
                <LuLayers3 aria-hidden="true" />
                Article library
              </p>
              <h2 id="article-library-heading">
                {isBrowsingAll ? "Find the right guide" : "Filtered guides"}
              </h2>
            </div>
            <p>
              Search {publishedBlogPosts.length} practical guides by service, goal,
              location, or topic.
            </p>
          </div>

          <div id="blog-categories" className="blog-discovery-panel">
            <div className="blog-search-field">
              <label htmlFor="blog-search">Search the blog</label>
              <div>
                <LuSearch aria-hidden="true" />
                <input
                  id="blog-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Try “school website” or “website cost”"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="blog-category-control">
              <span id="blog-category-label">Browse by category</span>
              <div className="blog-category-select-wrap">
                <select
                  aria-labelledby="blog-category-label"
                  value={activePillar}
                  onChange={(event) => setActivePillar(event.target.value)}
                >
                  {pillars.map((pillar) => {
                    const count =
                      pillar === "All"
                        ? publishedBlogPosts.length
                        : publishedBlogPosts.filter((post) => post.pillar === pillar).length;

                    return (
                      <option key={pillar} value={pillar}>
                        {pillar === "All" ? "All topics" : pillar} ({count})
                      </option>
                    );
                  })}
                </select>
                <LuChevronDown aria-hidden="true" />
              </div>
              <div className="blog-category-switch" aria-labelledby="blog-category-label">
                {pillars.map((pillar) => {
                  const count =
                    pillar === "All"
                      ? publishedBlogPosts.length
                      : publishedBlogPosts.filter((post) => post.pillar === pillar).length;
                  const selected = activePillar === pillar;

                  return (
                    <button
                      key={pillar}
                      type="button"
                      aria-pressed={selected}
                      className={selected ? "is-active" : ""}
                      onClick={() => setActivePillar(pillar)}
                    >
                      {pillar}
                      <span>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="blog-results-summary" aria-live="polite">
            Showing {visiblePosts.length} of {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "guide" : "guides"}
            {activePillar !== "All" ? ` in ${activePillar}` : ""}
            {query ? ` matching “${search.trim()}”` : ""}.
          </p>

          {visiblePosts.length > 0 ? (
            <div className="blog-library-grid">
              {visiblePosts.map((post) => (
                <div key={post.slug}>
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          ) : (
            <div className="blog-empty-state">
              <LuSearch aria-hidden="true" />
              <h3>No exact guide found</h3>
              <p>Try a broader phrase or return to all categories.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSearch("");
                  setActivePillar("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          {remainingCount > 0 ? (
            <div className="blog-load-more">
              <button
                type="button"
                className="blog-load-more-button"
                onClick={() => setVisibleCount((count) => count + LOAD_INCREMENT)}
              >
                View more guides
                <LuChevronDown aria-hidden="true" />
              </button>
              <span className="blog-remaining-count">{remainingCount} guides remaining</span>
            </div>
          ) : null}

          <section className="blog-next-steps" aria-labelledby="blog-next-steps-title">
            <div>
              <p className="blog-library-kicker"><LuSparkles aria-hidden="true" /> Keep exploring</p>
              <h2 id="blog-next-steps-title">Find a guide for your next decision.</h2>
              <p>Browse a topic below, or see how a guide connects to real website work.</p>
              <nav className="blog-next-steps-links" aria-label="Related website resources">
                <Link to="/services">Browse services <LuArrowRight aria-hidden="true" /></Link>
                <Link to="/projects">View projects <LuArrowRight aria-hidden="true" /></Link>
              </nav>
            </div>
            <nav className="blog-topic-paths" aria-label="Browse guide topics">
              {pillars.filter((pillar) => pillar !== "All").map((pillar) => (
                <a key={pillar} href="#article-library" onClick={() => setActivePillar(pillar)}>
                  <span>{pillar}</span>
                  <small>{publishedBlogPosts.filter((post) => post.pillar === pillar).length} guides</small>
                </a>
              ))}
            </nav>
          </section>
          <p className="blog-editorial-note">Guides are organized around distinct customer questions, with sources and AI-assistance disclosures where applicable.</p>
        </Container>
      </section>
    </div>
  );
}

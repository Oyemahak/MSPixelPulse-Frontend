import { Link } from "react-router-dom";
import { LuArrowRight, LuBookOpen, LuCompass, LuSparkles } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import { PageEyebrow } from "@/components/public/PublicPageHeader.jsx";
import { BLOG_HERO_COVER_SIZES, coverSrcSet } from "@/lib/coverImage.js";

// The top of /blog. The build also renders this component into the page's
// prerendered HTML (scripts/seo-hardening.mjs), so the hero paints before
// the JavaScript runs and React then replaces it with identical markup.
export default function BlogHero({ topicGroups, popularPosts, heroPost, postCount, categoryCount }) {
  return (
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
              <li>{postCount} practical guides</li>
              <li>{categoryCount} clear categories</li>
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
    </section>  );
}

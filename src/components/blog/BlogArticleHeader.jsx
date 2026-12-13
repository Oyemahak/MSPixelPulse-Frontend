import { Link } from "react-router-dom";
import { LuCalendarDays, LuCircleCheck, LuClock3, LuUserRound } from "react-icons/lu";
import { ARTICLE_COVER_SIZES, coverSrcSet } from "@/lib/coverImage.js";

// The top of an article: breadcrumb, title, byline and cover (the page's LCP
// image). The build also renders these into the article's prerendered HTML
// (scripts/seo-hardening.mjs), so they paint before the JavaScript runs and
// React then replaces them with identical markup.

function formatDate(value) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function BlogArticleBreadcrumb({ post }) {
  return (
    <nav aria-label="Breadcrumb" className="blog-back-link">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <Link to="/blog">Blog</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{post.title}</span>
    </nav>
  );
}

export function BlogArticleHeader({ post }) {
  const hasNamedAuthor = post.author && post.author !== "MSPixelPulse";
  return (
    <div className="blog-article-header">
      <div className="blog-article-labels">
        <span>{post.pillar}</span>
        <span>{post.category}</span>
      </div>
      <h1>{post.title}</h1>
      <p className="blog-article-deck">{post.excerpt}</p>
      <div className="blog-article-byline">
        {hasNamedAuthor ? (
          <span>
            <LuUserRound aria-hidden="true" />
            By <Link to="/about">{post.author}</Link>
            {post.authorRole ? `, ${post.authorRole}` : ""}
          </span>
        ) : null}
        <span>
          <LuCalendarDays aria-hidden="true" />
          Published {formatDate(post.publishedAt)}
        </span>
        {post.updatedAt && post.updatedAt !== post.publishedAt ? (
          <span>
            <LuCalendarDays aria-hidden="true" />
            Updated {formatDate(post.updatedAt)}
          </span>
        ) : null}
        <span>
          <LuClock3 aria-hidden="true" />
          {post.readingTime}
        </span>
        {hasNamedAuthor ? null : (
          <span>
            <LuCircleCheck aria-hidden="true" />
            MSPixelPulse editorial
          </span>
        )}
      </div>

      <figure className="blog-article-cover">
        {/* srcset/sizes must stay in step with the preload that
            generate-seo.mjs writes into this page's static HTML. */}
        <img
          src={post.cover}
          srcSet={coverSrcSet(post.cover)}
          sizes={coverSrcSet(post.cover) ? ARTICLE_COVER_SIZES : undefined}
          alt={post.coverAlt}
          width="1200"
          height="675"
          fetchPriority="high"
        />
        {post.coverCredit ? (
          <figcaption>
            Photo by{" "}
            <a
              href={post.coverCredit.photographerUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {post.coverCredit.photographer}
            </a>{" "}
            on{" "}
            <a
              href={post.coverCredit.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
            </a>
          </figcaption>
        ) : (
          <figcaption>{post.coverCaption || "MSPixelPulse cover photography"}</figcaption>
        )}
      </figure>
    </div>
  );
}

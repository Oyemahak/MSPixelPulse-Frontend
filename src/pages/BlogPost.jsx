import { Link, useParams } from "react-router-dom";
import {
  LuArrowRight,
  LuBriefcaseBusiness,
  LuCalendarDays,
  LuCircleCheck,
  LuClock3,
  LuExternalLink,
  LuInfo,
  LuLightbulb,
  LuLink,
  LuList,
  LuSparkles,
  LuUserRound,
} from "react-icons/lu";
import Meta from "@/components/Meta.jsx";
import ArticleBlocks from "@/components/blog/ArticleBlocks.jsx";
import RichText from "@/components/blog/RichText.jsx";
import {
  relatedPostsFor,
  relatedProjectFor,
  relatedServiceFor,
} from "@/components/blog/relatedContent.js";
import Container from "@/components/layout/Container.jsx";
import { ButtonLink } from "@/components/ui/Button.jsx";
import { blogDemoPath } from "@/data/blogBlocks.js";
import { serviceCtaLabels } from "@/data/serviceCtaLabels.js";
import { publishedBlogPosts } from "@/data/blogPosts.js";
import { blogPostSeo } from "@/data/seoPages.js";
import { ARTICLE_COVER_SIZES, coverSrcSet } from "@/lib/coverImage.js";

function sectionId(heading) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = publishedBlogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="section">
        <Meta
          title="Article not found — MSPixelPulse"
          description="The requested MSPixelPulse website guide could not be found."
          robots="noindex, nofollow"
        />
        <Container>
          <div className="blog-article-not-found">
            <h1>Article not found</h1>
            <p>The guide may have moved or may still be in editorial review.</p>
            <Link to="/blog" className="btn btn-primary">
              Back to the blog
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const postMeta = blogPostSeo(post);
  const relatedPosts = relatedPostsFor(post, publishedBlogPosts, 3);
  const relatedService = relatedServiceFor(post);
  const relatedProject = relatedProjectFor(post, relatedService.path);
  const hasNamedAuthor = post.author && post.author !== "MSPixelPulse";
  const finalCtaPath = post.finalCta?.to || blogDemoPath(post.slug);

  return (
    <section className="blog-article-page">
      <Meta {...postMeta} />
      <Container>
        <nav aria-label="Breadcrumb" className="blog-back-link">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>

        <article className="blog-article">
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

          <div className="blog-article-layout">
            <aside className="blog-article-sidebar">
              <nav aria-labelledby="article-contents-heading">
                <h2 id="article-contents-heading">
                  <LuList aria-hidden="true" />
                  In this guide
                </h2>
                <ol>
                  {post.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${sectionId(section.heading)}`}>{section.heading}</a>
                    </li>
                  ))}
                  {post.faq?.length > 0 ? (
                    <li>
                      <a href="#common-questions">Common questions</a>
                    </li>
                  ) : null}
                  {post.resources?.length > 0 ? (
                    <li>
                      <a href="#trusted-resources">Trusted resources</a>
                    </li>
                  ) : null}
                </ol>
              </nav>

              {relatedPosts.length > 0 ? (
                <div className="blog-related-sidebar">
                  <h2>Related reading</h2>
                  <div>
                    {relatedPosts.map((related) => (
                      <Link key={related.slug} to={`/blog/${related.slug}`}>
                        <img
                          src={related.coverPreview || related.cover}
                          alt=""
                          loading="lazy"
                          width="96"
                          height="72"
                        />
                        <span>
                          <small>{related.pillar}</small>
                          <strong>{related.title}</strong>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </aside>

            <div className="blog-article-main">
              {post.shortAnswer ? (
                <aside className="blog-short-answer" aria-labelledby="short-answer-heading">
                  <h2 id="short-answer-heading">
                    <LuLightbulb aria-hidden="true" />
                    The short answer
                  </h2>
                  <p>
                    <RichText text={post.shortAnswer.text} />
                  </p>
                  {post.shortAnswer.points?.length > 0 ? (
                    <ul>
                      {post.shortAnswer.points.map((point) => (
                        <li key={point}>
                          <RichText text={point} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </aside>
              ) : null}

              {post.aiAssisted ? (
                <aside className="blog-ai-disclosure" aria-label="Editorial disclosure">
                  <LuInfo aria-hidden="true" />
                  <div>
                    <strong>How this guide was prepared</strong>
                    <p>
                      This article used AI-assisted drafting and official reference
                      links. It provides general website guidance, not legal,
                      financial, security, or accessibility certification.
                      Time-sensitive requirements should be verified at the source.
                    </p>
                  </div>
                </aside>
              ) : null}

              <div className="blog-article-prose">
                {post.sections.map((section) => (
                  <section id={sectionId(section.heading)} key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.body ? <p>{section.body}</p> : null}
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.bullets?.length > 0 ? (
                      <ul className="article-bullet-list">
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.steps?.length > 0 ? (
                      <ol className="article-step-list">
                        {section.steps.map((step, index) => (
                          <li key={step.title}>
                            <span>{index + 1}</span>
                            <div>
                              <h3>{step.title}</h3>
                              <p>{step.body}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {section.blocks?.length > 0 ? <ArticleBlocks blocks={section.blocks} /> : null}
                    {section.links?.length > 0 ? (
                      <div className="article-internal-links">
                        {section.links.map((link) => (
                          <ButtonLink key={`${link.to}-${link.label}`} variant="card" size="compact" to={link.to}>
                            {link.label}
                            <LuArrowRight aria-hidden="true" />
                          </ButtonLink>
                        ))}
                      </div>
                    ) : null}
                  </section>
                ))}

                {post.faq?.length > 0 ? (
                  <section id="common-questions" className="article-faq">
                    <h2>Common questions</h2>
                    {post.faq.map((item) => (
                      <div key={item.question} className="article-faq-item">
                        <h3>{item.question}</h3>
                        <p>
                          <RichText text={item.answer} />
                        </p>
                      </div>
                    ))}
                  </section>
                ) : null}

                {!post.finalCta ? (
                  <section id="practical-next-step">
                    <h2>A practical next step</h2>
                    <p>
                      Review the most important customer journey on a phone. Note
                      where the service, proof, location, or contact path becomes
                      unclear, then improve the highest-impact gap before adding
                      another tool or campaign.
                    </p>
                  </section>
                ) : null}
              </div>

              {post.resources?.length > 0 ? (
                <aside
                  id="trusted-resources"
                  className="blog-resource-card"
                  aria-labelledby="article-resources-heading"
                >
                  <div className="blog-resource-heading">
                    <span>
                      <LuLink aria-hidden="true" />
                    </span>
                    <div>
                      <h2 id="article-resources-heading">Trusted reference links</h2>
                      <p>
                        Primary and official sources used to support further
                        planning and current verification.
                      </p>
                    </div>
                  </div>
                  <div className="blog-resource-links">
                    {post.resources.map((resource) => (
                      <a
                        key={resource.url}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>
                          <strong>{resource.label}</strong>
                          <small>{resource.note}</small>
                        </span>
                        <LuExternalLink aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </aside>
              ) : null}

              <div className="blog-article-tags" aria-label="Article topics">
                {post.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <aside className="blog-related-service" aria-labelledby="related-service-heading">
                <span className="blog-related-service-icon">
                  <LuBriefcaseBusiness aria-hidden="true" />
                </span>
                <div>
                  <p className="blog-related-service-kicker">Related service</p>
                  <h2 id="related-service-heading">{relatedService.name}</h2>
                  <p>{relatedService.summary}</p>
                  <div className="article-internal-links">
                    <ButtonLink variant="card" size="compact" to={relatedService.path} aria-label={`View the related MSPixelPulse service: ${relatedService.name}`}>
                      View related service
                      <LuArrowRight aria-hidden="true" />
                    </ButtonLink>
                    {relatedProject ? (
                      <ButtonLink variant="card" size="compact" to={`/projects/${relatedProject.slug}`} aria-label={`Case study: ${relatedProject.title}`}>
                        Case Study
                        <LuArrowRight aria-hidden="true" />
                      </ButtonLink>
                    ) : null}
                    <ButtonLink variant="card" size="compact" to="/pricing">
                      Published pricing
                      <LuArrowRight aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </aside>

              <section className="blog-article-cta">
                <div>
                  <span>
                    <LuSparkles aria-hidden="true" />
                    {post.finalCta?.kicker || "Your next website step"}
                  </span>
                  <h2>{post.finalCta?.heading || "Want a clearer website direction?"}</h2>
                  <p>
                    {post.finalCta?.body ||
                      "Share your business, current website, and main goal. MSPixelPulse can prepare a personalized demo direction before you choose a paid website plan."}
                  </p>
                </div>
                <Link
                  to={finalCtaPath}
                  className="btn btn-primary"
                  data-analytics-cta={post.finalCta?.analytics || "request_free_demo"}
                  data-analytics-placement="blog_article_final_cta"
                >
                  {post.finalCta?.label || serviceCtaLabels.demo}
                  <LuArrowRight aria-hidden="true" />
                </Link>
              </section>

              {relatedPosts.length > 0 ? (
                <section className="blog-related-guides" aria-labelledby="related-guides-heading">
                  <h2 id="related-guides-heading">Keep reading</h2>
                  <div className="blog-related-guides-grid">
                    {relatedPosts.map((related) => (
                      <Link key={related.slug} to={`/blog/${related.slug}`}>
                        <img
                          src={related.coverPreview || related.cover}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width="640"
                          height="360"
                        />
                        <span>
                          <small>
                            {related.pillar} · {related.readingTime}
                          </small>
                          <strong>{related.title}</strong>
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}

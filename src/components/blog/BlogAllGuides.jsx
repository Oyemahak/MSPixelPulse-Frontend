import { Link } from "react-router-dom";
import { LuChevronDown, LuListTree } from "react-icons/lu";
import { allGuidesByTopic } from "@/lib/blogIndex.js";

// A compact, always-rendered list of every guide, one collapsible list per
// topic. The article library above it shows a few cards at a time, so this is
// the plain link to each guide from /blog. The prerendered /blog page renders
// this same component (scripts/seo-hardening.mjs), so both carry the same links.
export default function BlogAllGuides({ posts }) {
  const groups = allGuidesByTopic(posts);
  if (!groups.length) return null;

  return (
    <section className="blog-all-guides" aria-labelledby="blog-all-guides-heading" data-blog-all-guides="">
      <p className="blog-library-kicker">
        <LuListTree aria-hidden="true" />
        Full index
      </p>
      <h2 id="blog-all-guides-heading">All guides by topic</h2>
      <p className="blog-all-guides-intro">
        Every guide on the blog, listed by title. Open a topic to see its guides.
      </p>
      <div className="blog-all-guides-grid">
        {groups.map((group) => (
          <details key={group.pillar} className="blog-all-guides-group">
            <summary>
              <span>{group.pillar}</span>
              <small>
                {group.posts.length} {group.posts.length === 1 ? "guide" : "guides"}
              </small>
              <LuChevronDown aria-hidden="true" />
            </summary>
            <ul>
              {group.posts.map((post) => (
                <li key={post.slug}>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

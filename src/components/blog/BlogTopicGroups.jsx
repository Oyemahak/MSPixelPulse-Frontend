import { Link } from "react-router-dom";
import { LuArrowRight, LuBriefcaseBusiness, LuGraduationCap, LuWorkflow } from "react-icons/lu";
import { CARD_COVER_SIZES, coverSrcSet } from "@/lib/coverImage.js";

const groupIcons = {
  schools: LuGraduationCap,
  "small-business": LuBriefcaseBusiness,
  "custom-systems": LuWorkflow,
};

export default function BlogTopicGroups({ groups }) {
  return (
    <div className="blog-topic-groups" data-analytics-placement="blog_topic_group">
      {groups.map((group, index) => {
        const Icon = groupIcons[group.id] || LuBriefcaseBusiness;
        const lead = group.featuredPost;

        return (
          <section
            key={group.id}
            id={`topic-${group.id}`}
            className="blog-topic-group"
            aria-labelledby={`topic-${group.id}-heading`}
          >
            <header>
              <span className="blog-topic-group-icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <p>{group.label}</p>
                <h3 id={`topic-${group.id}-heading`}>{group.heading}</h3>
              </div>
            </header>
            <p className="blog-topic-group-description">{group.description}</p>

            <Link className="blog-topic-lead" to={`/blog/${lead.slug}`}>
              <img
                src={lead.coverPreview || lead.cover}
                srcSet={coverSrcSet(lead.coverPreview || lead.cover)}
                sizes={coverSrcSet(lead.coverPreview || lead.cover) ? CARD_COVER_SIZES : undefined}
                alt=""
                width="640"
                height="360"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <span>
                <small>New guide · {lead.readingTime}</small>
                <strong>{lead.title}</strong>
              </span>
            </Link>

            <ul className="blog-topic-list">
              {group.posts.map((post) => (
                <li key={post.slug}>
                  <Link to={`/blog/${post.slug}`}>
                    <span>{post.title}</span>
                    <LuArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="blog-topic-services">
              <span>Related services</span>
              {group.services.map((service) => (
                <Link key={service.to} to={service.to}>
                  {service.label}
                </Link>
              ))}
            </p>
          </section>
        );
      })}
    </div>
  );
}

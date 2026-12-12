import { Link } from "react-router-dom";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";

/**
 * FAQ accordion on native <details>, so it is keyboard and screen-reader
 * operable without script and every answer stays in the DOM for crawlers.
 */
export function FaqAccordion({ items = [] }) {
  return (
    <div className="svc-faq">
      {items.map((item, index) => (
        <details key={item.question} className="svc-card svc-faq-item" open={index === 0}>
          <summary>
            <span>{item.question}</span>
            <LuChevronDown aria-hidden="true" />
          </summary>
          <p className="svc-faq-answer">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function ResearchLinks({ title = "Continue your research", groups = [] }) {
  const visible = groups.filter((group) => group.links?.length);
  if (!visible.length) return null;
  return (
    <aside className="svc-card svc-research" aria-label={title}>
      <h2>{title}</h2>
      {visible.map((group) => (
        <div key={group.heading}>
          <h3>{group.heading}</h3>
          <ul>
            {group.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>
                  <span>{link.label}</span>
                  <LuArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}

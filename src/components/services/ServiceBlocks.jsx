import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendarClock,
  LuCheck,
  LuClipboardList,
  LuExternalLink,
} from "react-icons/lu";

export function SectionHead({ eyebrow, icon: Icon, title, titleId, lead, children, row = false }) {
  return (
    <div className={`svc-section-head${row ? " svc-section-head--row" : ""}`}>
      <div>
        {eyebrow ? (
          <p className="public-page-eyebrow">
            {Icon ? <Icon aria-hidden="true" /> : null}
            <span>{eyebrow}</span>
          </p>
        ) : null}
        <h2 id={titleId} className="svc-h2">{title}</h2>
        {lead ? <p className="svc-lead">{lead}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function Checklist({ items = [] }) {
  return (
    <ul className="svc-checklist">
      {items.map((item) => (
        <li key={item}>
          <LuCheck aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProblemList({ items = [] }) {
  return (
    <ul className="svc-problems">
      {items.map((item, index) => (
        <li key={item.title} className="svc-card svc-problem">
          <span className="svc-problem-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function DeliverablesGrid({ items = [] }) {
  return (
    <ul className="svc-deliverables">
      {items.map((item) => (
        <li key={item.title} className="svc-card svc-deliverable">
          <span className="svc-deliverable-icon" aria-hidden="true"><LuCheck /></span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function PillLink({ link }) {
  if (link.href) {
    return (
      <a className="svc-pill-link" href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
        <LuExternalLink aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link className="svc-pill-link" to={link.to}>
      {link.label}
      <LuArrowRight aria-hidden="true" />
    </Link>
  );
}

export function TopicPanels({ sections = [] }) {
  if (!sections.length) return null;
  return (
    <div className="svc-topics">
      {sections.map((section) => (
        <article key={section.heading} className="svc-card svc-topic">
          <h3>{section.heading}</h3>
          {section.body ? <p>{section.body}</p> : null}
          {section.bullets?.length ? <Checklist items={section.bullets} /> : null}
          {section.links?.length ? (
            <ul className="svc-topic-links">
              {section.links.map((link) => (
                <li key={link.to || link.href}><PillLink link={link} /></li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function ProcessStrip({ steps = [] }) {
  return (
    <ol className="svc-process" style={{ "--svc-steps": steps.length }}>
      {steps.map((step, index) => (
        <li key={step.title} className="svc-step">
          <span className="svc-step-number" aria-hidden="true">{index + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PreparationPanels({ clientProvides = [], timeline, technologies = [] }) {
  if (!clientProvides.length && !timeline) return null;
  return (
    <div className="svc-prep">
      {clientProvides.length ? (
        <article className="svc-card svc-prep-card">
          <h3><LuClipboardList aria-hidden="true" />What we need from you</h3>
          <Checklist items={clientProvides} />
        </article>
      ) : null}
      {timeline ? (
        <article className="svc-card svc-prep-card">
          <h3><LuCalendarClock aria-hidden="true" />Timeline</h3>
          <p>{timeline}</p>
          {technologies.length ? (
            <ul className="svc-chips" aria-label="Relevant technologies and practices">
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          ) : null}
        </article>
      ) : null}
    </div>
  );
}

// A bounded extra service (community management): what it covers, where,
// when, and what it never includes, side by side so the limits are as visible
// as the promises.
export function AddOnGroups({ addOn }) {
  if (!addOn?.groups?.length) return null;
  return (
    <>
      <ul className="svc-addon-grid">
        {addOn.groups.map((group) => (
          <li key={group.key} className={`svc-card svc-addon-card svc-addon-card--${group.key}`}>
            <h3>{group.heading}</h3>
            <Checklist items={group.items} />
          </li>
        ))}
      </ul>
      {addOn.note ? <p className="svc-addon-note">{addOn.note}</p> : null}
    </>
  );
}

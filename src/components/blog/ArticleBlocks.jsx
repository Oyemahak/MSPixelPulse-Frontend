import { LuArrowRight, LuCircleCheck, LuInfo, LuTriangleAlert } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/Button.jsx";
import RichText from "./RichText.jsx";

function ArticleTable({ block }) {
  return (
    <figure className="article-table">
      {block.caption ? <figcaption>{block.caption}</figcaption> : null}
      <div
        className="article-table-scroll"
        role="region"
        aria-label={block.caption || "Comparison table"}
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={block.columns[index]} scope="row">
                      <RichText text={cell} />
                    </th>
                  ) : (
                    <td key={block.columns[index]} data-label={block.columns[index]}>
                      <RichText text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note ? (
        <p className="article-table-note">
          <RichText text={block.note} />
        </p>
      ) : null}
    </figure>
  );
}

function ArticleFigure({ block }) {
  return (
    <figure className="article-figure">
      <a href={block.src} target="_blank" rel="noopener noreferrer" aria-label="Open the full-size diagram in a new tab">
        <img
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
        />
      </a>
      {block.caption ? (
        <figcaption>
          <RichText text={block.caption} />
        </figcaption>
      ) : null}
    </figure>
  );
}

function ArticleBars({ block }) {
  return (
    <figure className="article-bars">
      <figcaption>{block.caption}</figcaption>
      <ul>
        {block.items.map((item) => (
          <li key={item.label}>
            <span className="article-bars-label">{item.label}</span>
            <span className="article-bars-value">
              <strong>{item.value}%</strong> {item.detail}
            </span>
            <span className="article-bars-track" aria-hidden="true">
              <span style={{ width: `${item.value}%` }} />
            </span>
          </li>
        ))}
      </ul>
      {block.note ? (
        <p className="article-table-note">
          <RichText text={block.note} />
        </p>
      ) : null}
    </figure>
  );
}

export function ArticleBlock({ block }) {
  if (typeof block === "string") {
    return (
      <p>
        <RichText text={block} />
      </p>
    );
  }

  switch (block.type) {
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul className="article-bullet-list">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="article-number-list">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "checklist":
      return (
        <div className="article-checklist">
          {block.title ? <p className="article-checklist-title">{block.title}</p> : null}
          <ul>
            {block.items.map((item) => (
              <li key={item}>
                <LuCircleCheck aria-hidden="true" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "steps":
      return (
        <ol className="article-step-list">
          {block.items.map((step, index) => (
            <li key={step.title}>
              <span>{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>
                  <RichText text={step.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return <ArticleTable block={block} />;
    case "bars":
      return <ArticleBars block={block} />;
    case "figure":
      return <ArticleFigure block={block} />;
    case "callout": {
      const Icon = block.tone === "caution" ? LuTriangleAlert : LuInfo;
      return (
        <aside className={`article-callout article-callout-${block.tone || "info"}`}>
          <Icon aria-hidden="true" />
          <div>
            {block.title ? <strong>{block.title}</strong> : null}
            <p>
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case "links":
      return (
        <div className="article-internal-links">
          {block.items.map((link) => (
            <ButtonLink key={`${link.to}-${link.label}`} variant="card" size="compact" to={link.to}>
              {link.label}
              <LuArrowRight aria-hidden="true" />
            </ButtonLink>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default function ArticleBlocks({ blocks = [] }) {
  return blocks.map((block, index) => (
    <ArticleBlock key={typeof block === "string" ? block.slice(0, 48) : `${block.type}-${index}`} block={block} />
  ));
}

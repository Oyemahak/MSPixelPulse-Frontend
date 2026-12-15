import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuChevronDown, LuInfo, LuMinus } from "react-icons/lu";
import { cardContactHref, pricingCategories, pricingCtas } from "@/data/pricingCatalog.js";
import { marketingCurrency } from "@/data/marketingPricing.js";
import PricingCover from "./PricingCover.jsx";
import "@/styles/pricing-simple.css";

/**
 * The /pricing cards, grouped into categories. Pure markup with no state or
 * effects: the prerendered snapshot (scripts/seo-hardening.mjs) renders this
 * same component, so the crawlable HTML has every price, every category
 * heading and the full package details inside <details>.
 *
 * Every figure comes from src/data/pricingCatalog.js, which reads it from
 * plans.js and marketingPricing.js.
 *
 * Each card opens with a real photo or screenshot (PricingCover.jsx). The
 * snapshot passes covers={false}: its plain-text fallback has no card styles.
 */
function PriceLine({ price }) {
  if (price.custom) {
    return (
      <p className="pc-price pc-price--custom">
        <strong className="pc-price-amount">{price.display}</strong>
        <span className="pc-price-unit">{price.unit}</span>
      </p>
    );
  }
  const prefix = price.prefix || (price.from ? "From" : "");
  return (
    <p className="pc-price">
      {prefix ? <span className="pc-price-prefix">{prefix}</span> : null}
      <strong className="pc-price-amount">{price.display}</strong>
      <span className="pc-price-unit">{marketingCurrency} · {price.unit}</span>
    </p>
  );
}

function DetailList({ title, items, icon = LuCheck, muted = false }) {
  if (!items?.length) return null;
  const Icon = icon;
  return (
    <>
      <p className="pc-details-title">{title}</p>
      <ul className={`pc-details-list${muted ? " pc-details-list--muted" : ""}`}>
        {items.map((item) => (
          <li key={item}><Icon aria-hidden="true" /><span>{item}</span></li>
        ))}
      </ul>
    </>
  );
}

export function PricingCard({ card, placement = "pricing_card", cover = true, count = 1 }) {
  const titleId = `pc-${card.id}`;
  const { details } = card;
  return (
    <article className={`pc-card${card.highlight ? " is-highlighted" : ""}`} aria-labelledby={titleId}>
      {cover ? <PricingCover cover={card.cover} count={count} /> : null}
      {card.highlight ? <p className="pc-highlight">{card.highlight}</p> : null}
      <h3 id={titleId} className="pc-name">{card.name}</h3>
      <p className="pc-tagline">{card.tagline}</p>
      <PriceLine price={card.price} />
      <p className="pc-costs">
        {card.costs.map((item, index) => (
          <span key={item}>{index ? <span className="pc-costs-sep" aria-hidden="true"> · </span> : null}{item}</span>
        ))}
      </p>
      <ul className="pc-benefits">
        {card.benefits.map((item) => (
          <li key={item}><LuCheck aria-hidden="true" /><span>{item}</span></li>
        ))}
      </ul>
      <span className="pc-spacer" aria-hidden="true" />
      <Link
        className="btn btn-primary pc-cta"
        to={cardContactHref(card)}
        aria-label={`${card.cta}: ${card.name}`}
        data-analytics-cta={card.cta === pricingCtas.getStarted ? "get_started" : "talk_to_us"}
        data-analytics-placement={placement}
      >
        {card.cta} <LuArrowRight aria-hidden="true" />
      </Link>
      <details className="pc-details">
        <summary>
          <span>{pricingCtas.details}<span className="sr-only">: {card.name}</span></span>
          <LuChevronDown aria-hidden="true" />
        </summary>
        <div className="pc-details-body">
          {details.lead ? <p>{details.lead}</p> : null}
          {details.bestFor ? <p><strong>Best for:</strong> {details.bestFor}</p> : null}
          <DetailList title="What's included" items={details.features} />
          <DetailList title="Not included" items={details.notIncluded} icon={LuMinus} muted />
          <DetailList title="Fine print" items={details.finePrint} icon={LuInfo} muted />
          {details.more ? (
            <Link className="pc-learn-more" to={details.more.to}>
              {details.more.label} <LuArrowRight aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </details>
    </article>
  );
}

function CategoryExtras({ extras }) {
  if (!extras?.items?.length) return null;
  return (
    <details className="pc-notes pc-extras">
      <summary>
        <span>{extras.title}</span>
        <LuChevronDown aria-hidden="true" />
      </summary>
      <ul>
        {extras.items.map((item) => (
          <li key={item.key}>
            <span>{item.name}</span>
            <strong>{item.price} <small>{item.unit}</small></strong>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function PricingCategory({ category, covers = true }) {
  const titleId = `${category.id}-title`;
  return (
    <section id={category.id} className={`pc-category${category.cards.length === 1 ? " pc-category--one" : ""}`} aria-labelledby={titleId}>
      <div className="pc-category-head">
        <h2 id={titleId}>{category.title}</h2>
        <p>{category.intro}</p>
        {category.learnMore ? (
          <Link className="pc-learn-more" to={category.learnMore.to}>
            {category.learnMore.label} <LuArrowRight aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      <ul className={`pc-grid${category.cards.length === 1 ? " pc-grid--one" : ""}`}>
        {category.cards.map((card) => (
          <li key={card.id}><PricingCard card={card} cover={covers} count={category.cards.length} /></li>
        ))}
      </ul>
      <CategoryExtras extras={category.extras} />
      {category.notes ? (
        <details className="pc-notes">
          <summary>
            <span>{category.notes.title}</span>
            <LuChevronDown aria-hidden="true" />
          </summary>
          <ul>
            {category.notes.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </details>
      ) : null}
    </section>
  );
}

/** Category links shown above the cards. */
export function PricingCategoryNav({ categories = pricingCategories }) {
  return (
    <nav className="pc-nav" aria-label="Pricing categories">
      <ul>
        {categories.map((category) => (
          <li key={category.id}><a href={`#${category.id}`}>{category.title}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export default function PricingCategories({ categories = pricingCategories, covers = true }) {
  const marketing = categories.filter((category) => category.marketing);
  const firstMarketing = categories.indexOf(marketing[0]);
  const before = categories.slice(0, firstMarketing);
  const after = categories.slice(firstMarketing + marketing.length);
  return (
    <div className="pc-categories">
      {before.map((category) => <PricingCategory key={category.id} category={category} covers={covers} />)}
      {/* Older links point at /pricing#digital-marketing-pricing. */}
      <div id="digital-marketing-pricing" className="pc-marketing">
        {marketing.map((category) => <PricingCategory key={category.id} category={category} covers={covers} />)}
      </div>
      {after.map((category) => <PricingCategory key={category.id} category={category} covers={covers} />)}
    </div>
  );
}

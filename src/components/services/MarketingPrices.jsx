import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuCircleAlert, LuMessageSquareText } from "react-icons/lu";
import {
  googleAdsHonestyNotes,
  marketingPriceCards,
  marketingTerms,
  socialAddOns,
  formatCad,
} from "@/data/marketingPricing.js";
import "@/styles/growth-services.css";

/**
 * Published package prices for Google Ads and social media management.
 * Every figure comes from src/data/marketingPricing.js. Each card states that
 * ad spend is paid directly to the platform and is not part of our fee.
 */
export default function MarketingPrices({ service, titleId, title, lead, note, contactLabel = "Get Started", placement = "service_pricing" }) {
  const cards = marketingPriceCards(service.slug);
  if (!cards.length) return null;
  // The Contact page shows the package ("You're asking about: Google Ads Starter").
  const contactFor = (card) => `/contact?interest=${encodeURIComponent(card.key)}`;
  const isAds = service.slug === "google-ads-management";
  const isSocial = service.slug === "social-media-management";

  return (
    <div className="mkt-prices">
      <div className="mkt-prices-head">
        <p className="public-page-eyebrow"><span>Published prices</span></p>
        <h2 id={titleId} className="svc-h2">{title}</h2>
        {lead ? <p className="svc-lead">{lead}</p> : null}
      </div>

      <ul className={`mkt-price-grid${cards.length === 4 ? " mkt-price-grid--four" : ""}`}>
        {cards.map((card) => (
          <li key={card.key}>
            <article className="mkt-price-card" aria-labelledby={`price-${card.key}`}>
              <h3 id={`price-${card.key}`}>{card.name}</h3>
              <p className="mkt-price-amount">
                <strong>{card.price}</strong>
                <span>+ {card.setup}</span>
              </p>
              <p className="mkt-price-tax">CAD, plus applicable taxes</p>
              {card.budgetLine ? <p className="mkt-price-budget">{card.budgetLine}.</p> : null}
              {card.budgetNote ? <p className="mkt-price-budget">{card.budgetNote}</p> : null}
              <ul className="mkt-price-list">
                {card.includes.map((item) => (
                  <li key={item}><LuCheck aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <span className="pkg-spacer" aria-hidden="true" />
              <p className="mkt-price-adspend">
                <LuCircleAlert aria-hidden="true" />
                <span>{card.adSpendNote}</span>
              </p>
              <Link
                className="btn btn-glass mkt-price-cta"
                to={contactFor(card)}
                aria-label={`${contactLabel}: ${card.name}`}
                data-analytics-cta="request_consultation"
                data-analytics-placement={placement}
              >
                <LuMessageSquareText aria-hidden="true" /> {contactLabel}
              </Link>
            </article>
          </li>
        ))}
      </ul>

      <div className="mkt-price-notes">
        {isSocial ? (
          <div className="mkt-price-extras">
            <h3>Add-ons</h3>
            <ul>
              {socialAddOns.map((addOn) => (
                <li key={addOn.key}>
                  <span>{addOn.name}</span>
                  <strong>{formatCad(addOn.price)} {addOn.unit}</strong>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="mkt-price-terms">
          <h3>Terms</h3>
          <ul>
            <li>{marketingTerms.summary}</li>
            {isAds ? googleAdsHonestyNotes.map((item) => <li key={item}>{item}</li>) : null}
            {note ? <li>{note}</li> : null}
          </ul>
          <Link className="svc-text-link" to="/pricing#digital-marketing-pricing" data-analytics-cta="review_pricing" data-analytics-placement={placement}>
            Compare every package on the pricing page <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

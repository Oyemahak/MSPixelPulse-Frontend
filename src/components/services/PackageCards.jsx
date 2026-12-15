import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuInfo, LuMinus } from "react-icons/lu";
import {
  growthPackages,
  packageCardCtaLabel,
  packageContactHref,
} from "@/data/growthPackages.js";
import "@/styles/growth-services.css";

/**
 * The three website-and-marketing packages (Digital Launch, Business Growth,
 * Complete Digital Partnership). Compact cards show the audience, the main
 * inclusions, one limit line and the call to action; `detailed` cards (on the
 * bundles service page) add what each item covers, what is not included and
 * the limits. Prices come from src/data/marketingPricing.js through
 * pkg.pricing; every card says that ad spend is paid to the platform and is
 * not part of the price.
 */
function PackagePrice({ pricing, detailed }) {
  if (!pricing) return null;
  return (
    <div className="pkg-price">
      <p className="pkg-price-main">
        <strong>{pricing.price}</strong>
        <span>{pricing.setup}</span>
      </p>
      <p className="pkg-price-tax">CAD, plus applicable taxes</p>
      {detailed ? (
        <>
          <p className="pkg-price-detail">{pricing.breakdown}</p>
          <p className="pkg-price-detail">{pricing.savingNote}</p>
          {pricing.example ? <p className="pkg-price-detail">{pricing.example}</p> : null}
          {pricing.budgetLine ? <p className="pkg-price-detail">{pricing.budgetLine}.</p> : null}
        </>
      ) : null}
      <p className="pkg-price-adspend">{pricing.adSpendNote}</p>
    </div>
  );
}

export default function PackageCards({
  packages = growthPackages,
  detailed = false,
  headingLevel = 3,
  placement = "packages",
  className = "",
}) {
  const Heading = `h${headingLevel}`;
  return (
    <ul className={`pkg-grid${detailed ? " pkg-grid--detailed" : ""} ${className}`.trim()}>
      {packages.map((pkg) => {
        const titleId = `pkg-${placement}-${pkg.key}`;
        return (
          <li key={pkg.key}>
            <article className="pkg-card" aria-labelledby={titleId}>
              <p className="pkg-format">{pkg.format}</p>
              <Heading id={titleId} className="pkg-name">{pkg.name}</Heading>
              <p className="pkg-audience">{pkg.audience}</p>
              <PackagePrice pricing={pkg.pricing} detailed={detailed} />

              <p className="pkg-list-title">Included</p>
              {detailed ? (
                <ul className="pkg-list pkg-list--detailed">
                  {pkg.includes.map((item) => (
                    <li key={item.title}>
                      <LuCheck aria-hidden="true" />
                      <span><strong>{item.title}.</strong> {item.body}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="pkg-list">
                  {pkg.highlights.map((item) => (
                    <li key={item}><LuCheck aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
              )}

              {detailed ? (
                <>
                  <p className="pkg-list-title">Not included</p>
                  <ul className="pkg-list pkg-list--muted">
                    {pkg.notIncluded.map((item) => (
                      <li key={item}><LuMinus aria-hidden="true" /><span>{item}</span></li>
                    ))}
                  </ul>
                  <p className="pkg-list-title">Limits</p>
                  <ul className="pkg-list pkg-list--muted">
                    {pkg.limits.map((item) => (
                      <li key={item}><LuInfo aria-hidden="true" /><span>{item}</span></li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="pkg-limit"><LuInfo aria-hidden="true" /><span>{pkg.limitLine}</span></p>
              )}

              <span className="pkg-spacer" aria-hidden="true" />
              <Link
                className="btn btn-primary pkg-cta"
                to={packageContactHref(pkg)}
                aria-label={`${packageCardCtaLabel}: ${pkg.name}`}
                data-analytics-cta="discuss_business_goals"
                data-analytics-placement={placement}
              >
                {packageCardCtaLabel} <LuArrowRight aria-hidden="true" />
              </Link>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

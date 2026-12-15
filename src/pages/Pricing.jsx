import { useMemo } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuCircleCheck, LuMessageSquareText } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import Meta from "@/components/Meta.jsx";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button.jsx";
import PlanBuilder from "@/components/pricing/PlanBuilder.jsx";
import PricingCategories, { PricingCategoryNav } from "@/components/pricing/PricingCategories.jsx";
import QuickContact from "@/components/contact/QuickContact.jsx";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import { seoPages } from "@/data/seoPages.js";
import { mergePricingPlans, pricingFaqs, pricingPlans } from "@/data/plans.js";
import {
  buildPricingCategories,
  estimateSection,
  helpMeChoose,
  pricingCtas,
  pricingHero,
  pricingTerms,
  pricingTrademarkNote,
  pricingTrustStrip,
} from "@/data/pricingCatalog.js";
import { usePublicContent } from "@/hooks/usePublicContent.js";
import "@/styles/pricing-simple.css";

export default function Pricing() {
  // Saved editorial content (names, descriptions) can adjust the website
  // plans; prices always come from src/data/plans.js.
  const { items: persistedPlans } = usePublicContent("pricing", pricingPlans);
  const categories = useMemo(
    () => buildPricingCategories({ plans: mergePricingPlans(persistedPlans) }),
    [persistedPlans],
  );

  return (
    <section className="section pricing-page">
      <Meta {...seoPages.pricing} />
      <Container>
        <PageHero
          eyebrow={pricingHero.eyebrow}
          title={pricingHero.title}
          description={pricingHero.description}
          align="center"
        />

        <div className="pc-hero-actions">
          <ButtonAnchor href={`#${helpMeChoose.id}`} data-analytics-cta="help_me_choose" data-analytics-placement="pricing_hero">
            {pricingCtas.helpMeChoose} <LuArrowRight aria-hidden="true" />
          </ButtonAnchor>
          <ButtonLink to="/contact" variant="outline" data-analytics-cta="talk_to_us" data-analytics-placement="pricing_hero">
            <LuMessageSquareText aria-hidden="true" /> {pricingCtas.talkToUs}
          </ButtonLink>
        </div>

        <PricingCategoryNav categories={categories} />

        <ul className="pc-trust" aria-label="How we work">
          {pricingTrustStrip.map((item) => (
            <li key={item}><LuCircleCheck aria-hidden="true" /><span>{item}</span></li>
          ))}
        </ul>

        <PricingCategories categories={categories} />

        <section id={helpMeChoose.id} className="pc-help" aria-labelledby="help-me-choose-title">
          <div className="pc-help-copy">
            <h2 id="help-me-choose-title">{helpMeChoose.title}</h2>
            <p>{helpMeChoose.body}</p>
            <ul>
              {helpMeChoose.benefits.map((item) => (
                <li key={item}><LuCircleCheck aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <QuickContact
            idPrefix="pricing-help"
            variant="compact"
            interest={helpMeChoose.interest}
            interestLabel={helpMeChoose.interestLabel}
            source={helpMeChoose.source}
            leadSource={helpMeChoose.leadSource}
            leadType={helpMeChoose.leadType}
            inquiryType={helpMeChoose.inquiryType}
            sourceTitle="Pricing page"
            hint="One is enough. Use whichever you prefer."
            submitLabel={pricingCtas.helpMeChoose}
            reassurance="No payment. No commitment. Just a recommendation."
          />
        </section>

        <PlanBuilder
          collapsible
          eyebrow="Optional"
          title={estimateSection.title}
          description={estimateSection.description}
          toggleLabel={estimateSection.open}
        />

        <section className="pricing-factors" aria-labelledby="pricing-factors-title">
          <div className="pricing-section-heading">
            <div><p className="demo-eyebrow">Website cost factors</p><h2 id="pricing-factors-title">What affects website pricing?</h2></div>
            <p>A useful quote explains the work behind the number—not just the number itself.</p>
          </div>
          <div className="pricing-factors-grid">
            <article><h3>Size and content</h3><p>Page count, content readiness, migration, copy support, product entry, and multilingual content affect production time.</p></article>
            <article><h3>Design and platform</h3><p>A focused <Link to="/services/website-redesign">website redesign</Link>, a new <Link to="/services/wordpress-development">WordPress website</Link>, and a custom React workflow have different needs.</p></article>
            <article><h3>Features and connections</h3><p>Stores, bookings, payments, forms, roles, APIs, and a <Link to="/services/moodle-lms-development">Moodle LMS</Link> require specific technical scoping.</p></article>
            <article><h3>Launch and ongoing care</h3><p>Hosting, domains, paid tools, analytics, training, and <Link to="/services/website-maintenance">website maintenance</Link> are included only when written into the quote.</p></article>
          </div>
          <nav className="pricing-related-links" aria-label="Pricing resources">
            <Link to="/services">Explore all services</Link>
            <Link to="/projects">See website projects</Link>
            <Link to="/blog">Read website guides</Link>
            <Link to="/free-website-demo?ref=pricing" data-analytics-cta="request_free_demo" data-analytics-placement="pricing_resources">Request a free demo</Link>
          </nav>
          <nav className="pricing-related-links pricing-planning-guides" aria-labelledby="pricing-planning-guides-title">
            <span id="pricing-planning-guides-title">Planning guides:</span>
            <Link to="/blog/small-business-pricing-page-trust">How we decided what to publish on this page</Link>
            <Link to="/blog/small-business-website-2026-planning-guide">Website planning checklist</Link>
            <Link to="/blog/small-business-website-cost-canada">What a small-business website costs in Canada</Link>
          </nav>
        </section>

        <section className="pricing-faq" aria-labelledby="pricing-faq-title">
          <div className="pricing-section-heading"><div><p className="demo-eyebrow">Pricing FAQ</p><h2 id="pricing-faq-title">Questions before you choose</h2></div></div>
          <div className="pricing-faq-list">
            {pricingFaqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}
          </div>
        </section>

        <aside className="pricing-terms" aria-labelledby="pricing-terms-title">
          <div><p className="demo-eyebrow">Short pricing terms</p><h2 id="pricing-terms-title">{pricingTerms.title}</h2></div>
          <div>
            <p>{pricingTerms.body}</p>
            <p className="pricing-terms-list-title">{pricingTerms.writtenPlanTitle}:</p>
            <ul className="pricing-terms-list">
              {pricingTerms.writtenPlan.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </aside>

        <TrustPoints placement="pricing" />

        <section className="pricing-final-cta" aria-labelledby="pricing-final-title">
          <div><p className="demo-eyebrow">Ready for a clear next step?</p><h2 id="pricing-final-title">Bring your plan—or just bring your idea.</h2><p>We can confirm the right scope without forcing your project into the wrong package.</p></div>
          <div>
            <ButtonLink to="/contact" data-analytics-cta="talk_to_us" data-analytics-placement="pricing_final_cta">{pricingCtas.talkToUs}</ButtonLink>
            <ButtonAnchor href={`#${helpMeChoose.id}`} variant="outline" data-analytics-cta="help_me_choose" data-analytics-placement="pricing_final_cta">{pricingCtas.helpMeChoose}</ButtonAnchor>
          </div>
        </section>

        <p className="pricing-trademark-note">{pricingTrademarkNote}</p>
      </Container>
    </section>
  );
}

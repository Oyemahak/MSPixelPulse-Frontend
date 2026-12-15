// Curated internal links for the short July–August 2026 guides, from the
// December 2026 blog audit. Before it, these guides linked only to the
// generic /services, /projects and /pricing pages and picked "related reading"
// by pillar alone. Each entry names three closely related guides and, where
// the automatic tag-based mapping chose a poor match, the service page to show.
// Every slug is checked by src/lib/blogArticleLinks.test.js.
export const curatedGuideLinks = {
  // Planning and platforms
  "wordpress-vs-react-business-website": { related: ["wordpress-plugin-audit-small-business", "small-business-website-cost-canada", "replace-spreadsheets-with-web-application"] },
  "small-business-website-features": { related: ["small-business-homepage-first-screen-checklist", "small-business-website-cost-canada", "why-business-website-not-generating-leads"], service: "small-business-websites" },
  "website-redesign-seo-migration-plan": { related: ["website-redesign-checklist-small-business", "website-redesign-vs-content-refresh", "search-console-content-gap-analysis"] },
  "free-website-demo-before-you-pay": { related: ["small-business-website-cost-canada", "lead-magnet-vs-free-consultation-website", "small-business-website-2026-planning-guide"] },
  "website-redesign-checklist-small-business": { related: ["website-redesign-seo-migration-plan", "website-redesign-vs-content-refresh", "website-performance-budget-before-redesign"] },
  "professional-website-builds-local-trust": { related: ["real-photos-stock-ai-website-trust", "google-reviews-on-business-website", "honest-case-studies-demo-labels-website-agency"] },
  "best-website-features-salons-dental-service-businesses": { related: ["online-booking-flow-local-service-business", "service-page-content-strategy-local-business", "mobile-friendly-website-design-local-businesses"], service: "small-business-websites" },
  "mobile-friendly-website-design-local-businesses": { related: ["small-business-homepage-first-screen-checklist", "keyboard-accessible-mobile-menu-checklist", "core-web-vitals-small-business-websites"] },
  "small-business-website-2026-planning-guide": { related: ["small-business-website-cost-canada", "lead-magnet-vs-free-consultation-website", "small-business-website-features"] },
  "ecommerce-platform-choice-canada": { related: ["ecommerce-product-page-schema-checklist", "abandoned-cart-email-privacy-canada", "woocommerce-maintenance-small-business-store"] },

  // Search, local SEO and AI search
  "ai-search-optimization-small-business-canada": { related: ["zero-click-search-local-business-strategy", "original-evidence-eeat-small-business-content", "do-small-business-websites-need-llms-txt"] },
  "local-seo-toronto-small-business-guide": { related: ["local-seo-audit-gta-small-business", "google-business-profile-categories-service-business", "location-pages-vs-service-pages-local-seo"] },
  "google-business-profile-website-leads": { related: ["google-business-profile-landing-page-conversion", "zero-click-search-local-business-strategy", "measure-website-and-ad-performance"] },
  "mississauga-local-business-website-search-visibility": { related: ["service-area-pages-without-doorway-content", "local-seo-audit-gta-small-business", "local-citation-nap-cleanup-checklist"] },
  "local-business-schema-markup-guide": { related: ["business-entity-consistency-ai-search", "faq-schema-ai-search-myths", "local-citation-nap-cleanup-checklist"] },
  "zero-click-search-local-business-strategy": { related: ["google-business-profile-website-leads", "ai-overviews-readiness-audit-small-business", "measure-website-and-ad-performance"] },
  "video-seo-small-business-websites": { related: ["authentic-website-photography-business-trust", "content-clusters-local-service-website", "website-image-optimization-guide"], service: "website-seo" },
  "google-business-profile-categories-service-business": { related: ["google-business-profile-landing-page-conversion", "local-seo-toronto-small-business-guide", "local-citation-nap-cleanup-checklist"] },
  "service-area-pages-without-doorway-content": { related: ["content-clusters-local-service-website", "multi-location-local-seo-website-architecture", "mississauga-local-business-website-search-visibility"] },
  "local-seo-audit-gta-small-business": { related: ["local-seo-toronto-small-business-guide", "local-citation-nap-cleanup-checklist", "measure-website-and-ad-performance"] },
  "google-business-profile-landing-page-conversion": { related: ["google-business-profile-website-leads", "landing-page-conversion-small-business", "mobile-friendly-website-design-local-businesses"] },
  "google-review-request-workflow-canada": { related: ["google-reviews-on-business-website", "local-seo-toronto-small-business-guide", "privacy-friendly-analytics-cookie-consent-canada"], service: "website-seo" },
  "multi-location-local-seo-website-architecture": { related: ["location-pages-vs-service-pages-local-seo", "service-area-pages-without-doorway-content", "local-business-schema-markup-guide"] },
  "local-citation-nap-cleanup-checklist": { related: ["business-entity-consistency-ai-search", "google-business-profile-categories-service-business", "domain-dns-email-ownership-checklist"] },
  "local-keyword-research-customer-questions": { related: ["search-console-content-gap-analysis", "content-clusters-local-service-website", "service-page-content-strategy-local-business"] },
  "location-pages-vs-service-pages-local-seo": { related: ["service-area-pages-without-doorway-content", "multi-location-local-seo-website-architecture", "service-page-content-strategy-local-business"] },
  "ai-overviews-readiness-audit-small-business": { related: ["ai-search-optimization-small-business-canada", "ai-mode-query-fan-out-content-strategy", "do-small-business-websites-need-llms-txt"], service: "website-seo" },
  "ai-mode-query-fan-out-content-strategy": { related: ["content-clusters-local-service-website", "comparison-pages-ai-search-customer-decisions", "local-keyword-research-customer-questions"], service: "website-seo" },
  "content-clusters-local-service-website": { related: ["ai-mode-query-fan-out-content-strategy", "service-page-content-strategy-local-business", "location-pages-vs-service-pages-local-seo"] },
  "ai-assisted-content-quality-workflow": { related: ["original-evidence-eeat-small-business-content", "service-page-content-strategy-local-business", "ai-search-optimization-small-business-canada"] },
  "business-entity-consistency-ai-search": { related: ["local-citation-nap-cleanup-checklist", "local-business-schema-markup-guide", "ai-search-optimization-small-business-canada"] },
  "do-small-business-websites-need-llms-txt": { related: ["ai-search-optimization-small-business-canada", "faq-schema-ai-search-myths", "ai-overviews-readiness-audit-small-business"] },
  "faq-schema-ai-search-myths": { related: ["faq-section-conversion-accessibility", "local-business-schema-markup-guide", "do-small-business-websites-need-llms-txt"] },
  "search-console-content-gap-analysis": { related: ["measure-website-and-ad-performance", "local-keyword-research-customer-questions", "website-content-refresh-strategy"] },
  "comparison-pages-ai-search-customer-decisions": { related: ["ai-mode-query-fan-out-content-strategy", "original-evidence-eeat-small-business-content", "small-business-pricing-page-trust"] },
  "original-evidence-eeat-small-business-content": { related: ["honest-case-studies-demo-labels-website-agency", "ai-assisted-content-quality-workflow", "real-photos-stock-ai-website-trust"] },

  // Design, conversion and content
  "brampton-web-design-conversion-checklist": { related: ["affordable-website-design-brampton-budget-guide", "small-business-homepage-first-screen-checklist", "contact-form-conversion-lead-quality"] },
  "landing-page-conversion-small-business": { related: ["google-business-profile-landing-page-conversion", "small-business-homepage-first-screen-checklist", "why-business-website-not-generating-leads"] },
  "authentic-website-photography-business-trust": { related: ["real-photos-stock-ai-website-trust", "video-seo-small-business-websites", "alt-text-local-business-website-images"] },
  "google-reviews-on-business-website": { related: ["google-review-request-workflow-canada", "professional-website-builds-local-trust", "honest-case-studies-demo-labels-website-agency"] },
  "bilingual-website-planning-canada": { related: ["website-navigation-small-business-ux", "service-page-content-strategy-local-business", "website-content-refresh-strategy"] },
  "service-page-content-strategy-local-business": { related: ["content-clusters-local-service-website", "faq-section-conversion-accessibility", "location-pages-vs-service-pages-local-seo"] },
  "website-content-refresh-strategy": { related: ["website-redesign-vs-content-refresh", "search-console-content-gap-analysis", "service-page-content-strategy-local-business"] },
  "small-business-homepage-first-screen-checklist": { related: ["why-business-website-not-generating-leads", "website-navigation-small-business-ux", "mobile-friendly-website-design-local-businesses"] },
  "website-redesign-vs-content-refresh": { related: ["website-redesign-checklist-small-business", "website-content-refresh-strategy", "why-business-website-not-generating-leads"] },
  "contact-form-conversion-lead-quality": { related: ["accessible-contact-form-small-business", "lead-magnet-vs-free-consultation-website", "website-form-crm-lead-routing"] },
  "small-business-pricing-page-trust": { related: ["small-business-website-cost-canada", "contact-form-conversion-lead-quality", "comparison-pages-ai-search-customer-decisions"] },
  "lead-magnet-vs-free-consultation-website": { related: ["contact-form-conversion-lead-quality", "free-website-demo-before-you-pay", "why-business-website-not-generating-leads"] },
  "faq-section-conversion-accessibility": { related: ["faq-schema-ai-search-myths", "ai-chatbot-small-business-website-guide", "service-page-content-strategy-local-business"] },
  "website-navigation-small-business-ux": { related: ["keyboard-accessible-mobile-menu-checklist", "small-business-homepage-first-screen-checklist", "mobile-friendly-website-design-local-businesses"] },
  "real-photos-stock-ai-website-trust": { related: ["authentic-website-photography-business-trust", "alt-text-local-business-website-images", "honest-case-studies-demo-labels-website-agency"] },
  "honest-case-studies-demo-labels-website-agency": { related: ["original-evidence-eeat-small-business-content", "professional-website-builds-local-trust", "google-reviews-on-business-website"] },

  // Systems, e-commerce and integrations
  "ai-chatbot-small-business-website-guide": { related: ["website-form-crm-lead-routing", "privacy-friendly-analytics-cookie-consent-canada", "faq-section-conversion-accessibility"], service: "web-development" },
  "online-booking-flow-local-service-business": { related: ["best-website-features-salons-dental-service-businesses", "mobile-friendly-website-design-local-businesses", "third-party-script-audit-small-business"], service: "web-development" },
  "ecommerce-product-page-schema-checklist": { related: ["checkout-trust-canadian-online-store", "accessible-online-store-product-cart-checkout", "local-business-schema-markup-guide"] },
  "abandoned-cart-email-privacy-canada": { related: ["checkout-trust-canadian-online-store", "privacy-friendly-analytics-cookie-consent-canada", "website-form-crm-lead-routing"] },
  "checkout-trust-canadian-online-store": { related: ["accessible-online-store-product-cart-checkout", "abandoned-cart-email-privacy-canada", "ecommerce-platform-choice-canada"] },
  "website-form-crm-lead-routing": { related: ["ai-chatbot-small-business-website-guide", "accessible-contact-form-small-business", "why-business-website-not-generating-leads"], service: "business-automation" },
  "accessible-online-store-product-cart-checkout": { related: ["checkout-trust-canadian-online-store", "ecommerce-product-page-schema-checklist", "accessible-contact-form-small-business"] },
  "woocommerce-maintenance-small-business-store": { related: ["wordpress-plugin-audit-small-business", "website-backup-recovery-plan-small-business", "website-maintenance-small-businesses"] },

  // Performance, care and security
  "core-web-vitals-small-business-websites": { related: ["website-image-optimization-guide", "interaction-to-next-paint-business-website", "cumulative-layout-shift-small-business-site"] },
  "website-security-checklist-small-business-canada": { related: ["website-security-headers-form-spam-basics", "website-backup-recovery-plan-small-business", "domain-dns-email-ownership-checklist"] },
  "website-image-optimization-guide": { related: ["core-web-vitals-small-business-websites", "video-seo-small-business-websites", "cumulative-layout-shift-small-business-site"] },
  "website-performance-budget-before-redesign": { related: ["core-web-vitals-small-business-websites", "third-party-script-audit-small-business", "website-redesign-checklist-small-business"] },
  "interaction-to-next-paint-business-website": { related: ["core-web-vitals-small-business-websites", "third-party-script-audit-small-business", "website-image-optimization-guide"] },
  "cumulative-layout-shift-small-business-site": { related: ["core-web-vitals-small-business-websites", "website-image-optimization-guide", "website-performance-budget-before-redesign"], service: "website-maintenance" },
  "third-party-script-audit-small-business": { related: ["interaction-to-next-paint-business-website", "website-security-headers-form-spam-basics", "privacy-friendly-analytics-cookie-consent-canada"] },
  "wordpress-plugin-audit-small-business": { related: ["woocommerce-maintenance-small-business-store", "website-maintenance-small-businesses", "website-security-checklist-small-business-canada"] },
  "website-backup-recovery-plan-small-business": { related: ["website-maintenance-small-businesses", "website-security-headers-form-spam-basics", "domain-dns-email-ownership-checklist"], service: "website-maintenance" },
  "domain-dns-email-ownership-checklist": { related: ["website-backup-recovery-plan-small-business", "website-maintenance-plan-buying-guide", "website-security-checklist-small-business-canada"] },
  "website-security-headers-form-spam-basics": { related: ["website-security-checklist-small-business-canada", "contact-form-conversion-lead-quality", "website-maintenance-small-businesses"], service: "website-maintenance" },
  "website-maintenance-plan-buying-guide": { related: ["website-maintenance-small-businesses", "website-backup-recovery-plan-small-business", "wordpress-plugin-audit-small-business"] },

  // Accessibility and privacy
  "accessible-website-design-ontario-businesses": { related: ["aoda-wcag-website-procurement-checklist", "school-website-accessibility-performance-ontario", "accessible-contact-form-small-business"] },
  "aoda-wcag-website-procurement-checklist": { related: ["accessible-website-design-ontario-businesses", "school-website-accessibility-performance-ontario", "keyboard-accessible-mobile-menu-checklist"] },
  "accessible-contact-form-small-business": { related: ["contact-form-conversion-lead-quality", "accessible-website-design-ontario-businesses", "website-form-crm-lead-routing"] },
  "alt-text-local-business-website-images": { related: ["authentic-website-photography-business-trust", "website-image-optimization-guide", "accessible-website-design-ontario-businesses"] },
  "accessible-brand-colour-contrast-palette": { related: ["accessible-website-design-ontario-businesses", "keyboard-accessible-mobile-menu-checklist", "aoda-wcag-website-procurement-checklist"] },
  "keyboard-accessible-mobile-menu-checklist": { related: ["website-navigation-small-business-ux", "accessible-website-design-ontario-businesses", "mobile-friendly-website-design-local-businesses"] },
  "privacy-friendly-analytics-cookie-consent-canada": { related: ["third-party-script-audit-small-business", "measure-website-and-ad-performance", "website-form-crm-lead-routing"] },
};

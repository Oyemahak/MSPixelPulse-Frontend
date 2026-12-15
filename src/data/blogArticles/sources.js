import { blogDemoPath } from "../blogBlocks.js";
import { serviceCtaLabels } from "../serviceCtaLabels.js";
import { servicePages } from "../servicePages.js";

// Reference sources for the long-form guides. Every entry was fetched and read
// on 12 December 2026 before it was cited. Prices and dates change: re-check
// the source before updating an article that quotes it.
export const CHECKED = "checked 12 December 2026";

export const sources = {
  ontarioAccessibleWebsites: {
    label: "Ontario: How to make websites accessible",
    url: "https://www.ontario.ca/page/how-make-websites-accessible",
    note: "Who must comply, the WCAG 2.0 Level AA requirement, exceptions, and testing tips.",
  },
  ontarioAccessibilityRules: {
    label: "Ontario: Accessibility rules for businesses and non-profits",
    url: "https://www.ontario.ca/page/accessibility-rules-businesses-and-non-profits",
    note: "AODA requirements by organization size, including training and reporting.",
  },
  ontarioComplianceReport: {
    label: "Ontario: Completing your accessibility compliance report",
    url: "https://www.ontario.ca/page/completing-your-accessibility-compliance-report",
    note: "Who must file, how to file, and the 31 December 2026 deadline for businesses and non-profits.",
  },
  ontarioAccessibleInformation: {
    label: "Ontario: How to make information accessible",
    url: "https://www.ontario.ca/page/how-make-information-accessible",
    note: "Accessible formats, plus the extra rules for educational and training institutions.",
  },
  ontarioPrivateSchools: {
    label: "Ontario: Private schools",
    url: "https://www.ontario.ca/page/private-schools",
    note: "Ministry of Education overview: requirements, inspections, OSSD credits, and what parents are told to ask.",
  },
  wcagOverview: {
    label: "W3C: WCAG 2 overview",
    url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    note: "How WCAG 2.0, 2.1 and 2.2 relate, and the A, AA and AAA conformance levels.",
  },
  webVitals: {
    label: "web.dev: Web Vitals",
    url: "https://web.dev/articles/vitals",
    note: "Google's definitions and 'good' thresholds for LCP, INP and CLS.",
  },
  pageSpeed: {
    label: "PageSpeed Insights",
    url: "https://pagespeed.web.dev/",
    note: "Google's free tool for testing a page's real-world and lab performance.",
  },
  moodleReleases: {
    label: "Moodle: Releases and version support",
    url: "https://moodledev.io/general/releases",
    note: "Official release calendar with general and security support end dates for each version.",
  },
  moodleAbout: {
    label: "Moodle Docs: About Moodle",
    url: "https://docs.moodle.org/en/About_Moodle",
    note: "Licensing, hosting routes, and what the open-source platform includes.",
  },
  moodlePricing: {
    label: "Moodle: Pricing",
    url: "https://moodle.com/pricing/",
    note: `Official overview of self-hosted, MoodleCloud and partner-managed options (${CHECKED}).`,
  },
  moodleEnrolment: {
    label: "Moodle Docs: Enrolment methods",
    url: "https://docs.moodle.org/en/Enrolment_methods",
    note: "Manual, self, cohort sync, guest, course meta link and payment enrolment.",
  },
  moodleRoles: {
    label: "Moodle Docs: Standard roles",
    url: "https://docs.moodle.org/en/Standard_roles",
    note: "What managers, teachers, non-editing teachers and students can do by default.",
  },
  moodleSiteBackup: {
    label: "Moodle Docs: Site backup",
    url: "https://docs.moodle.org/en/Site_backup",
    note: "The three parts of a full backup: database, uploaded files, and code.",
  },
  moodlePlugins: {
    label: "Moodle Docs: Installing plugins",
    url: "https://docs.moodle.org/en/Installing_plugins",
    note: "Official advice on plugin compatibility, testing and maintenance risk.",
  },
  moodleBoost: {
    label: "Moodle Docs: Boost theme",
    url: "https://docs.moodle.org/en/Boost_theme",
    note: "What the standard theme lets an administrator brand without custom code.",
  },
  moodleAccessibility: {
    label: "Moodle Docs: Accessibility",
    url: "https://docs.moodle.org/en/Accessibility",
    note: "Moodle's accessibility approach and its caveats for themes and user-created content.",
  },
  moodleLti: {
    label: "Moodle Docs: External tool (LTI)",
    url: "https://docs.moodle.org/en/External_tool",
    note: "How Moodle connects to outside learning tools and receives grades back.",
  },
  moodleWebServices: {
    label: "Moodle Docs: Using web services",
    url: "https://docs.moodle.org/en/Using_web_services",
    note: "How external systems connect to Moodle with tokens and limited permissions.",
  },
  opcPipedaBrief: {
    label: "Privacy Commissioner of Canada: PIPEDA requirements in brief",
    url: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/",
    note: "Who the federal private-sector privacy law applies to and its ten fair information principles.",
  },
  opcSafeguards: {
    label: "Privacy Commissioner of Canada: Safeguards principle",
    url: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_safeguards/",
    note: "Physical, organizational and technological safeguards for personal information.",
  },
  opcConsent: {
    label: "Privacy Commissioner of Canada: Guidelines for obtaining meaningful consent",
    url: "https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/collecting-personal-information-and-consent/consent/gl_omc_201805/",
    note: "Consent principles, including the position on children under 13 and parental consent.",
  },
  opcBreach: {
    label: "Privacy Commissioner of Canada: What you need to know about mandatory breach reporting",
    url: "https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/privacy-breaches-at-your-business/gd_pb_201810/",
    note: "Reporting, notification and two-year record-keeping duties after a breach.",
  },
  stripeCa: {
    label: "Stripe Canada: Pricing",
    url: "https://stripe.com/en-ca/pricing",
    note: `Published card and pre-authorized debit fees in CAD (${CHECKED}).`,
  },
  squarespaceCa: {
    label: "Squarespace: Pricing",
    url: "https://www.squarespace.com/pricing",
    note: `Published website-builder plan prices in CAD (${CHECKED}).`,
  },
  godaddyCaCost: {
    label: "GoDaddy Canada: How much does it cost to build a website in Canada?",
    url: "https://www.godaddy.com/resources/ca/launch/how-much-does-it-cost-to-build-a-website-in-canada",
    note: "Vendor guide published 22 April 2026 with CAD ranges for domains, hosting and builds.",
  },
  torontoAgencyGuide: {
    label: "Shift8 Web: Pricing Web Design in Toronto, 2026 guide",
    url: "https://shift8web.ca/pricing-web-design-in-toronto-2026-guide-for-business-owners/",
    note: "A Toronto agency's published CAD ranges for builds, care plans and hourly rates (23 April 2026).",
  },
  searchConsolePerformance: {
    label: "Google Search Console Help: Performance report",
    url: "https://support.google.com/webmasters/answer/7576553?hl=en",
    note: "Definitions of clicks, impressions, click-through rate and average position.",
  },
  searchConsoleIndexing: {
    label: "Google Search Console Help: Page indexing report",
    url: "https://support.google.com/webmasters/answer/7440203?hl=en",
    note: "What statuses such as “Discovered – currently not indexed” and “Crawled – currently not indexed” mean, and why indexing is never instant or guaranteed.",
  },
  ga4KeyEvents: {
    label: "Google Analytics Help: Key events",
    url: "https://support.google.com/analytics/answer/9267568?hl=en",
    note: "How to mark the actions that matter to the business, such as a form submission.",
  },
  ga4Pii: {
    label: "Google Analytics Help: Best practices to avoid sending personally identifiable information",
    url: "https://support.google.com/analytics/answer/6366371?hl=en",
    note: "Google's policies on keeping names, emails and other PII out of Analytics, and where it commonly leaks in (URLs, page titles, form fields).",
  },
  ga4CampaignUrls: {
    label: "Google Analytics Help: Collect campaign data with custom URLs",
    url: "https://support.google.com/analytics/answer/10917952?hl=en",
    note: "The utm_source, utm_medium and utm_campaign parameters and how Analytics reports them.",
  },
  gbpPerformance: {
    label: "Google Business Profile Help: Understand your performance and insights",
    url: "https://support.google.com/business/answer/9918094?hl=en",
    note: "What the profile's views, searches and interactions (calls, directions, website clicks) mean.",
  },
  wordpressUpdating: {
    label: "WordPress: Updating WordPress",
    url: "https://developer.wordpress.org/advanced-administration/upgrade/upgrading/",
    note: "Official guidance on backups before updates and automatic minor releases.",
  },
  owaspAuth: {
    label: "OWASP: Authentication Cheat Sheet",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
    note: "Widely used security guidance for logins, multi-factor authentication and password resets.",
  },
  sheetsLimits: {
    label: "Google Drive Help: Files you can store in Google Drive",
    url: "https://support.google.com/drive/answer/37603?hl=en",
    note: "Official size limits for Google Sheets, Docs and Slides.",
  },
  excelLimits: {
    label: "Microsoft Support: Excel specifications and limits",
    url: "https://support.microsoft.com/en-us/excel/excel-specifications-and-limits",
    note: "Official worksheet size and shared-workbook limits.",
  },
  airtablePricing: {
    label: "Airtable: Pricing",
    url: "https://airtable.com/pricing",
    note: `Published per-seat plan prices (${CHECKED}).`,
  },
  appsheetPricing: {
    label: "Google AppSheet: Pricing",
    url: "https://about.appsheet.com/pricing/",
    note: `Published per-user plan prices in USD (${CHECKED}).`,
  },
  suitedashPricing: {
    label: "SuiteDash: Pricing",
    url: "https://suitedash.com/pricing/",
    note: `Example of flat-rate client portal software pricing (${CHECKED}).`,
  },
  // Google Ads (platform documentation), read 12 December 2026.
  adsAdRank: {
    label: "Google Ads Help: About Ad Rank",
    url: "https://support.google.com/google-ads/answer/1722122?hl=en",
    note: "How the ad auction decides whether an ad shows and where: bid, ad quality and other factors.",
  },
  adsQualityScore: {
    label: "Google Ads Help: About Quality Score for Search campaigns",
    url: "https://support.google.com/google-ads/answer/6167118?hl=en",
    note: "The 1–10 diagnostic built from expected clickthrough rate, ad relevance and landing page experience.",
  },
  adsActualCpc: {
    label: "Google Ads Help: Actual cost-per-click (CPC)",
    url: "https://support.google.com/google-ads/answer/6297?hl=en",
    note: "Why the price of a click is often less than the maximum bid.",
  },
  adsDailyBudget: {
    label: "Google Ads Help: About average daily budgets",
    url: "https://support.google.com/google-ads/answer/6385083?hl=en",
    note: "Daily spend can reach twice the average daily budget; monthly charges are capped at 30.4 times it.",
  },
  adsMatchTypes: {
    label: "Google Ads Help: About keyword matching options",
    url: "https://support.google.com/google-ads/answer/7478529?hl=en",
    note: "Broad, phrase and exact match, and why broad match is the default.",
  },
  adsNegativeKeywords: {
    label: "Google Ads Help: About negative keywords",
    url: "https://support.google.com/google-ads/answer/2453972?hl=en",
    note: "How to stop ads showing for searches that are not relevant to the business.",
  },
  adsLocations: {
    label: "Google Ads Help: About targeting geographic locations",
    url: "https://support.google.com/google-ads/answer/2453995?hl=en",
    note: "Targeting people in, regularly in, or interested in an area, and how location is detected.",
  },
  adsConversions: {
    label: "Google Ads Help: About conversion measurement",
    url: "https://support.google.com/google-ads/answer/1722022?hl=en",
    note: "How Google Ads records the actions that matter, such as calls, forms and bookings.",
  },
  adsTaxCanada: {
    label: "Google Ads Help: GST/HST for Canadian billing addresses",
    url: "https://support.google.com/google-ads/answer/2375370?hl=en",
    note: "When Google charges GST/HST on Google Ads costs in Canada.",
  },
  adsThirdPartyGuide: {
    label: "Google: Advertiser guide, working with third parties",
    url: "https://support.google.com/adspolicy/answer/9457109?hl=en",
    note: "Google's own guide to what an advertiser should expect from an agency or consultant.",
  },
  adsTransparency: {
    label: "Google Advertising Policies: Transparency requirements for third parties",
    url: "https://support.google.com/adspolicy/answer/16489093?hl=en",
    note: "Management fees disclosed in advance, cost reports, and customer IDs on request.",
  },
  adsThirdPartyPolicy: {
    label: "Google Advertising Policies: About third-party policies",
    url: "https://support.google.com/adspolicy/answer/6086450?hl=en",
    note: "Agencies must be honest about their services, costs and the results advertisers can expect.",
  },
  adsOnSearch: {
    label: "How Google Search Works: Ads on Search",
    url: "https://www.google.com/intl/en_us/search/howsearchworks/our-approach/ads-on-search/",
    note: "Ads are labelled, and no one can buy better placement in organic results.",
  },
  googleSeoStarter: {
    label: "Google Search Central: SEO Starter Guide",
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    note: "Google's introduction to helping search engines find and understand a website.",
  },
  gbpGuidelines: {
    label: "Google Business Profile Help: Guidelines for representing your business",
    url: "https://support.google.com/business/answer/3038177?hl=en",
    note: "Use the real-world business name and accurate details, as on your storefront and website.",
  },
  gbpReviewTips: {
    label: "Google Business Profile Help: Tips to get more reviews",
    url: "https://support.google.com/business/answer/3474122?hl=en",
    note: "Incentives for reviews are prohibited; how to ask for and reply to reviews.",
  },
  mapsContentPolicy: {
    label: "Google Maps: Prohibited and restricted content",
    url: "https://support.google.com/contributionpolicy/answer/7400114?hl=en",
    note: "Fake engagement rules: no incentives, no discouraging negative reviews, no selective asking.",
  },
  // Market evidence (third-party published prices), read 12 December 2026.
  marketCasaMedia: {
    label: "Casa Media House (Toronto): Google Ads management",
    url: "https://casamediahouse.com/google-ads/",
    note: "Published monthly management packages and setup fees. Third-party prices, not MSPixelPulse's.",
  },
  marketDigitalShift: {
    label: "Digital Shift (Calgary): Google Ads management pricing",
    url: "https://digitalshiftmedia.com/ppc/google-ads-management-pricing",
    note: "Published monthly fees for Search and Display management. Third-party prices.",
  },
  marketSocialShepherd: {
    label: "The Social Shepherd (Toronto): Google Ads management",
    url: "https://thesocialshepherd.ca/services/google-ads-management/",
    note: "Fees in bands by ad spend, and a recommended spend range. Third-party prices.",
  },
  marketChoiceOmg: {
    label: "Choice OMG (Edmonton): Pricing",
    url: "https://choice.marketing/pricing/",
    note: "Published CAD management tiers. Third-party prices.",
  },
  marketCanopy: {
    label: "Canopy Media (Toronto): Google Ads agency",
    url: "https://canopymedia.com/google-ads-agency-toronto/",
    note: "Percentage-of-spend fees and Toronto cost-per-click examples republished from Semrush. Third-party figures.",
  },
  marketMarketingFlow: {
    label: "MarketingFlow: How much does Google Ads cost?",
    url: "https://marketingflow.ca/how-much-does-google-ads-cost/",
    note: "A Canadian agency's own unsourced estimate of click prices, monthly spend levels and management fees (updated October 2026).",
  },
  localiqBenchmarks: {
    label: "LocaliQ: Search advertising benchmarks",
    url: "https://www.localiq.com/blog/search-advertising-benchmarks/",
    note: "Average cost-per-click by industry from LocaliQ/WordStream customer campaigns. Country and currency not stated, likely mostly USD.",
  },
  // Trust, claims and branding, read 12 December 2026.
  competitionMisleading: {
    label: "Competition Bureau Canada: False or misleading representations",
    url: "https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/false-or-misleading-representations",
    note: "The general impression test, and the penalties for misleading marketing.",
  },
  competitionDosDonts: {
    label: "Competition Bureau Canada: Advertising dos and don'ts",
    url: "https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/advertising-dos-and-donts",
    note: "Plain rules on photos, prices, performance claims, testimonials and guarantees.",
  },
  competitionInfluencers: {
    label: "Competition Bureau Canada: Influencer marketing and the Competition Act",
    url: "https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/influencer-marketing-and-competition-act",
    note: "Disclose material connections; base reviews and testimonials on real experience.",
  },
  caslConsent: {
    label: "Government of Canada: Getting consent to send email (CASL)",
    url: "https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email",
    note: "Express and implied consent, required sender details, and the 10-business-day unsubscribe rule.",
  },
  wcagContrast: {
    label: "W3C: Understanding contrast (minimum)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    note: "The 4.5:1 contrast ratio for body text and 3:1 for large text.",
  },
  cipoTrademarks: {
    label: "Canadian Intellectual Property Office: Trademarks guide",
    url: "https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/trademarks/trademarks-guide",
    note: "What a trademark is, how registration works, and common errors.",
  },
  gbpUsers: {
    label: "Google Business Profile Help: Manage profile users",
    url: "https://support.google.com/business/answer/3403100?hl=en",
    note: "Owners and managers, and how to add or remove people safely.",
  },
  linkedinRoles: {
    label: "LinkedIn Help: Page admin roles",
    url: "https://www.linkedin.com/help/linkedin/answer/a541981",
    note: "Super admin, Content admin and Analyst roles for a company Page.",
  },
  youtubePermissions: {
    label: "YouTube Help: Channel permissions",
    url: "https://support.google.com/youtube/answer/9481328?hl=en",
    note: "Owner, Manager and Editor roles, so a helper never needs your password.",
  },
  tiktokMusic: {
    label: "TikTok: About the Commercial Music Library",
    url: "https://ads.tiktok.com/resources/help/article/commercial-music-library?lang=en",
    note: "Pre-cleared music for business accounts.",
  },
  // Added 15 December 2026 for the expanded short guides.
  shopifyCaPricing: {
    label: "Shopify Canada: Pricing",
    url: "https://www.shopify.com/ca/pricing",
    note: "Published plan prices and card rates in CAD (checked 12 December 2026).",
  },
  shopifyExportProducts: {
    label: "Shopify Help Center: Exporting products",
    url: "https://help.shopify.com/en/manual/products/import-export/export-products",
    note: "Product CSV export, including what the file leaves out, such as image files and collections (checked 15 December 2026).",
  },
  shopifyExportOrders: {
    label: "Shopify Help Center: Exporting orders",
    url: "https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders",
    note: "Order CSV export from the Shopify admin (checked 15 December 2026).",
  },
  shopifyExportCustomers: {
    label: "Shopify Help Center: Importing and exporting customers",
    url: "https://help.shopify.com/en/manual/customers/import-export-customers",
    note: "Customer CSV export from the Shopify admin (checked 15 December 2026).",
  },
  wooProductCsv: {
    label: "WooCommerce: Product CSV Importer and Exporter",
    url: "https://woocommerce.com/document/product-csv-importer-exporter/",
    note: "WooCommerce's built-in tool for importing, exporting and bulk-updating products (checked 15 December 2026).",
  },
  wooAnalytics: {
    label: "WooCommerce: WooCommerce Analytics",
    url: "https://woocommerce.com/document/woocommerce-analytics/",
    note: "Report tables, including the CSV download option (checked 15 December 2026).",
  },
  wooPlugin: {
    label: "WordPress.org: WooCommerce plugin",
    url: "https://wordpress.org/plugins/woocommerce/",
    note: "The free, open-source core plugin, with optional free and paid extensions (checked 15 December 2026).",
  },
  wcagStatusMessages: {
    label: "W3C: Understanding Success Criterion 4.1.3 Status Messages",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
    note: "Level AA; includes a shopping-cart count example (checked 15 December 2026).",
  },
  wcagTargetSize: {
    label: "W3C: Understanding Success Criterion 2.5.8 Target Size (Minimum)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
    note: "Level AA in WCAG 2.2: pointer targets of at least 24 by 24 CSS pixels, with exceptions (checked 15 December 2026).",
  },
  // Added 15 December 2026 for the expanded short guides.
  wcag20: {
    label: "W3C: Web Content Accessibility Guidelines (WCAG) 2.0",
    url: "https://www.w3.org/TR/WCAG20/",
    note: "The version of WCAG that Ontario's website rule refers to, with every success criterion.",
  },
  competitionGeneralImpression: {
    label: "Competition Bureau Canada: The general impression test",
    url: "https://competition-bureau.canada.ca/en/deceptive-marketing-practices/general-impression-test",
    note: "How Canadian courts judge whether a marketing claim, including the use of tests and testimonials, is false or misleading. Checked 15 December 2026.",
  },
  waiWritingTips: {
    label: "W3C WAI: Writing for web accessibility",
    url: "https://www.w3.org/WAI/tips/writing/",
    note: "W3C tips on clear page titles, meaningful headings and link text, and keeping content clear and concise.",
  },
  apgDisclosure: {
    label: "W3C ARIA Authoring Practices: Disclosure pattern",
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
    note: "Keyboard and ARIA behaviour for a button that shows and hides content.",
  },
  apgModalDialog: {
    label: "W3C ARIA Authoring Practices: Modal dialog pattern",
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    note: "Focus movement, Tab containment and Escape for content that covers the page.",
  },
  wcagFocusNotObscured: {
    label: "W3C: Understanding 2.4.11 Focus Not Obscured (Minimum)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html",
    note: "Why sticky headers and banners must not hide the focused item.",
  },
  mdnInert: {
    label: "MDN: The inert attribute",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert",
    note: "How inert removes content from focus and the accessibility tree.",
  },
  googleImageSeo: {
    label: "Google Search Central: Image SEO best practices",
    url: "https://developers.google.com/search/docs/appearance/google-images",
    note: "Google's guidance on descriptive alt text, keyword stuffing and HTML image elements. Checked 15 December 2026.",
  },
  waiAltDecisionTree: {
    label: "W3C WAI: An alt decision tree",
    url: "https://www.w3.org/WAI/tutorials/images/decision-tree/",
    note: "A short set of questions for choosing the right text alternative, including empty alt.",
  },
  wordpressImageBlock: {
    label: "WordPress documentation: Image block",
    url: "https://wordpress.org/documentation/article/image-block/",
    note: "Where alternative text is set in the block editor and the media library, and how to mark an image as decorative.",
  },
  wcagConsistentNavigation: {
    label: "W3C: Understanding 3.2.3 Consistent Navigation",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html",
    note: "Why repeated navigation should appear in the same order on every page.",
  },
  wcagMultipleWays: {
    label: "W3C: Understanding 2.4.5 Multiple Ways",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html",
    note: "Offering more than one way to find a page, such as a menu, a hub page and a footer index.",
  },
  wcagConsistentHelp: {
    label: "W3C: Understanding 3.2.6 Consistent Help",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html",
    note: "WCAG 2.2: keep contact and help options in the same relative place across pages.",
  },
  googleLocalizedVersions: {
    label: "Google Search Central: Tell Google about localized versions of your page",
    url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
    note: "hreflang rules: each version lists itself and every other version, with return links. Checked 15 December 2026.",
  },
  googleMultiRegional: {
    label: "Google Search Central: Managing multi-regional and multilingual sites",
    url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    note: "Separate URLs per language, no automatic language redirects, and URL structure options.",
  },
  wcagLanguageOfParts: {
    label: "W3C: Understanding 3.1.2 Language of Parts",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html",
    note: "Marking passages in another language so screen readers pronounce them correctly.",
  },
  // Added 15 December 2026 for the expanded short guides.
  devtoolsNetwork: {
    label: "Chrome DevTools: Network features reference",
    url: "https://developer.chrome.com/docs/devtools/network/reference",
    note: "How to filter requests, including the 3rd-party requests filter, and inspect what each page loads (checked 15 December 2026).",
  },
  wordpressBackups: {
    label: "WordPress: Backups",
    url: "https://developer.wordpress.org/advanced-administration/security/backup/",
    note: "The two parts of a WordPress backup, the database and the files, and the advice to back up before every upgrade (checked 15 December 2026).",
  },
  webDevThirdParty: {
    label: "web.dev: Efficiently load third-party JavaScript",
    url: "https://web.dev/articles/efficiently-load-third-party-javascript",
    note: "Async and defer, early connections, and lazy loading for scripts from other providers (checked 15 December 2026).",
  },
  devtoolsPerformance: {
    label: "Chrome DevTools: Performance features reference",
    url: "https://developer.chrome.com/docs/devtools/performance/reference",
    note: "Live metrics, CPU throttling, the Interactions track, and the 1st / 3rd party summary table (checked 15 December 2026).",
  },
  webDevPerformanceBudgets: {
    label: "web.dev: Performance budgets 101",
    url: "https://web.dev/articles/performance-budgets-101",
    note: "Quantity-based, milestone and rule-based budgets, with examples of how to write them (checked 15 December 2026).",
  },
  webDevLabField: {
    label: "web.dev: Why lab and field data can be different",
    url: "https://web.dev/articles/lab-and-field-data-differences",
    note: "What lab tools and real-user data each measure, and why their numbers disagree (checked 15 December 2026).",
  },
  searchConsoleCwvReport: {
    label: "Search Console Help: Core Web Vitals report",
    url: "https://support.google.com/webmasters/answer/9205520?hl=en",
    note: "How the report groups URLs from real-user data, and why a smaller site can show 'No data available' (checked 15 December 2026).",
  },
  webDevInp: {
    label: "web.dev: Interaction to Next Paint (INP)",
    url: "https://web.dev/articles/inp",
    note: "Definition of INP, its three phases (input delay, processing duration, presentation delay) and the 'good' threshold (checked 15 December 2026).",
  },
  webDevOptimizeInp: {
    label: "web.dev: Optimize Interaction to Next Paint",
    url: "https://web.dev/articles/optimize-inp",
    note: "Practical fixes for each phase, including yielding to the main thread (checked 15 December 2026).",
  },
  // Added 15 December 2026 for the expanded short guides.
  gscGenAiReport: {
    label: "Search Console Help: Generative AI performance report",
    url: "https://support.google.com/webmasters/answer/16984139?hl=en",
    note: "Clicks, impressions and CTR from AI Overviews and AI Mode, by page, device and country. Checked 15 December 2026.",
  },
  gscGenAiControl: {
    label: "Search Console Help: Search generative AI control",
    url: "https://support.google.com/webmasters/answer/16908024?hl=en",
    note: "The Search Console setting that includes (the default) or excludes a site from AI Overviews, AI Mode and Discover AI features. Checked 15 December 2026.",
  },
  genAiControls: {
    label: "Google Search Central: Control how your content is used for generative AI at Google",
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls",
    note: "nosnippet and max-snippet, the Search Console control, and why Google-Extended is not a Search ranking signal. Checked 15 December 2026.",
  },
  gscRegexFilter: {
    label: "Search Console Help: Advanced filtering and comparison",
    url: "https://support.google.com/webmasters/answer/17011165?hl=en",
    note: "Custom (regex) filters for queries and pages: RE2 syntax, partial matching, not case-sensitive by default. Checked 15 December 2026.",
  },
  gscDiscrepancies: {
    label: "Search Console Help: Troubleshooting data discrepancies",
    url: "https://support.google.com/webmasters/answer/17010575?hl=en",
    note: "Why rare (anonymized) queries are left out of the query table and why filtered totals may not add up. Checked 15 December 2026.",
  },
  gbpEligibility: {
    label: "Google Business Profile Help: Business eligibility and ownership guidelines",
    url: "https://support.google.com/business/answer/13763036?hl=en",
    note: "A business must make in-person contact with customers during its stated hours; online-only businesses are not eligible. Checked 15 December 2026.",
  },
  gbpServiceAreas: {
    label: "Google Business Profile Help: Manage your service areas",
    url: "https://support.google.com/business/answer/9157481?hl=en",
    note: "Service-area and hybrid businesses, up to 20 service areas, no radius, and about two hours' driving time. Checked 15 December 2026.",
  },
};

// Shared article defaults for the December 2026 long-form batch.
export const BATCH_DATE = "2026-12-12";

export const founderByline = {
  author: "Mahak Patel",
  authorRole: "Founder, MSPixelPulse",
  aiAssisted: true,
};

export const illustrationCaption = "MSPixelPulse illustration";

export const demoCta = (slug, overrides = {}) => ({
  kicker: "Free personalised demo",
  heading: "See a direction for your website before you choose a plan",
  body: "Tell us about your organization and what the website needs to do. MSPixelPulse prepares a free personalised demo so you can react to something real before any paid work begins.",
  label: serviceCtaLabels.demo,
  to: blogDemoPath(slug),
  analytics: "request_free_demo",
  ...overrides,
});

export const auditCta = (slug, overrides = {}) => ({
  kicker: "Free website audit",
  heading: "Find out what is holding your current website back",
  body: "Enter your website address for a free first-pass check of one page: search basics, mobile and accessibility markup, security and speed signals, explained in plain language. No account or email is needed to see the results.",
  label: "Run a free website audit",
  to: `/free-website-audit?ref=blog:${slug}`,
  analytics: "request_free_audit",
  ...overrides,
});

// `serviceSlug` must be a servicePages slug: the Contact page preselects the
// service by its exact display name, so the name is looked up, never typed.
export const contactCta = (slug, serviceSlug, overrides = {}) => {
  const service = servicePages.find((page) => page.slug === serviceSlug)?.name;
  if (!service) throw new Error(`contactCta: unknown service slug "${serviceSlug}"`);
  return {
    kicker: "Talk it through",
    heading: "Want a second opinion on your plan?",
    body: "Share what you are trying to do and what you use today. You will get a plain-language reply about a sensible first step, with no obligation.",
    label: "Start a conversation",
    to: `/contact?service=${encodeURIComponent(service)}&interest=${serviceSlug}&source=blog&article=${slug}`,
    analytics: "contact_from_article",
    ...overrides,
  };
};

// Google Ads and digital-marketing articles lead to a free consultation (owner
// CTA rule, 13 Dec 2026).
export const consultationCta = (slug, serviceSlug, overrides = {}) =>
  contactCta(slug, serviceSlug, {
    kicker: "Free consultation",
    label: serviceCtaLabels.consultation,
    analytics: "request_consultation",
    ...overrides,
  });

// Maintenance articles lead to a personalized maintenance quote (owner CTA
// rule, 13 Dec 2026), not to a free website demo.
export const maintenanceQuoteCta = (slug, overrides = {}) =>
  contactCta(slug, "website-maintenance", {
    kicker: "Website maintenance",
    heading: "Get a maintenance quote for the website you already have",
    body: "Tell us what your website runs on and what needs doing. You will get a personalized estimate at the published $25 CAD hourly rate, with no monthly contract, and nothing starts until you approve it.",
    label: serviceCtaLabels.quote,
    analytics: "request_quote",
    ...overrides,
  });

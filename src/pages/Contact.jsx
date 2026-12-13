import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuCalendar, LuChevronDown, LuClipboardCheck, LuSend, LuSparkles } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import { FloatingField, StandardField } from "@/components/ui/FormField.jsx";
import Button from "@/components/ui/Button.jsx";
import { API_BASE } from "@/lib/api.js";
import Meta from "@/components/Meta.jsx";
import { seoPages } from "@/data/seoPages.js";
import { getServicePage, isConsultationService, servicePages } from "@/data/servicePages.js";
import { getGrowthPackage, growthPackages } from "@/data/growthPackages.js";
import { marketingPriceCards } from "@/data/marketingPricing.js";
import ContactActions from "@/components/ContactActions.jsx";
import SocialContactLinks from "@/components/SocialContactLinks.jsx";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import { formatLeadAttribution, trackEvent } from "@/lib/analytics.js";
import {
  buildPlanSummary,
  clearPlanDraft,
  loadPlanDraft,
  planSelectionKey,
  readPlanSearchParams,
  sanitizeBuilderSelection,
} from "@/lib/planBuilder.js";
import "@/styles/growth-services.css";

// A stock photo at the top of the reply card. Loaded when it nears the
// viewport (on phones it sits below the form), with its space held so the
// card does not shift on wide screens, where it is visible straight away.
const ContactPhoto = lazy(() => import("@/components/public/ContactPhoto.jsx"));
const photoReserve = { aspectRatio: "3 / 2", marginBottom: "1.1rem" };

// Kept in this file (not shared) so the page needs no extra chunk to paint.
function ContactPhotoSlot() {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof window !== "undefined" && !("IntersectionObserver" in window));
  useEffect(() => {
    const node = ref.current;
    if (near || !node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [near]);
  const placeholder = <div style={photoReserve} aria-hidden="true" />;
  return (
    <div ref={ref}>
      {near ? (
        <Suspense fallback={placeholder}>
          <ContactPhoto />
        </Suspense>
      ) : (
        placeholder
      )}
    </div>
  );
}

// Google Ads, social media, video production and bundles: the inquiry is
// about marketing, not a website build.
const marketingServiceNames = new Set(servicePages.filter(isConsultationService).map((service) => service.name));
const bundlesServiceName = getServicePage("digital-growth-bundles")?.name;

// Website builds show price bands. Google Ads, social media and the bundles
// offer their published packages (the same figures as their pages, from
// marketingPricing.js). Video production has no published price, so its field
// offers no figures that could read as our prices.
const websiteBudgetOptions = ["Under $2,000 CAD", "$2,000–$4,000 CAD", "$4,000–$8,000 CAD", "$8,000+ CAD", "Not sure yet"];
const onRequestBudgetOptions = ["Not sure yet", "Let's discuss it on the call"];

function packageOptionsFor(serviceName) {
  const service = servicePages.find((item) => item.name === serviceName);
  if (!service?.pricing?.published) return [];
  if (service.packages?.length) {
    return growthPackages
      .filter((pkg) => pkg.pricing)
      .map((pkg) => ({ key: pkg.key, label: `${pkg.name}: ${pkg.pricing.priceLine} (CAD)` }));
  }
  return marketingPriceCards(service.slug).map((card) => ({
    key: card.key,
    label: `${card.name}: ${card.price} + ${card.setup} (CAD)`,
  }));
}

function adSpendHint(serviceName) {
  const service = servicePages.find((item) => item.name === serviceName);
  const platform = service?.pricing?.adPayee || "Google or Meta";
  return `Our fees only. Ad budgets are paid directly to ${platform} and are not included.`;
}

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  industry: "",
  service: "",
  businessDescription: "",
  websiteGoal: "",
  offerings: "",
  currentUrl: "",
  styleReferences: "",
  budget: "",
  timeline: "",
  consent: false,
  _hp: "",
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const demoMode = searchParams.get("request") === "free-demo";
  const builderMode = searchParams.get("inquiry") === "builder";
  const selectedPlan = searchParams.get("label") || "";
  // ?service= accepts a service page slug or a service name.
  const serviceParam = searchParams.get("service") || "";
  const selectedService = getServicePage(serviceParam)?.name || serviceParam;
  // Package cards link with ?package=<key>; only known packages are used.
  const packageParam = getGrowthPackage(searchParams.get("package") || "");
  // Price cards link with ?tier=<card key> to preselect that package.
  const tierParam = searchParams.get("tier") || searchParams.get("package") || "";
  const builderSelection = useMemo(() => {
    if (!builderMode) return null;
    const querySelection = readPlanSearchParams(searchParams);
    const savedSelection = loadPlanDraft();
    const notes = planSelectionKey(querySelection) === planSelectionKey(savedSelection)
      ? savedSelection.notes
      : "";
    return sanitizeBuilderSelection({
      ...querySelection,
      notes,
    });
  }, [builderMode, searchParams]);
  const builderSummary = useMemo(
    () => builderSelection ? buildPlanSummary(builderSelection) : null,
    [builderSelection],
  );
  const [form, setForm] = useState(() => {
    const service = demoMode
      ? "Free website demo"
      : builderSummary?.service.label || selectedPlan || selectedService;
    const preselected = demoMode ? null : packageOptionsFor(service).find((option) => option.key === tierParam);
    return { ...emptyForm, service, budget: preselected?.label || "" };
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const marketingInquiry = !demoMode && marketingServiceNames.has(form.service);
  // The package is shown and sent only while the bundles service is selected.
  const selectedPackage = !demoMode && form.service === bundlesServiceName ? packageParam : null;
  const packageOptions = marketingInquiry ? packageOptionsFor(form.service) : [];
  const publishedPackages = packageOptions.length > 0;
  // Services with ad spend (Google Ads, social, bundles) say it is not included.
  const monthlyMarketingBudget = publishedPackages;
  const budgetOptions = publishedPackages
    ? [...packageOptions.map((option) => option.label), "Not sure yet"]
    : marketingInquiry
      ? onRequestBudgetOptions
      : websiteBudgetOptions;
  const budgetLabel = publishedPackages ? "Package you are considering" : "Estimated budget";
  const budget = budgetOptions.includes(form.budget) ? form.budget : "";

  const pageCopy = useMemo(
    () =>
      demoMode
        ? {
            eyebrow: "Free website demo",
            title: "Tell us about your website idea",
            intro:
              "Share what you know about your business. We will use it to plan a personalized visual demo that you can review before choosing a website plan.",
            button: "Request My Free Demo",
          }
        : {
            eyebrow: "Contact",
            title: "Tell us about your project",
            intro:
              "Share the essentials and we will recommend a clear next step. You can add optional details now or discuss them when we reply.",
            button: "Send My Project Details",
          },
    [demoMode],
  );

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: "" }));
    }
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.businessDescription.trim()) {
      next.businessDescription = demoMode
        ? "Please tell us briefly what your business does."
        : "Please tell us briefly about your project.";
    }
    if (!form.websiteGoal.trim()) {
      next.websiteGoal = marketingInquiry
        ? "Please tell us what you would like this service to help with."
        : "Please tell us what the website should help people do.";
    }
    if (!form.consent) next.consent = "Please confirm that we may contact you about this request.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    if (!validate()) return;

    const inquiryType = demoMode
      ? "Free Demo Request"
      : builderMode
        ? "Website Plan Builder Quote Request"
        : marketingInquiry
          ? "Digital Marketing Inquiry"
          : "Website Project Inquiry";
    const message = [
      `Inquiry type: ${inquiryType}`,
      `Selected plan: ${selectedPlan || "Not selected"}`,
      ...(builderSummary ? ["", "Pricing builder summary:", ...builderSummary.lines, ""] : []),
      `Business type: ${form.industry || "Not specified"}`,
      `Service or request: ${form.service || "Not specified"}`,
      ...(selectedPackage ? [`Package of interest: ${selectedPackage.name}`] : []),
      `Business description: ${form.businessDescription.trim()}`,
      `${marketingInquiry ? "Main goal" : "Main website goal"}: ${form.websiteGoal.trim()}`,
      `Services or products: ${form.offerings || "Not provided"}`,
      `${publishedPackages ? "Package considered (fees exclude ad spend)" : budgetLabel}: ${budget || "Not specified"}`,
      `Preferred timeline: ${form.timeline || "Not specified"}`,
      `Existing website: ${form.currentUrl || "Not provided"}`,
      `Preferred style or examples: ${form.styleReferences || "Not provided"}`,
      `Consent to contact: Confirmed`,
      "",
      ...formatLeadAttribution(),
    ].join("\n");

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          businessName: form.businessName.trim(),
          service: form.service || builderSummary?.service.label || selectedPlan,
          source: demoMode ? "free-demo-request" : builderMode ? "pricing-plan-builder" : "contact-page",
          sourceTitle: builderSummary?.service.label || selectedPlan || inquiryType,
          sourceSlug: searchParams.get("article") || "",
          sourceUrl: typeof window !== "undefined" ? window.location.href : "/contact",
          message,
          _hp: form._hp,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || data?.message || "We could not send your request.");
      }

      setStatus({
        type: "success",
        message: demoMode
          ? "Thank you. We received your business idea and will review the information you shared. We will contact you about the next steps for your personalized website demo."
          : "Thank you. We received your project details and will contact you about the next step.",
      });
      setForm({
        ...emptyForm,
        service: demoMode
          ? "Free website demo"
          : builderSummary?.service.label || selectedPlan || selectedService,
      });
      setErrors({});
      if (builderMode) clearPlanDraft();
      trackEvent("generate_lead", {
        lead_type: demoMode
          ? "free_demo"
          : builderMode || searchParams.get("inquiry") === "plan" || selectedPlan
            ? "quote_request"
            : "project_inquiry",
        form_source: demoMode
          ? "free_demo_request"
          : builderMode
            ? "pricing_plan_builder"
            : "contact_page",
      });
    } catch (error) {
      const networkFailure =
        error instanceof TypeError || /failed to fetch|load failed|networkerror/i.test(error?.message || "");
      setStatus({
        type: "error",
        message: networkFailure
          ? "We could not reach our server, so your request was not sent. Please try again in a moment, or email info@mspixelpulse.com and we will reply directly."
          : error.message || "Something went wrong. Please try again, or email info@mspixelpulse.com.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section contact-page">
      <Container>
        <Meta
          {...seoPages.contact}
          title={demoMode ? "Request a Free Website Demo | MSPixelPulse" : seoPages.contact.title}
          description={
            demoMode
              ? "Tell MSPixelPulse about your business and request a free personalized website demo to review before choosing a plan."
              : seoPages.contact.description
          }
          canonical="/contact"
        />

        <PageHero
          eyebrow={pageCopy.eyebrow}
          title={pageCopy.title}
          description={pageCopy.intro}
        />

        {demoMode && (
          <aside className="demo-form-note">
            <LuSparkles aria-hidden="true" />
            <p>
              The demo is free to review and helps with planning. It is not automatically
              the final production website; final development, revisions, hosting,
              integrations, and ownership terms are discussed separately.
            </p>
          </aside>
        )}

        {builderSummary && (
          <aside className="contact-builder-summary" aria-labelledby="contact-builder-summary-title">
            <LuClipboardCheck aria-hidden="true" />
            <div>
              <p className="demo-eyebrow">Plan attached</p>
              <h2 id="contact-builder-summary-title">{builderSummary.service.label}</h2>
              <dl>
                <div><dt>Page size</dt><dd>{builderSummary.pageSize?.label || "Not sure yet"}</dd></div>
                <div><dt>Estimate</dt><dd>{builderSummary.label}</dd></div>
                <div><dt>Add-ons</dt><dd>{builderSummary.addons.length ? builderSummary.addons.map((addon) => addon.label).join(", ") : "None selected"}</dd></div>
                <div><dt>Maintenance</dt><dd>{builderSummary.maintenance.label}</dd></div>
              </dl>
              {builderSummary.selection.notes && <p><strong>Notes:</strong> {builderSummary.selection.notes}</p>}
              <small>This planning summary will be included with your inquiry. The written quote confirms the final scope and price.</small>
            </div>
          </aside>
        )}

        <div className="contact-layout">
          <form className="contact-form-panel" onSubmit={submit} noValidate>
            <div className="form-grid-2">
              <FloatingField
                id="contact-name"
                label="Name"
                autoComplete="name"
                value={form.name}
                onChange={(event) => setField("name", event.target.value)}
                error={errors.name}
                required
              />
              <FloatingField
                id="contact-email"
                label="Email address"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => setField("email", event.target.value)}
                error={errors.email}
                required
              />
            </div>

            <div className="form-grid-2">
              <FloatingField
                id="contact-phone"
                label="Phone number"
                optional
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => setField("phone", event.target.value)}
              />
              <FloatingField
                id="contact-business"
                label="Business name"
                optional
                autoComplete="organization"
                value={form.businessName}
                onChange={(event) => setField("businessName", event.target.value)}
              />
            </div>

            <div className="form-grid-2">
              <FloatingField
                id="contact-industry"
                label="Type of business"
                optional
                value={form.industry}
                onChange={(event) => setField("industry", event.target.value)}
              />
              <div className="form-field">
                <select
                  id="contact-service"
                  className="form-control"
                  aria-label="What do you need? (optional)"
                  value={form.service}
                  onChange={(event) => setField("service", event.target.value)}
                >
                  <option value="">What do you need? (optional)</option>
                  {builderSummary?.service.label && (
                    <option value={builderSummary.service.label}>{builderSummary.service.label}</option>
                  )}
                  <option>Free website demo</option>
                  <option>One-page website</option>
                  <option>Business website</option>
                  <option>E-commerce website</option>
                  <option>Custom web application</option>
                  <option>Ongoing website support</option>
                  <optgroup label="MSPixelPulse services">
                    {servicePages.map((service) => (
                      <option key={service.slug} value={service.name}>{service.name}</option>
                    ))}
                  </optgroup>
                </select>
                {selectedPackage ? (
                  <p className="form-hint">Package of interest: {selectedPackage.name}</p>
                ) : null}
              </div>
            </div>

            <FloatingField
              id="contact-description"
              as="textarea"
              label={demoMode ? "Short description of your business" : "Short project description"}
              rows={4}
              value={form.businessDescription}
              onChange={(event) => setField("businessDescription", event.target.value)}
              error={errors.businessDescription}
              required
            />

            <FloatingField
              id="contact-goal"
              as="textarea"
              label={marketingInquiry ? "Main goal for this service" : "Main website goal"}
              rows={3}
              hint={marketingInquiry
                ? "For example: more calls from local searches, a consistent social presence, or knowing which ads bring inquiries."
                : "For example: receive inquiries, explain services, take bookings, or sell products."}
              value={form.websiteGoal}
              onChange={(event) => setField("websiteGoal", event.target.value)}
              error={errors.websiteGoal}
              required
            />

            <FloatingField
              id="contact-offerings"
              as="textarea"
              label="Services or products"
              optional
              rows={3}
              value={form.offerings}
              onChange={(event) => setField("offerings", event.target.value)}
            />

            <details className="form-details">
              <summary>
                <span>Add more details <small>(optional)</small></span>
                <LuChevronDown aria-hidden="true" />
              </summary>
              <div className="form-details-content">
                <FloatingField
                  id="contact-url"
                  label="Current website"
                  optional
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  value={form.currentUrl}
                  onChange={(event) => setField("currentUrl", event.target.value)}
                />
                <FloatingField
                  id="contact-style"
                  as="textarea"
                  label="Style examples"
                  optional
                  rows={3}
                  value={form.styleReferences}
                  onChange={(event) => setField("styleReferences", event.target.value)}
                />
                <div className="form-grid-2 contact-budget-row">
                  <StandardField
                    id="contact-budget"
                    label={budgetLabel}
                    optional
                    hint={monthlyMarketingBudget ? adSpendHint(form.service) : undefined}
                  >
                    {(id, aria) => (
                      <select
                        {...aria}
                        id={id}
                        className="form-control"
                        value={budget}
                        onChange={(event) => setField("budget", event.target.value)}
                      >
                        <option value="">{marketingInquiry ? "Choose an option" : "Choose a range"}</option>
                        {budgetOptions.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    )}
                  </StandardField>
                  <StandardField id="contact-timeline" label="Estimated timeline" optional>
                    {(id, aria) => (
                      <select
                        {...aria}
                        id={id}
                        className="form-control"
                        value={form.timeline}
                        onChange={(event) => setField("timeline", event.target.value)}
                      >
                        <option value="">Choose a timeline</option>
                        <option>As soon as practical</option>
                        <option>Within 1 month</option>
                        <option>Within 2–3 months</option>
                        <option>More than 3 months</option>
                        <option>Flexible</option>
                      </select>
                    )}
                  </StandardField>
                </div>
                <p className="form-upload-note">
                  Have a logo or reference file? You can share it securely when we reply.
                  Public file uploads are not enabled on this form.
                </p>
              </div>
            </details>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-company-website">Company website</label>
              <input
                id="contact-company-website"
                tabIndex="-1"
                autoComplete="off"
                value={form._hp}
                onChange={(event) => setField("_hp", event.target.value)}
              />
            </div>

            <div className="consent-field">
              <input
                id="contact-consent"
                type="checkbox"
                checked={form.consent}
                onChange={(event) => setField("consent", event.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              />
              <label htmlFor="contact-consent">
                MSPixelPulse may contact me about this request using the details I provided.
              </label>
            </div>
            {errors.consent && (
              <p id="contact-consent-error" className="form-error">{errors.consent}</p>
            )}

            <Button className="form-submit" size="lg" disabled={submitting} type="submit">
              <LuSend className="h-5 w-5" aria-hidden="true" />
              {submitting ? "Sending…" : pageCopy.button}
            </Button>

            {status.message && (
              <div
                role={status.type === "error" ? "alert" : "status"}
                aria-live={status.type === "error" ? "assertive" : "polite"}
                className={`form-status form-status-${status.type}`}
              >
                {status.message}
              </div>
            )}
          </form>

          <aside className="contact-side-card">
            <ContactPhotoSlot />
            <h2>{demoMode ? "What happens next" : "How we’ll respond"}</h2>
            <ul>
              {demoMode ? (
                <>
                  <li>We review your business idea and the details you shared.</li>
                  <li>We contact you if we need a little more information.</li>
                  <li>We prepare a visual direction for planning and review.</li>
                  <li>You decide whether you want to discuss a paid project.</li>
                </>
              ) : (
                <>
                  <li>We review your project details and reply by email.</li>
                  <li>We clarify the scope before recommending a plan.</li>
                  <li>If the project moves forward, we explain the next steps clearly.</li>
                  <li>We work online-first with clients in Toronto, Brampton, Mississauga, the GTA and across Canada, so there is no office visit to arrange.</li>
                </>
              )}
            </ul>
            <div className="contact-side-links">
              <SocialContactLinks variant="list" />
            </div>
          </aside>
        </div>

        <TrustPoints placement="contact" />

        <div className="contact-project-cta">
          <div className="contact-project-copy">
            <h2 style={{ color: "#ffffff" }}>Prefer a conversation?</h2>
            <p>Use the contact option that feels easiest for you.</p>
          </div>
          <div className="contact-project-actions">
            <ContactActions
              showMessage
              className="contact-project-link-grid"
              analyticsPlacement="contact_conversation"
              whatsappLabel="Chat on WhatsApp"
              message="Hi MSPixelPulse, I would like to discuss a website project."
            />
            <a
              className="btn btn-glass"
              href="https://calendly.com/mspixelpulse/30min"
              target="_blank"
              rel="noreferrer"
              data-analytics-placement="contact_conversation"
            >
              <LuCalendar className="h-5 w-5" aria-hidden="true" />
              Book appointment
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

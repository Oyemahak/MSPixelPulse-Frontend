import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  LuArrowDown,
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuSend,
  LuShieldCheck,
  LuSparkles,
  LuUserCheck,
  LuX,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import { FloatingField, StandardField } from "@/components/ui/FormField.jsx";
import Button from "@/components/ui/Button.jsx";
import Meta from "@/components/Meta.jsx";
import ContactActions from "@/components/ContactActions.jsx";
import VideoPlayer from "@/components/public/VideoPlayer.jsx";
import HumanPhoto from "@/components/public/HumanPhoto.jsx";
import { sitePhotos } from "@/data/sitePhotos.js";
import { API_BASE } from "@/lib/api.js";
import { formatLeadAttribution, trackEvent } from "@/lib/analytics.js";
import { applyProjectImageFallback } from "@/lib/projectImageFallback.js";
import { seoPages } from "@/data/seoPages.js";
import { publishedProjects } from "@/data/projects.js";
import { servicePages } from "@/data/servicePages.js";
import { freeDemoPromoVideo } from "@/data/media.js";
import {
  freeDemoFaqs,
  freeDemoIncluded,
  freeDemoIndustries,
  freeDemoNotIncluded,
  freeDemoSteps,
  freeDemoStyles,
} from "@/data/freeDemo.js";
import { useScrollReveal } from "@/hooks/useScrollReveal.js";
import "@/styles/growth-services.css";
import { mockupImageProps } from "@/lib/projectImage.js";

const exampleSlugs = [
  "wedding-and-events",
  "savora-kitchen-table",
  "aurel-frame",
  "northstar-home-services",
];

// Optional extras a demo visitor can mention. Only the message text changes:
// the lead's service stays "Free website demo".
const demoInterests = ["google-ads-management", "social-media-management"]
  .map((slug) => servicePages.find((service) => service.slug === slug))
  .filter(Boolean)
  .map((service) => ({ slug: service.slug, label: service.shortName }));

const emptyForm = {
  interests: [],
  businessName: "",
  name: "",
  email: "",
  phone: "",
  industry: "",
  currentUrl: "",
  style: "",
  objectives: "",
  notes: "",
  consent: false,
  _hp: "",
};

// Only short, plain reference values are accepted from the query string.
const cleanParam = (value) => String(value || "").replace(/[^\w\s&/,.:'-]/g, "").trim().slice(0, 80);

export default function FreeWebsiteDemo() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);
  const [searchParams] = useSearchParams();
  const requestedIndustry = cleanParam(searchParams.get("industry"));
  const requestedService = cleanParam(searchParams.get("service"));
  const reference = cleanParam(searchParams.get("ref"));
  const matchedIndustry = freeDemoIndustries.find(
    (item) => item.toLowerCase() === requestedIndustry.toLowerCase(),
  );

  const [form, setForm] = useState(() => ({
    ...emptyForm,
    industry: matchedIndustry || (requestedIndustry ? "Other" : ""),
    notes: requestedIndustry && !matchedIndustry ? `Industry: ${requestedIndustry}` : "",
    interests: demoInterests.filter((item) => item.slug === requestedService).map((item) => item.label),
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const started = useRef(false);

  const examples = exampleSlugs
    .map((slug) => publishedProjects.find((project) => (project.slug || project.id) === slug))
    .filter(Boolean);

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: "" }));
  }

  function toggleInterest(label, checked) {
    setForm((current) => ({
      ...current,
      interests: checked
        ? [...current.interests.filter((item) => item !== label), label]
        : current.interests.filter((item) => item !== label),
    }));
  }

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { form_name: "free_website_demo" });
  }

  function validate() {
    const next = {};
    if (!form.businessName.trim()) next.businessName = "Please enter your business name.";
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.industry) next.industry = "Please choose the closest industry.";
    if (!form.objectives.trim()) next.objectives = "Please tell us what the website should help you achieve.";
    if (!form.consent) next.consent = "Please confirm that we may contact you about this request.";
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) document.getElementById(`demo-${firstInvalid}`)?.focus();
    return !firstInvalid;
  }

  async function submit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    if (!validate()) return;

    const inquiryType = "Free Website Demo Request";
    const message = [
      `Inquiry type: ${inquiryType}`,
      `Business name: ${form.businessName.trim()}`,
      `Industry: ${form.industry}`,
      `Existing website: ${form.currentUrl.trim() || "Not provided"}`,
      `Preferred style: ${form.style || "Not specified"}`,
      `Website objectives: ${form.objectives.trim()}`,
      `Additional information: ${form.notes.trim() || "Not provided"}`,
      ...(form.interests.length ? [`Also interested in: ${form.interests.join(", ")}`] : []),
      ...(requestedService ? [`Related service: ${requestedService}`] : []),
      ...(reference ? [`Requested from: ${reference}`] : []),
      "Consent to contact: Confirmed",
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
          service: "Free website demo",
          source: "free-website-demo",
          sourceTitle: reference || "Free website demo page",
          sourceSlug: reference,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "/free-website-demo",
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
        message: `Thank you. Your free website demo request has arrived.${
          data?.confirmationEmailStatus === "sent" ? " A confirmation email is on its way to your inbox." : ""
        } We will review the details and contact you about the next step.`,
      });
      setForm(emptyForm);
      setErrors({});
      trackEvent("generate_lead", { lead_type: "free_demo", form_source: "free_website_demo_page" });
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
    <div ref={rootRef} className="hx-demo-page">
      <Meta {...seoPages.freeWebsiteDemo} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hx-lp-hero" aria-labelledby="demo-hero-title">
        <Container>
          <div className="hx-lp-hero-grid">
            <div className="hx-lp-hero-copy">
              <p className="hx-eyebrow"><LuSparkles aria-hidden="true" /> Free website demo</p>
              <h1 id="demo-hero-title">See your new website before you pay for it.</h1>
              <p className="hx-lp-lead">
                Tell us about your business and we will design a personalized home-page concept for you to review.
                It is free, there is no obligation, and you do not need an account.
              </p>
              <ul className="hx-lp-points">
                <li><LuCheck aria-hidden="true" /> <span>Free to review, with no card required</span></li>
                <li><LuUserCheck aria-hidden="true" /> <span>Every request is read by a person</span></li>
                <li><LuShieldCheck aria-hidden="true" /> <span>Nothing is published without your approval</span></li>
              </ul>
              <div className="hx-inline-actions">
                <a
                  className="btn btn-primary btn-lg"
                  href="#request"
                  data-analytics-cta="request_free_demo"
                  data-analytics-placement="demo_page_hero"
                >
                  Request my free demo
                  <LuArrowDown aria-hidden="true" />
                </a>
                <a className="hx-text-link" href="#how-it-works">How it works <LuArrowRight aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hx-lp-hero-visual">
              {freeDemoPromoVideo ? (
                <VideoPlayer {...freeDemoPromoVideo} />
              ) : (
                <figure className="hx-lp-photo">
                  <img
                    src="/hero/mspixelpulse-web-design-collaboration-1080.webp"
                    srcSet="/hero/mspixelpulse-web-design-collaboration-720.webp 720w, /hero/mspixelpulse-web-design-collaboration-1080.webp 1080w"
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    alt="Two people reviewing a website design together on a laptop"
                    width="1080"
                    height="720"
                    decoding="async"
                    fetchPriority="high"
                  />
                </figure>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Examples ─────────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--tight" aria-labelledby="demo-examples-title">
        <Container>
          <header className="hx-heading">
            <p className="hx-eyebrow">Examples</p>
            <h2 id="demo-examples-title">Concept websites we have designed.</h2>
            <p>These are MSPixelPulse concept and demonstration websites, not client projects. Your demo is designed around your own business.</p>
          </header>
          <div className="hx-examples">
            {examples.map((project) => (
              <Link key={project.slug || project.id} to={`/projects/${project.slug || project.id}`} className="hx-example">
                <img
                  src={project.thumb}
                  {...mockupImageProps(project.thumb, "(min-width: 960px) 25vw, (min-width: 600px) 46vw, 92vw")}
                  alt={project.imageAlt || `${project.title} concept website preview`}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                  onError={(event) => applyProjectImageFallback(event, project.title)}
                />
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.industry} · {project.label}</small>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── What is included ─────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" aria-labelledby="demo-included-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">The offer, clearly</p>
            <h2 id="demo-included-title">What the free demo includes, and what it does not.</h2>
            <p>The demo is a planning concept that helps you decide. A complete website is a separate, quoted project.</p>
          </header>
          <div className="hx-compare">
            <article className="hx-compare-col hx-compare-col--after">
              <h3>Included, free</h3>
              <ul>
                {freeDemoIncluded.map((item) => (
                  <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
            </article>
            <article className="hx-compare-col hx-compare-col--before">
              <h3>Not included</h3>
              <ul>
                {freeDemoNotIncluded.map((item) => (
                  <li key={item}><LuX aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
              <p className="hx-compare-note">
                These are part of a paid website project. <Link to="/pricing">See published starting prices</Link>
              </p>
            </article>
          </div>
          <p className="hx-center-link">
            <Link to="/blog/lead-magnet-vs-free-consultation-website">
              When a demo is the right offer <LuArrowRight aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section data-reveal className="hx-section" id="how-it-works" aria-labelledby="demo-steps-title">
        <Container>
          <header className="hx-heading hx-heading--center">
            <p className="hx-eyebrow">How it works</p>
            <h2 id="demo-steps-title">Four steps, no pressure.</h2>
          </header>
          <ol className="hx-steps">
            {freeDemoSteps.map((step, index) => (
              <li key={step.title}>
                <span className="hx-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <TrustPoints placement="freeDemo" />
        </Container>
      </section>

      {/* ── Request form ─────────────────────────────────────── */}
      <section data-reveal className="hx-section hx-section--band" id="request" aria-labelledby="demo-form-title">
        <Container>
          <div className="hx-lp-form-grid">
            <div className="hx-heading">
              <p className="hx-eyebrow">Request your demo</p>
              <h2 id="demo-form-title">Tell us about your business.</h2>
              <p>It takes about three minutes. Share what you know; we will ask if we need anything else.</p>
              <ul className="hx-checks">
                <li><LuCheck aria-hidden="true" /> <span>You receive an email confirming that your request arrived</span></li>
                <li><LuCheck aria-hidden="true" /> <span>We review it and reply about timing and next steps</span></li>
                <li><LuCheck aria-hidden="true" /> <span>You decide whether to continue once you have seen the concept</span></li>
              </ul>
              <p className="hx-form-privacy">
                Your details are used only to prepare and discuss this request. Read our <Link to="/privacy">privacy policy</Link>.
              </p>
              <HumanPhoto photo={sitePhotos.reviewingWebsite} className="hp-photo--demo-form" sizes="(min-width: 1280px) 30rem, 38vw" />
            </div>

            <form className="contact-form-panel hx-lp-form" onSubmit={submit} onFocus={markStarted} noValidate>
              <div className="form-grid-2">
                <FloatingField
                  id="demo-businessName"
                  label="Business name"
                  autoComplete="organization"
                  value={form.businessName}
                  onChange={(event) => setField("businessName", event.target.value)}
                  error={errors.businessName}
                  required
                />
                <FloatingField
                  id="demo-name"
                  label="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setField("name", event.target.value)}
                  error={errors.name}
                  required
                />
              </div>
              <div className="form-grid-2">
                <FloatingField
                  id="demo-email"
                  label="Email address"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setField("email", event.target.value)}
                  error={errors.email}
                  required
                />
                <FloatingField
                  id="demo-phone"
                  label="Phone number"
                  optional
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => setField("phone", event.target.value)}
                />
              </div>
              <div className="form-grid-2">
                <StandardField id="demo-industry" label="Industry" error={errors.industry}>
                  {(id, aria) => (
                    <select
                      {...aria}
                      id={id}
                      className="form-control"
                      value={form.industry}
                      onChange={(event) => setField("industry", event.target.value)}
                      required
                    >
                      <option value="">Choose the closest match</option>
                      {freeDemoIndustries.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  )}
                </StandardField>
                <StandardField id="demo-style" label="Preferred style" optional>
                  {(id, aria) => (
                    <select
                      {...aria}
                      id={id}
                      className="form-control"
                      value={form.style}
                      onChange={(event) => setField("style", event.target.value)}
                    >
                      <option value="">Choose a style</option>
                      {freeDemoStyles.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  )}
                </StandardField>
              </div>
              <FloatingField
                id="demo-currentUrl"
                label="Current website"
                optional
                type="url"
                inputMode="url"
                autoComplete="url"
                value={form.currentUrl}
                onChange={(event) => setField("currentUrl", event.target.value)}
              />
              <FloatingField
                id="demo-objectives"
                as="textarea"
                label="Your website goals"
                rows={4}
                hint="What should the website help you achieve? For example: more inquiries, online bookings, clearer services, or replacing an outdated site."
                value={form.objectives}
                onChange={(event) => setField("objectives", event.target.value)}
                error={errors.objectives}
                required
              />
              <fieldset className="hx-interest">
                <legend>Also interested in <small>(optional)</small></legend>
                <div className="hx-interest-options">
                  {demoInterests.map((item) => (
                    <div key={item.slug} className="consent-field">
                      <input
                        id={`demo-interest-${item.slug}`}
                        type="checkbox"
                        checked={form.interests.includes(item.label)}
                        onChange={(event) => toggleInterest(item.label, event.target.checked)}
                      />
                      <label htmlFor={`demo-interest-${item.slug}`}>{item.label}</label>
                    </div>
                  ))}
                </div>
                <p className="hx-interest-note">
                  We will cover these in our reply. They are priced on request, and the demo itself stays free.
                </p>
              </fieldset>
              <FloatingField
                id="demo-notes"
                as="textarea"
                label="Other details"
                optional
                rows={3}
                value={form.notes}
                onChange={(event) => setField("notes", event.target.value)}
              />

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="demo-company-website">Company website</label>
                <input
                  id="demo-company-website"
                  tabIndex="-1"
                  autoComplete="off"
                  value={form._hp}
                  onChange={(event) => setField("_hp", event.target.value)}
                />
              </div>

              <div className="consent-field">
                <input
                  id="demo-consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) => setField("consent", event.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "demo-consent-error" : undefined}
                />
                <label htmlFor="demo-consent">
                  MSPixelPulse may contact me about this request using the details I provided.
                </label>
              </div>
              {errors.consent && <p id="demo-consent-error" className="form-error">{errors.consent}</p>}

              <Button className="form-submit" size="lg" disabled={submitting} type="submit">
                <LuSend className="h-5 w-5" aria-hidden="true" />
                {submitting ? "Sending…" : "Request my free demo"}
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
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="demo-faq-title">
        <Container>
          <div className="hx-faq">
            <header className="hx-heading">
              <p className="hx-eyebrow">Questions</p>
              <h2 id="demo-faq-title">Free website demo questions.</h2>
              <p>Prefer to talk first? Use the option that is easiest for you.</p>
              <ContactActions
                analyticsPlacement="demo_page_faq"
                message="Hi MSPixelPulse, I have a question about the free website demo."
              />
            </header>
            <div className="hx-faq-list">
              {freeDemoFaqs.map((item) => (
                <details key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <LuChevronDown aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

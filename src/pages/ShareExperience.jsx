// src/pages/ShareExperience.jsx
//
// Unlisted, noindex page where a client can send a testimonial. The link is
// shared by MSPixelPulse directly; nothing links here from the public site.
// A submission is stored as pending and is never public until an
// administrator approves it.
import { useState } from "react";
import { LuCircleCheck, LuSend } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Button from "@/components/ui/Button.jsx";
import { FloatingField } from "@/components/ui/FormField.jsx";
import Meta from "@/components/Meta.jsx";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import { seoPages } from "@/data/seoPages.js";
import { testimonials } from "@/lib/api.js";
import "@/styles/testimonials.css";

const TESTIMONIAL_CONSENT_LABEL =
  "MSPixelPulse may publish this testimonial with my name and business on its website and marketing";

const LIMITS = {
  name: { min: 2, max: 120 },
  roleBusiness: { min: 2, max: 160 },
  project: { max: 160 },
  text: { min: 20, max: 1200 },
};

const emptyForm = { name: "", roleBusiness: "", project: "", text: "", consent: false, _hp: "" };

export default function ShareExperience() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < LIMITS.name.min) next.name = "Please enter your name.";
    if (form.roleBusiness.trim().length < LIMITS.roleBusiness.min) next.roleBusiness = "Please enter your role or business name.";
    const length = form.text.trim().length;
    if (length < LIMITS.text.min) next.text = `Please write at least ${LIMITS.text.min} characters about your experience.`;
    else if (length > LIMITS.text.max) next.text = `Please keep your testimonial to ${LIMITS.text.max} characters or fewer.`;
    if (!form.consent) next.consent = "Please tick the box to confirm we may publish your testimonial.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event) {
    event.preventDefault();
    setFailure("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await testimonials.submit({
        name: form.name.trim(),
        roleBusiness: form.roleBusiness.trim(),
        project: form.project.trim(),
        text: form.text.trim(),
        consent: form.consent === true,
        _hp: form._hp,
      });
      setSent(true);
      setForm(emptyForm);
    } catch (error) {
      const networkFailure = error instanceof TypeError || /failed to fetch|load failed|networkerror/i.test(error?.message || "");
      if (networkFailure) {
        setFailure("We could not reach our server, so your testimonial was not sent. Please try again in a moment, or email info@mspixelpulse.com.");
      } else if (error?.status === 429) {
        setFailure("That was a few attempts in a short time. Please wait a little while and try again.");
      } else if (error?.status === 404) {
        setFailure("This form is not available right now. Please email your testimonial to info@mspixelpulse.com.");
      } else {
        setFailure(error?.message || "Something went wrong and your testimonial was not sent. Please try again, or email info@mspixelpulse.com.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  const remaining = LIMITS.text.max - form.text.length;

  return (
    <section className="section contact-page share-experience-page">
      <Container>
        <Meta {...seoPages.shareExperience} />

        <PageHero
          eyebrow="For MSPixelPulse clients"
          title="Share your experience"
          description="A few honest sentences about working with us help other business owners decide. Write it in your own words; there is no script."
        />

        <div className="contact-layout">
          {sent ? (
            <div className="contact-form-panel share-experience-done" role="status" aria-live="polite" tabIndex="-1">
              <span className="share-experience-done-icon" aria-hidden="true"><LuCircleCheck /></span>
              <h2>Thank you. We received your testimonial.</h2>
              <p>
                We will read it before anything is published. It appears on our website only after we approve it,
                and only because you gave permission.
              </p>
              <p>
                Changed your mind, or want something corrected or removed? Email{" "}
                <a className="subtle-link" href="mailto:info@mspixelpulse.com">info@mspixelpulse.com</a> at any time.
              </p>
            </div>
          ) : (
            <form className="contact-form-panel" onSubmit={submit} noValidate>
              <div className="form-grid-2">
                <FloatingField
                  id="testimonial-name"
                  label="Your name"
                  autoComplete="name"
                  maxLength={LIMITS.name.max}
                  value={form.name}
                  onChange={(event) => setField("name", event.target.value)}
                  error={errors.name}
                  required
                />
                <FloatingField
                  id="testimonial-role"
                  label="Your role and business"
                  autoComplete="organization"
                  maxLength={LIMITS.roleBusiness.max}
                  hint="For example: Owner, Example Bakery"
                  value={form.roleBusiness}
                  onChange={(event) => setField("roleBusiness", event.target.value)}
                  error={errors.roleBusiness}
                  required
                />
              </div>

              <FloatingField
                id="testimonial-project"
                label="Project we worked on"
                optional
                maxLength={LIMITS.project.max}
                hint="For example: New website, online store, or redesign"
                value={form.project}
                onChange={(event) => setField("project", event.target.value)}
              />

              <FloatingField
                id="testimonial-text"
                as="textarea"
                label="Your testimonial"
                rows={7}
                maxLength={LIMITS.text.max}
                hint="What was it like working with us, and what changed for your business?"
                aria-describedby="testimonial-text-counter"
                value={form.text}
                onChange={(event) => setField("text", event.target.value)}
                error={errors.text}
                required
              />
              <p id="testimonial-text-counter" className="share-experience-counter">
                {remaining} of {LIMITS.text.max} characters left
              </p>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="testimonial-company-website">Company website</label>
                <input
                  id="testimonial-company-website"
                  tabIndex="-1"
                  autoComplete="off"
                  value={form._hp}
                  onChange={(event) => setField("_hp", event.target.value)}
                />
              </div>

              <div>
                <div className="consent-field">
                  <input
                    id="testimonial-consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={(event) => setField("consent", event.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "testimonial-consent-error testimonial-consent-note" : "testimonial-consent-note"}
                  />
                  <label htmlFor="testimonial-consent">{TESTIMONIAL_CONSENT_LABEL}.</label>
                </div>
                <p id="testimonial-consent-note" className="share-experience-consent-note">
                  We may correct typos or shorten it for space, without changing what you meant. You can ask us to remove it at any time.
                </p>
              </div>
              {errors.consent && (
                <p id="testimonial-consent-error" className="form-error">{errors.consent}</p>
              )}

              <Button className="form-submit" size="lg" disabled={submitting} type="submit">
                <LuSend className="h-5 w-5" aria-hidden="true" />
                {submitting ? "Sending…" : "Send my testimonial"}
              </Button>

              {failure && (
                <div role="alert" aria-live="assertive" className="form-status form-status-error">
                  {failure}
                </div>
              )}
            </form>
          )}

          <aside className="contact-side-card">
            <h2>What happens next</h2>
            <ul>
              <li>We read your testimonial. Nothing is published automatically.</li>
              <li>If we publish it, it appears with the name and business you entered above.</li>
              <li>We do not ask for a star rating and we do not show a combined score.</li>
              <li>You can ask us to edit or remove it at any time by email.</li>
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}

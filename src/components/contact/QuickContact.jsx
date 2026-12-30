import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import { LuChevronDown, LuCircleCheck, LuSend, LuX } from "react-icons/lu";
import Button from "@/components/ui/Button.jsx";
import { API_BASE } from "@/lib/api.js";
import { formatLeadAttribution, getLeadAttribution, trackEvent } from "@/lib/analytics.js";
import { fieldErrorType, requestErrorType } from "@/lib/analyticsEvents.js";
import {
  CONTACT_METHODS,
  QUICK_CONTACT_LIMITS,
  QuickContactError,
  isValidEmail,
  isValidPhone,
  leadEventParams,
  quickContactMessages,
  submitQuickContact,
  suggestedContactMethod,
  validateQuickContact,
} from "@/lib/quickContact.js";
import "./QuickContact.css";

const emptyValues = { email: "", phone: "", name: "", message: "", _hp: "" };

/**
 * The short contact form used across the public site: an email address or a
 * phone number (one is enough), how the visitor prefers to be reached, and an
 * optional name and message behind a disclosure.
 *
 * Props
 * - interest: id of the service, package, plan or offer (e.g. "google-ads-starter")
 * - interestLabel: readable name of that interest (e.g. "Google Ads Starter")
 * - service / packageKey: stored lead fields (default: interestLabel / "")
 * - onClearInterest: when given with interestLabel, shows a removable
 *   "You're asking about" chip
 * - source: form id, sent as the lead source and the GA4 form_source
 *   (e.g. "contact_page"); leadSource overrides the stored source only
 * - leadType: GA4 lead_type (e.g. "free_demo"); inquiryType: stored inquiry type
 * - heading, headingLevel (2), headingId, description, submitLabel, reassurance
 * - hint: the line under "How can we reach you?"
 * - variant: "inline" (default, full panel) or "compact" (tighter, for bands)
 * - extraLines: extra plain-text lines added to the stored message
 * - idPrefix: stable prefix for element ids (default: generated)
 */
export default function QuickContact({
  interest = "",
  interestLabel = "",
  service = "",
  packageKey = "",
  onClearInterest,
  source = "quick_contact",
  leadSource = "",
  leadType = "quick_contact",
  inquiryType = "Quick Contact",
  sourceTitle = "",
  sourceSlug = "",
  heading = "",
  headingLevel = 2,
  headingId,
  description = "",
  hint = "Leave your email or phone number — whichever you prefer.",
  submitLabel = "Send",
  reassurance = "",
  variant = "inline",
  extraLines,
  idPrefix,
  className = "",
  successHeading = quickContactMessages.successHeading,
  successText = quickContactMessages.successText,
  onSuccess,
}) {
  const generated = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = idPrefix || `qc-${generated}`;
  const Heading = `h${Math.min(Math.max(Number(headingLevel) || 2, 2), 4)}`;
  const titleId = headingId || `${p}-title`;

  const [values, setValues] = useState(emptyValues);
  const [chosenMethod, setChosenMethod] = useState("");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [sent, setSent] = useState(false);
  const started = useRef(false);
  const successRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const methodRef = useRef(null);

  const method = suggestedContactMethod(values, chosenMethod);

  useEffect(() => {
    // First-touch attribution is kept for the session from the first page view.
    getLeadAttribution();
  }, []);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("contact_form_start", formEvent());
  }

  // The same two values as generate_lead, so starts, failures and enquiries compare.
  function formEvent() {
    const { lead_type, form_source } = leadEventParams({ leadType, formSource: source });
    return { lead_type, form_source };
  }

  function trackFormError(errorType) {
    if (errorType) trackEvent("contact_form_error", { ...formEvent(), error_type: errorType });
  }

  function setField(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
    setRequestError("");
    setErrors((current) => {
      if (!current[key] && !current.contact && !current.preferredContact) return current;
      const next = { ...current, [key]: "" };
      if (key === "email" || key === "phone") {
        next.contact = "";
        next.preferredContact = "";
      }
      return next;
    });
  }

  function checkOnBlur(key) {
    const value = values[key].trim();
    if (!value) return;
    const valid = key === "email" ? isValidEmail(value) : isValidPhone(value);
    if (!valid) {
      setErrors((current) => ({
        ...current,
        [key]: key === "email" ? quickContactMessages.emailInvalid : quickContactMessages.phoneInvalid,
      }));
    }
  }

  function chooseMethod(value) {
    setChosenMethod(value);
    setErrors((current) => (current.preferredContact ? { ...current, preferredContact: "" } : current));
  }

  function showErrors(next) {
    // Render the messages first: they move the fields down the page.
    flushSync(() => setErrors(next));
    let field = null;
    if (next.contact || next.email) field = emailRef.current;
    else if (next.phone) field = phoneRef.current;
    else if (next.preferredContact) field = methodRef.current?.querySelector("input:checked, input");
    if (!field) return;
    field.focus();
    // Browsers skip scrolling when part of the field already shows, which can
    // leave it under the sticky header.
    const headerSpace = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (field.getBoundingClientRect().top < headerSpace) field.scrollIntoView({ block: "center" });
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    setRequestError("");
    const formValues = { ...values, preferredContact: method };
    const validation = validateQuickContact(formValues);
    if (Object.keys(validation).length) {
      showErrors(validation);
      trackFormError(fieldErrorType(validation));
      return;
    }

    setSending(true);
    try {
      const attribution = getLeadAttribution();
      const result = await submitQuickContact({
        values: formValues,
        context: {
          inquiryType,
          interest,
          interestLabel,
          service: service || interestLabel,
          package: packageKey,
          source: leadSource || source,
          sourceTitle: sourceTitle || interestLabel || inquiryType,
          sourceSlug,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
          extraLines,
        },
        attribution,
        attributionLines: formatLeadAttribution(attribution),
        analytics: { leadType, formSource: source },
        apiBase: API_BASE,
        fetchImpl: (...args) => fetch(...args),
        track: trackEvent,
      });
      if (!result.ok) {
        showErrors(result.errors);
        return;
      }
      setErrors({});
      setValues(emptyValues);
      setSent(true);
      onSuccess?.(result);
    } catch (error) {
      trackFormError(requestErrorType(error?.kind));
      if (error instanceof QuickContactError && error.kind === "validation" && error.field) {
        // The server named the field it rejected: show the message there.
        showErrors({ [error.field]: error.message });
      } else {
        setRequestError(error instanceof QuickContactError ? error.message : quickContactMessages.generic);
      }
    } finally {
      setSending(false);
    }
  }

  const rootClass = `qc qc--${variant === "compact" ? "compact" : "inline"} ${className}`.trim();

  if (sent) {
    return (
      <div className={`${rootClass} qc--sent`} role="status" aria-live="polite">
        <LuCircleCheck className="qc-success-icon" aria-hidden="true" />
        <Heading ref={successRef} className="qc-success-title" tabIndex={-1}>{successHeading}</Heading>
        <p className="qc-success-text">{successText}</p>
      </div>
    );
  }

  const groupErrorId = `${p}-contact-error`;
  const emailErrorId = `${p}-email-error`;
  const phoneErrorId = `${p}-phone-error`;
  const methodErrorId = `${p}-method-error`;
  const hintId = `${p}-reach-hint`;
  const describe = (...ids) => ids.filter(Boolean).join(" ") || undefined;

  return (
    <form
      className={rootClass}
      onSubmit={submit}
      onFocus={markStarted}
      noValidate
      aria-labelledby={heading ? titleId : undefined}
      aria-label={heading ? undefined : "Contact MSPixelPulse"}
      aria-busy={sending || undefined}
    >
      {heading ? <Heading id={titleId} className="qc-title">{heading}</Heading> : null}
      {description ? <p className="qc-description">{description}</p> : null}

      {interestLabel && onClearInterest ? (
        <p className="qc-interest">
          <span className="qc-interest-text">
            <span className="qc-interest-label">You're asking about:</span> <strong>{interestLabel}</strong>
          </span>
          <button
            type="button"
            className="qc-interest-clear"
            onClick={onClearInterest}
            aria-label={`Remove ${interestLabel} from your message`}
          >
            <LuX aria-hidden="true" />
          </button>
        </p>
      ) : null}

      <fieldset className="qc-group" aria-describedby={describe(hintId, errors.contact && groupErrorId)}>
        <legend className="qc-legend">How can we reach you?</legend>
        <p id={hintId} className="qc-hint">{hint}</p>
        <div className="qc-pair">
          <div className="qc-field">
            <label htmlFor={`${p}-email`}>Email</label>
            <input
              ref={emailRef}
              id={`${p}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={QUICK_CONTACT_LIMITS.email}
              className="form-control"
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              onBlur={() => checkOnBlur("email")}
              aria-invalid={Boolean(errors.email || errors.contact) || undefined}
              aria-describedby={describe(errors.contact && groupErrorId, errors.email && emailErrorId)}
            />
            {errors.email ? <p id={emailErrorId} className="form-error">{errors.email}</p> : null}
          </div>
          <div className="qc-field">
            <label htmlFor={`${p}-phone`}>Phone</label>
            <input
              ref={phoneRef}
              id={`${p}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={QUICK_CONTACT_LIMITS.phone}
              className="form-control"
              value={values.phone}
              onChange={(event) => setField("phone", event.target.value)}
              onBlur={() => checkOnBlur("phone")}
              aria-invalid={Boolean(errors.phone || errors.contact) || undefined}
              aria-describedby={describe(errors.contact && groupErrorId, errors.phone && phoneErrorId)}
            />
            {errors.phone ? <p id={phoneErrorId} className="form-error">{errors.phone}</p> : null}
          </div>
        </div>
        {errors.contact ? <p id={groupErrorId} className="form-error qc-group-error">{errors.contact}</p> : null}
      </fieldset>

      <fieldset
        ref={methodRef}
        className="qc-methods"
        aria-describedby={errors.preferredContact ? methodErrorId : undefined}
      >
        <legend className="qc-legend qc-legend--small">Best way to reach you</legend>
        <div className="qc-method-options">
          {CONTACT_METHODS.map((option) => (
            <label key={option.value} className="qc-method">
              <input
                type="radio"
                name={`${p}-method`}
                value={option.value}
                checked={method === option.value}
                onChange={() => chooseMethod(option.value)}
                aria-invalid={Boolean(errors.preferredContact) || undefined}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {errors.preferredContact ? <p id={methodErrorId} className="form-error">{errors.preferredContact}</p> : null}
      </fieldset>

      <details className="form-details qc-details">
        <summary>
          <span>Add more details <small>(optional)</small></span>
          <LuChevronDown aria-hidden="true" />
        </summary>
        <div className="form-details-content">
          <div className="qc-field">
            <label htmlFor={`${p}-name`}>Name <span className="qc-optional">(optional)</span></label>
            <input
              id={`${p}-name`}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={QUICK_CONTACT_LIMITS.name}
              className="form-control"
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
            />
          </div>
          <div className="qc-field">
            <label htmlFor={`${p}-message`}>Message <span className="qc-optional">(optional)</span></label>
            <textarea
              id={`${p}-message`}
              name="message"
              rows={4}
              maxLength={QUICK_CONTACT_LIMITS.message}
              className="form-control"
              value={values.message}
              onChange={(event) => setField("message", event.target.value)}
            />
          </div>
        </div>
      </details>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${p}-hp`}>Leave this field empty</label>
        <input
          id={`${p}-hp`}
          name="_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values._hp}
          onChange={(event) => setField("_hp", event.target.value)}
        />
      </div>

      <div className="qc-actions">
        <Button className="form-submit qc-submit" size="lg" type="submit" disabled={sending}>
          <LuSend aria-hidden="true" />
          {sending ? "Sending…" : submitLabel}
        </Button>
        {reassurance ? <p className="qc-reassurance">{reassurance}</p> : null}
      </div>

      {requestError ? (
        <p className="form-status form-status-error qc-request-error" role="alert">{requestError}</p>
      ) : null}

      <p className="qc-privacy">
        We use your details only to reply to you. <Link to="/privacy">Privacy policy</Link>
      </p>
    </form>
  );
}

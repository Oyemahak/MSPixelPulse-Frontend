import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuCalendar, LuClipboardCheck } from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import Meta from "@/components/Meta.jsx";
import { seoPages } from "@/data/seoPages.js";
import ContactActions from "@/components/ContactActions.jsx";
import SocialContactLinks from "@/components/SocialContactLinks.jsx";
import QuickContact from "@/components/contact/QuickContact.jsx";
import { PageHero } from "@/components/public/PublicPageHeader.jsx";
import { interestFromSearchParams } from "@/lib/contactInterest.js";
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

// Only short, plain reference values are accepted from the query string.
const cleanParam = (value) => String(value || "").replace(/[^\w\s&/,.:'-]/g, "").trim().slice(0, 80);

// Query parameters that only describe the interest; removed when the visitor
// clears the "You're asking about" chip.
const interestParams = ["interest", "service", "package", "tier"];

export default function Contact() {
  const [searchParams, setSearchParams] = useSearchParams();
  const builderMode = searchParams.get("inquiry") === "builder";
  const article = cleanParam(searchParams.get("article"));
  const location = cleanParam(searchParams.get("location"));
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
  // What the visitor is asking about (?interest=, or the older ?service=,
  // ?package= and ?tier= links). Labels come from the catalogues only.
  const interest = useMemo(() => interestFromSearchParams(searchParams), [searchParams]);

  function clearInterest() {
    const next = new URLSearchParams(searchParams);
    interestParams.forEach((key) => next.delete(key));
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  const extraLines = [
    ...(builderSummary ? ["", "Pricing builder summary:", ...builderSummary.lines] : []),
    ...(article ? [`Article: ${article}`] : []),
    ...(location ? [`Location page: ${location}`] : []),
  ];

  const formProps = builderSummary
    ? {
        interest: "plan-builder",
        interestLabel: builderSummary.service.label,
        service: builderSummary.service.label,
        source: "pricing_plan_builder",
        leadSource: "pricing-plan-builder",
        leadType: "quote_request",
        inquiryType: "Website Plan Builder Quote Request",
        submitLabel: "Send My Plan",
      }
    : {
        interest: interest?.id || "",
        interestLabel: interest?.label || "",
        service: interest?.service || "",
        packageKey: interest?.package || "",
        onClearInterest: interest ? clearInterest : undefined,
        source: "contact_page",
        leadSource: "contact-page",
        leadType: interest?.kind === "package" || interest?.kind === "plan" ? "quote_request" : "project_inquiry",
        inquiryType: interest?.kind === "package" || interest?.kind === "plan" ? "Package Inquiry" : "Website Project Inquiry",
        submitLabel: "Get in Touch",
      };

  return (
    <section className="section contact-page">
      <Container>
        <Meta {...seoPages.contact} canonical="/contact" />

        <PageHero
          eyebrow="Contact"
          title="Tell us about your project"
          description="Leave your email or phone number and we will get in touch, learn about your business and recommend a clear next step. That is all we need to start."
        />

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
          <QuickContact
            {...formProps}
            idPrefix="contact"
            className="contact-quick-form"
            heading="Start a conversation"
            description="No forms to fill in. Share a way to reach you, and add details only if you want to."
            sourceSlug={article}
            extraLines={extraLines}
            reassurance="No payment. No commitment. Just a conversation."
            onSuccess={builderMode ? clearPlanDraft : undefined}
          />

          <aside className="contact-side-card">
            <ContactPhotoSlot />
            <h2>How we’ll respond</h2>
            <ul>
              <li>We reply the way you choose: email, a phone call or a text message.</li>
              <li>We ask a few questions to understand your business and what you need.</li>
              <li>We recommend a clear next step and confirm any scope and price in writing.</li>
              <li>We work online-first with clients in Toronto, Brampton, Mississauga, the GTA and across Canada, so there is no office visit to arrange.</li>
            </ul>
            <div className="contact-side-links">
              <SocialContactLinks variant="list" />
            </div>
          </aside>
        </div>

        <TrustPoints placement="contact" />

        <div className="contact-project-cta">
          <div className="contact-project-copy">
            <h2>Prefer a conversation?</h2>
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

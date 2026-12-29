import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuCircleDashed,
  LuCircleX,
  LuGauge,
  LuInfo,
  LuListChecks,
  LuLock,
  LuMessageSquareText,
  LuRotateCcw,
  LuScanSearch,
  LuSearch,
  LuSend,
  LuShare2,
  LuShieldCheck,
  LuSmartphone,
  LuTriangleAlert,
} from "react-icons/lu";
import Container from "@/components/layout/Container.jsx";
import Meta from "@/components/Meta.jsx";
import Button, { ButtonLink } from "@/components/ui/Button.jsx";
import { FloatingField } from "@/components/ui/FormField.jsx";
import { seoPages } from "@/data/seoPages.js";
import { freeDemoIncluded, freeDemoPath } from "@/data/freeDemo.js";
import { useScrollReveal } from "@/hooks/useScrollReveal.js";
import { API_BASE } from "@/lib/api.js";
import { formatLeadAttribution, trackEvent } from "@/lib/analytics.js";
import {
  AUDIT_CANNOT_TELL,
  AUDIT_STATUS,
  auditAnalyticsCounts,
  buildConsultationMessage,
  describeAuditError,
  groupAuditChecks,
  isAuditReport,
  validateAuditUrl,
  validateConsultation,
} from "@/lib/websiteAudit.js";
import "@/styles/website-audit.css";

// Tone rule for every string on this page: say what was found at its real severity. Nothing here may
// exaggerate a problem to push a visitor toward a consultation, and results never require contact details.

const AUDIT_TIMEOUT_MS = 45_000;

const STATUS_ICONS = {
  pass: LuCircleCheck,
  warn: LuTriangleAlert,
  fail: LuCircleX,
  info: LuInfo,
  not_measured: LuCircleDashed,
};

const SCOPE = [
  {
    id: "search",
    icon: LuSearch,
    title: "Found by search engines",
    body: "Page status, title, description, main heading, canonical address, noindex, robots.txt, sitemap, structured data and a small sample of internal links.",
  },
  {
    id: "mobile_accessibility",
    icon: LuSmartphone,
    title: "Mobile & accessibility basics",
    body: "Viewport tag, page language, heading order, image alt text, form labels and link text. These are markup checks, not a test on a real phone.",
  },
  {
    id: "security",
    icon: LuShieldCheck,
    title: "Security",
    body: "HTTPS, the redirect from http, mixed content and common security headers.",
  },
  {
    id: "content_sharing",
    icon: LuShare2,
    title: "Content & sharing",
    body: "Link preview tags for social and chat apps, the favicon and any platform hint in the markup.",
  },
  {
    id: "speed",
    icon: LuGauge,
    title: "Speed signals",
    body: "Server response time measured from our server, HTML size and compression. Google PageSpeed scores appear only when they were actually measured.",
  },
];

const GROUP_ICONS = Object.fromEntries(SCOPE.map((item) => [item.id, item.icon]));

function StatusChip({ status }) {
  const meta = AUDIT_STATUS[status] || AUDIT_STATUS.not_measured;
  const Icon = STATUS_ICONS[status] || LuCircleDashed;
  return (
    <span className={`audit-chip audit-chip--${meta.tone}`}>
      <Icon aria-hidden="true" />
      {meta.label}
    </span>
  );
}

function CheckItem({ check }) {
  const showFix = Boolean(check.fix) && check.status !== "pass";
  return (
    <li>
      <details className="audit-check">
        <summary>
          <span className="audit-check-head">
            <StatusChip status={check.status} />
            <span className="audit-check-label">{check.label}</span>
          </span>
          <span className="audit-check-finding">{check.finding}</span>
          <span className="audit-check-toggle">
            <span>Why it matters{showFix ? " and how to fix it" : ""}</span>
            <LuChevronDown aria-hidden="true" />
          </span>
        </summary>
        <div className="audit-check-body">
          <h4>Why it matters</h4>
          <p>{check.why}</p>
          {showFix && (
            <>
              <h4>How to fix it</h4>
              <p>{check.fix}</p>
            </>
          )}
        </div>
      </details>
    </li>
  );
}

function AuditResults({ report, headingRef, onReset }) {
  const groups = useMemo(() => groupAuditChecks(report), [report]);
  const { summary } = report;
  const fixes = Array.isArray(summary.topFixes) ? summary.topFixes : [];
  const cannotTell = Array.isArray(report.cannotTell) && report.cannotTell.length ? report.cannotTell : AUDIT_CANNOT_TELL;
  const counts = [
    ["pass", summary.passed],
    ["warn", summary.warnings],
    ["fail", summary.failed],
    ["info", summary.info],
    ["not_measured", summary.notMeasured],
  ];

  return (
    <section className="audit-results" aria-labelledby="audit-results-title">
      <div className="audit-panel audit-summary">
        <div>
          <p className="audit-kicker">Audit results</p>
          <h2 id="audit-results-title" ref={headingRef} tabIndex={-1}>
            {summary.headline}
          </h2>
          <p className="audit-summary-url">
            Page checked: <span>{report.url}</span>
          </p>
          <p className="audit-summary-note">
            {report.measuredFrom} This is a count of checks, not a grade.
            {report.analysisPartial ? " The page was very large, so only the first part of its HTML was analysed." : ""}
          </p>
        </div>
        <ul className="audit-counts" aria-label="Checks by result">
          {counts.map(([status, value]) => (
            <li key={status}>
              <strong>{Number(value) || 0}</strong>
              <StatusChip status={status} />
            </li>
          ))}
        </ul>
        <Button variant="glass" className="audit-reset" onClick={onReset}>
          <LuRotateCcw aria-hidden="true" />
          Audit another page
        </Button>
      </div>

      <section className="audit-panel audit-fixes" aria-labelledby="audit-fixes-title">
        <h3 id="audit-fixes-title">
          <LuListChecks aria-hidden="true" />
          Most valuable fixes
        </h3>
        {fixes.length ? (
          <ol>
            {fixes.map((fix) => (
              <li key={fix.id}>
                <div className="audit-fix-head">
                  <strong>{fix.label}</strong>
                  <StatusChip status={fix.status} />
                </div>
                <p>{fix.finding}</p>
                {fix.fix && (
                  <p className="audit-fix-how">
                    <span>How to fix it:</span> {fix.fix}
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p>No fixes stood out in this first pass. The details below show everything that was checked.</p>
        )}
      </section>

      {groups.map((group) => {
        const Icon = GROUP_ICONS[group.id] || LuScanSearch;
        return (
          <section key={group.id} className="audit-group" aria-labelledby={`audit-group-${group.id}`}>
            <header>
              <h3 id={`audit-group-${group.id}`}>
                <Icon aria-hidden="true" />
                {group.label}
              </h3>
              <p>
                {group.passed} passed
                {group.attention ? `, ${group.attention} to review` : ""}
              </p>
            </header>
            <ul className="audit-check-list">
              {group.checks.map((check) => (
                <CheckItem key={check.id} check={check} />
              ))}
            </ul>
          </section>
        );
      })}

      <aside className="audit-panel audit-limits" aria-labelledby="audit-limits-title">
        <h3 id="audit-limits-title">
          <LuInfo aria-hidden="true" />
          What this audit cannot tell you
        </h3>
        <ul>
          {cannotTell.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

const emptyConsultation = { name: "", email: "", phone: "", consent: false, _hp: "" };

function ConsultationForm({ report }) {
  const [form, setForm] = useState(emptyConsultation);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const started = useRef(false);

  function setField(key, value) {
    if (!started.current) {
      started.current = true;
      trackEvent("contact_form_start", { lead_type: "website_audit", form_source: "website_audit" });
    }
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: "" }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    const next = validateConsultation(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = ["name", "email", "consent"].find((key) => next[key]);
      document.getElementById(`audit-consult-${first}`)?.focus();
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "Free Website Audit Request",
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: "Website audit",
          source: "website-audit",
          sourceTitle: "Free website audit",
          sourceUrl: typeof window !== "undefined" ? window.location.href : "/free-website-audit",
          message: buildConsultationMessage(report, formatLeadAttribution()),
          _hp: form._hp,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error || data?.message || "We could not send your request.");

      setStatus({
        type: "success",
        message: "Thank you. We received your request together with this audit summary, and will reply by email about the next step.",
      });
      setForm(emptyConsultation);
      setErrors({});
      trackEvent("generate_lead", { lead_type: "website_audit", form_source: "website_audit" });
    } catch (error) {
      const networkFailure = error instanceof TypeError || /failed to fetch|load failed|networkerror/i.test(error?.message || "");
      trackEvent("contact_form_error", {
        lead_type: "website_audit",
        form_source: "website_audit",
        error_type: networkFailure ? "network" : "server",
      });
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
    <section data-reveal className="hx-section hx-section--band" id="consultation" aria-labelledby="audit-consult-title">
      <Container>
        <div className="hx-lp-form-grid">
          <div className="hx-heading">
            <p className="hx-eyebrow"><LuMessageSquareText aria-hidden="true" /> Optional next step</p>
            <h2 id="audit-consult-title">Want a person to go through this with you?</h2>
            <p>
              Request a detailed consultation and we will look at this page properly, including the things an automated
              first pass cannot see, and tell you what we would fix first and what can wait.
            </p>
            <ul className="hx-checks">
              <li><LuCheck aria-hidden="true" /> <span>Your audit summary is attached, so you do not need to explain it again</span></li>
              <li><LuCheck aria-hidden="true" /> <span>We reply by email. You decide whether anything goes further</span></li>
              <li><LuCheck aria-hidden="true" /> <span>Your results above stay available whether or not you send this</span></li>
            </ul>
            <p className="hx-form-privacy">
              Your details are used only to reply to this request. Read our <Link to="/privacy">privacy policy</Link>.
            </p>
          </div>

      <form className="contact-form-panel audit-consult-form" onSubmit={submit} noValidate aria-labelledby="audit-consult-title">
        <FloatingField
          id="audit-consult-name"
          label="Name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => setField("name", event.target.value)}
          error={errors.name}
          required
        />
        <FloatingField
          id="audit-consult-email"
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
          id="audit-consult-phone"
          label="Phone number"
          optional
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(event) => setField("phone", event.target.value)}
        />

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="audit-consult-company-website">Company website</label>
          <input
            id="audit-consult-company-website"
            tabIndex="-1"
            autoComplete="off"
            value={form._hp}
            onChange={(event) => setField("_hp", event.target.value)}
          />
        </div>

        <div className="consent-field">
          <input
            id="audit-consult-consent"
            type="checkbox"
            checked={form.consent}
            onChange={(event) => setField("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "audit-consult-consent-error" : undefined}
          />
          <label htmlFor="audit-consult-consent">
            MSPixelPulse may contact me about this request using the details I provided.
          </label>
        </div>
        {errors.consent && (
          <p id="audit-consult-consent-error" className="form-error">{errors.consent}</p>
        )}

        <Button className="form-submit" size="lg" disabled={submitting} type="submit">
          <LuSend aria-hidden="true" />
          {submitting ? "Sending…" : "Request a detailed consultation"}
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
  );
}

export default function WebsiteAudit() {
  const [url, setUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [urlError, setUrlError] = useState("");
  const [notice, setNotice] = useState("");
  const [running, setRunning] = useState(false);
  const [slow, setSlow] = useState(false);
  const [report, setReport] = useState(null);
  const resultsHeadingRef = useRef(null);
  const requestRef = useRef(null);
  const rootRef = useRef(null);
  useScrollReveal(rootRef);

  // Stop an audit in flight if the visitor leaves the page.
  useEffect(() => () => requestRef.current?.abort(), []);

  // Move keyboard and screen-reader focus to the results when they arrive.
  useEffect(() => {
    if (!report || !resultsHeadingRef.current) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    resultsHeadingRef.current.focus({ preventScroll: true });
    resultsHeadingRef.current.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [report]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => setSlow(true), 8000);
    return () => window.clearTimeout(timer);
  }, [running]);

  async function runAudit(event) {
    event.preventDefault();
    if (running) return;
    setNotice("");
    const checked = validateAuditUrl(url);
    if (!checked.ok) {
      setUrlError(checked.error);
      document.getElementById("audit-url")?.focus();
      return;
    }
    setUrlError("");
    setReport(null);
    setSlow(false);
    setRunning(true);
    trackEvent("audit_start");

    const controller = new AbortController();
    requestRef.current = controller;
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, AUDIT_TIMEOUT_MS);
    let failure = null;
    try {
      const response = await fetch(`${API_BASE}/public/site-audit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: checked.value, _hp: honeypot }),
        signal: controller.signal,
      });
      const body = await response.json().catch(() => null);
      if (response.ok && isAuditReport(body?.report)) {
        setReport(body.report);
        // Counts only: the audited address and the findings never go to analytics.
        trackEvent("audit_complete", auditAnalyticsCounts(body.report.summary));
      } else {
        failure = describeAuditError({ status: response.status, body });
      }
    } catch {
      if (requestRef.current !== controller) return; // the page was left
      failure = timedOut ? describeAuditError({ status: 422, body: { code: "timeout" } }) : describeAuditError({ network: true });
    } finally {
      window.clearTimeout(timeout);
      if (requestRef.current === controller) {
        requestRef.current = null;
        setRunning(false);
      }
    }

    if (failure) {
      trackEvent("audit_error", { error_code: failure.code });
      if (failure.field) {
        setUrlError(failure.message);
        document.getElementById("audit-url")?.focus();
      } else {
        setNotice(failure.message);
      }
    }
  }

  function resetAudit() {
    setReport(null);
    setNotice("");
    setUrlError("");
    setUrl("");
    window.requestAnimationFrame(() => {
      const field = document.getElementById("audit-url");
      field?.scrollIntoView({ block: "center" });
      field?.focus({ preventScroll: true });
    });
  }

  return (
    <div ref={rootRef} className="audit-page contact-page">
      <Meta {...seoPages.websiteAudit} />

      {/* ── Hero with the address form ───────────────────────── */}
      <section className="hx-lp-hero audit-hero" aria-labelledby="audit-hero-title">
        <Container>
          <div className="hx-lp-hero-grid">
            <div className="hx-lp-hero-copy">
              <p className="hx-eyebrow"><LuScanSearch aria-hidden="true" /> Free website audit</p>
              <h1 id="audit-hero-title">A free, honest first look at your website.</h1>
              <p className="hx-lp-lead">
                Enter a website address and get a plain-language report on what the page gets right and what is
                worth fixing, usually in under 30 seconds.
              </p>
              <ul className="hx-lp-points">
                <li><LuCheck aria-hidden="true" /> <span>No account and no email needed to see results</span></li>
                <li><LuListChecks aria-hidden="true" /> <span>Why each finding matters and how to fix it</span></li>
                <li><LuLock aria-hidden="true" /> <span>Nothing is stored, and no scores are guessed</span></li>
              </ul>
            </div>

            <div className="hx-lp-hero-visual">
              <form className="audit-form" onSubmit={runAudit} noValidate aria-labelledby="audit-form-title">
                <h2 id="audit-form-title">Which page should we check?</h2>
                <FloatingField
                  id="audit-url"
                  label="Website address"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  maxLength={2048}
                  value={url}
                  onChange={(event) => {
                    setUrl(event.target.value);
                    if (urlError) setUrlError("");
                  }}
                  error={urlError}
                  hint="For example yourbusiness.ca. One page is checked per audit."
                  readOnly={running}
                  required
                />
                <Button type="submit" size="lg" className="audit-submit" disabled={running} aria-busy={running}>
                  <LuScanSearch aria-hidden="true" />
                  {running ? "Checking the page…" : "Run my free audit"}
                </Button>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="audit-company-website">Company website</label>
                  <input
                    id="audit-company-website"
                    tabIndex="-1"
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                {/* Always mounted so assistive technology announces changes. */}
                <div className="audit-progress" role="status" aria-live="polite" data-active={running ? "true" : "false"}>
                  {running && (
                    <>
                      <div className="audit-progress-bar" role="progressbar" aria-label="Audit in progress" aria-valuetext="Working">
                        <span />
                      </div>
                      <p>
                        {slow
                          ? "Still working. Slower websites can take up to 30 seconds."
                          : "Fetching the page and running the checks. This usually takes a few seconds."}
                      </p>
                    </>
                  )}
                </div>

                {notice && (
                  <div role="alert" className="form-status form-status-error">
                    {notice}
                  </div>
                )}

                <p className="audit-privacy">
                  We request the page you enter, plus its robots.txt, sitemap and a few of its own links, identifying
                  ourselves as MSPixelPulseSiteAudit. The report is not stored and the address is not sent to our analytics.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {report && (
        <section className="hx-section hx-section--tight" aria-label="Audit results">
          <Container>
            <AuditResults report={report} headingRef={resultsHeadingRef} onReset={resetAudit} />
          </Container>
        </section>
      )}
      {report && <ConsultationForm report={report} />}

      {/* ── What gets checked (before an audit) ──────────────── */}
      {!report && (
        <section data-reveal className="hx-section hx-section--band" aria-labelledby="audit-scope-title">
          <Container>
            <header className="hx-heading hx-heading--center">
              <p className="hx-eyebrow">What gets checked</p>
              <h2 id="audit-scope-title">Five areas, explained in plain language.</h2>
              <p>
                Each check is marked as passed, could be better, needs fixing, for information or not measured. The
                summary counts the checks that passed and lists the fixes most worth doing first. It is not a grade.
              </p>
            </header>
            <ul className="audit-scope">
              {SCOPE.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <span className="audit-scope-icon" aria-hidden="true"><Icon /></span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                );
              })}
              <li className="audit-scope-limits">
                <span className="audit-scope-icon" aria-hidden="true"><LuInfo /></span>
                <h3>What it is not</h3>
                <p>
                  A crawl of your whole site, a test on real phones, a complete accessibility review, a security test
                  or a promise about rankings. It reads one page once, before JavaScript runs.
                </p>
                <p>
                  For Google Business Profile and local checks this tool cannot see, use the{" "}
                  <Link to="/blog/local-seo-audit-gta-small-business">local SEO audit checklist</Link>.
                </p>
              </li>
            </ul>
          </Container>
        </section>
      )}

      {/* ── Free website demo ────────────────────────────────── */}
      <section data-reveal className="hx-section" aria-labelledby="audit-demo-title">
        <Container>
          <div className="hx-demo">
            <div className="hx-demo-copy">
              <p className="hx-eyebrow hx-eyebrow--light">Free website demo</p>
              <h2 id="audit-demo-title">Thinking about a new website instead?</h2>
              <p>
                Tell us about your business and we will design a personalized home-page concept you can open on your
                phone and computer. It is a planning concept, not a finished website, and there is no obligation to
                continue.
              </p>
              <div className="hx-demo-actions">
                <ButtonLink
                  size="lg"
                  to={`${freeDemoPath}?ref=audit`}
                  data-analytics-cta="request_free_demo"
                  data-analytics-placement="website_audit"
                >
                  Get my free website demo
                  <LuArrowRight aria-hidden="true" />
                </ButtonLink>
                <Link className="hx-demo-link" to={`${freeDemoPath}#how-it-works`}>How it works</Link>
              </div>
            </div>
            <ul className="hx-demo-list" aria-label="What the free demo includes">
              {freeDemoIncluded.map((item) => (
                <li key={item}><LuCheck aria-hidden="true" /> <span>{item}</span></li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
}

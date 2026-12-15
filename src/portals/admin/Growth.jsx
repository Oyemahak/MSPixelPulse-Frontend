import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuExternalLink, LuInfo, LuRefreshCw, LuServer, LuTriangleAlert, LuUnplug } from "react-icons/lu";

import { admin } from "@/lib/api.js";
import { SMALL_SAMPLE_SIZE, buildLeadInsights } from "@/lib/leadInsights.js";
import { pipelineFromLeads, pipelineFromServerStats } from "@/lib/leadPipeline.js";
import "../css/crm.css";

const LEAD_REQUEST_LIMIT = 1000;
const LEGACY_LEAD_CAP = 250;

// Sources that are NOT wired to this portal. They are listed so nobody mistakes
// their absence for a zero. No numbers are shown for them, ever.
const NOT_CONNECTED = [
  {
    key: "search-console",
    title: "Google Search Console",
    metrics: "Impressions, clicks, indexed pages",
    needs: [
      "A Google service account added as a user on the mspixelpulse.com Search Console property",
      "A backend endpoint that reads the Search Console API on the server",
      "The service-account key stored as a backend environment variable, never in the browser",
    ],
  },
  {
    key: "ga4",
    title: "Google Analytics 4",
    metrics: "Visitors, sessions, engagement and form events by channel",
    needs: [
      "The same kind of service account given Viewer access to the GA4 property",
      "A backend endpoint that reads the GA4 Data API on the server",
      "The GA4 property ID and key stored as backend environment variables",
    ],
  },
  {
    key: "video",
    title: "Video engagement",
    metrics: "Plays, watch time and completion for project and social videos",
    needs: [
      "A decision on the source: the YouTube Analytics API for channel videos, or GA4 video events for on-site players",
      "Owner sign-in consent for the chosen account, stored on the backend",
      "A backend endpoint that reads that API on the server",
    ],
  },
];

// What is monitored outside this portal. Static descriptions and links only:
// this page does not read any of these services, so it shows no numbers.
const VERCEL_TEAM = "https://vercel.com/mahak-patels-projects";
const MONITORED_CHECKS = [
  {
    key: "daily-health",
    title: "Daily health check",
    where: "Vercel Cron on the API project, every day at 13:00 UTC",
    detail: "Checks the home page, the sitemap index and its child sitemaps, robots.txt, the Bing and IndexNow key files, API health and leads waiting for a reply. It emails the owner only when a check fails or leads are waiting; visitors are never emailed.",
    links: [{ label: "Cron jobs in Vercel", href: `${VERCEL_TEAM}/mspixelpulse-backend/settings/cron-jobs` }],
  },
  {
    key: "waf",
    title: "Firewall rate limits",
    where: "Vercel Firewall on the API project",
    detail: "Rate-limit rules on the lead forms, the website audit tool and blog engagement. Sign-in attempts are logged rather than blocked.",
    links: [{ label: "Firewall in Vercel", href: `${VERCEL_TEAM}/mspixelpulse-backend/firewall` }],
  },
  {
    key: "speed-insights",
    title: "Speed Insights",
    where: "Vercel Speed Insights (free tier) on mspixelpulse.com",
    detail: "Real visitors' page speed on public pages only. No cookies; portal pages and query strings are never sent. Collection pauses, at no cost, after 10,000 events in 30 days.",
    links: [{ label: "Speed Insights in Vercel", href: `${VERCEL_TEAM}/mspixelpulse-frontend/speed-insights` }],
  },
  {
    key: "search",
    title: "Search indexing",
    where: "Google Search Console (domain property) and Bing Webmaster Tools",
    detail: "Indexed pages, impressions, clicks and crawl issues. Read them in each tool; they are not connected to this report.",
    links: [
      { label: "Search Console", href: "https://search.google.com/search-console?resource_id=sc-domain:mspixelpulse.com" },
      { label: "Bing Webmaster Tools", href: "https://www.bing.com/webmasters/home?siteUrl=https://mspixelpulse.com/" },
    ],
  },
];

function plural(count, one, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}

function BarList({ rows, emptyText, label }) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  if (!rows.length) return <p className="empty-note">{emptyText}</p>;
  return (
    <ul className="growth-bars" aria-label={label}>
      {rows.map((row) => (
        <li key={row.key || row.label} className="growth-bar-row" title={`${row.label}: ${row.count}${row.share === null || row.share === undefined ? "" : ` (${row.share}%)`}`}>
          <span className="growth-bar-name">
            {row.label}
            {row.detail ? <small>{row.detail}</small> : null}
          </span>
          <span className="growth-bar-figure">
            {row.count}
            {row.share === null || row.share === undefined ? null : <small>{row.share}%</small>}
          </span>
          <span className="growth-bar-track" aria-hidden="true">
            <span className="growth-bar-fill" style={{ width: `${(row.count / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function MonthlyTrend({ months }) {
  const max = Math.max(1, ...months.map((month) => month.count));
  return (
    <ol className="growth-trend" aria-label="Inquiries per month, last 12 months">
      {months.map((month, index) => {
        const date = new Date(month.year, month.month, 1);
        const name = date.toLocaleDateString(undefined, { month: "short" });
        const showYear = index === 0 || month.month === 0;
        const full = date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
        return (
          <li key={month.key} title={`${full}: ${plural(month.count, "inquiry", "inquiries")}`}>
            <span className="sr-only">{full}: {plural(month.count, "inquiry", "inquiries")}</span>
            <span className="growth-trend-plot" aria-hidden="true">
              <span className="growth-trend-value">{month.count}</span>
              <span className="growth-trend-bar" style={{ height: `${(month.count / max) * 76}%` }} />
            </span>
            <span className="growth-trend-label" aria-hidden="true">{name}{showYear ? <><br />{month.year}</> : null}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function Growth() {
  const [leads, setLeads] = useState([]);
  const [listInfo, setListInfo] = useState({ total: null, truncated: false });
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [serverPipeline, setServerPipeline] = useState(null);
  const [pipelineChecked, setPipelineChecked] = useState(false);
  const [pipelineNote, setPipelineNote] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    // Server counts load alongside the lead list; if they are unavailable the
    // pipeline panel falls back to the list, so deploy order does not matter.
    admin.leadStats()
      .then((stats) => {
        const normalised = pipelineFromServerStats(stats);
        setServerPipeline(normalised);
        setPipelineNote(normalised ? "" : "The server returned an unexpected response.");
      })
      .catch((statsError) => {
        setServerPipeline(null);
        setPipelineNote(statsError?.status === 404
          ? "The server-side count is not deployed yet."
          : "The server-side count could not be loaded.");
      })
      .finally(() => setPipelineChecked(true));
    try {
      const data = await admin.leads({ limit: LEAD_REQUEST_LIMIT });
      const items = data.leads || [];
      setLeads(items);
      setListInfo({
        total: typeof data.truncated === "boolean" ? Number(data.total) : null,
        truncated: typeof data.truncated === "boolean" ? data.truncated : items.length >= LEGACY_LEAD_CAP,
      });
      setLoaded(true);
    } catch (requestError) {
      setError(requestError?.message || "The growth report could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const report = useMemo(() => buildLeadInsights(leads), [leads]);
  const thisMonth = report.monthly.at(-1)?.count ?? 0;
  const converted = report.funnel.stages.at(-1);
  const sourceRows = report.bySourceGroup.filter((group) => group.key !== "internal" || group.count > 0);
  const funnelRows = report.funnel.stages.map((stage) => ({
    key: stage.key,
    label: stage.label,
    count: stage.count,
    detail: stage.rateOfPrevious === null
      ? stage.key === "new" ? "Everything except spam" : "No earlier-stage leads to compare with yet"
      : `${stage.rateOfPrevious}% of the previous stage (${stage.count} of ${stage.previousCount})`,
    share: stage.rateOfAll,
  }));
  const statusRows = report.statusCounts.filter((status) => status.count > 0);
  const pipeline = useMemo(() => {
    if (serverPipeline) return serverPipeline;
    if (!pipelineChecked || !loaded) return null;
    return pipelineFromLeads(leads, { truncated: listInfo.truncated });
  }, [serverPipeline, pipelineChecked, loaded, leads, listInfo.truncated]);

  return (
    <div className="page-shell space-stack">
      <div className="page-header">
        <div>
          <div className="text-muted-xs">Computed only from inquiries stored in this portal</div>
          <h2 className="page-title">Growth report</h2>
          <p className="text-muted">
            Every figure below is counted from the <Link className="subtle-link" to="/admin/leads">Leads</Link> list. Nothing is estimated.
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={load} disabled={loading}>
          <LuRefreshCw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} aria-hidden="true" /> Refresh
        </button>
      </div>

      {error ? <div className="text-error" role="alert">{error}</div> : null}

      {listInfo.truncated ? (
        <div className="crm-notice" role="note">
          <LuTriangleAlert aria-hidden="true" />
          <span>
            {listInfo.total !== null
              ? `This report covers the newest ${leads.length} of ${listInfo.total} stored inquiries. Older inquiries are not included, so totals and older months are understated.`
              : `This report covers the newest ${leads.length} inquiries only. The lead list is capped, so totals and older months may be understated.`}
          </span>
        </div>
      ) : null}

      <section className="space-stack" aria-labelledby="growth-pipeline-title">
        <div className="growth-connector-head">
          <div>
            <h3 id="growth-pipeline-title" className="card-title">
              {pipeline?.origin === "browser" ? "Lead pipeline (browser fallback)" : "Lead pipeline (server-verified)"}
            </h3>
            <p className="crm-note">
              {!pipeline
                ? (loading || !pipelineChecked ? "Loading lead counts…" : `${pipelineNote} The lead list could not be loaded either, so no counts are shown.`)
                : pipeline.origin === "server"
                  ? `Counted on the server from every stored lead${pipeline.generatedAt ? ` at ${pipeline.generatedAt.toLocaleString()}` : ""}. Test leads are excluded.`
                  : `${pipelineNote} These figures are counted in this browser from the ${plural(leads.length, "lead")} loaded above${pipeline.truncated ? ", which is not the full list" : ""}. Test leads are excluded.`}
            </p>
          </div>
          {pipeline ? (
            <span className={pipeline.origin === "server" ? "badge growth-verified" : "badge growth-not-connected"}>
              <LuServer aria-hidden="true" /> {pipeline.origin === "server" ? "Server count" : "Browser count"}
            </span>
          ) : null}
        </div>

        {pipeline ? (
          <>
            <div className="growth-kpis">
              <div className="card card-pad growth-kpi">
                <div className="kpi-label">Leads counted</div>
                <div className="kpi-value">{pipeline.counted}</div>
                <p className="crm-note">{pipeline.excludedTestLeads ? `${plural(pipeline.excludedTestLeads, "test lead")} excluded.` : "No test leads excluded."}</p>
              </div>
              <div className="card card-pad growth-kpi">
                <div className="kpi-label">Last 24 hours</div>
                <div className="kpi-value">{pipeline.last24Hours}</div>
                <p className="crm-note">New leads in the 24 hours before the count.</p>
              </div>
              <div className="card card-pad growth-kpi">
                <div className="kpi-label">Waiting for a reply</div>
                <div className="kpi-value">{pipeline.unreplied}</div>
                <p className="crm-note">Still &quot;New request&quot; after more than one business day (24 weekday hours, UTC).</p>
              </div>
              <div className="card card-pad growth-kpi">
                <div className="kpi-label">Open in the pipeline</div>
                <div className="kpi-value">{pipeline.byStatus.filter((row) => !["converted", "completed", "spam", "archived", "other"].includes(row.key)).reduce((sum, row) => sum + row.count, 0)}</div>
                <p className="crm-note">Every status before Converted, Closed, Spam and Archived.</p>
              </div>
            </div>
            <div className="growth-grid">
              <section className="card card-pad growth-card growth-card-wide" aria-labelledby="growth-pipeline-status-title">
                <h4 id="growth-pipeline-status-title" className="card-title">Leads by current status</h4>
                <BarList rows={pipeline.byStatus.filter((row) => row.count > 0)} label="Leads by current status" emptyText="No leads yet." />
              </section>
              <section className="card card-pad growth-card" aria-labelledby="growth-pipeline-type-title">
                <h4 id="growth-pipeline-type-title" className="card-title">Leads by type</h4>
                <BarList rows={pipeline.byLeadType} label="Leads by type" emptyText="No leads yet." />
              </section>
              <section className="card card-pad growth-card" aria-labelledby="growth-pipeline-source-title">
                <h4 id="growth-pipeline-source-title" className="card-title">Leads by form</h4>
                <BarList rows={pipeline.bySource} label="Leads by form" emptyText="No leads yet." />
                <p className="crm-note">The form each lead was sent from. Unexpected values are grouped as &quot;other&quot;.</p>
              </section>
            </div>
          </>
        ) : null}
      </section>

      {!loaded ? (
        <div className="card card-pad"><p className="empty-note">{loading ? "Loading stored inquiries…" : "No report yet. Use Refresh to try again."}</p></div>
      ) : (
        <>
          <div className="growth-kpis">
            <div className="card card-pad growth-kpi">
              <div className="kpi-label">Total inquiries</div>
              <div className="kpi-value">{report.total}</div>
              <p className="crm-note">
                {report.excludedTestLeads
                  ? `${plural(report.excludedTestLeads, "test lead")} excluded (name starts with "TEST LEAD").`
                  : "No test leads were excluded."}
              </p>
            </div>
            <div className="card card-pad growth-kpi">
              <div className="kpi-label">This month</div>
              <div className="kpi-value">{thisMonth}</div>
              <p className="crm-note">Inquiries received so far this calendar month.</p>
            </div>
            <div className="card card-pad growth-kpi">
              <div className="kpi-label">Converted</div>
              <div className="kpi-value">{converted.count}</div>
              <p className="crm-note">
                {converted.rateOfAll === null
                  ? "No inquiries to calculate a rate from yet."
                  : `${converted.rateOfAll}% of ${plural(report.funnel.sampleSize, "inquiry", "inquiries")} (spam excluded).`}
              </p>
            </div>
            <div className="card card-pad growth-kpi">
              <div className="kpi-label">Source unknown</div>
              <div className="kpi-value">{report.unknownAttribution}</div>
              <p className="crm-note">Stored without attribution. Recording started on 12 Dec 2026.</p>
            </div>
          </div>

          <div className="growth-grid">
            <section className="card card-pad growth-card" aria-labelledby="growth-type-title">
              <h3 id="growth-type-title" className="card-title">Inquiries by type</h3>
              <BarList rows={report.byType} label="Inquiries by type" emptyText="No inquiries yet." />
              <p className="crm-note">Type comes from the form that was submitted. Sample: {plural(report.total, "inquiry", "inquiries")}.</p>
            </section>

            <section className="card card-pad growth-card" aria-labelledby="growth-source-title">
              <h3 id="growth-source-title" className="card-title">Inquiries by traffic source</h3>
              <BarList rows={sourceRows} label="Inquiries by traffic source" emptyText="No inquiries yet." />
              <p className="crm-note">
                First page of the visit that led to the inquiry. {report.attributedCount} of {report.total} have a recorded source;
                {" "}{report.unknownAttribution} are unknown.
              </p>
            </section>

            <section className="card card-pad growth-card" aria-labelledby="growth-landing-title">
              <h3 id="growth-landing-title" className="card-title">Top landing pages</h3>
              <BarList rows={report.topLandingPages} label="Top landing pages" emptyText="No inquiry has a recorded landing page yet." />
              <p className="crm-note">The first page each visitor opened. Sample: {plural(report.landingPageSample, "inquiry", "inquiries")} with a recorded landing page.</p>
            </section>

            <section className="card card-pad growth-card" aria-labelledby="growth-area-title">
              <h3 id="growth-area-title" className="card-title">Inquiries by service area</h3>
              <BarList rows={report.byServiceArea} label="Inquiries by service area" emptyText="No inquiries yet." />
              <p className="crm-note">
                Grouped from the form that was sent and the service the visitor chose. Sample: {plural(report.total, "inquiry", "inquiries")}.
                {" "}Also ticked on free-demo requests:{" "}
                {report.marketingInterestOnDemos.map((item) => `${item.label} ${item.count}`).join(", ")}.
              </p>
            </section>

            <section className="card card-pad growth-card" aria-labelledby="growth-service-title">
              <h3 id="growth-service-title" className="card-title">Most requested services</h3>
              <BarList rows={report.topServices} label="Most requested services" emptyText="No inquiry named a service yet." />
              <p className="crm-note">
                Sample: {plural(report.serviceSample, "inquiry", "inquiries")} that named a service.
                {" "}{report.serviceNotSpecified} did not name one.
              </p>
            </section>

            <section className="card card-pad growth-card growth-card-wide" aria-labelledby="growth-funnel-title">
              <h3 id="growth-funnel-title" className="card-title">Status funnel</h3>
              <BarList rows={funnelRows} label="Status funnel" emptyText="No inquiries yet." />
              <p className="crm-note">
                Sample size: {plural(report.funnel.sampleSize, "inquiry", "inquiries")}
                {report.funnel.excludedSpam ? ` (${report.funnel.excludedSpam} marked spam left out)` : ""}.
                {" "}Percentages on the right are a share of that sample.
                {" "}Each lead is counted by its current status only: a lead counts as reaching a stage when its status is at that stage or a later one.
                {report.funnel.stageUnknown
                  ? ` ${plural(report.funnel.stageUnknown, "closed or archived lead")} ${report.funnel.stageUnknown === 1 ? "does" : "do"} not record how far ${report.funnel.stageUnknown === 1 ? "it" : "they"} got, so the later-stage rates are a lower bound.`
                  : ""}
              </p>
              {report.funnel.smallSample && report.funnel.sampleSize > 0 ? (
                <p className="crm-note">
                  <LuInfo aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                  Small sample (under {SMALL_SAMPLE_SIZE} inquiries). Treat these rates as a description of what happened, not a prediction.
                </p>
              ) : null}
              {statusRows.length ? (
                <ul className="growth-status-list" aria-label="Leads by current status">
                  {statusRows.map((status) => (
                    <li key={status.value}>
                      <span className={`badge lead-status is-tone-${status.tone}`}>{status.label}</span>
                      {status.count}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>

            <section className="card card-pad growth-card growth-card-wide" aria-labelledby="growth-trend-title">
              <h3 id="growth-trend-title" className="card-title">Inquiries per month</h3>
              <MonthlyTrend months={report.monthly} />
              <p className="crm-note">
                Last 12 calendar months in your time zone: {plural(report.monthlyWindowTotal, "inquiry", "inquiries")}.
                {report.olderThanWindow ? ` ${report.olderThanWindow} older than this window.` : ""}
                {report.undated ? ` ${report.undated} without a stored date.` : ""}
              </p>
            </section>
          </div>
        </>
      )}

      <section className="card card-pad growth-card" aria-labelledby="growth-checks-title">
        <div>
          <h3 id="growth-checks-title" className="card-title">Infrastructure &amp; SEO checks</h3>
          <p className="crm-note">These run outside the portal. This page does not read their results, so no figures are shown here; open each dashboard to see them.</p>
        </div>
        <ul className="growth-checks">
          {MONITORED_CHECKS.map((check) => (
            <li key={check.key}>
              <div className="form-label">{check.title}</div>
              <p className="crm-note">{check.where}</p>
              <p className="growth-check-detail">{check.detail}</p>
              <p className="growth-check-links">
                {check.links.map((link) => (
                  <a key={link.href} className="subtle-link" href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <LuExternalLink aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="growth-connectors-title" className="space-stack">
        <div>
          <h3 id="growth-connectors-title" className="card-title">Not connected to this report</h3>
          <p className="crm-note">These sources hold useful numbers, but this portal cannot read them yet, so none are shown.</p>
        </div>
        <div className="growth-connectors">
          {NOT_CONNECTED.map((source) => (
            <article key={source.key} className="card card-pad growth-connector" aria-labelledby={`growth-connector-${source.key}`}>
              <div className="growth-connector-head">
                <h4 id={`growth-connector-${source.key}`} className="card-title">{source.title}</h4>
                <span className="badge growth-not-connected"><LuUnplug aria-hidden="true" /> Not connected</span>
              </div>
              <p className="crm-note">{source.metrics}</p>
              <div>
                <div className="form-label">Connecting it would require</div>
                <ul>
                  {source.needs.map((need) => <li key={need}>{need}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

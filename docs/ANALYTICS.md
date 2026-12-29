# Analytics

What mspixelpulse.com measures, the rules it follows, and the GA4 settings that must match the code.

| Item | Value |
| --- | --- |
| Property | MSPixelPulse Website (548173722), stream 15368668573, `G-NE4X6VC7BV` |
| Code | `src/lib/analytics.js`, `src/lib/analyticsEvents.js`, `src/components/AnalyticsManager.jsx` |
| Tests | `src/lib/analytics.test.js`, `src/lib/analyticsVisit.test.js` |
| Page speed | Vercel Speed Insights (`src/lib/speedInsights.js`) and the `page_speed` event |

## When anything is sent

All of these must be true:

- the site is `mspixelpulse.com`, not a preview or local copy;
- the visitor pressed **Accept analytics**;
- the browser sends no Global Privacy Control or Do Not Track signal;
- the page is public. On sign-in, portal, certificate-check and one-time-link pages Google's tag is switched off;
- the browser is not automated, and is not one of the owner's.

**Keep your own visits out of the numbers:** open `https://mspixelpulse.com/?stats=off` once in each browser you use. `?stats=on` undoes it. This also stops Vercel Speed Insights.

**Test on another host:** add `?ga_debug=1` to the first address you open. Hits then appear in GA4 DebugView.

## What is never sent

Names, emails, phone numbers, messages, error texts, the address of an audited website, and any address parameter except campaign tags and ad click IDs. `trackEvent()` drops every event or detail that is not in `analyticsEvents.js`.

## Page views

The site sends one `page_view` per public page, after the page has set its own title. GA4 enhanced measurement must stay **off**: it would count each page twice and send raw addresses.

## Events

| Event | Meaning |
| --- | --- |
| `generate_lead` | A new enquiry was saved by the API. Repeats of the same enquiry are not counted. **Key event.** |
| `contact_form_start`, `contact_form_error` | A form was started, or failed (`error_type` is a fixed word). |
| `phone_click`, `email_click`, `sms_click`, `whatsapp_click`, `booking_click` | Contact attempts. Report them apart from leads. |
| `cta_click` | A marked button (`cta_id`, `cta_placement`). |
| `content_link_click` | A link in a blog article to a service, price, project, demo, audit or contact page. |
| `audit_start`, `audit_complete`, `audit_error` | Free website audit. |
| `pricing_*` | Pricing builder steps. |
| `site_video_start`, `site_video_progress`, `site_video_complete`, `hero_video_toggle` | Videos, once per page view. |
| `page_speed` | One Core Web Vital: `metric` (lcp, inp, cls), `rating`, `metric_value` (milliseconds; layout shift times 1,000). Always filter by `metric`. |

Every event also carries `traffic_source_group`, `traffic_source_type` and `referring_domain` from the first page of the visit.

## GA4 settings that belong to this code

- Enhanced measurement: off.
- Google tag settings: automatic event detection and user-provided data detection off.
- Data retention: 14 months, for events and users.
- Google signals and user-provided data collection: off.
- Event-scoped custom dimensions: `form_source`, `lead_type`, `interest`, `error_type`, `error_code`, `cta_id`, `cta_placement`, `link_type`, `link_target`, `service_type`, `video_id`, `video_percent`, `traffic_source_group`, `traffic_source_type`, `metric`, `rating`.
- Custom metric: `metric_value`, standard unit, event scope.
- Search Console is linked.

Clicks from Google's AI Overviews and AI Mode count as organic search. GA4 cannot separate them; use the generative AI report in Search Console.

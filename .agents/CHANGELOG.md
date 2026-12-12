# Agent System Changelog

## 2026-12-12
- Admin leads (`src/portals/admin/Leads.jsx`): lead types derived from `source` / `inquiryType` in `src/lib/leadInsights.js` (`contact-page` → Inquiry, `pricing-plan-builder` → Quote request, `free-website-demo` and legacy `free-demo-request` → Free demo request, `website-audit` → Website audit), type chips with counts, free-demo pipeline statuses (stored values stay backward compatible), attribution chips parsed from the message block (raw block under a disclosure), and Admin notes / next follow-up date saved through `PATCH /api/admin/leads/:id`.
- Added `/admin/growth`: a report computed only from the Admin lead list (TEST LEAD records excluded, sample sizes shown, attribution-less leads counted as unknown). Search Console, GA4 and video engagement are shown as "Not connected" with no numbers.
- Added client testimonials: unlisted noindex `/share-your-experience` submission page, `/admin/testimonials` moderation (approve, reject, edit display text, unpublish), and `src/components/public/Testimonials.jsx`, which renders nothing when no approved testimonial exists. It is not placed on any page yet and emits no Review / aggregateRating data.
- Added the public free website audit page `/free-website-audit` (`src/pages/WebsiteAudit.jsx`, helpers in `src/lib/websiteAudit.js`, styles in `src/styles/website-audit.css` on top of the homepage `hx-*` system). It calls the backend `POST /api/public/site-audit`; results never require contact details; the optional consultation posts to `/api/contact` with `source: "website-audit"`. Analytics send counts and error codes only, never the audited address. The secondary CTA is `/free-website-demo?ref=audit`. The route is counted by the derived validator total through its `seoPages.websiteAudit` entry.

## 2026-10-26
- Corrected founder career facts: CanSTEM Education is labeled "Founder's in-house work" (employer work, not an MSPixelPulse client engagement) with a visible disclosure across the project page, cards, proof note, SEO shell, JSON-LD and LLM files; the private repository link was removed. The founder title is now "Founder, Web Developer & UX Designer". See `docs/entity-consistency-audit.md`.

## 2026-10-25
- Fixed the floating header changing width on `/projects` (a route-scoped 1200 px rule from the Wellness sync) and moved header and content onto one shared frame token that does not depend on the scrollbar.
- Added `src/styles/premium-refinement.css` as the final public layer: liquid-glass header with scroll state, blue active navigation, scoped public button system, layered light theme, consistent project cards ("Case Study" / "Visit Site"), platform-coloured footer socials, and reduced-motion-aware route, scroll, reveal and theme transitions. Portals are unaffected.
- Restored Safari glass in production CSS with `build.cssTarget`; the minifier had been stripping `-webkit-backdrop-filter`.
- Raised public accessibility to Lighthouse 100 on key routes (contrast and label-in-name fixes). Details and QA evidence: `docs/premium-ui-refinement-2026-10-25.md`.

## 2026-09-12
- Added one truthful Brampton web-design service-area hub plus dedicated e-commerce and website-SEO service pages, while preserving Toronto as the published business location and avoiding city-service doorway permutations.
- Audited all 94 published articles, materially expanded eight cornerstone guides, documented one-page-per-intent ownership, and retained all current canonicals because no exact duplicate justified destructive consolidation.
- Expanded generated metadata, sitemaps, static HTML, schema, LLM discovery files, internal links, and validation to 131 indexable public URLs.
- Normalized obsolete same-site Vercel project-media URLs, fixed mobile accessible names, defined non-trailing canonical paths, and improved the measured mobile homepage lab result without changing portal behaviour.

## 2026-08-22
- Added the shared calm-productivity portal typography and responsive UI contract with 400–600 weights, compact spacing, theme parity, reduced motion, and central focus/touch rules.
- Added persistent role-aware in-app notifications, deterministic operational email categories, bounded preview polling, explicit read state, and Admin email-category preferences.
- Added the dedicated idempotent payment workflow, stable payment/receipt identifiers, immutable receipt snapshots, private one-page Letter/A4 receipt PDFs, retained void records, and role-scoped receipt access.
- Recorded Gmail organization as an idempotent label/filter provisioning task that archives managed category copies while preserving unrelated mail.

## 2026-08-19
- Added the fast, progressively disclosed invoice workflow with persisted payment stages, project-value calculations, due-term presets, structured PDF payment/terms/footer sections, and backward-compatible invoice reads.
- Centralized portal mobile containment, responsive tables/cards, action wrapping, requirements filenames, profile actions, and independently scrolling accessible dialogs for Admin, Client, and Developer pages.
- Simplified presence to one meaningful state per person and removed the fabricated always-online profile state.

## 2026-08-18
- Centralized the public-route H1 contract in `public-system.css`: responsive 32–42 px sizing, 700 maximum weight, 1.2 line-height, balanced wrapping, proportional subtitles, and compact hero spacing across shared and legacy public intros.
- Added the production billing contract for generated branded PDFs, external invoice uploads, configurable private defaults, payment tracking, client-safe reads, and secure Drive relay storage.
- Added the durable presence contract covering login, heartbeat, explicit logout, last-activity persistence, and truthful offline fallback behavior.
- Recorded the shared public page header system and light/dark token boundary so semantic page headers do not inherit navigation-only theme rules.

## 2026-08-15
- Refreshed shared frontend agent knowledge for the completed Google Sheets + Google Drive + Vercel production architecture.
- Removed stale MongoDB/Supabase assumptions from the Agent Roster and specialist guidance.
- Added the verified disposable Admin/Developer/Client role CRUD baseline: 35 passed, 0 failed, full cleanup.
- Recorded centralized backend `requireAuth`, `/api/auth/me` alignment, `authVersion` reauthentication behavior, and authoritative API error semantics.
- Added frontend guidance to avoid duplicate requests, polling, retry storms, and unnecessary Google-backed API pressure.
- Retrained Database, Storage, Authentication/Security, API, Performance, QA, and Deployment specialist guidance.
- Updated Agent Roster so every specialist inherits Shared Context, Product Knowledge, Production Architecture, and UI standards where applicable.

## 2026-07-11
- Created MSPixelPulse multi-agent operating system documentation.
- Added shared standards, specialist agents, workflows, checklists, templates, and knowledge protocol.

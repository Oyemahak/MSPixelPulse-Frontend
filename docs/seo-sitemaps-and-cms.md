# Sitemaps, SEO coverage tests and CMS publishing

Last reviewed: 2026-12-12.

## How the sitemaps are built

`scripts/seo-sitemaps.mjs` is the only place that decides which public routes are indexable and how the sitemap XML is written. It reads the content catalogues:

- `src/data/seoPages.js`: static pages
- `src/data/discoverabilitySeo.js`: the FAQ, service and location pages
- `src/data/projects.js`: published projects, with `src/data/caseStudies/*` for verification dates and screenshots
- `src/data/blogPosts.js`: published articles
- `src/data/legalPages.js`: legal pages, which are noindex

The build runs it twice, and both runs write the same bytes:

- `generate-seo.mjs --sitemap` runs before `vite build` and writes into `public/`.
- `seo-hardening.mjs` runs after the build and writes into `public/` and `dist/`.

Files produced:

| File | Contents |
|---|---|
| `sitemap.xml` | Sitemap index. Each child's `lastmod` is the newest `lastmod` inside that child. |
| `sitemap-pages.xml` | Indexable static pages, the FAQ and location pages. |
| `sitemap-services.xml` | Service pages. |
| `sitemap-projects.xml` | Published projects, plus `image:image` entries. |
| `sitemap-blog.xml` | Published articles, plus `image:image` entries where eligible. |

`public/robots.txt` points to `https://mspixelpulse.com/sitemap.xml`. It blocks the private workspaces and `/api/` (except `/api/public/organization`), and it does not block any asset that pages need in order to render.

### lastmod rules

`lastmod` always comes from a content date, never from the build clock.

| Page type | Source of `lastmod` |
|---|---|
| Static page | Its `lastModified` in `seoPages.js` |
| Service page | `lastModified` on the service |
| Location page | `lastModified` on the location |
| Article | Its `updatedAt` |
| Project | The newer of the project's `lastModified` and the case study's `verifiedOn` |
| `/blog`, `/projects`, `/services` | The newest date among the page itself and the items it lists |

**Bump the date when the content changes.** If you change the visible content of a static page, also update its `lastModified` in `seoPages.js`. Do not bump it for layout or styling changes.

A test builds the sitemaps under two fake clocks, ±4000 days apart and in different time zones, and requires byte-identical output. A rebuild with no content change therefore never changes `lastmod`.

### Image sitemap

**Projects.** Each project lists the screenshots actually rendered on its page: the case-study captures in `caseStudies/screens.js`. A project without captures lists the single cover image that `DeviceShowcase` shows instead. Only local files under `public/` are listed. Remote, Blob or API-hosted URLs are skipped, because they can change or disappear.

**Articles.** An article's cover is listed only when two things are both true:
- The cover is a local file.
- No other article uses that cover.

As of 2026-12-12 that is 10 of 103 articles. The other 93 are left out:
- 32 hotlink remote photo-library images. These URLs are not ours to keep stable.
- The rest share one of six covers across 10 or 11 articles each. A shared cover does not identify the article.

If an article gets its own local cover, it is added automatically.

### Video sitemap: not published

Google indexes a video only on a page where the video is the main content. None of the public videos qualify:

- **Homepage hero loop.** It is decorative and muted, with no title or transcript.
- **Agency promo (`agencyPromoVideo`).** It is one section of the homepage. The homepage's main content is the agency's services.
- **Free-demo promo (`freeDemoPromoVideo`).** It supports `/free-website-demo`, whose main content is the request form and its explanation.

Listing these pages would describe them as watch pages, which they are not. Search Console would report "Video isn't the main content of the page". So no video sitemap and no `VideoObject` claims are made.

To change this, publish a dedicated page for a video, for example `/videos/agency-introduction`. The page needs the player, title, description, transcript and captions as its main content. Then add a `sitemap-video.xml` group in `seo-sitemaps.mjs` that lists only that page.

## What guards coverage

### `npm test`

**`src/lib/seoCoverage.test.js`** checks:
- Every `<Route path>` in `src/App.jsx` is one of the following:
  - in a sitemap
  - a deliberately noindex catalogue entry
  - a redirect that also exists in `vercel.json`
  - a private path

  A new public route without an SEO entry fails here.
- Every published project, service and article is in a sitemap.
- The sitemaps hold exactly the indexable catalogue entries, each once.
- No private, noindex or redirected path is in a sitemap.
- Paths are clean (lowercase, no trailing slash) and self-canonical on `https://mspixelpulse.com`.
- Titles and descriptions are non-empty and unique.
- Share images exist and are raster images, not SVG.
- JSON-LD serialises, and every page below the homepage has a `BreadcrumbList` that starts at the homepage and ends at the page itself.
- `robots.txt` points to the sitemap index, blocks private paths and does not block rendering assets.
- `vercel.json` sends `X-Robots-Tag: noindex` for the private workspaces.

**`src/lib/seoSitemaps.test.js`** checks:
- The XML is well-formed, uses the right namespaces, has one `loc` per `url` and stays within the 50,000-URL and 1,000-image limits.
- The output is byte-identical under shifted clocks.
- Every `lastmod` is a real date and is not in the future. Article dates match `updatedAt`. Listing pages are never older than their items. The index `lastmod` matches the newest date in each child.
- Image entries are local, exist in `public/` and are actually shown on the page.

### `npm run seo:validate`

`scripts/validate-seo-release.mjs` checks the built `dist/`:
- The sitemaps are byte-identical to the catalogue output.
- The index lists exactly the expected children.
- Every catalogue route is present, with nothing extra.
- Every image entry exists.

Per route, it checks:
- the static HTML exists
- the title and description lengths, and that they are unique
- the self-canonical URL
- no noindex
- exactly one unique H1
- Open Graph and Twitter tags match the page and use `summary_large_image`
- the share image exists, is raster, and has alt text
- JSON-LD parses, with a `BreadcrumbList` below the homepage
- the prerendered body has at least 60 words
- every route has an internal link from another prerendered page, so there are no orphans
- there are no broken internal links or missing images

Every other built HTML page must be noindex. `/login` and `/portal-shell` must be noindex, and redirect sources must not appear in sitemaps.

## How a project published in Admin reaches the sitemap (today)

1. Admin saves and publishes a project in the backend. `GET https://api.mspixelpulse.com/api/public/projects` returns it straight away.
2. The browser loads that list on `/projects` (`usePublicPortfolio`) and merges it with the release catalogue in `src/data/projects.js`.
3. Each build generates the sitemaps, static heads and prerendered HTML from the release catalogue only. The build does not call the API.

The result is that a project that exists only in the CMS:
- shows as a card on `/projects` after the page loads in the browser
- is not in any sitemap
- has no static HTML

Loading `/projects/<slug>` directly returns HTTP 404 with the not-found shell (`noindex`, canonical `/404`). The app may still draw the project in a visitor's browser, but crawlers see a 404 marked noindex, so they cannot index it. On 2026-12-12 all 15 projects the API returns are also in the release catalogue, so nothing is missing today.

Unpublishing or deleting a project in Admin removes it from the API list. Its page and sitemap URL stay until the project is removed from `projects.js` and the site is rebuilt.

## Proposed automation (not implemented; needs owner approval)

**Goal:** publish, edit, unpublish and slug changes in Admin update the sitemaps without anyone editing code, and a temporary API outage can never drop pages.

### 1. Build-time CMS snapshot
Add `scripts/fetch-cms-projects.mjs`, run before `generate-seo.mjs --sitemap`. It does four things:
- Fetches `/api/public/projects`, with a timeout of about 10 seconds.
- Validates each record: it needs a slug, title, description and a local or approved image.
- Normalises each record with `normalizePublicProject`, and merges it with the release catalogue. Curated catalogue fields win.
- Writes `src/data/cmsProjects.generated.json`, which the catalogues read alongside `projects.js`.

If the API fails or returns fewer projects than the last committed snapshot without an explicit unpublish, the build keeps the last committed snapshot and logs a warning. A transient outage must never remove URLs.

Each CMS project's `lastModified` should be a backend `publicUpdatedAt` that changes only when a public field changes. The record's generic `updatedAt` is not suitable.

### 2. Rebuild on publish
Create a Vercel Deploy Hook for the `main` production branch and store its URL as a secret environment variable on the backend only, for example `VERCEL_DEPLOY_HOOK_URL`.

After an Admin action changes a public project, the backend should `POST` to the hook. Those actions are publish, unpublish, delete, slug change or a public-field edit. To keep rebuilds down:
- Debounce the calls, for example by coalescing changes within 5 minutes.
- Rate-limit them, for example to at most 12 a day.
- Never trigger on draft saves.

Because the sitemaps are deterministic, an extra rebuild with no public change produces identical files and the same `lastmod` values.

### 3. Removal and slug changes
- **Unpublished or deleted projects** drop out of the snapshot, the sitemap and the prerendered pages on the next build. Their URLs then return 404.
- **Slug changes.** The backend should keep `previousSlugs`. Until a generated-redirect mechanism is approved, a slug change also needs a one-line permanent redirect in `vercel.json` through a normal pull request. The coverage tests already require app redirects to exist in `vercel.json`.

### 4. Optional
After a production deploy, submit only the changed URLs to IndexNow with `npm run seo:indexnow -- <paths>`. Submitting never guarantees indexing.

### Owner actions required
- Approve the build-time API fetch.
- Create the deploy hook and add it to the backend environment. Agents must not create hooks or tokens.
- Approve the backend change that calls it.

Until then, publishing a project for search still means adding it to `src/data/projects.js` (and, ideally, a case study) and merging to `main`.

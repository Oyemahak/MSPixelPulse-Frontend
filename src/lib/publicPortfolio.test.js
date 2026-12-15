import test from "node:test";
import { projects as curatedProjects } from "../data/projects.js";
import assert from "node:assert/strict";
import { servicePathForLabel } from "../data/servicePages.js";
import {
  fallbackPublicProjects,
  normalizePublicMediaUrl,
  normalizePublicProject,
  normalizePublicProjects,
} from "./publicPortfolio.js";

const publishedWellness = { _id: "wellness-api", slug: "ms-pixelpulse-wellness-studio", projectClassification: "demo", liveUrl: "https://wellness.mspixelpulse.com" };

test("rewrites legacy same-site project media to canonical local paths", () => {
  assert.equal(
    normalizePublicMediaUrl("https://mspixelpulse.vercel.app/projects/mockups/canstem-education.webp"),
    "/projects/mockups/canstem-education.webp",
  );
  assert.equal(
    normalizePublicMediaUrl("https://capstone-frontend.vercel.app/projects/mockups/aimze-studio.webp?v=2"),
    "/projects/mockups/aimze-studio.webp?v=2",
  );
  assert.equal(
    normalizePublicMediaUrl("https://mspixelpulse.com/projects/wellness-v4/cover.webp"),
    "/projects/wellness-v4/cover.webp",
  );
  assert.equal(
    normalizePublicMediaUrl("https://immigration.mspixelpulse.com/project-preview.webp"),
    "https://immigration.mspixelpulse.com/project-preview.webp",
  );
  assert.equal(
    normalizePublicMediaUrl("https://images.example.com/projects/preview.webp"),
    "https://images.example.com/projects/preview.webp",
  );
});

test("normalizes API portfolio fields into the public case-study shape", () => {
  const project = normalizePublicProject({
    _id: "project-1",
    slug: "sample-demo",
    title: "Sample Demo",
    projectClassification: "demo",
    technologies: ["React", "Vite"],
    liveUrl: "https://example.com",
    repositoryUrl: "https://github.com/example/demo",
    servicesProvided: ["Website design"],
    keyFeatures: ["Responsive layout"],
  });

  assert.equal(project.classification, "demo");
  assert.equal(project.label, "Agency Demo");
  assert.deepEqual(project.stack, ["React", "Vite"]);
  assert.equal(project.live, "https://example.com");
  assert.equal(project.repo, "https://github.com/example/demo");
});

test("keeps API content authoritative while preserving release-tested local captures", () => {
  const projects = normalizePublicProjects([publishedWellness, {
    _id: "canstem-api",
    slug: "canstem-education",
    title: "CanSTEM from API",
    projectClassification: "live",
    technologies: ["WordPress"],
    requirements: "backend project requirements summary",
  }]);

  assert.equal(
    projects.find((project) => project.slug === "canstem-education")?.title,
    "CanSTEM from API",
  );
  assert.equal(
    projects.find((project) => project.slug === "canstem-education")?.thumb,
    "/projects/mockups/canstem-education.webp",
  );
  assert.ok(Array.isArray(projects.find((project) => project.slug === "canstem-education")?.requirements));
  assert.equal(projects.find((project) => project.slug === "canstem-education")?.requirements.length, 3);
  assert.equal(
    normalizePublicProjects([{
      _id: "nexus-api",
      slug: "nexus-education-private-school",
      liveUrl: "https://nexuseps.vercel.app/",
    }]).find((project) => project.slug === "nexus-education-private-school")?.live,
    "https://nexuseps.com/",
  );
  assert.equal(projects.filter((project) => project.slug === "canstem-education").length, 1);
  assert.equal(projects.find((project) => project.slug === "wedding-and-events")?.classification, "demo");
  assert.equal(projects.find((project) => project.slug === "aurelia-restaurant-bar")?.classification, "demo");
  assert.equal(projects.length, fallbackPublicProjects.length);
});

test("keeps all 14 approved demos after combining SAVORA while preserving production Unity content and verified Lumina", () => {
  const projects = normalizePublicProjects([
    publishedWellness,
    {
      _id: "lumina-api",
      slug: "lumina-dental-studio",
      projectClassification: "live",
      liveUrl: "https://demo-lumina-dental.vercel.app",
      verifiedLiveUrl: "https://dental.mspixelpulse.com",
      deploymentStatus: "READY",
      technologies: ["Vite"],
    },
    {
      _id: "unity-api",
      slug: "unity-and-hope-home-care",
      repositoryUrl: "https://github.com/MSPixelPulseAgency/unity-hope-home-care",
      liveUrl: "https://healthcare.mspixelpulse.com",
    },
  ]);
  const businesses = projects.filter((project) => project.businessDemo);
  const lumina = businesses.find((project) => project.slug === "lumina-dental-studio");
  const unity = projects.find((project) => project.slug === "unity-and-hope-home-care");

  assert.equal(businesses.length, 14);
  assert.equal(new Set(businesses.map((project) => project.githubRepository)).size, 14);
  assert.equal(lumina.live, "https://dental.mspixelpulse.com");
  assert.equal(lumina.verifiedLiveUrl, "https://dental.mspixelpulse.com");
  assert.equal(lumina.deploymentStatus, "READY");
  assert.equal(lumina.classification, "demo");
  assert.equal(lumina.platform, "Next.js");
  assert.equal(lumina.previewStatus, undefined);
  assert.equal(unity.businessDemo, undefined);
  assert.equal(unity.plannedCategorySubdomain, undefined);
  assert.equal(unity.repo, "https://github.com/MSPixelPulseAgency/unity-hope-home-care");
  assert.equal(unity.live, "https://uhhomehealth.com/");
  assert.equal(projects.filter((project) => project.slug === lumina.slug).length, 1);
  for (const project of businesses) {
    assert.equal(project.domainStatus, "VERIFIED");
    assert.equal(project.live, project.plannedCategorySubdomain);
    assert.equal(project.live, project.verifiedLiveUrl);
  }
});

test("publishes AUREL FRAME with the verified branded destination and preserves it against stale API data", () => {
  const prepared = curatedProjects.find((project) => project.slug === "aurel-frame");
  assert.equal(prepared.title, "AUREL FRAME — Wedding & Event Photography");
  assert.equal(prepared.industry, "Photography & Videography");
  assert.equal(prepared.repo, "https://github.com/MSPixelPulseAgency/mspixelpulse-demo-photographer");
  assert.equal(prepared.published, true);
  assert.equal(prepared.live, "https://photographer.mspixelpulse.com");
  assert.equal(prepared.verifiedLiveUrl, prepared.live);
  assert.ok(fallbackPublicProjects.some((project) => project.slug === prepared.slug));
  assert.ok(prepared.requirements.length > 0);
  assert.ok(prepared.solution.length > 0);
  assert.match(prepared.result, /illustrative/);
  const merged = normalizePublicProjects([{
    _id: "aurel-frame-api", slug: "aurel-frame", projectClassification: "live",
    liveUrl: "https://stale-preview.example.com", title: "Stale API name", technologies: ["Vite"],
  }]).find((project) => project.slug === prepared.slug);
  assert.equal(merged.title, prepared.title);
  assert.equal(merged.live, prepared.live);
  assert.equal(merged.classification, "demo");
  assert.equal(merged.repo, prepared.repo);
  assert.deepEqual(merged.stack, prepared.stack);
});


test("SAVORA is one canonical platform even when stale API operations entries arrive", () => {
  const canonical = curatedProjects.find((project) => project.slug === "savora-kitchen-table");
  assert.equal(canonical.operationsUrl, "https://orders.restaurant.mspixelpulse.com");
  assert.equal(canonical.live, "https://restaurant.mspixelpulse.com");
  assert.equal(canonical.title, "SAVORA — Restaurant Platform");
  const entries = normalizePublicProjects([
    {_id: "saved-storefront", slug: "savora-kitchen-table", title: "Old storefront", shortDescription: "Outdated copy", projectOverview: "Outdated overview"},
    {_id: "duplicate-storefront", slug: "savora-kitchen-table", title: "Duplicate storefront"},
    {_id: "saved-ops", slug: "savora-restaurant-operations", title: "SAVORA — Restaurant Operations"},
    {_id: "unrelated", slug: "independent-client", title: "Owner-managed project", technologies: ["Custom"]},
  ]);
  assert.equal(entries.filter((p) => p.slug.startsWith("savora-")).length, 1);
  const merged = entries.find((p) => p.slug === canonical.slug);
  assert.equal(merged.shortDescription, canonical.shortDescription);
  assert.equal(merged.overview, canonical.overview);
  assert.equal(merged.operationsUrl, canonical.operationsUrl);
  assert.equal(merged.screenshots.length, 4);
  assert.equal(entries.find((p) => p.slug === "independent-client").title, "Owner-managed project");
  assert.equal(curatedProjects.find((p) => p.slug === "aurelia-restaurant-bar").live, "https://bar.mspixelpulse.com");
});


test("Wellness uses one existing CMS identity and its current media, metadata and previews", () => {
  const input = { _id: "existing-wellness", slug: "ms-pixelpulse-wellness-studio", title: "Wellness V4 from Admin", projectClassification: "demo", industry: "Wellness", platform: "React", technologies: ["React", "Vite"], thumbnail: "https://mspixelpulse.com/projects/wellness-v4/cover.webp", liveUrl: "https://wellness.mspixelpulse.com", keyFeatures: ["36 treatments", "Email delivery NOT CONFIGURED"], mockupImages: [{url:"/projects/wellness-v4/desktop.webp", alt:"V4 desktop", caption:"Desktop"}, {url:"/projects/wellness-v4/mobile.webp", alt:"V4 mobile", caption:"Mobile"}] };
  const result = normalizePublicProjects([input]);
  const entry = result.find(p => p.slug === input.slug);
  assert.equal(result.filter(p => p.slug === input.slug).length, 1);
  assert.equal(entry._id, input._id);
  assert.equal(entry.title, input.title);
  // CMS media stays authoritative; same-site URLs are served from this deployment.
  assert.equal(entry.thumb, normalizePublicMediaUrl(input.thumbnail));
  assert.equal(entry.thumb, "/projects/wellness-v4/cover.webp");
  assert.deepEqual(entry.features, input.keyFeatures);
  assert.deepEqual(entry.stack, input.technologies);
  assert.deepEqual(entry.screenshots.map(p => p.width), [1440,390]);
  assert.equal(entry.live, input.liveUrl);
});


test("A successful CMS response cannot resurrect an unpublished Wellness record from fallback data", () => {
  assert.ok(fallbackPublicProjects.some(p => p.slug === "ms-pixelpulse-wellness-studio"));
  assert.equal(normalizePublicProjects([]).some(p => p.slug === "ms-pixelpulse-wellness-studio"), false);
});

test("CanSTEM stays labeled as the founder's in-house work even when the API record says otherwise", () => {
  const [entry] = normalizePublicProjects([{
    _id: "canstem-api",
    slug: "canstem-education",
    title: "CanSTEM Education Private School",
    projectClassification: "live",
    liveUrl: "https://canstemeducation.com/",
    repositoryUrl: "https://github.com/Oyemahak/canstem-webpage-elements",
    servicesProvided: ["Website maintenance", "Content structure", "SEO support"],
  }]);

  assert.equal(entry.slug, "canstem-education");
  assert.equal(entry.classification, "live");
  assert.equal(entry.label, "Founder's in-house work");
  assert.equal(entry.relationship, "founder-in-house");
  assert.match(entry.disclosure, /Not an MSPixelPulse client engagement\./);
  assert.equal(entry.servicesHeading, "Related MSPixelPulse services");
  assert.equal(entry.repo, "");
  // factsVerified: the release-checked services and stack win over the API's
  // older labels, and each service links to its own page.
  assert.deepEqual(entry.services, ["WordPress development", "School website content structure", "Website maintenance", "SEO support"]);
  assert.deepEqual(entry.stack, ["WordPress", "SEO", "Responsive Design"]);
  assert.deepEqual(entry.services.map(servicePathForLabel), [
    "/services/wordpress-development",
    "/services/school-websites",
    "/services/website-maintenance",
    "/services/website-seo",
  ]);
});

test("Founder freelance projects keep their label and disclosure when the API record says otherwise", () => {
  const [aimze, dazzling] = normalizePublicProjects([
    {
      _id: "aimze-api",
      slug: "aimze-salon",
      title: "Aimze Studio Salon & Spa",
      projectClassification: "live",
      liveUrl: "https://www.aimzestudio.com/",
      resultSummary: "Client website delivered by MSPixelPulse.",
    },
    {
      _id: "dazzling-api",
      slug: "dazzling-smile-dental",
      title: "Dazzling Smile Dental Clinic",
      projectClassification: "live",
      liveUrl: "https://dazzlingsmile.example/",
      technologies: ["Wix"],
      resultSummary: "Live client website.",
    },
  ]);

  for (const entry of [aimze, dazzling]) {
    assert.equal(entry.label, "Founder freelance project", entry.slug);
    assert.equal(entry.relationship, "founder-freelance", entry.slug);
    assert.equal(entry.category, "freelance", entry.slug);
    assert.match(entry.disclosure, /Not contracted through MSPixelPulse\./, entry.slug);
    assert.equal(entry.servicesHeading, "Related MSPixelPulse services", entry.slug);
    assert.doesNotMatch(entry.result, /client website/i, entry.slug);
  }
  assert.equal(aimze.live, "https://www.aimzestudio.com/");
  // The Dazzling Smile domain no longer serves the site, so no live link is published.
  assert.equal(dazzling.live, "");
  assert.equal(dazzling.liveStatus, "Live site unavailable (archived April 2025)");
  assert.ok(!dazzling.stack.includes("Wix"));
});

test("private GitHub repositories are never linked from public project pages", async () => {
  const { normalizePublicProject, fallbackPublicProjects } = await import("./publicPortfolio.js");
  const fromApi = normalizePublicProject({
    slug: "aurel-immigration-legal",
    title: "Northstead",
    repositoryUrl: "https://github.com/MSPixelPulseAgency/mspixelpulse-demo-immigration",
  });
  assert.equal(fromApi.repo, "");
  const publicOne = normalizePublicProject({
    slug: "nexus-education-private-school",
    title: "Nexus",
    repositoryUrl: "https://github.com/MSPixelPulseAgency/nexus-website",
  });
  assert.equal(publicOne.repo, "https://github.com/MSPixelPulseAgency/nexus-website");
  for (const project of fallbackPublicProjects) {
    assert.ok(!/mspixelpulse-demo-immigration|mspixelpulse-demo-restaurant$|restaurant-orders|canstem-webpage-elements/.test(project.repo || ""), project.slug);
    assert.ok(!/restaurant-orders/.test(project.operationsRepo || ""), project.slug);
  }
});

test("a stale API record cannot undo release-verified services and stack", () => {
  const staleApi = {
    _id: "dazzling-api",
    slug: "dazzling-smile-dental",
    projectClassification: "live",
    platform: "Wix",
    technologies: ["Wix", "Local SEO", "Responsive Design"],
    servicesProvided: ["Wix website setup", "Local SEO structure", "Responsive review"],
  };
  const merged = normalizePublicProjects([staleApi]).find((project) => project.slug === "dazzling-smile-dental");
  assert.ok(merged, "Dazzling Smile stays published");
  assert.equal(merged.platform, "WordPress");
  assert.ok(!merged.stack.some((item) => /wix/i.test(item)), `stack still names Wix: ${merged.stack}`);
  assert.ok(!merged.services.some((item) => /wix/i.test(item)), `services still name Wix: ${merged.services}`);
});

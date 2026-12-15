import assert from "node:assert/strict";
import test from "node:test";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { humanBlogCoverPhotos } from "../data/blogCoverPhotos.js";

// Cover photos are matched to posts by catalogue position (blogPosts.js), so
// retiring a post that holds a photo shifts every later photo, credit and alt
// text unless its photo is removed from blogCoverPhotos.js too. These are the
// covers as published on 15 December 2026; a merge must not move them.
const pinnedCovers = {
  "small-business-website-cost-canada": "premium_photo-1682146923556-45bd37c96264",
  "wordpress-vs-react-business-website": "photo-1531058240690-006c446962d8",
  "small-business-website-features": "photo-1485217988980-11786ced9454",
  "website-redesign-checklist-small-business": "photo-1598221860268-4c711f099b6d",
  "professional-website-builds-local-trust": "photo-1488751045188-3c55bbf9a3fa",
  "best-website-features-salons-dental-service-businesses": "photo-1724627557637-89ea8c1f0ac6",
  "mobile-friendly-website-design-local-businesses": "photo-1753164597612-5e71b83fda91",
  "website-maintenance-small-businesses": "premium_photo-1661757934821-d0e2049f6282",
  "ai-search-optimization-small-business-canada": "photo-1658314756218-72907d818aa7",
  "local-seo-toronto-small-business-guide": "photo-1753162657634-454a046ea091",
  "google-business-profile-website-leads": "photo-1753351052363-53ce102830eb",
  "brampton-web-design-conversion-checklist": "premium_photo-1676998303141-c314e0b3abb9",
  "mississauga-local-business-website-search-visibility": "photo-1555421689-43cad7100750",
  "core-web-vitals-small-business-websites": "photo-1554774853-719586f82d77",
  "accessible-website-design-ontario-businesses": "premium_photo-1683120859207-394049a3b46c",
  "website-security-checklist-small-business-canada": "photo-1594394489799-88bf340a182d",
  "ecommerce-platform-choice-canada": "photo-1753185234794-e3b41b94a352",
  "service-page-content-strategy-local-business": "photo-1628541216979-9533d6eec4f6",
  "local-business-schema-markup-guide": "premium_photo-1682147097362-cf6ec24755a5",
  "ai-chatbot-small-business-website-guide": "photo-1753161618037-e6a8f740fd47",
  "landing-page-conversion-small-business": "photo-1753161029695-f1d1e6881257",
  "authentic-website-photography-business-trust": "photo-1753164725863-d5ddc330978c",
  "google-reviews-on-business-website": "photo-1753161617988-c5f43e441621",
  "bilingual-website-planning-canada": "photo-1753161029492-0644556055cf",
  "website-image-optimization-guide": "photo-1753164726068-a2becbaa4d0c",
  "zero-click-search-local-business-strategy": "premium_photo-1663047444135-5dd816da5e52",
  "video-seo-small-business-websites": "photo-1753161029194-1b95f4d65c56",
  "website-content-refresh-strategy": "premium_photo-1663011468252-9529dac86bff",
  "website-redesign-seo-migration-plan": "photo-1753161029114-857c9f494ccd",
  "small-business-website-2026-planning-guide": "photo-1753161029353-f6bb0ff2ad3c"
};

test("retiring a post never moves another post's cover photo", () => {
  const bySlug = new Map(publishedBlogPosts.map((post) => [post.slug, post]));
  for (const [slug, photo] of Object.entries(pinnedCovers)) {
    const post = bySlug.get(slug);
    if (!post) continue; // the post itself was retired
    assert.ok(post.cover.includes(`/${photo}?`), `${slug} lost its cover photo ${photo}: ${post.cover}`);
    assert.ok(post.coverCredit?.photographer, `${slug} lost its photo credit`);
  }
  const photoCount = publishedBlogPosts.filter((post) => post.coverCredit).length;
  assert.equal(photoCount, Math.min(humanBlogCoverPhotos.length, publishedBlogPosts.length - 1));
});

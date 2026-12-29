// Small-business guides. One article per file in ./blogArticles.
import { bramptonBudgetGuidePost } from "./blogArticles/bramptonBudgetGuide.js";
import { fixOrRebuildAiWebsitePost } from "./blogArticles/fixOrRebuildAiWebsite.js";
import { freshaFeeSalonWebsitePost } from "./blogArticles/freshaFeeSalonWebsite.js";
import { smallBusinessWebsiteCostPost } from "./blogArticles/smallBusinessWebsiteCost.js";
import { websiteMaintenancePost } from "./blogArticles/websiteMaintenanceIncluded.js";
import { websiteNotGeneratingLeadsPost } from "./blogArticles/websiteNotGeneratingLeads.js";
import { websiteNotOnGooglePost } from "./blogArticles/websiteNotOnGoogle.js";

// Rewritten existing articles. They keep their original positions in
// blogPosts.js so their URLs, publish dates and cover mapping are unchanged.
export { smallBusinessWebsiteCostPost, websiteMaintenancePost };

export const businessBlogPosts = [
  bramptonBudgetGuidePost,
  websiteNotGeneratingLeadsPost,
  websiteNotOnGooglePost,
  freshaFeeSalonWebsitePost,
  fixOrRebuildAiWebsitePost,
];

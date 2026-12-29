// Education technology guides: school websites, Moodle, enrolment and
// accessibility. One article per file in ./blogArticles.
import { moodleDeveloperBriefPost } from "./blogArticles/moodleDeveloperBrief.js";
import { moodleSetupPrivateSchoolsPost } from "./blogArticles/moodleSetupPrivateSchools.js";
import { moodleUpgradePlanPost } from "./blogArticles/moodleUpgradePlan.js";
import { moodleVsCustomPlatformPost } from "./blogArticles/moodleVsCustomPlatform.js";
import { onlineEnrolmentPrivateSchoolsPost } from "./blogArticles/onlineEnrolmentPrivateSchools.js";
import { privateSchoolWebsiteCostPost } from "./blogArticles/privateSchoolWebsiteCost.js";
import { schoolAccessibilityPerformancePost } from "./blogArticles/schoolAccessibilityPerformance.js";
import { startingPrivateSchoolOntarioPost } from "./blogArticles/startingPrivateSchoolOntario.js";

// Re-angled existing article. It keeps its original position in
// blogGrowthPosts.js so its URL, publish date and cover mapping are unchanged.
export { moodleDeveloperBriefPost };

export const educationBlogPosts = [
  privateSchoolWebsiteCostPost,
  moodleSetupPrivateSchoolsPost,
  moodleVsCustomPlatformPost,
  onlineEnrolmentPrivateSchoolsPost,
  schoolAccessibilityPerformancePost,
  moodleUpgradePlanPost,
  startingPrivateSchoolOntarioPost,
];

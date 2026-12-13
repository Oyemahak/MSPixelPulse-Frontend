// Release-managed case-study content, one file per published project.
// Each file is plain, verifiable copy (see the verifiedOn date in each file).
import aimzeSalon from "./aimze-salon.js";
import aurelFrame from "./aurel-frame.js";
import aurelImmigrationLegal from "./aurel-immigration-legal.js";
import aureliaRestaurantBar from "./aurelia-restaurant-bar.js";
import bloomByMaryamFlowerBoutique from "./bloom-by-maryam-flower-boutique.js";
import brightpathAutismChildDevelopment from "./brightpath-autism-child-development.js";
import canstemEducation from "./canstem-education.js";
import dazzlingSmileDental from "./dazzling-smile-dental.js";
import luminaDentalStudio from "./lumina-dental-studio.js";
import msPixelpulseRealtyGroup from "./ms-pixelpulse-realty-group.js";
import msPixelpulseWellnessStudio from "./ms-pixelpulse-wellness-studio.js";
import nexusEducationPrivateSchool from "./nexus-education-private-school.js";
import nexusEducationPrivateSchoolLms from "./nexus-education-private-school-lms.js";
import northstarHomeServices from "./northstar-home-services.js";
import savoraKitchenTable from "./savora-kitchen-table.js";
import serenityHomeCare from "./serenity-home-care.js";
import stephyPetGroomingStudio from "./stephy-pet-grooming-studio.js";
import unityAndHopeHomeCare from "./unity-and-hope-home-care.js";
import weddingAndEvents from "./wedding-and-events.js";
import yemiHairAffordables from "./yemi-hair-affordables.js";

const entries = [
  aimzeSalon,
  aurelFrame,
  aurelImmigrationLegal,
  aureliaRestaurantBar,
  bloomByMaryamFlowerBoutique,
  brightpathAutismChildDevelopment,
  canstemEducation,
  dazzlingSmileDental,
  luminaDentalStudio,
  msPixelpulseRealtyGroup,
  msPixelpulseWellnessStudio,
  nexusEducationPrivateSchool,
  nexusEducationPrivateSchoolLms,
  northstarHomeServices,
  savoraKitchenTable,
  serenityHomeCare,
  stephyPetGroomingStudio,
  unityAndHopeHomeCare,
  weddingAndEvents,
  yemiHairAffordables,
];

export const caseStudies = Object.fromEntries(entries.map((entry) => [entry.slug, entry]));

export function caseStudyFor(slug) {
  return caseStudies[slug] || null;
}

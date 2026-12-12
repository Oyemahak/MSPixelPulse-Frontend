import ServiceDetail from "./ServiceDetail.jsx";

// The Moodle page is data-driven like every other service. This wrapper keeps
// the historic component name working and renders the single source of truth
// in src/data/servicePages.js (slug: moodle-lms-development).
export default function MoodleLmsDevelopment() {
  return <ServiceDetail slug="moodle-lms-development" />;
}

import { servicesByGroup } from "./servicePages.js";

// Compact service overview, derived from the service landing pages so the
// groups and names can never drift from /services.
export const services = servicesByGroup().map((group) => ({
  title: group.title,
  features: group.services.map((service) => service.name),
}));

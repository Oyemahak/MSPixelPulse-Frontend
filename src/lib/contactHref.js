// The Contact page link for one interest id (package, price card, service
// slug, plan-<key> or offer). Kept apart from contactInterest.js, which loads
// the whole service catalogue, so pages that only link to the Contact page
// (such as /pricing) do not have to.
export function contactHrefFor(id) {
  return `/contact?interest=${encodeURIComponent(id)}`;
}

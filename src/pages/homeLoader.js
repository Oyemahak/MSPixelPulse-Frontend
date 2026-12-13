// Loader for the code-split home page. main.jsx calls preloadHome() before
// mounting on "/"; once the module is in, homeFactory() hands React.lazy the
// module synchronously, so the first render already shows the page instead of
// an empty Suspense fallback (a plain import() always suspends once).
let homeModule;

export function preloadHome() {
  return import("./Home.jsx").then((module) => (homeModule = module));
}

export function homeFactory() {
  return homeModule ? { then: (resolve) => resolve(homeModule) } : preloadHome();
}
